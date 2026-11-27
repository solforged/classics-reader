// Builds Iliad 1 and Odyssey 1 into generated/homer/. Run `READER=homer bun run fetch` first.
// Perseus's Greek is the text; each printed word takes the Ancient Greek Dependency Treebank's annotation of the same
// word (alignment.ts). Rows are the Loeb pages of Murray's English (Perseus's "cards"), which name the Greek line
// they open at and begin at sentence starts; within a row the Greek runs in Allen's paragraphs.
import { join } from "node:path";
import { pack as greek } from "../../packs/grc";
import { agdtMorph, readAgdt, type AgdtWord } from "../../packs/grc/build/agdt";
import { lookUpLemmas } from "../../packs/grc/build/lookup";
import { ParadigmBuilder } from "../../packs/grc/build/paradigms";
import { parseExtract } from "../../packs/grc/build/wiktionary";
import type { GreekParadigm } from "../../packs/grc/paradigm";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Analysis, Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { alignLines, segments, type AlignedWord } from "./alignment";
import { LEMMA_FIXES, NO_ENTRY, TAG_PATCHES, untagged } from "./annotation";
import { CACHE, WIKTIONARY } from "./fetch";
import { parseEnglish, parseGreek, type EnglishCard } from "./lib/perseus";
import { site } from "./site";
import { lsjFile, LSJ_PARTS } from "./sources";

const BOOK = 1;
/** Share of tokens whose lemma must have a dictionary entry. */
const MIN_COVERAGE = 0.995;

interface BookSource {
  slug: string;
  /** The abbreviation the exception tables use for the poem. */
  poem: string;
  agdt: string;
  greek: string;
  english: string;
  /** Murray's Iliad file breaks paragraphs with a new line; the Odyssey file wraps its lines. */
  newlines: "paragraphs" | "spaces";
}
const BOOKS: readonly BookSource[] = [
  { slug: "iliad-1", poem: "Il.", agdt: "agdt-iliad.xml", greek: "iliad-greek.xml", english: "iliad-murray.xml", newlines: "paragraphs" },
  { slug: "odyssey-1", poem: "Od.", agdt: "agdt-odyssey.xml", greek: "odyssey-greek.xml", english: "odyssey-murray.xml", newlines: "spaces" },
];
const read = (rel: string) => Bun.file(join(CACHE, rel)).text();

/** Marks that stray into AGDT lemmas: a breathing or reversed comma opening the word, a homograph number closing it. */
const cleanLemma = (lemma: string): string => lemma.replace(/^[\u0313\u0314\u02bd\u02bc\u1fbf\u1ffe\u2018\u2019']+/u, "").replace(/\d+$/u, "").trim();

// ---------------------------------------------------------------------------------------------------------------
// 1. The printed words of each book with their tokens, repaired where AGDT is incomplete.

interface Line {
  n: number;
  text: string;
  words: AlignedWord[];
}
interface BookData {
  source: BookSource;
  lines: Line[];
  cards: number[];
  paragraphs: Set<number>;
  english: EnglishCard[];
}

const usedPatches = new Set<string>();
const usedFixes = new Set<string>();
const counts = { tokens: 0, words: 0, divided: 0, patched: 0 };
const lemmaTokens = new Map<string, number>();

const books: BookData[] = [];
for (const source of BOOKS) {
  const tokens = readAgdt(await read(source.agdt), BOOK);
  const text = parseGreek(await read(source.greek), BOOK);
  const english = parseEnglish(await read(source.english), BOOK, source.newlines);
  if (english.map((card) => card.start).join() !== text.cards.join()) {
    throw new Error(`${source.slug}: Murray's pages (${english.map((c) => c.start).join()}) differ from the Greek's (${text.cards.join()})`);
  }
  const aligned = alignLines(text.lines, tokens, source.slug);
  const lines = text.lines.map((line, i): Line => ({
    n: line.n,
    text: line.text,
    words: aligned[i]!.map((word) => {
      const key = `${source.poem} ${BOOK}.${line.n} ${word.surface}`;
      const patches = TAG_PATCHES[key];
      if (patches) {
        if (patches.length !== word.tokens.length) throw new Error(`${key}: ${patches.length} patches for ${word.tokens.length} tokens`);
        usedPatches.add(key);
      }
      counts.words++;
      if (word.tokens.length > 1) counts.divided++;
      return {
        surface: word.surface,
        tokens: word.tokens.map((token, k): AgdtWord => {
          const patch = patches?.[k];
          if (patch) counts.patched++;
          const patched = { ...token, ...patch };
          if (untagged(patched)) throw new Error(`${key}: ${token.form} (AGDT ${token.at}) has no lemma or tag and no patch`);
          const lemma = cleanLemma(patched.lemma);
          if (lemma in LEMMA_FIXES) usedFixes.add(lemma);
          counts.tokens++;
          lemmaTokens.set(LEMMA_FIXES[lemma] ?? lemma, (lemmaTokens.get(LEMMA_FIXES[lemma] ?? lemma) ?? 0) + 1);
          return { ...patched, lemma: LEMMA_FIXES[lemma] ?? lemma };
        }),
      };
    }),
  }));
  books.push({
    source, lines, cards: text.cards, english,
    paragraphs: new Set(text.lines.filter((line) => line.paragraph).map((line) => line.n)),
  });
}
const unusedPatches = Object.keys(TAG_PATCHES).filter((key) => !usedPatches.has(key));
if (unusedPatches.length) throw new Error(`TAG_PATCHES not found in the text: ${unusedPatches.join(", ")}`);
const unusedFixes = Object.keys(LEMMA_FIXES).filter((lemma) => !usedFixes.has(lemma));
if (unusedFixes.length) throw new Error(`LEMMA_FIXES not found in the annotation: ${unusedFixes.join(", ")}`);

// ---------------------------------------------------------------------------------------------------------------
// 2. Dictionaries: the entries of every lemma the books use.

const { records, glosses, summary: lookupSummary } = await lookUpLemmas({
  lemmaTokens, read, noEntry: NO_ENTRY, minCoverage: MIN_COVERAGE,
  files: { autenrieth: "autenrieth.xml", liddell: "middle-liddell.xml", lsj: lsjFile, lsjParts: LSJ_PARTS },
});

// ---------------------------------------------------------------------------------------------------------------
// 3. Analyses, pieces and rows.

const labelled = new Set<string>();
function analysis(token: AgdtWord, segment?: string): Analysis {
  const morph = agdtMorph(token);
  if (!labelled.has(morph)) {
    greek.describeMorph(morph); // Throws on any word class, feature or value without an English label.
    labelled.add(morph);
  }
  return segment === undefined ? [token.lemma, morph, "e"] : [token.lemma, morph, "e", segment];
}

/**
 * A printed word's analyses: one for each token. A word that AGDT divides (οὐδέ as οὐ + δέ) has one analysis for each
 * of its parts, named by the part's letters.
 */
function wordIds(word: AlignedWord, table: AnalysisTable): number[] {
  const { surface, tokens } = word;
  if (tokens.length === 1) return [table.add(analysis(tokens[0]!))];
  const parts = segments(surface, tokens);
  return tokens.map((token, i) => table.add(analysis(token, parts[i])));
}

const works: Work[] = [];
// A line repeats words (καὶ … καὶ), so each concordance word is marked at its own place.
const concordance = new Concordance(site.sides, { markPosition: true });
const outputs = new Outputs(site.id);
await outputs.reset();
const summaries: string[] = [];
// Inflection tables: Wiktionary's, from the extract kept in data/, with the forms AGDT attests in the books.
const paradigms = new ParadigmBuilder();
for (const { source, lines, cards, paragraphs, english } of books) {
  const table = new AnalysisTable();
  const pieces = lines.map((line): Piece[] => {
    let next = 0;
    return line.text.split(/([\p{L}\p{M}]+)/u).filter(Boolean)
      .map((part) => (/^[\p{L}\p{M}]/u.test(part) ? [part, wordIds(line.words[next++]!, table)] : part));
  });
  const rows: Row[] = cards.map((start, i) => {
    const end = (cards[i + 1] ?? lines.length + 1) - 1;
    const units: SourceUnit[] = [];
    for (let n = start; n <= end; n++) {
      if (!units.length || paragraphs.has(n)) units.push({ key: `hg-${n}`, kind: "stanza", firstLine: n, lines: [] });
      units.at(-1)!.lines.push(pieces[n - 1]!);
    }
    const page = english[i]!;
    const translation: TextUnit[] = page.paragraphs.map((text, p) => ({ key: `mu-${start}-${p}`, kind: "prose", lines: [text] }));
    return { id: `${BOOK}.${start}`, sides: { grc: units, en: translation } };
  });
  const work: Work = { slug: source.slug, rows, analyses: table.list, notes: {} };
  for (const analysis of work.analyses) paradigms.use(analysis);
  for (const line of pieces) {
    for (const piece of line) if (typeof piece !== "string") paradigms.attest(piece[0], piece[1].map((id) => work.analyses[id]!));
  }
  works.push(work);
  await outputs.writeWork(work);
  const stats = concordance.addWork(work.slug, work.rows, work.analyses);
  summaries.push(statsLine(work.slug, work.rows.length, stats));
  summaries.push(`  ${lines.length} lines in ${rows.length} pages and ${units(rows)} Greek paragraphs; Murray ${english.reduce((n, c) => n + c.paragraphs.length, 0)} paragraphs`);
}
function units(rows: readonly Row[]): number {
  return rows.reduce((n, row) => n + (row.sides.grc?.length ?? 0), 0);
}
if (site.works.map((w) => w.slug).join() !== works.map((w) => w.slug).join()) throw new Error("The site lists other works than the books built");

const tables = new Map<string, GreekParadigm[]>();
for (const paradigm of paradigms.build(parseExtract(await Bun.file(WIKTIONARY).text()))) {
  const key = greek.fold(paradigm.lemma);
  tables.set(key, [...tables.get(key) ?? [], paradigm]);
}
const tableCount = (source: GreekParadigm["source"]) => [...tables.values()].flat().filter((p) => p.source === source).length;

await outputs.writeShards("lex", records);
await outputs.writeShards("para", tables);
await concordance.write(outputs, (lemma) => glosses.get(lemma) ?? "");
for (const line of summaries) console.log(line);
console.log(`inflection tables: ${tableCount("wiktionary")} from Wiktionary, ${tableCount("edition")} of attested forms only`);
console.log(`tokens: ${counts.tokens} in ${counts.words} printed words (${counts.divided} divided by AGDT: one analysis per part), ${counts.patched} patched`);
console.log(`labelled morphologies: ${labelled.size}; concordance lemmas: ${concordance.size}`);
for (const line of lookupSummary) console.log(line);
