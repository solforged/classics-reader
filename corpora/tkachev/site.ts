// Tkachev: P. N. Tkachev's articles in the Geneva journal «Набат» (1875–1876), in Russian beside a new English
// translation, starting with the journal's programme.
//
// Structure. One collection, "nabat", for the journal's articles. Each article is one work ("Tk. Nabat" for the
// programme), cited by row; its part headings are heading rows. Paragraphs over 140 words are cut at sentence ends
// into rows, and `paragraphMarks` opens each of the edition's paragraphs with ¶.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const NABAT_1875 = "Nabat, 1875";

const RUSSIAN_EDITION = "P. N. Tkachev, «Набат» (Geneva, 1875), text of Сочинения в двух томах (Moscow, 1975–1976) via " +
  "Russian Wikisource (public domain), with transcription slips corrected. Morphology: UDPipe 2 " +
  "(russian-syntagrus-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new English translation, AI-assisted and drafted for this reader from the Russian, with " +
  "Tkachev’s footnotes and brief translator’s notes. Long paragraphs are cut at sentence ends into rows (¶ marks the " +
  "edition’s paragraphs). It is not a published translation.";

const WORKS: readonly Pick<WorkInfo, "slug" | "abbr" | "title" | "english" | "summary" | "group">[] = [
  {
    slug: "nabat-programme",
    abbr: "Tk. Nabat",
    title: "«Набат» (Программа журнала)",
    english: "The Tocsin: The Journal’s Programme",
    group: NABAT_1875,
    summary: "The manifesto of Tkachev’s émigré journal (November 1875): sound the alarm now, before “economic " +
      "progress” breeds a Russian bourgeoisie and a state worth defending; seize state power by a disciplined " +
      "conspiracy rather than wait on propaganda; then let a revolutionary state, backed by a People’s Duma, remake " +
      "the commune, property, the family and education. Against Lavrov’s propagandists and Bakunin’s anarchists.",
  },
];

export const site: ReaderSite = {
  id: "tkachev",
  name: "Tkachev",
  shortName: "Tkachev",
  eyebrow: "П. Н. Ткачёв · Набат",
  lede: "Pyotr Tkachev (1844–1886), the Jacobin of Russian Populism, argued that a disciplined revolutionary " +
    "minority must seize the state before capitalism took root in Russia. His Geneva journal <i>Nabat</i> (<i>The " +
    "Tocsin</i>) has no English edition. Read it here in Russian beside a new English translation, starting with the " +
    "journal’s programme. Click any Russian word for its stressed headword, lemma, grammar and Wiktionary entry.",
  credits: "Russian text: P. N. Tkachev, articles from <i>Набат</i> (Geneva, 1875–1876), in the text of his " +
    "<i>Сочинения в двух томах</i> (Moscow, 1975–1976) via Russian Wikisource (public domain); transcription slips " +
    "corrected for this reader. Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>russian-syntagrus-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s Russian entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "with a short glossary of Tkachev’s terms. English: a new translation drafted for this reader from the Russian; " +
    "not a published translation.",
  corpus: "Tkachev’s writings",
  searchHint: "Stress marks, capitals, and <i>ё</i>/<i>е</i> are optional, and Latin transliteration works too: " +
    "<i>nabat</i> finds <i>набат</i>, <i>revolyutsiya</i> finds <i>революция</i>, <i>vlast</i> finds <i>власть</i>.",
  searchPlaceholder: "e.g. набат, революция, vlast, заговор",
  countNote: "Counts use UDPipe 2’s Russian SynTagRus lemmas. Glosses come from Wiktionary’s Russian entries and the " +
    "glossary of Tkachev’s terms.",
  sides: [
    { id: "ru", role: "source", label: "Russian" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "nabat",
    title: "Nabat",
    subtitle: "«Набат» (Geneva, 1875–1876)",
    intro: "Tkachev founded <i>Nabat</i> in Geneva in late 1875 after breaking with Pyotr Lavrov’s journal " +
      "<i>Vpered!</i>. Its programme and articles make the case for a seizure of power by a centralized party of " +
      "revolutionaries, the position his opponents called Russian Blanquism or Jacobinism. They have been quoted and " +
      "excerpted in English, but never translated in full.",
  }],
  groups: [NABAT_1875],
  works: WORKS.map((spec) => ({
    ...spec,
    collection: "nabat",
    levels: [{ name: "Paragraph", list: true, opening: true }],
    sources: { ru: RUSSIAN_EDITION, en: ENGLISH_EDITION },
    paragraphMarks: true as const,
  })),
  sourceNotes: {},
  notes: {
    credit: "Tkachev’s footnote in English, or the translator’s note where marked.",
    introLabel: "About this article",
  },
};
