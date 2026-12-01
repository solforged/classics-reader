// The Great Learning (大學): Kyoto University Treebank text (KR1d0052_043) with its lemmas, parts of speech,
// semantic classes and glosses beside James Legge's English (The Chinese Classics, vol. 1, 1893).
import type { ReaderSite } from "../../src/sites/types";
import { LEGGE } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const GROUPS = ["The Great Learning"] as const;

export const site: ReaderSite = {
  id: "daxue",
  name: "Great Learning",
  shortName: "Great Learning",
  eyebrow: "大學 · Dàxué · One of the Four Books",
  lede: "<i>The Great Learning</i> in Classical Chinese with James Legge’s English translation, section by section. " +
    "Click any word for its lemma, part of speech, Kyoto treebank gloss, pinyin, Middle and Old Chinese reconstructions, " +
    "and Wiktionary and Unihan entries.",
  credits: "Chinese text, lemmas, parts of speech and glosses: the Kyoto University Treebank for Classical Chinese " +
    `(UD_Classical_Chinese-Kyoto, Universal Dependencies 2.18, document KR1d0052_043), ${BY_SA}. ` +
    "Punctuation, section divisions and English: James Legge, <i>The Chinese Classics</i>, vol. 1 (1861; 2nd ed. 1893), " +
    `public domain, via English Wikisource (rev. ${LEGGE.revid}). Dictionaries: Wiktionary (via kaikki.org), ${BY_SA}, ` +
    'and the Unicode Unihan database (<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Great Learning",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>) and punctuation is ignored, so <span lang=\"lzh-Hant\">明明德</span> finds the opening section.",
  searchPlaceholder: "e.g. 明明德, 格物, 修身, virtue",
  countNote: "Counts use the Kyoto treebank’s lemmas, one entry per lemma and part of speech. Glosses are the treebank’s " +
    "own (CC BY-SA 4.0), with pinyin from Wiktionary and Unihan.",
  sides: [
    { id: "lzh", role: "source", label: "Chinese" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "daxue",
    title: "The Great Learning",
    subtitle: "大學 · Dàxué",
    intro: "One of the Four Books of Confucianism, originally a chapter of the <i>Book of Rites</i> (<i>Lǐjì</i>), setting " +
      "out the chain from investigating things and cultivating the person to ordering the family, the state, and all under heaven.",
  }],
  groups: GROUPS,
  works: [{
    slug: "daxue",
    abbr: "DX",
    title: "大學 Dàxué",
    english: "The Great Learning",
    summary: "Manifesting luminous virtue, renewing the people, resting in the highest good, and the eight steps from investigating things to peace throughout all under heaven.",
    collection: "daxue",
    group: GROUPS[0],
    levels: [{ name: "Section", list: true, opening: true }],
    sources: {
      lzh: "Kyoto University Treebank (CC BY-SA 4.0); punctuation after Legge",
      en: "James Legge (1861, 2nd ed. 1893)",
    },
  }],
  sourceNotes: {},
};
