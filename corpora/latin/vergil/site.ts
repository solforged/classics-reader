// Vergil: Vergil's Aeneid, book 1, in Latin (Greenough's text with LASLA's annotation) and Theodore C.
// Williams's English, one paragraph of Greenough's per row.
import type { Collection } from "../../../src/sites/types";

const GROUPS = ["Books"] as const;

export const vergil: Collection = {
  info: { id: "vergil", title: "Vergil", subtitle: "P. Vergilius Maro · Aeneid, book 1" },
  credits: "Vergil: J. B. Greenough’s Latin (1881) and Theodore C. Williams’s English (1910).",
  groups: GROUPS,
  works: [{
    slug: "aeneid-1",
    abbr: "Aen. 1",
    title: "Aeneid, book 1",
    english: "Storm and arrival at Carthage",
    summary: "Juno’s anger drives the Trojan fleet onto the coast of Libya. Venus guides Aeneas to Carthage, " +
      "where Dido receives the Trojans and, through Cupid, begins to love Aeneas.",
    collection: "vergil",
    group: "Books",
    levels: [{ name: "Book" }, { name: "Line" }],
    sources: {
      la: "Greenough (1881); annotation LASLA (CC BY-NC-SA 4.0)",
      en: "Theodore C. Williams (1910)",
    },
  }],
};
