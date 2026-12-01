// Sophocles: the Antigone and Oedipus the King, in Greek (the Perseus text as GLAUx gives it, with GLAUx's hand-checked
// annotation and its speakers) beside the reader's own English. A collection of the Ancient Greek reader
// (corpora/greek/site.ts).
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["Tragedies"] as const;

export const sophocles: Collection = {
  info: {
    id: "sophocles",
    title: "Sophocles",
    subtitle: "Σοφοκλῆς · Ἀντιγόνη · Οἰδίπους Τύραννος",
    notes: { credit: "Translator’s note to the reader’s own draft translation (AI-assisted, not yet reviewed).", introLabel: "About this translation" },
  },
  groups: GROUPS,
  credits: "Sophocles: the Greek texts of the Antigone and Oedipus the King as the Perseus Digital Library gives it (Francis Storr’s Loeb, 1912, " +
    "public domain), tokenized and annotated by GLAUx 2.1 " +
    '(<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>); the English is the reader’s own ' +
    "AI-assisted draft, awaiting review.",
  works: [
    {
      slug: "antigone",
      abbr: "Soph. Ant.",
      title: "Antigone",
      english: "Antigone",
      summary: "Creon, the new king of Thebes, forbids the burial of Polynices, who died attacking the city. His sister " +
        "Antigone buries him and is condemned to be walled up alive. Too late Creon yields to the prophet Tiresias: " +
        "Antigone, his son Haemon and his wife Eurydice are dead by their own hands.",
      collection: "sophocles",
      group: GROUPS[0],
      levels: [{ name: "Line" }],
      sources: {
        grc: "Perseus (Storr, 1912); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
    {
      slug: "oedipus-tyrannus",
      abbr: "Soph. OT",
      title: "Oedipus the King",
      english: "Oedipus Tyrannus",
      summary: "Thebes is dying of plague, and Apollo’s oracle demands that the killer of the old king Laius be driven " +
        "out. Oedipus, who saved the city from the Sphinx and married Laius’ widow Jocasta, swears to find him. The " +
        "prophet Tiresias, a messenger from Corinth and Laius’ old herdsman bring him the truth: he killed his father " +
        "and married his mother. Jocasta hangs herself, and Oedipus blinds himself.",
      collection: "sophocles",
      group: GROUPS[0],
      levels: [{ name: "Line" }],
      sources: {
        grc: "Perseus (Storr, 1912); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
  ],
};
