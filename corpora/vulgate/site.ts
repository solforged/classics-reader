// The Vulgate Reader: the New Testament of the Latin Bible, from the PROIEL treebank's reviewed annotation and, where it
// lacks a verse, the Clementine Vulgate tagged by UDPipe, a row for each verse of the Douay-Rheims.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";
import { BOOKS, GROUPS } from "./books";

const LEVELS = [{ name: "Chapter", list: true, opening: true }, { name: "Verse" }] as const;
const SOURCES = {
  la: "PROIEL (CC BY-NC-SA 4.0), the electronic Vulgate of the Bible Foundation and On-Line Book Initiative; verses it " +
    "lacks: the Clementine Vulgate (1592), tagged by UDPipe",
  en: "Douay-Rheims, Challoner’s revision (1749–52), American edition of 1899, verse by verse",
};
const CC_BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

export const site: ReaderSite = {
  id: "vulgate",
  name: "The Vulgate Reader",
  shortName: "Vulgate Reader",
  homeTitle: "The Vulgate Reader: the New Testament in Latin",
  description: "Read the New Testament of the Vulgate, the Latin Bible of the Western Church, beside the Douay-Rheims, " +
    "with word-by-word grammar from the PROIEL treebank, the Greek each word translates, Wiktionary entries and " +
    "full-text search.",
  eyebrow: "Biblia Sacra Vulgata · Novum Testamentum",
  lede: "The New Testament as the Latin West read it from the early Middle Ages: Jerome’s revision of the Gospels and " +
    "the revision of the rest made in his time, each verse beside the Douay-Rheims, the English translation made from " +
    "the Vulgate itself. Click any word for its lemma and grammar, the Greek word it translates, and its Wiktionary " +
    "entry.",
  credits: "Latin text and annotation: the PROIEL treebank’s Vulgate (Dag Haug and others), after the electronic text of " +
    `the Bible Foundation and On-Line Book Initiative as Perseus published it, ${CC_BY_NC_SA}; verses the treebank lacks: ` +
    "the Clementine Vulgate (public domain) via eBible.org, tagged by UDPipe 2 (model trained on PROIEL, output " +
    `${CC_BY_NC_SA}). This reader’s Latin data may be reused only non-commercially and under the same licence. The ` +
    "Greek each word translates comes from PROIEL’s alignment with its Greek New Testament (same licence), glossed from " +
    "Jeffrey Dodson’s lexicon (public domain). English: the Douay-Rheims, American edition of 1899 (public domain), via " +
    'eBible.org. Dictionary: Wiktionary’s Latin entries, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC ' +
    "BY-SA 4.0</a>.",
  corpus: "the Vulgate New Testament",
  searchHint: "Case, macrons and the letters v and j are optional: <i>iesus</i> finds <i>Iesus</i>, <i>uerbum</i> " +
    "finds <i>verbum</i>.",
  searchPlaceholder: "e.g. verbum, “pater noster”, charity",
  countNote: "Counts use the PROIEL treebank’s lemmas, without its homograph numbers, and for the verses it lacks " +
    "UDPipe’s. A word with an enclitic (<i>dixitque</i>) counts once for each of its words. Glosses come from " +
    "Wiktionary (CC BY-SA 4.0) or, for words it lacks, the Greek word the lemma most often translates, glossed from " +
    "Dodson’s lexicon.",
  sides: [{ id: "la", role: "source", label: "Latin" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [{ id: "new-testament", title: "Novum Testamentum", subtitle: "The New Testament of the Vulgate" }],
  groups: GROUPS,
  works: BOOKS.map((book): WorkInfo => ({
    slug: book.slug, abbr: `Vulg. ${book.abbr}`, title: book.title, english: book.english, summary: book.summary,
    collection: "new-testament", group: book.group, levels: LEVELS, sources: SOURCES,
  })),
  sourceNotes: {},
  // The books have introductions (where the Latin comes from, and which verses are the Clementine's) but no notes.
  notes: { credit: "", introLabel: "About this book and its Latin" },
};
