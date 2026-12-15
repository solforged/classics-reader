// Fustel de Coulanges in French beside new English translations, with his footnotes in French and English: La Cité
// antique (1864), complete—Introduction and Books I–V (Croyances antiques, La Famille, La Cité, Les Révolutions, and
// Le Régime municipal disparaît)—and the Histoire des institutions politiques de l'ancienne France (1888–1892), from
// tome I, La Gaule romaine (data/TEXT-institutions.md).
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
const BOOK_TWO_GROUP = "Livre II · La Famille";
const BOOK_THREE_GROUP = "Livre III · La Cité";
const BOOK_FOUR_GROUP = "Livre IV · Les Révolutions";
const BOOK_FIVE_GROUP = "Livre V · Le Régime municipal disparaît";

const GAULE_EDITION = "Numa Denis Fustel de Coulanges, Histoire des institutions politiques de l’ancienne France, [t. I:] " +
  "La Gaule romaine, revue et complétée sur le manuscrit et d’après les notes de l’auteur par Camille Jullian " +
  "(Paris: Hachette, 1891)";
const INSTITUTIONS_ENGLISH = "A new English translation drafted for this reader directly from the French, with the " +
  "footnotes of Fustel de Coulanges and Camille Jullian in French and English. It is not a published translation.";
const GAULE_FRONT = "La Gaule romaine · Préface et introduction";
const GAULE_ONE = "La Gaule romaine · Livre I · La conquête romaine";
const GAULE_TWO = "La Gaule romaine · Livre II · L’Empire romain";

const chapter = (
  work: Pick<WorkInfo, "slug" | "abbr" | "title" | "english" | "summary" | "group">,
  pages: string,
): WorkInfo => ({
  ...work,
  collection: "cite-antique",
  levels: [{ name: "Paragraph", list: true, opening: true }],
  sources: { fr: `${EDITION}, ${pages}. ${MORPH_NOTE}`, en: ENGLISH_EDITION },
});

/** A chapter of the Histoire des institutions: rows are cut at the printed page breaks and cited page.part (GR 9.2). */
const institutionsChapter = (
  work: Pick<WorkInfo, "slug" | "abbr" | "title" | "english" | "summary" | "group">,
  pages: string,
): WorkInfo => ({
  ...work,
  collection: "institutions",
  levels: [{ name: "Page" }, { name: "Part" }],
  paragraphMarks: true,
  sources: { fr: `${GAULE_EDITION}, ${pages}. ${MORPH_NOTE}`, en: INSTITUTIONS_ENGLISH },
});

export const site: ReaderSite = {
  id: "fustel",
  name: "Fustel de Coulanges",
  shortName: "Fustel de Coulanges",
  eyebrow: "Numa Denis Fustel de Coulanges · La Cité antique · Histoire des institutions politiques",
  lede: "Numa Denis Fustel de Coulanges’s <i>La Cité antique</i> (1864), the landmark French study tracing Greek and " +
    "Roman family, property, law, and civic life back to the earliest cult of the dead and the sacred hearth-fire, in " +
    "the 1864 first edition beside a new English translation with Fustel’s footnotes. Complete across the Introduction " +
    "and Books I–V (<i>Croyances antiques</i>, <i>La Famille</i>, <i>La Cité</i>, <i>Les Révolutions</i>, and " +
    "<i>Le Régime municipal disparaît</i>). Beside it, the sequel that carries the same inquiry from Roman Gaul to " +
    "the Franks, the <i>Histoire des institutions politiques de l’ancienne France</i>, beginning with " +
    "<i>La Gaule romaine</i>. Click any French word for its lemma, grammar, Wiktionary entry, and glossary notes.",
  credits: `French text: ${EDITION}, from the validated French Wikisource edition (` +
    `<a href="https://fr.wikisource.org/wiki/La_Cit%C3%A9_antique,_1864">La Cité antique, 1864</a>, proofread against ` +
    "the 1864 Durand page scans; public domain). Lemmas and morphology: " +
    `<a href="https://lindat.mff.cuni.cz/services/udpipe/">UDPipe 2</a> (<code>french-gsd-ud-2.17-251125</code>, ${BY_NC_SA}). ` +
    `Dictionary: Wiktionary’s French entries via <a href="https://kaikki.org/">kaikki.org</a> (${BY_SA} and GFDL), ` +
    "supplemented by a glossary of Fustel’s religious, legal, and institutional terms. English: a new translation " +
    "drafted for this reader directly from the French; not a published translation. " +
    `<i>La Gaule romaine</i>: ${GAULE_EDITION}, transcribed for this reader from the Internet Archive scans of the ` +
    `University of Toronto copy (<a href="https://archive.org/details/histoiredesinsti01fustuoft">` +
    "histoiredesinsti01fustuoft</a>) and checked against the New York Public Library copy (" +
    `<a href="https://archive.org/details/histoiredesinst13coulgoog">histoiredesinst13coulgoog</a>); public domain.`,
  corpus: "Fustel de Coulanges",
  searchHint: "Accents, capitals, and ligatures are optional: <i>cite</i> finds <i>cité</i>, <i>ame</i> finds " +
    "<i>âme</i>, <i>moeurs</i> finds <i>mœurs</i>. The text keeps 1864 spellings (<i>complétement</i>, <i>privilége</i>, " +
    "<i>poëte</i>).",
  searchPlaceholder: "e.g. foyer, mânes, propriété, cité, liberté",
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
      "and the revolutions that dissolved them. Presented complete here across the Introduction and all five books " +
      "(48 chapters, 1864 Durand first edition).",
  }, {
    id: "institutions",
    title: "Histoire des institutions politiques de l’ancienne France",
    subtitle: "Numa Denis Fustel de Coulanges · La Gaule romaine (1891)",
    intro: "Fustel’s life work, left unfinished at his death in 1889 and completed from his manuscript by Camille " +
      "Jullian: how the political institutions of France grew, without a break, out of Roman Gaul. The first " +
      "volume, <i>La Gaule romaine</i>, studies the Gauls before the conquest—no nation, weak States, powerful " +
      "clientage—and Gaul under the Early Empire: the monarchy, its administration, the provincial assemblies, " +
      "the cities, taxes, law and justice. Fustel’s and Jullian’s footnotes are given in French and English; " +
      "Jullian’s additions stand in square brackets.",
    notes: {
      credit: "Footnote of Fustel de Coulanges (Camille Jullian’s additions in square brackets), in the 1891 French " +
        "and in English.",
      introLabel: "About this chapter",
    },
  }],
  groups: [
    INTRO_GROUP, BOOK_ONE_GROUP, BOOK_TWO_GROUP, BOOK_THREE_GROUP, BOOK_FOUR_GROUP, BOOK_FIVE_GROUP,
    GAULE_FRONT, GAULE_ONE, GAULE_TWO,
  ],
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
    chapter({
      slug: "book2-ch1",
      abbr: "CA 2.1",
      title: "Livre II, Chapitre I — La religion a été le principe constitutif de la famille ancienne",
      english: "Book II, Chapter I — Religion as the Constituent Principle of the Ancient Family",
      group: BOOK_TWO_GROUP,
      summary: "Neither biological generation nor natural affection alone founded the ancient family: what bound its " +
        "members together was the shared cult of the hearth and the dead—a religious association even before it was " +
        "a natural one.",
    }, "pp. 41–44"),
    chapter({
      slug: "book2-ch2",
      abbr: "CA 2.2",
      title: "Livre II, Chapitre II — Le mariage",
      english: "Book II, Chapter II — Marriage",
      group: BOOK_TWO_GROUP,
      summary: "Ancient Greek, Roman, and Vedic marriage as a solemn initiation into a new domestic religion: the " +
        "bride’s release from her father’s hearth, the veiled procession, carrying her over the threshold, and the " +
        "shared sacred cake (confarreatio) that united husband and wife in one worship.",
    }, "pp. 44–52"),
    chapter({
      slug: "book2-ch3",
      abbr: "CA 2.3",
      title: "Livre II, Chapitre III — De la continuité de la famille",
      english: "Book II, Chapter III — Continuity of the Family",
      group: BOOK_TWO_GROUP,
      summary: "Because the dead depended on descendants for their cult, celibacy was penalized as impiety, sterility " +
        "required divorce or levirate substitution, and the son’s duty to perpetuate the hearth created the legal " +
        "inequality between son and daughter.",
    }, "pp. 52–59"),
    chapter({
      slug: "book2-ch4",
      abbr: "CA 2.4",
      title: "Livre II, Chapitre IV — De l’adoption et de l’émancipation",
      english: "Book II, Chapter IV — Adoption and Emancipation",
      group: BOOK_TWO_GROUP,
      summary: "Adoption as the religious remedy against a dying hearth—initiating a new son into the family’s gods " +
        "while severing him from his father’s cult—and emancipation as the symmetrical rite breaking a son’s bond to " +
        "his paternal worship.",
    }, "pp. 59–62"),
    chapter({
      slug: "book2-ch5",
      abbr: "CA 2.5",
      title: "Livre II, Chapitre V — De la parenté. De ce que les Romains appelaient agnation",
      english: "Book II, Chapter V — Kinship and Roman Agnation",
      group: BOOK_TWO_GROUP,
      summary: "Why ancient law recognized kinship only through males (agnation), illustrated by five generations of " +
        "the Scipios: two men were kin not merely by blood, but because they shared the same domestic cult, ancestors, " +
        "and hearth.",
    }, "pp. 62–67"),
    chapter({
      slug: "book2-ch6",
      abbr: "CA 2.6",
      title: "Livre II, Chapitre VI — Le droit de propriété",
      english: "Book II, Chapter VI — The Right of Property",
      group: BOOK_TWO_GROUP,
      summary: "Private landed property grew out of religion, not labor or civil legislation: the fixed hearth, the " +
        "family tomb in the field, and the sacred boundary-stones (Termini) bound a plot of earth permanently and " +
        "inalienably to one family.",
    }, "pp. 67–84"),
    chapter({
      slug: "book2-ch7",
      abbr: "CA 2.7",
      title: "Livre II, Chapitre VII — Le droit de succession",
      english: "Book II, Chapter VII — The Right of Succession",
      group: BOOK_TWO_GROUP,
      summary: "Inheritance followed worship: the son inherited the estate along with the hearth and tombs, daughters " +
        "were excluded or married to agnates (epikleroi), wills were originally unknown, and primogeniture preserved " +
        "the undivided patrimony.",
    }, "pp. 83–101"),
    chapter({
      slug: "book2-ch8",
      abbr: "CA 2.8",
      title: "Livre II, Chapitre VIII — L’autorité dans la famille",
      english: "Book II, Chapter VIII — Authority in the Family",
      group: BOOK_TWO_GROUP,
      summary: "The paterfamilias as priest, judge, and sole proprietor of the household: why Roman patria potestas " +
        "and Greek household rule rested on religious headship rather than brute force, and what rights over wife, " +
        "children, and property flowed from it.",
    }, "pp. 101–113"),
    chapter({
      slug: "book2-ch9",
      abbr: "CA 2.9",
      title: "Livre II, Chapitre IX — La morale de la famille",
      english: "Book II, Chapter IX — Family Morality",
      group: BOOK_TWO_GROUP,
      summary: "The austere ethics bred by domestic religion: intense devotion to hearth, marriage, chastity, and " +
        "filial piety within the household, paired with narrow indifference toward outsiders until wider associations " +
        "and hospitality enlarged human duty.",
    }, "pp. 113–121"),
    chapter({
      slug: "book2-ch10",
      abbr: "CA 2.10",
      title: "Livre II, Chapitre X — La gens à Rome et en Grèce",
      english: "Book II, Chapter X — The Gens at Rome and in Greece",
      group: BOOK_TWO_GROUP,
      summary: "Evaluating rival theories of the Roman gens and Greek genos, Fustel argues that the gens was the " +
        "primitive extended family holding its common name, ancestor, cult, clients, and judicial unity—the original " +
        "self-governing society before the city existed.",
    }, "pp. 121–142"),
    chapter({
      slug: "book3-ch1",
      abbr: "CA 3.1",
      title: "Livre III, Chapitre I — La phratrie et la curie ; la tribu",
      english: "Book III, Chapter I — The Phratry and the Curia; the Tribe",
      group: BOOK_THREE_GROUP,
      summary: "How independent families first united into phratries (curiae at Rome) and tribes: each wider group " +
        "mirrored the family, adopting a higher shared god, a common altar, sacred banquets, and its own priest-chief " +
        "while leaving every domestic cult intact.",
    }, "pp. 143–148"),
    chapter({
      slug: "book3-ch2",
      abbr: "CA 3.2",
      title: "Livre III, Chapitre II — Nouvelles croyances religieuses",
      english: "Book III, Chapter II — New Religious Beliefs",
      group: BOOK_THREE_GROUP,
      summary: "Alongside the domestic gods, men deified the great forces of physical nature—sky, sun, earth, sea—" +
        "and because these wider gods could be worshiped by many families together, they made larger human societies " +
        "possible.",
    }, "pp. 147–156"),
    chapter({
      slug: "book3-ch3",
      abbr: "CA 3.3",
      title: "Livre III, Chapitre III — La cité se forme",
      english: "Book III, Chapter III — The City Is Formed",
      group: BOOK_THREE_GROUP,
      summary: "How tribes confederated into the city (polis / civitas): a compact of autonomous religious groups " +
        "around a new common hearth—the Greek prytaneum and Roman public Vesta—leaving the cults of tribe, phratry, " +
        "and family nested inside it.",
    }, "pp. 156–166"),
    chapter({
      slug: "book3-ch4",
      abbr: "CA 3.4",
      title: "Livre III, Chapitre IV — La ville",
      english: "Book III, Chapter IV — The Town",
      group: BOOK_THREE_GROUP,
      summary: "Distinguishing the city (the religious-political association) from the town (its physical sanctuary): " +
        "the sacred founding ritual of Rome—auspices, mundus, bronze plowshare, sacred furrow, and inviolable " +
        "pomerium—marking the town as a temple.",
    }, "pp. 166–177"),
    chapter({
      slug: "book3-ch5",
      abbr: "CA 3.5",
      title: "Livre III, Chapitre V — Le culte du fondateur ; la légende d’Énée",
      english: "Book III, Chapter V — Worship of the Founder; the Legend of Aeneas",
      group: BOOK_THREE_GROUP,
      summary: "Every city revered its founder as a hero and tutelary god beneath its hearth, and Vergil’s Aeneid " +
        "is read as the supreme sacred poem of city-founding—not a romance of passion, but the priestly transport of " +
        "Troy’s Penates to Italy.",
    }, "pp. 177–182"),
    chapter({
      slug: "book3-ch6",
      abbr: "CA 3.6",
      title: "Livre III, Chapitre VI — Les dieux de la cité",
      english: "Book III, Chapter VI — The Gods of the City",
      group: BOOK_THREE_GROUP,
      summary: "Even Olympic gods became fiercely local, jealously protecting one city alone: Athena of Athens, Juno " +
        "of Veii, the secret tutelary name of Rome, the fear of evocatio, and the exclusion of strangers from civic " +
        "temples.",
    }, "pp. 182–193"),
    chapter({
      slug: "book3-ch7",
      abbr: "CA 3.7",
      title: "Livre III, Chapitre VII — La religion de la cité",
      english: "Book III, Chapter VII — The Religion of the City",
      group: BOOK_THREE_GROUP,
      summary: "Every act of civic life was a religious rite: the public meals in the prytaneum, the sacred calendar " +
        "of festivals, the purificatory census and lustrum, and the auspices governing assembly, Senate, law-court, " +
        "army, and triumph.",
    }, "pp. 194–210"),
    chapter({
      slug: "book3-ch8",
      abbr: "CA 3.8",
      title: "Livre III, Chapitre VIII — Les rituels et les annales",
      english: "Book III, Chapter VIII — The Rituals and the Annals",
      group: BOOK_THREE_GROUP,
      summary: "Why ancient religion was a religion of exact formulas rather than creeds: the priestly ritual books, " +
        "the fear of a single slip in prayer, and how the pontiffs’ liturgical records grew into the earliest annals " +
        "of Rome and Greece.",
    }, "pp. 210–219"),
    chapter({
      slug: "book3-ch9",
      abbr: "CA 3.9",
      title: "Livre III, Chapitre IX — Gouvernement de la cité. Le roi",
      english: "Book III, Chapter IX — Government of the City: The King",
      group: BOOK_THREE_GROUP,
      summary: "The earliest king was first and foremost the high priest of the public hearth—inheriting the sacral " +
        "character of the paterfamilias—and drew his military command and judicial power from his priesthood.",
    }, "pp. 219–227"),
    chapter({
      slug: "book3-ch10",
      abbr: "CA 3.10",
      title: "Livre III, Chapitre X — Le magistrat",
      english: "Book III, Chapter X — The Magistrate",
      group: BOOK_THREE_GROUP,
      summary: "When republics replaced kings, the magistrate remained half-priest: chosen under auspices or by sacred " +
        "lot, invested with imperium by religious ceremony, and crowned with wreaths as the custodian of the city’s " +
        "worship.",
    }, "pp. 228–236"),
    chapter({
      slug: "book3-ch11",
      abbr: "CA 3.11",
      title: "Livre III, Chapitre XI — La loi",
      english: "Book III, Chapter XI — The Law",
      group: BOOK_THREE_GROUP,
      summary: "Ancient law was not voted by human majorities but revealed as part of religion: chanted in sacred " +
        "verse, carved in immutable formulas, binding only on fellow worshipers, and guarded by priests and the " +
        "early patriciate.",
    }, "pp. 236–246"),
    chapter({
      slug: "book3-ch12",
      abbr: "CA 3.12",
      title: "Livre III, Chapitre XII — Le citoyen et l’étranger",
      english: "Book III, Chapter XII — The Citizen and the Stranger",
      group: BOOK_THREE_GROUP,
      summary: "Citizenship was defined by participation in the city’s sacrifices: the outsider (hostis / xenos), " +
        "barred from the civic gods, had no legal marriage, no right to own land, no standing in court, and no " +
        "protection unless represented by a patron.",
    }, "pp. 246–251"),
    chapter({
      slug: "book3-ch13",
      abbr: "CA 3.13",
      title: "Livre III, Chapitre XIII — Le patriotisme. L’exil",
      english: "Book III, Chapter XIII — Patriotism and Exile",
      group: BOOK_THREE_GROUP,
      summary: "Why ancient patriotism was a burning religious devotion to the sacred soil of hearths and tombs, and " +
        "why exile—interdiction of fire and water—was equivalent to excommunication and civic death.",
    }, "pp. 251–255"),
    chapter({
      slug: "book3-ch14",
      abbr: "CA 3.14",
      title: "Livre III, Chapitre XIV — De l’esprit municipal",
      english: "Book III, Chapter XIV — The Municipal Spirit",
      group: BOOK_THREE_GROUP,
      summary: "Because every city had its own exclusive gods, calendar, weights, and laws, two cities could never " +
        "merge into a single state, and Greek and Italian antiquity remained fiercely splintered into independent " +
        "municipalities.",
    }, "pp. 255–261"),
    chapter({
      slug: "book3-ch15",
      abbr: "CA 3.15",
      title: "Livre III, Chapitre XV — Le droit des gens ; la guerre ; le traité de paix ; l’alliance des dieux",
      english: "Book III, Chapter XV — Relations Between Cities; War; Peace; Alliance of the Gods",
      group: BOOK_THREE_GROUP,
      summary: "Why ancient warfare was a pitiless war of rival gods conducted under fetial rites, how treaties " +
        "required religious libations and shared sacrifices, and how amphictyonies and leagues were built as sacred " +
        "associations.",
    }, "pp. 261–268"),
    chapter({
      slug: "book3-ch16",
      abbr: "CA 3.16",
      title: "Livre III, Chapitre XVI — Le Romain ; l’Athénien",
      english: "Book III, Chapter XVI — The Roman and the Athenian",
      group: BOOK_THREE_GROUP,
      summary: "Portraits of Roman gravitas and Athenian religiosity: how ritual scruple permeated Roman politics, " +
        "war, and law, and how even the lively, skeptical Athens of Pericles remained saturated with ancestral rites " +
        "and impiety trials.",
    }, "pp. 269–281"),
    chapter({
      slug: "book3-ch17",
      abbr: "CA 3.17",
      title: "Livre III, Chapitre XVII — Les anciens ignoraient la liberté",
      english: "Book III, Chapter XVII — The Ancients Knew Nothing of Individual Liberty",
      group: BOOK_THREE_GROUP,
      summary: "Fustel’s celebrated climax of Book III: in the ancient city, the State was absolute master of body, " +
        "property, education, dress, and conscience—having political rights in the assembly was never individual " +
        "liberty as moderns understand it.",
    }, "pp. 281–287"),
    chapter({
      slug: "book4-ch1",
      abbr: "CA 4.1",
      title: "Livre IV, Chapitre I — Patriciens et clients",
      english: "Book IV, Chapter I — Patricians and Clients",
      group: BOOK_FOUR_GROUP,
      summary: "How the earliest city was a confederation of patrician gentes, with hereditary clients attached to " +
        "each noble house in a bond of religious dependence, protection, and servitude.",
    }, "pp. 291–297"),
    chapter({
      slug: "book4-ch2",
      abbr: "CA 4.2",
      title: "Livre IV, Chapitre II — Les plébéiens",
      english: "Book IV, Chapter II — The Plebeians",
      group: BOOK_FOUR_GROUP,
      summary: "Distinguishing the plebs from the clients: the growing urban mass of newcomers, refugees, and " +
        "conquered neighbors living outside the sacred walls with neither hearth, gens, marriage rites, nor civic law.",
    }, "pp. 297–304"),
    chapter({
      slug: "book4-ch3",
      abbr: "CA 4.3",
      title: "Livre IV, Chapitre III — Première révolution",
      english: "Book IV, Chapter III — First Revolution",
      group: BOOK_FOUR_GROUP,
      summary: "The first political revolution across Greece and Italy: how the patrician aristocracy stripped kings " +
        "of political power while leaving them their priestly title—traced in turn at Sparta, Athens, and Rome.",
    }, "pp. 304–320"),
    chapter({
      slug: "book4-ch4",
      abbr: "CA 4.4",
      title: "Livre IV, Chapitre IV — L’aristocratie gouverne les cités",
      english: "Book IV, Chapter IV — The Aristocracy Governs the Cities",
      group: BOOK_FOUR_GROUP,
      summary: "With royalty reduced to a priesthood, the hereditary eupatrids and patricians ruled unchallenged, " +
        "resting their monopoly of magistracy, law, and citizenship on birth and custody of the sacred rites.",
    }, "pp. 320–325"),
    chapter({
      slug: "book4-ch5",
      abbr: "CA 4.5",
      title: "Livre IV, Chapitre V — Changements dans la constitution de la famille",
      english: "Book IV, Chapter V — Changes in the Constitution of the Family",
      group: BOOK_FOUR_GROUP,
      summary: "The second revolution begins inside the household: primogeniture fades, younger branches claim " +
        "equal inheritance and their own hearths, and the ancient indivisible gens breaks apart.",
    }, "pp. 325–331"),
    chapter({
      slug: "book4-ch6",
      abbr: "CA 4.6",
      title: "Livre IV, Chapitre VI — Les clients s’affranchissent",
      english: "Book IV, Chapter VI — The Clients Free Themselves",
      group: BOOK_FOUR_GROUP,
      summary: "How hereditary clients broke free from patrician tutelage and won ownership of the soil they " +
        "tilled—abruptly at Athens through Solon’s seisachtheia, and gradually at Rome as clients merged into the plebs.",
    }, "pp. 331–349"),
    chapter({
      slug: "book4-ch7",
      abbr: "CA 4.7",
      title: "Livre IV, Chapitre VII — La plèbe entre dans la cité",
      english: "Book IV, Chapter VII — The Plebs Enters the City",
      group: BOOK_FOUR_GROUP,
      summary: "The third great revolution: how the excluded plebs won admission to civic worship, tribes, " +
        "magistracies, and marriage—through the tyrants and Cleisthenes at Athens, and from Servius Tullius and the " +
        "tribunes of the plebs to full equality at Rome.",
    }, "pp. 349–399"),
    chapter({
      slug: "book4-ch8",
      abbr: "CA 4.8",
      title: "Livre IV, Chapitre VIII — Changements dans le droit privé",
      english: "Book IV, Chapter VIII — Changes in Private Law: Twelve Tables and Solon",
      group: BOOK_FOUR_GROUP,
      summary: "As the plebs entered the city, secret religious custom gave way to published codes: the Twelve " +
        "Tables at Rome and the laws of Solon at Athens softened patria potestas, opened wills and sale of land, and " +
        "grounded law in equity.",
    }, "pp. 399–413"),
    chapter({
      slug: "book4-ch9",
      abbr: "CA 4.9",
      title: "Livre IV, Chapitre IX — Nouveau principe de gouvernement",
      english: "Book IV, Chapter IX — A New Principle of Government: Public Interest and Suffrage",
      group: BOOK_FOUR_GROUP,
      summary: "Once hereditary religion ceased to rule the city, public interest and the vote of the majority " +
        "replaced sacred tradition—turning law from an immutable revelation into a human creation open to debate.",
    }, "pp. 413–420"),
    chapter({
      slug: "book4-ch10",
      abbr: "CA 4.10",
      title: "Livre IV, Chapitre X — Une aristocratie de richesse ; établissement de la démocratie",
      english: "Book IV, Chapter X — Aristocracy of Wealth and Rise of Democracy",
      group: BOOK_FOUR_GROUP,
      summary: "How an oligarchy of wealth briefly replaced the old aristocracy of birth, and how commerce, " +
        "movable property, and the poor’s claim to equal political rights pushed the cities toward democracy.",
    }, "pp. 420–429"),
    chapter({
      slug: "book4-ch11",
      abbr: "CA 4.11",
      title: "Livre IV, Chapitre XI — Règles du gouvernement démocratique",
      english: "Book IV, Chapter XI — Rules of Democratic Government: Athens",
      group: BOOK_FOUR_GROUP,
      summary: "The demanding machinery of Athenian democracy—magistrates audited daily, assembly, council, courts, " +
        "and pay for civic attendance—requiring citizens to devote their whole lives to public affairs.",
    }, "pp. 429–439"),
    chapter({
      slug: "book4-ch12",
      abbr: "CA 4.12",
      title: "Livre IV, Chapitre XII — Riches et pauvres ; la démocratie périt",
      english: "Book IV, Chapter XII — Rich and Poor; Democracy Perishes; Popular Tyrants",
      group: BOOK_FOUR_GROUP,
      summary: "With the old religious restraint gone, Greek cities tore themselves apart in class war between rich " +
        "and poor—debt cancellations, confiscations, proscriptions, and the rise of demagogic tyrants.",
    }, "pp. 439–449"),
    chapter({
      slug: "book4-ch13",
      abbr: "CA 4.13",
      title: "Livre IV, Chapitre XIII — Révolutions de Sparte",
      english: "Book IV, Chapter XIII — Revolutions of Sparta",
      group: BOOK_FOUR_GROUP,
      summary: "How even conservative Sparta passed through the same social breakdown—shrinking to a tiny oligarchy " +
        "of rich citizens amid disfranchised equals and helots, culminating in the desperate revolutions of Agis, " +
        "Cleomenes, and Nabis.",
    }, "pp. 449–460"),
    chapter({
      slug: "book5-ch1",
      abbr: "CA 5.1",
      title: "Livre V, Chapitre I — Nouvelles croyances ; la philosophie change les règles de la politique",
      english: "Book V, Chapter I — New Beliefs: Philosophy Changes the Rules of Politics",
      group: BOOK_FIVE_GROUP,
      summary: "How Greek philosophy—from Anaxagoras and the Sophists through Socrates, Plato, Aristotle, and the " +
        "Stoics—undermined local civic religion, replacing the narrow city-gods with universal reason, human " +
        "fellowship, and a duty above the city.",
    }, "pp. 461–473"),
    chapter({
      slug: "book5-ch2",
      abbr: "CA 5.2",
      title: "Livre V, Chapitre II — La conquête romaine",
      english: "Book V, Chapter II — The Roman Conquest",
      group: BOOK_FIVE_GROUP,
      summary: "How Rome—itself born from a fusion of peoples and skilled at absorbing aristocracies across Italy " +
        "and Greece—built a Mediterranean empire, extinguished the old municipal sovereignty everywhere, and " +
        "gradually extended Roman citizenship to the whole world.",
    }, "pp. 473–511"),
    chapter({
      slug: "book5-ch3",
      abbr: "CA 5.3",
      title: "Livre V, Chapitre III — Le christianisme change les conditions du gouvernement",
      english: "Book V, Chapter III — Christianity Changes the Conditions of Government",
      group: BOOK_FIVE_GROUP,
      summary: "Fustel’s closing synthesis: by preaching one universal God and rendering unto Caesar only what is " +
        "Caesar’s, Christianity severed religion from the State, ended the ancient omnipotence of the city, and " +
        "opened the era of individual conscience and modern liberty.",
    }, "pp. 512–522"),
    institutionsChapter({
      slug: "gaule-romaine-preface",
      abbr: "GR Préf.",
      title: "Préface",
      english: "Preface",
      group: GAULE_FRONT,
      summary: "Jullian’s preface to the posthumous first volume explains that the chapters are Fustel’s own, " +
        "unaltered, and that only the conclusion and some bracketed notes are added. The chapters on " +
        "property, persons, and social condition are held over for the next volume, and Jullian declines to " +
        "voice his disagreements.",
    }, "pp. V–IX"),
    institutionsChapter({
      slug: "gaule-romaine-introduction",
      abbr: "GR Intr.",
      title: "Introduction",
      english: "Introduction",
      group: GAULE_FRONT,
      summary: "Fustel states his method: he neither praises nor condemns the old institutions but describes them. " +
        "They seem violent and lawless only because they are foreign to us; in fact they grew slowly out of " +
        "customs and interests, so one must study long periods, beginning with the Roman conquest of Gaul.",
    }, "pp. XI–XIV"),
    institutionsChapter({
      slug: "gaule-romaine-1-1",
      abbr: "GR 1.1",
      title: "Livre I, Chapitre I — Qu’il n’existait pas d’unité nationale chez les Gaulois",
      english: "Book One, Chapter I — That There Was No National Unity among the Gauls",
      group: GAULE_ONE,
      summary: "The sources for Gallic institutions are almost wholly Caesar’s book, so our knowledge is incomplete. " +
        "Before the conquest Gaul formed no nation: no unity of race, religion, or politics. Gatherings of " +
        "chiefs were congresses or Roman-style assemblies convened by Caesar, never a regular federal " +
        "council; the peoples acted as sovereign States.",
    }, "pp. 1–8"),
    institutionsChapter({
      slug: "gaule-romaine-1-2",
      abbr: "GR 1.2",
      title: "Livre I, Chapitre II — Du régime politique des Gaulois",
      english: "Book One, Chapter II — The Political Regime of the Gauls",
      group: GAULE_ONE,
      summary: "Before the conquest Gaul consisted of about ninety sovereign States, each a large, organized people " +
        "with pagi, towns, and villages, governed by elective kings or aristocratic senates and annual " +
        "magistrates, with written laws, taxes, and military service. Druid jurisdiction was voluntary, not " +
        "exclusive; public justice existed but inspired little confidence.",
    }, "pp. 8–21"),
    institutionsChapter({
      slug: "gaule-romaine-1-3",
      abbr: "GR 1.3",
      title: "Livre I, Chapitre III — Des diverses classes de personnes chez les Gaulois",
      english: "Book One, Chapter III — The Various Classes of Persons among the Gauls",
      group: GAULE_ONE,
      summary: "Gallic society was strongly aristocratic: slaves and debtors at the bottom, a hereditary warrior " +
        "nobility holding power, and a closely organized druidic clergy of great prestige. Fustel argues that " +
        "Caesar’s two chapters on the druids overstate their political role, and that the despised common " +
        "people and the scanty urban class counted for little.",
    }, "pp. 22–34"),
    institutionsChapter({
      slug: "gaule-romaine-1-4",
      abbr: "GR 1.4",
      title: "Livre I, Chapitre IV — De la clientèle chez les Gaulois",
      english: "Book One, Chapter IV — On Clientage among the Gauls",
      group: GAULE_ONE,
      summary: "Beside its regular institutions Gallic society had a hostile order of personal ties: the weak gave " +
        "themselves to powerful men as clients, and warriors bound themselves to a chief by a sacred oath to " +
        "live and die with him. Such followings made great men stronger than laws, magistrates, and senates, " +
        "and led to civil war or monarchy.",
    }, "pp. 35–40"),
    institutionsChapter({
      slug: "gaule-romaine-1-5",
      abbr: "GR 1.5",
      title: "Livre I, Chapitre V — D’un parti démocratique chez les Gaulois",
      english: "Book One, Chapter V — On a Democratic Party among the Gauls",
      group: GAULE_ONE,
      summary: "Caesar’s narrative shows that the Gallic common people, though excluded by his general theory, " +
        "mattered politically: they were courted by ambitious men, backed chiefs, and carried them to " +
        "kingship or popular dictatorship. Beneath the aristocratic republic, clientage and a democratic " +
        "party kept Gaul in turmoil, and democracy was the question that most divided it.",
    }, "pp. 40–44"),
    institutionsChapter({
      slug: "gaule-romaine-1-6",
      abbr: "GR 1.6",
      title: "Livre I, Chapitre VI — Comment la Gaule fut conquise par César",
      english: "Book One, Chapter VI — How Gaul Was Conquered by Caesar",
      group: GAULE_ONE,
      summary: "Caesar’s conquest of Gaul took only five real campaigns and few Roman resources, because Gaul was " +
        "divided. Its sixty peoples had no national unity; upper-class republicans sided with Rome, popular " +
        "and monarchical parties with the Germans. Vercingetorix’s monarchy could not heal these divisions, " +
        "and after his fall Gaul submitted and even served Caesar.",
    }, "pp. 44–64"),
    institutionsChapter({
      slug: "gaule-romaine-1-7",
      abbr: "GR 1.7",
      title: "Livre I, Chapitre VII — Des premiers effets de la domination romaine",
      english: "Book One, Chapter VII — The First Effects of Roman Domination",
      group: GAULE_ONE,
      summary: "Rome neither enslaved nor dispossessed the Gauls and left their cities their institutions. Having " +
        "never been a nation, they felt little loss of nationality, and welcomed a peace that ended local " +
        "rivalries and, above all, abolished clientage and the druids’ judicial power that had weighed on " +
        "daily life.",
    }, "pp. 65–71"),
    institutionsChapter({
      slug: "gaule-romaine-1-8",
      abbr: "GR 1.8",
      title: "Livre I, Chapitre VIII — Si la Gaule a cherché à s’affranchir",
      english: "Book One, Chapter VIII — Whether Gaul Sought to Free Itself",
      group: GAULE_ONE,
      summary: "Gaul did not seek to free itself from Rome. The revolts of Florus and Sacrovir, Vindex, Maric and " +
        "Civilis were military, personal or Germanic affairs, not national risings; and when the Gauls met at " +
        "Reims to choose between independence and Roman rule, they chose Rome, fearing disunion and the " +
        "Germans.",
    }, "pp. 71–84"),
    institutionsChapter({
      slug: "gaule-romaine-1-9",
      abbr: "GR 1.9",
      title: "Livre I, Chapitre IX — Que les Gaulois devinrent citoyens romains",
      english: "Book One, Chapter IX — That the Gauls Became Roman Citizens",
      group: GAULE_ONE,
      summary: "Conquest left the Gauls foreigners (peregrini) without Roman rights, yet Rome did not pursue " +
        "assimilation; the Gauls themselves sought citizenship, and obtained it by service, wealth, office, " +
        "and imperial favor. By Caracalla’s decree all were Romans, and for five centuries Gallic patriotism " +
        "was love of Rome.",
    }, "pp. 85–96"),
    institutionsChapter({
      slug: "gaule-romaine-1-10",
      abbr: "GR 1.10",
      title: "Livre I, Chapitre X — De la transformation de la Gaule sous les Romains",
      english: "Book One, Chapter X — The Transformation of Gaul under the Romans",
      group: GAULE_ONE,
      summary: "Under Roman rule the Gauls gave up their names, druidism, law, language, and habits, though Gaul " +
        "received little Latin blood and Rome never planned the change. Becoming Roman citizens, they took " +
        "Roman names and law; they freely adopted Latin, schools, and the arts, because civilization suited " +
        "their own race.",
    }, "pp. 96–139"),
    institutionsChapter({
      slug: "gaule-romaine-2-intro",
      abbr: "GR 2 Intr.",
      title: "Livre II, Introduction — Les documents",
      english: "Book Two, Introduction — The Documents",
      group: GAULE_TWO,
      summary: "The sources for Gaul under the Empire are of three kinds: literary works, juridical and legislative " +
        "texts, and inscriptions. Together they permit close study of five centuries, yet great gaps remain: " +
        "the imperial archives, land surveys, tax registers, private charters and court records have all " +
        "perished, so on many essential points we know almost nothing.",
    }, "pp. 141–146"),
    institutionsChapter({
      slug: "gaule-romaine-2-1",
      abbr: "GR 2.1",
      title: "Livre II, Chapitre I — La monarchie romaine",
      english: "Book Two, Chapter I — The Roman Monarchy",
      group: GAULE_TWO,
      summary: "Rome’s political education of Gaul rested on the absolute sovereignty of the State, which delegated " +
        "its power, by renewed law, first to kings, then to consuls, then to emperors. The emperor held every " +
        "power, made sacred as Augustus, yet remained the State’s delegate; despotism was lawful and regular.",
    }, "pp. 147–168"),
    institutionsChapter({
      slug: "gaule-romaine-2-2",
      abbr: "GR 2.2",
      title: "Livre II, Chapitre II — Comment le régime impérial fut envisagé par les populations",
      english: "Book Two, Chapter II — How the Imperial Regime Was Regarded by the Populations",
      group: GAULE_TWO,
      summary: "Fustel argues that the Roman Empire was not imposed on hostile populations but willingly accepted: " +
        "writers, inscriptions and the absence of revolt show real attachment, born of weariness with " +
        "republican strife. This devotion took the form of a spontaneous worship of the emperors, with " +
        "temples, elected priests and Gallic priesthoods, which he explains as a religious conception of the " +
        "State.",
    }, "pp. 168–192"),
    institutionsChapter({
      slug: "gaule-romaine-2-3",
      abbr: "GR 2.3",
      title: "Livre II, Chapitre III — De l’administration romaine et de la centralisation administrative",
      english: "Book Two, Chapter III — On Roman Administration and Administrative Centralization",
      group: GAULE_TWO,
      summary: "Roman rule made Gaul a subject province under governors holding absolute power, but the Empire " +
        "turned those governors into agents of the prince. Through the palace bureaus, fixed salaries, short " +
        "terms, and a ban on venal office, this centralization restrained abuses, and the peoples welcomed it " +
        "and later regretted its loss.",
    }, "pp. 193–209"),
    institutionsChapter({
      slug: "gaule-romaine-2-4",
      abbr: "GR 2.4",
      title: "Livre II, Chapitre IV — De quelques libertés provinciales sous l’Empire romain ; les assemblées et les députations",
      english: "Book Two, Chapter IV — Some Provincial Liberties under the Roman Empire; Assemblies and Deputations",
      group: GAULE_TWO,
      summary: "Under the Empire the provinces were not defenseless. At each province’s temple of Augustus, elected " +
        "delegates of its cities met every year, chose a high priest, sent deputations to Rome, and praised " +
        "or accused governors. Though no parliament, this regular, lawful channel for wishes and grievances " +
        "served imperial government for five centuries.",
    }, "pp. 210–224"),
    institutionsChapter({
      slug: "gaule-romaine-2-5",
      abbr: "GR 2.5",
      title: "Livre II, Chapitre V — La cité gauloise sous l’Empire romain",
      english: "Book Two, Chapter V — The Gallic City under the Roman Empire",
      group: GAULE_TWO,
      summary: "Roman Gaul had about as many cities as independent Gaul had peoples, and they were the same bodies " +
        "under the same names. Apart from the colonies, which received Roman charters, the Gallic cities kept " +
        "their own senates, magistrates, finances, worship, and local police, with no imperial agent among " +
        "them: no longer free, but still States.",
    }, "pp. 224–246"),
    institutionsChapter({
      slug: "gaule-romaine-2-6",
      abbr: "GR 2.6",
      title: "Livre II, Chapitre VI — De quelques règles de ce régime municipal",
      english: "Book Two, Chapter VI — On Some Rules of This Municipal Regime",
      group: GAULE_TWO,
      summary: "The municipal regime worked for three centuries thanks to its rules. The popular assemblies counted " +
        "for little; the senate was composed of the wealthy, and the magistracies were costly, risky, and " +
        "unpaid. Privileges so laden with burdens were shunned, and from the third century the law compelled " +
        "landowners to serve.",
    }, "pp. 247–260"),
    institutionsChapter({
      slug: "gaule-romaine-2-7",
      abbr: "GR 2.7",
      title: "Livre II, Chapitre VII — De la surveillance exercée sur les cités",
      english: "Book Two, Chapter VII — On the Supervision Exercised over the Cities",
      group: GAULE_TWO,
      summary: "The cities were not wholly independent: from Trajan’s time the Empire audited their finances and " +
        "approved their buildings, because they were badly managed. It sent them curators, outsiders from the " +
        "imperial career, to guard their property. This was vigilance, not despotism, and Fustel finds no " +
        "conflict between the cities and the emperors.",
    }, "pp. 260–273"),
    institutionsChapter({
      slug: "gaule-romaine-2-8",
      abbr: "GR 2.8",
      title: "Livre II, Chapitre VIII — Les charges de la population ; les impôts",
      english: "Book Two, Chapter VIII — The Burdens upon the Population; Taxes",
      group: GAULE_TWO,
      summary: "Gaul paid first the land tax of a conquered subject, then, as its people became Roman citizens, the " +
        "Roman duties on inheritances, manumissions, sales and customs, farmed out to companies, along with " +
        "requisitions and forced labor. The land tax, assessed on a careful register, was now owed as a " +
        "citizen’s share. No document shows it was excessive, and Gaul prospered.",
    }, "pp. 273–282"),
    institutionsChapter({
      slug: "gaule-romaine-2-9",
      abbr: "GR 2.9",
      title: "Livre II, Chapitre IX — Les charges de la population ; le service militaire",
      english: "Book Two, Chapter IX — The Burdens of the Population; Military Service",
      group: GAULE_TWO,
      summary: "Under the Empire military service ceased to be a duty of every citizen. Augustus created a paid, " +
        "permanent army of about 400,000 men, recruited chiefly from volunteers, then by levies with " +
        "substitution, by freed slaves, and later by a tax on landowners paid in men or gold, and by " +
        "veterans’ sons and barbarians, which spared the civilian population.",
    }, "pp. 283–295"),
    institutionsChapter({
      slug: "gaule-romaine-2-10",
      abbr: "GR 2.10",
      title: "Livre II, Chapitre X — De la législation romaine",
      english: "Book Two, Chapter X — On Roman Legislation",
      group: GAULE_TWO,
      summary: "Roman law replaced the patriarchal custom and druidic religious law of the Gauls with a secular law " +
        "made by the public authority in the common interest. Under the emperors it separated law from " +
        "religion and protected individual rights and the weak. The Gauls adopted it without complaint, and " +
        "later generations strove to keep it and then to revive it.",
    }, "pp. 296–305"),
    institutionsChapter({
      slug: "gaule-romaine-2-11",
      abbr: "GR 2.11",
      title: "Livre II, Chapitre XI — De la justice",
      english: "Book Two, Chapter XI — On Justice",
      group: GAULE_TWO,
      summary: "Under Rome the power to judge belonged to the State alone, no longer to the druids: the governor " +
        "held all judicial authority, delegating it to legates and judges and sitting with a council at his " +
        "conventus. Appeal, born of centralization, rose to the emperor; this justice had its vices, but it " +
        "was the State’s and equal for all.",
    }, "pp. 305–324"),
    institutionsChapter({
      slug: "gaule-romaine-conclusion",
      abbr: "GR Concl.",
      title: "[Conclusion]",
      english: "[Conclusion]",
      group: GAULE_TWO,
      summary: "Summarizing the volume, the conclusion contrasts independent Gaul, with weak public authority, " +
        "powerful aristocracies and clientage, and no national unity, with Roman Gaul, which gained unity " +
        "through provincial assemblies, an absolute monarchy, centralized officials, self-governing cities, " +
        "and fairer burdens. The old aristocracy was repressed but survived.",
    }, "pp. 325–329"),
  ],
  sourceNotes: {
    e: `<span class="badge" title="Tagged by UDPipe 2 (french-gsd-ud-2.17-251125) and not checked word by word">machine-tagged</span>`,
  },
  notes: {
    credit: "Fustel de Coulanges’s footnote, in his 1864 French and in English.",
    introLabel: "About this chapter",
  },
};
