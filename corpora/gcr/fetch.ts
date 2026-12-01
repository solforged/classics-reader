// Checks the pinned German source TSVs, vendored CoNLL-U files, and Wiktionary extract kept under corpora/gcr/data/;
// with --kaikki, rewrites data/wiktionary.jsonl from kaikki.org's German dump for every lemma attested in the CoNLL-U.
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { UDPIPE } from "../../packs/deu/build/udpipe";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { cacheDir, keepWiktionary } from "../../scripts/core/fetch";
import { readPinned } from "../../scripts/core/pins";
import { normalizeLemma } from "./lib/lemmas";
import { CONLLU_SHA, KAIKKI_URL, SOURCE_SHA, WIKTIONARY_SHA, WORK_SLUGS } from "./sources";

export const CACHE = cacheDir("gcr");
export const DATA = join(import.meta.dir, "data");
export const WIKTIONARY = join(DATA, "wiktionary.jsonl");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  for (const slug of WORK_SLUGS) {
    const dePath = join(DATA, "de", `${slug}.tsv`);
    await readPinned(dePath, SOURCE_SHA[slug]!, `corpora/gcr/data/de/${slug}.tsv`);
    console.log(`checked corpora/gcr/data/de/${slug}.tsv`);

    const conlluPath = join(DATA, "conllu", `${slug}.conllu`);
    await readPinned(conlluPath, CONLLU_SHA[slug]!, `corpora/gcr/data/conllu/${slug}.conllu`);
    console.log(`checked corpora/gcr/data/conllu/${slug}.conllu`);
  }
  await keepWiktionary({
    reader: "gcr",
    path: WIKTIONARY,
    sha: WIKTIONARY_SHA,
    url: KAIKKI_URL,
    language: "German",
    fold: pack.fold,
    keys: async () => {
      const keys = new Set<string>();
      for (const slug of WORK_SLUGS) {
        const text = await Bun.file(join(DATA, "conllu", `${slug}.conllu`)).text();
        for (const par of parseConlluUnit(text, slug, UDPIPE)) {
          for (const sent of par.sentences) {
            for (const surf of sent.surfaces) {
              for (const w of surf.words) keys.add(pack.fold(normalizeLemma(w.lemma)));
            }
          }
        }
      }
      return keys;
    },
  }, process.argv.includes("--kaikki"), force);
}
