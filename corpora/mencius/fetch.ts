// Downloads pinned Kyoto UD (KR1h0001_001–014), Legge's 14 Wikisource pages, and Unihan 18.0.0 into
// .cache/sources/mencius, and verifies corpora/mencius/data/wiktionary.jsonl (or rewrites it with --kaikki).
import { join } from "node:path";
import { fetchPinnedFile, fetchUnihanFiles, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { enWikisourceRawUrl, fetchKyotoDocs } from "../../packs/lzh/build/kyoto";
import { ROOT } from "../../scripts/core/outputs";
import { BOOKS, CACHE as FILES, MENCIUS_DOC, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "mencius");
export const DATA = join(ROOT, "corpora", "mencius", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs({ reader: "mencius", cacheDir: CACHE, destRel: FILES.kyoto, matchDoc: (id) => MENCIUS_DOC.test(id), expectedCount: 14, force });
  for (const book of BOOKS) {
    await fetchPinnedFile("mencius", CACHE, FILES.legge(book.slug), enWikisourceRawUrl(book.revid), book.sha, force);
  }
  await fetchUnihanFiles("mencius", CACHE, FILES.readings, FILES.variants, force);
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
