/**
 * Placení zemí po zkušební době (Android a iOS bez IAP) — stejná logika jako web
 * (onboarding/countries, BillingSetup). Server rozhoduje, jak se platí:
 * karta (doplatek / Stripe Checkout) nebo zálohová faktura. Částku vždy dodá server.
 */
import { Alert } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { endpoints } from "@/lib/endpoints";
import { ApiError } from "@/lib/api";
import type { useI18n } from "@/lib/i18n";

type Prekladac = ReturnType<typeof useI18n>["t"];

export type PlatbaVysledek = "zaplaceno" | "checkout" | "faktura" | "zruseno";

/** Zálohová faktura na dané země; cyklus účtu z /billing (výchozí MONTHLY). */
export async function zalohovaFakturaNaZeme(scopes: string[]): Promise<void> {
  const billing = await endpoints.getBilling().catch(() => null);
  await endpoints.createProforma(billing?.billingCycle ?? "MONTHLY", scopes);
}

function potvrdit(t: Prekladac, scopes: string[], castka: string): Promise<boolean> {
  return new Promise((resolve) => {
    Alert.alert(
      t("onboardingCountries", "payConfirmTitle"),
      t("onboardingCountries", "payConfirmBody", { countries: scopes.join(", "), amount: castka }),
      [
        { text: t("onboardingCountries", "payCancel"), style: "cancel", onPress: () => resolve(false) },
        { text: t("onboardingCountries", "pay"), onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) },
    );
  });
}

/**
 * Zaplatí země kartou. Při běžícím předplatném nejdřív náhled s potvrzením doplatku;
 * účet platící fakturou dostane rovnou zálohovou fakturu.
 * Chyby (odmítnutá karta apod.) se propagují jako ApiError se zprávou pro uživatele.
 */
export async function zaplatitZemeKartou(scopes: string[], t: Prekladac): Promise<PlatbaVysledek> {
  let d = await endpoints.pridatZeme(scopes, true);
  if (d.stav === "potvrdit") {
    if (!(await potvrdit(t, scopes, d.castka))) return "zruseno";
    d = await endpoints.pridatZeme(scopes);
  }
  if (d.stav === "checkout") {
    await WebBrowser.openBrowserAsync(d.url);
    return "checkout";
  }
  if (d.stav === "faktura") {
    await zalohovaFakturaNaZeme(scopes);
    return "faktura";
  }
  return "zaplaceno";
}

export function chybaPlatby(e: unknown, fallback: string): string {
  return e instanceof ApiError || e instanceof Error ? e.message || fallback : fallback;
}

/** Zpráva pro uživatele podle výsledku (zrušeno / checkout = bez zprávy). */
export function zpravaPlatby(v: PlatbaVysledek, t: Prekladac): string | null {
  if (v === "zaplaceno") return t("onboardingCountries", "paidNotice");
  if (v === "faktura") return t("onboardingCountries", "invoiceNotice");
  return null;
}
