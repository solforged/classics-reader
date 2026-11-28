// Builds Plutarch's lives for the Ancient Greek reader (corpora/greek/build.ts) as prose (corpora/greek/prose.ts): one
// work per life or comparison, each from its own Perseus and GLAUx files.
import { buildProse, proseLemmas, type ProseCollection } from "../prose";
import { ANNOTATION } from "./annotation";
import { LIVES, plutarch } from "./site";
import { filesOf } from "./sources";

const LIVES_BUILD: ProseCollection = {
  id: "plutarch", translator: "Perrin", noteKey: "pe", annotation: ANNOTATION,
  works: plutarch.works.map((info, i) => {
    const { tlg, book, glaux = tlg } = LIVES[i]!;
    return { info, files: filesOf(tlg, glaux), book };
  }),
};

export const lemmas = (): Promise<Set<string>> => proseLemmas(LIVES_BUILD);
export const build = () => buildProse(LIVES_BUILD);
