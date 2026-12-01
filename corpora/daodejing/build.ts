// Builds the Daodejing (daojing Ch. 1–37, dejing Ch. 38–81) into generated/daodejing/.
// Run `READER=daodejing bun run fetch` first.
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
import { parseDaodejingWangBi } from "./lib/wikisource";
import { site } from "./site";
import { CACHE as FILES, PARTS } from "./sources";

const readCache = (rel: string) => Bun.file(join(DIR, rel)).text();
parseUnihanVariants(await readCache(FILES.variants));

const allChapters = parseDaodejingWangBi(await readCache(FILES.wangbi));
const state = new StanzaCorpusState();

const notesPath = join(DATA, "notes.tsv");
const allNotes = (await exists(notesPath)) ? readNotesMap(await Bun.file(notesPath).text(), "data/notes.tsv") : new Map<string, string[]>();
const usedNoteKeys = new Set<string>();

const works: Work[] = [];
for (const part of PARTS) {
  const partChapters = allChapters.filter((c) => c.number >= part.startChapter && c.number <= part.endChapter);
  const taggedRows = parseChapterConllu(await Bun.file(join(DATA, "conllu", `${part.slug}.conllu`)).text(), part.slug);
  const english = readTsvMap(await Bun.file(join(DATA, "en", `${part.slug}.tsv`)).text(), `data/en/${part.slug}.tsv`);

  if (taggedRows.length !== partChapters.length) {
    throw new Error(`${part.slug}: CoNLL-U has ${taggedRows.length} rows, expected ${partChapters.length}`);
  }
  if (english.size !== partChapters.length) {
    throw new Error(`${part.slug}: data/en/${part.slug}.tsv has ${english.size} rows, expected ${partChapters.length}`);
  }

  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  for (let i = 0; i < partChapters.length; i++) {
    const ch = partChapters[i]!;
    const tagged = taggedRows[i]!;
    if (tagged.row !== ch.number) throw new Error(`${part.slug}: CoNLL-U row ${tagged.row} does not match chapter ${ch.number}`);
    if (tagged.text !== ch.text) throw new Error(`${part.slug}.${ch.number}: CoNLL-U text differs from Wikisource`);
    const rowId = `${part.slug}.${ch.number}`;
    const enText = english.get(rowId);
    if (!enText) throw new Error(`${part.slug}: missing English translation for ${rowId}`);

    const noteKeys = (allNotes.get(rowId) ?? []).map((note, idx) => {
      usedNoteKeys.add(rowId);
      const key = `${rowId}-n${idx + 1}`;
      workNotes[key] = `<p>${noteHtml(note)}</p>`;
      return key;
    });

    const sourceUnit: SourceUnit = {
      key: `lzh-${ch.number}`,
      kind: "prose",
      lines: [state.rowPieces(tagged, table)],
    };
    const enUnit: TextUnit = {
      key: `en-${ch.number}`,
      kind: "prose",
      lines: [enText],
      ...(noteKeys.length ? { notes: noteKeys } : {}),
    };
    rows.push({ id: String(ch.number), sides: { lzh: [sourceUnit], en: [enUnit] } });
  }
  works.push({ slug: part.slug, rows, analyses: table.list, notes: workNotes });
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
