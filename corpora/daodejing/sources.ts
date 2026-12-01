// Pinned sources for the Daodejing (道德經) edition: Wang Bi's received 81-chapter text from Chinese Wikisource
// (zh.wikisource.org/wiki/道德經_(王弼本), commentary lines stripped), tagged with Stanza 1.15.1 (lzh, kyoto_nocharlm),
// plus Unicode Unihan 18.0.0 and a pinned Wiktionary extract in data/wiktionary.jsonl.
import { UNIHAN_FILES } from "../../packs/lzh/build/sources";

export interface PartSpec {
  slug: "daojing" | "dejing";
  abbr: "Dao" | "De";
  zh: string;
  pinyin: string;
  english: string;
  summary: string;
  startChapter: number;
  endChapter: number;
}

export const PARTS: readonly PartSpec[] = [
  {
    slug: "daojing",
    abbr: "Dao",
    zh: "道經",
    pinyin: "Dàojīng",
    english: "Part I · The Classic of the Way (Chapters 1–37)",
    summary: "The nameless Way, emptiness and non-action, water and the valley spirit, uncarved simplicity, and governing without forcing.",
    startChapter: 1,
    endChapter: 37,
  },
  {
    slug: "dejing",
    abbr: "De",
    zh: "德經",
    pinyin: "Déjīng",
    english: "Part II · The Classic of Virtue (Chapters 38–81)",
    summary: "High virtue that does not strive, reversal as the movement of the Way, yielding overcoming hardness, restraint in warfare, and the small state with few people.",
    startChapter: 38,
    endChapter: 81,
  },
];

/** Chinese Wikisource revision of 道德經 (王弼本). */
export const WANGBI = {
  revid: 12824403,
  sha: "69c760318442e16ab13cca8a7f0920418521da3c8b13ff8d1615d9d7b662cef0",
} as const;

/** SHA-256 of corpora/daodejing/data/wiktionary.jsonl (updated when --kaikki rewrites the extract). */
export const WIKTIONARY_SHA = "89c8373f0e4922c141ca1b676e5cab7eef9e27cee4bf2ec65239dbee79714dd2";

export const CACHE = {
  wangbi: "daodejing-wangbi.txt",
  readings: UNIHAN_FILES.readings,
  variants: UNIHAN_FILES.variants,
} as const;
