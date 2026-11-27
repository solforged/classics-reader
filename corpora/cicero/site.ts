// The Cicero Reader: the four speeches In Catilinam and the dialogues De Senectute and De Amicitia in Latin (with
// LASLA's annotation) and English, one section per row.
import type { ReaderSite, WorkInfo } from "../../src/sites/types";

const GROUPS = ["In Catilinam", "Dialogues"] as const;

const speech = (n: number, english: string, summary: string): WorkInfo => ({
  slug: `in-catilinam-${n}`,
  abbr: `Cat. ${n}`,
  title: `In Catilinam ${n}`,
  english,
  summary,
  collection: "catilinarians",
  group: GROUPS[0],
  levels: [{ name: "Section" }],
  sources: {
    la: "A. C. Clark (1908); annotation LASLA (CC BY-NC-SA 4.0)",
    en: "C. D. Yonge (1856)",
  },
});

const dialogue = (slug: string, abbr: string, title: string, english: string, summary: string): WorkInfo => ({
  slug,
  abbr,
  title,
  english,
  summary,
  collection: "dialogues",
  group: GROUPS[1],
  levels: [{ name: "Section" }],
  sources: {
    la: "W. A. Falconer (1923); annotation LASLA (CC BY-NC-SA 4.0)",
    en: "W. A. Falconer (1923)",
  },
});

export const site: ReaderSite = {
  id: "cicero",
  name: "The Cicero Reader",
  shortName: "Cicero Reader",
  homeTitle: "The Cicero Reader: Cicero in Latin and English",
  description: "Read Cicero’s four speeches against Catiline and his dialogues on old age and on friendship in Latin " +
    "with English translations, word-by-word grammar from the LASLA corpus, Lewis and Short and full-text search.",
  eyebrow: "M. Tullius Cicero · In Catilinam · Cato Maior · Laelius",
  lede: "Cicero’s speeches against Catiline and his dialogues <i>On Old Age</i> and <i>On Friendship</i> in Latin " +
    "with a facing English translation, section by section. Click any Latin word for its lemma, grammar and " +
    "dictionary entry, including the words joined by -que, -ne and -ve.",
  credits: "Latin annotation: LASLA, Université de Liège, as converted by CIRCSE (LASLA v1.0.1), " +
    '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>: this reader’s Latin data may ' +
    "be reused only non-commercially and under the same licence. Latin text: A. C. Clark (1908) and W. A. Falconer " +
    "(1923), public domain, via the Perseus Digital Library. English: C. D. Yonge (1856) and Falconer (1923), public " +
    "domain, via Perseus. Dictionaries: Frieze’s Aeneid vocabulary (1902) as revised by Dickinson College " +
    'Commentaries, and Lewis and Short (1879) via Perseus, both <a href="https://creativecommons.org/licenses/by-sa/4.0/">' +
    "CC BY-SA 4.0</a>.",
  corpus: "these works",
  searchHint: "Macrons, case and the letters v and j are optional: <i>uirtus</i> finds <i>virtus</i>, " +
    "<i>iuppiter</i> finds <i>Iuppiter</i>.",
  searchPlaceholder: "e.g. o tempora, senectus, friendship",
  countNote: "Counts use LASLA’s annotation. A word with an enclitic (<i>senatusque</i>) counts once for each of " +
    "its words. Where the text prints a different word from LASLA’s edition, the word counts as probable when its " +
    "candidate analyses agree on one lemma. Glosses come from Frieze’s Aeneid vocabulary (Dickinson College " +
    "Commentaries, CC BY-SA 4.0), or else from Lewis and Short.",
  sides: [{ id: "la", role: "source", label: "Latin" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [
    { id: "catilinarians", title: "In Catilinam", subtitle: "The speeches against Catiline, 63 BC" },
    { id: "dialogues", title: "Dialogues", subtitle: "On old age and on friendship, 44 BC" },
  ],
  groups: GROUPS,
  works: [
    speech(1, "First Speech against Catiline", "8 November 63 BC, in the Senate: Cicero confronts Catiline with " +
      "the conspiracy he has uncovered and urges him to leave Rome."),
    speech(2, "Second Speech against Catiline", "9 November, to the people: Catiline has gone to his army; Cicero " +
      "describes the conspirators he left behind and promises the city's safety."),
    speech(3, "Third Speech against Catiline", "3 December, to the people: the Allobroges' letters have exposed the " +
      "conspirators in Rome, who have confessed before the Senate."),
    speech(4, "Fourth Speech against Catiline", "5 December, in the Senate: on the punishment of the arrested " +
      "conspirators, between Silanus's proposal of death and Caesar's of life imprisonment."),
    dialogue("de-senectute", "Sen.", "Cato Maior de Senectute", "Cato the Elder on Old Age", "Cato, aged 84, tells " +
      "Scipio and Laelius why old age is not wretched: it need not end work, weaken the body past use, lose all " +
      "pleasure, or fear death."),
    dialogue("de-amicitia", "Amic.", "Laelius de Amicitia", "Laelius on Friendship", "Soon after the death of Scipio " +
      "in 129 BC, Laelius talks with his sons-in-law Fannius and Scaevola about friendship, which only good men can share."),
  ],
  sourceNotes: {
    a: `<span class="badge" title="The text prints a different word from LASLA’s edition here; LASLA annotates this written form this way elsewhere in these works">candidate</span>`,
  },
  notes: {
    credit: "Translator’s note (Falconer 1923, Yonge 1856), via the Perseus Digital Library.",
    introLabel: "Yonge’s argument",
  },
};
