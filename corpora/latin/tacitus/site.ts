// Tacitus: the Agricola and the Germania, in Latin (Furneaux's text with LASLA's annotation) beside the reader's own
// English, a chapter per row.
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["Opera minora"] as const;

export const tacitus: Collection = {
  info: {
    id: "tacitus",
    title: "Tacitus",
    subtitle: "P. Cornelius Tacitus · Agricola · Germania",
    notes: { credit: "Translator’s note to the reader’s own draft translation (AI-assisted, not yet reviewed).", introLabel: "About this translation" },
  },
  credits: "Tacitus: Henry Furneaux’s Latin (1900), public domain, via the Perseus Digital Library; " +
    "the English is the reader’s own AI-assisted draft, awaiting review.",
  groups: GROUPS,
  works: [{
    slug: "agricola",
    abbr: "Tac. Agr.",
    title: "Agricola",
    english: "The life of Agricola",
    summary: "Tacitus’s life of his father-in-law (AD 98): a preface on the silence of Domitian’s years, Agricola’s " +
      "career and his governorship of Britain, with the island’s geography, the campaigns into Scotland and Calgacus’s " +
      "speech at Mons Graupius, then his return to Rome, his death and the farewell.",
    collection: "tacitus",
    group: GROUPS[0],
    levels: [{ name: "Chapter", list: true }, { name: "Section" }],
    sources: {
      la: "Furneaux (1900); annotation LASLA (CC BY-NC-SA 4.0)",
      en: "The reader’s own draft (AI-assisted, 2026)",
    },
  }, {
    slug: "germania",
    abbr: "Tac. Germ.",
    title: "Germania",
    english: "Germany and its peoples",
    summary: "Tacitus’s ethnography of the Germans (AD 98): their land and origins, their arms, assemblies and kings, " +
      "marriage and hospitality, feasts and funerals, then a tour of the tribes from the Rhine to the Baltic and the " +
      "edge of the known world.",
    collection: "tacitus",
    group: GROUPS[0],
    levels: [{ name: "Chapter", list: true }, { name: "Section" }],
    sources: {
      la: "Furneaux (1900); annotation LASLA (CC BY-NC-SA 4.0)",
      en: "The reader’s own draft (AI-assisted, 2026)",
    },
  }],
};
