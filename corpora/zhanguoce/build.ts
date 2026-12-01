// Builds the twenty landmark Zhanguoce stratagems into generated/zhanguoce/. Run `READER=zhanguoce bun run fetch` first.
import { exists } from "node:fs/promises";
import { join } from "node:path";
import { parseMorph } from "../../src/lib/morph";
import { KyotoCorpusState, parseKyotoDocs } from "../../packs/lzh/build/kyoto";
import { noteHtml, readNotesMap, readTsvMap } from "../../packs/lzh/build/stanza";
import { parseUnihanReadings, parseUnihanVariants } from "../../packs/lzh/build/unihan";
import { parseWiktionary } from "../../packs/lzh/build/wiktionary";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine, type WorkCounts } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { CACHE as DIR, DATA } from "./fetch";
import { segmentStratagem } from "./lib/rows";
import { site } from "./site";
import { CACHE as FILES, STRATAGEMS } from "./sources";

const readCache = (rel: string) => Bun.file(join(DIR, rel)).text();
parseUnihanVariants(await readCache(FILES.variants));

const docs = parseKyotoDocs(await readCache(FILES.kyoto));
const docById = new Map(docs.map((d) => [d.id, d]));

const notesPath = join(DATA, "notes.tsv");
const allNotes = (await exists(notesPath)) ? readNotesMap(await Bun.file(notesPath).text(), "data/notes.tsv") : new Map<string, string[]>();
const usedNoteKeys = new Set<string>();

const state = new KyotoCorpusState();
const works: Work[] = [];

for (const strat of STRATAGEMS) {
  const doc = docById.get(strat.kyotoDoc);
  if (!doc) throw new Error(`zhanguoce: missing Kyoto document ${strat.kyotoDoc}`);
  const segs = segmentStratagem(doc);
  const english = readTsvMap(await Bun.file(join(DATA, "en", `${strat.slug}.tsv`)).text(), `data/en/${strat.slug}.tsv`);
  if (english.size !== segs.length) {
    throw new Error(`${strat.slug}: data/en/${strat.slug}.tsv has ${english.size} rows, expected ${segs.length}`);
  }

  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  for (const seg of segs) {
    const rowId = `${strat.slug}.${seg.index}`;
    const enText = english.get(rowId);
    if (!enText) throw new Error(`${strat.slug}: missing English for ${rowId}`);

    const noteKeys = (allNotes.get(rowId) ?? []).map((note, idx) => {
      usedNoteKeys.add(rowId);
      const key = `${rowId}-n${idx + 1}`;
      workNotes[key] = `<p>${noteHtml(note)}</p>`;
      return key;
    });

    const lines: Piece[][] = seg.sentences.map((sent) =>
      sent.tokens.map((tok): Piece => [tok.form, [state.analysisFor(tok, table)]]),
    );
    const src: SourceUnit = { key: `kyoto-${strat.number}.${seg.index}`, kind: "stanza", label: String(seg.index), lines };
    const en: TextUnit = {
      key: `en-${strat.number}.${seg.index}`,
      kind: "prose",
      lines: [enText],
      ...(noteKeys.length ? { notes: noteKeys } : {}),
    };
    rows.push({ id: String(seg.index), sides: { lzh: [src], en: [en] } });
  }
  works.push({ slug: strat.slug, rows, analyses: table.list, notes: workNotes });
}

const orphanNotes = [...allNotes.keys()].filter((k) => !usedNoteKeys.has(k));
if (orphanNotes.length) throw new Error(`Unused note keys in data/notes.tsv: ${orphanNotes.join(", ")}`);

const chars = new Set([...state.uses.keys()].flatMap((lemma) => [...lemma]));
const lookups = {
  wiktionary: parseWiktionary(await Bun.file(join(DATA, "wiktionary.jsonl")).text()),
  unihan: parseUnihanReadings(await readCache(FILES.readings), chars),
};
const { records, coverage } = state.buildDictionary(lookups);

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides, { markPosition: true });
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
  (lemma, morph) => state.glossFor(lemma, morph, records),
  (_lemma, morph) => parseMorph(morph).upos.toLowerCase(),
);
console.log(statsLine("TOTAL", rowCount, total));
console.log(`labelled morphologies: ${state.labelled.size}; lemmas: ${state.uses.size}, Wiktionary ${coverage.wiktionary}, ` +
  `Unihan ${coverage.unihan}, reading ${coverage.reading}; lexicon: ${concordance.size}`);
