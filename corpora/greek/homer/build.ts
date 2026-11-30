// Builds Homer's works for the Ancient Greek reader (corpora/greek/build.ts): the books of the Iliad and the Odyssey
// that site.ts lists. Perseus's Greek is the text; each printed word takes GLAUx's annotation of the same word
// (lib/glaux.ts align), repaired where annotation.ts says. Rows are the Loeb pages of Murray's English (Perseus's
// "cards"), which name the Greek line they open at and begin at sentence starts; within a row the Greek runs in Allen's
// (or Murray's) paragraphs.
import { readGlaux, type GlauxWord } from "../../../packs/grc/build/glaux";
import { AnalysisTable } from "../../../scripts/core/analyses";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import { analysis, cached, countLemma, type CollectionBuild } from "../common";
import { align, segments, type AlignedWord } from "../lib/glaux";
import { CLASS_FIXES, LEMMA_FIXES, MISSING, NO_ENTRY, TAG_PATCHES, TOKEN_FIXES, untagged } from "./annotation";
import { parseEnglish, parseGreek } from "./lib/perseus";
import { homer } from "./site";

export interface Poem {
  /** The poem's name in work slugs and cache paths. */
  name: "iliad" | "odyssey";
  /** The abbreviation that keys annotation.ts. */
  abbr: "Il." | "Od.";
  /** Murray's Iliad file breaks paragraphs with a new line; the Odyssey file wraps its lines. */
  newlines: "paragraphs" | "spaces";
}
export const POEMS: readonly Poem[] = [
  { name: "iliad", abbr: "Il.", newlines: "paragraphs" },
  { name: "odyssey", abbr: "Od.", newlines: "spaces" },
];
const read = cached("homer");

/**
 * Loeb pages that Perseus's Greek opens at another line than Murray's English, by work: the Greek's line → the English's.
 * Il. 3: Murray's page opens "But him Aphrodite snatched up" (381); the Greek's milestone stands two lines later.
 */
const CARD_FIXES: Readonly<Record<string, Readonly<Record<number, number>>>> = {
  "iliad-3": { 383: 381 },
};

/** The books site.ts lists, as [poem, book], in its order. */
export const books = (): [Poem, number][] => homer.works.map((work) => {
  const [, name, book] = /^(iliad|odyssey)-(\d+)$/u.exec(work.slug) ?? [];
  const poem = POEMS.find((p) => p.name === name);
  if (!poem) throw new Error(`Homer: no poem for work ${work.slug}`);
  return [poem, Number(book)];
});

/** GLAUx's tokens of a poem, words only, by book, with annotation.ts's TOKEN_FIXES; `used` collects the fixes made. */
export async function glauxBooks(poem: Poem, used: Set<string>): Promise<Map<number, GlauxWord[]>> {
  const out = new Map<number, GlauxWord[]>();
  for (const raw of readGlaux(await read(`glaux-${poem.name}.xml`))) {
    if (!/\p{L}/u.test(raw.form)) continue;
    const key = `${poem.abbr} ${raw.line} ${raw.form}`;
    const fix = TOKEN_FIXES[key];
    if (fix !== undefined) {
      if (used.has(key)) throw new Error(`Homer: TOKEN_FIXES ${key} is ambiguous`);
      used.add(key);
      if (fix === null) continue;
    }
    const token = fix ? { ...raw, ...fix } : raw;
    const book = Number(token.line.split(".")[0]);
    const list = out.get(book);
    if (list) list.push(token);
    else out.set(book, [token]);
  }
  return out;
}

export async function lemmas(): Promise<Set<string>> {
  return new Set((await build()).lemmaTokens.keys());
}

/** A book's printed lines, in printed order (as GLAUx's tokens run), each word paired with GLAUx's tokens. */
export async function alignBook(poem: Poem, book: number, tokens: readonly GlauxWord[]) {
  const text = parseGreek(await read(`${poem.name}-greek.xml`), book);
  const lines = text.lines.map((line) => {
    const words: { surface: string; at: string }[] = [];
    const parts = line.text.split(/([\p{L}\p{M}]+)/u).filter(Boolean)
      .map((part) => (/^[\p{L}\p{M}]/u.test(part) ? words.push({ surface: part, at: `${poem.abbr} ${book}.${line.n}` }) - 1 : part));
    return { ...line, parts, words };
  });
  const aligned = align(lines.flatMap((line) => line.words), tokens, {
    variant: () => false,
    missing: (at, surface) => {
      const analysis = MISSING[`${at} ${surface}`];
      return analysis && { ...analysis, at: `${at} (not in GLAUx)`, form: surface, relation: "", line: at.split(" ")[1]! };
    },
  });
  let next = 0;
  return { cards: text.cards, lines: lines.map((line) => ({ ...line, aligned: aligned.slice(next, next += line.words.length) })) };
}

/** The repairs of annotation.ts that a build has made, by key. */
export interface Used {
  patches: Set<string>;
  fixes: Set<string>;
  classes: Set<string>;
}

/**
 * A printed word's tokens with annotation.ts's repairs: its TAG_PATCHES (`key` is "poem book.line printed-word"), then
 * LEMMA_FIXES and CLASS_FIXES. Throws on a token left without a lemma or tag.
 */
export function repairWord(key: string, tokens: readonly GlauxWord[], used: Used): GlauxWord[] {
  const patches = TAG_PATCHES[key];
  if (patches) {
    if (patches.length !== tokens.length) throw new Error(`${key}: ${patches.length} patches for ${tokens.length} tokens`);
    used.patches.add(key);
  }
  return tokens.map((token, k): GlauxWord => {
    const patched = { ...token, ...patches?.[k] };
    if (untagged(patched)) throw new Error(`${key}: ${token.form} (GLAUx ${token.at}) has no lemma or tag and no patch`);
    const fix = LEMMA_FIXES[patched.lemma];
    if (fix) used.fixes.add(patched.lemma);
    const lemma = fix ?? patched.lemma;
    const wordClass = CLASS_FIXES[lemma];
    if (wordClass) used.classes.add(lemma);
    return { ...patched, lemma, postag: wordClass ? wordClass + patched.postag.slice(1) : patched.postag };
  });
}

/** Builds the books: their works, and the tokens of each lemma. */
export async function build(): Promise<CollectionBuild> {
  const usedDifferences = new Set<string>();
  const used: Used = { patches: new Set(), fixes: new Set(), classes: new Set() };
  const counts = { words: 0, divided: 0 };
  const lemmaTokens = new Map<string, number>();
  const works: Work[] = [];
  const summary: string[] = [];
  const glaux = new Map<Poem, Map<number, GlauxWord[]>>();

  for (const [poem, book] of books()) {
    if (!glaux.has(poem)) glaux.set(poem, await glauxBooks(poem, usedDifferences));
    const slug = `${poem.name}-${book}`;
    const { cards, lines } = await alignBook(poem, book, glaux.get(poem)!.get(book) ?? []);
    const english = parseEnglish(await read(`${poem.name}-murray.xml`), book, poem.newlines);
    for (const [greek, murray] of Object.entries(CARD_FIXES[slug] ?? {})) {
      const i = cards.indexOf(Number(greek));
      if (i < 0) throw new Error(`${slug}: no Greek page at ${greek} to move`);
      cards[i] = murray;
    }
    if (english.map((card) => card.start).join() !== cards.join()) {
      throw new Error(`${slug}: Murray's pages (${english.map((c) => c.start).join()}) differ from the Greek's (${cards.join()})`);
    }

    const table = new AnalysisTable();
    const pieces = lines.map((line): Piece[] => line.parts.map((part) => {
      if (typeof part === "string") return part;
      const { surface, tokens } = line.aligned[part]!;
      const key = `${poem.abbr} ${book}.${line.n} ${surface}`;
      if (MISSING[key]) usedDifferences.add(key);
      counts.words++;
      if (tokens.length > 1) counts.divided++;
      const repaired = repairWord(key, tokens, used);
      for (const token of repaired) countLemma(lemmaTokens, token.lemma);
      return [surface, wordIds({ surface, tokens: repaired }, table)];
    }));

    // A page runs from the printed line its card names to the next page's; a Greek paragraph opens where the editor
    // marks one, and where the numbering breaks (a line printed out of its place).
    const starts = new Set(cards);
    const rows: Row[] = [];
    let grc: SourceUnit[] = [];
    let unit: SourceUnit | undefined;
    for (const [i, line] of lines.entries()) {
      if (starts.has(line.n)) {
        const page = english[rows.length]!;
        if (page.start !== line.n) throw new Error(`${slug}: page ${page.start} is not the next to open, at ${line.n}`);
        const translation: TextUnit[] = page.paragraphs.map((text, p) => ({ key: `mu-${line.n}-${p}`, kind: "prose", lines: [text] }));
        grc = [];
        rows.push({ id: `${book}.${line.n}`, sides: { grc, en: translation } });
        unit = undefined;
      }
      if (!unit || line.paragraph || unit.firstLine! + unit.lines.length !== line.n) {
        unit = { key: `hg-${line.n}`, kind: "stanza", firstLine: line.n, lines: [] };
        grc.push(unit);
      }
      unit.lines.push(pieces[i]!);
    }
    if (rows.length !== english.length) throw new Error(`${slug}: ${rows.length} pages of Greek, ${english.length} of English`);
    works.push({ slug, rows, analyses: table.list, notes: {} });
    summary.push(`  ${slug}: ${lines.length} lines in ${rows.length} pages and ${rows.reduce((n, row) => n + row.sides.grc!.length, 0)} ` +
      `Greek paragraphs; Murray ${english.reduce((n, c) => n + c.paragraphs.length, 0)} paragraphs`);
  }
  const unused = (table: object, used: Set<string>) => Object.keys(table).filter((key) => !used.has(key));
  if (unused(TAG_PATCHES, used.patches).length) throw new Error(`TAG_PATCHES not found in the text: ${unused(TAG_PATCHES, used.patches).join(", ")}`);
  const differences = unused({ ...TOKEN_FIXES, ...MISSING }, usedDifferences);
  if (differences.length) throw new Error(`TOKEN_FIXES or MISSING not found in the text: ${differences.join(", ")}`);
  if (unused(CLASS_FIXES, used.classes).length) throw new Error(`CLASS_FIXES not found in the annotation: ${unused(CLASS_FIXES, used.classes).join(", ")}`);
  if (unused(LEMMA_FIXES, used.fixes).length) throw new Error(`LEMMA_FIXES not found in the annotation: ${unused(LEMMA_FIXES, used.fixes).join(", ")}`);
  const tokens = [...lemmaTokens.values()].reduce((a, b) => a + b, 0);
  summary.push(`  tokens: ${tokens} in ${counts.words} printed words (${counts.divided} divided by GLAUx: one analysis per part), ${used.patches.size} words patched`);
  return { works, lemmaTokens, noEntry: NO_ENTRY, summary };
}

/**
 * A printed word's analyses: one for each token. A word that GLAUx divides (οὐδέ as οὐ + -δέ) has one analysis for each
 * of its parts, named by the part's letters.
 */
function wordIds(word: AlignedWord, table: AnalysisTable): number[] {
  const { surface, tokens } = word;
  if (tokens.length === 1) return [table.add(analysis(tokens[0]!))];
  const parts = segments(surface, tokens);
  return tokens.map((token, i) => table.add(analysis(token, parts[i])));
}
