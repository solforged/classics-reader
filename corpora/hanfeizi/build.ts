// Builds the Han Feizi chapters into generated/hanfeizi/. Run `READER=hanfeizi bun run fetch` first.
// Chinese text comes from the pinned Chinese Wikisource revisions verified against Stanza-tagged CoNLL-U in
// data/conllu/; English prose lives in data/en/<slug>.tsv and optional translator's notes in data/notes.tsv.
import { exists } from "node:fs/promises";
import { join } from "node:path";
import type { DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import { pack as chinese } from "../../packs/lzh";
import { dictionaryRecord, firstPinyin, type LemmaUse } from "../../packs/lzh/build/dictionary";
import { kyotoMorph } from "../../packs/lzh/build/morph";
import { parseUnihanReadings, parseUnihanVariants } from "../../packs/lzh/build/unihan";
import { parseWiktionary } from "../../packs/lzh/build/wiktionary";
import { fold } from "../../packs/lzh/spelling";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine, type WorkCounts } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { CACHE as DIR, DATA } from "./fetch";
import { parseChapterConllu, type StanzaToken, type TaggedRow } from "./lib/conllu";
import { parseWikisourceChapter } from "./lib/wikisource";
import { site } from "./site";
import { CHAPTERS, CACHE as FILES } from "./sources";

const HAN = /\p{Script=Han}/u;
const readCache = (rel: string) => Bun.file(join(DIR, rel)).text();

function readTsvMap(text: string, label: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const raw of text.split("\n")) {
    if (!raw.trim()) continue;
    const tab = raw.indexOf("\t");
    if (tab < 1) throw new Error(`${label}: malformed TSV line: ${raw}`);
    const key = raw.slice(0, tab);
    const val = raw.slice(tab + 1);
    if (out.has(key)) throw new Error(`${label}: duplicate key ${key}`);
    out.set(key, val);
  }
  return out;
}

function readNotesMap(text: string, label: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const raw of text.split("\n")) {
    if (!raw.trim()) continue;
    const tab = raw.indexOf("\t");
    if (tab < 1) throw new Error(`${label}: malformed TSV line: ${raw}`);
    const key = raw.slice(0, tab);
    const val = raw.slice(tab + 1);
    const list = out.get(key) ?? [];
    list.push(val);
    out.set(key, list);
  }
  return out;
}

const esc = (s: string): string => s.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

/** Formats a translator's note to safe HTML, wrapping Chinese spans in lang="lzh-Hant". */
function noteHtml(note: string): string {
  return esc(note).replace(/([\p{Script=Han}，。、；：？！「」『』《》]+)/gu, '<span lang="lzh-Hant">$1</span>');
}

// Validate Unihan variants file parses cleanly (keeps parity with Analects checks).
parseUnihanVariants(await readCache(FILES.variants));

const labelled = new Set<string>();
const uses = new Map<string, LemmaUse>();
const bump = (map: Map<string, Map<string, number>>, upos: string, key: string) => {
  const counts = map.get(upos) ?? new Map<string, number>();
  counts.set(key, (counts.get(key) ?? 0) + 1);
  map.set(upos, counts);
};

function analysisFor(token: StanzaToken, table: AnalysisTable): number {
  const lemma = fold(token.lemma);
  const morph = kyotoMorph(token);
  if (!labelled.has(morph)) {
    chinese.describeMorph(morph); // Throws on any unlabelled word class, feature, value or Kyoto semantic class.
    labelled.add(morph);
  }
  let use = uses.get(lemma);
  if (!use) uses.set(lemma, use = { lemma, morphs: new Map(), glosses: new Map() });
  bump(use.morphs, token.upos, morph);
  return table.add([lemma, morph, "e"]);
}

/**
 * Interleaves a row's tagged Han tokens with the exact punctuation from each sentence's # text,
 * throwing if any character fails to align.
 */
function rowPieces(tagged: TaggedRow, table: AnalysisTable): Piece[] {
  const pieces: Piece[] = [];
  for (const sent of tagged.sentences) {
    const chars = [...sent.text];
    let pos = 0;
    let punct = "";
    const flushPunct = () => {
      if (punct) {
        pieces.push(punct);
        punct = "";
      }
    };
    for (const token of sent.tokens) {
      while (pos < chars.length && !HAN.test(chars[pos]!)) {
        punct += chars[pos]!;
        pos++;
      }
      flushPunct();
      const formChars = [...token.form];
      const slice = chars.slice(pos, pos + formChars.length).join("");
      if (slice !== token.form) {
        throw new Error(`${sent.id}: token "${token.form}" does not match text slice "${slice}" at offset ${pos}`);
      }
      pieces.push([token.form, [analysisFor(token, table)]]);
      pos += formChars.length;
    }
    while (pos < chars.length) {
      if (HAN.test(chars[pos]!)) throw new Error(`${sent.id}: trailing untagged Han character "${chars[pos]}"`);
      punct += chars[pos]!;
      pos++;
    }
    flushPunct();
  }
  return pieces;
}

const notesPath = join(DATA, "notes.tsv");
const allNotes = (await exists(notesPath)) ? readNotesMap(await Bun.file(notesPath).text(), "data/notes.tsv") : new Map<string, string[]>();
const usedNoteKeys = new Set<string>();

const works: Work[] = [];
for (const ch of CHAPTERS) {
  const raw = await readCache(FILES.chapter(ch.slug));
  const parsed = parseWikisourceChapter(raw, ch.slug);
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
    if (tagged.text !== src.text) {
      throw new Error(`${ch.slug}.${src.index}: CoNLL-U text differs from Wikisource revision ${ch.revid}`);
    }
    if (tagged.continues !== src.continues) {
      throw new Error(`${ch.slug}.${src.index}: CoNLL-U # continues differs from Wikisource parser`);
    }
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
      lines: [rowPieces(tagged, table)],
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

// Verify every note key in data/notes.tsv actually attaches to a built row.
const orphanNotes = [...allNotes.keys()].filter((k) => !usedNoteKeys.has(k));
if (orphanNotes.length) throw new Error(`Unused note keys in data/notes.tsv: ${orphanNotes.join(", ")}`);

// Dictionary records for every folded lemma from Wiktionary + Unihan.
const chars = new Set([...uses.keys()].flatMap((lemma) => [...lemma]));
const lookups = {
  wiktionary: parseWiktionary(await Bun.file(join(DATA, "wiktionary.jsonl")).text()),
  unihan: parseUnihanReadings(await readCache(FILES.readings), chars),
};
const records = new Map<string, DictHit>();
const coverage = { wiktionary: 0, unihan: 0, reading: 0 };
for (const use of uses.values()) {
  const record = dictionaryRecord(use, lookups);
  records.set(chinese.fold(use.lemma), record);
  if (record.entries.wiktionary) coverage.wiktionary++;
  if (record.entries.unihan) coverage.unihan++;
  if (record.reading) coverage.reading++;
}

const stripHtml = (html: string): string =>
  html.replace(/<[^>]+>/gu, "").replace(/&amp;/gu, "&").replace(/&lt;/gu, "<").replace(/&gt;/gu, ">").replace(/\s+/gu, " ").trim();

const shorten = (text: string, max = 72): string => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

/** Short lexicon gloss: pinyin + Unihan summary for single characters (or Wiktionary sense for compounds). */
function glossFor(lemma: string, morph: string): string {
  const record = records.get(chinese.fold(lemma));
  const upos = parseMorph(morph).upos;
  const reading = record?.reading ? `${firstPinyin(record.reading)} · ` : "";
  const unihanDef = lookups.unihan.get(lemma)?.definition?.replace(/;\s*Kangxi radical \d+/gu, "").trim();
  if (unihanDef) return `${reading}${shorten(unihanDef)}`;
  const sections = record?.entries.wiktionary?.[0]?.sections ?? [];
  const preferred = sections.find((s) => s.classes?.includes(upos)) ?? sections[0];
  const rawWikt = preferred?.senses?.[0]?.gloss;
  if (rawWikt) {
    const cleaned = stripHtml(rawWikt).replace(/^\([^)]+\)\s*/u, "");
    if (cleaned) return `${reading}${shorten(cleaned)}`;
  }
  return reading.replace(/ · $/u, "");
}

const outputs = new Outputs(site.id);
await outputs.reset();
// Classical Chinese prose has no spaces; `context: 24` excerpts 24 chars around each marked occurrence.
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
await concordance.write(outputs, glossFor, (_lemma, morph) => parseMorph(morph).upos.toLowerCase());
console.log(statsLine("TOTAL", rowCount, total));
console.log(`labelled morphologies: ${labelled.size}; lemmas: ${uses.size}, with Wiktionary ${coverage.wiktionary}, ` +
  `Unihan ${coverage.unihan}, a reading ${coverage.reading}; lexicon entries: ${concordance.size}`);
