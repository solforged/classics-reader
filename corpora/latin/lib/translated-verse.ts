// Builds a book of Latin verse beside the reader's own English (scripts/core/translation.ts): Perseus's Latin lines are
// the text, and each row runs from the line its "## book.line" heading names to the next heading's. The words of a
// row's lines are paired with LASLA's tokens of the same lines by the cheapest alignment (packs/lat/build/align.ts
// alignProse), so a word LASLA's edition reads otherwise takes candidate readings instead of failing the build.
import { fold } from "../../../packs/lat/spelling";
import { alignProse, type PrintedWord } from "../../../packs/lat/build/align";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, type LaslaLine } from "../../../packs/lat/build/lasla";
import { AnalysisTable } from "../../../scripts/core/analyses";
import { parseTranslation } from "../../../scripts/core/translation";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import type { WorkInfo } from "../../../src/sites/types";

/** A printed line: its number as the edition cites it ("860a"), its text, and which of its characters the editor supplied. */
export interface PrintedLine {
  n: string;
  text: string;
  supplied: boolean[];
}

const ENTITY: Readonly<Record<string, string>> = { "&amp;": "&", "&quot;": "\"", "&lt;": "<", "&gt;": ">", "&apos;": "'" };

/**
 * The lines of one book of a Perseus TEI poem (<div subtype="book" n=...> of <l n=...>). Words the editor supplies
 * (<add>) are marked supplied; what he deletes (<del>) is printed in square brackets, a lost line (<gap/>) as "…".
 */
export function parsePerseusBook(xml: string, book: string): PrintedLine[] {
  const open = xml.indexOf(`<div type="textpart" subtype="book" n="${book}">`);
  if (open < 0) throw new Error(`Perseus: no book ${book}`);
  const close = xml.indexOf(`<div type="textpart" subtype="book"`, open + 1);
  const body = xml.slice(open, close < 0 ? undefined : close);
  const lines: PrintedLine[] = [];
  for (const [, n, inner] of body.matchAll(/<l n="([^"]+)"[^>]*>([\s\S]*?)<\/l>/gu)) {
    let text = "";
    const supplied: boolean[] = [];
    let adding = false;
    for (const part of inner!.split(/(<[^>]+>)/u)) {
      if (part.startsWith("<")) {
        if (/^<add\b/u.test(part)) adding = true;
        else if (part === "</add>") adding = false;
        else if (/^<del\b/u.test(part) || part === "</del>") { text += part === "</del>" ? "]" : "["; supplied.push(false); }
        else if (/^<gap\b/u.test(part)) { text += "…"; supplied.push(false); }
        continue;
      }
      for (const char of part.replace(/&(?:amp|quot|lt|gt|apos);/gu, (entity) => ENTITY[entity]!).replace(/\s+/gu, " ")) {
        text += char;
        supplied.push(adding);
      }
    }
    const start = text.length - text.trimStart().length;
    const trimmed = text.trim();
    lines.push({ n: n!, text: trimmed, supplied: supplied.slice(start, start + trimmed.length) });
  }
  return lines;
}

export interface TranslatedVerseWork {
  info: WorkInfo;
  /** The book's printed lines, in order. */
  lines: readonly PrintedLine[];
  /** LASLA's lines of the book, from the collection's repaired file. */
  lasla: readonly LaslaLine[];
  /** LASLA's source, whose readings tell another word from a respelling. */
  laslaSource: string;
  /** The English: a Markdown file, by its path. */
  english: string;
  /** Prefix of the English's unit and note keys. */
  noteKey: string;
}

/** The line's number for ranges: 860 for "860a", 12 for LASLA's "12*". */
const lineNumber = (n: string): number => Number.parseInt(n, 10);

export async function buildTranslatedVerse(work: TranslatedVerseWork, annotator: LatinAnnotator): Promise<{ work: Work; summary: string }> {
  const { info, lines, lasla, noteKey } = work;
  const english = parseTranslation(await Bun.file(work.english).text(), `${info.abbr} (English)`);
  // The work's own readings of each written form tell a respelling from another word (sunt for LASLA's sint).
  const readings = new Map<string, Set<string>>();
  const readingKey = (w: { lemma: string; variant: string; upos: string; feats: string }) => `${w.lemma}\t${w.variant}\t${w.upos}\t${w.feats}`;
  for (const word of laslaWords(work.laslaSource)) {
    const form = fold(word.form);
    readings.set(form, (readings.get(form) ?? new Set()).add(readingKey(word)));
  }
  const otherWord = (surface: string, token: { words: readonly { lemma: string; variant: string; upos: string; feats: string }[] }): boolean => {
    const keys = readings.get(fold(surface));
    return keys !== undefined && token.words.length === 1 && !keys.has(readingKey(token.words[0]!));
  };

  const starts = english.rows.map(({ id }) => {
    const n = id.slice(id.lastIndexOf(".") + 1);
    const at = lines.findIndex((line) => line.n === n);
    if (at < 0) throw new Error(`${info.abbr}: the English opens a row at line ${n}, which the text does not print`);
    return at;
  });
  if (starts[0] !== 0) throw new Error(`${info.abbr}: the English's first row does not open at the first line`);
  if (starts.some((at, i) => i > 0 && at <= starts[i - 1]!)) throw new Error(`${info.abbr}: the English's rows are out of order`);

  const table = new AnalysisTable();
  const notes: Record<string, string> = {};
  let dropped = 0;
  let supplied = 0;
  let laslaUsed = 0;
  const rows = english.rows.map(({ id, paragraphs, notes: rowNotes }, r): Row => {
    const run = lines.slice(starts[r], starts[r + 1]);
    const from = lineNumber(run[0]!.n);
    const to = r + 1 < starts.length ? lineNumber(lines[starts[r + 1]!]!.n) : Infinity;
    const laslaLines = lasla.filter((line) => lineNumber(line.line) >= from && lineNumber(line.line) < to);
    laslaUsed += laslaLines.length;
    // Each line as text and words; each word's index into the row's printed words, and whether the editor supplied it.
    const words: (PrintedWord & { supplied: boolean })[] = [];
    const parts = run.map((line) => {
      const out: (string | number)[] = [];
      let last = 0;
      for (const match of line.text.matchAll(/\p{L}+/gu)) {
        if (match.index > last) out.push(line.text.slice(last, match.index));
        const isSupplied = line.supplied.slice(match.index, match.index + match[0].length).some(Boolean);
        words.push({ surface: match[0], cite: line.n, supplied: isSupplied });
        out.push(words.length - 1);
        last = match.index + match[0].length;
      }
      if (last < line.text.length) out.push(line.text.slice(last));
      return out;
    });
    const { aligned, dropped: left } = alignProse(words, laslaLines.flatMap((line) => line.tokens), otherWord);
    dropped += left;
    const ids = aligned.map((word) => annotator.wordIds(word, table));
    const piece = (part: string | number): Piece => {
      if (typeof part === "string") return part;
      const { surface, supplied: isSupplied } = words[part]!;
      if (isSupplied) supplied++;
      return isSupplied ? [surface, ids[part]!, 1] : [surface, ids[part]!];
    };
    // Each run of consecutively numbered lines is a unit, so that the margin numbers lines the editor moves (Lucr.
    // 1.15 before 14) or adds (860a) as he does.
    const la: SourceUnit[] = [];
    run.forEach((line, i) => {
      const n = lineNumber(line.n);
      const unit = la.at(-1);
      if (unit && String(n) === line.n && n === unit.firstLine! + unit.lines.length) unit.lines.push(parts[i]!.map(piece));
      else la.push({ key: `la-${line.n}`, kind: "stanza", firstLine: n, lines: [parts[i]!.map(piece)] });
    });
    const keys = rowNotes.map((note, k) => {
      const key = `${noteKey}-${id}-n${k + 1}`;
      notes[key] = note;
      return key;
    });
    const en = paragraphs.map(({ text, speaker }, p): TextUnit => ({
      key: `${noteKey}-${id}-${p}`, kind: "prose", lines: [text], ...(speaker ? { speaker } : {}),
      ...(p === paragraphs.length - 1 && keys.length ? { notes: keys } : {}),
    }));
    return { id, sides: { la, en } };
  });
  if (laslaUsed !== lasla.length) throw new Error(`${info.abbr}: ${lasla.length - laslaUsed} of LASLA's lines fall before the first row`);
  return {
    work: { slug: info.slug, rows, analyses: table.list, notes, ...(english.intro.length ? { intro: english.intro } : {}) },
    summary: `${info.abbr}: ${lines.length} lines in ${rows.length} rows; words the editor supplied: ${supplied}; LASLA tokens the text lacks: ${dropped}; ` +
      `translator's notes: ${Object.keys(notes).length}`,
  };
}
