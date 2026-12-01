// Builds books of Ovid's Metamorphoses from Magnus's Latin (Perseus) and LASLA beside the reader's own English
// (lib/translated.ts). LASLA's files of the Metamorphoses cite no lines, so each book is one passage, aligned to all of
// its LASLA tokens at once; the build cites each of LASLA's words by its sentence, which readLasla requires, and numbers
// the words of each sentence in order (LASLA numbers the eighth word of its third sentence 50). LASLA's file of book 10
// holds book 9 before it; book 10 starts at the sentence BOOK_STARTS gives.
import { join } from "node:path";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { cached, type CollectionBuild } from "../common";
import { buildTranslated, perseusDivisions } from "../lib/translated";
import { ovid } from "./site";
import { LATIN_FILE, laslaFile, type OvidBook } from "./sources";

const read = cached("ovid");

/** The text of the sentence a book starts at, in a LASLA file that holds more than the book. */
const BOOK_STARTS: Partial<Record<OvidBook, string>> = {
  10: "inde per inmensum croceo uelatus amictu",
};

const bookOf = (slug: string): OvidBook => Number(slug.replace("metamorphoses-", "")) as OvidBook;

/** LASLA's source of a book, each word cited by the book and its sentence ("Liber_6,Versus_<sentence>"), numbered in order. */
async function laslaSource(book: OvidBook): Promise<string> {
  let blocks = (await read(laslaFile(book))).split(/\n(?=# sent_id)/u);
  const start = BOOK_STARTS[book];
  if (start) {
    const at = blocks.findIndex((block) => block.includes(`# text = ${start}`));
    if (at < 1) throw new Error(`Ovid: LASLA's file of book ${book} has no sentence "${start}" after book ${book - 1}`);
    blocks = [...blocks.slice(0, 1).filter((block) => !block.startsWith("# sent_id")), ...blocks.slice(at)];
  }
  let sentence = 0;
  const cited = blocks.map((block) => {
    if (!block.startsWith("# sent_id")) return block;
    sentence++;
    let next = 1;
    return block.split("\n").map((row) => {
      const cols = row.split("\t");
      if (row.startsWith("#") || cols.length < 10 || !/^\d+$/u.test(cols[0]!)) return row;
      cols[0] = String(next++);
      cols[9] = `CitationHierarchy=Liber_${book},Versus_${sentence}${cols[9] === "_" ? "" : `|${cols[9]}`}`;
      return cols.join("\t");
    }).join("\n");
  }).join("\n");
  return repairLasla(cited).source;
}

export async function words(): Promise<LaslaWord[]> {
  return (await Promise.all(ovid.works.map((info) => laslaSource(bookOf(info.slug))))).flatMap(laslaWords);
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const books = perseusDivisions(await read(LATIN_FILE), "book");
  const out: CollectionBuild = { works: [], summary: [] };
  for (const info of ovid.works) {
    const n = bookOf(info.slug);
    const source = await laslaSource(n);
    const book = books.find((division) => division.n === String(n));
    if (!book) throw new Error(`Ovid: Perseus has no book ${n}`);
    const tokens = readLasla(source).flatMap((line) => line.tokens);
    const { work, summary } = await buildTranslated({
      info, passages: [{ prefix: String(n), lines: book.lines, tokens }], laslaSource: source,
      english: join(import.meta.dir, `${info.slug}.en.md`), noteKey: "tr",
    }, annotator);
    out.works.push(work);
    out.summary.push(summary);
  }
  return out;
}
