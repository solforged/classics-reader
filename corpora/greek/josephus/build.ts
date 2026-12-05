// Builds Josephus for the Ancient Greek reader (corpora/greek/build.ts) as prose (corpora/greek/prose.ts): Manetho's two
// passages in Against Apion, Book 1, from one Perseus file of each language and one GLAUx file.
import { buildProse, proseLemmas, type ProseCollection } from "../prose";
import { ANNOTATION } from "./annotation";
import { josephus } from "./site";
import { FILES } from "./sources";

const JOSEPHUS: ProseCollection = {
  id: "josephus", translator: "Whiston", noteKey: "wh", annotation: ANNOTATION,
  works: [{ info: josephus.works[0]!, files: FILES, book: "1", excerpts: [["1.73", "1.105"], ["1.227", "1.287"]] }],
};

export const lemmas = (): Promise<Set<string>> => proseLemmas(JOSEPHUS);
export const build = () => buildProse(JOSEPHUS);
