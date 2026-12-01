// Han Feizi: twelve core chapters of the Han Feizi (韓非子) in Classical Chinese (punctuated Traditional Chinese from
// Chinese Wikisource, tagged for lemma, UPOS, features and Kyoto semantic class with Stanza's lzh kyoto_nocharlm
// model) beside a new AI-assisted English translation, one paragraph (or sentence-split slice of a long paragraph) per
// row. Structured so the remaining chapters of the 55-chapter corpus can be appended directly in sources.ts.
import type { ReaderSite } from "../../src/sites/types";
import { CHAPTERS, GROUPS } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';

export const site: ReaderSite = {
  id: "hanfeizi",
  name: "Han Feizi",
  shortName: "Han Feizi",
  eyebrow: "韓非子 · Hánfēizǐ · Twelve core chapters",
  lede: "Twelve landmark chapters of the <i>Han Feizi</i> in Classical Chinese beside a new English translation, " +
    "spanning Han Fei’s essays on rulership, administrative method, persuasion, ministerial usurpation, and his polemics " +
    "against rival schools. Click any word for its part of speech, semantic class, pinyin, Middle and Old Chinese " +
    "reconstructions, and Wiktionary and Unihan entries.",
  credits: "Chinese text: <a href=\"https://zh.wikisource.org/wiki/%E9%9F%93%E9%9D%9E%E5%AD%90\">Chinese Wikisource</a> " +
    `(punctuated Traditional Chinese, ${BY_SA}; the ancient text is in the public domain), pinned by revision ID. ` +
    "Word segmentation, parts of speech, features and semantic classes: " +
    '<a href="https://stanfordnlp.github.io/stanza/">Stanza</a> 1.15.1 Classical Chinese model ' +
    "(<code>lzh</code>, <code>kyoto_nocharlm</code>, trained on the Kyoto University Treebank for Classical Chinese), " +
    "machine-tagged and not yet checked word by word by hand. English: a new translation made for this reader from the " +
    "Chinese with AI assistance and reviewed against the Chinese; not a published translation. Dictionaries: Wiktionary " +
    `(via kaikki.org), ${BY_SA} and the GNU Free Documentation License, and the Unicode Unihan database ` +
    '(<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Han Feizi",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>; <span lang=\"lzh-Hant\">眾</span> finds <span lang=\"lzh-Hant\">衆</span>) and punctuation is ignored, " +
    "so <span lang=\"lzh-Hant\">二柄者刑德也</span> finds the opening of <i>The Two Handles</i>.",
  searchPlaceholder: "e.g. 法術, 二柄, 刑德, vermin",
  countNote: "Counts use Stanza’s Kyoto-model segmentation and parts of speech, folded across Unihan variant characters, " +
    "with one lexicon entry per lemma and word class. Short glosses draw on Wiktionary and Unihan with the lemma’s pinyin.",
  sides: [
    { id: "lzh", role: "source", label: "Chinese" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  notes: {
    credit: "Translator’s note",
    introLabel: "Note",
  },
  collections: [{
    id: "hanfeizi",
    title: "Han Fei, Han Feizi",
    subtitle: "韓非子",
    intro: "The <i>Han Feizi</i> (韓非子), the culminating work of Warring States Legalist political thought attributed " +
      "to Prince Han Fei of Han (d. 233 BCE). This edition opens with twelve central essays—on the ruler’s Way, " +
      "law, the two handles of punishment and reward, the perils of court persuasion, the struggle against entrenched " +
      "ministers, and Han Fei’s critique of Confucians, Mohists, and antiquity.",
  }],
  groups: GROUPS,
  works: CHAPTERS.map((ch) => ({
    slug: ch.slug,
    abbr: `HFZ ${ch.number}`,
    title: `${ch.zh} ${ch.pinyin}`,
    english: `Chapter ${ch.number} · ${ch.english}`,
    summary: ch.summary,
    collection: "hanfeizi",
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
