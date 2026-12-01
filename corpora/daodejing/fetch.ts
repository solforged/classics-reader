// Downloads the pinned Wang Bi Daodejing revision and Unihan 18.0.0 into .cache/sources/daodejing,
// and verifies corpora/daodejing/data/wiktionary.jsonl (or regenerates it from kaikki.org with --kaikki).
import { join } from "node:path";
import { keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES, wikisourceRawUrl } from "../../packs/lzh/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, PARTS, WANGBI, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "daodejing");
export const DATA = join(ROOT, "corpora", "daodejing", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchPinned({ reader: "daodejing", sources: { [FILES.wangbi]: [wikisourceRawUrl(WANGBI.revid), WANGBI.sha], ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "daodejing",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: PARTS.map((p) => join(DATA, "conllu", `${p.slug}.conllu`)),
      rewrite: kaikki,
    });
  }
}
