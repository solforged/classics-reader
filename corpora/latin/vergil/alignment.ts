// Joins Greenough's printed words (Perseus) to LASLA's annotated tokens, line by line (packs/lat/build/align.ts).
// LASLA follows another edition: on some lines a word is spelled differently (ruont for ruunt, omnis for omnes) or is
// another word altogether (adorat for adoret). Spellings keep LASLA's annotation; different words are listed in
// READINGS and get candidate analyses instead. Lines 610 and 701 order two words differently and pair by spelling.
import { alignWords, type AlignedWord } from "../../../packs/lat/build/align";
import type { LaslaToken } from "../../../packs/lat/build/lasla";

/**
 * Greenough's reading where LASLA's edition has another word or form ("line word": LASLA's word). LASLA's annotation
 * describes its own reading, so these words take analyses LASLA gives the printed form elsewhere in the Latin texts.
 */
export const READINGS: Readonly<Record<string, string>> = {
  "48 adoret": "adorat", // subjunctive, not indicative
  "211 deripiunt": "diripiunt", // dēripiō, not dīripiō
  "236 omni": "omnis", // ablative singular with dicione, not accusative plural
  "281 mecumque": "mecum", // with -que
  "365 cernis": "cernes", // present, not future
  "374 componat": "componet", // subjunctive, not future
  "441 umbra": "umbrae", // ablative, not genitive
  "513 perculsus": "percussus", // percellō, not percutiō
  "550 arvaque": "armaque",
  "604 iustitia": "iustitiae", // nominative, not genitive
  "642 antiqua": "antiquae", // ablative with origine, not genitive
  "656 ita": "iter",
  "668 iniquae": "acerbae",
  "670 Hunc": "nunc",
};

/** A printed line's words paired with LASLA's tokens; throws when the counts differ or a pair is unexplained. */
export function alignLine(n: number, text: string, tokens: readonly LaslaToken[], used: Set<string>): AlignedWord[] {
  const words = (text.match(/\p{L}+/gu) ?? []).map((surface) => ({ surface, cite: String(n) }));
  return alignWords(`Aeneid 1.${n}`, words, tokens, READINGS, used);
}
