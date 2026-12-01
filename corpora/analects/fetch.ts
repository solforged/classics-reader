// Downloads the pinned Analects sources (sources.ts), checks every download's SHA-256 and leaves what the build reads
// in .cache/sources/analects: the Analects' documents from the treebank, Legge's Gutenberg text and two Unihan files.
// Checks the shared Wiktionary extract (packs/lzh/data/wiktionary.jsonl; --kaikki rewrites it).
import { join } from "node:path";
import { fetchKyotoDocs, headwordsFromConllu, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { ANALECTS_DOC, CACHE as FILES, LEGGE, LEGGE_MIRRORS } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "analects");

/** The words of the Analects, for the shared Wiktionary extract. */
export const wiktionaryKeys = (): Promise<Set<string>> => headwordsFromConllu([join(CACHE, FILES.kyoto)]);

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("analects", [{ dest: FILES.kyoto, matchDoc: (id) => ANALECTS_DOC.test(id), count: 20 }], force);
  await fetchPinned({
    reader: "analects",
    sources: { [FILES.legge]: LEGGE, ...UNIHAN_SOURCES },
    mirrors: { [FILES.legge]: LEGGE_MIRRORS },
  }, force);
  if (!skipWikt) await keepChineseWiktionary("analects", kaikki, () => sharedWiktionaryKeys("lzh"));
}
