import { useSyncExternalStore } from "react";
import { useMutation, useQueryClient, type QueryKey } from "@tanstack/react-query";
import { endpoints, type LeadMatchRow } from "./endpoints";

/**
 * Zakázky vyloučené palcem dolů v této relaci. Seznam je skrývá i tehdy, když
 * odpověď dotazu odeslaného před uložením vyloučení dorazí až po něm a cache
 * přepíše (feedback V-2026-2635: karta se po 2 s vrátila).
 */
let vyloucene = new Set<number>();
const posluchaci = new Set<() => void>();
function nastavVyloucene(next: Set<number>) {
  vyloucene = next;
  posluchaci.forEach((f) => f());
}
export function useLokalneVyloucene(): Set<number> {
  return useSyncExternalStore(
    (f) => { posluchaci.add(f); return () => { posluchaci.delete(f); }; },
    () => vyloucene,
  );
}

/**
 * Zakázka právě vyřazená palcem dolů, ke které se uživatele zeptáme na důvod
 * (lišta ExcludeReasonBar). Důvod je nepovinný, lišta po chvíli sama zmizí.
 */
export interface KDuvodu { tenderId: number; filterId: string | null }
let kDuvodu: KDuvodu | null = null;
const posluchaciDuvodu = new Set<() => void>();
export function nastavKDuvodu(next: KDuvodu | null) {
  kDuvodu = next;
  posluchaciDuvodu.forEach((f) => f());
}
export function useKDuvodu(): KDuvodu | null {
  return useSyncExternalStore(
    (f) => { posluchaciDuvodu.add(f); return () => { posluchaciDuvodu.delete(f); }; },
    () => kDuvodu,
  );
}

type Status = "STARRED" | "EXCLUDED" | "NONE";

interface MatchesPage {
  matches: LeadMatchRow[];
  nextCursor: string | null;
}

interface InfiniteData {
  pages: MatchesPage[];
  pageParams: unknown[];
}

/**
 * Optimistický toggle hvězdičky / vyloučení zakázky. UI se okamžitě upraví
 * (žádný viditelný refresh), API se volá v pozadí. Při chybě se vrátí jen ta zakázka.
 *
 * Logika filtrace v cache podle view (= queryKey[1]):
 *   - ["matches","starred"] → unstar (NONE) odstraní řádek z listu
 *   - jakákoli matches query → EXCLUDED odstraní řádek
 *   - jinak jen update flagů, řádek zůstává
 */
export function useToggleTenderPreference() {
  const qc = useQueryClient();
  return useMutation({
    // filterId: filtr, ve kterém uživatel zakázku vyřadil (server k palci dolů uloží příčinu shody)
    mutationFn: ({ tenderId, status, filterId }: { tenderId: number; status: Status; filterId?: string | null }) =>
      endpoints.setTenderPreference(tenderId, status, filterId),
    onMutate: async ({ tenderId, status, filterId }) => {
      const pred = vyloucene.has(tenderId);
      if (status === "EXCLUDED" && !pred) nastavVyloucene(new Set(vyloucene).add(tenderId));
      if (status === "EXCLUDED") nastavKDuvodu({ tenderId, filterId: filterId ?? null });
      else if (kDuvodu?.tenderId === tenderId) nastavKDuvodu(null);
      if (status !== "EXCLUDED" && pred) { const n = new Set(vyloucene); n.delete(tenderId); nastavVyloucene(n); }
      await qc.cancelQueries({ queryKey: ["matches"] });
      const snapshots = qc.getQueriesData<InfiniteData>({ queryKey: ["matches"] });

      for (const [key, data] of snapshots) {
        if (!data) continue;
        const isStarredView = Array.isArray(key) && key[1] === "starred";
        const next: InfiniteData = {
          ...data,
          pages: data.pages.map((page) => ({
            ...page,
            matches: page.matches
              .map((m) => {
                if (m.tender.id !== tenderId) return m;
                return {
                  ...m,
                  tender: {
                    ...m.tender,
                    starred: status === "STARRED",
                    excluded: status === "EXCLUDED",
                  },
                };
              })
              .filter((m) => {
                if (m.tender.id !== tenderId) return true;
                if (status === "EXCLUDED") return false;
                if (isStarredView && status !== "STARRED") return false;
                return true;
              }),
          })),
        };
        qc.setQueryData<InfiniteData>(key as QueryKey, next);
      }
      return { pred };
    },
    // Při chybě vrátit jen tuhle zakázku, ne celý snímek: ten by vrátil i karty
    // vyloučené mezitím. Seznam se pak načte znovu se stavem ze serveru.
    onError: (_err, { tenderId }, ctx) => {
      const n = new Set(vyloucene);
      if (ctx?.pred) n.add(tenderId); else n.delete(tenderId);
      nastavVyloucene(n);
      if (kDuvodu?.tenderId === tenderId) nastavKDuvodu(null);
      void qc.invalidateQueries({ queryKey: ["matches"] });
    },
    // Žádný invalidate v onSettled — UI už ukazuje správný stav z optimistic
    // update. Background refetch by jen způsobil viditelný flicker.
  });
}
