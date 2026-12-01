// Downloads the pinned Han Feizi Wikisource revisions and Unihan 18.0.0 into .cache/sources/hanfeizi,
// and checks the shared Wiktionary extract (packs/lzh/data/wiktionary.jsonl; --kaikki rewrites it).
import { join } from "node:path";
import { headwordsFromConllu, keepChineseWiktionary } from "../../packs/lzh/build/fetch";
import { UNIHAN_SOURCES, wikisourceRawUrl } from "../../packs/lzh/build/sources";
import { fetchPinned, sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { ROOT } from "../../scripts/core/outputs";
import { CACHE as FILES, CHAPTERS } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "hanfeizi");
export const DATA = join(ROOT, "corpora", "hanfeizi", "data");

/** The words of the reader's texts, for the shared Wiktionary extract. */
export const wiktionaryKeys = (): Promise<Set<string>> => headwordsFromConllu(CHAPTERS.map((ch) => join(DATA, "conllu", `${ch.slug}.conllu`)));

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const kaikki = process.argv.includes("--kaikki");
  const skipWikt = process.argv.includes("--no-wiktionary");
  const chapters = CHAPTERS.map((ch) => [FILES.chapter(ch.slug), [wikisourceRawUrl(ch.revid), ch.sha]] as const);
  await fetchPinned({ reader: "hanfeizi", sources: { ...Object.fromEntries(chapters), ...UNIHAN_SOURCES } }, force);
  if (!skipWikt) await keepChineseWiktionary("hanfeizi", kaikki, () => sharedWiktionaryKeys("lzh"));
}
