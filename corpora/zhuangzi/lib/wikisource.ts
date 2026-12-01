// Strict parser for Chinese Wikisource raw wikitext of Zhuangzi chapters.
// Strips {{header2 …}}, {{footer}}, and [[Category:…]], resolves {{另|primary|variant}} reading templates to
// their primary text, preserves editorial parentheses （…）, rejects any leftover markup, and splits long
// paragraphs at sentence boundaries via packs/lzh/build/stanza.ts.
import { splitParagraphToRows, type TextRow } from "../../../packs/lzh/build/stanza";

export interface ParsedZhuangziChapter {
  paragraphs: string[];
  rows: TextRow[];
  variants: { primary: string; variant: string }[];
}

const ALLOWED = /^[\p{Script=Han}，。、；：？！「」『』《》〈〉（）—…]+$/u;

export function parseZhuangziChapter(raw: string, label: string): ParsedZhuangziChapter {
  const variants: { primary: string; variant: string }[] = [];
  const stripped = raw
    .replace(/\{\{header2[\s\S]*?\n\}\}/u, "")
    .replace(/\{\{footer[^}]*\}\}/gu, "")
    .replace(/\[\[Category:[^\]]+\]\]/gu, "")
    .replace(/\{\{另\|([^|{}]+)\|([^|{}]+)\}\}/gu, (_, primary: string, variant: string) => {
      variants.push({ primary, variant });
      return primary;
    })
    .trim();

  const bad = stripped.match(/[{}<>[\]|]/u);
  if (bad) throw new Error(`${label}: unexpected markup character ${JSON.stringify(bad[0])} in body`);

  const paragraphs = stripped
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
