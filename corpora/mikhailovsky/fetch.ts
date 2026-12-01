// Downloads the pinned Wikisource raw text (sources.ts) into .cache/sources/mikhailovsky and checks the vendored
// CoNLL-U files and the Russian Wiktionary extract (packs/rus/build/wiktionary.ts); with --kaikki, rewrites the extract
// from kaikki.org's dump for the lemmas of every Russian reader, these units' among them (wiktionaryKeys).
import { join } from "node:path";
import { pack } from "../../packs/rus";
import { UDPIPE } from "../../packs/rus/build/udpipe";
import { keepExtract } from "../../packs/rus/build/wiktionary";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { cacheDir, fetchPinned } from "../../scripts/core/fetch";
import { readPinned } from "../../scripts/core/pins";
import { CONLLU_SHA, SOURCES } from "./sources";

export const CACHE = cacheDir("mikhailovsky");
export const DATA = join(import.meta.dir, "data");

/** Extra repaired lemmas (kept in sync with LEMMA_ALIASES in build.ts). */
export const EXTRA_LEMMAS: readonly string[] = [
  "ротный",
  "молебен",
  "мор",
  "это",
  "он",
  "жаться",
  "реветь",
  "колебаться",
  "настолько",
  "благородный",
  "подлый",
  "приспособленный",
  "военный",
  "патриций",
];

/** The folded lemmas of the units and the repaired ones: what the reader needs of Wiktionary. */
export async function wiktionaryKeys(): Promise<Set<string>> {
  const keys = new Set<string>();
  for (const unit of Object.keys(CONLLU_SHA)) {
    const text = await Bun.file(join(DATA, "conllu", `${unit}.conllu`)).text();
    for (const par of parseConlluUnit(text, unit, UDPIPE)) {
      for (const sent of par.sentences) {
        for (const surf of sent.surfaces) {
          for (const w of surf.words) keys.add(pack.fold(w.lemma));
        }
      }
    }
  }
  for (const alias of EXTRA_LEMMAS) keys.add(pack.fold(alias));
  return keys;
}

async function main(): Promise<void> {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "mikhailovsky", sources: SOURCES }, force);
  for (const [unit, expected] of Object.entries(CONLLU_SHA)) {
    const path = join(DATA, "conllu", `${unit}.conllu`);
    await readPinned(path, expected, `corpora/mikhailovsky/data/conllu/${unit}.conllu`);
    console.log(`checked corpora/mikhailovsky/data/conllu/${unit}.conllu`);
  }
  await keepExtract(process.argv.includes("--kaikki"), force);
}

if (import.meta.main) void main();
