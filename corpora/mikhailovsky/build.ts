// Builds the Mikhailovsky Reader into generated/mikhailovsky/. Run `READER=mikhailovsky bun run fetch` first.
//
// Reads N. K. Mikhailovsky's «Герои и толпа» (1882) from the pinned Russian Wikisource wikitext, verifies each
// section's paragraphs character for character against the vendored UDPipe 2 CoNLL-U under data/conllu/, pairs them
// with the parallel English TSVs under data/en/ and translator's historical notes in data/notes.tsv, and looks up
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

/** Repairs UDPipe SynTagRus lemmatization quirks (fleeting vowels, emphatic -то clitics, superlatives). */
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
  военно: "военный",
};

const noteTranslations = parseTsvMap(await Bun.file(join(DATA, "notes.tsv")).text(), "data/notes.tsv");

interface UnitPlan {
  unit: string;
  sectionKey: string;
  headingEn?: string;
}

const WORK_PLANS: readonly { slug: string; units: readonly UnitPlan[] }[] = [
  {
    slug: "geroi-i-tolpa",
    units: [
      { unit: "s1", sectionKey: "1", headingEn: "I" },
    ],
  },
];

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
  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  for (const u of plan.units) {
    const section = essay.sections.find((s) => s.key === u.sectionKey);
    if (!section) throw new Error(`${plan.slug}: missing Wikisource section "${u.sectionKey}"`);
    const conlluText = new TextDecoder().decode(
      await readPinnedBytes(join(DATA, "conllu", `${u.unit}.conllu`), CONLLU_SHA[u.unit]!, `data/conllu/${u.unit}.conllu`),
    );
    const conlluPars = parseConlluUnit(conlluText, u.unit);
    if (conlluPars.length !== section.paragraphs.length) {
      throw new Error(`${u.unit}: CoNLL-U has ${conlluPars.length} paragraphs, source has ${section.paragraphs.length}`);
    }
    const enMap = parseTsvMap(await Bun.file(join(DATA, "en", `${u.unit}.tsv`)).text(), `data/en/${u.unit}.tsv`);
    if (enMap.size !== section.paragraphs.length) {
      throw new Error(`${u.unit}: English TSV has ${enMap.size} paragraphs, source has ${section.paragraphs.length}`);
    }

    const hid = `s-${u.sectionKey}`;
    const ruHead: SourceUnit = { key: `ru-${hid}`, kind: "head", lines: [[section.heading]] };
    const enHead: TextUnit = { key: `en-${hid}`, kind: "head", lines: [u.headingEn ?? section.heading] };
    rows.push({ id: hid, sides: { ru: [ruHead], en: [enHead] } });

    for (let i = 0; i < section.paragraphs.length; i++) {
      const srcPar = section.paragraphs[i]!;
      const cPar = conlluPars[i]!;
      if (srcPar.n !== cPar.par) throw new Error(`${u.unit}: paragraph mismatch source ${srcPar.n} vs CoNLL-U ${cPar.par}`);
      if (srcPar.text !== cPar.text) {
        throw new Error(`${u.unit} par ${srcPar.n}: CoNLL-U text differs from source`);
      }
      const id = String(srcPar.n);
      const enText = enMap.get(id);
      if (!enText) throw new Error(`${u.unit}: missing English translation for paragraph ${id}`);

      const noteKeys: string[] = [];
      const enNote = noteTranslations.get(id);
      if (enNote) {
        const nid = `n_${id}`;
        usedNotes.add(id);
        workNotes[nid] = `<p>${esc(enNote)}</p>`;
        noteKeys.push(nid);
      }

      const ru: SourceUnit = { key: `ru-${id}`, kind: "prose", lines: [buildPieces(cPar.sentences, table)] };
      const en: TextUnit = {
        key: `en-${id}`,
        kind: "prose",
        lines: [enText],
        ...(noteKeys.length ? { notes: noteKeys } : {}),
      };
      rows.push({ id, sides: { ru: [ru], en: [en] } });
    }
  }

  works.push({ slug: plan.slug, rows, analyses: table.list, notes: workNotes });
}

const unusedNotes = [...noteTranslations.keys()].filter((k) => !usedNotes.has(k));
if (unusedNotes.length) throw new Error(`Unused notes in data/notes.tsv: ${unusedNotes.join(", ")}`);

const records = new Map<string, DictHit>();
const glosses = new Map<string, string>();
const coverage = { wikt: 0, glossary: 0, none: 0 };
const missing = new Map<string, number>();

for (const [key, { lemma, name, foreign, tokens }] of lemmas) {
  const wiktHit = wikt.article(key, name) ?? wiktFallback.article(key, name);
  const wiktGloss = wikt.gloss(key, name) || wiktFallback.gloss(key, name);
  const glossHit = glossary.get(key);
  const entries: Record<string, Article[]> = {};
  if (wiktHit) entries.wikt = wiktHit;
  if (glossHit) entries.glossary = [glossHit.article];
  if (Object.keys(entries).length) records.set(key, { entries });
  glosses.set(key, glossHit?.gloss || wiktGloss);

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
await concordance.write(outputs, (lemma) => glosses.get(pack.fold(lemma)) ?? "");

const pct = (n: number) => `${((100 * n) / counted).toFixed(2)}%`;
console.log(
  `common words ${counted}: Wiktionary ${coverage.wikt} (${pct(coverage.wikt)}), `
  + `glossary only ${coverage.glossary} (${pct(coverage.glossary)}), `
  + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 20).join(", ")}` : ""}`,
);
console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
