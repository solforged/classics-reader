// Fetches pinned sources for the German classics reader into .cache/sources/german/ and checks the German Wiktionary
// extract (packs/deu/build/wiktionary.ts); with --kaikki, rewrites it from kaikki.org's dump for the lemmas of every
// German reader, the German collections' CoNLL-U among them (wiktionaryKeys).
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { UDPIPE } from "../../packs/deu/build/udpipe";
import { keepExtract } from "../../packs/deu/build/wiktionary";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { fetchPinned } from "../../scripts/core/fetch";
import { lookupKeys, normalizeLemma } from "./lib/lemmas";
import { GOETHE_MIRRORS, GOETHE_SOURCES } from "./sources";

export const FAUST1_CONLLU = join(import.meta.dir, "goethe", "data", "conllu", "faust-1.conllu");

/** The folded lemmas of the collections' CoNLL-U, with the spellings the build tries: what the reader needs of Wiktionary. */
export async function wiktionaryKeys(): Promise<Set<string>> {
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
}

async function main(): Promise<void> {
  const force = process.argv.includes("--force");
  await fetchPinned({
    reader: "german",
    sources: GOETHE_SOURCES,
    mirrors: GOETHE_MIRRORS,
  }, force);
  await keepExtract(process.argv.includes("--kaikki"), force);
}

if (import.meta.main) void main();
