// The Bogdanov Reader: Alexander Bogdanov's Empiriomonism (Books I–III, 1904–1906), beginning with Book I, Essay 1
// ("Идеал познания", Introduction and Section I), in Russian beside a new parallel English translation.
//
// Structure. One collection per major work ("empiriomonism" first, leaving room for Red Star or Proletkult essays
// later). Each essay is one work, cited Book.Essay.Paragraph ("Emp. 1.1.12" = Book I, Essay 1, Paragraph 12).
// Sections inside an essay are headed by their original Roman numerals ("I", "II", …) as heading rows.
import type { ReaderSite } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const BOOK_ONE = "Book I (1904)";

const RUSSIAN_EDITION = "A. A. Bogdanov, Эмпириомонизм. Статьи по философии (1904–1906), text of V. N. Sadovsky’s " +
  "Respublika edition (Moscow, 2003). Morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new paragraph-aligned English translation drafted for this reader directly from the Russian " +
  "text, with Bogdanov’s original footnotes rendered in English. It is not a published translation.";

export const site: ReaderSite = {
  id: "bogdanov",
  name: "The Bogdanov Reader",
  shortName: "Bogdanov Reader",
  homeTitle: "The Bogdanov Reader: Alexander Bogdanov’s Empiriomonism in Russian and English",
  description: "Read Alexander Bogdanov’s Empiriomonism (Эмпириомонизм, 1904–1906) in Russian beside a new English " +
    "translation, with word-by-word grammar, Russian Wiktionary entries, a philosophical glossary, and full-text search.",
  eyebrow: "А. А. Богданов · Эмпириомонизм",
  lede: "Alexander Bogdanov’s <i>Empiriomonism: Essays in Philosophy</i> (1904–1906), starting with the opening " +
    "sections of Book I, Essay 1 (<i>The Ideal of Cognition</i>: Introduction and Section I), paragraph by paragraph " +
    "beside a new English translation. Click any Russian word for its stressed headword, lemma, grammar, Wiktionary " +
    "entry, and philosophical notes.",
  credits: "Russian text: A. A. Bogdanov, <i>Эмпириомонизм. Статьи по философии</i> (Books I–III, 1904–1906), " +
    "V. N. Sadovsky’s Respublika edition (Moscow, 2003), via RoyalLib FB2. Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>russian-syntagrus-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s Russian entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "supplemented by a short glossary of Bogdanov’s philosophical terms. English: a new translation drafted for this " +
    "reader from the Russian; not a published translation.",
  corpus: "Bogdanov’s Empiriomonism",
  searchHint: "Stress marks, capitals, and <i>ё</i>/<i>е</i> are optional, and Latin transliteration works too: " +
    "<i>poznanie</i> finds <i>познание</i>, <i>zhizn</i> finds <i>жизнь</i>, <i>empiriomonizm</i> finds <i>эмпириомонизм</i>.",
  searchPlaceholder: "e.g. познание, опыт, empiriomonizm, experience",
  countNote: "Counts use UDPipe 2’s Russian SynTagRus lemmas. Glosses come from Wiktionary’s Russian entries and the " +
    "philosophical glossary.",
  sides: [
    { id: "ru", role: "source", label: "Russian" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "empiriomonism",
    title: "Empiriomonism",
    subtitle: "Эмпириомонизм · Статьи по философии (1904–1906)",
    intro: "Bogdanov’s three-book philosophical synthesis attempting to unify Ernst Mach and Richard Avenarius’s " +
      "empiriocriticism with Marx’s historical materialism into a single monistic theory of socially organized " +
      "experience—the treatise that sparked Lenin’s <i>Materialism and Empirio-criticism</i> and laid the groundwork " +
      "for Bogdanov’s later <i>Tektology</i>.",
  }],
  groups: [BOOK_ONE],
  works: [
    {
      slug: "ideal-poznaniya",
      abbr: "Emp. 1.1",
      title: "Идеал познания",
      english: "The Ideal of Cognition (Intro & § I)",
      summary: "Why an age of criticism must culminate in positive, unified creative forms of thought, followed by " +
        "Bogdanov’s exposition of Mach and Avenarius’s empiriocriticism: cognition as social adaptation, the " +
        "elements of experience, physical vs. psychical series, and the analysis of emotion, will, and the “I”.",
      collection: "empiriomonism",
      group: BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: RUSSIAN_EDITION, en: ENGLISH_EDITION },
    },
  ],
  sourceNotes: {},
  notes: {
    credit: "Bogdanov’s original footnote (rendered in English for this reader’s translation).",
    introLabel: "About this essay",
  },
};
