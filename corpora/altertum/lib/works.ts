// The rows of the scholarship texts (Mommsen, Rohde, Usener), from the German source TSVs (data/de/<work>.tsv: one
// record per row, cut at the printed page breaks): each record is checked character for character against its UDPipe 2
// CoNLL-U (data/conllu/), paired with the English of the same record (data/en/<work>.tsv), and given the author's
// footnotes (data/notes/<work>.tsv) in German and English. English rows mark a footnote's place with {<page>-<n>}, which
// becomes the printed note number in superscript.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { GERMAN } from "../../../packs/deu/build/reader";
import { AnalysisTable } from "../../../scripts/core/analyses";
import { parseConlluUnit } from "../../../scripts/core/conllu";
import { esc } from "../../../scripts/core/html";
import { parseSourceTsv, parseTsvMap } from "../../../scripts/core/source-tsv";
import type { Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import type { Words } from "../../../scripts/core/udpipe-reader";
import { DATA } from "../fetch";
import { site } from "../site";
import { WORK_SLUGS } from "../sources";

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const superscript = (n: string): string => [...n].map((d) => SUPERSCRIPT[Number(d)] ?? d).join("");
/**
 * A footnote's id: the printed page and the note's number as printed, e.g. "4-1" (Usener numbers through a section), or
 * its asterisks for a note printed with them ("288-*", "365-**").
 */
const NOTE_ID = /^(\d+)-(\d+|\*+)$/u;
const NOTE_MARK = /\{(\d+-(?:\d+|\*+))\}/gu;
/** Collections whose German prints a note's number bare ("62 Für die belege"), not as "1)". */
const BARE_NOTE_NUMBERS: Readonly<Record<string, true>> = { usener: true };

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


export async function altertumWorks(words: Words): Promise<Work[]> {
  const works: Work[] = [];
  for (const slug of WORK_SLUGS) {
    const label = `data/de/${slug}.tsv`;
    const bareNumbers = BARE_NOTE_NUMBERS[site.works.find((w) => w.slug === slug)!.collection] === true;
    const source = parseSourceTsv(await Bun.file(join(DATA, "de", `${slug}.tsv`)).text(), label);
    const conllu = new Map(parseConlluUnit(await Bun.file(join(DATA, "conllu", `${slug}.conllu`)).text(), slug, GERMAN.model).map((p) => [p.par, p]));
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
        workNotes[nid] = `<p lang="de">${bareNumbers ? n : `${n})`} ${esc(note[0])}</p><p>${superscript(n)} ${esc(note[1])}</p>`;
      }

      const de: SourceUnit = { key: `de-${id}`, kind: "prose", lines: [words.pieces(par.sentences, table)] };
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
  return works;
}
