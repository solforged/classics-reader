// Builds the 45 victory odes into generated/pindar/. Run `READER=pindar bun run fetch` first.
// Perseus's Greek is the text; each printed word takes GLAUx's annotation of the same word (alignment.ts). Each row is
// a strophe, antistrophe or epode of the Greek, beside the passages of Svarlien's English that fall in it.
import { join } from "node:path";
import { pack as greek } from "../../packs/grc";
import { agdtMorph, type AgdtWord } from "../../packs/grc/build/agdt";
import { readGlaux, type GlauxWord } from "../../packs/grc/build/glaux";
import { lookUpLemmas } from "../../packs/grc/build/lookup";
import { ParadigmBuilder } from "../../packs/grc/build/paradigms";
import { parseExtract } from "../../packs/grc/build/wiktionary";
import type { GreekParadigm } from "../../packs/grc/paradigm";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Analysis, Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { align, crasis, segments, type AlignedWord } from "./alignment";
import { LEMMA_FIXES, NO_ENTRY, TAG_PATCHES, TEXT_FIXES, untagged, VARIANTS } from "./annotation";
import { CACHE, WIKTIONARY } from "./fetch";
import { parseEnglish, parseGreek, type EnglishPassage, type GreekLine, type Ode, type SpanKind } from "./lib/perseus";
import { site } from "./site";
import { BOOKS, englishFile, glauxFile, greekFile, lsjFile, LSJ_PARTS, type Book } from "./sources";

/** Share of tokens whose lemma must have a dictionary entry. */
const MIN_COVERAGE = 0.99;
const read = (rel: string) => Bun.file(join(CACHE, rel)).text();

// ---------------------------------------------------------------------------------------------------------------
// 1. The text: each ode's lines, repaired (annotation.ts TEXT_FIXES), cut into printed words, checked against the
// English's strophes.

/** A printed line: its text, and the kind (printed, supplied, deleted) of each of its characters. */
interface Text {
  chars: string[];
  kinds: SpanKind[];
}

const usedTextFixes = new Set<string>();
function lineText(line: GreekLine, cite: string): Text {
  const chars: string[] = [];
  const kinds: SpanKind[] = [];
  for (const span of line.spans) for (const c of span.text) { chars.push(c); kinds.push(span.kind); }
  for (const [from, to] of TEXT_FIXES[cite] ?? []) {
    const text = chars.join("");
    const at = text.indexOf(from);
    if (at < 0 || text.indexOf(from, at + 1) >= 0) throw new Error(`${cite}: "${from}" is not in the line once: ${text}`);
    const a = [...from];
    const b = [...to];
    const start = [...text.slice(0, at)].length;
    let prefix = 0;
    while (prefix < a.length && prefix < b.length && a[prefix] === b[prefix]) prefix++;
    let suffix = 0;
    while (suffix < a.length - prefix && suffix < b.length - prefix && a.at(-1 - suffix) === b.at(-1 - suffix)) suffix++;
    const kind = kinds[start + prefix] ?? kinds[start + prefix - 1] ?? "text";
    const inserted = b.slice(prefix, b.length - suffix);
    chars.splice(start + prefix, a.length - prefix - suffix, ...inserted);
    kinds.splice(start + prefix, a.length - prefix - suffix, ...inserted.map(() => kind));
    usedTextFixes.add(cite);
  }
  return { chars, kinds };
}

interface Word {
  surface: string;
  /** "P. 2.82": the line's citation. */
  at: string;
  /** The editor supplied the word, or part of it. */
  supplied: boolean;
}
/** A line's pieces before analysis: plain text, or a printed word by its index in the book's words. */
type Part = string | number;
interface Line {
  n: number;
  parts: Part[];
}

const WORD = /[\p{L}\p{M}]+/gu;

/** Cuts a line into text and words, adding its words to `words`. A word the editor deleted is printed in brackets. */
function cut({ chars, kinds }: Text, at: string, words: Word[]): Part[] {
  const text = chars.join("");
  const parts: Part[] = [];
  let last = 0;
  // The regex counts UTF-16 units, the kinds code points.
  const index = (u: number) => [...text.slice(0, u)].length;
  for (const match of text.matchAll(WORD)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const from = index(match.index);
    const own = kinds.slice(from, from + [...match[0]].length);
    if (own.every((k) => k === "deleted")) parts.push(`[${match[0]}]`);
    else if (own.some((k) => k === "deleted")) throw new Error(`${at}: ${match[0]} is partly deleted`);
    else {
      parts.push(words.length);
      words.push({ surface: match[0], at, supplied: own.some((k) => k === "supplied") });
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  const odd = text.replace(/[\p{L}\p{M} ,.;·:!?—]/gu, "");
  if (odd) throw new Error(`${at}: unexpected characters ${JSON.stringify(odd)} in ${text}`);
  return parts;
}

/** The Greek and the English agree strophe by strophe, and each English passage lies in its strophe's lines. */
function checkStrophes(book: Book, ode: Ode<GreekLine>, english: Ode<EnglishPassage> | undefined): void {
  const what = `${book.abbr} ${ode.n}`;
  if (!english || english.n !== ode.n) throw new Error(`${what}: no English ode`);
  if (english.strophes.length !== ode.strophes.length) throw new Error(`${what}: ${ode.strophes.length} strophes, Svarlien ${english.strophes.length}`);
  ode.strophes.forEach((strophe, i) => {
    const other = english.strophes[i]!;
    if (other.kind !== strophe.kind || (other.n !== strophe.n && !Number.isNaN(other.n))) {
      throw new Error(`${what}: ${strophe.kind} ${strophe.n} is ${other.kind} ${other.n} in the English`);
    }
    const first = strophe.items[0]!.n;
    const last = strophe.items.at(-1)!.n;
    for (const passage of other.items) {
      if (passage.n < first || passage.n > last) throw new Error(`${what}: English passage ${passage.n} outside ${strophe.kind} ${strophe.n} (${first}–${last})`);
    }
  });
}

interface BookData {
  book: Book;
  odes: { greek: Ode<Line>; english: Ode<EnglishPassage> }[];
  words: Word[];
  aligned: AlignedWord[];
}

const usedVariants = new Set<string>();
const books: BookData[] = [];
for (const book of BOOKS) {
  const greekOdes = parseGreek(await read(greekFile(book)), book.name);
  const englishOdes = parseEnglish(await read(englishFile(book)), book.name);
  if (englishOdes.length !== greekOdes.length) throw new Error(`${book.name}: ${greekOdes.length} odes, Svarlien ${englishOdes.length}`);
  const words: Word[] = [];
  const odes = greekOdes.map((ode, i) => {
    checkStrophes(book, ode, englishOdes[i]);
    const strophes = ode.strophes.map((strophe) => ({
      ...strophe,
      items: strophe.items.map((line): Line => {
        const at = `${book.abbr} ${ode.n}.${line.n}`;
        return { n: line.n, parts: cut(lineText(line, at), at, words) };
      }),
    }));
    return { greek: { n: ode.n, strophes }, english: englishOdes[i]! };
  });
  const tokens = readGlaux(await read(glauxFile(book)));
  const aligned = align(words, tokens, (at, surface, token) => {
    const key = `${at} ${surface}`;
    if (VARIANTS[key] !== token.form) return false;
    usedVariants.add(key);
    return true;
  });
  books.push({ book, odes, words, aligned });
}
const unusedTextFixes = Object.keys(TEXT_FIXES).filter((cite) => !usedTextFixes.has(cite));
if (unusedTextFixes.length) throw new Error(`TEXT_FIXES not used: ${unusedTextFixes.join(", ")}`);
const unusedVariants = Object.keys(VARIANTS).filter((key) => !usedVariants.has(key));
if (unusedVariants.length) throw new Error(`VARIANTS not used: ${unusedVariants.join(", ")}`);

// ---------------------------------------------------------------------------------------------------------------
// 2. The tokens of each word, repaired where GLAUx is incomplete or wrong.

const usedPatches = new Set<string>();
const usedFixes = new Set<string>();
const counts = { tokens: 0, words: 0, divided: 0, crasis: 0, patched: 0 };
const lemmaTokens = new Map<string, number>();
/** Each book's words' repaired tokens, by word index. */
const repaired = new Map<Book, AgdtWord[][]>();
for (const { book, words, aligned } of books) {
  repaired.set(book, aligned.map(({ surface, tokens }, i) => {
    const key = `${words[i]!.at} ${surface}`;
    const patches = TAG_PATCHES[key];
    if (patches) {
      if (patches.length !== tokens.length) throw new Error(`${key}: ${patches.length} patches for ${tokens.length} tokens`);
      usedPatches.add(key);
    }
    counts.words++;
    if (tokens.length > 1) counts.divided++;
    if (tokens.some(crasis)) counts.crasis++;
    return tokens.map((token: GlauxWord, k): AgdtWord => {
      const patch = patches?.[k];
      if (patch) counts.patched++;
      const patched = { ...token, ...patch };
      if (untagged(patched)) throw new Error(`${key}: ${token.form} (GLAUx ${token.at}) has no lemma or tag and no patch`);
      const lemma = LEMMA_FIXES[patched.lemma] ?? patched.lemma;
      if (patched.lemma in LEMMA_FIXES) usedFixes.add(patched.lemma);
      counts.tokens++;
      lemmaTokens.set(lemma, (lemmaTokens.get(lemma) ?? 0) + 1);
      return { at: patched.at, form: patched.form, lemma, postag: patched.postag, relation: patched.relation };
    });
  }));
}
const unusedPatches = Object.keys(TAG_PATCHES).filter((key) => !usedPatches.has(key));
if (unusedPatches.length) throw new Error(`TAG_PATCHES not found in the text: ${unusedPatches.join(", ")}`);
const unusedFixes = Object.keys(LEMMA_FIXES).filter((lemma) => !usedFixes.has(lemma));
if (unusedFixes.length) throw new Error(`LEMMA_FIXES not found in the annotation: ${unusedFixes.join(", ")}`);

// ---------------------------------------------------------------------------------------------------------------
// 3. Dictionaries: the entries of every lemma the odes use.

const { records, glosses, summary: lookupSummary } = await lookUpLemmas({
  lemmaTokens, read, noEntry: NO_ENTRY, minCoverage: MIN_COVERAGE, names: true,
  files: { liddell: "middle-liddell.xml", lsj: lsjFile, lsjParts: LSJ_PARTS },
});

// ---------------------------------------------------------------------------------------------------------------
// 4. Analyses, pieces and rows: one work per ode.

const labelled = new Set<string>();
function analysis(token: AgdtWord, segment?: string): Analysis {
  const morph = agdtMorph(token);
  if (!labelled.has(morph)) {
    greek.describeMorph(morph); // Throws on any word class, feature or value without an English label.
    labelled.add(morph);
  }
  return segment === undefined ? [token.lemma, morph, "e"] : [token.lemma, morph, "e", segment];
}

const KIND_KEY: Readonly<Record<string, string>> = { "str.": "s", "ant.": "a", "epode": "e" };
const works: Work[] = [];
// A line repeats words (καὶ … καὶ), so each concordance word is marked at its own place.
const concordance = new Concordance(site.sides, { markPosition: true });
const outputs = new Outputs(site.id);
await outputs.reset();
const summaries: string[] = [];
let noteCount = 0;
// Inflection tables: Wiktionary's, from the extract kept in data/, with the forms GLAUx attests in the odes.
const paradigms = new ParadigmBuilder();
for (const { book, odes, words, aligned } of books) {
  const tokensOf = repaired.get(book)!;
  for (const { greek: ode, english } of odes) {
    const slug = `${book.name.toLowerCase()}-${ode.n}`;
    const table = new AnalysisTable();
    const piece = (part: Part): Piece => {
      if (typeof part === "string") return part;
      const word = words[part]!;
      const tokens = tokensOf[part]!;
      const parts = tokens.length > 1 ? segments(word.surface, aligned[part]!.tokens) : [undefined];
      const ids = tokens.map((token, i) => table.add(analysis(token, parts[i])));
      return word.supplied ? [word.surface, ids, 1] : [word.surface, ids];
    };
    const notes: Record<string, string> = {};
    const rows: Row[] = ode.strophes.map((strophe, i): Row => {
      const first = strophe.items[0]!.n;
      const lines = strophe.items.map((line) => line.parts.map(piece));
      const passages = english.strophes[i]!.items;
      const keys: string[] = [];
      for (const passage of passages) {
        passage.notes.forEach((note, k) => {
          const key = `sv-${passage.n}-${k + 1}`;
          notes[key] = note;
          keys.push(key);
        });
      }
      noteCount += keys.length;
      const unit: TextUnit = { key: `sv-${first}`, kind: "prose", lines: passages.map((p) => p.text), ...(keys.length ? { notes: keys } : {}) };
      const source: SourceUnit = { key: `${KIND_KEY[strophe.kind]}${strophe.n}-${first}`, kind: "stanza", firstLine: first, lines };
      return { id: `${ode.n}.${first}`, sides: { grc: [source], en: [unit] } };
    });
    const work: Work = { slug, rows, analyses: table.list, notes };
    for (const a of work.analyses) paradigms.use(a);
    for (const row of rows) {
      for (const line of (row.sides.grc as SourceUnit[])[0]!.lines) {
        for (const p of line) if (typeof p !== "string") paradigms.attest(p[0], p[1].map((id) => work.analyses[id]!));
      }
    }
    works.push(work);
    await outputs.writeWork(work);
    const stats = concordance.addWork(work.slug, work.rows, work.analyses);
    summaries.push(statsLine(work.slug, work.rows.length, stats));
  }
}
if (site.works.map((w) => w.slug).join() !== works.map((w) => w.slug).join()) throw new Error("The site lists other works than the odes built");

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
console.log(`tokens: ${counts.tokens} in ${counts.words} printed words (${counts.divided} divided by GLAUx, ${counts.crasis} of them crases), ` +
  `${counts.patched} patched; Svarlien's notes: ${noteCount}`);
console.log(`labelled morphologies: ${labelled.size}; concordance lemmas: ${concordance.size}`);
for (const line of lookupSummary) console.log(line);
