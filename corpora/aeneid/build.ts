// Builds Aeneid book 1 into generated/aeneid/. Run `READER=aeneid bun run fetch` first.
// Greenough's Latin (Perseus) is the text; each printed word takes LASLA's annotation of the same word (alignment.ts,
// packs/lat/build/annotate.ts).
// Rows are Greenough's paragraphs, which Williams's English follows card by card.
import { join } from "node:path";
import { pack as latin } from "../../packs/lat";
import { LatinAnnotator } from "../../packs/lat/build/annotate";
import { parseFrieze } from "../../packs/lat/build/frieze";
import { laslaWords, readLasla, type LaslaWord } from "../../packs/lat/build/lasla";
import { ParadigmBuilder } from "../../packs/lat/build/paradigms";
import { readWiktionary } from "../../packs/lat/build/wiktionary";
import type { LatinParadigm } from "../../packs/lat/paradigm";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, Work } from "../../scripts/core/types";
import { alignLine, READINGS } from "./alignment";
import { CACHE } from "./fetch";
import { parseEnglish, parseLatin } from "./lib/perseus";
import { site } from "./site";
import { laslaFile } from "./sources";

const BOOK = 1;
const BOOKS = 12;
const read = (rel: string) => Bun.file(join(CACHE, rel)).text();

// LASLA across the whole Aeneid: Frieze's counts, and the readings of every written form (for Greenough's words that
// LASLA's edition does not have).
const aeneid: LaslaWord[] = [];
for (let book = 1; book <= BOOKS; book++) aeneid.push(...laslaWords(await read(laslaFile(book))));
const annotator = new LatinAnnotator({ aeneid, corpus: aeneid, frieze: parseFrieze(await read("frieze.xml")) });

const latinBook = parseLatin(await read("greenough.xml"), BOOK);
const english = parseEnglish(await read("williams.xml"), BOOK);
if (english.map((card) => card.start).join() !== latinBook.cards.join()) {
  throw new Error(`Williams's paragraphs (${english.map((c) => c.start).join()}) differ from Greenough's (${latinBook.cards.join()})`);
}
// LASLA prefixes book 1 with the four spurious lines "Ille ego qui quondam…" (cited 1*–4*), which Greenough omits.
const bookSource = await read(laslaFile(BOOK));
const laslaLines = readLasla(bookSource);
const spurious = laslaLines.filter((line) => line.line.endsWith("*")).map((line) => line.line);
if (spurious.join() !== "1*,2*,3*,4*") throw new Error(`Unexpected unnumbered LASLA lines: ${spurious.join()}`);
const numbered = laslaLines.filter((line) => !line.line.endsWith("*"));
if (numbered.length !== latinBook.lines.length || numbered.some((line, i) => line.line !== String(i + 1))) {
  throw new Error(`LASLA numbers ${numbered.length} lines, Greenough ${latinBook.lines.length}`);
}

const table = new AnalysisTable();
const used = new Set<string>();
const linePieces = latinBook.lines.map((line): Piece[] => {
  const aligned = alignLine(line.n, line.text, numbered[line.n - 1]!.tokens, used);
  let next = 0;
  const pieces: Piece[] = line.text.split(/(\p{L}+)/u).filter(Boolean)
    .map((part) => (/^\p{L}/u.test(part) ? [part, annotator.wordIds(aligned[next++]!, table)] : part));
  // Greenough brackets the lines he judges spurious.
  return line.bracketed ? ["[", ...pieces, "]"] : pieces;
});
const unused = Object.keys(READINGS).filter((key) => !used.has(key));
if (unused.length) throw new Error(`READINGS not found in the text: ${unused.join(", ")}`);

const rows: Row[] = latinBook.cards.map((start, i) => {
  const end = (latinBook.cards[i + 1] ?? latinBook.lines.length + 1) - 1;
  return {
    id: `${BOOK}.${start}`,
    sides: {
      la: [{ key: `gr-${start}-${end}`, kind: "stanza", firstLine: start, lines: linePieces.slice(start - 1, end) }],
      en: [{ key: `wi-${start}`, kind: "stanza", stichic: true, lines: english[i]!.lines }],
    },
  };
});
const work: Work = { slug: "aeneid-1", rows, analyses: table.list, notes: {} };
if (site.works.length !== 1 || site.works[0]!.slug !== work.slug) throw new Error("The site lists other works than Aeneid 1");

const records = annotator.records(work.analyses, await read("lewis-short.xml"));

// Match the shared Wiktionary tables to the forms LASLA attests in this reader.
const paradigms = new ParadigmBuilder();
for (const analysis of work.analyses) paradigms.use(analysis);
for (const pieces of linePieces) {
  for (const piece of pieces) if (typeof piece !== "string") paradigms.attest(piece[0], piece[1].map((id) => work.analyses[id]!));
}
const tables = new Map<string, LatinParadigm[]>();
for (const paradigm of paradigms.build(await readWiktionary(laslaWords(bookSource).map((word) => word.lemma)))) {
  const key = latin.fold(paradigm.lemma);
  tables.set(key, [...tables.get(key) ?? [], paradigm]);
}
const tableCount = (source: LatinParadigm["source"]) => [...tables.values()].flat().filter((p) => p.source === source).length;

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides);
await outputs.writeWork(work);
const stats = concordance.addWork(work.slug, work.rows, work.analyses);
await outputs.writeShards("lex", records);
await outputs.writeShards("para", tables);
await concordance.write(outputs, annotator.glossFor);
console.log(statsLine(work.slug, work.rows.length, stats));
console.log(`lines: ${latinBook.lines.length} in ${rows.length} paragraphs; Williams ${english.reduce((n, c) => n + c.lines.length, 0)} lines`);
const { counts } = annotator;
console.log(`printed words: ${counts.same} as LASLA, ${counts.spelling} spelled differently, ${counts.reading} other readings ` +
  `(${counts.candidates} with candidates, ${counts.unanalysed} without); LASLA words: ${counts.words}`);
console.log(`labelled morphologies: ${annotator.labelled.size}; lemmas: ${annotator.displayLemmas.size}, ${annotator.unmarkedLemmas} without a Frieze headword form; ` +
  `with a dictionary entry: ${records.size} (Lewis and Short ${annotator.lewisShort.found}, ${annotator.lewisShort.variant} under another headword); concordance lemmas: ${concordance.size}`);
console.log(`inflection tables: ${tableCount("wiktionary")} from Wiktionary, ${tableCount("edition")} of attested forms only`);
