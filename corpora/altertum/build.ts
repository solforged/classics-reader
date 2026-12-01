// Builds the scholarship texts (Mommsen, Rohde) into generated/altertum/. Run `READER=altertum bun run fetch` first.
//
// Reads the German source TSVs (data/de/<work>.tsv: one record per row, cut at the printed page breaks), checks each
// record character for character against its UDPipe 2 CoNLL-U (data/conllu/), pairs it with the English of the same
// record (data/en/<work>.tsv), and attaches the author's footnotes (data/notes/<work>.tsv) in German and English. English
// rows mark a footnote's place with {<page>-<n>}, which becomes the printed note number in superscript. Every lemma is
// looked up in Wiktionary's German extract (data/wiktionary.jsonl) and the reader's glossary (lib/glossary.ts).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { AnalysisTable } from "../../scripts/core/analyses";
import { Concordance, Outputs, statsLine } from "../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import { Wiktionary } from "../../scripts/core/wiktionary";
import type { Article, DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import { parseConlluUnit, type Sentence } from "../gcr/lib/conllu";
import { parseSourceTsv, parseTsvMap } from "../gcr/lib/source";
import { DATA, WIKTIONARY } from "./fetch";
import { buildGlossary } from "./lib/glossary";
import { modernKey, normalizeLemma } from "./lib/lemmas";
import { site } from "./site";
import { WIKTIONARY_SHA, WORK_SLUGS } from "./sources";

/** Minimum share of common German tokens (excluding names and foreign words) that must have a dictionary entry. */
const MIN_COVERAGE = 0.94;

const sha256 = (bytes: Uint8Array): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
const esc = (s: string): string => s.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const superscript = (n: string): string => [...n].map((d) => SUPERSCRIPT[Number(d)]).join("");
/** A footnote's id: the 1887 page and the note's number on it, e.g. "4-1". */
const NOTE_ID = /^(\d+)-(\d+)$/u;
const NOTE_MARK = /\{(\d+-\d+)\}/gu;

const wiktBytes = await Bun.file(WIKTIONARY).bytes();
if (sha256(wiktBytes) !== WIKTIONARY_SHA) throw new Error(`data/wiktionary.jsonl: SHA-256 ${sha256(wiktBytes)}, expected ${WIKTIONARY_SHA}`);
const wiktText = new TextDecoder().decode(wiktBytes);
const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
const glossary = buildGlossary(pack.fold);

const lemmas = new Map<string, { lemma: string; name: boolean; foreign: boolean; tokens: number }>();
const labelled = new Set<string>();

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
          const lemma = normalizeLemma(w.lemma, w.form);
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

/** A work's footnotes: id → [German, English]. */
function readNotes(slug: string): Map<string, [string, string]> {
  const path = join(DATA, "notes", `${slug}.tsv`);
  const notes = new Map<string, [string, string]>();
  if (!existsSync(path)) return notes;
  for (const [key, value] of parseTsvMap(readFileSync(path, "utf8"), `data/notes/${slug}.tsv`)) {
    const [de, en, ...rest] = value.split("\t");
    if (!NOTE_ID.test(key) || !de || !en || rest.length) throw new Error(`data/notes/${slug}.tsv: malformed note ${key}`);
    notes.set(key, [de, en]);
  }
  return notes;
}

const works: Work[] = [];
for (const slug of WORK_SLUGS) {
  const label = `data/de/${slug}.tsv`;
  const source = parseSourceTsv(await Bun.file(join(DATA, "de", `${slug}.tsv`)).text(), label);
  const conllu = new Map(parseConlluUnit(await Bun.file(join(DATA, "conllu", `${slug}.conllu`)).text(), slug).map((p) => [p.par, p]));
  if (conllu.size !== source.paragraphs.length) {
    throw new Error(`${slug}: CoNLL-U has ${conllu.size} paragraphs, source has ${source.paragraphs.length}`);
  }
  const english = parseTsvMap(await Bun.file(join(DATA, "en", `${slug}.tsv`)).text(), `data/en/${slug}.tsv`);
  if (english.size !== source.paragraphs.length) {
    throw new Error(`${slug}: English has ${english.size} paragraphs, source has ${source.paragraphs.length}`);
  }
  const notes = readNotes(slug);
  const usedNotes = new Set<string>();

  const table = new AnalysisTable();
  const rows: Row[] = [];
  const rowIds = new Set<string>();
  const workNotes: Record<string, string> = {};
  for (const rec of source.records) {
    const id = rec.kind === "head" ? rec.id : rec.rowId;
    if (rowIds.has(id)) throw new Error(`${slug}: duplicate row ${id}`);
    rowIds.add(id);
    if (rec.kind === "head") {
      rows.push({ id, sides: { de: [{ key: `de-${id}`, kind: "head", lines: [[rec.de]] }], en: [{ key: `en-${id}`, kind: "head", lines: [rec.en] }] } });
      continue;
    }
    const par = conllu.get(rec.par);
    if (!par) throw new Error(`${slug}: missing CoNLL-U paragraph ${rec.par}`);
    if (par.text !== rec.text) throw new Error(`${slug} ${id}: CoNLL-U text differs from ${label}`);
    const en = english.get(String(rec.par));
    if (!en) throw new Error(`${slug}: missing English for paragraph ${rec.par} (${id})`);

    // The English marks each of the row's notes once, in the order the German lists them.
    const marked = [...en.matchAll(NOTE_MARK)].map((m) => m[1]!);
    if (marked.join() !== rec.noteIds.join()) {
      throw new Error(`${slug} ${id}: English marks notes [${marked}], the German lists [${rec.noteIds}]`);
    }
    for (const nid of rec.noteIds) {
      const note = notes.get(nid);
      if (!note) throw new Error(`${slug} ${id}: missing note ${nid} in data/notes/${slug}.tsv`);
      if (usedNotes.has(nid)) throw new Error(`${slug}: note ${nid} attached twice`);
      usedNotes.add(nid);
      const n = NOTE_ID.exec(nid)![2]!;
      workNotes[nid] = `<p lang="de">${n}) ${esc(note[0])}</p><p>${superscript(n)} ${esc(note[1])}</p>`;
    }

    const de: SourceUnit = { key: `de-${id}`, kind: "prose", lines: [buildPieces(par.sentences, table)] };
    const text: TextUnit = {
      key: `en-${id}`,
      kind: "prose",
      lines: [en.replace(NOTE_MARK, (_, nid: string) => superscript(NOTE_ID.exec(nid)![2]!))],
      ...(rec.noteIds.length ? { notes: rec.noteIds } : {}),
    };
    rows.push({ id, sides: { de: [de], en: [text] }, ...(rec.continues ? { continues: true as const } : {}) });
  }
  const unused = [...notes.keys()].filter((k) => !usedNotes.has(k));
  if (unused.length) throw new Error(`${slug}: notes attached to no row: ${unused.join(", ")}`);
  works.push({ slug, rows, analyses: table.list, notes: workNotes });
}

// Dictionary records: German Wiktionary and the Roman-law glossary.
const records = new Map<string, DictHit>();
const coverage = { wikt: 0, glossary: 0, none: 0 };
const missing = new Map<string, number>();

for (const [key, { lemma, name, foreign, tokens }] of lemmas) {
  // The author's spelling first, then the modern one (Function → Funktion, Theil → Teil); skip for names/Latin (capitales ↛ Kapitales).
  const keys = [key, ...(name || foreign ? [] : [modernKey(key)])].filter((k) => k !== undefined);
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
  const glossHit = glossary.get(key);
  if (glossHit?.gloss) return glossHit.gloss;
  const upos = parseMorph(morph).upos;
  const name = upos === "PROPN";
  const keys = [key, ...(name ? [] : [modernKey(key)])].filter((k) => k !== undefined);
  return keys.map((k) => wikt.gloss(k, name, upos) || wiktFallback.gloss(k, name, upos)).find(Boolean) ?? "";
});

const pct = (n: number) => `${((100 * n) / counted).toFixed(2)}%`;
console.log(
  `common words ${counted}: Wiktionary ${coverage.wikt} (${pct(coverage.wikt)}), `
  + `glossary only ${coverage.glossary} (${pct(coverage.glossary)}), `
  + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 30).join(", ")}` : ""}`,
);
console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
