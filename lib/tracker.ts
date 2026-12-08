/**
 * Lehký activity tracker — batchuje client eventy (screen views, případně
 * akce) do POST /api/v2/track → UserActivity timeline (admin detail uživatele).
 *
 * - fire-and-forget: chyba/offline eventy zahodí, tracking nesmí rušit UX
 * - flush: každých 15 s, při 10+ eventech a při přechodu appky do pozadí
 * - bez tokenu (anonymous) se eventy zahazují — server anon z mobilu nebere; výjimka: client.error
 */
import { AppState } from "react-native";
import { API_BASE_URL } from "./config";
import { getToken } from "./auth-storage";

export type TrackCategory = "navigation" | "leads" | "feedback";

export interface TrackEvent {
  category: TrackCategory;
  /** kebab/snake, např. "screen_view" — server validuje ^[a-z][a-z0-9_.]{0,47}$ */
  type: string;
  path?: string;
  target?: string;
  meta?: Record<string, unknown>;
}

const FLUSH_MS = 15_000;
const FLUSH_AT = 10;
const MAX_QUEUE = 40;
const MAX_BATCH = 20;

let queue: TrackEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let started = false;

async function flush(): Promise<void> {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (queue.length === 0) return;
  const token = await getToken().catch(() => null);
  if (!token) {
    // Bez přihlášení se běžné eventy zahazují; chyby aplikace (pád na přihlášení, registraci) se pošlou
    // anonymně na veřejný /api/track – ten bere bez identity jen system/client.error.
    const chyby = queue.filter((e) => e.type === "client.error").slice(0, 5);
    queue = [];
    for (const e of chyby) {
      void fetch(`${API_BASE_URL}/api/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...e, category: "system" }),
      }).catch(() => {});
    }
    return;
  }
  const events = queue.splice(0, MAX_BATCH);
  try {
    await fetch(`${API_BASE_URL}/api/v2/track`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ events }),
    });
  } catch {
    // offline / server chyba — eventy padly, ztráta je přijatelná
  }
  if (queue.length > 0) schedule();
}

function schedule(): void {
  if (!timer) timer = setTimeout(() => void flush(), FLUSH_MS);
}

function ensureStarted(): void {
  if (started) return;
  started = true;
  AppState.addEventListener("change", (state) => {
    if (state === "background" || state === "inactive") void flush();
  });
}

export function track(event: TrackEvent): void {
  ensureStarted();
  if (queue.length >= MAX_QUEUE) queue.shift();
  queue.push(event);
  if (queue.length >= FLUSH_AT) void flush();
  else schedule();
}

// Client error report → UserActivity (admin timeline). Throttle per context,
// ať výpadek serveru nevyrobí lavinu eventů (které stejně nejde zapsat).
const errorLastSent = new Map<string, number>();
const ERROR_THROTTLE_MS = 60_000;

/**
 * Zaloguje klientskou chybu (selhání API/screen) do timeline uživatele.
 * Fire-and-forget + okamžitý flush — při výpadku chceme event odeslat dřív,
 * než user appku zavře; když server leží, ztráta je přijatelná.
 */
export function reportClientError(context: string, err: unknown, extra?: Record<string, unknown>): void {
  const now = Date.now();
  const last = errorLastSent.get(context) ?? 0;
  if (now - last < ERROR_THROTTLE_MS) return;
  errorLastSent.set(context, now);
  const message =
    err instanceof Error ? `${err.name}: ${err.message}` : String(err ?? "unknown");
  track({
    category: "feedback",
    type: "client.error",
    target: context,
    meta: { context, message: message.slice(0, 300), ...extra },
  });
  void flush();
}

let lastScreen: string | null = null;

/** Screen view s dedupe po sobě jdoucích stejných cest; ID segment → target. */
export function trackScreen(pathname: string): void {
  if (pathname === lastScreen) return;
  lastScreen = pathname;
  const segments = pathname.split("/").filter(Boolean);
  const idSeg = segments.find((s) => /^\d+$/.test(s) || /^[a-z0-9]{20,}$/i.test(s));
  track({ category: "navigation", type: "screen_view", path: pathname, target: idSeg });
}

type GlobalniChyby = { getGlobalHandler?: () => (e: unknown, fatal?: boolean) => void; setGlobalHandler?: (h: (e: unknown, fatal?: boolean) => void) => void };
let globalniNasazeno = false;

/**
 * Neodchycené chyby JS (pád obrazovky, odmítnutá promise bez catch) → client.error. Dosud se hlásila jen místa,
 * kde je reportClientError ručně; o ostatních pádech jsme nevěděli. Původní handler (červená obrazovka v dev,
 * ukončení aplikace v produkci) se volá dál.
 */
export function zachytavejGlobalniChyby(): void {
  if (globalniNasazeno) return;
  globalniNasazeno = true;
  const EU = (globalThis as unknown as { ErrorUtils?: GlobalniChyby }).ErrorUtils;
  if (!EU?.setGlobalHandler) return;
  const puvodni = EU.getGlobalHandler?.();
  EU.setGlobalHandler((e, fatal) => {
    try {
      const stack = e instanceof Error ? (e.stack ?? "").split("\n").slice(0, 5).join("\n").slice(0, 400) : "";
      reportClientError(fatal ? "global.fatal" : "global.js_error", e, { fatal: !!fatal, stack, screen: lastScreen });
    } catch {
      // hlášení chyby nesmí vyrobit další chybu
    }
    puvodni?.(e, fatal);
  });
}
