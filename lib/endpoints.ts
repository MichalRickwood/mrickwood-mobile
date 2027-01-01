import AsyncStorage from "@react-native-async-storage/async-storage";
import { getDuvera, saveDuvera, saveToken } from "./auth-storage";
import { api, LONG_TIMEOUT_MS } from "./api";
import type { PrihlaseniOdpoved } from "./mfa";

/**
 * Typed endpoints — sjednoceno na jednom místě, ať klient nemusí znát URL.
 * Schéma shape kopíruje mrickwood-web (zdroj pravdy).
 */

export interface MobileLoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string | null;
    role: "USER" | "ADMIN";
  };
}

export interface ContractingAuthority {
  ico: string;
  name: string;
  region: string | null;
  district: string | null;
}

export interface TenderDocument {
  name: string;
  url: string;
  fileType: string | null;
  fileSizeBytes: number | null;
  /** Příloha bez přímého odkazu — `url` je stránka zakázky na portálu zadavatele.
   *  "login" = portál vyžaduje účet (převodník vasedio zrušen 8. 10. 2026). */
  onPortal?: "portal" | "login";
}

export interface PublicTender {
  id: number;
  title: string;
  description?: string | null;
  /** ISO 3166-1 alpha-2 — UI skrývá překlad, když locale odpovídá jazyku země. */
  country?: string;
  /** Název předem přeložený do jazyka uživatele (jen předplatitelům země), jinak null. */
  titleTranslated?: string | null;
  portalType: string;
  url: string;
  status: string;
  estimatedValue: number | null;
  /** Hodnota vytěžená z dokumentace (zadavatel ji v oznámení neuvedl). */
  estimatedValueZDokumentace?: { evidence: string; doc: string } | null;
  currency: string | null;
  publishedAt: string | null;
  deadlineAt: string | null;
  firstSeenAt: string;
  cpvCode: string | null;
  tenderType: string | null;
  /** ZAKAZKA | DNS | VYZVA_V_DNS | KVALIFIKACE */
  typZaznamu?: string;
  /** Do kdy se dá do systému přihlásit (null = portál konec neuvádí). */
  systemPlatiDo?: string | null;
  systemPrvniLhutaAt?: string | null;
  /** U výzvy: id nákupního systému. */
  systemId?: number | null;
  /** Živé výzvy v systému (jen v detailu). */
  vyzvy?: { id: number; title: string; deadlineAt: string | null }[];
  contractingAuthority: ContractingAuthority;
  documents?: TenderDocument[];
  starred?: boolean;
  excluded?: boolean;
}

export interface LeadMatchRow {
  matchId: string;
  filterId: string;
  filterName: string;
  matchedAt: string;
  delivered: boolean;
  viewedAt: string | null;
  tender: PublicTender;
}

export interface LeadFilterRow {
  id: string;
  name: string;
  isActive: boolean;
  emailDigest: boolean;
  regions: string[];
  keywords: string[];
  categories: string[];
  industryTags: string[];
  /** Režim zařazení: loose = dnešní chování, strict = ignoruje CPV od klasifikátoru, klíčovky upřesňují CPV, negativní hinty. */
  matchMode?: "loose" | "strict";
  zadavatelIcos: string[];
  minValue: number | null;
  maxValue: number | null;
  includeUnknownValue?: boolean;
}

export interface LeadFilterInput {
  name: string;
  regions?: string[];
  keywords?: string[];
  categories?: string[];
  industryTags?: string[];
  zadavatelIcos?: string[];
  minValue?: number | null;
  maxValue?: number | null;
  includeUnknownValue?: boolean;
  emailDigest?: boolean;
  matchMode?: "loose" | "strict";
  active?: boolean;
}

/** Zadavatel pro filtr (autocomplete z /leads/zadavatele). */
export interface ZadavatelOption {
  ico: string;
  nazev: string;
  country?: string;
}

export interface ProfileView {
  name: string | null;
  phone: string | null;
  email: string;
  company: string | null;
  ico: string | null;
  dic: string | null;
  address: string | null;
  isComplete: boolean;
}

export interface ProfileUpdate {
  name?: string | null;
  phone?: string | null;
  company?: string | null;
  ico?: string | null;
  dic?: string | null;
  address?: string | null;
  country?: string | null;
}

export interface NotificationSettings {
  email: string;
  digestEnabled: boolean;
  marketingEnabled: boolean;
  educationalEnabled: boolean;
  /** Push kategorie — vrstva NAD hlavním vypínačem (registrací zařízení). */
  pushLeadsEnabled: boolean;
  pushPublishEnabled: boolean;
  /** Server: má uživatel s poptávkami co do činění? Read-only, PATCH ho ignoruje. */
  publishRelevant: boolean;
}

/**
 * v2 vrací Filter s `active`. Mobile UI dnes čte `isActive` — adaptujeme.
 */
type V2Filter = Omit<LeadFilterRow, "isActive"> & { active: boolean };

function legacyFilterShape(f: V2Filter): LeadFilterRow {
  const { active, ...rest } = f;
  return { ...rest, isActive: active };
}

// ── AI analýza / doc-prep / profil / kredit (reuse web v2 backendu) ──
export type Currency = "CZK" | "EUR";

export interface AnalysisMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}
export interface AnalysisSession {
  id: string;
  tenderId: number;
  status: "ACTIVE" | "COMPLETED" | "INSUFFICIENT_CREDIT";
  freeTier: boolean;
  reportMd: string | null;
  messages: AnalysisMessage[];
  /** Multi-profil: se kterým profilem analýza běží + zdůvodnění AI výběru. */
  profileId?: string | null;
  profileLabel?: string | null;
  pickReason?: string | null;
  canSwitchProfile?: boolean;
}
export interface AnalysisProfileOpt {
  id: string;
  label: string;
  ico: string | null;
  isDefault: boolean;
}
export interface AnalysisState {
  hasDocuments: boolean;
  hasCompanyProfile: boolean;
  /** Nemá profil a ještě si nezvolil, zda jet bez něj → ukázat volbu. */
  askProfileChoice?: boolean;
  withoutProfile?: boolean;
  /** Multi-profil: profily s vyplněným companyMd (selector se ukazuje při >1). */
  profiles?: AnalysisProfileOpt[];
  balance: number;
  currency: Currency;
  session: AnalysisSession | null;
}
/** SSE eventy z POST …/analysis */
export type AnalysisStreamEvent =
  | { type: "status"; phase?: string; name?: string; detail?: string }
  | { type: "delta"; text: string }
  | { type: "done"; sessionId?: string; messageId?: string; charged?: number; insufficient?: boolean; balance?: number; currency?: Currency; replay?: boolean }
  | { type: "error"; message: string; code?: string };

export type DocClassification = "GENERATE_OWN" | "FILL_VENDOR" | "USER_UPLOAD" | "EXTRA_REQUIRED";
export interface DocPrepRequiredDoc {
  name: string;
  classification: DocClassification;
  ownType?: string | null;
  note: string;
  mandatory: boolean;
  vendorDoc?: { name: string; url: string } | null;
}
export interface DocPrepPlan {
  summary: string;
  deadline: string | null;
  submissionMethod: string | null;
  signatureMode: string | null;
  cpAllowed: boolean | null;
  cpAllowedNote: string | null;
  vatRegime: string | null;
  evaluation: string | null;
  requiredDocs: DocPrepRequiredDoc[];
  warnings: string[];
}
export interface DocPrepView {
  id: string;
  tenderId: number;
  status: "ANALYZING" | "READY" | "GENERATING" | "DONE" | "FAILED" | "INSUFFICIENT_CREDIT";
  freeTier: boolean;
  plan: DocPrepPlan | null;
  result: { prefix: string; files: { name: string; key: string }[]; pending: { name: string }[]; generatedAt: string } | null;
  uploads: { name: string; key: string }[];
  createdAt: string;
  updatedAt: string;
}
export interface DocPrepProfileOpt {
  id: string;
  label: string;
  ico: string | null;
  isDefault: boolean;
  bidIdentityComplete: boolean;
}
export interface DocPrepState {
  hasDocuments: boolean;
  identity: { complete: boolean; missing: string[] };
  /** Multi-profil: profil, se kterým příprava poběží + nabídka pro selector. */
  profileId?: string;
  profiles?: DocPrepProfileOpt[];
  docPrep: DocPrepView | null;
  balance: number;
  currency: Currency;
}
export type DocPrepStreamEvent =
  | { type: "status"; phase: string; name?: string; detail?: string }
  | { type: "done"; docPrep: DocPrepView }
  | { type: "error"; message: string; code?: string };
export interface DocPrepGenerateInput {
  priceMode: "amount" | "placeholder";
  priceNoVat?: number;
  qualificationMode: "gcp" | "own";
  selected?: number[];
  note?: string;
}

export interface CompanyProfileView {
  profileId?: string;
  label?: string;
  companyMd: string | null;
  companyMdAt: string | null;
  ico: string | null;
  companyName: string | null;
  freeAvailable: boolean;
  researchReady: boolean;
}
/** Souhrn firemního profilu (multi-profil, /account/company-profiles). */
export interface ProfileSummary {
  id: string;
  label: string;
  isDefault: boolean;
  ico: string | null;
  name: string | null;
  hasCompanyMd: boolean;
  bidIdentityComplete: boolean;
}
export interface BidIdentityView {
  complete: boolean;
  missing: string[];
  ico?: string | null;
  name?: string | null;
  address?: string | null;
  dic?: string | null;
  vatPayer?: boolean;
  bankAccount?: string | null;
  dataBox?: string | null;
  contactPerson?: { name?: string; email?: string; phone?: string } | null;
  signatories?: { name: string; function: string }[] | null;
  /** @deprecated nahrazeno `signatories` */
  signatory?: { name: string; function: string; mode?: "sole" | "joint" } | null;
  jednatele?: { name: string; function?: string }[] | null;
}
export interface BidIdentitySaveInput {
  bankAccount?: string;
  dataBox?: string;
  contactPerson?: { name?: string; email?: string; phone?: string };
  signatories?: { name: string; function: string }[];
}
export interface AiCreditTxn {
  id: string;
  type: "TOPUP" | "USAGE";
  amount: number;
  balanceAfter: number;
  createdAt: string;
}
export interface AiCreditView {
  balance: number;
  currency: Currency;
  transactions: AiCreditTxn[];
}

// ── AI asistenti (ChatGPT, Claude, Gemini…) — balíček zakázky na tokenovaném odkazu ──
export interface AiProviderView {
  id: string;
  name: string;
  hint: string;
  canPrefill: boolean;
  homeUrl: string;
  color: string;
}
export interface AiSharePrefs {
  provider: string | null;
  includeProfile: boolean;
  promptTemplate: string | null;
}
export interface AiShareLinkView {
  id: string;
  tenderId: number;
  tenderTitle: string;
  provider: string | null;
  providerName: string | null;
  url: string;
  expiresAt: string;
  revokedAt: string | null;
  accessCount: number;
  lastAccessAt: string | null;
  createdAt: string;
  active: boolean;
}
export interface AiShareCreateResult {
  link: AiShareLinkView;
  prompt: string;
  openUrl: string | null;
  providerHomeUrl: string | null;
  docs: { total: number; cached: number };
  profileIncluded: boolean;
}

export type PridatZemeOdpoved =
  | { stav: "potvrdit"; castka: string }
  | { stav: "zaplaceno"; zeme: string[] }
  | { stav: "checkout"; url: string }
  | { stav: "faktura" };

export interface WatchedChangeItem {
  key: string;
  ids: string[];
  tenderId: number;
  matchId: string;
  title: string;
  kinds: ("deadline" | "closed" | "documents" | "vanished" | "value" | "title" | "result")[];
  text: string;
  detectedAt: string;
  unread: boolean;
  available: boolean;
}


// ── Nový onboarding (sestavení filtru) ──
export type OnboardingZdrojOboru = "zakazky" | "smlouvy" | "rejstrik" | "web" | "popis" | "vstup";
export type OnboardingPasmoId = "s" | "m" | "l" | "xl";
export interface OnboardingProfil {
  ico: string | null;
  zeme: string;
  nazev: string | null;
  krajSidla: string | null;
  obory: Array<{ tag: string; zdroj: OnboardingZdrojOboru; pocet?: number }>;
  krajeAktivity: Record<string, number>;
  kraje: string[];
  mena: "CZK" | "EUR";
  pasma: Array<{ id: OnboardingPasmoId; od: number | null; do: number | null }>;
  vybranaPasma: OnboardingPasmoId[];
  zakazek: number;
  smluv: number;
  domena: string | null;
}
export interface OnboardingMapa {
  zeme: string;
  mapa: { sirka: number; vyska: number } | null;
  regiony: Array<{ kod: string; nazev: string; d: string | null; x: number | null; y: number | null }>;
}
export interface OnboardingVolba {
  obory: string[];
  kraje: string[];
  mena: "CZK" | "EUR";
  pasma: OnboardingPasmoId[];
  preskocene?: string[];
}
export interface OnboardingNahled {
  zeme: string;
  zaTyden: number;
  vic: boolean;
  priklady: Array<{ id: number; title: string; zadavatel: string; hodnota: number | null; mena: string | null; lhuta: string | null; nuts: string | null }>;
}

/** Čím se telefon při přihlášení prokáže: klíč důvěry (2FA) a jeho push token (sám sobě přihlášení nepotvrdí). */
async function telefon(): Promise<{ zarizeni?: string; pushToken?: string }> {
  const [zarizeni, pushToken] = await Promise.all([
    getDuvera().catch(() => null),
    AsyncStorage.getItem("veritra.pushToken").catch(() => null), // PUSH_TOKEN_STORAGE_KEY v notifications.ts
  ]);
  return { ...(zarizeni ? { zarizeni } : {}), ...(pushToken ? { pushToken } : {}) };
}

export const endpoints = {
  // Auth — výměna jednorázového kódu z veritra.io redirectu za mobilní
  // session (JWT + user). Přihlášení/registrace probíhá na webu, appka jen
  // dokončí handoff. Stejný tvar odpovědi jako dřívější OAuth exchange.
  // 2FA: dokončení přihlášení na novém zařízení (stav výzvy nebo záložní kód), viz lib/mfa.ts.
  mobileMfa: (input: { vyzva: string; kod?: string }) =>
    api.post<PrihlaseniOdpoved | { stav: string }>("/api/auth/mobile/mfa", input, { noAuth: true }),
  mfaVyzvy: () => api.get<{ data: { vyzvy: { id: string; prohlizec: string | null; ip: string | null; kanal: string; createdAt: string; expiresAt: string; moznosti: number[] }[] } }>("/api/v2/account/mfa/vyzvy"),
  mfaRozhodni: (id: string, input: { akce: "schvalit" | "zamitnout"; cislo?: number }) =>
    api.post<{ data: { vysledek: "schvaleno" | "zamitnuto" | "spatne_cislo" | "neplatna" } }>(`/api/v2/account/mfa/vyzvy/${encodeURIComponent(id)}`, input),
  exchangeWebAuthCode: (code: string) =>
    telefon().then((z) => api.post<PrihlaseniOdpoved>("/api/auth/mobile/session/exchange", { code, ...z }, { noAuth: true })),

  // Nativní registrace (email/heslo/jméno + souhlasy). IAP je v appce, takže
  // 3.1.1 je splněno (placené přes IAP, ne mimo). Vytvoří účet + pošle ověřovací
  // e-mail; vrací jen userId (login projde až po ověření e-mailu).
  mobileRegister: (input: {
    email: string;
    password: string;
    name: string;
    locale: string;
    consentVop: boolean;
    consentGdpr: boolean;
  }) => api.post<{ success: boolean; userId: string }>("/api/auth/mobile/register", input, { noAuth: true }),

  // Nativní login (email/heslo) → mobilní session (JWT + user). 403 když e-mail
  // není ověřený (EMAIL_NOT_VERIFIED), 401 neplatné údaje.
  mobileLogin: (input: { email: string; password: string }) =>
    telefon().then((z) => api.post<PrihlaseniOdpoved>("/api/auth/mobile/login", { ...input, ...z }, { noAuth: true })),

  // Zapomenuté heslo — pošle reset link e-mailem (vždy ok, žádná enumerace
  // e-mailů). Nové heslo se nastavuje na webu, přihlášení pak zpět v appce.
  forgotPassword: (email: string) =>
    api.post<{ ok: boolean }>("/api/auth/forgot-password", { email }, { noAuth: true }),

  // Nativní OAuth (Apple/Google idToken, GitHub code). Server ověří token,
  // najde/vytvoří usera (emailVerified hned, souhlasy clickwrap), vrátí session.
  mobileOauth: (input: {
    provider: "apple" | "google" | "github";
    idToken?: string;
    name?: string;
    code?: string;
    redirectUri?: string;
  }) => telefon().then((z) => api.post<PrihlaseniOdpoved>("/api/auth/mobile/oauth", { ...input, ...z }, { noAuth: true })),

  // Profile read — používáme po loginu pro detekci jestli je profil kompletní
  profile: () => api.get<ProfileView>("/api/account/profile"),

  // Profile update — phone + company/ico/dic/address/country
  updateProfile: (input: ProfileUpdate) =>
    api.patch<{ ok: true }>("/api/account/profile", input),

  // v2 profile — používá unified API. Onboarding/OAuth completion flow.
  getProfileV2: async () => {
    const r = await api.get<{
      data: {
        email: string;
        name: string | null;
        phone: string | null;
        company: string | null;
        ico: string | null;
        dic: string | null;
        address: string | null;
        country: string | null;
        locale: string;
        isComplete: boolean;
        consentRequired: boolean;
        isOauth: boolean;
        /** Účet založil partner — země spravuje on, nákup a aktivace se v appce nenabízí. */
        partnerManaged?: boolean;
      };
    }>("/api/v2/account/profile");
    return r.data;
  },
  updateProfileV2: async (input: { name?: string; country?: string; phone?: string; company?: string; ico?: string; dic?: string; address?: string; locale?: string; consentVop?: boolean; consentGdpr?: boolean }) => {
    await api.patch("/api/v2/account/profile", input);
  },
  /** Skrytá adresa Apple — má se appka zeptat na běžný e-mail? */
  getRelayEmail: async () => {
    const r = await api.get<{ data: { skrytaAdresa: boolean; zeptatSe: boolean; email: string | null } }>(
      "/api/v2/account/relay-email",
    );
    return r.data;
  },
  /** Vymění hlavní adresu účtu a pošle na ni ověřovací odkaz (409 = adresa je u jiného účtu). */
  setRelayEmail: async (email: string) => {
    const r = await api.post<{ data: { email: string } }>("/api/v2/account/relay-email", { email });
    return r.data;
  },
  skipRelayEmail: async () => {
    await api.post("/api/v2/account/relay-email", { preskocit: true });
  },
  // Cross-border company lookup (veřejný endpoint, dispatch dle země):
  // CZ→ARES, SK→RPO, FR→SIRENE, ostatní EU→VIES; GB/jiné = ruční (resolver null).
  // byId (id=) i search (q=). 404 = nenalezeno → vrátíme { found:false }.
  companyLookup: async (
    country: string,
    opts: { id?: string; q?: string },
  ): Promise<{
    found?: boolean;
    taxId?: string;
    name?: string;
    address?: string;
    vatNumber?: string | null;
    results?: { taxId: string; name: string; address: string }[];
  }> => {
    try {
      return await api.get("/api/public/company-lookup", {
        params: {
          country,
          ...(opts.id ? { id: opts.id } : {}),
          ...(opts.q ? { q: opts.q } : {}),
        },
      });
    } catch {
      // 404 (nenalezeno) i jiné chyby → ber jako nenalezeno, UI nabídne ruční.
      return { found: false };
    }
  },

  // Aktuální user (verifikace JWT na startu)
  // Token starší než den server vymění za nový: přihlášení vydrží 90 dní od posledního otevření aplikace.
  me: async () => {
    const r = await api.get<{ user: MobileLoginResponse["user"]; token?: string; duvera?: string }>("/api/auth/mobile/me");
    if (r.token) await saveToken(r.token);
    if (r.duvera) await saveDuvera(r.duvera);
    return r;
  },

  // Změny sledovaných zakázek (záložka Sledované › Změny). Položka = zakázka a den,
  // `text` je hotová věta v jazyce uživatele (stejná jako v pushi). Stránkuje se po dnech.
  watchedChanges: async (params?: { cursor?: string; days?: number }) => {
    const r = await api.get<{
      data: WatchedChangeItem[];
      pagination: { nextCursor: string | null };
      unreadCount: number;
    }>("/api/v2/leads/watched-changes", { params: { cursor: params?.cursor, days: params?.days } });
    return { items: r.data, nextCursor: r.pagination.nextCursor, unreadCount: r.unreadCount };
  },
  markWatchedChangesRead: (input: { ids: string[] } | { all: true }) =>
    api.post<{ data: { unreadCount: number } }>("/api/v2/leads/watched-changes/read", input),

  // Lead matches — v2 envelope { data, pagination }. Wrapper sjednocuje na původní
  // tvar (matches, nextCursor, totalCount) ať se UI nemusí měnit.
  myMatches: async (params?: {
    filterId?: string;
    cursor?: string;
    limit?: number;
    view?: "all" | "starred" | "excluded";
    /** Běžné zakázky (výchozí), nebo dynamické nákupní systémy a systémy kvalifikace. */
    druh?: "zakazky" | "systemy";
    sort?: "newest" | "deadline" | "value";
    q?: string;
    regions?: string;
    minValue?: number;
    maxValue?: number;
    /** Ad-hoc override: propouštět zakázky bez uvedené hodnoty (default true). */
    includeUnknownValue?: boolean;
    /** YYYY-MM-DD */
    deadlineFrom?: string;
    /** YYYY-MM-DD */
    deadlineTo?: string;
    /** Comma-separated CPV prefixes (např. "44,452"). */
    cpvPrefixes?: string;
    /** Comma-separated industry tag IDs (např. "con_buildings,it_development"). */
    industryTags?: string;
    /** Comma-separated IČO zadavatelů. */
    zadavatelIcos?: string;
    /** "defer" = řádky hned bez čekání na drahý COUNT; "only" = jen totalCount. */
    count?: "defer" | "only";
  }, opts?: { signal?: AbortSignal }) => {
    // v2 paramy: ?qText (ne ?q), ?view jen "starred"|"excluded" (ne "all")
    const v2Params: Record<string, string | number | boolean | null | undefined> = {};
    if (params?.filterId) v2Params.filterId = params.filterId;
    if (params?.cursor) v2Params.cursor = params.cursor;
    if (params?.limit) v2Params.limit = params.limit;
    if (params?.sort) v2Params.sort = params.sort;
    if (params?.q) v2Params.qText = params.q;
    if (params?.regions) v2Params.regions = params.regions;
    if (params?.minValue != null) v2Params.minValue = params.minValue;
    if (params?.maxValue != null) v2Params.maxValue = params.maxValue;
    if (params?.includeUnknownValue === false) v2Params.includeUnknownValue = "0";
    if (params?.deadlineFrom) v2Params.deadlineFrom = params.deadlineFrom;
    if (params?.deadlineTo) v2Params.deadlineTo = params.deadlineTo;
    if (params?.cpvPrefixes) v2Params.cpvPrefixes = params.cpvPrefixes;
    if (params?.industryTags) v2Params.industryTags = params.industryTags;
    if (params?.zadavatelIcos) v2Params.zadavatelIcos = params.zadavatelIcos;
    if (params?.view === "starred" || params?.view === "excluded") v2Params.view = params.view;
    if (params?.druh === "systemy") v2Params.druh = "systemy";
    if (params?.count) v2Params.count = params.count;

    const r = await api.get<{
      data: LeadMatchRow[];
      pagination: { nextCursor: string | null; totalCount: number | null };
    }>("/api/v2/leads/matches", { params: v2Params, signal: opts?.signal });
    return { matches: r.data, nextCursor: r.pagination.nextCursor, totalCount: r.pagination.totalCount };
  },

  // Tender preferences (hvězdička / vyloučit) — v2 split na /star + /exclude per match.
  setTenderPreference: async (tenderId: number, status: "STARRED" | "EXCLUDED" | "NONE", filterId?: string | null) => {
    const matchId = `live-${tenderId}`;
    if (status === "STARRED") {
      await api.post(`/api/v2/leads/matches/${matchId}/star`, { starred: true });
    } else if (status === "EXCLUDED") {
      await api.post(`/api/v2/leads/matches/${matchId}/exclude`, { excluded: true, ...(filterId ? { filterId } : {}) });
    } else {
      // NONE — vyčistí jakýkoliv status (lib funkce DELETE-uje row)
      await api.post(`/api/v2/leads/matches/${matchId}/star`, { starred: false });
    }
    return { ok: true as const };
  },

  // Filtry usera — v2 envelope { data } → adaptér na { filters }.
  myFilters: async () => {
    const r = await api.get<{ data: V2Filter[] }>("/api/v2/leads/filters");
    return { filters: r.data.map(legacyFilterShape) };
  },

  // LEADS service stav — v2: GET /account/subscriptions vrátí list, mobile filtruje na LEADS.
  getLeadsService: async () => {
    const r = await api.get<{
      data: Array<{
        service: string;
        scope: string | null;
        state: "TRIAL" | "ACTIVE" | "PAST_DUE" | "SUSPENDED" | "CANCELED";
        tier: "FREE" | "PAID";
        trialEndsAt: string | null;
        paidUntil: string | null;
        cancelAtPeriodEnd: boolean;
        priceMonthly: number | null;
        priceYearly: number | null;
      }>;
    }>("/api/v2/account/subscriptions");
    const leads = r.data.find((s) => s.service === "LEADS");
    return {
      service: "LEADS" as const,
      hasKey: !!leads,
      state: leads?.state ?? null,
      tier: leads?.tier ?? null,
      trialEndsAt: leads?.trialEndsAt ?? null,
      paidUntil: leads?.paidUntil ?? null,
      cancelAtPeriodEnd: leads?.cancelAtPeriodEnd ?? false,
      canActivateTrial: !leads,
    };
  },
  // Po Apple IAP nákupu / restore — backend ověří přes RevenueCat a aktivuje země.
  iapSync: async () => {
    const r = await api.post<{ data: unknown[] }>("/api/v2/account/iap/sync", {});
    return r.data;
  },
  activateLeadsTrial: async () => {
    // Default scope=CZ pro back-compat (starší mobile builds). Pro multi-country
    // onboarding používej activateLeadsScope(scope) přímo.
    const r = await api.post<{
      data: { state: string; trialEndsAt: string | null };
    }>("/api/v2/account/subscriptions", { service: "LEADS", scope: "CZ", mode: "trial" });
    return { ok: true as const, state: r.data.state, trialEndsAt: r.data.trialEndsAt };
  },
  // Activate LEADS pro konkrétní zemi (ISO code). Volá se per země v onboarding.
  // 409 pokud pro tu zemi už subscription existuje — caller to ignoruje (idempotent).
  activateLeadsScope: async (scope: string) => {
    try {
      const r = await api.post<{
        data: { state: string; scope: string | null; trialEndsAt: string | null };
      }>("/api/v2/account/subscriptions", { service: "LEADS", scope, mode: "trial" });
      return { ok: true as const, state: r.data.state, scope: r.data.scope, trialEndsAt: r.data.trialEndsAt };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.includes("CONFLICT") || msg.includes("409")) {
        return { ok: true as const, state: "ALREADY", scope, trialEndsAt: null };
      }
      throw e;
    }
  },
  // Atomická batch aktivace LEADS pro N zemí. Použito v multi-country onboarding —
  // bez tohoto by částečný fail nechal user s neúplným setem trialů. Backend
  // skipuje země, na které už user má subscription (silent idempotent).
  activateLeadsBatch: async (scopes: string[]) => {
    const r = await api.post<{
      data: Array<{ state: string; scope: string | null; trialEndsAt: string | null }>;
    }>("/api/v2/account/subscriptions/batch", { service: "LEADS", scopes, mode: "trial" });
    return { ok: true as const, created: r.data };
  },
  // Plný katalog LEADS zemí (labels per locale + pricing CZK+EUR + coverage).
  // Mobile používá pro onboarding picker. Cache 1h server-side.
  getLeadsCountries: async () => {
    const r = await api.get<{
      data: Array<{
        code: string;
        flag: string;
        labels: { cs: string; en: string; de: string; sk: string; fr: string; it: string; ja: string };
        sources: string[];
        price: {
          czk: { monthly: number; yearly: number };
          eur: { monthly: number; yearly: number };
        };
        trialEnabled: boolean;
        coverage: number;
        available: boolean;
      }>;
      generatedAt: string;
    }>("/api/v2/leads/countries");
    return r.data;
  },
  // Regions per country pro region picker. Vrací NUTS regions + raw region names
  // z RWX (CZ má z.region = kraj name text, non-CZ zatím prázdné dokud RWX nebude
  // plnit z TED NUTS metadat).
  getLeadsRegions: async (country?: string) => {
    const r = await api.get<{
      data: Record<string, Array<{ region: string; count: number }>>;
    }>("/api/v2/leads/regions", { params: country ? { region: country } : {} });
    return r.data;
  },
  // Autocomplete zadavatelů pro filtr. `q` = hledaný text (název/IČO),
  // `include` = IČO, která chceme vrátit i mimo top match (uložené z filtru).
  searchZadavatele: async (q?: string, includeIcos?: string[]) => {
    const params: Record<string, string> = {};
    if (q && q.trim()) params.q = q.trim();
    if (includeIcos?.length) params.include = includeIcos.join(",");
    const r = await api.get<{ data: ZadavatelOption[] }>("/api/v2/leads/zadavatele", { params });
    return r.data;
  },
  // Primary NUTS regions catalog per LEADS země + labels v daném locale.
  // Cache 24h server-side. Single payload pro region picker.
  getLeadsRegionsCatalog: async (locale: string) => {
    const r = await api.get<{
      data: Record<string, Array<{ code: string; label: string }>>;
      countries?: Record<string, string>;
      generatedAt: string;
    }>("/api/v2/leads/regions/catalog", { params: { locale } });
    return { regions: r.data, countries: r.countries ?? {} };
  },
  // List všech subscriptions usera (per scope). Mobile detekuje aktivní LEADS scopes
  // pro onboarding pre-fill + post-auth routing decision.
  listSubscriptions: async () => {
    const r = await api.get<{
      data: Array<{
        id: string;
        service: string;
        scope: string | null;
        state: "TRIAL" | "ACTIVE" | "PAST_DUE" | "SUSPENDED" | "CANCELED";
        tier: "FREE" | "PAID";
        trialEndsAt: string | null;
        paidUntil: string | null;
        cancelAtPeriodEnd: boolean;
      }>;
    }>("/api/v2/account/subscriptions");
    return r.data;
  },
  reactivateLeadsService: async (scope?: string) => {
    await api.patch("/api/v2/account/subscriptions/LEADS", {
      cancelAtPeriodEnd: false,
      ...(scope ? { scope } : {}),
    });
    return { ok: true as const };
  },
  deactivateLeadsService: async (scope?: string) => {
    await api.patch("/api/v2/account/subscriptions/LEADS", {
      cancelAtPeriodEnd: true,
      ...(scope ? { scope } : {}),
    });
    return { ok: true as const };
  },

  // ── Nový onboarding: sestavení filtru (web /onboarding/filtr, Michal 11. 12. 2026) ──
  /** Návrh filtru z profilu firmy (IČO z webu, průzkum domény e-mailu, popis činnosti). Až ~15 s (AI). */
  onboardingProfilFirmy: async (popis?: string) => {
    const r = await api.post<{ data: OnboardingProfil }>("/api/v2/onboarding/profil-firmy", { popis: popis || undefined }, { timeoutMs: 60_000 });
    return r.data;
  },
  /** Obrysy a názvy regionů země pro mapu (data z rwx-ui); `mapa: null` = jen seznam. */
  onboardingMapa: async (zeme: string, locale: string) => {
    const r = await api.get<{ data: OnboardingMapa }>("/api/v2/onboarding/mapa", { params: { zeme, locale } });
    return r.data;
  },
  /** Kolik CZK je 1 EUR — kurz, kterým server porovnává limity hodnoty ve filtrech. */
  kurzFiltru: async (): Promise<number> => {
    const r = await api.get<{ data: { czkZaEur: number } }>("/api/v2/leads/kurz");
    if (!(r.data.czkZaEur > 0)) throw new Error("kurz");
    return r.data.czkZaEur;
  },
  /** Kolik zakázek týdně by filtr poslal + 5 příkladů. */
  onboardingNahled: async (volba: OnboardingVolba) => {
    const r = await api.post<{ data: OnboardingNahled }>("/api/v2/onboarding/filtr/nahled", volba, { timeoutMs: 60_000 });
    return r.data;
  },
  /** Uloží (nebo přepíše) filtr z onboardingu. Trial se spouští zvlášť (activateLeadsBatch). */
  onboardingUlozitFiltr: async (volba: OnboardingVolba) => {
    const r = await api.post<{ data: { filterId: string | null } }>("/api/v2/onboarding/filtr", volba, { timeoutMs: 60_000 });
    return r.data;
  },

  // Industry taxonomy — labels v daném locale (cs/en/de).
  industryTaxonomy: async (locale: string) => {
    const r = await api.get<{
      data: {
        locale: string;
        areas: Array<{ id: string; icon: string; label: string }>;
        tags: Array<{ id: string; area: string; label: string; cpvPrefixes: string[] }>;
      };
    }>("/api/v2/leads/taxonomy/industry", { params: { locale } });
    return r.data;
  },

  // CPV katalog (~800KB raw, ~100KB gzip). Cache infinity client-side, klíč per locale.
  cpvCatalog: async (locale: string) => {
    const r = await api.get<{
      data: {
        locale: string;
        entries: Array<{
          prefix: string;
          label: string;
          level: "oddil" | "skupina" | "trida" | "kategorie" | "podkategorie";
        }>;
      };
    }>("/api/v2/leads/taxonomy/cpv", { params: { locale } });
    return r.data;
  },
  createFilter: async (input: LeadFilterInput) => {
    const r = await api.post<{ data: V2Filter }>("/api/v2/leads/filters", input);
    return { filter: legacyFilterShape(r.data) };
  },
  updateFilter: async (id: string, input: Partial<LeadFilterInput>) => {
    const r = await api.patch<{ data: V2Filter }>(`/api/v2/leads/filters/${id}`, input);
    return { filter: legacyFilterShape(r.data) };
  },
  deleteFilter: async (id: string) => {
    await api.delete(`/api/v2/leads/filters/${id}`);
    return { deleted: true as const };
  },

  // Mark match jako viewed — v2 vrátí 204, mobile chce { ok: true }
  markViewed: async (matchId: string) => {
    await api.post(`/api/v2/leads/matches/${matchId}/view`);
    return { ok: true as const };
  },

  // Pošle shrnutí zakázky na email uživatele
  emailTenderSummary: async (tenderId: number) => {
    const r = await api.post<{
      data: { sent: true; email: string };
    }>(`/api/v2/leads/tenders/${tenderId}/email`);
    return r.data;
  },

  // Překlad zakázky do jazyka UI (10/měs. zdarma, pak paušál z AI konta; 402 = nedostatek kreditu)
  translateTender: async (tenderId: number, locale: string) => {
    const r = await api.post<{
      data: {
        title: string;
        description: string | null;
        free: boolean;
        charged: number;
        remainingFree: number;
        /** Překlad se teprve připravuje na serveru; zeptat se znovu za chvíli. */
        pending?: boolean;
      };
    }>(`/api/v2/leads/tenders/${tenderId}/translate`, { locale, acceptsPending: true });
    return r.data;
  },

  // Kvóta překladů + zda už je tahle zakázka pro uživatele přeložená (repeat = zdarma)
  translateTenderQuota: async (tenderId: number, locale: string) => {
    const r = await api.get<{
      data: {
        remainingFree: number; price: number; currency: string; alreadyTranslated: boolean;
        /** Překlad připravený předem (předplatitelům), zobrazí se rovnou. */
        ready?: { title: string; description: string | null } | null;
        preferOriginal?: boolean;
      };
    }>(`/api/v2/leads/tenders/${tenderId}/translate`, { params: { locale } });
    return r.data;
  },

  // Registrace push tokenu z Expo (po user povolí notifikace)
  registerPushDevice: async (token: string, platform: "ios" | "android") => {
    await api.post("/api/v2/account/devices", { token, platform });
    return { ok: true as const };
  },

  // Odregistrace push tokenu při odhlášení (token v query, ne v body — api.delete nemá body support)
  unregisterPushDevice: async (token: string) => {
    await api.delete(`/api/v2/account/devices?token=${encodeURIComponent(token)}`);
    return { ok: true as const };
  },

  // Email notifikační preference (digest, marketing, educational)
  getNotificationSettings: async () => {
    const r = await api.get<{ data: NotificationSettings }>("/api/v2/account/notifications");
    return { settings: r.data };
  },
  updateNotificationSettings: async (input: Partial<Omit<NotificationSettings, "email">>) => {
    const r = await api.patch<{ data: NotificationSettings }>("/api/v2/account/notifications", input);
    return { settings: r.data };
  },

  // Heslo — GET zda user má heslo (OAuth-only účty mají hasPassword=false)
  getPasswordStatus: async () => {
    const r = await api.get<{ data: { hasPassword: boolean } }>("/api/v2/account/password");
    return r.data;
  },
  // POST vrací nový JWT (token-version se inkrementuje při změně hesla)
  changePassword: async (input: { currentPassword?: string; newPassword: string }) => {
    const r = await api.post<{ data: { token: string | null } }>("/api/v2/account/password", input);
    return { ok: true as const, token: r.data.token ?? "" };
  },

  // Odhlásit ze všech zařízení (inkrement mobileTokenVersion).
  revokeAllSessions: async () => {
    const r = await api.post<{ data: { token: string | null } }>("/api/v2/account/sessions/revoke");
    return { ok: true as const, token: r.data.token };
  },

  // Billing — full self-service state. v2 vrací `subscriptions`, UI čte `services`.
  getBilling: async () => {
    const r = await api.get<{
      data: {
        billingMode: BillingMode | null;
        billingCycle: BillingCycle | null;
        invoiceCurrency?: "CZK" | "EUR" | null;
        billingProfile: BillingProfileShape | null;
        card: BillingCardInfo | null;
        invoice: BillingInvoiceLite | null;
        subscriptions: BillingServiceRow[];
      };
    }>("/api/v2/account/billing");
    return {
      billingMode: r.data.billingMode,
      billingCycle: r.data.billingCycle,
      invoiceCurrency: r.data.invoiceCurrency ?? null,
      billingProfile: r.data.billingProfile ?? ({} as BillingProfileShape),
      card: r.data.card,
      invoice: r.data.invoice,
      services: r.data.subscriptions ?? [],
    } satisfies BillingFullState;
  },
  updateBilling: async (input: BillingUpdateInput) => {
    await api.patch("/api/v2/account/billing", input);
    return { ok: true as const };
  },

  // Stripe Checkout (mobile deep links). v2 endpoint detekuje audience="mobile" + používá veritra:// scheme.
  createBillingCheckout: async () => {
    const r = await api.post<{ data: { url: string } }>("/api/v2/account/billing/checkout");
    return r.data;
  },
  disconnectCard: async () => {
    await api.delete("/api/v2/account/billing/checkout");
    return { ok: true as const };
  },

  // Proforma faktura (pro INVOICE režim) — v2
  createProforma: async (cycle: BillingCycle, scopes?: string[]) => {
    const r = await api.post<{
      data: {
        invoiceId: string;
        invoiceNumber: string;
        totalAmount: number;
        dueDate: string;
        cycle: BillingCycle;
      };
    }>("/api/v2/account/billing/proforma", scopes && scopes.length > 0 ? { cycle, scopes } : { cycle });
    return { ok: true as const, ...r.data };
  },
  // Přidání / zaplacení zemí po zkušební době (stejný endpoint jako web).
  // nahled=true: u běžícího předplatného kartou vrátí částku doplatku k potvrzení.
  pridatZeme: async (scopes: string[], nahled?: boolean) => {
    const r = await api.post<{ data: PridatZemeOdpoved }>(
      "/api/v2/account/billing/zeme",
      nahled ? { scopes, nahled: true } : { scopes },
    );
    return r.data;
  },
  deleteProforma: async () => {
    await api.delete("/api/v2/account/billing/proforma");
    return { ok: true as const };
  },
  // Smaže konkrétní (neuhrazenou) proformu z historie. Pokud byla aktivní
  // v BillingProfile, backend vyčistí pointer.
  deleteProformaById: async (invoiceId: string) => {
    await api.delete(`/api/v2/account/billing/invoices/${encodeURIComponent(invoiceId)}`);
    return { ok: true as const };
  },

  // Cancel / reactivate service auto-renewal — v2 cesta přes /subscriptions/[id] PATCH
  cancelService: async (service: ApiServiceId) => {
    await api.patch(`/api/v2/account/subscriptions/${service}`, { cancelAtPeriodEnd: true });
    return { ok: true as const };
  },
  reactivateService: async (service: ApiServiceId) => {
    await api.patch(`/api/v2/account/subscriptions/${service}`, { cancelAtPeriodEnd: false });
    return { ok: true as const };
  },

  // Faktury — list. v2 envelope { data }.
  getInvoices: async () => {
    const r = await api.get<{ data: InvoiceRow[] }>("/api/v2/account/billing/invoices");
    return { invoices: r.data };
  },

  // Account export — pošle JSON přílohou na email uživatele (POST = email flow).
  exportAccount: async () => {
    const r = await api.post<{ data: { sent: true; email: string } }>("/api/v2/account/export");
    return r.data;
  },

  // Cancel / Delete flow (request → email s 8-char kódem → confirm)
  requestAccountCancel: async (action: "DEACTIVATE" | "DELETE") => {
    const r = await api.post<{
      data: { sent: true; action: "DEACTIVATE" | "DELETE"; email: string; expiresAt: string };
    }>("/api/v2/account/cancel/request", { action });
    return r.data;
  },
  confirmAccountCancel: async (input: { code: string; reason?: string }) => {
    const r = await api.post<{ data: { action: "DEACTIVATE" | "DELETE" } }>(
      "/api/v2/account/cancel/confirm",
      input,
    );
    return r.data;
  },

  // Feedback — submit (BUG / IMPROVEMENT / OTHER / MISSING_TENDER / WRONG_TENDER).
  // MISSING_TENDER má monthly cap 1/měsíc — server vrací 429 s code=MONTHLY_CAP_REACHED.
  // WRONG_TENDER vyžaduje tenderId (hlášení chybné zakázky z detailu).
  // Když jsou attachments, posíláme multipart; jinak JSON (jednodušší pro server).
  submitFeedback: async (input: {
    kind: FeedbackKind;
    message: string;
    tenderId?: string;
    attachments?: { uri: string; name: string; mimeType: string }[];
  }) => {
    if (input.attachments && input.attachments.length > 0) {
      const fd = new FormData();
      fd.append("kind", input.kind);
      fd.append("message", input.message);
      if (input.tenderId) fd.append("tenderId", input.tenderId);
      for (const a of input.attachments) {
        // RN FormData přijímá { uri, name, type } objekt jako file part.
        fd.append("attachments", {
          uri: a.uri,
          name: a.name,
          type: a.mimeType,
        } as unknown as Blob);
      }
      const r = await api.post<{ data: { id: string; createdAt: string } }>(
        "/api/v2/feedback",
        fd,
      );
      return r.data;
    }
    const r = await api.post<{ data: { id: string; createdAt: string } }>(
      "/api/v2/feedback",
      { kind: input.kind, message: input.message, ...(input.tenderId ? { tenderId: input.tenderId } : {}) },
    );
    return r.data;
  },

  // ── AI asistenti: vydání odkazu na balíček zakázky + nastavení ──
  aiShareCreate: (tenderId: number, body: { provider?: string | null; includeProfile?: boolean; locale?: string }) =>
    api.post<{ data: AiShareCreateResult }>(`/api/v2/leads/tenders/${tenderId}/ai-share`, body),
  aiShareDocsStatus: (linkId: string) =>
    api.get<{ data: { total: number; cached: number } }>(`/api/v2/account/ai-share/${linkId}`),
  aiShareSettings: () =>
    api.get<{ data: { prefs: AiSharePrefs; providers: AiProviderView[]; links: AiShareLinkView[] } }>("/api/v2/account/ai-share"),
  aiSharePrefsSave: (patch: Partial<AiSharePrefs>) =>
    api.patch<{ data: { prefs: AiSharePrefs } }>("/api/v2/account/ai-share", patch),
  aiShareRevoke: (linkId: string) =>
    api.delete<{ data: { link: AiShareLinkView } }>(`/api/v2/account/ai-share/${linkId}`),

  /**
   * Detail jedné zakázky bez vazby na shody uživatele — pro odkazy `live-<id>`
   * (marketing capture, sekce Reporty, admin Zpětná vazba). Bez toho obrazovka
   * uměla jen zakázky, které už měl uživatel v seznamu, a na cokoli jiného
   * hlásila „Zakázka nenalezena" (nález 11. 9. 2026 při focení screenshotů).
   */
  liveTenderDetail: async (tenderId: number): Promise<LeadMatchRow | null> => {
    const r = await api.get<{ data: PublicTender | null }>(`/api/v2/leads/tenders/${tenderId}`);
    if (!r?.data) return null;
    return {
      matchId: `live-${tenderId}`,
      filterId: "",
      filterName: "",
      matchedAt: new Date().toISOString(),
      delivered: true,
      viewedAt: null,
      tender: r.data,
    };
  },

  // ── AI analýza zakázky (chat → PDF) — SSE turn jde přes lib/sse.ts ──
  /** Pošle PDF poslední analýzy na email uživatele (zdarma). */
  analysisReportEmail: (tenderId: number, locale: string) =>
    api.post<{ data: { sent: boolean; email: string } }>(
      `/api/v2/leads/tenders/${tenderId}/analysis/report`,
      { locale },
    ),
  analysisGet: (
    tenderId: number,
    opts?: { fresh?: boolean; profileId?: string; locale?: string; withoutProfile?: boolean },
  ) =>
    api.get<{ data: AnalysisState }>(
      `/api/v2/leads/tenders/${tenderId}/analysis`,
      {
        params: {
          ...(opts?.fresh ? { new: 1 } : {}),
          ...(opts?.profileId ? { profileId: opts.profileId } : {}),
          ...(opts?.locale ? { locale: opts.locale } : {}),
          // Volba „spustit bez profilu firmy" — server si ji zapamatuje na účet.
          ...(opts?.withoutProfile ? { withoutProfile: 1 } : {}),
        },
      },
    ),
  /** Přepne profil firmy u analýzy (multi-profil). Po 1. odpovědi zakládá novou session. */
  analysisSetProfile: (tenderId: number, body: { sessionId: string; profileId: string }) =>
    api.post<{ data: { session: AnalysisSession; newSession: boolean } }>(
      `/api/v2/leads/tenders/${tenderId}/analysis/profile`,
      body,
    ),

  // ── AI příprava dokumentace ──
  docPrepGet: (tenderId: number, opts?: { profileId?: string }) =>
    api.get<{ data: DocPrepState }>(
      `/api/v2/leads/tenders/${tenderId}/doc-prep`,
      opts?.profileId ? { params: { profileId: opts.profileId } } : undefined,
    ),
  docPrepGenerate: (tenderId: number, body: DocPrepGenerateInput) =>
    api.post<{ data: { docPrep: DocPrepView; charged: number; balance: number; currency: Currency } }>(
      `/api/v2/leads/tenders/${tenderId}/doc-prep/generate`,
      body,
      // Server má maxDuration=300 — klient nesmí vzdát dřív než on.
      { timeoutMs: LONG_TIMEOUT_MS },
    ),
  docPrepUpload: (tenderId: number, form: FormData) =>
    api.post<{ data: { uploads: { name: string; key: string }[] } }>(
      `/api/v2/leads/tenders/${tenderId}/doc-prep/upload`,
      form,
    ),

  // ── Firemní profil (AI) — multi-profil: profileId? cílí konkrétní profil (bez něj default) ──
  companyProfileGet: (profileId?: string) =>
    api.get<{ data: CompanyProfileView }>(
      "/api/v2/account/company-profile",
      profileId ? { params: { profileId } } : undefined,
    ),
  companyProfileBuild: (questionnaire?: unknown, profileId?: string) =>
    api.post<{ data: CompanyProfileView }>(
      "/api/v2/account/company-profile",
      {
        ...(questionnaire ? { questionnaire } : {}),
        ...(profileId ? { profileId } : {}),
      },
      // Server má maxDuration=300 — klient nesmí vzdát dřív než on.
      { timeoutMs: LONG_TIMEOUT_MS },
    ),
  companyProfileSaveMd: (companyMd: string, profileId?: string) =>
    api.patch<{ data: CompanyProfileView }>("/api/v2/account/company-profile", { companyMd, ...(profileId ? { profileId } : {}) }),
  companyProfileFinalize: (profileId?: string) =>
    api.put<{ data: CompanyProfileView }>("/api/v2/account/company-profile", profileId ? { profileId } : {}),

  // ── Správa firemních profilů (multi-profil) ──
  companyProfilesList: () =>
    api.get<{ data: { profiles: ProfileSummary[]; maxProfiles: number } }>("/api/v2/account/company-profiles"),
  /** Odvození výchozího filtru z IČO (běží na serveru na pozadí; odpověď nečekáme). */
  autoFilter: (body: { ico?: string; country?: string }) =>
    api.post<{ data: { spusteno: boolean } }>("/api/v2/account/auto-filter", body),
  companyProfileCreate: (body: { label?: string; ico?: string }) =>
    api.post<{ data: { profile: ProfileSummary } }>("/api/v2/account/company-profiles", body),
  companyProfileUpdate: (profileId: string, body: { label?: string; isDefault?: boolean }) =>
    api.patch<{ data: { profile: ProfileSummary } }>(`/api/v2/account/company-profiles/${profileId}`, body),
  companyProfileDelete: (profileId: string) =>
    api.delete<{ data: { profiles: ProfileSummary[] } }>(`/api/v2/account/company-profiles/${profileId}`),

  // ── Bid identita ──
  bidIdentityGet: (profileId?: string) =>
    api.get<{ data: BidIdentityView }>(
      "/api/v2/account/bid-identity",
      profileId ? { params: { profileId } } : undefined,
    ),
  bidIdentityEnrich: (profileId?: string) =>
    api.post<{ data: BidIdentityView }>("/api/v2/account/bid-identity", profileId ? { profileId } : {}),
  bidIdentitySave: (body: BidIdentitySaveInput, profileId?: string) =>
    api.put<{ data: BidIdentityView }>("/api/v2/account/bid-identity", { ...body, ...(profileId ? { profileId } : {}) }),

  // ── AI kredit (jen zobrazení; dobití na webu) ──
  aiCreditGet: () => api.get<{ data: AiCreditView }>("/api/v2/account/ai-credit"),
};

export type FeedbackKind = "BUG" | "IMPROVEMENT" | "OTHER" | "MISSING_TENDER" | "WRONG_TENDER";

export type BillingTier = "FREE" | "PAID";
export type BillingState = "TRIAL" | "ACTIVE" | "PAST_DUE" | "SUSPENDED" | "CANCELED";
export type BillingCycle = "MONTHLY" | "YEARLY";
export type BillingMode = "CARD" | "INVOICE";
export type ApiServiceId = "PRICING" | "LEADS" | "PROCUREMENT" | "MANAGEMENT";

export interface BillingProfileShape {
  name: string;
  ico: string;
  dic: string;
  address: string;
  email: string;
  country: string;
}

export interface BillingCardInfo {
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
}

export interface BillingInvoiceLite {
  id: string;
  number: string;
  status: string;
  totalAmount: number;
  pdfPath: string | null;
  paidDate: string | null;
}

export interface BillingServiceRow {
  service: ApiServiceId;
  /** Scope rozlišuje multi-country LEADS (CZ/SK/DE…). Null pro PRICING/PROCUREMENT. */
  scope?: string | null;
  tier: BillingTier;
  state: BillingState;
  trialEndsAt: string | null;
  paidUntil: string | null;
  cancelAtPeriodEnd: boolean;
  /** Cena per cycle PO aplikaci volume discount. */
  priceMonthly: number | null;
  priceYearly: number | null;
  /** Cena před discountem (null pokud žádný discount). Pro strikethrough. */
  priceMonthlyOriginal?: number | null;
  priceYearlyOriginal?: number | null;
  /** 0..1 — kolik volume slevy. 0 pro single-country a non-LEADS. */
  discountPct?: number;
  /** Měna ve které jsou priceMonthly/Yearly (JPY a USD jen pro firmy z JP a US). */
  priceCurrency?: "CZK" | "EUR" | "JPY" | "USD";
}

export interface BillingFullState {
  billingMode: BillingMode | null;
  billingCycle: BillingCycle | null;
  invoiceCurrency: "CZK" | "EUR" | "JPY" | "USD" | null;
  billingProfile: BillingProfileShape;
  card: BillingCardInfo | null;
  invoice: BillingInvoiceLite | null;
  services: BillingServiceRow[];
}

export interface BillingUpdateInput {
  billingMode?: BillingMode;
  billingCycle?: BillingCycle;
  invoiceCurrency?: "CZK" | "EUR";
  billingProfile?: Partial<BillingProfileShape>;
}

export type InvoiceKind = "PROFORMA" | "TAX_DOCUMENT";

export interface InvoiceRow {
  id: string;
  number: string;
  kind: InvoiceKind;
  status: string;
  totalAmount: number;
  /** Měna faktury. Default 'CZK' pro back-compat. */
  currency?: "CZK" | "EUR" | "JPY" | "USD";
  hasPdf: boolean;
  paidDate: string | null;
  createdAt: string;
  cycle: BillingCycle | null;
}
