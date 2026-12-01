// Builds Tacitus's Germania from Furneaux's Latin (Perseus) and LASLA beside the reader's own English
// (lib/translated.ts): each chapter is a passage, aligned to LASLA's tokens of the same chapter, and its sections are
// printed as paragraphs.
import { join } from "node:path";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { cached, type CollectionBuild } from "../common";
import { buildTranslated, perseusDivisions, type Passage } from "../lib/translated";
import { tacitus } from "./site";
import { LASLA_FILE, LATIN_FILE } from "./sources";

const read = cached("tacitus");
const laslaSource = async (): Promise<string> => repairLasla(await read(LASLA_FILE)).source;

export async function words(): Promise<LaslaWord[]> {
  return laslaWords(await laslaSource());
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const source = await laslaSource();
  const lasla = readLasla(source);
  const chapters = perseusDivisions(await read(LATIN_FILE), "chapter", "section");
  const passages = chapters.map(({ n, lines }): Passage => {
    const tokens = lasla.filter((line) => line.book === Number(n)).flatMap((line) => line.tokens);
    if (!tokens.length) throw new Error(`Tacitus: LASLA has no chapter ${n}`);
    return { prefix: n, lines, tokens };
  });
  if (new Set(lasla.map((line) => line.book)).size !== chapters.length) throw new Error("Tacitus: LASLA's chapters are not Furneaux's");
  const { work, summary } = await buildTranslated({
    info: tacitus.works[0]!, passages, laslaSource: source,
    english: join(import.meta.dir, "germania.en.md"), noteKey: "tr", prose: true,
  }, annotator);
  return { works: [work], summary: [summary] };
}
