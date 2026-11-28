/**
 * Klíč zařízení pro potvrzování úkonů (podání nabídky, odemčení hesla k portálu).
 *
 * Dva soukromé klíče (Ed25519 podpisový, X25519 šifrovací) vzniknou v telefonu a uloží se do
 * Keychainu / Android Keystore s požadavkem biometrie (`requireAuthentication`): bez Face ID nebo otisku
 * je systém nevydá a při změně biometrie je zneplatní. Server zná jen veřejné klíče.
 * Vyžaduje sestavení s `faceIDPermission` u expo-secure-store (app.json) – ve starších sestaveních
 * `klicPodporovan()` vrací false a funkce se v aplikaci nenabízí.
 */
import * as SecureStore from "expo-secure-store";
import * as Crypto from "expo-crypto";
import * as Application from "expo-application";
import { b64url, zB64url, verejnyPodpisovy, verejnySifrovaci, podepis, rozbal, zabal, type Obalka } from "./kanon";

const ULOZISTE = "veritra.klic.v1";
/** Veřejný podpisový klíč zvlášť a bez biometrie: jen k rozpoznání, zda telefon klíč má. */
const VEREJNY = "veritra.klic.v1.verejny";
/** První sestavení s Face ID oprávněním (app.json buildNumber / versionCode). */
const MIN_SESTAVENI = 25;

export const nahoda = (n: number) => Crypto.getRandomBytes(n);

export function klicPodporovan(): boolean {
  // Číslo sestavení čteme z nativní části (app.json ho nenese, čísluje ho EAS).
  const nativni = Number(Application.nativeBuildVersion ?? 0);
  return nativni >= MIN_SESTAVENI && SecureStore.canUseBiometricAuthentication();
}

interface Par { podpis: Uint8Array; sifra: Uint8Array }

/** Vytvoří klíče (přepíše případné staré) a vrátí veřejné části k registraci na serveru. */
export async function vytvorKlic(vyzva: string): Promise<{ podpisovyKlic: string; sifrovaciKlic: string }> {
  const par: Par = { podpis: nahoda(32), sifra: nahoda(32) };
  await SecureStore.setItemAsync(ULOZISTE, `${b64url(par.podpis)}.${b64url(par.sifra)}`, {
    requireAuthentication: true,
    authenticationPrompt: vyzva,
    keychainAccessible: SecureStore.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY,
  });
  const podpisovyKlic = verejnyPodpisovy(par.podpis);
  await SecureStore.setItemAsync(VEREJNY, podpisovyKlic);
  return { podpisovyKlic, sifrovaciKlic: verejnySifrovaci(par.sifra) };
}

/** Načte klíče; systém před vydáním vyžádá biometrii s textem `vyzva`. null = klíč v zařízení není. */
async function nacti(vyzva: string): Promise<Par | null> {
  const v = await SecureStore.getItemAsync(ULOZISTE, { requireAuthentication: true, authenticationPrompt: vyzva });
  if (!v) return null;
  const [p, s] = v.split(".");
  return { podpis: zB64url(p), sifra: zB64url(s) };
}

export const verejnyKlicZarizeni = () => SecureStore.getItemAsync(VEREJNY);

export async function smazKlic(): Promise<void> {
  await SecureStore.deleteItemAsync(VEREJNY);
  await SecureStore.deleteItemAsync(ULOZISTE, { requireAuthentication: true });
}

export interface Potvrzeni { podpis: string; obalka?: Obalka }

/**
 * Jedno ověření biometrií: podepíše digest úkonu a, je-li k úkonu heslo portálu, přebalí ho
 * z obálky pro toto zařízení do obálky pro pracovníka tohoto úkonu (vázané na id úkonu).
 */
export async function potvrd(vyzva: string, digest: string, heslo?: { obalka: Obalka; kontext: string; prijemceKlic: string; ukonId: string }): Promise<Potvrzeni | null> {
  const par = await nacti(vyzva);
  if (!par) return null;
  const out: Potvrzeni = { podpis: podepis(digest, par.podpis) };
  if (heslo) out.obalka = zabal(rozbal(heslo.obalka, par.sifra, heslo.kontext), heslo.prijemceKlic, heslo.ukonId, nahoda);
  return out;
}
