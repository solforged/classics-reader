// Builds the Greek New Testament edition into generated/greeknt/. Run `READER=greeknt bun run fetch` first.
//
// The Greek is Tischendorf's eighth edition with the lemmas and Robinson's tags of Sandborg-Petersen's digital text
// (lib/tischendorf.ts, packs/grc/build/robinson.ts), one work per book and one row per King James verse (alignment.ts).
// Tischendorf's paragraphs open with ¶. Each lemma's dictionary record holds the entries of Dodson's lexicon that its
// words' Strong's numbers name, then the Middle Liddell's and the LSJ's (packs/grc/build/lookup.ts); the inflection
// tables come from Wiktionary, as in the Ancient Greek reader.
import { join } from "node:path";
import type { Article } from "../../src/lib/dict";
import { pack as greek } from "../../packs/grc";
import { DodsonLexicon } from "../../packs/grc/build/equivalents";
import { lookUpLemmas } from "../../packs/grc/build/lookup";
import { ParadigmBuilder } from "../../packs/grc/build/paradigms";
import { robinsonMorph } from "../../packs/grc/build/robinson";
import { parseExtract } from "../../packs/grc/build/wiktionary";
import type { GreekParadigm } from "../../packs/grc/paradigm";
import { AnalysisTable } from "../../scripts/core/analyses";
import { parseKjvNt } from "../../scripts/core/kjv";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Row, TextUnit, Work } from "../../scripts/core/types";
import { LSJ_PARTS, lsjFile } from "../greek/sources";
import { JOINED, OMITTED, RENUMBER, RENUMBERED } from "./alignment";
import { NO_ENTRY } from "./annotation";
import { BOOKS } from "./books";
import { CACHE, GREEK_CACHE, readWiktionary } from "./fetch";
import { readBook, versePieces, type TischWord } from "./lib/tischendorf";
import { site } from "./site";
import { tischendorfFile } from "./sources";

/** Share of tokens other than names whose lemma must have a dictionary entry. */
const MIN_COVERAGE = 0.999;

const read = (rel: string) => Bun.file(join(CACHE, rel)).text();
const kjvSource = await read("kjv.txt");
const dodson = new DodsonLexicon(await read("dodson.xml"));

const INTRO = [
  "Constantin von Tischendorf found the Codex Sinaiticus, the oldest complete manuscript of the New Testament, at St " +
    "Catherine’s Monastery on Mount Sinai, and gave it great weight in the eighth edition of his <i>Novum Testamentum " +
    "Graece</i> (Leipzig, 1869–72). The Greek here is that edition as Ulrik Sandborg-Petersen published it digitally, " +
    "each word with its lemma and its grammar after Maurice A. Robinson’s analysis. The paragraphs are Tischendorf’s.",
  "The English is the King James Version (1611), which translates the Greek of the sixteenth-century printed editions; " +
    "the two differ in wording, and now and then in what a verse holds. Rows are the King James verses.",
];

const labelled = new Set<string>();
/** Lemma → tokens; lemma → Strong's number → tokens. */
const lemmaTokens = new Map<string, number>();
const strongs = new Map<string, Map<number, number>>();
const paradigms = new ParadigmBuilder();
const usedRenumber = new Set<string>();
const works: Work[] = [];

for (const book of BOOKS) {
  const words = readBook(await read(tischendorfFile(book.file)), book.file);
  const analyses = new AnalysisTable();
  const analyze = (word: TischWord, form: string): number => {
    const morph = robinsonMorph(word.tag, word.lemma);
    if (!labelled.has(morph)) {
      greek.describeMorph(morph); // Throws on any word class, feature or value without an English label.
      labelled.add(morph);
    }
    lemmaTokens.set(word.lemma, (lemmaTokens.get(word.lemma) ?? 0) + 1);
    const numbers = strongs.get(word.lemma) ?? new Map<number, number>();
    numbers.set(word.strong, (numbers.get(word.strong) ?? 0) + 1);
    strongs.set(word.lemma, numbers);
    const analysis: [string, string, "e"] = [word.lemma, morph, "e"];
    paradigms.use(analysis);
    paradigms.attest(form, [analysis]);
    return analyses.add(analysis);
  };

  // Each Tischendorf verse's words, under the King James row it stands in.
  const greekRows = new Map<string, TischWord[]>();
  for (const word of words) {
    const verse = `${word.chapter}.${word.verse}`;
    const at = `${book.code} ${verse}`;
    if (Object.hasOwn(RENUMBER, at)) usedRenumber.add(at);
    const id = RENUMBER[at] ?? verse;
    greekRows.set(id, [...greekRows.get(id) ?? [], word]);
  }

  const kjv = parseKjvNt(kjvSource, book.code);
  const rows: Row[] = [];
  const omitted: string[] = [];
  for (const verse of kjv) {
    const id = `${verse.chapter}.${verse.verse}`;
    const english: TextUnit = { key: `kjv-${verse.chapter}-${verse.verse}`, kind: "prose", lines: [verse.text] };
    const tokens = greekRows.get(id);
    greekRows.delete(id);
    if (JOINED.includes(`${book.code} ${id}`)) {
      const before = rows.at(-1);
      if (!before || tokens) throw new Error(`${book.code} ${id} is joined to the verse before but stands alone`);
      (before.sides.en as TextUnit[]).push(english);
      continue;
    }
    if (!tokens) omitted.push(id);
    rows.push({
      id,
      sides: {
        grc: tokens ? [{ key: `grc-${verse.chapter}-${verse.verse}`, kind: "prose", lines: [versePieces(tokens, analyze)] }] : [],
        en: [english],
      },
      ...tokens?.[0]?.opens ? {} : { continues: true as const },
    });
  }
  if (greekRows.size) throw new Error(`${book.code} verses without a King James row: ${[...greekRows.keys()].join(", ")}`);
  const expected = OMITTED[book.code] ?? [];
  if (omitted.join() !== expected.join()) {
    throw new Error(`${book.code} lacks ${omitted.join(", ") || "no verse"}; OMITTED lists ${expected.join(", ") || "none"}`);
  }

  const notes = [
    ...expected.length
      ? [`Tischendorf’s text leaves out ${expected.length === 1 ? "verse" : "verses"} ` +
        `${new Intl.ListFormat("en").format(expected.map((id) => id.replace(".", ":")))}, which the King James Version ` +
        "translates; there the English stands alone."]
      : [],
    ...RENUMBERED[book.code] ? [RENUMBERED[book.code]!] : [],
  ];
  works.push({
    slug: book.slug, rows, analyses: analyses.list, notes: {},
    intro: notes.length ? [INTRO[0]!, `${INTRO[1]} ${notes.join(" ")}`] : INTRO,
  });
}
if (works.map((work) => work.slug).join() !== site.works.map((work) => work.slug).join()) {
  throw new Error("The site lists other works than the books");
}
const unusedRenumber = Object.keys(RENUMBER).filter((at) => !usedRenumber.has(at));
if (unusedRenumber.length) throw new Error(`Renumbered verses that no verse used: ${unusedRenumber.join(", ")}`);

// Dodson's entries for the Strong's numbers each lemma's words carry, the most frequent first.
const own = new Map<string, { entries: Record<string, Article[]>; gloss: string }>();
for (const [lemma, numbers] of strongs) {
  const found = [...numbers].sort((a, b) => b[1] - a[1]).flatMap(([strong]) => dodson.entries(strong));
  if (!found.length) continue;
  const glosses = [...new Set(found.map((entry) => entry.gloss))];
  own.set(lemma, { entries: { dodson: found.map((entry) => entry.article) }, gloss: glosses.join("; ") });
}
const { records, glosses, summary } = await lookUpLemmas({
  lemmaTokens, read: (rel) => Bun.file(join(GREEK_CACHE, rel)).text(), homeric: new Set(), noEntry: NO_ENTRY,
  minCoverage: MIN_COVERAGE, names: true, own,
  files: { liddell: "middle-liddell.xml", lsj: lsjFile, lsjParts: LSJ_PARTS },
});

const tables = new Map<string, GreekParadigm[]>();
for (const paradigm of paradigms.build(parseExtract(await readWiktionary()))) {
  const key = greek.fold(paradigm.lemma);
  tables.set(key, [...tables.get(key) ?? [], paradigm]);
}
const tableCount = (source: GreekParadigm["source"]) => [...tables.values()].flat().filter((p) => p.source === source).length;

const outputs = new Outputs(site.id);
await outputs.reset();
// A verse repeats words (καὶ … καὶ), so each concordance word is marked at its own place.
const concordance = new Concordance(site.sides, { markPosition: true });
for (const work of works) {
  await outputs.writeWork(work);
  console.log(statsLine(work.slug, work.rows.length, concordance.addWork(work.slug, work.rows, work.analyses)));
}
await outputs.writeShards("lex", records);
await outputs.writeShards("para", tables);
await concordance.write(outputs, (lemma) => glosses.get(lemma) ?? "");
for (const line of summary) console.log(line);
console.log(`Dodson entries: ${own.size} lemmas; inflection tables: ${tableCount("wiktionary")} from Wiktionary, ` +
  `${tableCount("edition")} of attested forms only; labelled morphologies: ${labelled.size}; ` +
  `concordance lemmas: ${concordance.size}; verses Tischendorf leaves out: ${Object.values(OMITTED).flat().length}`);
