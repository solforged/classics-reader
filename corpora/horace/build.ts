// Builds the Odes into generated/horace/, one work per ode. Run `READER=horace bun run fetch` first.
// Shorey and Laing's Latin (Perseus) is the text; each printed word takes LASLA's annotation of the same word
// (alignment.ts, packs/lat/build/annotate.ts). Rows are the Latin stanzas, beside the same lines of Conington's
// English, which keeps the Latin's line count in all but two of the odes he translated; those two, like a stichic ode,
// are one row.
import { join } from "node:path";
import { pack as latin } from "../../packs/lat";
import { alignWords, type PrintedWord } from "../../packs/lat/build/align";
import { LatinAnnotator } from "../../packs/lat/build/annotate";
import { parseFrieze } from "../../packs/lat/build/frieze";
import { laslaWords, readLasla, repairLasla, type LaslaToken, type LaslaWord } from "../../packs/lat/build/lasla";
import { ParadigmBuilder } from "../../packs/lat/build/paradigms";
import { parseExtract } from "../../packs/lat/build/wiktionary";
import type { LatinParadigm } from "../../packs/lat/paradigm";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { MISCOUNTED, READINGS } from "./alignment";
import { CACHE, WIKTIONARY } from "./fetch";
import { parseOdes, type Poem } from "./lib/perseus";
import { site, UNTRANSLATED } from "./site";
import { AENEID_BOOKS, aeneidFile, BOOKS, laslaFile } from "./sources";

const read = (rel: string) => Bun.file(join(CACHE, rel)).text();

const aeneid: LaslaWord[] = [];
for (let book = 1; book <= AENEID_BOOKS; book++) aeneid.push(...laslaWords(await read(aeneidFile(book))));
const odes: string[] = [];
for (let book = 1; book <= BOOKS; book++) odes.push(repairLasla(await read(laslaFile(book))).source);
const annotator = new LatinAnnotator({ aeneid, corpus: odes.flatMap(laslaWords), frieze: parseFrieze(await read("frieze.xml")) });

// LASLA's tokens per ode, in order.
const laslaTokens = new Map<string, LaslaToken[]>();
for (const line of odes.flatMap((source) => readLasla(source))) {
  const key = `${line.book}.${line.poem}`;
  laslaTokens.set(key, [...laslaTokens.get(key) ?? [], ...line.tokens]);
}

const latinOdes = parseOdes(await read("shorey-laing.xml"));
const english = new Map(parseOdes(await read("conington.xml")).map((poem) => [`${poem.book}.${poem.n}`, poem]));
const translated = latinOdes.filter((poem) => english.has(`${poem.book}.${poem.n}`)).map((poem) => `${poem.book}.${poem.n}`);
if (english.size !== translated.length || latinOdes.length - translated.length !== UNTRANSLATED.size ||
  translated.some((key) => UNTRANSLATED.has(key))) {
  throw new Error(`Conington's odes differ from the Latin's, less ${[...UNTRANSLATED].join(", ")}`);
}
if (site.works.map((w) => w.slug).join() !== latinOdes.map((p) => `odes-${p.book}-${p.n}`).join()) {
  throw new Error("The site lists other works than the odes of the text");
}

/** A line's parts: the text between words, and each word's letters with its index into the ode's words. */
type LinePart = string | readonly [string, number];

/**
 * An ode's lines as parts, and its printed words. A line ending in a word broken by a hyphen (u-) carries it on into the
 * next line's first word (xorius): both parts are the one word (uxorius), cited at the line it starts on.
 */
function lineParts(poem: Poem): { parts: LinePart[][]; words: PrintedWord[] } {
  const words: PrintedWord[] = [];
  let broken = false;
  const parts = poem.stanzas.flatMap((stanza) => stanza.lines).map((line) => {
    const out: LinePart[] = [];
    for (const part of line.text.split(/(\p{L}+)/u).filter(Boolean)) {
      if (!/^\p{L}/u.test(part)) {
        out.push(part);
        continue;
      }
      if (broken) words.at(-1)!.surface += part;
      else words.push({ surface: part, cite: `${poem.book}.${poem.n}.${line.n}` });
      broken = false;
      out.push([part, words.length - 1]);
    }
    broken = /\p{L}-$/u.test(line.text);
    return out;
  });
  if (broken) throw new Error(`Odes ${poem.book}.${poem.n} ends in a broken word`);
  return { parts, words };
}

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides);
const paradigms = new ParadigmBuilder();
const used = new Set<string>();
const works: Work[] = [];
const summaries: string[] = [];
let stanzaRows = 0;
let broken = 0;
for (const poem of latinOdes) {
  const key = `${poem.book}.${poem.n}`;
  const { parts, words } = lineParts(poem);
  const aligned = alignWords(`Odes ${key}`, words, laslaTokens.get(key) ?? [], READINGS, used);
  const table = new AnalysisTable();
  const ids = aligned.map((word) => annotator.wordIds(word, table));
  const analyses = table.list;
  for (const a of analyses) paradigms.use(a);
  aligned.forEach((word, i) => paradigms.attest(word.surface, ids[i]!.map((id) => analyses[id]!)));
  broken += parts.flat().filter((part) => typeof part !== "string").length - words.length;
  const lines = parts.map((line) => line.map((part): Piece => (typeof part === "string" ? part : [part[0], ids[part[1]]!])));

  const translation = english.get(key);
  const latinStanzas = poem.stanzas.map((stanza): SourceUnit => {
    const first = stanza.lines[0]!.n;
    return { key: `sl-${first}`, kind: "stanza", firstLine: first, lines: lines.slice(first - 1, first - 1 + stanza.lines.length) };
  });
  const englishLines = translation?.stanzas.flatMap((stanza) => stanza.lines) ?? [];
  const speakers = new Map(translation?.stanzas.filter((s) => s.speaker).map((s) => [s.lines[0]!.n, s.speaker!]) ?? []);
  // Conington keeps the Latin's line count, so each Latin stanza has its lines of his, in all but two odes.
  if (translation && MISCOUNTED.has(key) === (englishLines.length === lines.length)) {
    throw new Error(`Odes ${key}: Conington has ${englishLines.length} lines, the Latin ${lines.length}; update MISCOUNTED`);
  }
  const stanzaByStanza = poem.stanzas.length > 1 && !MISCOUNTED.has(key);
  const rows: Row[] = stanzaByStanza
    ? latinStanzas.map((unit): Row => {
      const first = unit.firstLine!;
      const speaker = speakers.get(first);
      const en: TextUnit = {
        key: `co-${first}`, kind: "stanza",
        lines: englishLines.slice(first - 1, first - 1 + unit.lines.length).map((line) => line.text),
        ...(speaker ? { speaker } : {}),
      };
      return { id: `${key}.${first}`, sides: { la: [unit], en: [en] } };
    })
    : [{
      id: `${key}.1`,
      sides: {
        la: latinStanzas,
        en: (translation?.stanzas ?? []).map((stanza): TextUnit => ({
          key: `co-${stanza.lines[0]!.n}`, kind: "stanza", lines: stanza.lines.map((line) => line.text),
        })),
      },
    }];
  if (stanzaByStanza) stanzaRows += rows.length;
  if (speakers.size && !stanzaByStanza) throw new Error(`Odes ${key}: Conington's speakers need the Latin's stanzas`);
  const work: Work = { slug: `odes-${poem.book}-${poem.n}`, rows, analyses, notes: {} };
  works.push(work);
  await outputs.writeWork(work);
  summaries.push(statsLine(work.slug, rows.length, concordance.addWork(work.slug, rows, analyses)));
}
const unused = Object.keys(READINGS).filter((k) => !used.has(k));
if (unused.length) throw new Error(`READINGS not found in the text: ${unused.join(", ")}`);

// Dictionary records and inflection tables for every lemma the odes use: Wiktionary's tables, from the extract kept in
// data/, with the forms LASLA attests in the odes.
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
const lineCount = latinOdes.reduce((n, poem) => n + poem.stanzas.reduce((m, stanza) => m + stanza.lines.length, 0), 0);
console.log(`odes: ${latinOdes.length}, ${lineCount} lines; rows: ${stanzaRows} stanzas, ` +
  `${works.reduce((n, w) => n + w.rows.length, 0) - stanzaRows} whole odes; words broken across lines: ${broken}`);
const { counts } = annotator;
// Printed words whose lemma has a dictionary entry.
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
console.log(`words with a dictionary entry: ${(100 * glossed / words).toFixed(1)}% of ${words}`);
console.log(`printed words: ${counts.same} as LASLA, ${counts.spelling} spelled differently, ${counts.reading} other readings ` +
  `(${counts.candidates} with candidates, ${counts.unanalysed} without); LASLA words: ${counts.words}`);
console.log(`labelled morphologies: ${annotator.labelled.size}; lemmas: ${annotator.displayLemmas.size}, ${annotator.unmarkedLemmas} ` +
  `without a Frieze headword form; with a dictionary entry: ${records.size} (Lewis and Short ${annotator.lewisShort.found}, ${annotator.lewisShort.variant} under another headword); concordance lemmas: ${concordance.size}`);
console.log(`inflection tables: ${tableCount("wiktionary")} from Wiktionary, ${tableCount("edition")} of attested forms only`);
