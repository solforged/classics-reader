// Daodejing: all 81 chapters of the received Wang Bi edition (道經 Ch. 1–37, 德經 Ch. 38–81) in Classical Chinese
// with Stanza lzh Kyoto-model annotations beside a new AI-assisted English translation, one chapter per row.
import type { ReaderSite } from "../../src/sites/types";
import { PARTS, WANGBI } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const GROUPS = ["The Two Classics"] as const;

export const site: ReaderSite = {
  id: "daodejing",
  name: "Daodejing",
  shortName: "Daodejing",
  eyebrow: "道德經 · Dàodéjīng · Eighty-one chapters",
  lede: "The complete <i>Daodejing</i> (<i>Laozi</i>) in Wang Bi’s received 81-chapter Classical Chinese text beside a new " +
    "English translation, divided into the <i>Classic of the Way</i> (Chapters 1–37) and the <i>Classic of Virtue</i> " +
    "(Chapters 38–81). Click any word for its part of speech, semantic class, pinyin, Middle and Old Chinese " +
    "reconstructions, and Wiktionary and Unihan entries.",
  credits: "Chinese text: <a href=\"https://zh.wikisource.org/wiki/%E9%81%93%E5%BE%B7%E7%B6%93_(%E7%8E%8B%E5%BC%BC%E6%9C%AC)\">Chinese Wikisource</a> " +
    `(Wang Bi received edition, commentary omitted, ${BY_SA}; the ancient text is in the public domain), pinned to ` +
    `revision ${WANGBI.revid}. Word segmentation, parts of speech, features and semantic classes: ` +
    '<a href="https://stanfordnlp.github.io/stanza/">Stanza</a> 1.15.1 Classical Chinese model ' +
    "(<code>lzh</code>, <code>kyoto_nocharlm</code>, trained on the Kyoto University Treebank for Classical Chinese), " +
    "machine-tagged and not yet checked word by word by hand. English: a new translation made for this reader from the " +
    "Chinese with AI assistance and reviewed against the Chinese; not a published translation. Dictionaries: Wiktionary " +
    `(via kaikki.org), ${BY_SA} and the GNU Free Documentation License, and the Unicode Unihan database ` +
    '(<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Daodejing",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>) and punctuation is ignored, so <span lang=\"lzh-Hant\">道可道非常道</span> finds Chapter 1.",
  searchPlaceholder: "e.g. 無為, 玄牝, 道可道, valley",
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
    id: "daodejing",
    title: "Laozi, Daodejing",
    subtitle: "道德經",
    intro: "The <i>Daodejing</i> (道德經, “Classic of the Way and Virtue”), traditionally attributed to Laozi, in Wang Bi’s " +
      "(226–249 CE) standard eighty-one-chapter recension: the <i>Dàojīng</i> (Chapters 1–37) and the <i>Déjīng</i> (Chapters 38–81).",
  }],
  groups: GROUPS,
  works: PARTS.map((part) => ({
    slug: part.slug,
    abbr: part.abbr,
    title: `${part.zh} ${part.pinyin}`,
    english: part.english,
    summary: part.summary,
    collection: "daodejing",
    group: GROUPS[0],
    levels: [{ name: "Chapter", list: true, opening: true }],
    sources: {
      lzh: `Wang Bi edition via Chinese Wikisource (rev. ${WANGBI.revid}); Stanza lzh (Kyoto model, machine-tagged)`,
      en: "New AI-assisted translation made for this reader (not a published translation)",
    },
  })),
  sourceNotes: {},
};
