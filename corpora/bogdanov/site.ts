// Bogdanov: Alexander Bogdanov's philosophical and organizational works in Russian beside new parallel
// English translations: Empiriomonism (Books I–III, 1904–1906), beginning with Book I, Essay 1, and Tektology (the
// third edition, 1925–1929), complete: Bogdanov's prefaces, Chapters I–IX and the appendices of both books, with his
// 1918 essay on Marx, which the edition prints at the end of Book 2.
//
// Structure. One collection per major work. Each Empiriomonism essay is one work, cited Book.Essay.Paragraph
// ("Emp. 1.1.12" = Book I, Essay 1, Paragraph 12), with sections headed by their Roman numerals. Each Tektology chapter
// is one work, cited Chapter.Paragraph ("Tekt. 1.42"), with its § and subsection headings as heading rows.
import type { ReaderSite } from "../../src/sites/types";

const BY_SA = '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>';
const BY_NC_SA = '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';

const BOOK_ONE = "Book I (1904)";
const TEKT_BOOK_ONE = "Book 1";
const TEKT_BOOK_TWO = "Book 2";

const RUSSIAN_EDITION = "A. A. Bogdanov, Эмпириомонизм. Статьи по философии (1904–1906), text of V. N. Sadovsky’s " +
  "Respublika edition (Moscow, 2003). Morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125), machine-tagged.";
const ENGLISH_EDITION = "A new paragraph-aligned English translation drafted for this reader directly from the Russian " +
  "text, with Bogdanov’s original footnotes rendered in English. It is not a published translation.";
const TEKT_RUSSIAN = "A. A. Bogdanov, Тектология. Всеобщая организационная наука, the third edition as reprinted by " +
  "Ekonomika (Moscow, 1989), with a few transcription errors corrected. Morphology: UDPipe 2 " +
  "(russian-syntagrus-ud-2.17-251125), machine-tagged.";
const TEKT_ENGLISH = "A new paragraph-aligned English translation, AI-assisted and drafted for this reader directly from " +
  "the Russian, with Bogdanov’s own footnotes; Bogdanov’s terms follow the renderings of the Dudley and Gorelik " +
  "translations (see Sources). It is not a published translation.";

export const site: ReaderSite = {
  id: "bogdanov",
  name: "Bogdanov",
  shortName: "Bogdanov",
  eyebrow: "А. А. Богданов · Эмпириомонизм · Тектология",
  lede: "Alexander Bogdanov’s <i>Empiriomonism: Essays in Philosophy</i> (1904–1906), starting with the opening " +
    "sections of Book I, Essay 1 (<i>The Ideal of Cognition</i>), and his <i>Tektology: Universal Organizational " +
    "Science</i>, complete with Bogdanov’s prefaces and appendices, paragraph by paragraph beside new English " +
    "translations. " +
    "Click any Russian word for its stressed headword, lemma, grammar, Wiktionary entry, and Bogdanov’s terms.",
  credits: "Russian texts: A. A. Bogdanov, <i>Эмпириомонизм. Статьи по философии</i> (Books I–III, 1904–1906), " +
    "V. N. Sadovsky’s Respublika edition (Moscow, 2003), and <i>Тектология. Всеобщая организационная наука</i>, the " +
    "third edition as reprinted by Ekonomika (Moscow, 1989), both via RoyalLib FB2. Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>russian-syntagrus-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s Russian entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "supplemented by a glossary of Bogdanov’s philosophical and tektological terms. English: new translations drafted " +
    "for this reader from the Russian, Tektology’s AI-assisted; not published translations.",
  corpus: "Bogdanov’s works",
  searchHint: "Stress marks, capitals, and <i>ё</i>/<i>е</i> are optional, and Latin transliteration works too: " +
    "<i>poznanie</i> finds <i>познание</i>, <i>zhizn</i> finds <i>жизнь</i>, <i>tektologiya</i> finds <i>тектология</i>.",
  searchPlaceholder: "e.g. познание, опыт, тектология, organizational",
  countNote: "Counts use UDPipe 2’s Russian SynTagRus lemmas. Glosses come from Wiktionary’s Russian entries and the " +
    "glossary of Bogdanov’s terms.",
  sides: [
    { id: "ru", role: "source", label: "Russian" },
    { id: "en", role: "translation", label: "English", lang: "en" },
  ],
  collections: [
    {
      id: "empiriomonism",
      title: "Empiriomonism",
      subtitle: "Эмпириомонизм · Статьи по философии (1904–1906)",
      intro: "Bogdanov’s three-book philosophical synthesis attempting to unify Ernst Mach and Richard Avenarius’s " +
        "empiriocriticism with Marx’s historical materialism into a single monistic theory of socially organized " +
        "experience—the treatise that sparked Lenin’s <i>Materialism and Empirio-criticism</i> and laid the groundwork " +
        "for Bogdanov’s later <i>Tektology</i>.",
    },
    {
      id: "tektology",
      title: "Tektology",
      subtitle: "Тектология · Всеобщая организационная наука (1913–1922; 3rd ed. 1925–1929)",
      intro: "Bogdanov’s “universal organizational science”: the claim that the same few organizational forms and " +
        "methods—conjugation, ingression, disingression, selection, dynamic equilibrium—run through nature, labor, " +
        "and thought alike, worked out decades before general systems theory and cybernetics. The translation follows " +
        "the third edition, chapter by chapter, and keeps Bogdanov’s terms in the renderings of the English systems " +
        "literature.",
      notes: {
        credit: "Bogdanov’s footnote (rendered in English for this reader’s translation).",
        introLabel: "About this chapter",
      },
    },
  ],
  groups: [BOOK_ONE, TEKT_BOOK_ONE, TEKT_BOOK_TWO],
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
    {
      slug: "tektology-preface-1",
      abbr: "Tekt. Pref. 1",
      title: "От автора",
      english: "From the Author (1924)",
      summary: "Bogdanov’s note to the third edition: the preface he wrote for the German translation will serve " +
        "instead of a new one, and his remarks on the criticism of the work go to an appendix at the end of the book.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-preface-2",
      abbr: "Tekt. Pref. 2",
      title: "Предисловие к немецкому переводу",
      english: "Preface to the German Translation (1923)",
      summary: "Problems are solved more readily when posed in generalized form, and every problem, practical, " +
        "cognitive or aesthetic, is at bottom organizational. Since the heterogeneity of the problems a person or a " +
        "class faces is the chief difficulty of life, universal organizational methods are needed. Bogdanov finds " +
        "them taking shape in energetics, in selection and in the mechanism of equilibrium, and in the first Western " +
        "attempts at a general theory of organization.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-preface-3",
      abbr: "Tekt. Pref. 3",
      title: "Предисловие к 1-му изданию I части",
      english: "Preface to the First Edition of Part I (1912)",
      summary: "The first part studies the formative principle of ingression and the regulative principle of world " +
        "selection. Bogdanov stresses the new science’s practical use and presents it as the necessary continuation " +
        "of what people have done in practice and theory, not a leap, in the conviction that he will not remain alone.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-preface-4",
      abbr: "Tekt. Pref. 4",
      title: "Предисловие к 1-му изданию II части",
      english: "Preface to the First Edition of Part II (1916–1917)",
      summary: "Written during the world war, which Bogdanov reads as an organizational crisis on a world scale: war " +
        "poses the organizational task more acutely, in constantly new circumstances and integrally, treating men, " +
        "machines and terrain as mutually replaceable. He answers a reviewer who would call tektology a philosophy, " +
        "and adds a postscript on the revolution of 1917.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-preface-5",
      abbr: "Tekt. Pref. 5",
      title: "Предисловие ко 2-му изданию",
      english: "Preface to the Second Edition (1921)",
      summary: "The second edition places the formative mechanism before the regulative, replaces the “conjugational " +
        "sum” with the “analytical sum”, and adds a third part on crises and organizational dialectics. The years of " +
        "great disorganization have made the question of organization urgent, and Bogdanov greets the comrades who " +
        "have joined the work.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-preface-6",
      abbr: "Tekt. Pref. 6",
      title: "Предисловие к 3-му изданию II части",
      english: "Preface to the Third Edition of Part II",
      summary: "Specialists who have never read Bogdanov arrive at tektological ideas on their own: J. W. Classen on " +
        "the refraction of light, V. I. Tadiev on the unity of life, and T. Brailsford Robertson, whose account of " +
        "growth and senescence could pass for the chapter on the law of the minimum.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-1",
      abbr: "Tekt. 1",
      title: "Глава I. Введение",
      english: "Chapter I. Introduction: The Historical Necessity and Scientific Possibility of Tektology",
      summary: "All human activity is organizing or disorganizing, and nature too is a field of organizational " +
        "experience; the organizational methods of nature and of people are one, as imitation, independent invention " +
        "and parallel evolution show. Bogdanov traces the organizational point of view from the basic metaphor of " +
        "primitive speech, through religious tradition, the generalizing sciences and folk tektology, to the " +
        "divergence of methods under specialization and the class that can overcome it.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-2",
      abbr: "Tekt. 2",
      title: "Глава II. Основные понятия и методы",
      english: "Chapter II. Basic Concepts and Methods",
      summary: "An organized whole is practically greater than the sum of its parts, a disorganized one smaller, a " +
        "neutral one equal: not because anything is created from nothing, but because activities combine more or " +
        "less perfectly than the resistances they meet. Mathematics is the tektology of neutral complexes. Bogdanov " +
        "sets out the relativity of organizedness, tektology's symbolic and experimental methods, and its relation to " +
        "the special sciences, which it unifies and checks, and to philosophy, which it is to make superfluous.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-3",
      abbr: "Tekt. 3",
      title: "Глава III. Основные организационные механизмы",
      english: "Chapter III. The Basic Organizational Mechanisms",
      summary: "The formative mechanism joins and separates. Conjugation of complexes yields chain connections " +
        "through the linkages they share; ingression, joining through such a linkage, underlies cooperation, " +
        "association and generalization, and so all cognition and the social bond of a common language and ideology. " +
        "Disingression, the mutual paralysis of opposed activities, draws the boundaries that make complexes separate; " +
        "every difference felt in experience is an incomplete one. The regulative mechanism is selection: conservative, " +
        "which preserves or destroys forms as dynamic equilibria, and progressive, which increases or reduces a " +
        "complex’s sum of activities.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-4",
      abbr: "Tekt. 4",
      title: "Глава IV. Устойчивость и организованность форм",
      english: "Chapter IV. The Stability and Organizedness of Forms",
      summary: "A complex is stable quantitatively, by the sum of activities it opposes to its environment, or " +
        "structurally, by how its parts are combined. The whole holds only as well as its relatively weakest part: the " +
        "law of relative resistances, or law of the minimum, which Bogdanov follows through building, warfare, " +
        "upbringing and politics. A compact structure has few points of contact with its environment and a rosary " +
        "structure many, to its advantage under positive selection and its harm under negative. Systems of equilibrium " +
        "answer every disturbance with a counteraction, as Le Chatelier’s principle states.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-appendix-1",
      abbr: "Tekt. App. 1",
      title: "Приложение 1. Труд и потребности работника",
      english: "Appendix 1. Labor and the Worker’s Needs",
      summary: "A public lecture of 1921. Labor spends the worker’s energy and the satisfaction of needs restores it, " +
        "so work and needs are vitally correlative. Bogdanov follows the connection from physiology into society, " +
        "measuring needs against the energy and skill the work demands, and concludes that the two form the " +
        "organizational balance of the worker’s life, to be solved in theory and practice as a scientific task.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-appendix-2",
      abbr: "Tekt. App. 2",
      title: "Приложение 2. Организационные принципы единого хозяйственного плана",
      english: "Appendix 2. The Organizational Principles of a Unified Economic Plan",
      summary: "A report to the first congress on the scientific organization of labor, January 1921. The anarchy of " +
        "production that Marx exposed has ended in the greatest collapse in history. Bogdanov sets out the plan as a " +
        "chain of interdependent branches, calculated from the needs of the population and limited after a catastrophe " +
        "by its weakest links: a task soluble tektologically, and only tektologically.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-appendix-3",
      abbr: "Tekt. App. 3",
      title: "Приложение 3. Учение об аналогиях",
      english: "Appendix 3. The Doctrine of Analogies",
      summary: "A review of Mihailo Petrović’s <i>Mécanismes communs aux phénomènes disparates</i> (1921). Thinking " +
        "that treats organization as universal is the thinking of the class that organizes things, people and ideas. " +
        "Petrović’s analogies between disparate phenomena are first steps from particular analogies toward general " +
        "laws of the structure of the world, a line his bourgeois scientific training kept him from following through.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-appendix-4",
      abbr: "Tekt. App. 4",
      title: "Приложение 4. О критиках «Тектологии»",
      english: "Appendix 4. On the Critics of Tektology",
      summary: "Bogdanov answers the little polemic <i>Tektology</i> drew in its first eleven years, from V. I. Nevskii, " +
        "P. M. Kerzhentsev and others, quoting them at length: the charges of metaphysics and needless terminology, " +
        "and the reading of the law of the minimum as a call to level everything down. If the work is done poorly, " +
        "criticism must show how to do it better.",
      collection: "tektology",
      group: TEKT_BOOK_ONE,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-5",
      abbr: "Tekt. 5",
      title: "Глава V. Расхождение и схождение форм",
      english: "Chapter V. The Divergence and Convergence of Forms",
      summary: "Separated complexes diverge, and ever more, unless conjugation keeps evening out their differences; " +
        "within a system, diverging parts can become complementary, as in the division of labor. But systemic " +
        "divergence also breeds contradictions, which counter-differentiation resolves by joining the diverged parts " +
        "through a new linkage. Bogdanov follows the scheme through racial and linguistic mixing, the origin of " +
        "biological conjugation, generalization, the antifeudal revolutions and contemporary ideals, and into his own " +
        "exchange transfusions of blood against old age. The convergence of forms is counter-differentiation at one " +
        "remove.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-6",
      abbr: "Tekt. 6",
      title: "Глава VI. Формы централистические и скелетные («эгрессия» и «дегрессия»)",
      english: "Chapter VI. Centralist and Skeletal Forms (“Egression” and “Degression”)",
      summary: "Systemic divergence yields two forms found on a world scale. Egression concentrates activities in a " +
        "central complex, as the Sun among its planets, the brain in the organism or the organizer in an " +
        "authoritarian collective; its strength and its limits both lie in the center. Degression fixes activities " +
        "in a skeleton, from the shell and the bone to words, norms, dogmas and the world forms of space and time; " +
        "it protects the plastic part but lags behind its growth, and the ossified skeleton must be shed or broken " +
        "through. Seven diagrams illustrate the schemes. Ingression collects the content to be organized, egression " +
        "concentrates it, and degression fixes it.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-7",
      abbr: "Tekt. 7",
      title: "Глава VII. Пути и результаты подбора",
      english: "Chapter VII. The Paths and Results of Selection",
      summary: "In a complex system, selection acts first on the boundary elements that meet the environment and passes " +
        "inward as chain selection, from technique to economy to ideology. A conservative environment perfects forms " +
        "that a changing one destroys; man selects directly or through representative traits, and selection " +
        "generalizes. Cognition selects among concepts: the hedonic selection of pleasure and suffering in the psyche, " +
        "Darwin and Malthus, Crookes’s evolution of matter. Positive and negative selection are opposite in their " +
        "results but unequal: organization multiplies its own possibilities, disorganization exhausts its own. Hence " +
        "gravitation, the cell’s first reflexes, the laws of maximum and minimum and of entropy, and the irreversibility " +
        "of nature, which is the inexhaustibility of creativity.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-preface-7",
      abbr: "Tekt. Pref. 7",
      title: "От автора",
      english: "From the Author: Part III (1928)",
      summary: "Part III appeared first in Grzhebin’s Berlin edition of 1922, its first half in Samara in 1921; this " +
        "edition adds the articles on Petrović’s doctrine of analogies and on the critics of <i>Tektology</i>.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-8",
      abbr: "Tekt. 8",
      title: "Глава VIII. Кризисы форм",
      english: "Chapter VIII. The Crises of Forms",
      summary: "To ordinary thinking a crisis breaks the continuity of a form; tektology resolves it into two " +
        "continuities in a changing relation. Crises C begin when a boundary between complexes is broken and " +
        "conjugation follows; crises D when a new boundary arises and connections are ruptured; every crisis has both " +
        "phases. Each tends toward a limiting equilibrium, which makes its outcome foreseeable. Bogdanov follows " +
        "dying-away and avalanche-like crises through chemistry, explosions, production and thought, regeneration and " +
        "destruction, and offers a theory of ball lightning. What counts as a crisis depends on the limits of the " +
        "investigation.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-9",
      abbr: "Tekt. 9",
      title: "Глава IX. Организационная диалектика",
      english: "Chapter IX. Organizational Dialectics",
      summary: "Every organizational process runs through a tektological act of three phases: a conjugation (crisis " +
        "C), systemic differentiation with its contradictions (crisis D), and consolidation. Hegel’s and Marx’s triad " +
        "of thesis, antithesis and synthesis is a formal, philosophical expression of the same cycle. Organizedness " +
        "can grow in quantity while declining in structure, as Ringelmann’s experiments on joint effort show, and " +
        "what counts as progress depends on the environment. The newest layers of a form are the least durable, so " +
        "destruction retraces formation in reverse, and development repeats its history in abbreviated form.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-appendix-5",
      abbr: "Tekt. App. 5",
      title: "Приложение. Наука и рассуждательство",
      english: "Appendix. Science and Armchair Reasoning",
      summary: "Bogdanov’s reply to N. Karev’s three articles “Tektology or Dialectics?” (1926): criticism of a " +
        "science requires knowing the natural-scientific, mathematical and social-scientific cycles it rests on, and " +
        "without them objections become word-play. He takes Karev’s premises apart one field at a time and answers " +
        "the report of his own ideological death. Under “Clerical Critics” he turns on Johann Plenge’s German review " +
        "and on I. Vainshtein’s book, issued with A. M. Deborin’s preface.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
    {
      slug: "tektology-marx",
      abbr: "Marx",
      title: "Памяти великого учителя. Маркс и его дело",
      english: "In Memory of the Great Teacher: Marx and His Cause (1918)",
      summary: "Bogdanov’s essay for the centenary of Marx’s birth, which the 1989 edition prints at the end of Book 2. " +
        "As Copernicus made astronomy simple by ceasing to look from the Earth, Marx transformed " +
        "social science by looking at society from the standpoint of the working class. Bogdanov follows Marx the " +
        "organizer through the defeats of 1848 and of the First International to the hope of a Third, and presents " +
        "him as the model of a new type, uniting creative thought and creative practice.",
      collection: "tektology",
      group: TEKT_BOOK_TWO,
      levels: [{ name: "Paragraph", list: true, opening: true }],
      sources: { ru: TEKT_RUSSIAN, en: TEKT_ENGLISH },
    },
  ],
  sourceNotes: {},
  notes: {
    credit: "Bogdanov’s original footnote (rendered in English for this reader’s translation).",
    introLabel: "About this essay",
  },
};
