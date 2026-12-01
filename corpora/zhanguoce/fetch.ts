// Downloads the 20 selected Zhanguoce documents from pinned UD_Classical_Chinese-Kyoto and Unihan 18.0.0 into
// .cache/sources/zhanguoce, and verifies corpora/zhanguoce/data/wiktionary.jsonl (or rewrites it with --kaikki).
import { join } from "node:path";
import { fetchKyotoDocs, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES } from "../../packs/lzh/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, STRATAGEMS, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "zhanguoce");
export const DATA = join(ROOT, "corpora", "zhanguoce", "data");

const WANTED = new Set(STRATAGEMS.map((s) => s.kyotoDoc));

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  await fetchKyotoDocs("zhanguoce", [{ dest: FILES.kyoto, matchDoc: (id) => WANTED.has(id), count: STRATAGEMS.length }], force);
  await fetchPinned({ reader: "zhanguoce", sources: UNIHAN_SOURCES }, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "zhanguoce",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: [join(CACHE, FILES.kyoto)],
      rewrite: kaikki,
    });
  }
}
