/**
 * Úkony potvrzované klíčem v telefonu: kanonický tvar, podpis a obálka.
 * MUSÍ počítat přesně totéž co web `src/lib/ukony/kanon.ts` (VERZE u1); změna jen na obou stranách naráz.
 * Čisté JS (@noble), bez nativních modulů. Klíče a biometrii řeší klic.ts.
 */
import { ed25519, x25519 } from "@noble/curves/ed25519";
import { sha256 } from "@noble/hashes/sha2";
import { hkdf } from "@noble/hashes/hkdf";
import { gcm } from "@noble/ciphers/aes";

export const VERZE = "u1";
export const OBALKA_INFO = "veritra-obalka-v1";

const enc = new TextEncoder();
/** UTF-8 dekódování bez TextDecoder (v Hermesu chybí). */
function dekoduj(b: Uint8Array): string {
  let s = "";
  for (let i = 0; i < b.length; ) {
    const c = b[i++];
    let cp: number;
    if (c < 0x80) cp = c;
    else if (c < 0xe0) cp = ((c & 0x1f) << 6) | (b[i++] & 0x3f);
    else if (c < 0xf0) { cp = ((c & 0x0f) << 12) | ((b[i] & 0x3f) << 6) | (b[i + 1] & 0x3f); i += 2; }
    else { cp = ((c & 0x07) << 18) | ((b[i] & 0x3f) << 12) | ((b[i + 1] & 0x3f) << 6) | (b[i + 2] & 0x3f); i += 3; }
    s += String.fromCodePoint(cp);
  }
  return s;
}
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

export function b64url(b: Uint8Array): string {
  let s = "";
  for (let i = 0; i < b.length; i += 3) {
    const n = (b[i] << 16) | ((b[i + 1] ?? 0) << 8) | (b[i + 2] ?? 0);
    s += B64[n >> 18] + B64[(n >> 12) & 63] + (i + 1 < b.length ? B64[(n >> 6) & 63] : "") + (i + 2 < b.length ? B64[n & 63] : "");
  }
  return s;
}
export function zB64url(s: string): Uint8Array {
  const cisty = s.replace(/=+$/, "");
  const out = new Uint8Array(Math.floor((cisty.length * 3) / 4));
  let o = 0;
  for (let i = 0; i < cisty.length; i += 4) {
    const c = [0, 1, 2, 3].map((k) => (i + k < cisty.length ? B64.indexOf(cisty[i + k]) : 0));
    const n = (c[0] << 18) | (c[1] << 12) | (c[2] << 6) | c[3];
    if (o < out.length) out[o++] = n >> 16;
    if (o < out.length) out[o++] = (n >> 8) & 255;
    if (o < out.length) out[o++] = n & 255;
  }
  return out;
}
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
export const sha256hex = (s: string) => hex(sha256(enc.encode(s)));

export interface SouborManifestu { nazev: string; sha256: string; velikost: number }
export const otiskManifestu = (soubory: SouborManifestu[]) =>
  sha256hex(soubory.map((s) => `${s.nazev}\t${s.sha256.toLowerCase()}\t${s.velikost}`).join("\n"));

export interface UkonKanon { druh: string; id: string; userId: string; nonce: string; expiresAt: string; hash: string; polozky: string[] }

export function kanonickyTvar(u: UkonKanon): string {
  const cisty = (s: string) => s.replace(/[|\n\r]/g, " ");
  return [VERZE, cisty(u.druh), u.id, u.userId, u.nonce, u.expiresAt, u.hash, u.polozky.map(cisty).join("\n")].join("|");
}
export const spoctiDigest = (kanonicky: string) => sha256hex(kanonicky);

/** Podpis digestu (text hex) soukromým klíčem Ed25519 (32 B). */
export const podepis = (digest: string, soukromy: Uint8Array) => b64url(ed25519.sign(enc.encode(digest), soukromy));
export const verejnyPodpisovy = (soukromy: Uint8Array) => b64url(ed25519.getPublicKey(soukromy));
export const verejnySifrovaci = (soukromy: Uint8Array) => b64url(x25519.getPublicKey(soukromy));

export interface Obalka { epk: string; nonce: string; sifra: string }

const klicObalky = (sdilene: Uint8Array, epk: Uint8Array, prijemce: Uint8Array) => {
  const sul = new Uint8Array(64); sul.set(epk, 0); sul.set(prijemce, 32);
  return hkdf(sha256, sdilene, sul, enc.encode(OBALKA_INFO), 32);
};

/** Zašifruje tajemství pro příjemce (X25519 veřejný klíč). `nahoda(n)` dodá n náhodných bajtů. */
export function zabal(tajemstvi: string, prijemceB64: string, kontext: string, nahoda: (n: number) => Uint8Array): Obalka {
  const prijemce = zB64url(prijemceB64);
  const esk = nahoda(32);
  const epk = x25519.getPublicKey(esk);
  const nonce = nahoda(12);
  const ct = gcm(klicObalky(x25519.getSharedSecret(esk, prijemce), epk, prijemce), nonce, enc.encode(kontext)).encrypt(enc.encode(tajemstvi));
  return { epk: b64url(epk), nonce: b64url(nonce), sifra: b64url(ct) };
}

/** Otevře obálku určenou tomuto zařízení. */
export function rozbal(o: Obalka, soukromy: Uint8Array, kontext: string): string {
  const epk = zB64url(o.epk);
  const prijemce = x25519.getPublicKey(soukromy);
  const pt = gcm(klicObalky(x25519.getSharedSecret(soukromy, epk), epk, prijemce), zB64url(o.nonce), enc.encode(kontext)).decrypt(zB64url(o.sifra));
  return dekoduj(pt);
}
