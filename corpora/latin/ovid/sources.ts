// Pinned sources of Ovid in the Latin reader: book 6 of the Metamorphoses.
//
// LASLA (Université de Liège), lemmatized and tagged, as CIRCSE converted it to CoNLL-U: CC BY-NC-SA 4.0. Release v1.0.1.
//
// Perseus canonical-latinLit (CC BY-SA 4.0): Hugo Magnus's Latin (Gotha, 1892), public domain. The English is the
// reader's own (metamorphoses-6.en.md beside this file).
import { LASLA_COMMIT, PERSEUS_COMMIT } from "../sources";

export const LASLA_FILE = "lasla/OvMETAM06.conllup";
export const LATIN_FILE = "perseus-lat2.xml";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  [LASLA_FILE]: [
    `https://raw.githubusercontent.com/CIRCSE/LASLA/${LASLA_COMMIT}/conllup/Ovidius_Metamorphoseon_OvMETAM06.conllup`,
    "b13e742dfa8590744bc3e2246a79ba026d3eea7173315a1f5fe6b9de0311e202",
  ],
  [LATIN_FILE]: [
    `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0959/phi006/phi0959.phi006.perseus-lat2.xml`,
    "8719b7d375018d4f519561287badb7bc55de57341c136e6ff4c3141bad45d407",
  ],
};
