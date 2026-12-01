// Strict parser for Chinese Wikisource raw wikitext of Han Feizi chapters.
// Extracts <onlyinclude>…</onlyinclude>, resolves the {{另|primary|variant}} reading template to its primary text,
// rejects any unexpected markup, and segments long paragraphs at sentence boundaries into readable parallel rows.

export interface ChapterRow {
  /** 1-based row number within the chapter. */
  index: number;
  /** True when this row continues a long Wikisource paragraph cut at a sentence boundary. */
  continues: boolean;
  /** Punctuated Traditional Chinese text of the row (one or more sentences, no internal newlines). */
  text: string;
}

export interface ParsedChapter {
  /** Wikisource paragraphs as cleaned strings. */
  paragraphs: string[];
  /** Rows for parallel display (long paragraphs split cleanly at sentence boundaries). */
  rows: ChapterRow[];
  /** Inline textual variants noted by {{另|primary|variant}} templates. */
  variants: { primary: string; variant: string }[];
}

const HAN = /\p{Script=Han}/gu;
const countHan = (s: string): number => (s.match(HAN) ?? []).length;

/** Splits a cleaned Chinese paragraph into sentences ending in 。, ！, or ？ (keeping trailing closing quotes). */
export function splitSentences(paragraph: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (let i = 0; i < paragraph.length; i++) {
    const ch = paragraph[i]!;
    if (ch !== "。" && ch !== "！" && ch !== "？") continue;
    // Do not split inside an unclosed quotation if another sentence continues inside the quote,
    // except when the quote closes right here.
    let end = i + 1;
    while (end < paragraph.length && (paragraph[end] === "」" || paragraph[end] === "』")) end++;
    const piece = paragraph.slice(start, end);
    // Count open/close quotes in piece; if quote opened inside and not yet closed, wait for closing quote.
    const opens = (piece.match(/「/gu) ?? []).length;
    const closes = (piece.match(/」/gu) ?? []).length;
    if (opens > closes) {
      i = end - 1;
      continue;
    }
    out.push(piece);
    start = end;
    i = end - 1;
  }
  if (start < paragraph.length) out.push(paragraph.slice(start));
  return out;
}

/**
 * Target maximum Han characters per row when splitting long paragraphs.
 * Paragraphs up to ~260 Han characters stay intact as a single row; longer ones are cut cleanly at sentence
 * boundaries into balanced rows of roughly 160–240 Han characters (avoiding tiny trailing orphans).
 */
const MAX_SINGLE_ROW = 260;
const TARGET_ROW = 190;

export function splitParagraphToRows(paragraph: string): string[] {
  const total = countHan(paragraph);
  if (total <= MAX_SINGLE_ROW) return [paragraph];
  const sentences = splitSentences(paragraph);
  if (sentences.length <= 1) return [paragraph];

  // Pick a balanced chunk count so rows have roughly uniform length without an awkward stub at the end.
  const chunks = Math.max(2, Math.round(total / TARGET_ROW));
  const goal = total / chunks;
  const rows: string[] = [];
  let current: string[] = [];
  let currentHan = 0;
  let remainingHan = total;

  for (let i = 0; i < sentences.length; i++) {
    const s = sentences[i]!;
    const h = countHan(s);
    current.push(s);
    currentHan += h;
    remainingHan -= h;

    const slotsLeft = chunks - rows.length - 1;
    if (slotsLeft <= 0) continue;
    const nextHan = i + 1 < sentences.length ? countHan(sentences[i + 1]!) : 0;
    // Close the row if we've reached the target or adding the next sentence overshoots further than stopping now.
    const distNow = Math.abs(currentHan - goal);
    const distNext = Math.abs(currentHan + nextHan - goal);
    if (currentHan >= goal || (nextHan > 0 && distNow <= distNext && remainingHan >= 60)) {
      rows.push(current.join(""));
      current = [];
      currentHan = 0;
    }
  }
  if (current.length) rows.push(current.join(""));
  return rows;
}

/** Parses one Chinese Wikisource raw wikitext file for a Han Feizi chapter. */
export function parseWikisourceChapter(raw: string, label: string): ParsedChapter {
  const match = /<onlyinclude>([\s\S]*?)<\/onlyinclude>/u.exec(raw);
  if (!match) throw new Error(`${label}: missing <onlyinclude>…</onlyinclude>`);

  const variants: { primary: string; variant: string }[] = [];
  const cleaned = match[1]!.replace(/\{\{另\|([^|{}]+)\|([^|{}]+)\}\}/gu, (_, primary: string, variant: string) => {
    variants.push({ primary, variant });
    return primary;
  });

  // Strict check: no leftover templates, HTML tags, or wikilinks.
  const bad = cleaned.match(/[{}<>[\]|]/u);
  if (bad) throw new Error(`${label}: unexpected markup character ${JSON.stringify(bad[0])} in body`);

  const paragraphs = cleaned
    .split(/\n\s*\n/u)
    .map((p) => p.replace(/\s+/gu, "").trim())
    .filter(Boolean);

  if (!paragraphs.length) throw new Error(`${label}: no paragraphs found`);

  // Check every character is either Han or standard CJK punctuation.
  const allowed = /^[\p{Script=Han}，。、；：？！「」『』《》〈〉—…]+$/u;
  for (const [i, para] of paragraphs.entries()) {
    if (!allowed.test(para)) {
      const stray = [...para].find((c) => !allowed.test(c));
      throw new Error(`${label} paragraph ${i + 1}: unexpected character ${JSON.stringify(stray)} (U+${stray?.codePointAt(0)?.toString(16)})`);
    }
  }

  const rows: ChapterRow[] = [];
  for (const para of paragraphs) {
    const pieces = splitParagraphToRows(para);
    pieces.forEach((text, idx) => {
      rows.push({ index: rows.length + 1, continues: idx > 0, text });
    });
  }

  return { paragraphs, rows, variants };
}
