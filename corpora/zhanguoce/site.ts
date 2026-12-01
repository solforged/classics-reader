// Stratagems of the Warring States (戰國策): twenty landmark stratagems across Zhou, Qin, Qi, Chu, Zhao, Wei, Han,
// and Yan from the Kyoto University Treebank (KR2e0003) with Kyoto's lemmas, parts of speech, semantic classes and
// glosses, beside a new AI-assisted English translation.
import type { ReaderSite } from "../../src/sites/types";
import { GROUPS, STRATAGEMS } from "./sources";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';

export const site: ReaderSite = {
  id: "zhanguoce",
  name: "Stratagems of the Warring States",
  shortName: "Zhanguoce",
  eyebrow: "戰國策 · Zhànguócè · Twenty landmark stratagems",
  lede: "Twenty celebrated episodes from the <i>Stratagems of the Warring States</i>—from Su Qin, Zou Ji, Feng Xuan, " +
    "and Chu Long to the Fox and the Tiger, Drawing Legs on a Snake, the Snipe and the Clam, and Jing Ke’s " +
    "assassination attempt—in Classical Chinese from the Kyoto University Treebank beside a new English translation. " +
    "Click any word for its lemma, part of speech, Kyoto treebank gloss, pinyin, and Wiktionary and Unihan entries.",
  credits: "Chinese text, lemmas, parts of speech and glosses: the Kyoto University Treebank for Classical Chinese " +
    `(UD_Classical_Chinese-Kyoto, Universal Dependencies 2.18, documents from KR2e0003), ${BY_SA}, presented clause by ` +
    "clause without added punctuation. English: a new translation made for this reader from the Chinese with AI " +
    "assistance and reviewed against the Chinese; not a published translation. Dictionaries: Wiktionary (via " +
    `kaikki.org), ${BY_SA} and the GNU Free Documentation License, and the Unicode Unihan database ` +
    '(<a href="https://www.unicode.org/copyright.html">Unicode Terms of Use</a>).',
  corpus: "the Stratagems of the Warring States",
  searchHint: "Variant forms are interchangeable (<span lang=\"lzh-Hant\">為</span> finds <span lang=\"lzh-Hant\">為</span> and " +
    "<span lang=\"lzh-Hant\">爲</span>) and punctuation is ignored, so <span lang=\"lzh-Hant\">虎求百獸</span> finds <i>The Fox Borrowing the Tiger’s Terror</i>.",
  searchPlaceholder: "e.g. 蘇秦, 荊軻, 九鼎, tiger",
  countNote: "Counts use the Kyoto treebank’s lemmas, one entry per lemma and part of speech. Glosses are the treebank’s " +
    "own (CC BY-SA 4.0), with pinyin from Wiktionary and Unihan.",
  sides: [
    { id: "lzh", role: "source", label: "Chinese" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  notes: {
    credit: "Translator’s note",
    introLabel: "Note",
  },
  collections: [{
    id: "zhanguoce",
    title: "Stratagems of the Warring States",
    subtitle: "戰國策 · Zhànguócè",
    intro: "Compiled by Liu Xiang in the first century BCE from Warring States diplomatic dispatches, court speeches, " +
      "and fables, the <i>Zhànguócè</i> preserves the sharpest political persuasion and most famous idioms of pre-imperial " +
      "China. This edition presents twenty iconic stratagems spanning all eight major states.",
  }],
  groups: GROUPS,
  works: STRATAGEMS.map((s) => ({
    slug: s.slug,
    abbr: `ZGC ${s.number}`,
    title: s.zh,
    english: `${s.stateSection} · ${s.english}`,
    summary: s.summary,
    collection: "zhanguoce",
    group: s.group,
    levels: [{ name: "Section", list: true, opening: true }],
    sources: {
      lzh: `Kyoto University Treebank (${s.kyotoDoc}, CC BY-SA 4.0)`,
      en: "New AI-assisted translation made for this reader (not a published translation)",
    },
  })),
  sourceNotes: {},
};
