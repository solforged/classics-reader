// Downloads the pinned sources (sources.ts), checks every download's SHA-256 and leaves what the build reads in
// .cache/sources/shahnameh: Ganjoor's JSON files for the story and Steingass's dictionary in SQLite. The CoNLL-U, the
// English, the alignment and the Wiktionary extract are checked into data/; the extract is checked against its pin, or,
// with --kaikki, rewritten from kaikki.org's current dump for the lemmas of the CoNLL-U.
//
//   bun corpora/shahnameh/fetch.ts           what a build needs
//   bun corpora/shahnameh/fetch.ts --force   fetch again what is cached
//   bun corpora/shahnameh/fetch.ts --kaikki  rewrite data/wiktionary.jsonl (then run tools/pins.ts)
import { exists, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fold } from "../../packs/fas/spelling";
import { cacheDir, keepWiktionary } from "../../scripts/core/fetch";
import { parseSection } from "./lib/conllu";
import { sha256 } from "./lib/pins";
import { DERIVED, GANJOOR, KAIKKI_URL, SECTIONS, STEINGASS, WIKTIONARY_SHA } from "./sources";

export const CACHE = cacheDir("shahnameh");
export const DATA = join(import.meta.dir, "data");
export const WIKTIONARY = join(DATA, "wiktionary.jsonl");

const HEADERS = { "User-Agent": "ShahnamehReader/1.0 (static parallel-text reader; build-time fetch)" };

async function download(url: string, sha: string): Promise<Uint8Array> {
  const response = await fetch(url, { headers: HEADERS, redirect: "follow" });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
  return bytes;
}

async function fetchTo(rel: string, url: string, sha: string, force: boolean): Promise<void> {
  const path = join(CACHE, rel);
  if (!force && await exists(path)) {
    if (sha256(new Uint8Array(await Bun.file(path).arrayBuffer())) === sha) return;
  }
  await Bun.write(path, await download(url, sha));
  console.log(`fetched shahnameh/${rel}`);
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await mkdir(join(CACHE, DERIVED.ganjoor), { recursive: true });
  for (const [name, sha] of Object.entries(GANJOOR.sha256)) {
    const url = `https://raw.githubusercontent.com/ganjoor/ganjoor-data/${GANJOOR.commit}/${GANJOOR.path}/${name}.json`;
    await fetchTo(join(DERIVED.ganjoor, `${name}.json`), url, sha, force);
  }
  await fetchTo(DERIVED.steingass, STEINGASS.url, STEINGASS.sha256, force);
  await keepWiktionary({
    reader: "shahnameh", path: WIKTIONARY, sha: WIKTIONARY_SHA, url: KAIKKI_URL, language: "Persian", fold,
    keys: async () => {
      const lemmas = new Set<string>();
      for (const section of SECTIONS) {
        for (const couplet of parseSection(await Bun.file(join(DATA, "conllu", `${section}.conllu`)).text(), section)) {
          for (const surface of couplet.surfaces) for (const word of surface.words) lemmas.add(fold(word.lemma));
        }
      }
      return lemmas;
    },
  }, process.argv.includes("--kaikki"), force);
  console.log("shahnameh sources are in place");
}
