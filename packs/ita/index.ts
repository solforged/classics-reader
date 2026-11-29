import type { LanguagePack } from "../../src/lang/types";
import { DICTIONARIES } from "./dictionaries";
import { describeMorph } from "./morph";
import { morphCells, paradigmKind } from "./paradigm";
import { fold, searchKey } from "./spelling";
import { paradigmHtml } from "./tables";

export const pack: LanguagePack = {
  code: "it",
  // Dante's Tuscan and Machiavelli's sixteenth-century Florentine share this pack.
  name: "Italian",
  fold,
  searchKey,
  describeMorph,
  dictionaries: DICTIONARIES,
  tables: {
    kind: paradigmKind,
    cells: morphCells,
    heading: (kind) => (kind === "verb" ? "Conjugation" : "Declension"),
    html: paradigmHtml,
  },
};
