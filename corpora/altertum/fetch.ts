// Checks the German Wiktionary extract (packs/deu/build/wiktionary.ts); with --kaikki, rewrites it from kaikki.org's
// dump for the lemmas of every German reader, these works' among them, in the authors' spelling and the modern one
// (wiktionaryKeys).
import { join } from "node:path";
import { pack } from "../../packs/deu";
import { UDPIPE } from "../../packs/deu/build/udpipe";
import { keepExtract } from "../../packs/deu/build/wiktionary";
import { parseConlluUnit } from "../../scripts/core/conllu";
import { modernKey, normalizeLemma } from "./lib/lemmas";
import { WORK_SLUGS } from "./sources";

export const DATA = join(import.meta.dir, "data");

/** The folded lemmas of the works in the authors' spelling and the modern one: what the reader needs of Wiktionary. */
export async function wiktionaryKeys(): Promise<Set<string>> {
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
}

if (import.meta.main) void keepExtract(process.argv.includes("--kaikki"), process.argv.includes("--force"));
