// Builds the Bogdanov edition into generated/bogdanov/. Run `READER=bogdanov bun run fetch` first.
//
// Reads A. A. Bogdanov's Empiriomonism (Books I–III, Respublika 2003) and Tektology (Ekonomika 1989) from the pinned
// FB2 archives, verifies each section's paragraphs character for character against the vendored UDPipe 2 CoNLL-U
// (data/conllu/, data/tektology/conllu/), pairs them with the parallel English TSVs (data/en/, data/tektology/en/) and
// Bogdanov's own footnotes (data/notes.tsv, data/tektology/notes.tsv), and looks up every lemma in Wiktionary's
// Russian extract (data/wiktionary.jsonl) and the philosophical glossary (lib/glossary.ts).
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
import { decodeFb2Zip, parseFb2Essay } from "./lib/fb2";
import { buildGlossary } from "./lib/glossary";
import { site } from "./site";
import { CONLLU_SHA, SOURCES, TEKTOLOGY_CONLLU_SHA, WIKTIONARY_SHA } from "./sources";
import { isEditorialNote, loadChapter, TEKTOLOGY_DATA, TEKTOLOGY_WORKS, unitId } from "./tektology";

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

const zipBytes = await readPinnedBytes(
  join(CACHE, "empiriomonizm.fb2.zip"),
  SOURCES["empiriomonizm.fb2.zip"]![1],
  "empiriomonizm.fb2.zip",
);
const xml = decodeFb2Zip(zipBytes);
const wiktText = new TextDecoder().decode(await readPinnedBytes(WIKTIONARY, WIKTIONARY_SHA, "data/wiktionary.jsonl"));
// Prefer non-form-of senses first, falling back to full Wiktionary entries for Russian verbal nouns
// (явление, tagged noun-from-verb), comparatives/superlatives (больший, новейший), and adverbs (далее).
const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
const glossary = buildGlossary(pack.fold);

/** Small table repairing UDPipe lemmatization quirks (e.g. pluralia tantum путы, fleeting vowel мох, Ле-Шателье). */
const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  "пут": "путы",
  "мх": "мох",
  "ле-шателое": "Ле-Шателье",
  "ле-шатяеуье": "Ле-Шателье",
  "ле-шатьть": "Ле-Шателье",
};
/**
 * UDPipe feature errors by lemma: [wrong, right] in the feature string. Мах is Ernst Mach, tagged a zoonym; the пол of
 * «полвека», which UDPipe splits off, is a fraction, not a Roman numeral.
 */
const MORPH_FIXES: Readonly<Record<string, readonly [string, string]>> = {
  "Мах": ["NameType=Zoo", "NameType=Prs"],
  "пол": ["NumForm=Roman|", ""],
};
const noteTranslations = parseTsvMap(await Bun.file(join(DATA, "notes.tsv")).text(), "data/notes.tsv");

interface UnitPlan {
  unit: string;
  sectionKey: string;
  headingEn?: string;
}

const WORK_PLANS: readonly { slug: string; essay: string; units: readonly UnitPlan[] }[] = [
  {
    slug: "ideal-poznaniya",
    essay: "Идеал познания",
    units: [
      { unit: "1-1-intro", sectionKey: "intro" },
      { unit: "1-1-s1", sectionKey: "1", headingEn: "I" },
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
          const fix = MORPH_FIXES[w.lemma];
          const morph = fix ? w.morph.replace(fix[0], fix[1]) : w.morph;
          if (!labelled.has(morph)) {
            pack.describeMorph(morph); // Fails fast on any unlabelled UD feature or value.
            labelled.add(morph);
          }
          const key = pack.fold(lemma);
          const { upos, feats } = parseMorph(morph);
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
          return table.add([lemma, morph, "e"]);
        });
        pieces.push([surf.form, ids]);
      }
      if (i < surfaces.length - 1 && surf.spaceAfter) pieces.push(" ");
    }
  }
  // Merge adjacent plain text strings.
  return pieces.reduce<Piece[]>((out, piece) => {
    if (typeof piece === "string" && typeof out.at(-1) === "string") out[out.length - 1] += piece;
    else out.push(piece);
    return out;
  }, []);
}

const works: Work[] = [];
for (const plan of WORK_PLANS) {
  const essay = parseFb2Essay(xml, plan.essay);
  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};

  for (const u of plan.units) {
    const section = essay.sections.find((s) => s.key === u.sectionKey);
    if (!section) throw new Error(`${plan.essay}: missing FB2 section "${u.sectionKey}"`);
    const conlluText = new TextDecoder().decode(
      await readPinnedBytes(join(DATA, "conllu", `${u.unit}.conllu`), CONLLU_SHA[u.unit]!, `data/conllu/${u.unit}.conllu`),
    );
    const conlluPars = parseConlluUnit(conlluText, u.unit);
    if (conlluPars.length !== section.paragraphs.length) {
      throw new Error(`${u.unit}: CoNLL-U has ${conlluPars.length} paragraphs, FB2 has ${section.paragraphs.length}`);
    }
    const enMap = parseTsvMap(await Bun.file(join(DATA, "en", `${u.unit}.tsv`)).text(), `data/en/${u.unit}.tsv`);
    if (enMap.size !== section.paragraphs.length) {
      throw new Error(`${u.unit}: English TSV has ${enMap.size} paragraphs, FB2 has ${section.paragraphs.length}`);
    }

    if (section.heading) {
      const hid = `s-${u.sectionKey}`;
      const ruHead: SourceUnit = { key: `ru-${hid}`, kind: "head", lines: [[section.heading]] };
      const enHead: TextUnit = { key: `en-${hid}`, kind: "head", lines: [u.headingEn ?? section.heading] };
      rows.push({ id: hid, sides: { ru: [ruHead], en: [enHead] } });
    }

    for (let i = 0; i < section.paragraphs.length; i++) {
      const fbPar = section.paragraphs[i]!;
      const cPar = conlluPars[i]!;
      if (fbPar.n !== cPar.par) throw new Error(`${u.unit}: paragraph number mismatch FB2 ${fbPar.n} vs CoNLL-U ${cPar.par}`);
      if (fbPar.text !== cPar.text) {
        throw new Error(`${u.unit} par ${fbPar.n}: CoNLL-U text differs from FB2`);
      }
      const enText = enMap.get(String(fbPar.n));
      if (!enText) throw new Error(`${u.unit}: missing English translation for paragraph ${fbPar.n}`);

      const noteKeys: string[] = [];
      for (const nid of fbPar.noteIds) {
        if (!essay.notes.has(nid)) throw new Error(`${u.unit} par ${fbPar.n}: missing FB2 note ${nid}`);
        const enNote = noteTranslations.get(nid);
        if (!enNote) throw new Error(`${u.unit} par ${fbPar.n}: missing English note for ${nid} in data/notes.tsv`);
        usedNotes.add(nid);
        workNotes[nid] = `<p>${esc(enNote)}</p>`;
        noteKeys.push(nid);
      }

      const id = String(fbPar.n);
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

// Tektology: one work per chapter, cut into parts (the FB2's innermost sections) for tagging. A part's English TSV keys
// its headings h1, h2, …, its figures f1, f2, … (each row the image's alt text) in order, and its paragraphs by their
// number in the chapter. Only Bogdanov's footnotes are kept: every note a paragraph links to is either translated in
// data/tektology/notes.tsv or editorial (tektology.ts).
const tektNotes = parseTsvMap(await Bun.file(join(TEKTOLOGY_DATA, "notes.tsv")).text(), "data/tektology/notes.tsv");
const usedTektNotes = new Set<string>();
for (const plan of TEKTOLOGY_WORKS) {
  const chapter = await loadChapter(plan);
  const table = new AnalysisTable();
  const rows: Row[] = [];
  const workNotes: Record<string, string> = {};
  for (let p = 0; p < chapter.parts.length; p++) {
    const unit = unitId(plan, p);
    const blocks = chapter.parts[p]!;
    const sha = TEKTOLOGY_CONLLU_SHA[unit];
    if (!sha) throw new Error(`${unit}: no pinned CoNLL-U (tag it with tools/tag.ts)`);
    const conlluText = new TextDecoder().decode(
      await readPinnedBytes(join(TEKTOLOGY_DATA, "conllu", `${unit}.conllu`), sha, `data/tektology/conllu/${unit}.conllu`),
    );
    const conlluPars = new Map(parseConlluUnit(conlluText, unit).map((par) => [par.par, par]));
    const enLabel = `data/tektology/en/${unit}.tsv`;
    const enMap = parseTsvMap(await Bun.file(join(TEKTOLOGY_DATA, "en", `${unit}.tsv`)).text(), enLabel);
    const expected = new Set<string>();
    let heads = 0;
    let figures = 0;
    for (const block of blocks) {
      if (block.kind === "head") {
        const key = `h${++heads}`;
        expected.add(key);
        const en = enMap.get(key);
        if (!en) throw new Error(`${enLabel}: missing heading ${key} ("${block.text}")`);
        const id = `h${p + 1}-${heads}`;
        rows.push({
          id,
          sides: {
            ru: [{ key: `ru-${id}`, kind: "head", lines: [[block.text]] } satisfies SourceUnit],
            en: [{ key: `en-${id}`, kind: "head", lines: [en] } satisfies TextUnit],
          },
        });
        continue;
      }
      if (block.kind === "figure") {
        // A diagram: its English row is the image's alt text; the Russian side repeats the image without one.
        const key = `f${++figures}`;
        expected.add(key);
        const alt = enMap.get(key);
        if (!alt) throw new Error(`${enLabel}: missing figure ${key}`);
        const id = `f${p + 1}-${figures}`;
        rows.push({
          id,
          sides: {
            ru: [{ key: `ru-${id}`, kind: "figure", lines: [], figure: { src: block.src, alt: "" } } satisfies SourceUnit],
            en: [{ key: `en-${id}`, kind: "figure", lines: [], figure: { src: block.src, alt } } satisfies TextUnit],
          },
        });
        continue;
      }
      const id = String(block.n);
      expected.add(id);
      const cPar = conlluPars.get(block.n);
      if (!cPar) throw new Error(`${unit}: CoNLL-U lacks paragraph ${block.n}`);
      if (cPar.text !== block.text) throw new Error(`${unit} par ${block.n}: CoNLL-U text differs from FB2`);
      const en = enMap.get(id);
      if (!en) throw new Error(`${enLabel}: missing paragraph ${id}`);
      const noteKeys: string[] = [];
      for (const nid of block.noteIds) {
        const enNote = tektNotes.get(nid);
        if (enNote) {
          if (!chapter.notes.has(nid)) throw new Error(`${unit} par ${block.n}: FB2 has no note ${nid}`);
          usedTektNotes.add(nid);
          workNotes[nid] = `<p>${esc(enNote)}</p>`;
          noteKeys.push(nid);
        } else if (!isEditorialNote(nid)) {
          throw new Error(`${unit} par ${block.n}: note ${nid} is neither translated nor listed as editorial`);
        }
      }
      const trKey = `${plan.slug}:${block.n}`;
      const trNote = tektNotes.get(trKey);
      if (trNote) {
        const nid = `tr-${plan.slug}-${block.n}`;
        usedTektNotes.add(trKey);
        workNotes[nid] = `<p>${esc(trNote)}</p>`;
        noteKeys.push(nid);
      }
      rows.push({
        id,
        sides: {
          ru: [{ key: `ru-${id}`, kind: "prose", lines: [buildPieces(cPar.sentences, table)] } satisfies SourceUnit],
          en: [{ key: `en-${id}`, kind: "prose", lines: [en], ...(noteKeys.length ? { notes: noteKeys } : {}) } satisfies TextUnit],
        },
      });
    }
    if (conlluPars.size !== expected.size - heads - figures) {
      throw new Error(`${unit}: CoNLL-U has ${conlluPars.size} paragraphs, the FB2 part ${expected.size - heads - figures}`);
    }
    const extra = [...enMap.keys()].filter((k) => !expected.has(k));
    if (extra.length) throw new Error(`${enLabel}: keys not in the chapter part: ${extra.join(", ")}`);
  }
  works.push({ slug: plan.slug, rows, analyses: table.list, notes: workNotes });
}
const unusedTekt = [...tektNotes.keys()].filter((k) => !usedTektNotes.has(k));
if (unusedTekt.length) throw new Error(`Unused notes in data/tektology/notes.tsv: ${unusedTekt.join(", ")}`);

// Dictionary records: Wiktionary (with stressed headwords) + philosophical glossary.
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
