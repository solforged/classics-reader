// Pinned sources of Tacitus in the Latin reader: the Germania.
//
// LASLA (Université de Liège), lemmatized and tagged, as CIRCSE converted it to CoNLL-U: CC BY-NC-SA 4.0. Release v1.0.1.
//
// Perseus canonical-latinLit (CC BY-SA 4.0): Henry Furneaux's Latin (Cornelii Taciti Opera Minora, Oxford, 1900),
// public domain. The English is the reader's own (germania.en.md beside this file).
import { LASLA_COMMIT, PERSEUS_COMMIT } from "../sources";

export const LASLA_FILE = "lasla/TacGerma.conllup";
export const LATIN_FILE = "perseus-lat2.xml";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  [LASLA_FILE]: [
    `https://raw.githubusercontent.com/CIRCSE/LASLA/${LASLA_COMMIT}/conllup/Tacitus_TacGermania_TacGerma.conllup`,
    "3ad878f1c238bfdbee4caf688aa978cf147f54a49971a069dc12d4640ef22d47",
  ],
  [LATIN_FILE]: [
    `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi1351/phi002/phi1351.phi002.perseus-lat2.xml`,
    "ecc70d87e3f8d6ef00ed30e8bf41ecd85841fcc8852b8e1884cb979b7f9f74a1",
  ],
};
