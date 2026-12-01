// Dumps the parsed Han Feizi sentences from the cached Wikisource chapters as TSV for tools/tag.py:
//   slug <TAB> row <TAB> continues(0|1) <TAB> sentIndex <TAB> punctuatedText
import { join } from "node:path";
import { CACHE } from "../fetch";
import { parseWikisourceChapter, splitSentences } from "../lib/wikisource";
import { CHAPTERS, CACHE as FILES } from "../sources";

for (const ch of CHAPTERS) {
  const raw = await Bun.file(join(CACHE, FILES.chapter(ch.slug))).text();
  const parsed = parseWikisourceChapter(raw, ch.slug);
  for (const row of parsed.rows) {
    const sentences = splitSentences(row.text);
    sentences.forEach((sent, idx) => {
      console.log([ch.slug, String(row.index), row.continues ? "1" : "0", String(idx + 1), sent].join("\t"));
    });
  }
}
