// Plato: the Apology, in Greek (Burnet's Oxford text as GLAUx gives it, with GLAUx's hand-checked annotation) beside
// the reader's own English, one Stephanus section per row. A collection of the Ancient Greek reader
// (corpora/greek/site.ts).
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["The trial and death of Socrates"] as const;

export const plato: Collection = {
  info: {
    id: "plato",
    title: "Plato",
    subtitle: "Πλάτων · Ἀπολογία Σωκράτους · the Apology of Socrates",
    notes: { credit: "Translator’s note to the reader’s own draft translation (AI-assisted, not yet reviewed).", introLabel: "About this translation" },
  },
  groups: GROUPS,
  credits: "Plato: John Burnet’s Oxford text (1900–1907), public domain, as tokenized and annotated by GLAUx 2.1 " +
    '(<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>); the English is the reader’s own ' +
    "AI-assisted draft, awaiting review.",
  works: [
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
  ],
};
