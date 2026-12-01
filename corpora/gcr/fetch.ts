// Checks the pinned German source TSVs and vendored CoNLL-U files under corpora/gcr/data/ and the German Wiktionary
// extract (packs/deu/build/wiktionary.ts); with --kaikki, rewrites the extract from kaikki.org's dump for the lemmas of
// every German reader, these works' among them (wiktionaryKeys).
import { join } from "node:path";
import { GERMAN } from "../../packs/deu/build/reader";
import { cacheDir } from "../../scripts/core/fetch";
import { readPinned } from "../../scripts/core/pins";
import { conlluKeys } from "../../scripts/core/udpipe-reader";
import { normalizeLemma } from "./lib/lemmas";
import { CONLLU_SHA, SOURCE_SHA, WORK_SLUGS } from "./sources";

export const CACHE = cacheDir("gcr");
export const DATA = join(import.meta.dir, "data");

/** The folded lemmas of the works, as the build normalises them: what the reader needs of Wiktionary. */
export const wiktionaryKeys = (): Promise<Set<string>> =>
  conlluKeys(GERMAN, WORK_SLUGS.map((slug) => [slug, join(DATA, "conllu", `${slug}.conllu`)] as const), (w) => [GERMAN.pack.fold(normalizeLemma(w.lemma))]);

async function main(): Promise<void> {
  const force = process.argv.includes("--force");
  for (const slug of WORK_SLUGS) {
    await readPinned(join(DATA, "de", `${slug}.tsv`), SOURCE_SHA[slug]!, `corpora/gcr/data/de/${slug}.tsv`);
    console.log(`checked corpora/gcr/data/de/${slug}.tsv`);
    await readPinned(join(DATA, "conllu", `${slug}.conllu`), CONLLU_SHA[slug]!, `corpora/gcr/data/conllu/${slug}.conllu`);
    console.log(`checked corpora/gcr/data/conllu/${slug}.conllu`);
  }
  await GERMAN.keepExtract(process.argv.includes("--kaikki"), force);
}

if (import.meta.main) void main();
