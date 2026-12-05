// Josephus: Against Apion, in Greek (Niese's text as Perseus gives it, with GLAUx's annotation of the same words) and
// Whiston's English, one section per row. A collection of the Ancient Greek reader (corpora/greek/site.ts).
import type { Collection } from "../../../src/sites/types";

const GROUP = "Against Apion";

export const josephus: Collection = {
  info: {
    id: "josephus",
    title: "Josephus",
    subtitle: "Ἰώσηπος · Κατὰ Ἀπίωνος · Against Apion",
    notes: { credit: "William Whiston’s note to his translation (1737), via the Perseus Digital Library.", introLabel: "About this book" },
    sourceNotes: {
      e: `<span class="badge" title="Tagged automatically by GLAUx 2.1 and not checked word by word">machine-tagged</span>`,
    },
    group: "History & Biography",
  },
  groups: [GROUP],
  credits: "Josephus: Benedikt Niese’s text (1889) and William Whiston’s translation (1737), public domain, via the Perseus " +
    'Digital Library; annotation from GLAUx 2.1, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  works: [{
    slug: "against-apion-1",
    abbr: "Joseph. Ap. 1",
    title: "Against Apion 1",
    english: "Manetho on the Hyksos and the lepers",
    summary: "The two passages Josephus quotes from the Egyptian priest Manetho’s history of Egypt: the shepherd kings, the " +
      "Hyksos, who seized Egypt, ruled it from Avaris and were driven out to Judaea (1.73–105); and the lepers of King " +
      "Amenophis, led by the priest Osarsiph, whom Manetho makes Moses, and Josephus’s refutation (1.227–287).",
    collection: "josephus",
    group: GROUP,
    levels: [{ name: "Book" }, { name: "Section" }],
    sources: {
      grc: "Benedikt Niese, Flavii Iosephi opera, vol. 5 (1889); annotation: GLAUx 2.1, automatic (CC BY-SA 4.0)",
      en: "William Whiston (1737)",
    },
  }],
};
