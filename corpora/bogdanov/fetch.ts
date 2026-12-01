// Downloads the pinned Bogdanov FB2 source (sources.ts) into .cache/sources/bogdanov and checks the vendored CoNLL-U
// files and the Russian Wiktionary extract (packs/rus/build/wiktionary.ts); with --kaikki, rewrites the extract from
// kaikki.org's dump for the lemmas of every Russian reader, these units' among them (wiktionaryKeys).
import { join } from "node:path";
import { pack } from "../../packs/rus";
import { keepExtract } from "../../packs/rus/build/wiktionary";
import { UDPIPE } from "../../packs/rus/build/udpipe";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { cacheDir, fetchPinned } from "../../scripts/core/fetch";
import { readPinned } from "../../scripts/core/pins";
import { CONLLU_SHA, MIRRORS, SOURCES, TEKTOLOGY_CONLLU_SHA } from "./sources";
import { TEKTOLOGY_DATA } from "./tektology";

export const CACHE = cacheDir("bogdanov");
export const DATA = join(import.meta.dir, "data");

/** Every vendored CoNLL-U unit: [unit, path, pinned SHA-256]. */
export const CONLLU_UNITS: readonly (readonly [string, string, string])[] = [
  ...Object.entries(CONLLU_SHA).map(([unit, sha]) => [unit, join(DATA, "conllu", `${unit}.conllu`), sha] as const),
  ...Object.entries(TEKTOLOGY_CONLLU_SHA).map(([unit, sha]) => [unit, join(TEKTOLOGY_DATA, "conllu", `${unit}.conllu`), sha] as const),
];

/** The folded lemmas of the units, and of the repaired lemmas (LEMMA_ALIASES in build.ts): what the reader needs of Wiktionary. */
export async function wiktionaryKeys(): Promise<Set<string>> {
  const keys = new Set<string>();
  for (const [unit, path] of CONLLU_UNITS) {
    const text = await Bun.file(path).text();
    for (const par of parseConlluUnit(text, unit, UDPIPE)) {
      for (const sent of par.sentences) {
        for (const surf of sent.surfaces) {
          for (const w of surf.words) keys.add(pack.fold(w.lemma));
        }
      }
    }
  }
  for (const alias of ["путы", "мох"]) keys.add(pack.fold(alias));
  return keys;
}

async function main(): Promise<void> {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "bogdanov", sources: SOURCES, mirrors: MIRRORS }, force);
  for (const [unit, path, expected] of CONLLU_UNITS) {
    await readPinned(path, expected, `${unit}.conllu`);
    console.log(`checked ${unit}.conllu`);
  }
  await keepExtract(process.argv.includes("--kaikki"), force);
}

if (import.meta.main) void main();
