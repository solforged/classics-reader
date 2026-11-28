// Downloads the pinned Bogdanov FB2 source (sources.ts) into .cache/sources/bogdanov, checks the vendored CoNLL-U
// files and the Wiktionary extract kept in data/; with --kaikki, rewrites data/wiktionary.jsonl from kaikki.org's
// Russian dump for the lemmas attested in the vendored CoNLL-U units.
import { join } from "node:path";
import { pack } from "../../packs/rus";
import { cacheDir, fetchPinned, keepWiktionary } from "../../scripts/core/fetch";
import { parseConlluUnit } from "./lib/conllu";
import { CONLLU_SHA, KAIKKI_URL, MIRRORS, SOURCES, TEKTOLOGY_CONLLU_SHA, WIKTIONARY_SHA } from "./sources";
import { TEKTOLOGY_DATA } from "./tektology";

export const CACHE = cacheDir("bogdanov");
export const DATA = join(import.meta.dir, "data");
export const WIKTIONARY = join(DATA, "wiktionary.jsonl");

/** Every vendored CoNLL-U unit: [unit, path, pinned SHA-256]. */
export const CONLLU_UNITS: readonly (readonly [string, string, string])[] = [
  ...Object.entries(CONLLU_SHA).map(([unit, sha]) => [unit, join(DATA, "conllu", `${unit}.conllu`), sha] as const),
  ...Object.entries(TEKTOLOGY_CONLLU_SHA).map(([unit, sha]) => [unit, join(TEKTOLOGY_DATA, "conllu", `${unit}.conllu`), sha] as const),
];

const sha256 = (bytes: Uint8Array): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchPinned({ reader: "bogdanov", sources: SOURCES, mirrors: MIRRORS }, force);
  for (const [unit, path, expected] of CONLLU_UNITS) {
    const actual = sha256(await Bun.file(path).bytes());
    if (actual !== expected) throw new Error(`${unit}.conllu: SHA-256 ${actual}, expected ${expected}`);
    console.log(`checked ${unit}.conllu`);
  }
  await keepWiktionary({
    reader: "bogdanov",
    path: WIKTIONARY,
    sha: WIKTIONARY_SHA,
    url: KAIKKI_URL,
    language: "Russian",
    fold: pack.fold,
    keys: async () => {
      const keys = new Set<string>();
      for (const [unit, path] of CONLLU_UNITS) {
        const text = await Bun.file(path).text();
        for (const par of parseConlluUnit(text, unit)) {
          for (const sent of par.sentences) {
            for (const surf of sent.surfaces) {
              for (const w of surf.words) keys.add(pack.fold(w.lemma));
            }
          }
        }
      }
      // Include repaired lemmas (LEMMA_ALIASES in build.ts).
      for (const alias of ["путы", "мох"]) keys.add(pack.fold(alias));
      return keys;
    },
  }, process.argv.includes("--kaikki"), force);
}
