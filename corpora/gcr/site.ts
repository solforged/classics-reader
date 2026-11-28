// The Conservative Revolution Reader: opening texts from four German Conservative Revolution authors (Arthur Moeller
// van den Bruck, Ernst Jünger, Hans Freyer, and Oswald Spengler), one collection per author, in German beside new
// paragraph-aligned English translations.
import type { ReaderSite } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const MORPH_NOTE = "Morphology: UDPipe 2 (german-gsd-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new paragraph-aligned English translation drafted for this reader directly from the German " +
  "text. It is not a published translation.";

const MOELLER_GROUP = "Moeller van den Bruck";
const JUENGER_GROUP = "Ernst Jünger";
const FREYER_GROUP = "Hans Freyer";
const SPENGLER_GROUP = "Oswald Spengler";

export const site: ReaderSite = {
  id: "gcr",
  name: "The Conservative Revolution Reader",
  shortName: "GCR Reader",
  homeTitle: "The Conservative Revolution Reader: Moeller van den Bruck, Jünger, Freyer, and Spengler in German and English",
  description: "Read foundational texts of the German Conservative Revolution—Arthur Moeller van den Bruck, Ernst " +
    "Jünger, Hans Freyer, and Oswald Spengler—in German beside new English translations, with word-by-word grammar, " +
    "German Wiktionary entries, a philosophical glossary, and full-text search.",
  eyebrow: "Moeller van den Bruck · Jünger · Freyer · Spengler",
  lede: "Opening chapters and essays from four central figures of the German Conservative Revolution—Arthur Moeller van " +
    "den Bruck, Ernst Jünger, Hans Freyer, and Oswald Spengler—in their original 1922–1965 German orthography beside " +
    "new paragraph-aligned English translations. Click any German word for its lemma, grammar, German Wiktionary entry, " +
    "and conceptual notes.",
  credits: "German texts: OCR transcriptions verified against the original print editions of Moeller van den Bruck " +
    "(<i>Der preußische Stil</i>, 1922; <i>Das dritte Reich</i>, 3rd ed. 1931), Ernst Jünger (<i>Werke</i>, Bd. 7, " +
    "1961), Hans Freyer (<i>Soziologie als Wirklichkeitswissenschaft</i>, 1930), and Oswald Spengler " +
    "(<i>Urfragen</i>, ed. A. M. Koktanek, 1965). Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>german-gsd-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s German entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "supplemented by a corpus glossary of Weimar-era political, philosophical, and historical terms. English: new " +
    "translations drafted for this reader directly from the German; not published translations.",
  corpus: "the Conservative Revolution texts",
  searchHint: "Umlauts, capitals, and <i>ß</i>/<i>ss</i> are optional: <i>preussisch</i> finds <i>preußisch</i>, " +
    "<i>uber</i> finds <i>über</i>, <i>volker</i> finds <i>Völker</i>.",
  searchPlaceholder: "e.g. Preußentum, Wirklichkeit, Flamme, stereoskopisch",
  countNote: "Counts use UDPipe 2’s German GSD lemmas. Preposition-article contractions (<i>im</i> = <i>in</i> + " +
    "<i>dem</i>) count once for each constituent word. Glosses come from Wiktionary’s German entries and the corpus " +
    "glossary.",
  sides: [
    { id: "de", role: "source", label: "German" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [
    {
      id: "moeller",
      title: "Moeller van den Bruck",
      subtitle: "Arthur Moeller van den Bruck (1876–1925)",
      intro: "Cultural historian and political essayist whose writings forged the vocabulary of the Weimar-era " +
        "<i>Jungkonservative</i>. Included here are Chapter I (<i>Genesis</i>) of <i>Der preußische Stil</i> (1922), " +
        "contrasting Prussian state-forming principle with German romantic myth, and the 1922 programmatic preface " +
        "(<i>Lieber Gleichen</i>) to <i>Das dritte Reich</i> (3rd ed., 1931).",
    },
    {
      id: "juenger",
      title: "Ernst Jünger",
      subtitle: "Ernst Jünger (1895–1998)",
      intro: "Soldier, entomologist, and essayist of “magical realism” and technological modernity. Included here in " +
        "full is his 1930 manifesto-essay <i>Sizilischer Brief an den Mann im Mond</i> (<i>Werke</i>, Bd. 7), which " +
        "formulates the “stereoscopic gaze” uniting scientific topography with mythic depth.",
    },
    {
      id: "freyer",
      title: "Hans Freyer",
      subtitle: "Hans Freyer (1887–1969)",
      intro: "Philosopher and sociologist of the Leipzig school who sought to reclaim sociology from formal abstraction " +
        "as a historically saturated “science of reality” (<i>Wirklichkeitswissenschaft</i>). Included here in full is " +
        "the Introduction (<i>Einleitung</i>) to <i>Soziologie als Wirklichkeitswissenschaft</i> (1930).",
    },
    {
      id: "spengler",
      title: "Oswald Spengler",
      subtitle: "Oswald Spengler (1880–1936)",
      intro: "Philosopher of world-historical morphology whose posthumous <i>Urfragen</i> (edited from his " +
        "<i>Nachlaß</i> by Anton Mirko Koktanek, 1965) gathers aphoristic drafts for his planned metaphysical treatise. " +
        "Included here are the opening three thematic sequences of Chapter I (<i>Flamme</i>, Fragments 1–28). Square " +
        "brackets <code>[…]</code> mark Koktanek’s editorial completions of Spengler’s telegraphic notes.",
    },
  ],
  groups: [MOELLER_GROUP, JUENGER_GROUP, FREYER_GROUP, SPENGLER_GROUP],
  works: [
    {
      slug: "preussischer-stil-1",
      abbr: "PrSt 1",
      title: "Der preußische Stil — I. Genesis",
      english: "The Prussian Style — I. Genesis",
      summary: "Prussia without myth, Prussia as principle: the colonization of the East, Cistercians and Teutonic " +
        "Knights, Protestantism, Michael Kohlhaas, Kleist, Kant, and Clausewitz as the genesis of a Prussian style.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: {
        de: `Arthur Moeller van den Bruck, Der preußische Stil (2nd ed., Munich: R. Piper, 1922), pp. 9–17. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "drittes-reich-vorwort",
      abbr: "DR Vorw.",
      title: "Das dritte Reich — Vorwort",
      english: "The Third Reich — Preface (To Heinrich von Gleichen)",
      summary: "Moeller’s December 1922 open letter to Heinrich von Gleichen attacking Weimar party parliamentarism, " +
        "distinguishing ideological illusion from political reality, and framing the post-Versailles crisis.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: {
        de: `Arthur Moeller van den Bruck, Das dritte Reich (3rd ed., Hamburg: Hanseatische Verlagsanstalt, 1931), pp. VII–XI. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "sizilischer-brief",
      abbr: "SizBr",
      title: "Sizilischer Brief an den Mann im Mond",
      english: "Sicilian Letter to the Man in the Moon",
      summary: "Jünger’s complete eight-section 1930 essay moving from childhood lunar dread and Enlightenment " +
        "intoxication to an epiphany in the gorges of Monte Gallo, where astronomical topography and mythic depth " +
        "fuse in the stereoscopic gaze.",
      collection: "juenger",
      group: JUENGER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Ernst Jünger, Werke, Bd. 7: Essays III — Das abenteuerliche Herz (Stuttgart: Ernst Klett, 1961), pp. 9–23 (first printed 1930). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "wirklichkeitswissenschaft-einl",
      abbr: "SaW Einl.",
      title: "Soziologie als Wirklichkeitswissenschaft — Einleitung",
      english: "Sociology as a Science of Reality — Introduction",
      summary: "Why sociology needs philosophical grounding, why European sociology cannot simply copy American " +
        "empirical models, how Hegel and positivism shaped sociology as the self-consciousness of high-capitalist " +
        "class society, and why sociology must remain a bounded system rather than a substitute philosophy.",
      collection: "freyer",
      group: FREYER_GROUP,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: {
        de: `Hans Freyer, Soziologie als Wirklichkeitswissenschaft. Logische Grundlegung des Systems der Soziologie (Leipzig/Berlin: B. G. Teubner, 1930), pp. 1–12. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "urfragen-flamme",
      abbr: "Urf. 1",
      title: "Urfragen — I. Flamme (1–28)",
      english: "Primordial Questions — I. Flame (1–28)",
      summary: "Opening posthumous fragments from Chapter I (Life and Cosmos, Fire and Ice, Flame and Life): organic " +
        "life as a planetary primordial phenomenon, the cosmic polarity of fire and ice, and flame as pure becoming " +
        "and struggle rather than static substance.",
      collection: "spengler",
      group: SPENGLER_GROUP,
      levels: [{ name: "Fragment", list: true, opening: true }],
      sources: {
        de: `Oswald Spengler, Urfragen. Fragmente aus dem Nachlaß, ed. Anton Mirko Koktanek (Munich: C. H. Beck, 1965), pp. 1–11 (Fragments 1–28; brackets […] denote editorial completions). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
  ],
  sourceNotes: {},
  notes: {
    credit: "Author’s original footnote (rendered in English for this reader’s translation).",
    introLabel: "About this text",
  },
};
