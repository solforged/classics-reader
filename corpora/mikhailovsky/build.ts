// Builds the Mikhailovsky edition into generated/mikhailovsky/. Run `READER=mikhailovsky bun run fetch` first.
//
// Reads N. K. Mikhailovsky's «Герои и толпа» (1882, Sections I–X) from the pinned Russian Wikisource wikitext,
// verifies each section's paragraphs character for character against the vendored UDPipe 2 CoNLL-U under data/conllu/,
// cuts long paragraphs (>140 Russian words) at sentence ends into balanced reader rows (marked `continues` so WorkPage
// opens only original paragraph starts with ¶), pairs them with data/en/<unit>.tsv and data/notes.tsv, and looks up
// every lemma in Wiktionary's Russian extract (data/wiktionary.jsonl) and the corpus glossary (lib/glossary.ts).
import { join } from "node:path";
import { pack } from "../../packs/rus";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { Wiktionary } from "../../scripts/core/wiktionary";
import type { Article, DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import { CACHE, DATA, WIKTIONARY } from "./fetch";
import { chunkSection } from "./lib/chunks";
import { parseConlluUnit, type Sentence } from "./lib/conllu";
import { buildGlossary } from "./lib/glossary";
import { parseWikiEssay } from "./lib/wiki";
import { site } from "./site";
import { CONLLU_SHA, SOURCES, WIKTIONARY_SHA } from "./sources";

/** Minimum share of common Russian tokens (excluding names and foreign words) that must have a dictionary entry. */
const MIN_COVERAGE = 0.94;

const sha256 = (bytes: Uint8Array): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function readPinnedBytes(path: string, expected: string, label: string): Promise<Uint8Array> {
  const bytes = await Bun.file(path).bytes();
  const actual = sha256(bytes);
  if (actual !== expected) throw new Error(`${label}: SHA-256 ${actual}, expected ${expected}`);
  return bytes;
}

const esc = (s: string): string => s.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

function parseTsvMap(text: string, label: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const tab = line.indexOf("\t");
    if (tab <= 0) throw new Error(`${label}: malformed TSV line ${JSON.stringify(line.slice(0, 60))}`);
    const key = line.slice(0, tab);
    const val = line.slice(tab + 1);
    if (map.has(key)) throw new Error(`${label}: duplicate key "${key}"`);
    map.set(key, val);
  }
  return map;
}

const rawWiki = new TextDecoder().decode(
  await readPinnedBytes(
    join(CACHE, "geroi-i-tolpa.wiki"),
    SOURCES["geroi-i-tolpa.wiki"]![1],
    "geroi-i-tolpa.wiki",
  ),
);
const essay = parseWikiEssay(rawWiki);
const wiktText = new TextDecoder().decode(await readPinnedBytes(WIKTIONARY, WIKTIONARY_SHA, "data/wiktionary.jsonl"));
const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
const glossary = buildGlossary(pack.fold);

/** Repairs UDPipe SynTagRus lemmatization quirks (fleeting vowels, emphatic -то clitics, superlatives, variants). */
const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  ротной: "ротный",
  молебн: "молебен",
  молебный: "молебен",
  моро: "мор",
  "этоова-ь": "это",
  "его-то": "он",
  жмяться: "жаться",
  реть: "реветь",
  колеблаться: "колебаться",
  "настолько-": "настолько",
  благороднейший: "благородный",
  подлейший: "подлый",
  приспособленнейший: "приспособленный",
  военно: "военный",
  патриция: "патриций",
  геликонид: "геликонида",
  стигмата: "стигмат",
  омерятить: "омерячить",
};

const noteTranslations = parseTsvMap(await Bun.file(join(DATA, "notes.tsv")).text(), "data/notes.tsv");

const WORK_PLANS: readonly { slug: string; unit: string; sectionKey: string }[] = Array.from({ length: 10 }, (_, i) => ({
  slug: `geroi-i-tolpa-${i + 1}`,
  unit: `s${i + 1}`,
  sectionKey: String(i + 1),
}));

const lemmas = new Map<string, { lemma: string; name: boolean; foreign: boolean; tokens: number }>();
const labelled = new Set<string>();
const usedNotes = new Set<string>();

function buildPieces(sentences: readonly Sentence[], table: AnalysisTable): Piece[] {
  const pieces: Piece[] = [];
  for (let s = 0; s < sentences.length; s++) {
    if (s > 0) pieces.push(" ");
    const surfaces = sentences[s]!.surfaces;
    for (let i = 0; i < surfaces.length; i++) {
      const surf = surfaces[i]!;
      if (!surf.words.length) {
        pieces.push(surf.form);
      } else {
        const ids = surf.words.map((w) => {
          const lemma = LEMMA_ALIASES[w.lemma] ?? w.lemma;
          if (!labelled.has(w.morph)) {
            pack.describeMorph(w.morph);
            labelled.add(w.morph);
          }
          const key = pack.fold(lemma);
          const { upos, feats } = parseMorph(w.morph);
          const isName = upos === "PROPN";
          const isForeign = upos === "X" || feats.Foreign?.includes("Yes") || !/[а-яё]/iu.test(lemma);
          const cur = lemmas.get(key);
          if (cur) {
            cur.tokens++;
            cur.name &&= isName;
            cur.foreign &&= isForeign;
          } else {
            lemmas.set(key, { lemma, name: isName, foreign: isForeign, tokens: 1 });
          }
          return table.add([lemma, w.morph, "e"]);
        });
        pieces.push([surf.form, ids]);
      }
      if (i < surfaces.length - 1 && surf.spaceAfter) pieces.push(" ");
    }
  }
  return pieces.reduce<Piece[]>((out, piece) => {
    if (typeof piece === "string" && typeof out.at(-1) === "string") out[out.length - 1] += piece;
    else out.push(piece);
    return out;
  }, []);
}

const works: Work[] = [];
for (const plan of WORK_PLANS) {
  const section = essay.sections.find((s) => s.key === plan.sectionKey);
  if (!section) throw new Error(`${plan.slug}: missing Wikisource section "${plan.sectionKey}"`);
  const conlluText = new TextDecoder().decode(
    await readPinnedBytes(join(DATA, "conllu", `${plan.unit}.conllu`), CONLLU_SHA[plan.unit]!, `data/conllu/${plan.unit}.conllu`),
  );
  const conlluPars = parseConlluUnit(conlluText, plan.unit);
  if (conlluPars.length !== section.paragraphs.length) {
    throw new Error(`${plan.unit}: CoNLL-U has ${conlluPars.length} paragraphs, source has ${section.paragraphs.length}`);
  }
  for (let i = 0; i < section.paragraphs.length; i++) {
    const srcPar = section.paragraphs[i]!;
    const cPar = conlluPars[i]!;
    if (srcPar.n !== cPar.par) throw new Error(`${plan.unit}: paragraph mismatch source ${srcPar.n} vs CoNLL-U ${cPar.par}`);
    if (srcPar.text !== cPar.text) {
      throw new Error(`${plan.unit} par ${srcPar.n}: CoNLL-U text differs from source`);
    }
  }

  const chunked = chunkSection(conlluPars);
  const enMap = parseTsvMap(await Bun.file(join(DATA, "en", `${plan.unit}.tsv`)).text(), `data/en/${plan.unit}.tsv`);
  if (enMap.size !== chunked.length) {
    throw new Error(`${plan.unit}: English TSV has ${enMap.size} rows, chunked Russian has ${chunked.length}`);
  }

  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  for (const ch of chunked) {
    const enText = enMap.get(ch.id);
    if (!enText) throw new Error(`${plan.unit}: missing English translation for row ${ch.id}`);

    const noteKeys: string[] = [];
    const lookupKey = `${plan.unit}:${ch.id}`;
    const enNote = noteTranslations.get(lookupKey);
    if (enNote) {
      const nid = `n_${plan.unit}_${ch.id}`;
      usedNotes.add(lookupKey);
      workNotes[nid] = `<p>${esc(enNote)}</p>`;
      noteKeys.push(nid);
    }

    const ru: SourceUnit = { key: `ru-${ch.id}`, kind: "prose", lines: [buildPieces(ch.sentences, table)] };
    const en: TextUnit = {
      key: `en-${ch.id}`,
      kind: "prose",
      lines: [enText],
      ...(noteKeys.length ? { notes: noteKeys } : {}),
    };
    rows.push({
      id: ch.id,
      ...(ch.continues ? { continues: true as const } : {}),
      sides: { ru: [ru], en: [en] },
    });
  }

  works.push({ slug: plan.slug, rows, analyses: table.list, notes: workNotes });
}

const unusedNotes = [...noteTranslations.keys()].filter((k) => !usedNotes.has(k));
if (unusedNotes.length) throw new Error(`Unused notes in data/notes.tsv: ${unusedNotes.join(", ")}`);

const records = new Map<string, DictHit>();
const coverage = { wikt: 0, glossary: 0, none: 0 };
const missing = new Map<string, number>();

for (const [key, { lemma, name, foreign, tokens }] of lemmas) {
  const wiktHit = wikt.article(key, name) ?? wiktFallback.article(key, name);
  const glossHit = glossary.get(key);
  const entries: Record<string, Article[]> = {};
  if (wiktHit) entries.wikt = wiktHit;
  if (glossHit) entries.glossary = [glossHit.article];
  if (Object.keys(entries).length) records.set(key, { entries });

  if (name || foreign) continue;
  if (wiktHit) coverage.wikt += tokens;
  else if (glossHit) coverage.glossary += tokens;
  else {
    coverage.none += tokens;
    missing.set(lemma, tokens);
  }
}

const counted = coverage.wikt + coverage.glossary + coverage.none;
const topMissing = [...missing].sort((a, b) => b[1] - a[1]).map(([l, n]) => `${l} (${n})`);
if (coverage.none > (1 - MIN_COVERAGE) * counted) {
  throw new Error(`${coverage.none} of ${counted} common words have no dictionary entry: ${topMissing.slice(0, 40).join(", ")}`);
}

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides, { markPosition: true });
for (const work of works) await outputs.writeWork(work);
for (const work of works) console.log(statsLine(work.slug, work.rows.length, concordance.addWork(work.slug, work.rows, work.analyses)));
await outputs.writeShards("lex", records);
await concordance.write(outputs, (lemma, morph) => {
  const key = pack.fold(lemma);
  const upos = parseMorph(morph).upos;
  const name = upos === "PROPN";
  return glossary.get(key)?.gloss || wikt.gloss(key, name, upos) || wiktFallback.gloss(key, name, upos);
});

const pct = (n: number) => `${((100 * n) / counted).toFixed(2)}%`;
console.log(
  `common words ${counted}: Wiktionary ${coverage.wikt} (${pct(coverage.wikt)}), `
  + `glossary only ${coverage.glossary} (${pct(coverage.glossary)}), `
  + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 20).join(", ")}` : ""}`,
);
console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
