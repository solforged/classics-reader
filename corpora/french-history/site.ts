import type { ReaderSite } from "../../src/sites/types";
import { ID } from "./sources";

const group = "Tome I · Histoire de France";
const edition = "Jules Michelet, Histoire de France, nouvelle édition, revue et augmentée (Paris: A. Lacroix & Cie, 1876), tome I";
const english = "New English draft for this reader, translated from the facing French; awaiting human review.";

export const passages = [
  {
    slug: "michelet-t1-preface-1869", abbr: "Mich. I Préf.", title: "Préface de 1869", english: "Preface of 1869",
    heading: "h2:has(#pagei)", count: 9, glossedThrough: 9, pages: "pp. i–iv",
    summary: "Opening nine paragraphs. How do you write the history of a country as if it were the life of a person? Michelet looks back on the flash of insight that set him to work.",
  },
  {
    slug: "michelet-t1-l1-c1", abbr: "Mich. I.1.1", title: "Celtes et Ibères", english: "Celts and Iberians",
    heading: "p:has(#page1) + h2 + h3", count: 3, glossedThrough: 3, pages: "livre I, chapitre I, pp. 1–3",
    summary: "Opening three paragraphs. Michelet begins with Strabo’s picture of the Gauls, then takes up the story in his own voice. The generalizations about peoples and races are his and his sources’, not those of this reader.",
  },
];

export const site: ReaderSite = {
  id: ID, name: "The French History Reader", shortName: "French History",
  homeTitle: "The French History Reader · Jules Michelet in French and English",
  eyebrow: "Jules Michelet · Histoire de France",
  description: "Read the opening of Michelet’s history of France alongside a new, paragraph-aligned English translation.",
  lede: "Begin with two excerpts: Michelet looking back on the making of his history in 1869, then his first portrait of the Celts. Read the French beside a working English translation; select a glossed word or open a note to examine a translator’s choice.",
  credits: "French: Jules Michelet, <i>Histoire de France</i>, tome I, A. Lacroix &amp; Cie, 1876, via Project Gutenberg. English: new AI-assisted drafts for this reader, awaiting bilingual review.",
  corpus: "the French history excerpts", searchHint: "Accents are optional in search: try <i>eclair</i> for <i>éclair</i>.",
  searchPlaceholder: "e.g. Juillet, résurrection, Strabon",
  countNote: "The lexicon counts only words selected for the pilot glossary. It is not a frequency list of the whole French text.",
  sides: [{ id: "fr", role: "source", label: "French" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [{ id: "michelet-histoire-de-france", title: "Jules Michelet · Histoire de France" }],
  groups: [group],
  works: passages.map(p => ({
    slug: p.slug, abbr: p.abbr, title: p.title, english: p.english, summary: p.summary,
    group, collection: "michelet-histoire-de-france", levels: [{ name: "Paragraph", list: true, opening: true }],
    sources: { fr: `${edition}, ${p.pages}.`, en: english },
  })),
  notes: { credit: "French History Reader · Draft apparatus", introLabel: "About this excerpt" }, sourceNotes: {},
};
