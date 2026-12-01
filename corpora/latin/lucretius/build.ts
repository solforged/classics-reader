// Builds book 1 of Lucretius from Perseus's Latin and LASLA beside the reader's own English (lib/translated-verse.ts).
import { join } from "node:path";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { cached, type CollectionBuild } from "../common";
import { buildTranslatedVerse, parsePerseusBook } from "../lib/translated-verse";
import { lucretius } from "./site";
import { LASLA_FILE, LATIN_FILE } from "./sources";

const read = cached("lucretius");
const laslaSource = async (): Promise<string> => repairLasla(await read(LASLA_FILE)).source;

export async function words(): Promise<LaslaWord[]> {
  return laslaWords(await laslaSource());
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const source = await laslaSource();
  const { work, summary } = await buildTranslatedVerse({
    info: lucretius.works[0]!,
    lines: parsePerseusBook(await read(LATIN_FILE), "1"),
    lasla: readLasla(source),
    laslaSource: source,
    english: join(import.meta.dir, "de-rerum-natura-1.en.md"),
    noteKey: "tr",
  }, annotator);
  return { works: [work], summary: [summary] };
}
