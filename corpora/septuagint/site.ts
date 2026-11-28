// The Septuagint Reader: the Greek Old Testament in Rahlfs's edition, with the lemmas and morphology of lxx-morph, a
// row for each verse beside Brenton's English translation.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";
import { BOOKS, GROUPS } from "./books";

const LEVELS = [{ name: "Chapter", list: true, opening: true }, { name: "Verse" }] as const;

const works: WorkInfo[] = BOOKS.map((book) => ({
  slug: book.slug, abbr: book.abbr, title: book.title, english: book.greek, summary: book.summary,
  collection: "septuagint", group: book.group, levels: LEVELS,
  sources: {
    grc: "Rahlfs, Septuaginta (1935), as transcribed by Greek Wikisource; morphology from lxx-morph (CC BY 4.0)",
    en: book.brenton
      ? "Brenton, The Septuagint Version of the Old Testament (1844), verse by verse"
      : "None: Brenton does not translate this book",
  },
}));

export const site: ReaderSite = {
  id: "septuagint",
  name: "The Septuagint Reader",
  shortName: "Septuagint Reader",
  homeTitle: "The Septuagint Reader: the Greek Old Testament and English",
  description: "Read the Septuagint, the Greek Old Testament, in Rahlfs’s edition, beside Brenton’s English translation, " +
    "with word-by-word grammar, the Middle Liddell and the LSJ, inflection tables and full-text search.",
  eyebrow: "Ἡ Παλαιὰ Διαθήκη κατὰ τοὺς Ἑβδομήκοντα · Koine Greek",
  lede: "The Old Testament in the Greek of the Septuagint, the translation the New Testament quotes, in Alfred " +
    "Rahlfs’s edition (1935): 59 books, among them the books outside the Hebrew Bible and Rahlfs’s second texts of " +
    "Joshua, Judges, Tobit, Susanna, Daniel and Bel, verse by verse beside Sir Lancelot Brenton’s English translation. " +
    "Click any Greek word for its lemma and grammar and its entries in the Middle Liddell and the LSJ.",
  credits: "Greek text: Alfred Rahlfs, <i>Septuaginta</i> (1935), as transcribed by " +
    '<a href="https://el.wikisource.org/wiki/Η_Παλαιά_Διαθήκη_(Rahlfs)">Greek Wikisource</a> ' +
    '(<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>). Lemmas and morphology: Seth ' +
    'Kushniryk’s <a href="https://github.com/OpenScriptorium/lxx-morph">lxx-morph</a> ' +
    '(<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). English: Sir Lancelot C. L. Brenton, ' +
    "<i>The Septuagint Version of the Old Testament</i> (1844), public domain, via " +
    '<a href="https://ebible.org/details.php?id=eng-Brenton">eBible.org</a>. Dictionaries: the Middle Liddell (1889) and ' +
    "Liddell, Scott and Jones’s <i>Greek-English Lexicon</i> (1940), Perseus’s editions, " +
    '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Inflection tables: Wiktionary’s ' +
    'Ancient Greek entries, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  corpus: "the Septuagint",
  searchHint: "Accents, breathings and capitals are optional: <i>λογος</i> finds <i>λόγος</i>, " +
    "<i>μωυσης</i> finds <i>Μωυσῆς</i>.",
  searchPlaceholder: "e.g. λόγος, κύριος, “ἐν ἀρχῇ”, shepherd",
  countNote: "Counts use the lemmas and morphology of lxx-morph. Names keep Rahlfs’s spelling, mostly without accents " +
    "(<i>Ισραηλ</i>, <i>Δαυιδ</i>). Glosses come from the Middle Liddell and the LSJ.",
  sides: [{ id: "grc", role: "source", label: "Greek" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [{ id: "septuagint", title: "The Septuagint", subtitle: "Ἡ Παλαιὰ Διαθήκη κατὰ τοὺς Ἑβδομήκοντα" }],
  groups: GROUPS,
  works,
  sourceNotes: {},
};
