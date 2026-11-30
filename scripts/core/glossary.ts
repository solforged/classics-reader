// Builds a corpus-specific glossary lookup map from plain-text headword/POS/gloss items, escaping HTML for article
// rendering while keeping plain text for lexicon short glosses and rejecting duplicate folded headwords.
import type { Article } from "../../src/lib/dict";

export interface GlossaryItem {
  head: string;
  pos: string;
  gloss: string;
}

const esc = (text: string): string => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

export function buildGlossary(
  items: readonly GlossaryItem[],
  fold: (text: string) => string,
  label = "glossary",
): Map<string, { article: Article; gloss: string }> {
  const map = new Map<string, { article: Article; gloss: string }>();
  for (const item of items) {
    const key = fold(item.head);
    if (map.has(key)) throw new Error(`${label}: duplicate headword ${item.head}`);
    map.set(key, {
      article: {
        head: item.head,
        sections: [{ label: `<i>${esc(item.pos)}</i> `, senses: [{ gloss: esc(item.gloss) }] }],
      },
      gloss: item.gloss,
    });
  }
  return map;
}
