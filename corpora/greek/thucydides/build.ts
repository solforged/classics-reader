// Builds Thucydides's books for the Ancient Greek reader (corpora/greek/build.ts) as a prose history (corpora/greek/prose.ts).
import { buildHistory, historyLemmas, type History } from "../prose";
import { ANNOTATION } from "./annotation";
import { thucydides } from "./site";
import { FILES } from "./sources";

const HISTORY: History = {
  id: "thucydides", abbr: "Thuc.", translator: "Crawley", noteKey: "cr", files: FILES, works: thucydides.works, annotation: ANNOTATION,
};

export const lemmas = (): Promise<Set<string>> => historyLemmas(HISTORY);
export const build = () => buildHistory(HISTORY);
