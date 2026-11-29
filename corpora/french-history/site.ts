import type { ReaderSite, WorkInfo } from "../../src/sites/types";
import { ID, type Tome, tomeNumbers } from "./sources";

// Group names are unique across tomes: each belongs to one collection.
const front = "Pièces liminaires · Front matter";
const bookI = "Livre I · Celtes, Ibères, Romains";
const bookII = "Livre II · Les Allemands";
const contents = "Table des matières · Contents";
const frontII = "Tome II · Pièces liminaires · Front matter";
const bookIIcontinued = "Livre II (suite) · Les Carlovingiens";
const roman: Record<Tome, string> = { 1: "I", 2: "II" };
const edition = "Jules Michelet, Histoire de France, nouvelle édition, revue et augmentée (Paris: Librairie internationale, A. Lacroix & Cie, 1876), tome";
const english = "AI-assisted English draft made from the facing French for this reader; awaiting independent human review.";

// Match the blocks and line breaks of volumeHeadings. Other rubrics are already part of the numbered text.
export const englishHeadings: Record<string, readonly string[]> = {
  "michelet-t1-preface-1869": ["PREFACE OF 1869"],
  "michelet-t1-l1-c1": ["HISTORY OF FRANCE", "BOOK ONE\nCELTS.—IBERIANS.—ROMANS", "CHAPTER ONE\nCELTS AND IBERIANS"],
  "michelet-t1-l1-c2": ["CHAPTER II\nTHE STATE OF GAUL IN THE CENTURY BEFORE THE CONQUEST—DRUIDISM—CAESAR’S CONQUEST"],
  "michelet-t1-l1-c3": ["CHAPTER III\nGAUL UNDER THE EMPIRE.—DECLINE OF THE EMPIRE.—CHRISTIAN GAUL."],
  "michelet-t1-l1-c4": ["CHAPTER IV\nRECAPITULATION—VARIOUS SYSTEMS—INFLUENCE OF NATIVE RACES, OF FOREIGN RACES—CELTIC AND LATIN SOURCES OF THE FRENCH LANGUAGE—DESTINY OF THE CELTIC RACE"],
  "michelet-t1-l2-c1": ["BOOK II\nTHE GERMANS", "CHAPTER ONE\nTHE GERMANIC WORLD—INVASION—MEROVINGIANS"],
  "michelet-t1-l2-c2": ["CHAPTER II\nCAROLINGIANS—8TH, 9TH AND 10TH CENTURIES"],
  "michelet-t2-l2-c3": ["HISTORY OF FRANCE", "CHAPTER III\nContinuation of Chapter II\nDISSOLUTION OF THE CAROLINGIAN EMPIRE"],
};

type Division = Pick<WorkInfo, "slug" | "abbr" | "title" | "english" | "summary" | "group"> & {
  pages: string;
  level?: "Row";
};

// A tome lists only its drafted divisions, in print order (align.ts checks both).
const divisions: Readonly<Record<Tome, readonly Division[]>> = {
  1: [
    {
      slug: "michelet-t1-front", abbr: "Mich. I Lim.", title: "Pièces liminaires", english: "Front Matter",
      group: front, pages: "unnumbered front matter", level: "Row",
      summary: "The publisher’s prospectus lists the eighteen volumes of the history and advertises Michelet’s separate history of the Revolution. The title page identifies this revised and enlarged 1876 edition.",
    },
    {
      slug: "michelet-t1-preface-1869", abbr: "Mich. I Préf.", title: "Préface de 1869", english: "Preface of 1869",
      group: front, pages: "pp. i–xliv",
      summary: "How do you write the history of a country as if it were the life of a person? Michelet recalls the flash of July 1830, the archives that changed his method, and the books in which he tried to bring the past back to life. Selected word help covers paragraphs 1–9.",
    },
    {
      slug: "michelet-t1-preface-contents", abbr: "Mich. I Table Préf.", title: "Table de la préface de 1869", english: "Contents of the 1869 Preface",
      group: front, pages: "pp. xlv–xlvii", level: "Row",
      summary: "The printed outline of Michelet’s account of his method and career, with its original page references.",
    },
    {
      slug: "michelet-t1-l1-c1", abbr: "Mich. I.1.1", title: "Celtes et Ibères", english: "Celts and Iberians",
      group: bookI, pages: "livre I, chapitre I, pp. 1–32",
      summary: "Michelet begins with Strabo’s portrait of the Gauls, contrasts Celts and Iberians, and follows Celtic migrations and encounters with Rome. The generalizations about peoples and races are his and his sources’, not the reader’s. Selected word help covers paragraphs 1–3.",
    },
    {
      slug: "michelet-t1-l1-c1-supplement", abbr: "Mich. I.1.1 Écl.", title: "Éclaircissements : les Ibères ou Basques", english: "Supplement: The Iberians or Basques",
      group: bookI, pages: "livre I, chapitre I, pp. 33–42", level: "Row",
      summary: "Michelet excerpts Wilhelm von Humboldt’s argument about Iberian origins, based on ancient place names and comparisons with Basque.",
    },
    {
      slug: "michelet-t1-l1-c2", abbr: "Mich. I.1.2", title: "La Gaule avant la conquête — Druidisme — César", english: "Gaul before the Conquest — Druidism — Caesar",
      group: bookI, pages: "livre I, chapitre II, pp. 43–67",
      summary: "Michelet describes Druidism and rival powers within Gaul, then follows Caesar’s campaigns and the resistance led by Vercingetorix.",
    },
    {
      slug: "michelet-t1-l1-c2-supplement", abbr: "Mich. I.1.2 Écl.", title: "Éclaircissements : traditions religieuses de l’Irlande et du pays de Galles", english: "Supplement: Religious Traditions of Ireland and Wales",
      group: bookI, pages: "livre I, chapitre II, pp. 68–76", level: "Row",
      summary: "Michelet turns to Irish and Welsh traditions and related Breton tales for indirect evidence about older Celtic beliefs.",
    },
    {
      slug: "michelet-t1-l1-c3", abbr: "Mich. I.1.3", title: "La Gaule sous l’Empire — Gaule chrétienne", english: "Gaul under the Empire — Christian Gaul",
      group: bookI, pages: "livre I, chapitre III, pp. 77–126",
      summary: "Gaul both absorbs and reshapes Roman rule. Michelet links imperial decline to the conditions of labor and taxation, then follows the growth of the Christian Church and the dispute over Pelagius.",
    },
    {
      slug: "michelet-t1-l1-c3-supplement", abbr: "Mich. I.1.3 Écl.", title: "Éclaircissements : la légende de saint Martin", english: "Supplement: The Legend of Saint Martin",
      group: bookI, pages: "livre I, chapitre III, pp. 127–135", level: "Row",
      summary: "Michelet retells the miracles and visions of Saint Martin from Sulpicius Severus, a contemporary whose account became a model for later saints’ lives.",
    },
    {
      slug: "michelet-t1-l1-c4", abbr: "Mich. I.1.4", title: "Récapitulation — Langue française et héritage celtique", english: "Recapitulation — The French Language and Celtic Legacy",
      group: bookI, pages: "livre I, chapitre IV, pp. 136–169",
      summary: "Michelet weighs competing accounts of France’s origins, asks what French owes to Celtic and Latin, and reflects on the fate of Celtic-speaking peoples.",
    },
    {
      slug: "michelet-t1-l1-c4-supplement", abbr: "Mich. I.1.4 Écl.", title: "Éclaircissements : ouvrage de Price, pierres celtiques et bardes", english: "Supplement: Price’s Study, Celtic Stones and Bards",
      group: bookI, pages: "livre I, chapitre IV, pp. 170–178", level: "Row",
      summary: "An excerpt from Thomas Price’s study of the inhabitants of Britain is followed by material on Celtic stone monuments and the traditions of the bards.",
    },
    {
      slug: "michelet-t1-l2-c1", abbr: "Mich. I.2.1", title: "Monde germanique — Invasion — Mérovingiens", english: "The Germanic World — Invasion — Merovingians",
      group: bookII, pages: "livre II, chapitre I, pp. 179–287",
      summary: "From Germanic heroic traditions and migrations into Roman Gaul, Michelet moves to Clovis, the rival Frankish kingdoms, and the growing power of the Church and the mayors of the palace.",
    },
    {
      slug: "michelet-t1-l2-c1-supplement", abbr: "Mich. I.2.1 Écl.", title: "Éclaircissements : les triades de l’île de Bretagne et l’Auvergne", english: "Supplement: British Triads and Auvergne",
      group: bookII, pages: "livre II, chapitre I, pp. 288–302", level: "Row",
      summary: "Triads preserve stories and traditions of Britain in groups of three. A separate section turns to fifth-century Auvergne and the testimony of Sidonius Apollinaris.",
    },
    {
      slug: "michelet-t1-l2-c2", abbr: "Mich. I.2.2", title: "Carlovingiens — VIIIe, IXe et Xe siècles", english: "Carolingians — Eighth, Ninth and Tenth Centuries",
      group: bookII, pages: "livre II, chapitre II, pp. 303–365",
      summary: "Charles Martel, Pepin and Charlemagne build Frankish power with and against the Church. Michelet questions the grandeur of Charlemagne’s empire and shows it straining to defend its frontiers.",
    },
    {
      slug: "michelet-t1-contents", abbr: "Mich. I Table", title: "Table des matières", english: "Volume Contents",
      group: contents, pages: "pp. 367–378", level: "Row",
      summary: "The detailed contents of both books and their supplements in print order, with the original page references and the printer’s colophon.",
    },
  ],
  2: [
    {
      slug: "michelet-t2-front", abbr: "Mich. II Lim.", title: "Pièces liminaires", english: "Front Matter",
      group: frontII, pages: "unnumbered front matter", level: "Row",
      summary: "The title page of the second volume of this revised and enlarged 1876 edition.",
    },
    {
      slug: "michelet-t2-l2-c3", abbr: "Mich. II.2.3", title: "Dissolution de l’Empire carlovingien", english: "The Dissolution of the Carolingian Empire",
      group: bookIIcontinued, pages: "livre II, chapitre III, pp. 1–78",
      summary: "Continuing the second book of the first volume, Michelet follows Louis the Pious, his sons’ revolts and the partition of the Empire, the raids of the Northmen and the rise of local lords, down to the accession of Hugh Capet in 987. He closes the first period of French history by setting material unity, which divides, against the unity of the spirit.",
    },
  ],
};

const collections = {
  1: { id: "tome-1", title: "Histoire de France · Tome I", subtitle: "From the Celts to the Carolingians · complete" },
  2: { id: "tome-2", title: "Histoire de France · Tome II", subtitle: "From Louis the Pious to Philip Augustus · in progress" },
} as const satisfies Record<Tome, { id: string; title: string; subtitle: string }>;

export const site: ReaderSite = {
  id: ID, name: "Michelet, Histoire de France", shortName: "Michelet",
  eyebrow: "Jules Michelet · Histoire de France, tomes I–II",
  lede: "Read the complete first volume in French beside an English draft, and the second as its translation proceeds. Follow the divisions in print order, or start with the opening nine paragraphs of the 1869 preface and the first three of <i>Celts and Iberians</i>, where you can select marked French words for help. Use the note buttons beside the English to read Michelet’s notes and their draft translations.",
  credits: "French: Jules Michelet, <i>Histoire de France</i>, tomes I–II, A. Lacroix &amp; Cie, 1876, via Project Gutenberg. English: new AI-assisted draft for this reader, awaiting independent human review.",
  corpus: "Michelet’s Histoire de France", searchHint: "Search the drafted volumes in French or English. Accents are optional: try <i>eclair</i> for <i>éclair</i>.",
  searchPlaceholder: "e.g. Juillet, résurrection, Strabon",
  countNote: "The lexicon counts only selected French readings in the first nine paragraphs of the 1869 preface and the first three of Celts and Iberians. It is not a frequency list of the whole history.",
  sides: [{ id: "fr", role: "source", label: "French" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: tomeNumbers.map(tome => collections[tome]),
  groups: [front, bookI, bookII, contents, frontII, bookIIcontinued],
  works: tomeNumbers.flatMap(tome => divisions[tome].map(({ pages, level = "Paragraph", ...division }) => ({
    ...division, collection: collections[tome].id, levels: [{ name: level, list: true, opening: true }],
    sources: { fr: `${edition} ${roman[tome]}, ${pages}.`, en: english },
  }))),
  notes: { credit: "Michelet, Histoire de France · Draft apparatus", introLabel: "About this division" }, sourceNotes: {},
};
