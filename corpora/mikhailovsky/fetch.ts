// Downloads the pinned Wikisource raw text (sources.ts) into .cache/sources/mikhailovsky, checks the vendored
// CoNLL-U files and Wiktionary extract in data/; with --kaikki, rewrites data/wiktionary.jsonl from kaikki.org's
// Russian dump for the lemmas attested in the vendored CoNLL-U units.
import { join } from "node:path";
import { pack } from "../../packs/rus";
import { cacheDir, fetchPinned, keepWiktionary } from "../../scripts/core/fetch";
import { parseConlluUnit } from "./lib/conllu";
import { CONLLU_SHA, KAIKKI_URL, SOURCES, WIKTIONARY_SHA } from "./sources";

export const CACHE = cacheDir("mikhailovsky");
export const DATA = join(import.meta.dir, "data");
export const WIKTIONARY = join(DATA, "wiktionary.jsonl");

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

const sha256 = (bytes: Uint8Array): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "mikhailovsky", sources: SOURCES }, force);
  for (const [unit, expected] of Object.entries(CONLLU_SHA)) {
    const path = join(DATA, "conllu", `${unit}.conllu`);
    const actual = sha256(await Bun.file(path).bytes());
    if (actual !== expected) {
      throw new Error(`corpora/mikhailovsky/data/conllu/${unit}.conllu: SHA-256 ${actual}, expected ${expected}`);
    }
    console.log(`checked corpora/mikhailovsky/data/conllu/${unit}.conllu`);
  }
  await keepWiktionary({
    reader: "mikhailovsky",
    path: WIKTIONARY,
    sha: WIKTIONARY_SHA,
    url: KAIKKI_URL,
    language: "Russian",
    fold: pack.fold,
    keys: async () => {
      const keys = new Set<string>();
      for (const unit of Object.keys(CONLLU_SHA)) {
        const text = await Bun.file(join(DATA, "conllu", `${unit}.conllu`)).text();
        for (const par of parseConlluUnit(text, unit)) {
          for (const sent of par.sentences) {
            for (const surf of sent.surfaces) {
              for (const w of surf.words) keys.add(pack.fold(w.lemma));
            }
          }
        }
      }
      for (const alias of EXTRA_LEMMAS) keys.add(pack.fold(alias));
      return keys;
    },
  }, process.argv.includes("--kaikki"), force);
}
