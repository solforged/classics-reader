// Pinned sources for The Great Learning (大學): Kyoto University Treebank (UD_Classical_Chinese-Kyoto, KR1d0052_043)
// aligned with James Legge's Chinese and English text on English Wikisource (The Chinese Classics, vol. 1, 1893).
import { UNIHAN_FILES } from "../../packs/lzh/build/sources";

export const KYOTO_DOC = "KR1d0052_043";

export const LEGGE = {
  revid: 13888323,
  sha: "687fd04792699ccba6c40768c9b9cd987ee42171b1bab485e34cebbaf8638524",
} as const;

export const WIKTIONARY_SHA = "97d3a6ff43c99a372ed59aa022b23021ad9eaedfd2140fbe54362b8a39e5bbe1";

export const CACHE = {
  kyoto: "kyoto-daxue.conllu",
  legge: "legge-daxue.txt",
  readings: UNIHAN_FILES.readings,
  variants: UNIHAN_FILES.variants,
} as const;
