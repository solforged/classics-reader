// Downloads the 20 selected Zhanguoce documents from pinned UD_Classical_Chinese-Kyoto and Unihan 18.0.0 into
// .cache/sources/zhanguoce, and checks the shared Wiktionary extract (packs/lzh/data/wiktionary.jsonl; --kaikki rewrites it).
import { join } from "node:path";
import { fetchKyotoDocs, headwordsFromConllu, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, STRATAGEMS } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "zhanguoce");
export const DATA = join(ROOT, "corpora", "zhanguoce", "data");

/** The words of the reader's texts, for the shared Wiktionary extract. */
export const wiktionaryKeys = (): Promise<Set<string>> => headwordsFromConllu([join(CACHE, FILES.kyoto)]);

const WANTED = new Set(STRATAGEMS.map((s) => s.kyotoDoc));

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("zhanguoce", [{ dest: FILES.kyoto, matchDoc: (id) => WANTED.has(id), count: STRATAGEMS.length }], force);
  await fetchPinned({ reader: "zhanguoce", sources: UNIHAN_SOURCES }, force);
  if (!skipWikt) await keepChineseWiktionary("zhanguoce", kaikki, () => sharedWiktionaryKeys("lzh"));
}
