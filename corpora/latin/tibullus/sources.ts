// Pinned sources of Tibullus in the Latin reader: the first book of the Elegies.
//
// LASLA (Université de Liège), lemmatized and tagged, as CIRCSE converted it to CoNLL-U: CC BY-NC-SA 4.0. Release v1.0.1.
//
// Perseus canonical-latinLit (CC BY-SA 4.0): J. P. Postgate's Latin (Oxford, 1905), public domain. The English is the
// reader's own (tibullus-1.en.md beside this file).
import { LASLA_COMMIT, PERSEUS_COMMIT } from "../sources";

export const LASLA_FILE = "lasla/TibEleg1.conllup";
export const LATIN_FILE = "perseus-lat2.xml";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  [LASLA_FILE]: [
    `https://raw.githubusercontent.com/CIRCSE/LASLA/${LASLA_COMMIT}/conllup/Tibullus_TibElegiae_TibEleg1.conllup`,
    "3c1cda8d93c454d5cece349c89d650df2f60f1e35e61d818ecfb6bc11af7b6a4",
  ],
  [LATIN_FILE]: [
    `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0660/phi001/phi0660.phi001.perseus-lat2.xml`,
    "bcbec6571f86a3f34717cb88f039432af72495d1270ac39fcf239a1ed39b97b8",
  ],
};
