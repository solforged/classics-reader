// Builds the first book of Tibullus' Elegies from Postgate's Latin (Perseus) and LASLA beside the reader's own English
// (lib/translated.ts), each poem a passage aligned to LASLA's tokens of the same poem. LASLA cites the poems as
// "Liber_1,Poema_3,Versus_12", read here as Carmen_ (packs/lat/build/lasla.ts reads numbers).
import { join } from "node:path";
import type { LatinAnnotator } from "../../../packs/lat/build/annotate";
import { laslaWords, readLasla, repairLasla, type LaslaWord } from "../../../packs/lat/build/lasla";
import { cached, type CollectionBuild } from "../common";
import { buildTranslated, perseusDivisions, type Passage } from "../lib/translated";
import { tibullus } from "./site";
import { LASLA_FILE, LATIN_FILE } from "./sources";

const read = cached("tibullus");
const BOOK = "1";

const laslaSource = async (): Promise<string> =>
  repairLasla((await read(LASLA_FILE)).replace(/,Poema_(\d+),/gu, ",Carmen_$1,")).source;

export async function words(): Promise<LaslaWord[]> {
  return laslaWords(await laslaSource());
}

export async function build(annotator: LatinAnnotator): Promise<CollectionBuild> {
  const source = await laslaSource();
  const lasla = readLasla(source);
  const xml = await read(LATIN_FILE);
  const start = xml.indexOf(`<div type="textpart" subtype="book" n="${BOOK}">`);
  const end = xml.indexOf(`<div type="textpart" subtype="book" n="${Number(BOOK) + 1}">`);
  if (start < 0 || end < start) throw new Error(`Tibullus: Perseus has no book ${BOOK}`);
  let used = 0;
  const passages = perseusDivisions(xml.slice(start, end), "poem").map(({ n, lines }): Passage => {
    const numbers = new Set(lines.map((line) => line.n));
    const own = lasla.filter((line) => line.poem === Number.parseInt(n, 10) && numbers.has(line.line));
    if (!own.length) throw new Error(`Tibullus ${BOOK}.${n}: LASLA has no lines of the poem`);
    used += own.length;
    return { prefix: `${BOOK}.${n}`, lines, tokens: own.flatMap((line) => line.tokens) };
  });
  if (used !== lasla.length) throw new Error(`Tibullus: ${lasla.length - used} of LASLA's lines are in no poem of Postgate's`);
  const { work, summary } = await buildTranslated({
    info: tibullus.works[0]!, passages, laslaSource: source, english: join(import.meta.dir, "tibullus-1.en.md"), noteKey: "tr",
  }, annotator);
  return { works: [work], summary: [summary] };
}
