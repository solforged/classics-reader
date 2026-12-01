// Builds book 6 of Ovid's Metamorphoses from Magnus's Latin (Perseus) and LASLA beside the reader's own English
// (lib/translated.ts). LASLA's file of this book cites no lines, so the book is one passage, aligned to all of LASLA's
// tokens at once; the build cites each of LASLA's words by its sentence, which readLasla requires, and numbers the
// words of each sentence in order (LASLA numbers the eighth word of its third sentence 50).
import { join } from "node:path";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { cached, type CollectionBuild } from "../common";
import { buildTranslated, perseusDivisions } from "../lib/translated";
import { ovid } from "./site";
import { LASLA_FILE, LATIN_FILE } from "./sources";

const read = cached("ovid");

/** LASLA's source with each word cited by book 6 and its sentence ("Liber_6,Versus_<sentence>") and numbered in order. */
function citeBySentence(source: string): string {
  let sentence = 0;
  let next = 1;
  return source.split("\n").map((row) => {
    if (row.startsWith("# sent_id")) {
      sentence++;
      next = 1;
      return row;
    }
    const cols = row.split("\t");
    if (row.startsWith("#") || cols.length < 10 || !/^\d+$/u.test(cols[0]!)) return row;
    cols[0] = String(next++);
    cols[9] = `CitationHierarchy=Liber_6,Versus_${sentence}${cols[9] === "_" ? "" : `|${cols[9]}`}`;
    return cols.join("\t");
  }).join("\n");
}

const laslaSource = async (): Promise<string> => repairLasla(citeBySentence(await read(LASLA_FILE))).source;

export async function words(): Promise<LaslaWord[]> {
  return laslaWords(await laslaSource());
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const source = await laslaSource();
  const book = perseusDivisions(await read(LATIN_FILE), "book").find((division) => division.n === "6");
  if (!book) throw new Error("Ovid: Perseus has no book 6");
  const tokens = readLasla(source).flatMap((line) => line.tokens);
  const { work, summary } = await buildTranslated({
    info: ovid.works[0]!, passages: [{ prefix: "6", lines: book.lines, tokens }], laslaSource: source,
    english: join(import.meta.dir, "metamorphoses-6.en.md"), noteKey: "tr",
  }, annotator);
  return { works: [work], summary: [summary] };
}
