// Homer: book 1 of the Iliad and of the Odyssey in Greek (the text Perseus gives, with the Ancient Greek Dependency
// Treebank's annotation of the same words) and A. T. Murray's English prose, one Loeb page (a "card") of the Greek per
// row. A collection of the Ancient Greek reader (corpora/greek/site.ts).
import type { Collection } from "../../../src/sites/types";

export const homer: Collection = {
  info: { id: "homer", title: "Homer", subtitle: "Ὅμηρος · Iliad and Odyssey, book 1" },
  groups: ["Iliad", "Odyssey"],
  credits: "Homer: Monro and Allen’s Oxford text of the Iliad (1920) and A. T. Murray’s Loeb text of the Odyssey (1919), " +
    "with Murray’s Loeb translation (1924, 1919), public domain, via the Perseus Digital Library; annotation from the " +
    "Ancient Greek Dependency Treebank 2.1, Perseus Digital Library, Tufts University, " +
    '<a href="https://creativecommons.org/licenses/by-sa/3.0/us/">CC BY-SA 3.0 US</a>.',
  works: [
    {
      slug: "iliad-1",
      abbr: "Il. 1",
      title: "Iliad, book 1",
      english: "The wrath of Achilles",
      summary: "A plague falls on the Greek camp because Agamemnon has dishonoured Apollo’s priest. The quarrel of " +
        "Agamemnon and Achilles follows, Thetis begs Zeus to honour her son, and the gods quarrel on Olympus.",
      collection: "homer",
      group: "Iliad",
      levels: [{ name: "Book" }, { name: "Line" }],
      sources: {
        grc: "Monro and Allen (1920); annotation: Ancient Greek Dependency Treebank (CC BY-SA 3.0 US)",
        en: "A. T. Murray, Loeb Classical Library (1924)",
      },
    },
    {
      slug: "odyssey-1",
      abbr: "Od. 1",
      title: "Odyssey, book 1",
      english: "The council of the gods, and Telemachus",
      summary: "The Muse is asked to sing of Odysseus, kept by Calypso. The gods meet on Olympus, and Athena, " +
        "in the likeness of Mentes, goes to Ithaca to rouse Telemachus against his mother’s suitors.",
      collection: "homer",
      group: "Odyssey",
      levels: [{ name: "Book" }, { name: "Line" }],
      sources: {
        grc: "A. T. Murray’s Loeb text (1919); annotation: Ancient Greek Dependency Treebank (CC BY-SA 3.0 US)",
        en: "A. T. Murray, Loeb Classical Library (1919)",
      },
    },
  ],
};
