// Downloads pinned Kyoto UD (KR1d0052_032), Legge's Wikisource text, and Unihan 18.0.0 into .cache/sources/zhongyong,
// and checks the shared Wiktionary extract (packs/lzh/data/wiktionary.jsonl; --kaikki rewrites it).
import { join } from "node:path";
import { fetchKyotoDocs, headwordsFromConllu, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { enWikisourceRawUrl, UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, KYOTO_DOC, LEGGE } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "zhongyong");
export const DATA = join(ROOT, "corpora", "zhongyong", "data");

/** The words of the reader's texts, for the shared Wiktionary extract. */
export const wiktionaryKeys = (): Promise<Set<string>> => headwordsFromConllu([join(CACHE, FILES.kyoto)]);

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("zhongyong", [{ dest: FILES.kyoto, matchDoc: (id) => id === KYOTO_DOC, count: 1 }], force);
  await fetchPinned({ reader: "zhongyong", sources: { [FILES.legge]: [enWikisourceRawUrl(LEGGE.revid), LEGGE.sha], ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) await keepChineseWiktionary("zhongyong", kaikki, () => sharedWiktionaryKeys("lzh"));
}
