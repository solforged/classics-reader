// Aligns Greenough's Latin to LASLA by line and to Williams's English by paragraph, one work per book.
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { AnalysisTable } from "../../../scripts/core/analyses";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import { cached, type CollectionBuild } from "../common";
import { AENEID_BOOKS, aeneidFile } from "../sources";
import { alignBook, OMITTED, READINGS, SHIFTED, UNEVEN } from "./alignment";
import { parseEnglish, parseLatin, type LatinLine } from "./lib/perseus";

const read = cached("vergil");

/** LASLA's books, repaired from the whole poem: Aeneid 7 never has the quando of its quandoquidem alone. */
async function readBooks(): Promise<string[]> {
  const books: string[] = [];
  for (let book = 1; book <= AENEID_BOOKS; book++) books.push(await cached()(aeneidFile(book)));
  const poem = books.join("\n");
  return books.map((source) => repairLasla(source, poem).source);
}

export async function words(): Promise<LaslaWord[]> {
  return (await readBooks()).flatMap(laslaWords);
}

/** A paragraph's Latin lines as units of consecutive lines: Greenough prints 10.717–718 before 714–716. */
function latinUnits(lines: readonly LatinLine[], pieces: ReadonlyMap<LatinLine, Piece[]>): SourceUnit[] {
  const runs: LatinLine[][] = [];
  for (const line of lines) {
    const run = runs.at(-1);
    if (run && line.n === run.at(-1)!.n + 1) run.push(line);
    else runs.push([line]);
  }
  return runs.map((run) => ({
    key: `gr-${run[0]!.n}-${run.at(-1)!.n}`, kind: "stanza", firstLine: run[0]!.n, lines: run.map((line) => pieces.get(line)!),
  }));
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const greenough = await read("greenough.xml");
  const williams = await read("williams.xml");
  const books = await readBooks();
  const used = new Set<string>();
  const works: Work[] = [];
  const summary: string[] = [];
  for (let book = 1; book <= AENEID_BOOKS; book++) {
    const cards = parseLatin(greenough, book);
    const english = parseEnglish(williams, book);
    if (english.map((card) => card.start).join() !== cards.map((card) => card.start).join()) {
      throw new Error(`Book ${book}: Williams's paragraphs (${english.map((c) => c.start).join()}) differ from Greenough's (${cards.map((c) => c.start).join()})`);
    }
    const lines = cards.flatMap((card) => card.lines);
    const lasla = readLasla(books[book - 1]!);
    // LASLA prefixes book 1 with the four spurious lines "Ille ego qui quondam…" (cited 1*–4*), which Greenough omits.
    const numbers = new Set(lines.map((line) => String(line.n)));
    const outside = lasla.filter((line) => !numbers.has(line.line)).map((line) => line.line);
    if (outside.join() !== (book === 1 ? "1*,2*,3*,4*" : "")) throw new Error(`Book ${book}: LASLA has lines Greenough lacks: ${outside.join()}`);

    const table = new AnalysisTable();
    const aligned = alignBook(book, lines, new Map(lasla.map((line) => [line.line, line.tokens])), used);
    const pieces = new Map(lines.map((line, i) => {
      let next = 0;
      return [line, line.text.split(/(\p{L}+)/u).filter(Boolean)
        .map((part): Piece => (/^\p{L}/u.test(part) ? [part, annotator.wordIds(aligned[i]![next++]!, table)] : part))];
    }));
    const rows: Row[] = cards.map((card, i) => ({
      id: `${book}.${card.start}`,
      sides: {
        la: latinUnits(card.lines, pieces),
        // Williams's own paragraphs inside a card are its stanzas.
        en: english[i]!.paragraphs.map((paragraph, p): TextUnit => ({
          key: p ? `wi-${card.start}-${p + 1}` : `wi-${card.start}`, kind: "stanza", stichic: true, lines: paragraph,
        })),
      },
    }));
    works.push({ slug: `aeneid-${book}`, rows, analyses: table.list, notes: {} });
    const translated = english.reduce((n, card) => n + card.paragraphs.flat().length, 0);
    summary.push(`book ${book}: ${new Set(lines.map((line) => line.n)).size} lines in ${rows.length} paragraphs; Williams ${translated} lines`);
  }
  const unused = [...Object.keys(READINGS), ...OMITTED, ...Object.keys(UNEVEN), ...SHIFTED].filter((key) => !used.has(key));
  if (unused.length) throw new Error(`Alignment entries not found in the text: ${unused.join(", ")}`);
  return { works, summary };
}
