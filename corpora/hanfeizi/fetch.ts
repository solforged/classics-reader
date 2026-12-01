// Downloads the pinned Han Feizi Wikisource revisions and Unihan 18.0.0 into .cache/sources/hanfeizi,
// and verifies corpora/hanfeizi/data/wiktionary.jsonl (or regenerates it from kaikki.org with --kaikki).
import { join } from "node:path";
import { keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES, wikisourceRawUrl } from "../../packs/lzh/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, CHAPTERS, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "hanfeizi");
export const DATA = join(ROOT, "corpora", "hanfeizi", "data");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  const chapters = CHAPTERS.map((ch) => [FILES.chapter(ch.slug), [wikisourceRawUrl(ch.revid), ch.sha]] as const);
  await fetchPinned({ reader: "hanfeizi", sources: { ...Object.fromEntries(chapters), ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) {
    await keepChineseWiktionary({
      reader: "hanfeizi",
      extractPath: join(DATA, "wiktionary.jsonl"),
      sha: WIKTIONARY_SHA,
      conlluPaths: CHAPTERS.map((ch) => join(DATA, "conllu", `${ch.slug}.conllu`)),
      rewrite: kaikki,
    });
  }
}
