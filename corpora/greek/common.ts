// What the builds of the Ancient Greek reader's collections share. Each collection's build.ts turns its texts and
// annotation into works and counts its lemmas; corpora/greek/build.ts then looks every lemma up once, draws the
// inflection tables and writes the reader's outputs.
import { join } from "node:path";
import { pack as greek } from "../../packs/grc";
import { agdtMorph, type AgdtWord } from "../../packs/grc/build/agdt";
import { ROOT } from "../../scripts/core/outputs";
import type { Analysis, Work } from "../../scripts/core/types";

/** The reader's cache: the dictionaries and the Wiktionary dump, and each collection's sources under its id. */
export const CACHE = join(ROOT, ".cache", "sources", "greek");

/**
 * The Wiktionary extract kept in the repository (fetch.ts --kaikki rewrites it), gzipped: the tables of every
 * collection's lemmas run to 65 MB of JSON lines. sources.ts WIKTIONARY_SHA pins the text, not the gzip.
 */
export const WIKTIONARY = join(import.meta.dir, "data", "wiktionary.jsonl.gz");
export const readWiktionary = async (): Promise<string> =>
  new TextDecoder().decode(Bun.gunzipSync(await Bun.file(WIKTIONARY).bytes()));

/** Reads a cached source of a collection (or, with no collection, of the reader) by its path under the cache. */
export const cached = (collection?: string) => (rel: string): Promise<string> =>
  Bun.file(collection ? join(CACHE, collection, rel) : join(CACHE, rel)).text();

/** What a collection's build gives the reader's. */
export interface CollectionBuild {
  /** The collection's works, in the order its site lists them. */
  works: Work[];
  /** Every lemma of the works, with its number of tokens. */
  lemmaTokens: Map<string, number>;
  /** Lemmas no dictionary lists, with the reason (annotation.ts NO_ENTRY). */
  noEntry: Readonly<Record<string, string>>;
  /** Lines for the build's log. */
  summary: string[];
}

/** Counts a token of `lemma`. */
export const countLemma = (counts: Map<string, number>, lemma: string): void => {
  counts.set(lemma, (counts.get(lemma) ?? 0) + 1);
};

/** Morphologies already checked for English labels. */
export const labelled = new Set<string>();

/**
 * A token's analysis: its lemma and its tag as UD morphology, from the edition's annotation. A word the annotation
 * divides (οὐδέ as οὐ + δέ) has one analysis for each part, named by the part's letters (`segment`).
 */
export function analysis(token: AgdtWord, segment?: string): Analysis {
  const morph = agdtMorph(token);
  if (!labelled.has(morph)) {
    greek.describeMorph(morph); // Throws on any word class, feature or value without an English label.
    labelled.add(morph);
  }
  return segment === undefined ? [token.lemma, morph, "e"] : [token.lemma, morph, "e", segment];
}
