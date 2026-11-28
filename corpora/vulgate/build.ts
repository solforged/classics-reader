// Builds the Vulgate Reader into generated/vulgate/. Run `READER=vulgate bun run fetch` first.
// The Vulgate New Testament from the PROIEL treebank, a row per verse of the Douay-Rheims; the verses the treebank
// lacks are the Clementine's, as tools/tag.ts tagged them (scripts/core/proiel-bible.ts).
import { join } from "node:path";
import { pack } from "../../packs/lat";
import { fold } from "../../packs/lat/spelling";
import { buildBibleReader, type SupplementToken } from "../../scripts/core/proiel-bible";
import { Wiktionary } from "../../scripts/core/wiktionary";
import { JOINED, PARTIAL, RENUMBER } from "./alignment";
import { BOOKS, type Group } from "./books";
import { CACHE, clementineVerses, WIKTIONARY } from "./fetch";
import { lemmaOf, RULES } from "./latin";
import { clementineText, parseVpl } from "./lib/vpl";
import { site } from "./site";
import { CLEMENTINE, DOUAY } from "./sources";

const read = (rel: string) => Bun.file(join(CACHE, rel)).text();

const TREEBANK = "The Latin is the treebank PROIEL’s, which gives each word its lemma and grammar, reviewed by a " +
  "second annotator, and for many words the Greek word it translates. Its text is the electronic Vulgate of the Bible " +
  "Foundation and On-Line Book Initiative, as Perseus published it, without punctuation and with capitals only for " +
  "names and for God.";
const INTRO: Readonly<Record<Group, string>> = {
  "Gospels": "Jerome revised the Old Latin Gospels against the Greek in Rome in 383–384, at the request of Pope " +
    "Damasus; his revision became the Gospels of the Vulgate, the Bible of the Latin Church for a thousand years.",
  "Acts": "The Acts of the Vulgate, like the rest of its New Testament after the Gospels, is not Jerome’s but a lighter " +
    "revision of the Old Latin made about his time, perhaps by Rufinus the Syrian.",
  "Epistles of Paul": "The Epistles of the Vulgate are not Jerome’s but a revision of the Old Latin made about his " +
    "time, perhaps by Rufinus the Syrian; the Latin Church counted Hebrews among the letters of Paul.",
  "Catholic Epistles": "The Catholic Epistles, the letters to the whole Church, are in the Vulgate a revision of the " +
    "Old Latin made about Jerome’s time, perhaps by Rufinus the Syrian.",
  "Apocalypse": "The Apocalypse of the Vulgate is a revision of the Old Latin made about Jerome’s time, perhaps by " +
    "Rufinus the Syrian.",
};
const ENGLISH = "The English is the Douay-Rheims, the New Testament the English College at Rheims translated from the " +
  "Vulgate in 1582, as Bishop Challoner revised it (1749–52), in the American edition of 1899. Rows are its verses; " +
  "where it divides a verse otherwise than the treebank, two verses share a row.";

const douay = parseVpl(await read(DOUAY));
const clementine = parseVpl(await read(CLEMENTINE));
/** The tagged Clementine verses by PROIEL book code and row, each checked against the Clementine's text. */
const supplement = new Map<string, Map<string, readonly SupplementToken[]>>();
for (const verse of await clementineVerses()) {
  const book = BOOKS.find((b) => b.code === verse.book);
  const [chapter, number] = verse.id.split(".").map(Number);
  const source = clementine.get(book?.ebible ?? "")?.find((v) => v.chapter === chapter && v.verse === number);
  if (!book || !source || clementineText(source.text) !== verse.text) throw new Error(`${verse.book} ${verse.id} is not the Clementine's verse`);
  const verses = supplement.get(book.code) ?? new Map<string, readonly SupplementToken[]>();
  verses.set(verse.id, verse.tokens);
  supplement.set(book.code, verses);
}

const wiktionary = new Wiktionary(await Bun.file(WIKTIONARY).text(), { fold, lemmasOnly: true });

await buildBibleReader({
  site, pack, side: "la",
  books: BOOKS.map(({ slug, code, group }) => ({ slug, code, intro: [`${INTRO[group]} ${TREEBANK}`, ENGLISH] })),
  read,
  files: { treebank: "proiel/latin-nt.xml", greek: "proiel/greek-nt.xml", dodson: "dodson.xml" },
  english: {
    key: "dr",
    verses: (code) => {
      const verses = douay.get(BOOKS.find((book) => book.code === code)?.ebible ?? "");
      if (!verses) throw new Error(`The Douay-Rheims has no ${code}`);
      return verses;
    },
  },
  rules: RULES,
  lemma: (lemma) => lemmaOf(lemma, (key) => wiktionary.has(key)),
  wiktionary,
  renumber: RENUMBER,
  joined: JOINED,
  lacunae: {},
  partial: PARTIAL,
  supplement: {
    verses: (code) => supplement.get(code) ?? new Map(),
    note: (verses) => `The treebank lacks ${verses.length === 1 && !verses[0]!.includes("–") ? "verse" : "verses"} ` +
      `${verses.join(", ")}, or holds only part of ${verses.length === 1 ? "it" : "them"}. There the Latin is the ` +
      "Clementine Vulgate of 1592, the Catholic Church’s text until 1979 and the one the Douay-Rheims translates, " +
      "printed with its punctuation but in the treebank’s letters (i for j, ae for æ). Its lemmas and grammar are " +
      "UDPipe’s, a tagger trained on PROIEL’s Latin, reviewed by a language model in every word the tagging flagged " +
      "and in a random sample of 1,000 of its words. 65 of the sample were wrong, most in a case or gender the sentence " +
      "settles; the review corrected what it found, and about one word in twenty of the rest may still be wrong.",
  },
  minCoverage: 0.99,
});
