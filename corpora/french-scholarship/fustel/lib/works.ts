// The rows of La Cité antique and the Histoire des institutions politiques, from the pinned French source TSVs
// (data/fr/<slug>.tsv): each paragraph is checked character for character against its UDPipe 2 CoNLL-U (data/conllu/),
// paired with the English of the same paragraph (data/en/<slug>.tsv), and given Fustel de Coulanges's footnotes
// (data/notes/<slug>.tsv) in French and English. English rows mark each footnote's place with {<id>}, which becomes the
// printed note number in superscript.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { FRENCH } from "../../../../packs/fra/build/reader";
import { AnalysisTable } from "../../../../scripts/core/analyses";
import { parseConlluUnit } from "../../../../scripts/core/conllu";
import { esc } from "../../../../scripts/core/html";
import { readPinned } from "../../../../scripts/core/pins";
import { parseSourceTsv, parseTsvMap } from "../../../../scripts/core/source-tsv";
import type { Row, SourceUnit, TextUnit, Work } from "../../../../scripts/core/types";
import type { Words } from "../../../../scripts/core/udpipe-reader";
import { DATA } from "../fetch";
import { CONLLU_SHA, SOURCE_SHA, WORK_SLUGS } from "../sources";

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/**
 * A footnote's id: its number in La Cité antique, which numbers notes through each chapter ("12"); in the Histoire des
 * institutions, which numbers them from 1 on each page, the printed page (arabic or, in the front matter, roman) and
 * the number ("9-1", "vi-2").
 */
const NOTE_ID = /^(?:(?:\d+|[ivxlc]+)-)?(\d+)$/u;
export const NOTE_MARK = /\{((?:(?:\d+|[ivxlc]+)-)?\d+)\}/gu;
/** The note's printed number as a superscript. */
const superscript = (id: string): string => [...NOTE_ID.exec(id)![1]!].map((d) => SUPERSCRIPT[Number(d)]).join("");

/** A work's footnotes: id → [French, English]. */
function readNotes(slug: string): Map<string, [string, string]> {
  const path = join(DATA, "notes", `${slug}.tsv`);
  const notes = new Map<string, [string, string]>();
  if (!existsSync(path)) return notes;
  for (const [key, value] of parseTsvMap(readFileSync(path, "utf8"), `data/notes/${slug}.tsv`)) {
    const [fr, en, ...rest] = value.split("\t");
    if (!NOTE_ID.test(key) || !fr || !en || rest.length) throw new Error(`data/notes/${slug}.tsv: malformed note ${key}`);
    notes.set(key, [fr, en]);
  }
  return notes;
}

export async function fustelWorks(words: Words): Promise<Work[]> {
  const works: Work[] = [];
  for (const slug of WORK_SLUGS) {
    const label = `data/fr/${slug}.tsv`;
    const source = parseSourceTsv(await readPinned(join(DATA, "fr", `${slug}.tsv`), SOURCE_SHA[slug]!, label), label);
    const conlluText = await readPinned(join(DATA, "conllu", `${slug}.conllu`), CONLLU_SHA[slug]!, `data/conllu/${slug}.conllu`);
    const conllu = new Map(parseConlluUnit(conlluText, slug, FRENCH.model).map((p) => [p.par, p]));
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
        rows.push({ id, sides: { fr: [{ key: `fr-${id}`, kind: "head", lines: [[rec.de]] }], en: [{ key: `en-${id}`, kind: "head", lines: [rec.en] }] } });
        continue;
      }
      const par = conllu.get(rec.par);
      if (!par) throw new Error(`${slug}: missing CoNLL-U paragraph ${rec.par}`);
      if (par.text !== rec.text) throw new Error(`${slug} ${id}: CoNLL-U text differs from ${label}`);
      const en = english.get(String(rec.par));
      if (!en) throw new Error(`${slug}: missing English for paragraph ${rec.par} (${id})`);

      const marked = [...en.matchAll(NOTE_MARK)].map((m) => m[1]!);
      if (marked.join() !== rec.noteIds.join()) {
        throw new Error(`${slug} ${id}: English marks notes [${marked}], the French lists [${rec.noteIds}]`);
      }
      for (const nid of rec.noteIds) {
        const note = notes.get(nid);
        if (!note) throw new Error(`${slug} ${id}: missing note ${nid} in data/notes/${slug}.tsv`);
        if (usedNotes.has(nid)) throw new Error(`${slug}: note ${nid} attached twice`);
        usedNotes.add(nid);
        workNotes[nid] = `<p lang="fr">${NOTE_ID.exec(nid)![1]}) ${esc(note[0])}</p><p>${superscript(nid)} ${esc(note[1])}</p>`;
      }

      const fr: SourceUnit = { key: `fr-${id}`, kind: "prose", lines: [words.pieces(par.sentences, table)] };
      const text: TextUnit = {
        key: `en-${id}`,
        kind: "prose",
        lines: [en.replace(NOTE_MARK, (_, nid: string) => superscript(nid))],
        ...(rec.noteIds.length ? { notes: rec.noteIds } : {}),
      };
      rows.push({ id, sides: { fr: [fr], en: [text] }, ...(rec.continues ? { continues: true as const } : {}) });
    }
    const unused = [...notes.keys()].filter((k) => !usedNotes.has(k));
    if (unused.length) throw new Error(`${slug}: notes attached to no row: ${unused.join(", ")}`);
    works.push({ slug, rows, analyses: table.list, notes: workNotes });
  }
  return works;
}
