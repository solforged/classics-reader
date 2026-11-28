// Aligns each section of Cicero’s Latin to LASLA and to the English, retaining the editions’ paragraphs and speakers.
import { fold } from "../../../packs/lat/spelling";
import { alignProse, type PrintedWord } from "../../../packs/lat/build/align";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaToken, type LaslaWord } from "../../../packs/lat/build/lasla";
import { AnalysisTable } from "../../../scripts/core/analyses";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import { cached, type CollectionBuild } from "../common";
import { repairEnglish } from "./alignment";
import { parseSections } from "./lib/perseus";
import { laslaFile, perseusFile, WORKS } from "./sources";

const read = cached("cicero");
const readWork = async (work: (typeof WORKS)[number]) => repairLasla(await read(laslaFile(work)));
const esc = (text: string) => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

export async function words(): Promise<LaslaWord[]> {
  const corpus: LaslaWord[] = [];
  for (const work of WORKS) corpus.push(...laslaWords((await readWork(work)).source));
  return corpus;
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const sources = await Promise.all(WORKS.map(readWork));
  // Use Cicero’s own forms to distinguish spellings from other readings. The shared corpus supplies candidates only
  // after the alignment has established that a printed word is not the word LASLA annotated.
  const readings = new Map<string, Set<string>>();
  const readingKey = ({ lemma, variant, upos, feats }: LaslaWord) => `${lemma}\t${variant}\t${upos}\t${feats}`;
  for (const { source } of sources) {
    for (const word of laslaWords(source)) {
      const form = fold(word.form);
      let keys = readings.get(form);
      if (!keys) readings.set(form, keys = new Set());
      keys.add(readingKey(word));
    }
  }
  const repaired: string[] = [];
  const works: Work[] = [];
  let dropped = 0;
  let noteCount = 0;

  for (const [i, info] of WORKS.entries()) {
    const what = info.slug;
    const fixed = sources[i]!;
    repaired.push(...fixed.repaired);
    const division = info.speech ? { subtype: "speech", n: info.speech } : undefined;
    const latinText = parseSections(await read(perseusFile(info, info.latin)), { division, notes: false, what: `${what} Latin` });
    const english = parseSections(repairEnglish(info.slug, await read(perseusFile(info, info.english))),
      { division, notes: true, what: `${what} English` });
    // LASLA's tokens per section. The Catilinarians' file has one book per speech; the dialogues' none.
    const tokens = new Map<string, LaslaToken[]>();
    for (const line of readLasla(fixed.source)) {
      if (line.book !== Number(info.speech ?? 1)) throw new Error(`${what}: LASLA cites book ${line.book}`);
      tokens.set(line.line, [...tokens.get(line.line) ?? [], ...line.tokens]);
    }
    const numbers = latinText.sections.map((s) => s.n).join();
    if (english.sections.map((s) => s.n).join() !== numbers || [...tokens.keys()].join() !== numbers) {
      throw new Error(`${what}: the Latin, the English and LASLA number their sections differently`);
    }

    const table = new AnalysisTable();
    const notes: Record<string, string> = {};
    const rows = latinText.sections.map((section, s): Row => {
      // A paragraph's lines as text and words; each word's index into the section's printed words.
      const words: PrintedWord[] = [];
      const parts = section.paragraphs.map((paragraph) => paragraph.lines.map((line) =>
        line.split(/(\p{L}+)/u).filter(Boolean).map((part): string | number => {
          if (!/^\p{L}/u.test(part)) return part;
          words.push({ surface: part, cite: section.n });
          return words.length - 1;
        })));
      const { aligned, dropped: left } = alignProse(words, tokens.get(section.n)!, (surface, token) => {
        const keys = readings.get(fold(surface));
        return keys !== undefined && token.words.length === 1 && !keys.has(readingKey(token.words[0]!));
      });
      dropped += left;
      const ids = aligned.map((word) => annotator.wordIds(word, table));
      const la = section.paragraphs.map((paragraph, p): SourceUnit => ({
        key: `la-${p + 1}`,
        kind: paragraph.kind === "verse" ? "stanza" : "prose",
        ...(paragraph.speaker ? { speaker: paragraph.speaker } : {}),
        lines: parts[p]!.map((line) => line.map((part): Piece => (typeof part === "string" ? part : [words[part]!.surface, ids[part]!]))),
      }));
      const en = english.sections[s]!.paragraphs.map((paragraph, p): TextUnit => {
        const keys = paragraph.notes.map((note, k) => {
          const key = `n-${section.n}-${p + 1}-${k + 1}`;
          notes[key] = `<p>${esc(note)}</p>`;
          return key;
        });
        noteCount += keys.length;
        return {
          key: `en-${p + 1}`,
          kind: paragraph.kind === "verse" ? "stanza" : "prose",
          lines: paragraph.lines,
          ...(paragraph.speaker ? { speaker: paragraph.speaker } : {}),
          ...(keys.length ? { notes: keys } : {}),
        };
      });
      return { id: section.n, sides: { la, en } };
    });
    const analyses = table.list;
    const work: Work = { slug: info.slug, rows, analyses, notes, ...(english.intro.length ? { intro: english.intro.map(esc) } : {}) };
    works.push(work);
  }
  return { works, summary: [
    `works: ${works.length}; sections: ${works.reduce((n, w) => n + w.rows.length, 0)}; translator’s notes: ${noteCount}; ` +
      `LASLA ranges repaired: ${repaired.length} (${[...new Set(repaired)].join(", ")}); tokens the text lacks: ${dropped}`,
  ] };
}
