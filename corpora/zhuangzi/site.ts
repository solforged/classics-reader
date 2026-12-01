// Zhuangzi: the seven Inner Chapters (內篇, Ch. 1–7) in Classical Chinese (punctuated Traditional Chinese from
// Chinese Wikisource, tagged with Stanza's lzh kyoto_nocharlm model) beside a new AI-assisted English translation,
// one paragraph (or sentence-split slice of a long paragraph) per row. Structured to expand to all 33 chapters.
import type { ReaderSite } from "../../src/sites/types";
import { CHAPTERS, GROUPS } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';

export const site: ReaderSite = {
  id: "zhuangzi",
  name: "Zhuangzi",
  shortName: "Zhuangzi",
  eyebrow: "莊子 · Zhuāngzǐ · The seven Inner Chapters",
  lede: "The seven Inner Chapters (內篇) of the <i>Zhuangzi</i> in Classical Chinese beside a new English translation—" +
    "from the fish Kun becoming the bird Peng and Cook Ding carving an ox to the butterfly dream and the death of " +
    "Chaos. Click any word for its part of speech, semantic class, pinyin, Middle and Old Chinese reconstructions, " +
    "and Wiktionary and Unihan entries.",
  credits: "Chinese text: <a href=\"https://zh.wikisource.org/wiki/%E8%8E%8A%E5%AD%90\">Chinese Wikisource</a> " +
    `(punctuated Traditional Chinese, ${BY_SA}; the ancient text is in the public domain), pinned by revision ID. ` +
    "Word segmentation, parts of speech, features and semantic classes: " +
    '<a href="https://stanfordnlp.github.io/stanza/">Stanza</a> 1.15.1 Classical Chinese model ' +
    "(<code>lzh</code>, <code>kyoto_nocharlm</code>, trained on the Kyoto University Treebank for Classical Chinese), " +
    "machine-tagged and not yet checked word by word by hand. English: a new translation made for this reader from the " +
    "Chinese with AI assistance and reviewed against the Chinese; not a published translation. Dictionaries: Wiktionary " +
    `(via kaikki.org), ${BY_SA} and the GNU Free Documentation License, and the Unicode Unihan database ` +
    '(<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Zhuangzi",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>) and punctuation is ignored, so <span lang=\"lzh-Hant\">北冥有魚</span> finds the opening of <i>Free and Easy Wandering</i>.",
  searchPlaceholder: "e.g. 鯤, 逍遙, 庖丁, butterfly",
  countNote: "Counts use Stanza’s Kyoto-model segmentation and parts of speech, folded across Unihan variant characters, " +
    "with one lexicon entry per lemma and word class. Short glosses draw on Unihan and Wiktionary with the lemma’s pinyin.",
  sides: [
    { id: "lzh", role: "source", label: "Chinese" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  notes: {
    credit: "Translator’s note",
    introLabel: "Note",
  },
  collections: [{
    id: "zhuangzi",
    title: "Zhuangzi",
    subtitle: "莊子 · 內篇",
    intro: "The <i>Zhuangzi</i> (莊子), the great Warring States anthology of Daoist parables, dialogues, and philosophical " +
      "fantasy associated with Zhuang Zhou (4th century BCE). This edition opens with all seven Inner Chapters (內篇), " +
      "the core traditionally attributed to Zhuangzi himself.",
  }],
  groups: GROUPS,
  works: CHAPTERS.map((ch) => ({
    slug: ch.slug,
    abbr: `ZZ ${ch.number}`,
    title: `${ch.zh} ${ch.pinyin}`,
    english: `Chapter ${ch.number} · ${ch.english}`,
    summary: ch.summary,
    collection: "zhuangzi",
    group: ch.group,
    levels: [{ name: "Paragraph", list: true, opening: true }],
    paragraphMarks: true,
    sources: {
      lzh: `Chinese Wikisource (rev. ${ch.revid}); Stanza lzh (Kyoto model, machine-tagged)`,
      en: "New AI-assisted translation made for this reader (not a published translation)",
    },
  })),
  sourceNotes: {},
};
