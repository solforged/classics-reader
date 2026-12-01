// Pinned sources for the Analects edition. Every download is checked against its SHA-256; fetch.ts keeps only what the
// build reads (see CACHE) under .cache/sources/analects.
//
// Kyoto University Treebank for Classical Chinese (pinned in packs/lzh/build/sources.ts): the Analects are the
// documents KR1h0004_001 … KR1h0004_020, spread over the treebank's train, dev and test files by book. The underlying
// text is Kanripo KR1h0004 (CHANT).
//
// James Legge, The Chinese Classics, vol. 1: Confucian Analects (1861, 2nd ed. 1893), Project Gutenberg #4094, with
// Legge's Chinese interleaved: public domain. Project Gutenberg regenerates cache/epub files; the hash pins the
// copy this build was checked against.
//
// Unicode Unihan database 18.0.0 and the Wiktionary extract (pinned in packs/lzh/build/sources.ts).
import { UNIHAN_FILES } from "../../packs/lzh/build/sources";

/** Document ids of the Analects in the treebank: KR1h0004_001 … _020. */
export const ANALECTS_DOC = /^KR1h0004_(\d{3})$/u;

export const LEGGE: readonly [url: string, sha: string] = [
  "https://www.gutenberg.org/cache/epub/4094/pg4094.txt",
  "e92780d776ce096aac09e8416a70e1d421d3074de9e35c852c0565b456e42d30",
];
/** Where Project Gutenberg's file is also served. */
export const LEGGE_MIRRORS: readonly string[] = ["https://gutenberg.pglaf.org/cache/epub/4094/pg4094.txt"];

/** What fetch.ts leaves under .cache/sources/analects. */
export const CACHE = {
  /** The Analects' documents from all three treebank files, sorted by document id. */
  kyoto: "kyoto-analects.conllu",
  legge: "legge-analects.txt",
  readings: UNIHAN_FILES.readings,
  variants: UNIHAN_FILES.variants,
} as const;
