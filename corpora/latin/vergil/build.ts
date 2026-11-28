// Aligns Greenough’s Latin to LASLA by line and to Williams’s English by paragraph.
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { AnalysisTable } from "../../../scripts/core/analyses";
import type { Piece, Row, Work } from "../../../scripts/core/types";
import { cached, type CollectionBuild } from "../common";
import { aeneidFile } from "../sources";
import { alignLine, READINGS } from "./alignment";
import { parseEnglish, parseLatin } from "./lib/perseus";

const BOOK = 1;
const read = cached("vergil");
const readBook = () => cached()(aeneidFile(BOOK));

export async function words(): Promise<LaslaWord[]> {
  return laslaWords(await readBook());
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const latinBook = parseLatin(await read("greenough.xml"), BOOK);
  const english = parseEnglish(await read("williams.xml"), BOOK);
  if (english.map((card) => card.start).join() !== latinBook.cards.join()) {
    throw new Error(`Williams's paragraphs (${english.map((c) => c.start).join()}) differ from Greenough's (${latinBook.cards.join()})`);
  }
  // LASLA prefixes book 1 with the four spurious lines "Ille ego qui quondam…" (cited 1*–4*), which Greenough omits.
  const bookSource = await readBook();
  const laslaLines = readLasla(bookSource);
  const spurious = laslaLines.filter((line) => line.line.endsWith("*")).map((line) => line.line);
  if (spurious.join() !== "1*,2*,3*,4*") throw new Error(`Unexpected unnumbered LASLA lines: ${spurious.join()}`);
  const numbered = laslaLines.filter((line) => !line.line.endsWith("*"));
  if (numbered.length !== latinBook.lines.length || numbered.some((line, i) => line.line !== String(i + 1))) {
    throw new Error(`LASLA numbers ${numbered.length} lines, Greenough ${latinBook.lines.length}`);
  }

  const table = new AnalysisTable();
  const used = new Set<string>();
  const linePieces = latinBook.lines.map((line): Piece[] => {
    const aligned = alignLine(line.n, line.text, numbered[line.n - 1]!.tokens, used);
    let next = 0;
    const pieces: Piece[] = line.text.split(/(\p{L}+)/u).filter(Boolean)
      .map((part) => (/^\p{L}/u.test(part) ? [part, annotator.wordIds(aligned[next++]!, table)] : part));
    // Greenough brackets the lines he judges spurious.
    return line.bracketed ? ["[", ...pieces, "]"] : pieces;
  });
  const unused = Object.keys(READINGS).filter((key) => !used.has(key));
  if (unused.length) throw new Error(`READINGS not found in the text: ${unused.join(", ")}`);

  const rows: Row[] = latinBook.cards.map((start, i) => {
    const end = (latinBook.cards[i + 1] ?? latinBook.lines.length + 1) - 1;
    return {
      id: `${BOOK}.${start}`,
      sides: {
        la: [{ key: `gr-${start}-${end}`, kind: "stanza", firstLine: start, lines: linePieces.slice(start - 1, end) }],
        en: [{ key: `wi-${start}`, kind: "stanza", stichic: true, lines: english[i]!.lines }],
      },
    };
  });
  const work: Work = { slug: "aeneid-1", rows, analyses: table.list, notes: {} };
  return { works: [work], summary: [
    `lines: ${latinBook.lines.length} in ${rows.length} paragraphs; Williams ${english.reduce((n, c) => n + c.lines.length, 0)} lines`,
  ] };
}
