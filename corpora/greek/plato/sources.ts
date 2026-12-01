// Pinned sources of Plato in the Ancient Greek reader. Each file is checked against its SHA-256 after download.
//
// GLAUx v2.1 (Alek Keersmaekers, KU Leuven; Zenodo 10.5281/zenodo.17295426, CC BY-SA 4.0) is both the text and its
// annotation (lib/glaux-text.ts): its tokens of Burnet's Oxford text as Perseus gives it, each with its Stephanus
// section. The English is the reader's own (<work>.en.md beside this file).
import { GLAUX_COMMIT } from "../epictetus/sources";

const GLAUX = `https://raw.githubusercontent.com/alekkeersmaekers/glaux/${GLAUX_COMMIT}/xml`;

/** Each work's GLAUx file: its cache path, its GLAUx number and SHA-256. */
export const WORKS = {
  euthyphro: ["0059-001", "9bd6c59db1c2f33c1532ce19c8cd6a21aabe03341339ecb2c9c06eb752919893"],
  apology: ["0059-002", "ba1caa1949386974fd70d7f9dc5d149a21fcf4fa3eb0529774aace5789c97da5"],
  crito: ["0059-003", "a6753876122130ad9e16add169720fe7b1221cb358fe7a8744313a2e8d69e1f1"],
  ion: ["0059-027", "60ebdbfc22b1dc7e30a351587fbba3f8c59876e16ae90d311e1f01dd306d6051"],
} as const satisfies Record<string, readonly [string, string]>;

export type PlatoWork = keyof typeof WORKS;
export const glauxFile = (work: PlatoWork): string => `${work}.xml`;

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = Object.fromEntries(
  Object.entries(WORKS).map(([work, [file, sha]]) => [glauxFile(work as PlatoWork), [`${GLAUX}/${file}.xml`, sha]]),
);
