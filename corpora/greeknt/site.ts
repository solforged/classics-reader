// The Greek New Testament Reader: the 27 books in Tischendorf's eighth edition, with the lemmas and morphology of
// Ulrik Sandborg-Petersen's public-domain digital text, a row for each verse beside the King James Version.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";
import { BOOKS, GROUPS } from "./books";

const LEVELS = [{ name: "Chapter", list: true, opening: true }, { name: "Verse" }] as const;
const SOURCES = {
  grc: "Tischendorf, Novum Testamentum Graece, ed. octava critica maior (1869–72); morphology after Robinson " +
    "(public domain)",
  en: "King James Version (1611), verse by verse",
};

const works: WorkInfo[] = BOOKS.map((book) => ({
  slug: book.slug, abbr: book.abbr, title: book.title, english: book.greek, summary: book.summary,
  collection: "new-testament", group: book.group, levels: LEVELS, sources: SOURCES, paragraphMarks: true,
}));

export const site: ReaderSite = {
  id: "greeknt",
  name: "The Greek New Testament Reader",
  shortName: "Greek NT Reader",
  homeTitle: "The Greek New Testament Reader: the New Testament in Koine Greek and English",
  description: "Read the whole New Testament in the Koine Greek it was written in, in Tischendorf’s edition, beside the " +
    "King James Version, with word-by-word grammar, Dodson’s lexicon of the New Testament, the Middle Liddell and the " +
    "LSJ, inflection tables and full-text search.",
  eyebrow: "Ἡ Καινὴ Διαθήκη · Koine Greek",
  lede: "The 27 books of the New Testament in Koine Greek, in Constantin von Tischendorf’s eighth critical edition " +
    "(1869–72), verse by verse beside the King James Version. Click any Greek word for its lemma and grammar, Dodson’s " +
    "definition, and its entries in the Middle Liddell and the LSJ. Where the King James Version translates a verse " +
    "that Tischendorf left out of his text, the English stands alone.",
  credits: "Greek text, lemmas and morphology: Tischendorf’s <i>Novum Testamentum Graece</i>, eighth edition " +
    "(1869–72), as Ulrik Sandborg-Petersen edited it digitally after G. Clint Yale’s text and Maurice A. Robinson’s " +
    'analysis (version 2.8, 2019, <a href="https://github.com/morphgnt/tischendorf-data">MorphGNT</a>), public domain. ' +
    "Dictionaries: Jeffrey Dodson’s <i>Greek Lexicon of the New Testament</i>, public domain; the Middle Liddell (1889) " +
    "and Liddell, Scott and Jones’s <i>Greek-English Lexicon</i> (1940), Perseus’s editions, " +
    '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Inflection tables: Wiktionary’s ' +
    'Ancient Greek entries, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. English: the ' +
    "King James Version (1611), public domain, via Project Gutenberg.",
  corpus: "the Greek New Testament",
  searchHint: "Accents, breathings and capitals are optional: <i>λογος</i> finds <i>λόγος</i>, " +
    "<i>ιησους</i> finds <i>Ἰησοῦς</i>.",
  searchPlaceholder: "e.g. λόγος, ἀγάπη, “ἐν ἀρχῇ”, shepherd",
  countNote: "Counts use the lemmas and morphology of Sandborg-Petersen’s edition: Friberg’s lemmas, without the " +
    "numerals that tell homographs apart. A crasis (<i>κἀγώ</i>, <i>κἄν</i>) counts as one word. Glosses come from " +
    "Dodson’s lexicon, or, for the few words it lacks, the Middle Liddell and the LSJ.",
  sides: [{ id: "grc", role: "source", label: "Greek" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [{ id: "new-testament", title: "The New Testament", subtitle: "Ἡ Καινὴ Διαθήκη" }],
  groups: GROUPS,
  works,
  sourceNotes: {},
};
