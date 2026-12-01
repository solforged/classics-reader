// Ovid: book 6 of the Metamorphoses, in Latin (Magnus's text with LASLA's annotation) beside the reader's own English,
// an episode or speech per row.
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["Metamorphoses"] as const;

export const ovid: Collection = {
  info: {
    id: "ovid",
    title: "Ovid",
    subtitle: "P. Ovidius Naso · Metamorphoses",
    notes: { credit: "Translator’s note to the reader’s own draft translation (AI-assisted, not yet reviewed).", introLabel: "About this translation" },
  },
  credits: "Ovid: Hugo Magnus’s Latin (1892), public domain, via the Perseus Digital Library; " +
    "the English is the reader’s own AI-assisted draft, awaiting review.",
  groups: GROUPS,
  works: [{
    slug: "metamorphoses-6",
    abbr: "Ov. Met. 6",
    title: "Metamorphoses, book 6",
    english: "Arachne, Niobe, Philomela",
    summary: "Arachne challenges Minerva at the loom and becomes a spider; Niobe boasts against Latona and loses her " +
      "children to Apollo and Diana; the Lycian peasants become frogs; Marsyas is flayed; Tereus rapes Philomela, and " +
      "Procne’s revenge ends in three birds; Boreas carries off Orithyia.",
    collection: "ovid",
    group: GROUPS[0],
    levels: [{ name: "Book" }, { name: "Line" }],
    sources: {
      la: "Magnus (1892); annotation LASLA (CC BY-NC-SA 4.0)",
      en: "The reader’s own draft (AI-assisted, 2026)",
    },
  }],
};
