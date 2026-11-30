// Homer: the Iliad and the Odyssey, so far their first three books, in Greek (the text Perseus gives, with GLAUx's
// annotation of the same words) and A. T. Murray's English prose, one Loeb page (a "card") of the Greek per row. A
// collection of the Ancient Greek reader (corpora/greek/site.ts).
import type { Collection, WorkInfo } from "../../../src/sites/types";

const SOURCES = {
  Iliad: {
    grc: "Monro and Allen (1920); annotation: Ancient Greek Dependency Treebank via GLAUx 2.1",
    en: "A. T. Murray, Loeb Classical Library (1924)",
  },
  Odyssey: {
    grc: "A. T. Murray’s Loeb text (1919); annotation: Ancient Greek Dependency Treebank via GLAUx 2.1",
    en: "A. T. Murray, Loeb Classical Library (1919)",
  },
} as const;
const ABBR = { Iliad: "Il.", Odyssey: "Od." } as const;

/** Book `book` of `poem`. */
const book = (poem: "Iliad" | "Odyssey", book: number, english: string, summary: string): WorkInfo => ({
  slug: `${poem.toLowerCase()}-${book}`,
  abbr: `${ABBR[poem]} ${book}`,
  title: `${poem}, book ${book}`,
  english,
  summary,
  collection: "homer",
  group: poem,
  levels: [{ name: "Book" }, { name: "Line" }],
  sources: SOURCES[poem],
});

export const homer: Collection = {
  info: { id: "homer", title: "Homer", subtitle: "Ὅμηρος · Iliad and Odyssey, books 1–3" },
  groups: ["Iliad", "Odyssey"],
  credits: "Homer: Monro and Allen’s Oxford text of the Iliad (1920) and A. T. Murray’s Loeb text of the Odyssey (1919), " +
    "with Murray’s Loeb translation (1924, 1919), public domain, via the Perseus Digital Library; annotation from the " +
    "Ancient Greek Dependency Treebank, Perseus Digital Library, Tufts University, " +
    '<a href="https://creativecommons.org/licenses/by-sa/3.0/us/">CC BY-SA 3.0 US</a>, as corrected in GLAUx 2.1 ' +
    "(Alek Keersmaekers, KU Leuven).",
  works: [
    book("Iliad", 1, "The wrath of Achilles",
      "A plague falls on the Greek camp because Agamemnon has dishonoured Apollo’s priest. The quarrel of " +
      "Agamemnon and Achilles follows, Thetis begs Zeus to honour her son, and the gods quarrel on Olympus."),
    book("Iliad", 2, "The dream, and the catalogue of ships",
      "Zeus sends Agamemnon a false dream of victory. Agamemnon tests the army by bidding it sail home, and it runs " +
      "for the ships until Odysseus turns it back and beats Thersites. The Greeks muster, and the poet names their " +
      "leaders and ships, then the Trojans and their allies."),
    book("Iliad", 3, "The duel of Paris and Menelaus",
      "Paris shrinks from Menelaus until Hector shames him into fighting him for Helen. While the oaths are sworn, " +
      "Helen names the Greek chiefs to Priam from the wall. Menelaus is winning when Aphrodite snatches Paris away " +
      "to his chamber and brings Helen to him."),
    book("Odyssey", 1, "The council of the gods, and Telemachus",
      "The Muse is asked to sing of Odysseus, kept by Calypso. The gods meet on Olympus, and Athena, " +
      "in the likeness of Mentes, goes to Ithaca to rouse Telemachus against his mother’s suitors."),
    book("Odyssey", 2, "The assembly in Ithaca",
      "Telemachus calls the Ithacans to assembly and accuses the suitors; Antinous blames Penelope’s trick of the " +
      "web, and the suitors scorn an omen of eagles. Athena, as Mentor, finds him a ship, and he sails for Pylos by " +
      "night, telling only his nurse Eurycleia."),
    book("Odyssey", 3, "Telemachus at Pylos",
      "Telemachus and Athena, still as Mentor, find Nestor sacrificing to Poseidon on the shore. Nestor tells of the " +
      "Greeks’ returns from Troy and of Agamemnon’s murder and Orestes’ revenge, and sends Telemachus on to Sparta by " +
      "chariot with his son Peisistratus."),
  ],
};
