// The Doctrine of the Mean (中庸): Kyoto University Treebank text (KR1d0052_032) with its lemmas, parts of speech,
// semantic classes and glosses beside James Legge's English (The Chinese Classics, vol. 1, 1893).
import type { ReaderSite } from "../../src/sites/types";
import { LEGGE } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const GROUPS = ["The Doctrine of the Mean"] as const;

export const site: ReaderSite = {
  id: "zhongyong",
  name: "Doctrine of the Mean",
  shortName: "Doctrine of the Mean",
  eyebrow: "中庸 · Zhōngyōng · One of the Four Books",
  lede: "<i>The Doctrine of the Mean</i> in Classical Chinese with James Legge’s English translation, section by section. " +
    "Click any word for its lemma, part of speech, Kyoto treebank gloss, pinyin, Middle and Old Chinese reconstructions, " +
    "and Wiktionary and Unihan entries.",
  credits: "Chinese text, lemmas, parts of speech and glosses: the Kyoto University Treebank for Classical Chinese " +
    `(UD_Classical_Chinese-Kyoto, Universal Dependencies 2.18, document KR1d0052_032), ${BY_SA}. ` +
    "Punctuation, section divisions and English: James Legge, <i>The Chinese Classics</i>, vol. 1 (1861; 2nd ed. 1893), " +
    `public domain, via English Wikisource (rev. ${LEGGE.revid}). Dictionaries: Wiktionary (via kaikki.org), ${BY_SA}, ` +
    'and the Unicode Unihan database (<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Doctrine of the Mean",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>) and punctuation is ignored, so <span lang=\"lzh-Hant\">天命之謂性</span> finds the opening section.",
  searchPlaceholder: "e.g. 中庸, 天命, 誠, harmony",
  countNote: "Counts use the Kyoto treebank’s lemmas, one entry per lemma and part of speech. Glosses are the treebank’s " +
    "own (CC BY-SA 4.0), with pinyin from Wiktionary and Unihan.",
  sides: [
    { id: "lzh", role: "source", label: "Chinese" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "zhongyong",
    title: "The Doctrine of the Mean",
    subtitle: "中庸 · Zhōngyōng",
    intro: "One of the Four Books of Confucianism, originally a chapter of the <i>Book of Rites</i> (<i>Lǐjì</i>) " +
      "traditionally attributed to Confucius’s grandson Zisi: equilibrium and harmony, sincerity (<i>chéng</i>), and " +
      "aligning human nature with the Way of Heaven.",
  }],
  groups: GROUPS,
  works: [{
    slug: "zhongyong",
    abbr: "ZY",
    title: "中庸 Zhōngyōng",
    english: "The Doctrine of the Mean",
    summary: "Heaven-conferred nature, equilibrium and harmony, vigilance in solitude, sincerity as the Way of Heaven, and the moral stature of the sage.",
    collection: "zhongyong",
    group: GROUPS[0],
    levels: [{ name: "Section", list: true, opening: true }],
    sources: {
      lzh: "Kyoto University Treebank (CC BY-SA 4.0); punctuation after Legge",
      en: "James Legge (1861, 2nd ed. 1893)",
    },
  }],
  sourceNotes: {},
};
