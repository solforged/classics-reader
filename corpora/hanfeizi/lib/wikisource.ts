// Strict parser for Chinese Wikisource raw wikitext of Han Feizi chapters.
// Extracts <onlyinclude>…</onlyinclude>, resolves {{另|primary|variant}} reading templates to their primary text,
// rejects any unexpected markup, and segments long paragraphs at sentence boundaries via packs/lzh/build/stanza.ts.
import { splitParagraphToRows, splitSentences, type TextRow } from "../../../packs/lzh/build/stanza";

export { splitParagraphToRows, splitSentences };
export type ChapterRow = TextRow;

export interface ParsedChapter {
  paragraphs: string[];
  rows: TextRow[];
  variants: { primary: string; variant: string }[];
}

const ALLOWED = /^[\p{Script=Han}，。、；：？！「」『』《》〈〉—…]+$/u;

export function parseWikisourceChapter(raw: string, label: string): ParsedChapter {
  const match = /<onlyinclude>([\s\S]*?)<\/onlyinclude>/u.exec(raw);
  if (!match) throw new Error(`${label}: missing <onlyinclude>…</onlyinclude>`);

  const variants: { primary: string; variant: string }[] = [];
  const cleaned = match[1]!.replace(/\{\{另\|([^|{}]+)\|([^|{}]+)\}\}/gu, (_, primary: string, variant: string) => {
    variants.push({ primary, variant });
    return primary;
  });

  const bad = cleaned.match(/[{}<>[\]|]/u);
  if (bad) throw new Error(`${label}: unexpected markup character ${JSON.stringify(bad[0])} in body`);

  const paragraphs = cleaned
    .split(/\n\s*\n/u)
    .map((p) => p.replace(/\s+/gu, "").trim())
    .filter(Boolean);

  if (!paragraphs.length) throw new Error(`${label}: no paragraphs found`);

  for (const [i, para] of paragraphs.entries()) {
    if (!ALLOWED.test(para)) {
      const stray = [...para].find((c) => !ALLOWED.test(c));
      throw new Error(`${label} paragraph ${i + 1}: unexpected character ${JSON.stringify(stray)} (U+${stray?.codePointAt(0)?.toString(16)})`);
    }
  }

  const rows: TextRow[] = [];
  for (const para of paragraphs) {
    const pieces = splitParagraphToRows(para);
    pieces.forEach((text, idx) => {
      rows.push({ index: rows.length + 1, continues: idx > 0, text });
    });
  }

  return { paragraphs, rows, variants };
}
