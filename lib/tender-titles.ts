/**
 * Volba „názvy zakázek v překladu, nebo v originále“ (ukládá se k účtu, sdílená s webem).
 * Malé sdílené úložiště bez závislostí: karty v seznamu, detail i Nastavení čtou stejnou hodnotu.
 */
import { useSyncExternalStore } from "react";
import { api } from "@/lib/api";

export type TenderTitlesMode = "translated" | "original";

let mode: TenderTitlesMode = "translated";
let nacteno = false;
const posluchaci = new Set<() => void>();
const oznam = () => posluchaci.forEach((f) => f());

async function nacti() {
  if (nacteno) return;
  nacteno = true;
  try {
    const r = await api.get<{ data: { mode: TenderTitlesMode } }>("/api/v2/account/tender-titles");
    if (r.data?.mode === "original" || r.data?.mode === "translated") {
      mode = r.data.mode;
      oznam();
    }
  } catch {
    nacteno = false; // zkusí se znovu při dalším použití
  }
}

export function setTenderTitlesMode(next: TenderTitlesMode) {
  mode = next;
  oznam();
  void api.patch("/api/v2/account/tender-titles", { mode: next }).catch(() => {});
}

export function useTenderTitlesMode(): TenderTitlesMode {
  void nacti();
  return useSyncExternalStore(
    (f) => {
      posluchaci.add(f);
      return () => posluchaci.delete(f);
    },
    () => mode,
    () => mode,
  );
}
