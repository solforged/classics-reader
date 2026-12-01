// Pinned sources for The Doctrine of the Mean (中庸): Kyoto University Treebank (UD_Classical_Chinese-Kyoto,
// KR1d0052_032) aligned with James Legge's Chinese and English on English Wikisource (The Chinese Classics, vol. 1).
import { UNIHAN_FILES } from "../../packs/lzh/build/sources";

export const KYOTO_DOC = "KR1d0052_032";

export const LEGGE = {
  revid: 13888322,
  sha: "d7bffc7218292c18a3ca49808d3d47b10c3968b1922a49e55762edbf8eadbf5c",
} as const;

export const CACHE = {
  kyoto: "kyoto-zhongyong.conllu",
  legge: "legge-zhongyong.txt",
  readings: UNIHAN_FILES.readings,
  variants: UNIHAN_FILES.variants,
} as const;
