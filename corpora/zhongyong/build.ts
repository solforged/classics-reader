// Builds The Doctrine of the Mean into generated/zhongyong/. Run `READER=zhongyong bun run fetch` first.
import { join } from "node:path";
import { parseMorph } from "../../src/lib/morph";
import { alignKyotoToPunctuated, KyotoCorpusState, parseKyotoDocs, parseLeggeWikisource } from "../../packs/lzh/build/kyoto";
import { parseUnihanReadings, parseUnihanVariants } from "../../packs/lzh/build/unihan";
import { parseWiktionary } from "../../packs/lzh/build/wiktionary";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Row, SourceUnit, TextUnit } from "../../scripts/core/types";
import { CACHE as DIR, DATA } from "./fetch";
import { site } from "./site";
import { CACHE as FILES } from "./sources";

const readCache = (rel: string) => Bun.file(join(DIR, rel)).text();
parseUnihanVariants(await readCache(FILES.variants));

const [doc] = parseKyotoDocs(await readCache(FILES.kyoto));
if (!doc) throw new Error("zhongyong: missing Kyoto document");
const pairs = parseLeggeWikisource(await readCache(FILES.legge), "zhongyong");
const aligned = alignKyotoToPunctuated(doc.tokens, pairs.map((p) => p.zh), "zhongyong");

const state = new KyotoCorpusState();
const table = new AnalysisTable();
const rows: Row[] = pairs.map((pair, i) => {
  const n = i + 1;
  const src: SourceUnit = { key: `kyoto-${n}`, kind: "prose", lines: [state.blockPieces(aligned.blocks[i]!, table)] };
  const en: TextUnit[] = pair.en.map((para, j) => ({ key: `legge-${n}${j ? `.${j + 1}` : ""}`, kind: "prose", lines: [para] }));
  return { id: String(n), sides: { lzh: [src], en } };
});

const chars = new Set([...state.uses.keys()].flatMap((lemma) => [...lemma]));
const lookups = {
  wiktionary: parseWiktionary(await Bun.file(join(DATA, "wiktionary.jsonl")).text()),
  unihan: parseUnihanReadings(await readCache(FILES.readings), chars),
};
const { records, coverage } = state.buildDictionary(lookups);

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides, { markPosition: true, context: 24 });
const work = { slug: "zhongyong", rows, analyses: table.list, notes: {} };
await outputs.writeWork(work);
const counts = concordance.addWork(work.slug, work.rows, work.analyses);
await outputs.writeShards("lex", records);
await concordance.write(
  outputs,
  (lemma, morph) => state.glossFor(lemma, morph, records),
  (_lemma, morph) => parseMorph(morph).upos.toLowerCase(),
);
console.log(statsLine("zhongyong", rows.length, counts));
console.log(`aligned: ${aligned.same}/${aligned.kyotoChars} chars exact (${aligned.diffs} edits); lemmas: ${state.uses.size}, ` +
  `Wiktionary ${coverage.wiktionary}, Unihan ${coverage.unihan}, reading ${coverage.reading}; lexicon: ${concordance.size}`);
