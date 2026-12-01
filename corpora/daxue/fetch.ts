// Downloads pinned Kyoto UD (KR1d0052_043), Legge's Wikisource text, and Unihan 18.0.0 into .cache/sources/daxue,
// and verifies corpora/daxue/data/wiktionary.jsonl (or rewrites it with --kaikki).
import { join } from "node:path";
import { fetchKyotoDocs, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { enWikisourceRawUrl, UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, KYOTO_DOC, LEGGE, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "daxue");
export const DATA = join(ROOT, "corpora", "daxue", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("daxue", [{ dest: FILES.kyoto, matchDoc: (id) => id === KYOTO_DOC, count: 1 }], force);
  await fetchPinned({ reader: "daxue", sources: { [FILES.legge]: [enWikisourceRawUrl(LEGGE.revid), LEGGE.sha], ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "daxue",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: [join(CACHE, FILES.kyoto)],
      rewrite: kaikki,
    });
  }
}
