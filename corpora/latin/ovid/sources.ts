// Pinned sources of Ovid in the Latin reader: books 6 and 10 of the Metamorphoses.
//
// LASLA (Université de Liège), lemmatized and tagged, as CIRCSE converted it to CoNLL-U: CC BY-NC-SA 4.0. Release v1.0.1.
// LASLA's file of book 10 holds book 9 as well.
//
// Perseus canonical-latinLit (CC BY-SA 4.0): Hugo Magnus's Latin (Gotha, 1892), public domain. The English is the
// reader's own (metamorphoses-<book>.en.md beside this file).
import { LASLA_COMMIT, PERSEUS_COMMIT } from "../sources";

/** LASLA's file of each book: its name in LASLA and SHA-256. */
const LASLA_BOOKS = {
  6: ["OvMETAM06", "b13e742dfa8590744bc3e2246a79ba026d3eea7173315a1f5fe6b9de0311e202"],
  10: ["OvMETAM0910", "b0f520aba71facb4b5914a0c321a2327d198a9e1446b9b1a180740fcc0e907ea"],
} as const satisfies Record<number, readonly [string, string]>;

export type OvidBook = keyof typeof LASLA_BOOKS;
export const laslaFile = (book: OvidBook): string => `lasla/${LASLA_BOOKS[book][0]}.conllup`;
export const LATIN_FILE = "perseus-lat2.xml";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  ...Object.fromEntries(Object.entries(LASLA_BOOKS).map(([book, [name, sha]]) => [
    laslaFile(Number(book) as OvidBook),
    [`https://raw.githubusercontent.com/CIRCSE/LASLA/${LASLA_COMMIT}/conllup/Ovidius_Metamorphoseon_${name}.conllup`, sha],
  ])),
  [LATIN_FILE]: [
    `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0959/phi006/phi0959.phi006.perseus-lat2.xml`,
    "8719b7d375018d4f519561287badb7bc55de57341c136e6ff4c3141bad45d407",
  ],
};
