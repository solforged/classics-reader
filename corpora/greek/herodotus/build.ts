// Builds Herodotus's books for the Ancient Greek reader (corpora/greek/build.ts) as a prose history (corpora/greek/prose.ts).
import { buildHistory, historyLemmas, type History } from "../prose";
import { ANNOTATION } from "./annotation";
import { herodotus } from "./site";
import { FILES } from "./sources";

const HISTORY: History = {
  id: "herodotus", abbr: "Hdt.", translator: "Godley", noteKey: "go", files: FILES, works: herodotus.works, annotation: ANNOTATION,
};

export const lemmas = (): Promise<Set<string>> => historyLemmas(HISTORY);
export const build = () => buildHistory(HISTORY);
