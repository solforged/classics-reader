// Builds the German classics reader into generated/german/. Run `READER=german bun run fetch` first.
//
// Reads each collection's pinned upstream sources, pairs each aligned German text unit against its pinned UDPipe 2
// CoNLL-U character for character, looks up every lemma in Wiktionary's German extract (data/wiktionary.jsonl) and the
// corpus glossary (lib/glossary.ts), and writes works, dictionary shards, and lexicon/concordance.
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { AnalysisTable } from "../../scripts/core/analyses";
import { cacheDir } from "../../scripts/core/fetch";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { Wiktionary } from "../../scripts/core/wiktionary";
import type { Article, DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import { parseConlluUnit, type Sentence, type Surface } from "../gcr/lib/conllu";
import { FAUST1_CONLLU, WIKTIONARY } from "./fetch";
import { alignFaust1 } from "./goethe/lib/faust1";
import { buildGlossary } from "./lib/glossary";
import { lookupKeys, normalizeLemma } from "./lib/lemmas";
import { site } from "./site";
import { FAUST1_CONLLU_SHA, GOETHE_SOURCES, WIKTIONARY_SHA } from "./sources";

/** Minimum share of common German tokens (excluding names and foreign words) that must have a dictionary entry. */
const MIN_COVERAGE = 0.94;

const sha256 = (bytes: Uint8Array): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function readVerified(path: string, expectedSha: string, label: string): Promise<string> {
  const bytes = await Bun.file(path).bytes();
  if (expectedSha && sha256(bytes) !== expectedSha) {
    throw new Error(`${label}: SHA-256 ${sha256(bytes)}, expected ${expectedSha}`);
  }
  return new TextDecoder().decode(bytes);
}

const wiktText = await readVerified(WIKTIONARY, WIKTIONARY_SHA, "corpora/german/data/wiktionary.jsonl");
const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
const glossary = buildGlossary(pack.fold);

const lemmas = new Map<string, { lemma: string; name: boolean; foreign: boolean; tokens: number }>();
const labelled = new Set<string>();

function mergeAdjacentStrings(pieces: readonly Piece[]): Piece[] {
  return pieces.reduce<Piece[]>((out, piece) => {
    if (typeof piece === "string" && typeof out.at(-1) === "string") out[out.length - 1] += piece;
    else out.push(piece);
    return out;
  }, []);
}

function surfaceToPiece(surf: Surface, table: AnalysisTable): Piece {
  if (!surf.words.length) return surf.form;
  const isMulti = surf.words.length > 1;
  const ids = surf.words.map((w) => {
    const lemma = normalizeLemma(w.lemma, w.form, w.upos);
    if (!labelled.has(w.morph)) {
      pack.describeMorph(w.morph); // Fail fast on any unlabelled UD feature or value.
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
  return [surf.form, ids];
}

/**
 * Slices a tagged CoNLL-U paragraph back into exact verse/prose lines, checking character-for-character reconstruction
 * of every line so enjambed stanzas tagged with full sentence context preserve exact line breaks.
 */
function buildLinePieces(sentences: readonly Sentence[], expectedLines: readonly string[], table: AnalysisTable, where: string): Piece[][] {
  const flat: { surf: Surface; spaceAfter: boolean }[] = [];
  for (let s = 0; s < sentences.length; s++) {
    const surfaces = sentences[s]!.surfaces;
    for (let i = 0; i < surfaces.length; i++) {
      const isLastInSent = i === surfaces.length - 1;
      const spaceAfter = isLastInSent ? s < sentences.length - 1 : surfaces[i]!.spaceAfter;
      flat.push({ surf: surfaces[i]!, spaceAfter });
    }
  }

  const out: Piece[][] = [];
  let idx = 0;
  for (let l = 0; l < expectedLines.length; l++) {
    const target = expectedLines[l]!;
    const pieces: Piece[] = [];
    let rebuilt = "";
    while (rebuilt.length < target.length) {
      const item = flat[idx++];
      if (!item) throw new Error(`${where} line ${l}: ran out of tokens rebuilding ${JSON.stringify(target)}`);
      rebuilt += item.surf.form;
      pieces.push(surfaceToPiece(item.surf, table));
      if (rebuilt.length < target.length && item.spaceAfter) {
        rebuilt += " ";
        pieces.push(" ");
      }
    }
    if (rebuilt !== target) {
      throw new Error(`${where} line ${l}: rebuilt ${JSON.stringify(rebuilt)}, expected ${JSON.stringify(target)}`);
    }
    if (l < expectedLines.length - 1 && !flat[idx - 1]!.spaceAfter) {
      throw new Error(`${where} line ${l}: expected whitespace boundary after ${JSON.stringify(target)}`);
    }
    out.push(mergeAdjacentStrings(pieces));
  }
  if (idx !== flat.length) {
    throw new Error(`${where}: ${flat.length - idx} trailing tokens unconsumed`);
  }
  return out;
}

// Build Goethe: Faust I
const cache = cacheDir("german");
const deXml = await readVerified(join(cache, "goethe-faust-1-de.xml"), GOETHE_SOURCES["goethe-faust-1-de.xml"]![1], "goethe-faust-1-de.xml");
const enTxt = await readVerified(join(cache, "goethe-faust-1-taylor.txt"), GOETHE_SOURCES["goethe-faust-1-taylor.txt"]![1], "goethe-faust-1-taylor.txt");
const conlluText = await readVerified(FAUST1_CONLLU, FAUST1_CONLLU_SHA, "goethe/data/conllu/faust-1.conllu");

const plan = alignFaust1(deXml, enTxt);
const conllu = new Map(parseConlluUnit(conlluText, "faust-1").map((p) => [p.par, p]));
if (conllu.size !== plan.paragraphs.length) {
  throw new Error(`faust-1: CoNLL-U has ${conllu.size} paragraphs, source plan has ${plan.paragraphs.length}`);
}

const faustTable = new AnalysisTable();
const faustRows: Row[] = plan.rows.map((planned): Row => {
  const deUnits: SourceUnit[] = planned.de.map((u, idx): SourceUnit => {
    const key = `de-${planned.id}-${idx}`;
    if (u.kind === "head") {
      return { key, kind: "head", lines: [[u.text]] };
    }
    const par = conllu.get(u.par);
    if (!par) throw new Error(`faust-1 ${planned.id}: missing CoNLL-U paragraph ${u.par}`);
    if (u.kind === "prose") {
      if (par.text !== u.text) throw new Error(`faust-1 ${planned.id} par ${u.par}: CoNLL-U text mismatch`);
      return {
        key,
        kind: "prose",
        ...(u.speaker ? { speaker: u.speaker } : {}),
        lines: buildLinePieces(par.sentences, [u.text], faustTable, `faust-1 ${planned.id} p${u.par}`),
      };
    }
    const joined = u.lines.join(" ");
    if (par.text !== joined) throw new Error(`faust-1 ${planned.id} par ${u.par}: CoNLL-U text mismatch`);
    return {
      key,
      kind: "stanza",
      firstLine: u.firstLine,
      ...(u.speaker ? { speaker: u.speaker } : {}),
      lines: buildLinePieces(par.sentences, u.lines, faustTable, `faust-1 ${planned.id} p${u.par}`),
    };
  });

  const enUnits: TextUnit[] = planned.en.map((u, idx): TextUnit => {
    const key = `en-${planned.id}-${idx}`;
    if (u.kind === "head") return { key, kind: "head", lines: [u.text] };
    if (u.kind === "prose") return { key, kind: "prose", ...(u.speaker ? { speaker: u.speaker } : {}), lines: [u.text] };
    return { key, kind: "stanza", stichic: true, ...(u.speaker ? { speaker: u.speaker } : {}), lines: u.lines };
  });

  return { id: planned.id, sides: { de: deUnits, en: enUnits } };
});

const works: Work[] = [{
  slug: "faust-1",
  rows: faustRows,
  analyses: faustTable.list,
  notes: {},
  intro: [
    "<i>Faust. Der Tragödie erster Teil</i> (1808) opens with three frames—<i>Zueignung</i>, <i>Vorspiel auf dem " +
      "Theater</i>, and <i>Prolog im Himmel</i>—before the twenty-five scenes of the tragedy, from Faust’s nocturnal " +
      "monologue to Gretchen’s dungeon.",
    "Line citations follow the standard Weimar / Hamburger Ausgabe numbering (1–4612). Shared antilabe verse lines " +
      "split across speakers carry the same canonical line number (e.g. lines 299, 1698, 4611); the prose scene " +
      "<i>Trüber Tag. Feld.</i> stands unnumbered between lines 4398 and 4399. Use the outline to jump to any scene, " +
      "or jump straight to a line such as <a href=\"#/german/read/faust-1?cite=354\">Faust I 354</a> or " +
      "<a href=\"#/german/read/faust-1?cite=1700\">Faust I 1700</a>.",
  ],
}];

// Dictionary records: German Wiktionary and the corpus glossary.
const records = new Map<string, DictHit>();
const coverage = { wikt: 0, glossary: 0, none: 0 };
const missing = new Map<string, number>();

for (const [key, { lemma, name, foreign, tokens }] of lemmas) {
  const keys = lookupKeys(key);
  const wiktHit = keys.map((k) => wikt.article(k, name) ?? wiktFallback.article(k, name)).find(Boolean);
  const glossHit = glossary.get(key);
  const entries: Record<string, Article[]> = {};
  if (glossHit) entries.glossary = [glossHit.article];
  if (wiktHit) entries.wikt = wiktHit;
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
  throw new Error(`${coverage.none} of ${counted} common words have no dictionary entry: ${topMissing.slice(0, 60).join(", ")}`);
}

const outputs = new Outputs(site.id);
await outputs.reset();
const concordance = new Concordance(site.sides, { markPosition: true });
for (const work of works) await outputs.writeWork(work);
for (const work of works) console.log(statsLine(work.slug, work.rows.length, concordance.addWork(work.slug, work.rows, work.analyses)));
await outputs.writeShards("lex", records);
await concordance.write(outputs, (lemma, morph) => {
  const key = pack.fold(lemma);
  const glossHit = glossary.get(key);
  if (glossHit?.gloss) return glossHit.gloss;
  const upos = parseMorph(morph).upos;
  const name = upos === "PROPN";
  return lookupKeys(key).map((k) => wikt.gloss(k, name, upos) || wiktFallback.gloss(k, name, upos)).find(Boolean) ?? "";
});

const pct = (n: number) => `${((100 * n) / counted).toFixed(2)}%`;
console.log(
  `common words ${counted}: Wiktionary ${coverage.wikt} (${pct(coverage.wikt)}), `
  + `glossary only ${coverage.glossary} (${pct(coverage.glossary)}), `
  + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 40).join(", ")}` : ""}`,
);
console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
