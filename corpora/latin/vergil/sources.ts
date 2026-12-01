// Pinned editions of Vergil: Greenough’s Latin of the Aeneid and Williams’s English, and Greenough’s Latin of the
// Eclogues with LASLA's annotation (CC BY-NC-SA 4.0), whose English is the reader's own (eclogues.en.md), via Perseus.
// The Aeneid's LASLA files are pinned with the other books of LASLA (../sources.ts).
import { LASLA_COMMIT, PERSEUS_COMMIT } from "../sources";

const PERSEUS = `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0690/phi003`;

export const ECLOGUES_LATIN = "eclogues.xml";
export const ECLOGUES_LASLA = "lasla/VergEclo.conllup";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "greenough.xml": [`${PERSEUS}/phi0690.phi003.perseus-lat2.xml`, "e639e6a0e27427ef28031850c4d73aa2b63b9f2cf8a5cf584b37685c52fb874c"],
  "williams.xml": [`${PERSEUS}/phi0690.phi003.perseus-eng2.xml`, "d90941028d778852a947c492648636de0696c930a8eae8c5305c81a79664d1d3"],
  [ECLOGUES_LATIN]: [
    `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0690/phi001/phi0690.phi001.perseus-lat2.xml`,
    "9ee345595bb859b452b421df0dd32eb4b9f99e3abaa383fafbb8ec9832299005",
  ],
  [ECLOGUES_LASLA]: [
    `https://raw.githubusercontent.com/CIRCSE/LASLA/${LASLA_COMMIT}/conllup/Vergilius_Eclogae_VergEclo.conllup`,
    "14897e5a2cd1df668da66fa570deb33eb6670fdef86888e4a505cf4cb9db3b4b",
  ],
};
