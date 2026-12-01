// Pinned sources of the Homeric Hymns in the Ancient Greek reader. Each file is checked against its SHA-256 after
// download.
//
// GLAUx v2.1 (Alek Keersmaekers, KU Leuven; Zenodo 10.5281/zenodo.17295426, CC BY-SA 4.0) is both the text and its
// annotation (lib/glaux-text.ts): its tokens of the Perseus text, each with its line. The English is the reader's own
// (<work>.en.md beside this file).
import { GLAUX_COMMIT } from "../epictetus/sources";

const GLAUX = `https://raw.githubusercontent.com/alekkeersmaekers/glaux/${GLAUX_COMMIT}/xml`;

/** Each work's GLAUx file: its GLAUx number and SHA-256, by work slug. */
export const WORKS = {
  "hymn-to-demeter": ["0013-002", "3103c7310c203adbadb5a82dd4d612abb07cb1494f309a5034dac0d980a959b6"],
} as const satisfies Record<string, readonly [string, string]>;

export type HymnWork = keyof typeof WORKS;
export const glauxFile = (work: HymnWork): string => `${work}.xml`;

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = Object.fromEntries(
  Object.entries(WORKS).map(([work, [file, sha]]) => [glauxFile(work as HymnWork), [`${GLAUX}/${file}.xml`, sha]]),
);
