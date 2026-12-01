// Fetches pinned sources for the German classics reader into .cache/sources/german/ and checks (or with --kaikki,
// regenerates) corpora/german/data/wiktionary.jsonl for every lemma attested in the German collections' CoNLL-U files.
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { UDPIPE } from "../../packs/deu/build/udpipe";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { fetchPinned, keepWiktionary } from "../../scripts/core/fetch";
import { lookupKeys, normalizeLemma } from "./lib/lemmas";
import { GOETHE_MIRRORS, GOETHE_SOURCES, KAIKKI_URL, WIKTIONARY_SHA } from "./sources";

export const DATA = join(import.meta.dir, "data");
export const WIKTIONARY = join(DATA, "wiktionary.jsonl");
export const FAUST1_CONLLU = join(import.meta.dir, "goethe", "data", "conllu", "faust-1.conllu");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  const rewriteKaikki = process.argv.includes("--kaikki");

  await fetchPinned({
    reader: "german",
    sources: GOETHE_SOURCES,
    mirrors: GOETHE_MIRRORS,
  }, force);

  await keepWiktionary({
    reader: "german",
    path: WIKTIONARY,
    sha: WIKTIONARY_SHA,
    url: KAIKKI_URL,
    language: "German",
    fold: pack.fold,
    keys: async () => {
      const keys = new Set<string>();
      const conlluText = await Bun.file(FAUST1_CONLLU).text();
      for (const par of parseConlluUnit(conlluText, "faust-1", UDPIPE)) {
        for (const sent of par.sentences) {
          for (const surf of sent.surfaces) {
            for (const w of surf.words) {
              const folded = pack.fold(normalizeLemma(w.lemma, w.form, w.upos));
              for (const k of lookupKeys(folded)) keys.add(k);
            }
          }
        }
      }
      return keys;
    },
  }, rewriteKaikki, force);
}
