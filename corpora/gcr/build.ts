// Builds the Conservative Revolution edition into generated/gcr/. Run `READER=gcr bun run fetch` first.
//
// Reads the five pinned German opening texts (corpora/gcr/data/de/*.tsv), verifies each paragraph character for
// character against the vendored UDPipe 2 CoNLL-U under data/conllu/, pairs them with the parallel English TSVs under
// data/en/ and original footnotes in data/notes.tsv, and looks up every lemma in Wiktionary's German extract
// (data/wiktionary.jsonl) and the corpus glossary (lib/glossary.ts).
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { Wiktionary } from "../../scripts/core/wiktionary";
import type { Article, DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import { DATA, WIKTIONARY } from "./fetch";
import { parseConlluUnit, type Sentence } from "./lib/conllu";
import { buildGlossary } from "./lib/glossary";
import { normalizeLemma } from "./lib/lemmas";
import { applyContextGlosses, parseContextGlosses, parseSourceTsv, parseTsvMap, type ParagraphRecord } from "./lib/source";
import { site } from "./site";
import { CONLLU_SHA, SOURCE_SHA, WIKTIONARY_SHA, WORK_SLUGS } from "./sources";

/** Minimum share of common German tokens (excluding names and foreign words) that must have a dictionary entry. */
const MIN_COVERAGE = 0.94;

const sha256 = (bytes: Uint8Array): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function readPinnedText(path: string, expected: string, label: string): Promise<string> {
  const bytes = await Bun.file(path).bytes();
  const actual = sha256(bytes);
  if (actual !== expected) throw new Error(`${label}: SHA-256 ${actual}, expected ${expected}`);
  return new TextDecoder().decode(bytes);
}

const esc = (s: string): string => s.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

const wiktText = await readPinnedText(WIKTIONARY, WIKTIONARY_SHA, "data/wiktionary.jsonl");
const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
const glossary = buildGlossary(pack.fold);
const noteTranslations = parseTsvMap(await Bun.file(join(DATA, "notes.tsv")).text(), "data/notes.tsv");
const contextGlosses = parseContextGlosses(await Bun.file(join(DATA, "context-glosses.tsv")).text(), "data/context-glosses.tsv");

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
        const isMulti = surf.words.length > 1;
        const ids = surf.words.map((w) => {
          const lemma = normalizeLemma(w.lemma);
          if (!labelled.has(w.morph)) {
            pack.describeMorph(w.morph); // Fails fast on any unlabelled UD feature or value.
            labelled.add(w.morph);
          }
          const key = pack.fold(lemma);
          const { upos, feats } = parseMorph(w.morph);
          const isName = upos === "PROPN";
          const isForeign = upos === "X" || feats.Foreign?.includes("Yes") || !/[a-zäöüß]/iu.test(lemma);
          const cur = lemmas.get(key);
          if (cur) {
            cur.tokens++;
            cur.name &&= isName;
            cur.foreign &&= isForeign;
          } else {
            lemmas.set(key, { lemma, name: isName, foreign: isForeign, tokens: 1 });
          }
          return table.add(isMulti ? [lemma, w.morph, "e", w.form] : [lemma, w.morph, "e"]);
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
for (const slug of WORK_SLUGS) {
  const deText = await readPinnedText(join(DATA, "de", `${slug}.tsv`), SOURCE_SHA[slug]!, `data/de/${slug}.tsv`);
  const parsedSrc = parseSourceTsv(deText, `data/de/${slug}.tsv`);
  const conlluText = await readPinnedText(join(DATA, "conllu", `${slug}.conllu`), CONLLU_SHA[slug]!, `data/conllu/${slug}.conllu`);
  const conlluPars = parseConlluUnit(conlluText, slug);
  if (conlluPars.length !== parsedSrc.paragraphs.length) {
    throw new Error(`${slug}: CoNLL-U has ${conlluPars.length} paragraphs, source has ${parsedSrc.paragraphs.length}`);
  }
  const enMap = parseTsvMap(await Bun.file(join(DATA, "en", `${slug}.tsv`)).text(), `data/en/${slug}.tsv`);
  if (enMap.size !== parsedSrc.paragraphs.length) {
    throw new Error(`${slug}: English TSV has ${enMap.size} paragraphs, source has ${parsedSrc.paragraphs.length}`);
  }

  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  const parByNum = new Map(conlluPars.map((p) => [p.par, p]));

  const pushParagraphs = (rowId: string, group: ParagraphRecord[]) => {
    const deUnits: SourceUnit[] = [];
    const enUnits: TextUnit[] = [];
    for (let j = 0; j < group.length; j++) {
      const rec = group[j]!;
      const cPar = parByNum.get(rec.par);
      if (!cPar) throw new Error(`${slug}: missing CoNLL-U paragraph ${rec.par}`);
      if (rec.text !== cPar.text) {
        throw new Error(`${slug} par ${rec.par}: CoNLL-U text differs from source TSV`);
      }
      const enText = enMap.get(String(rec.par));
      if (!enText) throw new Error(`${slug}: missing English translation for paragraph ${rec.par}`);

      const noteKeys: string[] = [];
      for (const nid of rec.noteIds) {
        const enNote = noteTranslations.get(nid);
        if (!enNote) throw new Error(`${slug} par ${rec.par}: missing note "${nid}" in data/notes.tsv`);
        usedNotes.add(nid);
        workNotes[nid] = `<p>${esc(enNote)}</p>`;
        noteKeys.push(nid);
      }
      const trKey = `${slug}:${rec.par}`;
      const trNote = noteTranslations.get(trKey);
      if (trNote) {
        const nid = `tr-${slug}-${rec.par}`;
        usedNotes.add(trKey);
        workNotes[nid] = `<p>${esc(trNote)}</p>`;
        noteKeys.push(nid);
      }

      const pieces = buildPieces(cPar.sentences, table);
      const glossKey = `${slug}:${rec.par}`;
      const glosses = contextGlosses.get(glossKey);
      if (glosses) {
        applyContextGlosses(pieces, glosses, glossKey);
        contextGlosses.delete(glossKey);
      }
      const suffix = group.length > 1 ? `-${j + 1}` : "";
      deUnits.push({ key: `de-${rowId}${suffix}`, kind: "prose", lines: [pieces] });
      enUnits.push({
        key: `en-${rowId}${suffix}`,
        kind: "prose",
        lines: [enText],
        ...(noteKeys.length ? { notes: noteKeys } : {}),
      });
    }
    rows.push({ id: rowId, sides: { de: deUnits, en: enUnits } });
  };

  let pendingRowId: string | undefined;
  let pendingGroup: ParagraphRecord[] = [];
  const flush = () => {
    if (pendingRowId !== undefined && pendingGroup.length) {
      pushParagraphs(pendingRowId, pendingGroup);
    }
    pendingRowId = undefined;
    pendingGroup = [];
  };

  for (const rec of parsedSrc.records) {
    if (rec.kind === "head") {
      flush();
      const deHead: SourceUnit = { key: `de-${rec.id}`, kind: "head", lines: [[rec.de]] };
      const enHead: TextUnit = { key: `en-${rec.id}`, kind: "head", lines: [rec.en] };
      rows.push({ id: rec.id, sides: { de: [deHead], en: [enHead] } });
    } else {
      if (pendingRowId !== undefined && pendingRowId !== rec.rowId) flush();
      pendingRowId = rec.rowId;
      pendingGroup.push(rec);
    }
  }
  flush();

  works.push({ slug, rows, analyses: table.list, notes: workNotes });
}

const unusedNotes = [...noteTranslations.keys()].filter((k) => !usedNotes.has(k));
if (unusedNotes.length) throw new Error(`Unused notes in data/notes.tsv: ${unusedNotes.join(", ")}`);
if (contextGlosses.size) throw new Error(`Unknown context-gloss paragraphs: ${[...contextGlosses.keys()].join(", ")}`);

// Dictionary records: German Wiktionary + corpus philosophical/historical glossary.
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
  throw new Error(`${coverage.none} of ${counted} common words have no dictionary entry: ${topMissing.slice(0, 50).join(", ")}`);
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
  + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 30).join(", ")}` : ""}`,
);
console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
