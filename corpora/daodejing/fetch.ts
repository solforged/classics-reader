// Downloads the pinned Wang Bi Daodejing revision and Unihan 18.0.0 into .cache/sources/daodejing,
// and checks the shared Wiktionary extract (packs/lzh/data/wiktionary.jsonl; --kaikki rewrites it).
import { join } from "node:path";
import { headwordsFromConllu, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES, wikisourceRawUrl } from "../../packs/lzh/build/sources";
import { fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, PARTS, WANGBI } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "daodejing");
export const DATA = join(ROOT, "corpora", "daodejing", "data");

/** The words of the reader's texts, for the shared Wiktionary extract. */
export const wiktionaryKeys = (): Promise<Set<string>> => headwordsFromConllu(PARTS.map((p) => join(DATA, "conllu", `${p.slug}.conllu`)));

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchPinned({ reader: "daodejing", sources: { [FILES.wangbi]: [wikisourceRawUrl(WANGBI.revid), WANGBI.sha], ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) await keepChineseWiktionary("daodejing", kaikki, () => sharedWiktionaryKeys("lzh"));
}
