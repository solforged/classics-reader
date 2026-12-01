// Downloads pinned Kyoto UD (KR1d0052_032), Legge's Wikisource text, and Unihan 18.0.0 into .cache/sources/zhongyong,
// and verifies corpora/zhongyong/data/wiktionary.jsonl (or rewrites it with --kaikki).
import { join } from "node:path";
import { fetchPinnedFile, fetchUnihanFiles, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { enWikisourceRawUrl, fetchKyotoDocs } from "../../packs/lzh/build/kyoto";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, KYOTO_DOC, LEGGE, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "zhongyong");
export const DATA = join(ROOT, "corpora", "zhongyong", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs({ reader: "zhongyong", cacheDir: CACHE, destRel: FILES.kyoto, matchDoc: (id) => id === KYOTO_DOC, expectedCount: 1, force });
  await fetchPinnedFile("zhongyong", CACHE, FILES.legge, enWikisourceRawUrl(LEGGE.revid), LEGGE.sha, force);
  await fetchUnihanFiles("zhongyong", CACHE, FILES.readings, FILES.variants, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "zhongyong",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: [join(CACHE, FILES.kyoto)],
      rewrite: kaikki,
    });
  }
}
