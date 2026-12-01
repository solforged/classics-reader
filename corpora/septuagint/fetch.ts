// Downloads the Septuagint edition's pinned sources (sources.ts) into .cache/sources/septuagint, and the dictionaries it
// shares with the Ancient Greek reader into that reader's cache, .cache/sources/greek. Checks the Wiktionary extract
// the Ancient Greek readers share (packs/grc/data); with --kaikki, rewrites it for the lemmas of all of them
// (packs/grc/build/wiktionary.ts). Exports this edition's lemmas for that rewrite.
import { join } from "node:path";
import { GRC_BIBLE_DICTIONARIES } from "../../packs/grc/build/sources";
import { keepWiktionary } from "../../packs/grc/build/wiktionary";
import { cacheDir, fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { fixWord } from "./annotation";
import { BOOKS } from "./books";
import { readLxxMorph } from "./lib/lxxmorph";
import { lxxMorphFile, SOURCES } from "./sources";

export const CACHE = cacheDir("septuagint");

/** The lemmas of the text, for the Ancient Greek readers' shared Wiktionary extract. */
export async function wiktionaryKeys(): Promise<Set<string>> {
  const lemmas = new Set<string>();
  for (const book of BOOKS) {
    for (const verse of readLxxMorph(await Bun.file(join(CACHE, lxxMorphFile(book.file))).text(), book.file)) {
      for (const word of verse.words) lemmas.add(fixWord(book.file, verse.ref, word).lemma);
    }
  }
  return lemmas;
}

/**
 * The downloads and the extract's check or rewrite. Not awaited at the top level: the rewrite imports every Ancient
 * Greek reader's fetch.ts (sharedWiktionaryKeys), this one included, which must have finished evaluating by then.
 */
async function main(): Promise<void> {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "septuagint", sources: SOURCES }, force);
  await fetchPinned({ reader: "greek", sources: GRC_BIBLE_DICTIONARIES }, force);
  await keepWiktionary(() => sharedWiktionaryKeys("grc"), process.argv.includes("--kaikki"), force);
}

if (import.meta.main) void main();
