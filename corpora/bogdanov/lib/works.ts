// The rows of Bogdanov's works, from the pinned FB2 archives: Empiriomonism (Books I–III, Respublika 2003) and Tektology
// (Ekonomika 1989). Each section's paragraphs are checked character for character against the vendored UDPipe 2 CoNLL-U
// (data/conllu/, data/tektology/conllu/) and paired with the parallel English TSVs (data/en/, data/tektology/en/) and
// Bogdanov's own footnotes (data/notes.tsv, data/tektology/notes.tsv).
import { join } from "node:path";
import { RUSSIAN } from "../../../packs/rus/build/reader";
import { parseConlluUnit } from "../../../scripts/core/conllu";
import { esc } from "../../../scripts/core/html";
import { readPinned } from "../../../scripts/core/pins";
import { parseTsvMap } from "../../../scripts/core/source-tsv";
import type { Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import { AnalysisTable } from "../../../scripts/core/analyses";
import type { Words } from "../../../scripts/core/udpipe-reader";
import { CACHE, DATA } from "../fetch";
import { CONLLU_SHA, SOURCES, TEKTOLOGY_CONLLU_SHA } from "../sources";
import { isEditorialNote, loadChapter, TEKTOLOGY_DATA, TEKTOLOGY_WORKS, unitId } from "../tektology";
import { parseFb2Essay, readFb2Zip } from "./fb2";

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

export async function bogdanovWorks(words: Words): Promise<Work[]> {
  const xml = await readFb2Zip(join(CACHE, "empiriomonizm.fb2.zip"), SOURCES["empiriomonizm.fb2.zip"]![1], "empiriomonizm.fb2.zip");
  const noteTranslations = parseTsvMap(await Bun.file(join(DATA, "notes.tsv")).text(), "data/notes.tsv");
  const usedNotes = new Set<string>();

  const works: Work[] = [];
  for (const plan of WORK_PLANS) {
    const essay = parseFb2Essay(xml, plan.essay);
    const table = new AnalysisTable();
    const rows: Row[] = [];
    const workNotes: Record<string, string> = {};

    for (const u of plan.units) {
      const section = essay.sections.find((s) => s.key === u.sectionKey);
      if (!section) throw new Error(`${plan.essay}: missing FB2 section "${u.sectionKey}"`);
      const conlluText = await readPinned(join(DATA, "conllu", `${u.unit}.conllu`), CONLLU_SHA[u.unit]!, `data/conllu/${u.unit}.conllu`);
      const conlluPars = parseConlluUnit(conlluText, u.unit, RUSSIAN.model);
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
        const ru: SourceUnit = { key: `ru-${id}`, kind: "prose", lines: [words.pieces(cPar.sentences, table)] };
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
      const conlluText = await readPinned(join(TEKTOLOGY_DATA, "conllu", `${unit}.conllu`), sha, `data/tektology/conllu/${unit}.conllu`);
      const conlluPars = new Map(parseConlluUnit(conlluText, unit, RUSSIAN.model).map((par) => [par.par, par]));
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
            ru: [{ key: `ru-${id}`, kind: "prose", lines: [words.pieces(cPar.sentences, table)] } satisfies SourceUnit],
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
  return works;
}
