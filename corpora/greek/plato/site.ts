// Plato: the Euthyphro, Apology and Crito, and the Ion, in Greek (Burnet's Oxford text as GLAUx gives it, with GLAUx's hand-checked
// annotation) beside the reader's own English, one Stephanus section per row. A collection of the Ancient Greek reader
// (corpora/greek/site.ts).
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["The trial and death of Socrates", "Poetry"] as const;

export const plato: Collection = {
  info: {
    id: "plato",
    title: "Plato",
    subtitle: "Πλάτων · Εὐθύφρων · Ἀπολογία Σωκράτους · Κρίτων · Ἴων",
    notes: { credit: "Translator’s note to the reader’s own draft translation (AI-assisted, not yet reviewed).", introLabel: "About this translation" },
    group: "Philosophy",
  },
  groups: GROUPS,
  credits: "Plato: John Burnet’s Oxford text (1900–1907), public domain, as tokenized and annotated by GLAUx 2.1 " +
    '(<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>); the English is the reader’s own ' +
    "AI-assisted draft, awaiting review.",
  works: [
    {
      slug: "euthyphro",
      abbr: "Pl. Euthphr.",
      title: "Euthyphro",
      english: "Euthyphro",
      summary: "Outside the court where he must answer Meletus’ charge of impiety, Socrates meets Euthyphro, who is " +
        "prosecuting his own father for murder, and asks him what holiness is. Each definition fails: is the holy " +
        "loved by the gods because it is holy, or holy because it is loved?",
      collection: "plato",
      group: GROUPS[0],
      levels: [{ name: "Stephanus page", example: "2a" }],
      sources: {
        grc: "J. Burnet, Oxford (1900); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
    {
      slug: "apology",
      abbr: "Pl. Ap.",
      title: "Apology",
      english: "The Defence of Socrates",
      summary: "Socrates answers the old slanders and Meletus’s charge of impiety and corrupting the young, tells of " +
        "the oracle that sent him questioning, refuses to stop philosophizing, proposes free meals in the Prytaneum " +
        "as his penalty, and, condemned, speaks to the jurors on death.",
      collection: "plato",
      group: GROUPS[0],
      levels: [{ name: "Stephanus page", example: "17a" }],
      sources: {
        grc: "J. Burnet, Oxford (1900); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
    {
      slug: "crito",
      abbr: "Pl. Cri.",
      title: "Crito",
      english: "Crito",
      summary: "Before dawn in prison, days before his execution, Socrates is woken by his old friend Crito, who has " +
        "arranged his escape. Socrates will not go: one must never do wrong, even in return for wrong, and he lets the " +
        "Laws of Athens make the case that to break them now would undo the agreement of a lifetime.",
      collection: "plato",
      group: GROUPS[0],
      levels: [{ name: "Stephanus page", example: "43a" }],
      sources: {
        grc: "J. Burnet, Oxford (1900); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
    {
      slug: "ion",
      abbr: "Pl. Ion",
      title: "Ion",
      english: "Ion",
      summary: "Socrates meets Ion, a rhapsode fresh from a victory, who can speak finely on Homer but on no other poet. " +
        "Socrates draws from him that he speaks not by art or knowledge but by divine dispensation: the Muse, like a " +
        "magnet, holds poet, performer and audience in a chain of inspiration.",
      collection: "plato",
      group: GROUPS[1],
      levels: [{ name: "Stephanus page", example: "530a" }],
      sources: {
        grc: "J. Burnet, Oxford (1903); annotation: GLAUx 2.1 (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
  ],
};
