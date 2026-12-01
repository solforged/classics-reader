// Downloads the pinned Zhuangzi Wikisource revisions and Unihan 18.0.0 into .cache/sources/zhuangzi,
// and verifies corpora/zhuangzi/data/wiktionary.jsonl (or regenerates it from kaikki.org with --kaikki).
import { join } from "node:path";
import { fetchPinnedFile, fetchUnihanFiles, keepChineseWiktionary, wikisourceRawUrl } from "../../packs/lzh/build/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, CHAPTERS, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "zhuangzi");
export const DATA = join(ROOT, "corpora", "zhuangzi", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  for (const ch of CHAPTERS) {
    await fetchPinnedFile("zhuangzi", CACHE, FILES.chapter(ch.slug), wikisourceRawUrl(ch.revid), ch.sha, force);
  }
  await fetchUnihanFiles("zhuangzi", CACHE, FILES.readings, FILES.variants, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "zhuangzi",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: CHAPTERS.map((ch) => join(DATA, "conllu", `${ch.slug}.conllu`)),
      rewrite: kaikki,
    });
  }
}
