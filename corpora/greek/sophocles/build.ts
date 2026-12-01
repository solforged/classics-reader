// Builds Sophocles for the Ancient Greek reader (corpora/greek/build.ts) from GLAUx alone (lib/glaux-text.ts), each play
// beside the reader's own English (<work>.en.md), a speech, exchange or strophe per row, each turn under its speaker.
import { join } from "node:path";
import { buildGlauxText, glauxTextLemmas, type GlauxTextCollection } from "../lib/glaux-text";
import { sophocles } from "./site";
import { glauxFile, type SophoclesWork } from "./sources";

const SOPHOCLES: GlauxTextCollection = {
  id: "sophocles",
  noteKey: "tr",
  works: sophocles.works.map((info) => ({
    info, glaux: glauxFile(info.slug as SophoclesWork), english: join(import.meta.dir, `${info.slug}.en.md`), verse: true,
  })),
  // An adverb GLAUx lemmatizes as its own word, and a deponent in the active.
  LEMMA_FIXES: { "οἷον": "οἷος", "συμφράζω": "συμφράζομαι" },
  NO_ENTRY: {},
};

export const lemmas = (): Promise<Set<string>> => glauxTextLemmas(SOPHOCLES);
export const build = () => buildGlauxText(SOPHOCLES);
