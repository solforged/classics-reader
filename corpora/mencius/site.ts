// Mencius (孟子): all fourteen books in the Kyoto University Treebank (KR1h0001_001 … _014) with lemmas, parts of
// speech, semantic classes and glosses beside James Legge's English (The Chinese Classics, vol. 2, 1895).
import type { ReaderSite } from "../../src/sites/types";
import { BOOKS, GROUPS } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';

export const site: ReaderSite = {
  id: "mencius",
  name: "Mencius",
  shortName: "Mencius",
  eyebrow: "孟子 · Mèngzǐ · Fourteen books",
  lede: "The complete <i>Mencius</i> in Classical Chinese with James Legge’s English translation across all fourteen books. " +
    "Click any word for its lemma, part of speech, Kyoto treebank gloss, pinyin, Middle and Old Chinese reconstructions, " +
    "and Wiktionary and Unihan entries.",
  credits: "Chinese text, lemmas, parts of speech and glosses: the Kyoto University Treebank for Classical Chinese " +
    `(UD_Classical_Chinese-Kyoto, Universal Dependencies 2.18, documents KR1h0001_001–014), ${BY_SA}. ` +
    "Punctuation, section divisions and English: James Legge, <i>The Chinese Classics</i>, vol. 2 (1861; 2nd ed. 1895), " +
    `public domain, via English Wikisource (pinned by revision ID). Dictionaries: Wiktionary (via kaikki.org), ${BY_SA}, ` +
    'and the Unicode Unihan database (<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Mencius",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>) and punctuation is ignored, so <span lang=\"lzh-Hant\">王何必曰利</span> finds the opening of Book 1A.",
  searchPlaceholder: "e.g. 仁義, 浩然之氣, 牛山, benevolence",
  countNote: "Counts use the Kyoto treebank’s lemmas, one entry per lemma and part of speech. Glosses are the treebank’s " +
    "own (CC BY-SA 4.0), with pinyin from Wiktionary and Unihan.",
  sides: [
    { id: "lzh", role: "source", label: "Chinese" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "mencius",
    title: "Mencius",
    subtitle: "孟子 · Mèngzǐ",
    intro: "The <i>Mencius</i> (孟子), the fourth of the Confucian Four Books: seven books in fourteen parts recording " +
      "Mencius’s (Meng Ke, 4th century BCE) dialogues with Warring States kings, disciples, and rival philosophers on " +
      "humane government, the goodness of human nature, and moral cultivation.",
  }],
  groups: GROUPS,
  works: BOOKS.map((book) => ({
    slug: book.slug,
    abbr: `Men. ${book.code}`,
    title: `${book.zh} ${book.pinyin}`,
    english: book.english,
    summary: book.summary,
    collection: "mencius",
    group: book.group,
    levels: [{ name: "Section", list: true, opening: true }],
    sources: {
      lzh: "Kyoto University Treebank (CC BY-SA 4.0); punctuation after Legge",
      en: "James Legge (1861, 2nd ed. 1895)",
    },
  })),
  sourceNotes: {},
};
