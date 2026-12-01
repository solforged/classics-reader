// Euripides: the Medea and the Bacchae, in Greek (the Perseus text as GLAUx gives it, with GLAUx's hand-checked
// annotation and its speakers) beside the reader's own English. A collection of the Ancient Greek reader (corpora/greek/site.ts).
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["Tragedies"] as const;

export const euripides: Collection = {
  info: {
    id: "euripides",
    title: "Euripides",
    subtitle: "Εὐριπίδης · Μήδεια · Βάκχαι",
    notes: { credit: "Translator’s note to the reader’s own draft translation (AI-assisted, not yet reviewed).", introLabel: "About this translation" },
  },
  groups: GROUPS,
  credits: "Euripides: the Greek texts of the Medea and the Bacchae as the Perseus Digital Library gives it (Gilbert Murray’s Oxford text, " +
    "1902, public domain), tokenized and annotated by GLAUx 2.1 " +
    '(<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>); the English is the reader’s own ' +
    "AI-assisted draft, awaiting review.",
  works: [
    {
      slug: "medea",
      abbr: "Eur. Med.",
      title: "Medea",
      english: "Medea",
      summary: "In Corinth, Jason abandons Medea, who saved him and left her home for him, to marry the king’s daughter, " +
        "and Creon orders her into exile. Given one day’s grace, she secures a refuge in Athens from Aegeus, kills the " +
        "princess and Creon with poisoned gifts, then kills her own sons, and escapes in the chariot of the Sun.",
      collection: "euripides",
      group: GROUPS[0],
      levels: [{ name: "Line" }],
      sources: {
        grc: "Perseus (Murray, 1902); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
    {
      slug: "bacchae",
      abbr: "Eur. Ba.",
      title: "Bacchae",
      english: "The Bacchae",
      summary: "Dionysus comes to Thebes disguised as a mortal stranger to punish the family that denied his godhead. " +
        "King Pentheus imprisons him and is lured, dressed as a woman, to spy on the maenads on Mount Cithaeron, where " +
        "his mother Agave tears him apart; she returns in triumph with his head, and Dionysus exiles the house of Cadmus.",
      collection: "euripides",
      group: GROUPS[0],
      levels: [{ name: "Line" }],
      sources: {
        grc: "Perseus (Murray, 1902); annotation: GLAUx 2.1, checked by hand (CC BY-SA 4.0)",
        en: "The reader’s own draft (AI-assisted, 2026)",
      },
    },
  ],
};
