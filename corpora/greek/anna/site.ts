// Anna Komnene: the Alexiad, her history of her father Alexios I's reign, so far its prologue and first book, in Greek
// (Reifferscheid's Teubner text as First1KGreek gives it, tagged by UDPipe) and Dawes's English, one chapter per row. A
// collection of the Ancient Greek reader (corpora/greek/site.ts).
import type { Collection, WorkInfo } from "../../../src/sites/types";

const GROUP = "The Alexiad";
const SOURCES = {
  grc: "A. Reifferscheid, Teubner (1884), via First1KGreek (CC BY-SA 4.0); annotation: UDPipe 2 and Morpheus, doubtful words checked by hand",
  en: "Elizabeth A. S. Dawes (1928), via Wikisource",
};
const work = (info: Omit<WorkInfo, "collection" | "group" | "sources">): WorkInfo => ({ ...info, collection: "anna", group: GROUP, sources: SOURCES });

export const anna: Collection = {
  info: {
    id: "anna",
    title: "Anna Komnene",
    subtitle: "Ἄννα Κομνηνή · Ἀλεξιάς · the Alexiad",
  },
  groups: [GROUP],
  credits: "Anna Komnene: August Reifferscheid’s Teubner text (1884), from First1KGreek, " +
    '<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, and Elizabeth Dawes’s translation ' +
    "(1928), public domain, from Wikisource; annotation by UDPipe 2’s Ancient Greek model, with lemmas from CLTK’s table " +
    "of Morpheus analyses, checked by hand only where doubtful.",
  works: [
    work({
      slug: "alexiad-prologue",
      abbr: "Alex. Prol.",
      title: "Alexiad, Prologue",
      english: "Why Anna writes",
      summary: "Time sweeps all things into oblivion, and history holds them back. Anna, born in the purple and schooled " +
        "in rhetoric and philosophy, sets out to record her father’s deeds without flattery, takes up the history her " +
        "husband Nikephoros Bryennios left unfinished at his death, and mourns her own misfortunes.",
      levels: [{ name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-1",
      abbr: "Alex. 1",
      title: "Alexiad 1",
      english: "Alexios the general",
      summary: "Alexios’s first commands under three emperors: he takes the Norman rebel Roussel of Bailleul through the " +
        "Turk Tutach, and defeats and captures the rebels Nikephoros Bryennios and Basilakios. In Italy Robert Guiscard " +
        "rises from brigand to duke, takes up the cause of the deposed Michael VII through an impostor, and prepares to " +
        "cross to Illyria; Pope Gregory VII quarrels with Henry IV.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
  ],
};
