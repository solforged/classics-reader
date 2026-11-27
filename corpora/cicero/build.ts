// Builds the Cicero Reader into generated/cicero/, one work per speech or dialogue. Run `READER=cicero bun run fetch`
// first. The Latin (Perseus) is the text; each printed word takes LASLA's annotation of the same word, paired a
// section at a time (packs/lat/build/align.ts alignProse, annotate.ts). Rows are the sections, which the Latin, the
// English and LASLA number alike; a section's paragraphs, verse quotations and speakers are the edition's.
import { join } from "node:path";
import { pack as latin } from "../../packs/lat";
import { alignProse, type PrintedWord } from "../../packs/lat/build/align";
import { LatinAnnotator } from "../../packs/lat/build/annotate";
import { parseFrieze } from "../../packs/lat/build/frieze";
import { laslaWords, readLasla, repairLasla, type LaslaToken, type LaslaWord } from "../../packs/lat/build/lasla";
import { ParadigmBuilder } from "../../packs/lat/build/paradigms";
import { parseExtract } from "../../packs/lat/build/wiktionary";
import type { LatinParadigm } from "../../packs/lat/paradigm";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { repairEnglish } from "./alignment";
import { CACHE, WIKTIONARY } from "./fetch";
import { parseSections } from "./lib/perseus";
import { site } from "./site";
import { AENEID_BOOKS, aeneidFile, laslaFile, perseusFile, WORKS } from "./sources";

const read = (rel: string) => Bun.file(join(CACHE, rel)).text();
const esc = (text: string) => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

if (site.works.map((w) => w.slug).join() !== WORKS.map((w) => w.slug).join()) {
  throw new Error("The site lists other works than the sources");
}

const aeneid: LaslaWord[] = [];
for (let book = 1; book <= AENEID_BOOKS; book++) aeneid.push(...laslaWords(await read(aeneidFile(book))));
const lasla = new Map<string, string>();
const repaired: string[] = [];
for (const work of WORKS) {
  const fixed = repairLasla(await read(laslaFile(work)));
  lasla.set(work.slug, fixed.source);
  repaired.push(...fixed.repaired);
}
const annotator = new LatinAnnotator({ aeneid, corpus: [...lasla.values()].flatMap(laslaWords), frieze: parseFrieze(await read("frieze.xml")) });

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides);
const paradigms = new ParadigmBuilder();
const works: Work[] = [];
const summaries: string[] = [];
let dropped = 0;
let noteCount = 0;

for (const info of WORKS) {
  const what = info.slug;
  const latinText = parseSections(await read(perseusFile(info, info.latin)), { speech: info.speech, notes: false, what: `${what} Latin` });
  const english = parseSections(repairEnglish(info.slug, await read(perseusFile(info, info.english))),
    { speech: info.speech, notes: true, what: `${what} English` });
  // LASLA's tokens per section. The Catilinarians' file has one book per speech; the dialogues' none.
  const tokens = new Map<string, LaslaToken[]>();
  for (const line of readLasla(lasla.get(info.slug)!)) {
    if (line.book !== Number(info.speech ?? 1)) throw new Error(`${what}: LASLA cites book ${line.book}`);
    tokens.set(line.line, [...tokens.get(line.line) ?? [], ...line.tokens]);
  }
  const numbers = latinText.sections.map((s) => s.n).join();
  if (english.sections.map((s) => s.n).join() !== numbers || [...tokens.keys()].join() !== numbers) {
    throw new Error(`${what}: the Latin, the English and LASLA number their sections differently`);
  }

  const table = new AnalysisTable();
  const notes: Record<string, string> = {};
  const rows = latinText.sections.map((section, s): Row => {
    // A paragraph's lines as text and words; each word's index into the section's printed words.
    const words: PrintedWord[] = [];
    const parts = section.paragraphs.map((paragraph) => paragraph.lines.map((line) =>
      line.split(/(\p{L}+)/u).filter(Boolean).map((part): string | number => {
        if (!/^\p{L}/u.test(part)) return part;
        words.push({ surface: part, cite: section.n });
        return words.length - 1;
      })));
    const { aligned, dropped: left } = alignProse(words, tokens.get(section.n)!, (surface, token) => annotator.isOtherWord(surface, token));
    dropped += left;
    const ids = aligned.map((word) => annotator.wordIds(word, table));
    aligned.forEach((word, i) => paradigms.attest(word.surface, ids[i]!.map((id) => table.list[id]!)));
    const la = section.paragraphs.map((paragraph, p): SourceUnit => ({
      key: `la-${p + 1}`,
      kind: paragraph.kind === "verse" ? "stanza" : "prose",
      ...(paragraph.speaker ? { speaker: paragraph.speaker } : {}),
      lines: parts[p]!.map((line) => line.map((part): Piece => (typeof part === "string" ? part : [words[part]!.surface, ids[part]!]))),
    }));
    const en = english.sections[s]!.paragraphs.map((paragraph, p): TextUnit => {
      const keys = paragraph.notes.map((note, k) => {
        const key = `n-${section.n}-${p + 1}-${k + 1}`;
        notes[key] = `<p>${esc(note)}</p>`;
        return key;
      });
      noteCount += keys.length;
      return {
        key: `en-${p + 1}`,
        kind: paragraph.kind === "verse" ? "stanza" : "prose",
        lines: paragraph.lines,
        ...(paragraph.speaker ? { speaker: paragraph.speaker } : {}),
        ...(keys.length ? { notes: keys } : {}),
      };
    });
    return { id: section.n, sides: { la, en } };
  });
  const analyses = table.list;
  for (const a of analyses) paradigms.use(a);
  const work: Work = { slug: info.slug, rows, analyses, notes, ...(english.intro.length ? { intro: english.intro.map(esc) } : {}) };
  works.push(work);
  await outputs.writeWork(work);
  summaries.push(statsLine(work.slug, rows.length, concordance.addWork(work.slug, rows, analyses)));
}

// Dictionary records and inflection tables for every lemma the works use: Wiktionary's tables, from the extract kept in
// data/, with the forms LASLA attests in the works.
const records = annotator.records(works.flatMap((work) => work.analyses), await read("lewis-short.xml"));
const tables = new Map<string, LatinParadigm[]>();
for (const paradigm of paradigms.build(parseExtract(await Bun.file(WIKTIONARY).text()))) {
  const key = latin.fold(paradigm.lemma);
  tables.set(key, [...tables.get(key) ?? [], paradigm]);
}
const tableCount = (source: LatinParadigm["source"]) => [...tables.values()].flat().filter((p) => p.source === source).length;

await outputs.writeShards("lex", records);
await outputs.writeShards("para", tables);
await concordance.write(outputs, annotator.glossFor);
for (const line of summaries) console.log(line);
let words = 0;
let glossed = 0;
for (const work of works) {
  for (const unit of work.rows.flatMap((row) => row.sides.la as SourceUnit[])) {
    for (const piece of unit.lines.flat()) {
      if (typeof piece === "string") continue;
      words++;
      if (piece[1].some((id) => records.has(latin.fold(work.analyses[id]![0])))) glossed++;
    }
  }
}
const { counts } = annotator;
console.log(`works: ${works.length}; sections: ${works.reduce((n, w) => n + w.rows.length, 0)}; translator's notes: ${noteCount}; ` +
  `LASLA ranges repaired: ${repaired.length} (${[...new Set(repaired)].join(", ")})`);
console.log(`words with a dictionary entry: ${(100 * glossed / words).toFixed(1)}% of ${words}`);
console.log(`printed words: ${counts.same} as LASLA, ${counts.spelling} spelled differently, ${counts.reading} other readings ` +
  `(${counts.candidates} with candidates, ${counts.unanalysed} without); LASLA words: ${counts.words}, tokens the text lacks: ${dropped}`);
console.log(`labelled morphologies: ${annotator.labelled.size}; lemmas: ${annotator.displayLemmas.size}, ${annotator.unmarkedLemmas} ` +
  `without a Frieze headword form; with a dictionary entry: ${records.size} (Lewis and Short ${annotator.lewisShort.found}, ` +
  `${annotator.lewisShort.variant} under another headword); concordance lemmas: ${concordance.size}`);
console.log(`inflection tables: ${tableCount("wiktionary")} from Wiktionary, ${tableCount("edition")} of attested forms only`);
