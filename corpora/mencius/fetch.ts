// Downloads pinned Kyoto UD (KR1h0001_001–014), Legge's 14 Wikisource pages, and Unihan 18.0.0 into
// .cache/sources/mencius, and checks the shared Wiktionary extract (packs/lzh/data/wiktionary.jsonl; --kaikki rewrites it).
import { join } from "node:path";
import { fetchKyotoDocs, headwordsFromConllu, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { enWikisourceRawUrl, UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { BOOKS, CACHE as FILES, MENCIUS_DOC } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "mencius");
export const DATA = join(ROOT, "corpora", "mencius", "data");

/** The words of the reader's texts, for the shared Wiktionary extract. */
export const wiktionaryKeys = (): Promise<Set<string>> => headwordsFromConllu([join(CACHE, FILES.kyoto)]);

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("mencius", [{ dest: FILES.kyoto, matchDoc: (id) => MENCIUS_DOC.test(id), count: 14 }], force);
  const legge = BOOKS.map((book) => [FILES.legge(book.slug), [enWikisourceRawUrl(book.revid), book.sha]] as const);
  await fetchPinned({ reader: "mencius", sources: { ...Object.fromEntries(legge), ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) await keepChineseWiktionary("mencius", kaikki, () => sharedWiktionaryKeys("lzh"));
}
