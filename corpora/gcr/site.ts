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
        "<i>Jungkonservative</i>. Included here are Chapters I (<i>Genesis</i>), II (<i>Vineta</i>), III " +
        "(<i>Brandenburg</i>), and IV (<i>Königsberg</i>) of <i>Der preußische Stil</i> (1922) alongside the 1922 " +
        "preface (<i>Lieber Gleichen</i>) and Chapters I (<i>Revolutionär</i>), II (<i>Sozialistisch</i>), and III " +
        "(<i>Liberal</i>) of <i>Das dritte Reich</i> (3rd ed., 1931).",
    },
    {
      id: "juenger",
      title: "Ernst Jünger",
      subtitle: "Ernst Jünger (1895–1998)",
      intro: "Soldier, entomologist, and essayist of “magical realism” and technological modernity. Included here are " +
        "the complete 1930 manifesto-essay <i>Sizilischer Brief an den Mann im Mond</i> and the opening forty-seven " +
        "pieces of <i>Das abenteuerliche Herz</i> (2nd ed., 1938: <i>Figuren und Capriccios</i>, Parts I–III, from " +
        "<i>Die Tigerlilie</i> through <i>Der verlorene Posten</i>).",
    },
    {
      id: "freyer",
      title: "Hans Freyer",
      subtitle: "Hans Freyer (1887–1969)",
      intro: "Philosopher and sociologist of the Leipzig school who sought to reclaim sociology from formal abstraction " +
        "as a historically saturated “science of reality” (<i>Wirklichkeitswissenschaft</i>). Included here are the " +
        "Introduction (<i>Einleitung</i>) and Chapter I, §§ 1–7 (<i>Der phänomenologische Ausgangspunkt</i>, " +
        "<i>Logoswissenschaften</i>, <i>Soziologie als Methode</i>, Dilthey, Simmel, Leopold von Wiese, and Othmar " +
        "Spann) of <i>Soziologie als Wirklichkeitswissenschaft</i> (1930).",
    },
    {
      id: "spengler",
      title: "Oswald Spengler",
      subtitle: "Oswald Spengler (1880–1936)",
      intro: "Philosopher of world-historical morphology whose posthumous <i>Urfragen</i> (edited from his " +
        "<i>Nachlaß</i> by Anton Mirko Koktanek, 1965) gathers aphoristic drafts for his planned metaphysical treatise. " +
        "Included here in full are Chapter I (<i>Flamme</i>, Fragments 1–111), Chapter II (<i>Erwachen — Wachsein / " +
        "Ich und Welt</i>, Fragments 1–68), and Chapter III (<i>Wissen und Glauben / Sprechen und Denken</i>, " +
        "Fragments 1–63). Square brackets <code>[…]</code> mark Koktanek’s editorial completions of Spengler’s " +
        "telegraphic notes.",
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
      slug: "preussischer-stil-2",
      abbr: "PrSt 2",
      title: "Der preußische Stil — II. Vineta",
      english: "The Prussian Style — II. Vineta",
      summary: "Prehistory and colonization of the North German plain: Fenni, Germanic tribes, Wends, the sunken " +
        "trading city of Vineta, the Ostsiedlung under the Ottonians and Askanians, and the forging of the East " +
        "Elbian type.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: {
        de: `Arthur Moeller van den Bruck, Der preußische Stil (2nd ed., Munich: R. Piper, 1922), pp. 18–31. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "preussischer-stil-3",
      abbr: "PrSt 3",
      title: "Der preußische Stil — III. Brandenburg",
      english: "The Prussian Style — III. Brandenburg",
      summary: "How Prussianism grew out of Brandenburg: the Guelph ethos and the Hansa, Askanians and early " +
        "Hohenzollerns, Jerichow, Chorin, Lehnin, Neubrandenburg, Tangermünde, and the austere Brick Gothic of the " +
        "Mark.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: {
        de: `Arthur Moeller van den Bruck, Der preußische Stil (2nd ed., Munich: R. Piper, 1922), pp. 32–47. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "preussischer-stil-4",
      abbr: "PrSt 4",
      title: "Der preußische Stil — IV. Königsberg",
      english: "The Prussian Style — IV. Königsberg",
      summary: "From the Great Elector’s German baroque and Potsdam ruby glass to Frederick I’s 1701 coronation at " +
        "Königsberg: how Prussianism separated out as a distinct form within Germandom and culminated in Hamann, " +
        "Kant, and Schlüter’s statues.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: {
        de: `Arthur Moeller van den Bruck, Der preußische Stil (2nd ed., Munich: R. Piper, 1922), pp. 48–58. ${MORPH_NOTE}`,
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
      slug: "drittes-reich-1",
      abbr: "DR 1",
      title: "Das dritte Reich — I. Revolutionär",
      english: "The Third Reich — I. Revolutionary",
      summary: "“We want to win the revolution!” Across six sections Moeller contrasts Bismarck’s Reich with the " +
        "collapse of 1918, attacks the literary “intellectuals” and Versailles fulfillment policy, and calls for " +
        "turning revolution into national renewal.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Arthur Moeller van den Bruck, Das dritte Reich (3rd ed., Hamburg: Hanseatische Verlagsanstalt, 1931), pp. 1–28. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "drittes-reich-2",
      abbr: "DR 2",
      title: "Das dritte Reich — II. Sozialistisch",
      english: "The Third Reich — II. Socialist",
      summary: "“Every people has its own socialism.” Across seven sections Moeller dismantles Marx’s historical " +
        "materialism and Weimar Social Democracy, frames Germany’s post-Versailles crisis as a demographic question " +
        "between nations rather than classes, and calls for a German socialism.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Arthur Moeller van den Bruck, Das dritte Reich (3rd ed., Hamburg: Hanseatische Verlagsanstalt, 1931), pp. 29–78. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "drittes-reich-3",
      abbr: "DR 3",
      title: "Das dritte Reich — III. Liberal",
      english: "The Third Reich — III. Liberal",
      summary: "“Peoples perish of liberalism.” Across eleven sections Moeller indicts Wilsonian ideology, " +
        "Freemasonry, Sophist relativism, Enlightenment utilitarianism, and the Western liberalisms of England, " +
        "France, and Weimar Germany, concluding that German youth recognizes its enemy in the liberal man.",
      collection: "moeller",
      group: MOELLER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Arthur Moeller van den Bruck, Das dritte Reich (3rd ed., Hamburg: Hanseatische Verlagsanstalt, 1931), pp. 79–129. ${MORPH_NOTE}`,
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
      slug: "abenteuerliches-herz-1",
      abbr: "AbH 1",
      title: "Das abenteuerliche Herz (2. Fassung) — Figuren und Capriccios (I)",
      english: "The Adventurous Heart (2nd ed.) — Figures and Capriccios (I)",
      summary: "Opening eighteen pieces (1938): from the tiger lily, flying fish, gravel pit, and crystallography " +
        "through dreams of terror, Tristram Shandy, lonely watchmen, and the black knight to the manifesto piece on " +
        "stereoscopic pleasure.",
      collection: "juenger",
      group: JUENGER_GROUP,
      levels: [{ name: "Piece", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Ernst Jünger, Werke, Bd. 7: Essays III — Das abenteuerliche Herz, Zweite Fassung (Stuttgart: Ernst Klett, 1961), pp. 179–200 (first published 1938). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "abenteuerliches-herz-2",
      abbr: "AbH 2",
      title: "Das abenteuerliche Herz (2. Fassung) — Figuren und Capriccios (II)",
      english: "The Adventurous Heart (2nd ed.) — Figures and Capriccios (II)",
      summary: "Pieces 19–33 (1938): Nigromontanus and the Loop, shops and peep-shows, the sinister dream of the " +
        "Chief Ranger (seed of On the Marble Cliffs), blind children in the Dahlem greenhouses, marine zoology in " +
        "Naples, the song of the machines, cruel books, and Love and Return.",
      collection: "juenger",
      group: JUENGER_GROUP,
      levels: [{ name: "Piece", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Ernst Jünger, Werke, Bd. 7: Essays III — Das abenteuerliche Herz, Zweite Fassung (Stuttgart: Ernst Klett, 1961), pp. 200–235 (first published 1938). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "abenteuerliches-herz-3",
      abbr: "AbH 3",
      title: "Das abenteuerliche Herz (2. Fassung) — Figuren und Capriccios (III)",
      english: "The Adventurous Heart (2nd ed.) — Figures and Capriccios (III)",
      summary: "Pieces 34–47 (1938): the color red, Goslar’s Abzucht canal, Fortuna’s weed, Dostoevsky’s Raskolnikov, " +
        "nightmare utility rooms, the phosphor fly, the zinnia, intuitive skepticism, scrupulants and trumpeters, " +
        "Helgoland guillemots, Désinvolture (“the innocence of power”), and The Forlorn Hope.",
      collection: "juenger",
      group: JUENGER_GROUP,
      levels: [{ name: "Piece", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Ernst Jünger, Werke, Bd. 7: Essays III — Das abenteuerliche Herz, Zweite Fassung (Stuttgart: Ernst Klett, 1961), pp. 235–270 (first published 1938). ${MORPH_NOTE}`,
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
      slug: "wirklichkeitswissenschaft-1",
      abbr: "SaW 1",
      title: "Soziologie als Wirklichkeitswissenschaft — I. Kapitel (§§ 1–2)",
      english: "Sociology as a Science of Reality — Chapter I (§§ 1–2)",
      summary: "The phenomenological starting point (the two-sidedness of spiritual reality as objective meaning and " +
        "living process, engaging Simmel and Litt) and Logoswissenschaften (Dilthey’s human sciences and Hegel’s " +
        "historical world as a timeless realm of completed forms).",
      collection: "freyer",
      group: FREYER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Hans Freyer, Soziologie als Wirklichkeitswissenschaft. Logische Grundlegung des Systems der Soziologie (Leipzig/Berlin: B. G. Teubner, 1930), pp. 13–30. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "wirklichkeitswissenschaft-1b",
      abbr: "SaW 1b",
      title: "Soziologie als Wirklichkeitswissenschaft — I. Kapitel (§§ 3–5)",
      english: "Sociology as a Science of Reality — Chapter I (§§ 3–5)",
      summary: "Sociology as auxiliary method (§ 3, engaging Weber, Marx, and Spengler), Dilthey’s “sciences of the " +
        "external organization of humanity” (§ 4), and Georg Simmel’s formal sociology (§ 5)—showing how separating " +
        "timeless “forms” of sociation from historical content strips social reality of its temporal arrow.",
      collection: "freyer",
      group: FREYER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Hans Freyer, Soziologie als Wirklichkeitswissenschaft. Logische Grundlegung des Systems der Soziologie (Leipzig/Berlin: B. G. Teubner, 1930), pp. 30–57. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "wirklichkeitswissenschaft-1c",
      abbr: "SaW 1c",
      title: "Soziologie als Wirklichkeitswissenschaft — I. Kapitel (§§ 6–7)",
      english: "Sociology as a Science of Reality — Chapter I (§§ 6–7)",
      summary: "Leopold von Wiese’s formal sociology as a “science of relations” (§ 6) and Othmar Spann’s " +
        "universalism (§ 7)—completing Freyer’s critique of Logos-scientific sociology by exposing both " +
        "ahistorical formalism and static metaphysical emanationism.",
      collection: "freyer",
      group: FREYER_GROUP,
      levels: [{ name: "Section", list: true }, { name: "Paragraph" }],
      sources: {
        de: `Hans Freyer, Soziologie als Wirklichkeitswissenschaft. Logische Grundlegung des Systems der Soziologie (Leipzig/Berlin: B. G. Teubner, 1930), pp. 57–79. ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "urfragen-flamme",
      abbr: "Urf. 1",
      title: "Urfragen — I. Flamme",
      english: "Primordial Questions — I. Flame",
      summary: "Complete Chapter I (Fragments 1–111) across all ten thematic sequences: Life and Cosmos, Fire and " +
        "Ice, Flame and Life, Sun and World of Light, Eye and Sun, Movement and Tendency, Boundary and " +
        "Transformation, Form and Formation, Microcosm and Macrocosm, and Soul and Flame.",
      collection: "spengler",
      group: SPENGLER_GROUP,
      levels: [{ name: "Fragment", list: true, opening: true }],
      sources: {
        de: `Oswald Spengler, Urfragen. Fragmente aus dem Nachlaß, ed. Anton Mirko Koktanek (Munich: C. H. Beck, 1965), pp. 1–34 (Fragments 1–111; brackets […] denote editorial completions). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "urfragen-erwachen",
      abbr: "Urf. 2",
      title: "Urfragen — II. Erwachen — Wachsein / Ich und Welt",
      english: "Primordial Questions — II. Awakening — Waking-Being / I and World",
      summary: "Complete Chapter II (Fragments 1–68) across eleven thematic sequences: Awakening, Levels of " +
        "Waking-Being, Sense and World, Dream, Primordial Facts, Levels of Consciousness, Duality of the World, and " +
        "the World as Image, Identity, Reality, and Representation (with Koktanek’s six editorial notes).",
      collection: "spengler",
      group: SPENGLER_GROUP,
      levels: [{ name: "Fragment", list: true, opening: true }],
      sources: {
        de: `Oswald Spengler, Urfragen. Fragmente aus dem Nachlaß, ed. Anton Mirko Koktanek (Munich: C. H. Beck, 1965), pp. 35–60 (Fragments 1–68; brackets […] denote editorial completions). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
    {
      slug: "urfragen-wissen",
      abbr: "Urf. 3",
      title: "Urfragen — III. Wissen und Glauben / Sprechen und Denken",
      english: "Primordial Questions — III. Knowing and Believing / Speaking and Thinking",
      summary: "Complete Chapter III (Fragments 1–63) across fifteen thematic sequences: methods of thinking, " +
        "knowing vs. experiencing, physiognomics vs. systematics, questioning, faith and explaining, the dialogic " +
        "origin of language, vocabulary, naming, grammar as law, definition, and Umwelt vs. thought-world.",
      collection: "spengler",
      group: SPENGLER_GROUP,
      levels: [{ name: "Fragment", list: true, opening: true }],
      sources: {
        de: `Oswald Spengler, Urfragen. Fragmente aus dem Nachlaß, ed. Anton Mirko Koktanek (Munich: C. H. Beck, 1965), pp. 61–88 (Fragments 1–63; brackets […] denote editorial completions). ${MORPH_NOTE}`,
        en: ENGLISH_EDITION,
      },
    },
  ],
  sourceNotes: {},
  notes: {
    credit: "Original author’s or editor’s footnote (rendered in English for this reader’s translation).",
    introLabel: "About this text",
  },
};
