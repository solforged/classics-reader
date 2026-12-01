// Builds the Zhuangzi Inner Chapters into generated/zhuangzi/. Run `READER=zhuangzi bun run fetch` first.
import { exists } from "node:fs/promises";
import { join } from "node:path";
import type { DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import { pack as chinese } from "../../packs/lzh";
import { dictionaryRecord } from "../../packs/lzh/build/dictionary";
import { noteHtml, parseChapterConllu, readNotesMap, readTsvMap, shortChineseGloss, StanzaCorpusState } from "../../packs/lzh/build/stanza";
import { parseUnihanReadings, parseUnihanVariants } from "../../packs/lzh/build/unihan";
import { parseWiktionary } from "../../packs/lzh/build/wiktionary";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine, type WorkCounts } from "../../scripts/core/outputs";
import type { Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { CACHE as DIR, DATA } from "./fetch";
import { parseZhuangziChapter } from "./lib/wikisource";
import { site } from "./site";
import { CHAPTERS, CACHE as FILES } from "./sources";

const readCache = (rel: string) => Bun.file(join(DIR, rel)).text();
parseUnihanVariants(await readCache(FILES.variants));

const state = new StanzaCorpusState();
const notesPath = join(DATA, "notes.tsv");
const allNotes = (await exists(notesPath)) ? readNotesMap(await Bun.file(notesPath).text(), "data/notes.tsv") : new Map<string, string[]>();
const usedNoteKeys = new Set<string>();

const works: Work[] = [];
for (const ch of CHAPTERS) {
  const raw = await readCache(FILES.chapter(ch.slug));
  const parsed = parseZhuangziChapter(raw, ch.slug);
  const taggedRows = parseChapterConllu(await Bun.file(join(DATA, "conllu", `${ch.slug}.conllu`)).text(), ch.slug);
  const english = readTsvMap(await Bun.file(join(DATA, "en", `${ch.slug}.tsv`)).text(), `data/en/${ch.slug}.tsv`);

  if (taggedRows.length !== parsed.rows.length) {
    throw new Error(`${ch.slug}: CoNLL-U has ${taggedRows.length} rows, Wikisource parser produced ${parsed.rows.length}`);
  }
  if (english.size !== parsed.rows.length) {
    throw new Error(`${ch.slug}: data/en/${ch.slug}.tsv has ${english.size} rows, expected ${parsed.rows.length}`);
  }

  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  for (let i = 0; i < parsed.rows.length; i++) {
    const src = parsed.rows[i]!;
    const tagged = taggedRows[i]!;
    if (tagged.text !== src.text) throw new Error(`${ch.slug}.${src.index}: CoNLL-U text differs from Wikisource rev ${ch.revid}`);
    if (tagged.continues !== src.continues) throw new Error(`${ch.slug}.${src.index}: CoNLL-U # continues differs from Wikisource parser`);
    const rowId = `${ch.slug}.${src.index}`;
    const enText = english.get(rowId);
    if (!enText) throw new Error(`${ch.slug}: missing English translation for ${rowId}`);

    const noteKeys = (allNotes.get(rowId) ?? []).map((note, idx) => {
      usedNoteKeys.add(rowId);
      const key = `${rowId}-n${idx + 1}`;
      workNotes[key] = `<p>${noteHtml(note)}</p>`;
      return key;
    });

    const sourceUnit: SourceUnit = {
      key: `lzh-${src.index}`,
      kind: "prose",
      lines: [state.rowPieces(tagged, table)],
    };
    const enUnit: TextUnit = {
      key: `en-${src.index}`,
      kind: "prose",
      lines: [enText],
      ...(noteKeys.length ? { notes: noteKeys } : {}),
    };
    rows.push({
      id: String(src.index),
      ...(src.continues ? { continues: true as const } : {}),
      sides: { lzh: [sourceUnit], en: [enUnit] },
    });
  }
  works.push({ slug: ch.slug, rows, analyses: table.list, notes: workNotes });
}

const orphanNotes = [...allNotes.keys()].filter((k) => !usedNoteKeys.has(k));
if (orphanNotes.length) throw new Error(`Unused note keys in data/notes.tsv: ${orphanNotes.join(", ")}`);

const chars = new Set([...state.uses.keys()].flatMap((lemma) => [...lemma]));
const lookups = {
  wiktionary: parseWiktionary(await Bun.file(join(DATA, "wiktionary.jsonl")).text()),
  unihan: parseUnihanReadings(await readCache(FILES.readings), chars),
};
const records = new Map<string, DictHit>();
const coverage = { wiktionary: 0, unihan: 0, reading: 0 };
for (const use of state.uses.values()) {
  const record = dictionaryRecord(use, lookups);
  records.set(chinese.fold(use.lemma), record);
  if (record.entries.wiktionary) coverage.wiktionary++;
  if (record.entries.unihan) coverage.unihan++;
  if (record.reading) coverage.reading++;
}

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides, { markPosition: true, context: 24 });
const total: WorkCounts = { words: 0, parsed: 0, annotated: 0 };
let rowCount = 0;
for (const work of works) {
  await outputs.writeWork(work);
  const counts = concordance.addWork(work.slug, work.rows, work.analyses);
  console.log(statsLine(work.slug, work.rows.length, counts));
  rowCount += work.rows.length;
  for (const key of Object.keys(total) as (keyof WorkCounts)[]) total[key] += counts[key];
}
await outputs.writeShards("lex", records);
await concordance.write(
  outputs,
  (lemma, morph) => shortChineseGloss(lemma, morph, records, lookups),
  (_lemma, morph) => parseMorph(morph).upos.toLowerCase(),
);
console.log(statsLine("TOTAL", rowCount, total));
console.log(`labelled morphologies: ${state.labelled.size}; lemmas: ${state.uses.size}, with Wiktionary ${coverage.wiktionary}, ` +
  `Unihan ${coverage.unihan}, a reading ${coverage.reading}; lexicon entries: ${concordance.size}`);
