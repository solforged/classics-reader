// Aristotle: the Politics (8 books), the Constitution of the Athenians (69 chapters), the Nicomachean Ethics (10 books)
// and the Eudemian Ethics (books 1–3, 7–8; books 4–6 are common to the Nicomachean Ethics as books 5–7). Greek from
// Perseus with GLAUx 2.1 annotation; English from Harris Rackham's Loeb translations (Politics, Nicomachean Ethics,
// Eudemian Ethics) and Frederic G. Kenyon's Oxford translation (Constitution of the Athenians).
import type { Collection, WorkInfo } from "../../../src/sites/types";

const GROUPS = ["Politics", "Constitution of the Athenians", "Nicomachean Ethics", "Eudemian Ethics"] as const;

const POLITICS_SOURCES = {
  grc: "W. D. Ross, Oxford Classical Texts (1957); annotation: GLAUx 2.1, partly by hand (CC BY-SA 4.0)",
  en: "Harris Rackham, Loeb Classical Library (1932; CC BY-SA 4.0 via Perseus)",
} as const;

const ATH_POL_SOURCES = {
  grc: "Frederic G. Kenyon, Oxford Classical Texts (1920); annotation: GLAUx 2.1, by its tagger (CC BY-SA 4.0)",
  en: "Frederic G. Kenyon (Oxford, 1921)",
} as const;

const NE_SOURCES = {
  grc: "Ingram Bywater, Oxford Classical Texts (1894); annotation: GLAUx 2.1, by its tagger (CC BY-SA 4.0)",
  en: "Harris Rackham, Loeb Classical Library (1926)",
} as const;

const EE_SOURCES = {
  grc: "Franz Susemihl, Teubner (1884); annotation: GLAUx 2.1, by its tagger (CC BY-SA 4.0)",
  en: "Harris Rackham, Loeb Classical Library (1935; CC BY-SA 4.0 via Perseus)",
} as const;

/** Books of the Politics: [book, opening Bekker page, title, summary]. */
const POLITICS_BOOKS: readonly (readonly [string, string, string, string])[] = [
  ["1", "1252a", "The polis and the household", "The polis as the highest association, existing by nature for the good life. " +
    "The household and its parts: master and slave, acquisition of wealth and retail trade, husband and wife, father and children."],
  ["2", "1260b", "Earlier ideal states and constitutions", "Criticism of Plato’s Republic and Laws, Phaleas of Chalcedon and " +
    "Hippodamus of Miletus; examination of the constitutions of Sparta, Crete and Carthage, and of Solon and other lawgivers."],
  ["3", "1274b", "Citizenship and the kinds of constitution", "What a citizen is and whether the virtue of a good man is the same " +
    "as that of a good citizen; the six kinds of constitution (kingship, aristocracy, polity and their deviations), justice in distribution, and kingship."],
  ["4", "1288b", "Varieties of democracy, oligarchy and polity", "The task of political science beyond the best constitution; the " +
    "species of democracy, oligarchy, aristocracy and polity, the middle constitution, and the deliberative, executive and judicial offices."],
  ["5", "1301a", "Faction and constitutional change", "Causes of faction and revolution in democracies, oligarchies, aristocracies " +
    "and monarchies; how each constitution is preserved, including the preservation of tyranny, and a critique of Plato’s cycle of regimes."],
  ["6", "1316b", "Constructing democracies and oligarchies", "How to establish the different kinds of democracy and oligarchy so that " +
    "they endure, and the magistracies indispensable to any polis."],
  ["7", "1323a", "The best constitution", "The best life for the individual and the polis; the ideal city’s population, territory, " +
    "site, citizen body, marriage, and the early upbringing of children."],
  ["8", "1337a", "Education in the best state", "Why education must be public and common to all citizens; the place of letters, " +
    "gymnastics, drawing and music in forming character and preparing for leisure."],
];

/** Books of the Nicomachean Ethics: [book, opening Bekker page, title, summary]. */
const NE_BOOKS: readonly (readonly [string, string, string, string])[] = [
  ["1", "1094a", "The human good and eudaimonia", "Every craft and inquiry aims at some good; political science seeks the chief " +
    "human good, eudaimonia, defined as an activity of the soul in accordance with virtue in a complete life."],
  ["2", "1103a", "Virtue of character and the mean", "Moral virtue is formed by habituation rather than nature; it is a settled " +
    "state concerned with choice, lying in a mean relative to us, determined by reason."],
  ["3", "1109b", "Voluntary action, choice, courage and temperance", "Distinction between voluntary and involuntary action, choice, " +
    "deliberation and wish; examination of courage and temperance."],
  ["4", "1119b", "The social and moral virtues", "Generosity and magnificence, greatness of soul, proper ambition, mildness of " +
    "temper, friendliness, truthfulness, wit, and shame."],
  ["5", "1129a", "Justice", "General and particular justice, distributive and corrective justice, reciprocity in exchange, political " +
    "and natural justice, and equity as the correction of legal justice."],
  ["6", "1138b", "The intellectual virtues", "The five states by which the soul attains truth — scientific knowledge, craft, " +
    "practical wisdom (phronesis), comprehension and theoretical wisdom — and how phronesis and moral virtue require each other."],
  ["7", "1145a", "Akrasia and pleasure", "Self-control (enkrateia) and lack of self-control (akrasia), how someone can act against " +
    "knowledge, and an examination of pleasure as an unimpeded activity."],
  ["8", "1155a", "Friendship and its kinds", "The three species of friendship — for utility, for pleasure and for virtue — unequal " +
    "friendships, and the parallel between household relations and constitutions."],
  ["9", "1163b", "Friendship in practice", "Conflicts of obligation, dissolution of friendships, the relation of friendship to " +
    "self-love, goodwill and concord, and why the flourishing person still needs friends."],
  ["10", "1172a", "Pleasure, contemplation and politics", "Pleasure as perfecting activity; contemplative activity as the highest " +
    "eudaimonia, the secondary happiness of moral life, and the transition from ethics to legislation and the Politics."],
];

/** Books of the Eudemian Ethics (books 4–6 are common to Nicomachean Ethics 5–7): [book, opening Bekker page, title, summary]. */
const EE_BOOKS: readonly (readonly [string, string, string, string])[] = [
  ["1", "1214a", "Happiness and the lives", "The inscription at Delos; how happiness is acquired, the three ways of life " +
    "(philosophical, political and pleasure-seeking), method in ethics, and criticism of Plato’s Form of the Good."],
  ["2", "1218b", "Virtue, the mean and voluntary action", "The soul and its virtues, the table of virtues as means between excess " +
    "and deficiency, and an analysis of the voluntary, force, compulsion and choice."],
  ["3", "1228a", "The particular virtues of character", "Courage, temperance, mildness, generosity, greatness of soul, magnificence, " +
    "and the mean states of feeling such as righteous indignation, modesty and friendliness."],
  ["7", "1234b", "Friendship", "The three forms of friendship (virtue, utility and pleasure), primary friendship as focal meaning, " +
    "friendship with oneself, concord, beneficence, and the question of the self-sufficient person’s need for friends."],
  ["8", "1246a", "Good fortune and nobility", "Whether virtue can be misused, the nature of good fortune (eutychia) and divine " +
    "impulse, and nobility-and-goodness (kalokagathia) as the standard for natural goods and the contemplation of God."],
];

const bekkerWork = (
  group: (typeof GROUPS)[number],
  slugPrefix: string,
  abbrPrefix: string,
  titlePrefix: string,
  sources: WorkInfo["sources"],
  [book, example, english, summary]: readonly [string, string, string, string],
): WorkInfo => ({
  slug: `${slugPrefix}-${book}`,
  abbr: `${abbrPrefix} ${book}`,
  title: `${titlePrefix} ${book}`,
  english,
  summary,
  collection: "aristotle",
  group,
  levels: [{ name: "Book" }, { name: "Bekker page", list: true, opening: true, example }],
  paragraphMarks: true,
  sources,
});

export const aristotle: Collection = {
  info: {
    id: "aristotle",
    title: "Aristotle",
    subtitle: "Ἀριστοτέλης · Πολιτικά · Ἀθηναίων Πολιτεία · Ἠθικὰ Νικομάχεια · Ἠθικὰ Εὐδήμεια",
    notes: {
      credit: "Translator’s note: Harris Rackham (Loeb Classical Library, via Perseus) in the Politics and Ethics; Frederic G. Kenyon (1921, via English Wikisource) in the Constitution of the Athenians.",
      introLabel: "About this book",
    },
  },
  groups: GROUPS,
  credits: "Aristotle: Greek texts from the Perseus Digital Library (Ross’s Politics, Kenyon’s Constitution of the Athenians, " +
    "Bywater’s Nicomachean Ethics, Susemihl’s Eudemian Ethics); English translations by Harris Rackham (Loeb Classical Library, " +
    "1926–1935, via Perseus) and Frederic G. Kenyon (Constitution of the Athenians, Oxford, 1921, public domain, via English " +
    'Wikisource); annotation from GLAUx 2.1, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  works: [
    ...POLITICS_BOOKS.map((b) => bekkerWork(GROUPS[0], "politics", "Arist. Pol.", "Politics", POLITICS_SOURCES, b)),
    {
      slug: "athenian-constitution",
      abbr: "Arist. Ath. Pol.",
      title: "Constitution of the Athenians",
      english: "The Athenian Constitution",
      summary: "Recovered from papyrus in 1891: a history of Athens’s constitutional changes from Cylon, Draco and Solon through " +
        "Peisistratus, Cleisthenes, the Areopagus, the Four Hundred and the Thirty (chapters 1–41), followed by an account of " +
        "fourth-century Athenian citizenship, the Council, the magistrates and the law-courts (chapters 42–69).",
      collection: "aristotle",
      group: GROUPS[1],
      levels: [{ name: "Chapter", list: true, opening: true }],
      sources: ATH_POL_SOURCES,
    },
    ...NE_BOOKS.map((b) => bekkerWork(GROUPS[2], "nicomachean-ethics", "Arist. EN", "Nicomachean Ethics", NE_SOURCES, b)),
    ...EE_BOOKS.map((b) => bekkerWork(GROUPS[3], "eudemian-ethics", "Arist. EE", "Eudemian Ethics", EE_SOURCES, b)),
  ],
};
