// Anna Komnene: the Alexiad, her history of her father Alexios I's reign, so far its prologue and first eight books, in
// Greek (Reifferscheid's Teubner text as First1KGreek gives it, tagged by UDPipe) and Dawes's English, one chapter per row. A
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
    work({
      slug: "alexiad-2",
      abbr: "Alex. 2",
      title: "Alexiad 2",
      english: "The Komnenoi take the throne",
      summary: "Threatened by Nikephoros III’s ministers Borilos and Germanos, Alexios and his brother Isaac flee " +
        "Constantinople and join the army. The Doukai and George Palaiologos come over to them, Alexios is acclaimed " +
        "emperor and Melissenos bought off; the rebels enter the city by the Charisian gate, the troops sack it, and " +
        "Botaneiates abdicates to become a monk (1081).",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-3",
      abbr: "Alex. 3",
      title: "Alexiad 3",
      english: "The new emperor",
      summary: "Alexios’s first months: the empress Maria and Eirene Doukaina’s coronation, the penance for the sack " +
        "of the city, new titles for Isaac and Melissenos, and the government left to his mother Anna Dalassene by " +
        "chrysobull. Anna describes her parents; Alexios faces the Turks in Asia and Robert’s armament, and Robert’s " +
        "fleet is wrecked crossing to Illyria.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-4",
      abbr: "Alex. 4",
      title: "Alexiad 4",
      english: "Dyrrachium",
      summary: "Robert besieges Dyrrachium, held by George Palaiologos; the Venetian fleet defeats his ships. Alexios " +
        "marches to relieve the city and gives battle in October 1081: the Varangians break, the Normans rout the " +
        "army, and Alexios escapes alone through the enemy.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-5",
      abbr: "Alex. 5",
      title: "Alexiad 5",
      english: "Bohemond and Italos",
      summary: "Dyrrachium falls to Robert. Alexios pays for a new army with the churches’ treasure and sets Henry IV " +
        "of Germany against Robert, who goes home and leaves the war to Bohemond; Bohemond beats Alexios twice before " +
        "Alexios outwits him at Larissa (1083). Back in the city, the philosopher John Italos is tried for heresy.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-6",
      abbr: "Alex. 6",
      title: "Alexiad 6",
      english: "Robert’s death and the Turks",
      summary: "Kastoria is retaken and the Paulicians of Philippopolis are broken. Robert crosses again and dies on " +
        "Kephalonia (1085); Anna tells of her own birth. In Asia the emir Suleiman’s death leaves Nicaea to Abul-Kasim, " +
        "and Alexios deals with the sultan and his satraps, until the Scythians come down from the Danube.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-7",
      abbr: "Alex. 7",
      title: "Alexiad 7",
      english: "The Scythian war",
      summary: "The Scythians, the Patzinaks, cross the Danube; Alexios attacks them at Dristra and is routed (1087). " +
        "The Cumans join the war, Tzachas of Smyrna builds a fleet against the empire, and Alexios spends winter and " +
        "spring fighting the Scythians across Thrace.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
    work({
      slug: "alexiad-8",
      abbr: "Alex. 8",
      title: "Alexiad 8",
      english: "Levounion",
      summary: "Alexios surprises the Scythians at Choirobakchoi, wins the Cumans to his side and destroys the " +
        "Scythian nation at Levounion (April 1091). Then plots: Ariebes and Hubertopoulos conspire, his nephew John is " +
        "accused of rebellion, and Theodore Gabras tries to take back his son.",
      levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }],
    }),
  ],
};
