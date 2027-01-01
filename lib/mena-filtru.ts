/**
 * Měna limitů hodnoty ve filtru (stejné jako web src/lib/mena-filtru.ts): uložené limity jsou vždy v CZK,
 * česky se zadávají a ukazují v korunách, ve všech ostatních jazycích v eurech (Michal 1. 1. 2027).
 */
import { useQuery } from "@tanstack/react-query";
import { endpoints } from "./endpoints";

/** Použije se, jen než se kurz načte nebo když to selže. */
const ZALOZNI_CZK_ZA_EUR = 24.5;

/** CZK → měna zobrazení. Kurz se od uložení mohl pohnout, proto se částka přichytí k blízkému kulatému číslu. */
export function zCzk(czk: number, kurz: number): number {
  if (kurz === 1) return czk;
  const eur = czk / kurz;
  if (eur <= 0) return 0;
  const zaokrouhli = (platnych: number) => Number(eur.toPrecision(platnych));
  for (const p of [1, 2]) if (Math.abs(zaokrouhli(p) - eur) / eur < 0.01) return zaokrouhli(p);
  return Math.round(zaokrouhli(3));
}

export const doCzk = (castka: number, kurz: number): number => (kurz === 1 ? castka : Math.round(castka * kurz));

/** Hodnota z pole formuláře → CZK. Nezměněný limit zůstane přesně, jak byl uložený. */
export function zPole(text: string, puvodniCzk: number | null, kurz: number): number | null {
  if (puvodniCzk != null && text === String(zCzk(puvodniCzk, kurz))) return puvodniCzk;
  const castka = Number(text.replace(/\s/g, "").replace(",", "."));
  return castka > 0 ? doCzk(castka, kurz) : null;
}

/** Kompaktně a jazykově neutrálně: 2M, 1.5M, 500k. Vstup v CZK. */
export function kratce(czk: number, kurz: number): string {
  const n = zCzk(czk, kurz);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}k`;
  return String(n);
}

/** Kolik CZK je 1 jednotka měny filtru v daném jazyce (česky 1). */
export function useKurzFiltru(locale: string): number {
  const ceskyText = locale === "cs";
  const q = useQuery({ queryKey: ["kurz-filtru"], queryFn: endpoints.kurzFiltru, enabled: !ceskyText, staleTime: 3600_000 });
  return ceskyText ? 1 : (q.data ?? ZALOZNI_CZK_ZA_EUR);
}
