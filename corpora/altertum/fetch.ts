// Checks the Wiktionary extract kept under corpora/altertum/data/; with --kaikki, rewrites data/wiktionary.jsonl from
// kaikki.org's German dump for every lemma attested in the CoNLL-U, in the authors' spelling and the modern one.
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { UDPIPE } from "../../packs/deu/build/udpipe";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { keepWiktionary } from "../../scripts/core/fetch";
import { modernKey, normalizeLemma } from "./lib/lemmas";
import { KAIKKI_URL, WIKTIONARY_SHA, WORK_SLUGS } from "./sources";

export const DATA = join(import.meta.dir, "data");
export const WIKTIONARY = join(DATA, "wiktionary.jsonl");

if (import.meta.main) {
  await keepWiktionary({
    reader: "altertum",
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
              for (const w of surf.words) {
                const key = pack.fold(normalizeLemma(w.lemma, w.form));
                keys.add(key);
                const modern = modernKey(key);
                if (modern) keys.add(modern);
              }
            }
          }
        }
      }
      return keys;
    },
  }, process.argv.includes("--kaikki"), process.argv.includes("--force"));
}
