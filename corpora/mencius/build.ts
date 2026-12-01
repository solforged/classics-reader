// Builds all fourteen books of Mencius into generated/mencius/. Run `READER=mencius bun run fetch` first.
import { join } from "node:path";
import { parseMorph } from "../../src/lib/morph";
import { alignKyotoToPunctuated, KyotoCorpusState, parseKyotoDocs, parseLeggeWikisource } from "../../packs/lzh/build/kyoto";
import { parseUnihanReadings, parseUnihanVariants } from "../../packs/lzh/build/unihan";
import { parseWiktionary } from "../../packs/lzh/build/wiktionary";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine, type WorkCounts } from "../../scripts/core/outputs";
import type { Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { CACHE as DIR, DATA } from "./fetch";
import { site } from "./site";
import { BOOKS, CACHE as FILES } from "./sources";

const readCache = (rel: string) => Bun.file(join(DIR, rel)).text();
parseUnihanVariants(await readCache(FILES.variants));

const docs = parseKyotoDocs(await readCache(FILES.kyoto));
const docById = new Map(docs.map((d) => [d.id, d]));

const state = new KyotoCorpusState();
const works: Work[] = [];
let totalSame = 0;
let totalKyoto = 0;
let totalDiffs = 0;

for (const book of BOOKS) {
  const doc = docById.get(book.kyotoDoc);
  if (!doc) throw new Error(`mencius: missing Kyoto document ${book.kyotoDoc}`);
  const pairs = parseLeggeWikisource(await readCache(FILES.legge(book.slug)), book.slug);
  const aligned = alignKyotoToPunctuated(doc.tokens, pairs.map((p) => p.zh), book.slug);
  totalSame += aligned.same;
  totalKyoto += aligned.kyotoChars;
  totalDiffs += aligned.diffs;

  const table = new AnalysisTable();
  const rows: Row[] = pairs.map((pair, i) => {
    const n = i + 1;
    const src: SourceUnit = { key: `kyoto-${book.code}-${n}`, kind: "prose", lines: [state.blockPieces(aligned.blocks[i]!, table)] };
    const en: TextUnit[] = pair.en.map((para, j) => ({ key: `legge-${book.code}-${n}${j ? `.${j + 1}` : ""}`, kind: "prose", lines: [para] }));
    return { id: String(n), sides: { lzh: [src], en } };
  });
  works.push({ slug: book.slug, rows, analyses: table.list, notes: {} });
}

const chars = new Set([...state.uses.keys()].flatMap((lemma) => [...lemma]));
const lookups = {
  wiktionary: parseWiktionary(await Bun.file(join(DATA, "wiktionary.jsonl")).text()),
  unihan: parseUnihanReadings(await readCache(FILES.readings), chars),
};
const { records, coverage } = state.buildDictionary(lookups);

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
  (lemma, morph) => state.glossFor(lemma, morph, records),
  (_lemma, morph) => parseMorph(morph).upos.toLowerCase(),
);
console.log(statsLine("TOTAL", rowCount, total));
console.log(`aligned: ${totalSame.toLocaleString()}/${totalKyoto.toLocaleString()} chars exact (${totalDiffs} edits); ` +
  `lemmas: ${state.uses.size}, Wiktionary ${coverage.wiktionary}, Unihan ${coverage.unihan}, reading ${coverage.reading}; lexicon: ${concordance.size}`);
