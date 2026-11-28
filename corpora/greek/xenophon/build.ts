// Builds Xenophon's Anabasis for the Ancient Greek reader (corpora/greek/build.ts) as prose (corpora/greek/prose.ts):
// one work per book.
import { buildProse, proseLemmas, type ProseCollection } from "../prose";
import { ANNOTATION } from "./annotation";
import { xenophon } from "./site";
import { FILES } from "./sources";

const ANABASIS: ProseCollection = {
  id: "xenophon", translator: "Brownson", noteKey: "br", annotation: ANNOTATION,
  works: xenophon.works.map((info, i) => ({ info, files: FILES, book: String(i + 1) })),
};

export const lemmas = (): Promise<Set<string>> => proseLemmas(ANABASIS);
export const build = () => buildProse(ANABASIS);
