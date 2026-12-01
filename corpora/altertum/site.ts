// Mommsen and Rohde: the founding works of nineteenth-century classical scholarship in German beside new English
// translations. Its collections are Theodor Mommsen's Römisches Staatsrecht (3rd ed., 1887), from the prefaces through
// the opening chapters of Die Magistratur, and Erwin Rohde's Der griechische Roman und seine Vorläufer (1876), from the
// preface through the first section of Part One.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const STAATSRECHT_GROUP = "Römisches Staatsrecht";
const ROMAN_GROUP = "Der griechische Roman";
const EDITION = "Theodor Mommsen, Römisches Staatsrecht, Bd. 1 (3rd ed., Leipzig: S. Hirzel, 1887)";
const ROHDE_EDITION = "Erwin Rohde, Der griechische Roman und seine Vorläufer (Leipzig: Breitkopf und Härtel, 1876)";
const MORPH_NOTE = "Morphology: UDPipe 2 (german-gsd-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new English translation drafted for this reader directly from the German, with Mommsen’s " +
  "footnotes in German and English. It is not a published translation.";
const ROHDE_ENGLISH = "A new English translation drafted for this reader directly from the German, with Rohde’s " +
  "footnotes in German and English. It is not a published translation.";

/** A section of the Staatsrecht: rows are cut at the 1887 page breaks and cited page.part (StR I³ 4.1). */
const section = (work: Pick<WorkInfo, "slug" | "abbr" | "title" | "english" | "summary">, pages: string): WorkInfo => ({
  ...work,
  collection: "mommsen",
  group: STAATSRECHT_GROUP,
  levels: [{ name: "Page" }, { name: "Part" }],
  paragraphMarks: true,
  sources: { de: `${EDITION}, ${pages}. ${MORPH_NOTE}`, en: ENGLISH_EDITION },
});

/** A section of Der griechische Roman: rows are cut at the 1876 page breaks and cited page.part (Gr. Rom. 4.1). */
const romanSection = (work: Pick<WorkInfo, "slug" | "title" | "english" | "summary">, pages: string): WorkInfo => ({
  ...work,
  abbr: "Gr. Rom.",
  collection: "rohde",
  group: ROMAN_GROUP,
  levels: [{ name: "Page" }, { name: "Part" }],
  paragraphMarks: true,
  sources: { de: `${ROHDE_EDITION}, ${pages}. ${MORPH_NOTE}`, en: ROHDE_ENGLISH },
});

export const site: ReaderSite = {
  id: "altertum",
  name: "Mommsen and Rohde",
  shortName: "Mommsen & Rohde",
  eyebrow: "Römisches Staatsrecht · Der griechische Roman",
  lede: "The founding works of nineteenth-century classical scholarship in their original German beside new English " +
    "translations: Theodor Mommsen’s <i>Römisches Staatsrecht</i>, the systematic account of the Roman constitution " +
    "that still underlies its study, in the third edition of 1887, and Erwin Rohde’s <i>Der griechische Roman und " +
    "seine Vorläufer</i> (1876), the first history of the ancient Greek novel. Click any German word for its lemma, " +
    "grammar, Wiktionary entry, and, for the authors’ terms and the names they cite, a glossary. Rows follow the " +
    "printed pages, so a row’s number cites the page as scholars do.",
  credits: `German text: ${EDITION}, transcribed from the University of Michigan copy scanned by Google ` +
    `(Internet Archive), and ${ROHDE_EDITION}, transcribed from a copy scanned by Google (Internet Archive); both ` +
    "checked against the page images. Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>german-gsd-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s German entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "with a glossary of Roman constitutional terms and of Rohde’s literary terms and names. English: a new " +
    "translation drafted for this reader directly from the German; not a published translation.",
  corpus: "the scholarship texts",
  searchHint: "Umlauts, capitals, and <i>ß</i>/<i>ss</i> are optional: <i>romisch</i> finds <i>römisch</i>. The " +
    "spelling is that of 1876 and 1887: search <i>Theil</i>, <i>Litteratur</i>, <i>Competenz</i>.",
  searchPlaceholder: "e.g. Imperium, Collegialität, Novelle, Liebe",
  countNote: "Counts use UDPipe 2’s German GSD lemmas, repaired where it misreads the older spelling. " +
    "Preposition-article contractions (<i>im</i> = <i>in</i> + <i>dem</i>) count once for each word. Glosses come from " +
    "the reader’s glossary and Wiktionary’s German entries.",
  sides: [
    { id: "de", role: "source", label: "German" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [
    {
      id: "mommsen",
      title: "Theodor Mommsen",
      subtitle: "Theodor Mommsen (1817–1903)",
      intro: "Historian, jurist, and epigrapher, editor of the <i>Corpus Inscriptionum Latinarum</i> and Nobel laureate " +
        "for his <i>Römische Geschichte</i>. His <i>Römisches Staatsrecht</i> (1871–1888) treats the Roman state not as " +
        "a sequence of periods but as a legal system, deriving every office from the single concept of the magistracy. " +
        "Included here are the prefaces to the three editions and the opening of Part One, <i>Die Magistratur</i>: " +
        "office and magisterial power, magistratus and imperium, equal and unequal power, collegiality, and the " +
        "urban and military spheres of office.",
    },
    {
      id: "rohde",
      title: "Erwin Rohde",
      subtitle: "Erwin Rohde (1845–1898)",
      intro: "Philologist, friend of Nietzsche, and later the author of <i>Psyche</i>. His first book, <i>Der " +
        "griechische Roman und seine Vorläufer</i> (1876), asks how the Greek love novel of the imperial age " +
        "(Heliodorus, Achilles Tatius, Longus) came to be, and finds its forerunners in the erotic poetry of the " +
        "Hellenistic poets and in fabulous travel tales and utopias. It has no English translation. Included here are " +
        "the preface, the introduction, and the first section of Part One: how the Greeks lost their mythical way of " +
        "feeling.",
      notes: {
        credit: "Rohde’s footnote, in his German and in English.",
        introLabel: "About this text",
      },
    },
  ],
  groups: [STAATSRECHT_GROUP, ROMAN_GROUP],
  works: [
    {
      slug: "staatsrecht-vorwort",
      abbr: "StR I³ Vorw.",
      title: "Römisches Staatsrecht — Vorworte",
      english: "Roman Constitutional Law — Prefaces",
      summary: "Mommsen’s prefaces to the three editions (1871, 1876, 1887): the Staatsrecht as a new work in place of " +
        "Becker’s handbook, constitutional law as a system of concepts like private law, and why the state’s organs " +
        "need an account of their own beside the histories of its functions.",
      collection: "mommsen",
      group: STAATSRECHT_GROUP,
      levels: [{ name: "Paragraph" }],
      sources: { de: `${EDITION}, pp. VII–XVI. ${MORPH_NOTE}`, en: ENGLISH_EDITION },
    },
    section({
      slug: "staatsrecht-amt",
      abbr: "StR I³",
      title: "Amt und Amtsgewalt",
      english: "Office and Magisterial Power",
      summary: "Why an account of Roman law must begin with the magistrates, how the Roman jurists treated public law " +
        "office by office, and the plan of the general part: a single concept of imperium behind king, consul, " +
        "dictator and praetor.",
    }, "pp. 3–7"),
    section({
      slug: "staatsrecht-magistratus",
      abbr: "StR I³",
      title: "Magistratus. Pro magistratu. Imperium. Potestas.",
      english: "Magistratus. Pro magistratu. Imperium. Potestas.",
      summary: "What makes an office a magistratus: popular election and competence in the city; who acts pro " +
        "magistratu without being a magistrate; and the two words for magisterial power, imperium and potestas, " +
        "in their wider and narrower senses.",
    }, "pp. 8–24"),
    section({
      slug: "staatsrecht-gewalt",
      abbr: "StR I³",
      title: "Gleiche und ungleiche Beamtengewalt",
      english: "Equal and Unequal Magisterial Power",
      summary: "How the single royal power split into many magistrates, and the three relations between them that " +
        "Roman law recognizes: greater power (maior potestas), equal power (par potestas), and power neither " +
        "greater nor equal.",
    }, "pp. 24–27"),
    section({
      slug: "staatsrecht-collegialitaet",
      abbr: "StR I³",
      title: "Die Collegialität",
      english: "Collegiality",
      summary: "The Republic’s answer to the single king: two or more holders of the same full power, each able to act " +
        "alone and to stop the other. How colleagues shared the work by rotation, lot and agreement, and how the " +
        "principle shaped every office from the consulship down.",
    }, "pp. 27–61"),
    section({
      slug: "staatsrecht-domi-militiae",
      abbr: "StR I³",
      title: "Die städtische und die militärische Amtsgewalt",
      english: "Urban and Military Magisterial Power",
      summary: "Domi and militiae as places, not kinds of business: the commander’s solemn crossing of the pomerium, " +
        "the first milestone as the limit of the city’s sphere, where provocatio and intercession hold, and the " +
        "magistracies that act only in the city or only outside it.",
    }, "pp. 61–75"),
    {
      slug: "roman-vorrede",
      abbr: "Gr. Rom. Vorr.",
      title: "Der griechische Roman — Vorrede",
      english: "The Greek Novel — Preface",
      summary: "Rohde’s preface of March 1876: why a book on the genre lingers with its forerunners, why it treats even " +
        "sterile literature exhaustively, why the evidence goes into the notes, and the hours of trouble the book " +
        "consoled.",
      collection: "rohde",
      group: ROMAN_GROUP,
      levels: [{ name: "Paragraph" }],
      sources: { de: `${ROHDE_EDITION}, pp. VII–X. ${MORPH_NOTE}`, en: ROHDE_ENGLISH },
    },
    romanSection({
      slug: "roman-einleitung",
      title: "Einleitung",
      english: "Introduction",
      summary: "The Greek novel as a riddle: prose poetry about love, without myth, born old. Why it cannot come from " +
        "Oriental fables, the novella or New Comedy, and why its first germ lies in the love stories of the " +
        "Hellenistic poets.",
    }, "pp. 1–10"),
    romanSection({
      slug: "roman-mythos",
      title: "Auflösung der mythischen Empfindungsweise der Griechen",
      english: "The Dissolution of the Greeks’ Mythical Way of Feeling",
      summary: "Part One, section 1: why the older poets kept to inherited myth, and how science, a new piety, " +
        "allegory and Euripides ended the living belief that had sustained mythical poetry.",
    }, "pp. 11–15"),
  ],
  sourceNotes: {},
  notes: {
    credit: "Mommsen’s footnote, in his German and in English.",
    introLabel: "About this text",
  },
};
