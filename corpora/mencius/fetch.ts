// Downloads pinned Kyoto UD (KR1h0001_001–014), Legge's 14 Wikisource pages, and Unihan 18.0.0 into
// .cache/sources/mencius, and verifies corpora/mencius/data/wiktionary.jsonl (or rewrites it with --kaikki).
import { join } from "node:path";
import { fetchKyotoDocs, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { enWikisourceRawUrl, UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { BOOKS, CACHE as FILES, MENCIUS_DOC, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "mencius");
export const DATA = join(ROOT, "corpora", "mencius", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("mencius", [{ dest: FILES.kyoto, matchDoc: (id) => MENCIUS_DOC.test(id), count: 14 }], force);
  const legge = BOOKS.map((book) => [FILES.legge(book.slug), [enWikisourceRawUrl(book.revid), book.sha]] as const);
  await fetchPinned({ reader: "mencius", sources: { ...Object.fromEntries(legge), ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "mencius",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: [join(CACHE, FILES.kyoto)],
      rewrite: kaikki,
    });
  }
}
