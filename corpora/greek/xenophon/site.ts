// Xenophon: the Anabasis, all seven books, in Greek (E. C. Marchant's Oxford text as Perseus gives it, with GLAUx's
// annotation of the same words) and Carleton L. Brownson's English, one section per row. A collection of the Ancient
// Greek reader (corpora/greek/site.ts).
import type { Collection, WorkInfo } from "../../../src/sites/types";

/** Each book: a title for what it tells, and a summary. */
const BOOKS: readonly (readonly [string, string])[] = [
  ["The march up country", "Cyrus gathers Greek mercenaries on pretexts and leads them inland against his brother, King " +
    "Artaxerxes: through Asia Minor and the Cilician Gates, across the Euphrates, to the battle of Cunaxa, where Cyrus " +
    "falls. Xenophon’s portrait of him."],
  ["The generals betrayed", "The Greeks have won the battle and lost their cause. Ariaeus goes over to the King; " +
    "Tissaphernes leads them north under a truce, seizes Clearchus and the other generals at a parley and has them " +
    "killed. Their portraits."],
  ["Xenophon takes command", "Xenophon’s dream; he rouses the leaderless army and is chosen a general. The retreat up " +
    "the Tigris under Tissaphernes’ attacks: slingers and horsemen are raised, the square is re-formed, and the way " +
    "north lies through the Carduchian mountains."],
  ["The sea! The sea!", "Through the Carduchians and across the Centrites into Armenia; snow, hunger and the villages " +
    "under the ground; the Taochians and the Chalybes. From Mount Theches the army sees the sea, and at Trapezus it " +
    "holds games."],
  ["Along the Black Sea", "From Trapezus by land and sea to Cerasus and Cotyora: Xenophon’s shrine to Artemis at " +
    "Scillus, the Mossynoeci, his plan to found a city, and his defence of his command before the army."],
  ["The army divided", "Cheirisophus is made sole commander; at Heraclea the army splits by its cities, and the " +
    "Arcadians, beset in Thrace, are saved by Xenophon. Reunited at Calpe Harbour, the army waits on the sacrifices " +
    "and meets the Spartan Cleander."],
  ["Byzantium and Seuthes", "The army all but sacks Byzantium, then serves the Thracian prince Seuthes, who keeps back " +
    "its pay, until Sparta hires it for war against Tissaphernes and Xenophon hands it over at Pergamum."],
];

export const xenophon: Collection = {
  info: {
    id: "xenophon",
    title: "Xenophon",
    subtitle: "Ξενοφῶν · Κύρου Ἀνάβασις · the Anabasis",
    notes: { credit: "Carleton L. Brownson’s note to his translation (Loeb Classical Library, 1921–1922), via the Perseus Digital Library.", introLabel: "About this book" },
  },
  groups: ["Anabasis"],
  credits: "Xenophon: E. C. Marchant’s Oxford text (1904) and Carleton L. Brownson’s Loeb translation (1921–1922), public " +
    'domain, via the Perseus Digital Library; annotation from GLAUx 2.1, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  works: BOOKS.map(([english, summary], i): WorkInfo => ({
    slug: `anabasis-${i + 1}`,
    abbr: `Xen. Anab. ${i + 1}`,
    title: `Anabasis ${i + 1}`,
    english,
    summary,
    collection: "xenophon",
    group: "Anabasis",
    levels: [{ name: "Book" }, { name: "Chapter", list: true, opening: true }, { name: "Section" }],
    paragraphMarks: true,
    sources: {
      grc: "E. C. Marchant, Oxford Classical Texts (1904); annotation: GLAUx 2.1, by its tagger (CC BY-SA 4.0)",
      en: "Carleton L. Brownson, Loeb Classical Library (1921–1922)",
    },
  })),
};
