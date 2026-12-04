// Fustel de Coulanges, La Cité antique (1864): Introduction and Book I (Croyances antiques, Chapters I–IV) in the
// original 1864 French beside a new English translation, with Fustel's classical footnotes in French and English.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const EDITION = "Numa Denis Fustel de Coulanges, La Cité antique. Étude sur le culte, le droit, les institutions de la " +
  "Grèce et de Rome (1st ed., Paris: Auguste Durand, 1864)";
const MORPH_NOTE = "Morphology: UDPipe 2 (french-gsd-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new English translation drafted for this reader directly from the 1864 French text, with " +
  "Fustel de Coulanges’s footnotes in French and English. It is not a published translation.";

const INTRO_GROUP = "Introduction";
const BOOK_ONE_GROUP = "Livre I · Croyances antiques";

const chapter = (
  work: Pick<WorkInfo, "slug" | "abbr" | "title" | "english" | "summary" | "group">,
  pages: string,
): WorkInfo => ({
  ...work,
  collection: "cite-antique",
  levels: [{ name: "Paragraph", list: true, opening: true }],
  sources: { fr: `${EDITION}, ${pages}. ${MORPH_NOTE}`, en: ENGLISH_EDITION },
});

export const site: ReaderSite = {
  id: "fustel",
  name: "Fustel de Coulanges, La Cité antique",
  shortName: "La Cité antique",
  eyebrow: "Numa Denis Fustel de Coulanges · La Cité antique (1864)",
  lede: "Numa Denis Fustel de Coulanges’s <i>La Cité antique</i> (1864), the landmark French study tracing Greek and " +
    "Roman family, property, law, and civic life back to the earliest cult of the dead and the sacred hearth-fire, in " +
    "the 1864 first edition beside a new English translation with Fustel’s footnotes. Opening with the Introduction " +
    "and all of Book I (<i>Croyances antiques</i>). Click any French word for its lemma, grammar, Wiktionary entry, " +
    "and glossary notes.",
  credits: `French text: ${EDITION}, from the validated French Wikisource edition (` +
    `<a href="https://fr.wikisource.org/wiki/La_Cit%C3%A9_antique,_1864">La Cité antique, 1864</a>, proofread against ` +
    "the 1864 Durand page scans; public domain). Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>french-gsd-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s French entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "supplemented by a glossary of Fustel’s religious, legal, and institutional terms. English: a new translation " +
    "drafted for this reader directly from the French; not a published translation.",
  corpus: "La Cité antique",
  searchHint: "Accents, capitals, and ligatures are optional: <i>cite</i> finds <i>cité</i>, <i>ame</i> finds " +
    "<i>âme</i>, <i>moeurs</i> finds <i>mœurs</i>. The text keeps 1864 spellings (<i>complétement</i>, <i>privilége</i>, " +
    "<i>poëte</i>).",
  searchPlaceholder: "e.g. foyer, mânes, sépulture, croyance",
  countNote: "Counts use UDPipe 2’s French GSD lemmas, repaired for 1864 spellings and tagger slips. Contractions " +
    "(<i>du</i> = <i>de</i> + <i>le</i>, <i>aux</i> = <i>à</i> + <i>les</i>) count once for each word. Glosses come " +
    "from the corpus glossary and Wiktionary’s French entries.",
  sides: [
    { id: "fr", role: "source", label: "French" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [{
    id: "cite-antique",
    title: "La Cité antique",
    subtitle: "Numa Denis Fustel de Coulanges (1830–1889)",
    intro: "First published in 1864 while Fustel de Coulanges was teaching at Strasbourg, <i>La Cité antique</i> " +
      "argued that modern readers chronically misread Greece and Rome by projecting modern politics onto them. " +
      "Working from Greek, Latin, and Vedic rites and formulas, Fustel reconstructs an archaic religion of dead " +
      "ancestors and the domestic hearth-fire, and derives from it the ancient family, private property, the city, " +
      "and the revolutions that dissolved them. Included here are the Introduction and the complete Book I " +
      "(<i>Croyances antiques</i>, Chapters I–IV).",
  }],
  groups: [INTRO_GROUP, BOOK_ONE_GROUP],
  works: [
    chapter({
      slug: "introduction",
      abbr: "CA Intro.",
      title: "Introduction",
      english: "Introduction — Why We Must Study the Earliest Beliefs",
      group: INTRO_GROUP,
      summary: "Why Greece and Rome are radically unlike modern societies, why mistaking ancient liberty for modern " +
        "liberty has endangered modern politics, and how myths, word-roots, and fossilized rites let us recover the " +
        "oldest beliefs that shaped ancient law and civic life.",
    }, "pp. 1–6"),
    chapter({
      slug: "book1-ch1",
      abbr: "CA 1.1",
      title: "Livre I, Chapitre I — Croyances sur l’âme et sur la mort",
      english: "Book I, Chapter I — Beliefs Concerning the Soul and Death",
      group: BOOK_ONE_GROUP,
      summary: "The earliest Greco-Italian view of death: the soul did not depart to heaven or transmigrate, but lived " +
        "on beside the body inside the tomb. Hence the absolute necessity of burial rites, the terror of wandering " +
        "ghosts, and the funeral meals brought to feed the dead beneath the earth.",
    }, "pp. 7–15"),
    chapter({
      slug: "book1-ch2",
      abbr: "CA 1.2",
      title: "Livre I, Chapitre II — Le culte des morts",
      english: "Book I, Chapter II — The Worship of the Dead",
      group: BOOK_ONE_GROUP,
      summary: "Every dead person became a sacred subterranean god—daimon, hero, or Manes—whose tomb was a temple. " +
        "Comparing Greek and Roman offerings with the Hindu śrāddha in the Laws of Manu, Fustel argues that the " +
        "worship of the dead was the oldest religion of the Indo-European peoples.",
    }, "pp. 15–21"),
    chapter({
      slug: "book1-ch3",
      abbr: "CA 1.3",
      title: "Livre I, Chapitre III — Le feu sacré",
      english: "Book I, Chapter III — The Sacred Fire",
      group: BOOK_ONE_GROUP,
      summary: "The undying hearth-fire inside every Greek, Roman, and Brahmin house: kept pure, fed with sacred woods " +
        "and first-fruits at every meal, invoked before Zeus or Brahma as Hestia, Vesta, and Agni, and bound up from " +
        "the beginning with the souls of the dead and the domestic Lares and Penates.",
    }, "pp. 21–33"),
    chapter({
      slug: "book1-ch4",
      abbr: "CA 1.4",
      title: "Livre I, Chapitre IV — La religion domestique",
      english: "Book I, Chapter IV — The Domestic Religion",
      group: BOOK_ONE_GROUP,
      summary: "Unlike universal monotheism, primitive religion belonged strictly to a single family: only blood " +
        "descendants could approach the tomb or hearth, every house kept its own secret rites with the father as sole " +
        "priest, and worship passed solely from male to male.",
    }, "pp. 33–40"),
  ],
  sourceNotes: {
    e: `<span class="badge" title="Tagged by UDPipe 2 (french-gsd-ud-2.17-251125) and not checked word by word">machine-tagged</span>`,
  },
  notes: {
    credit: "Fustel de Coulanges’s footnote, in his 1864 French and in English.",
    introLabel: "About this chapter",
  },
};
