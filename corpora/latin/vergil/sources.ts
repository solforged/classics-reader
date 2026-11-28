// Pinned editions of Vergil’s Aeneid: Greenough’s Latin and Williams’s English, via Perseus.
import { PERSEUS_COMMIT } from "../sources";

const PERSEUS = `https://raw.githubusercontent.com/PerseusDL/canonical-latinLit/${PERSEUS_COMMIT}/data/phi0690/phi003`;

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "greenough.xml": [`${PERSEUS}/phi0690.phi003.perseus-lat2.xml`, "e639e6a0e27427ef28031850c4d73aa2b63b9f2cf8a5cf584b37685c52fb874c"],
  "williams.xml": [`${PERSEUS}/phi0690.phi003.perseus-eng2.xml`, "d90941028d778852a947c492648636de0696c930a8eae8c5305c81a79664d1d3"],
};
