// Downloads the Ancient Greek reader's pinned sources into .cache/sources/greek: the dictionaries (sources.ts) at its
// top, and each collection's texts and annotation (<collection>/sources.ts) under the collection's id. Each file is
// checked against its SHA-256; Perseus's hopper truncates a download now and then, so a file whose hash differs is
// fetched again before the fetch fails. Checks the Wiktionary extract all Ancient Greek readers share
// (packs/grc/data/wiktionary.jsonl.gz); with --kaikki, rewrites it from kaikki.org's current dump
// (packs/grc/build/wiktionary.ts) for the lemmas of every Ancient Greek reader.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { GRC_SOURCES } from "../../packs/grc/build/sources";
import { keepWiktionary } from "../../packs/grc/build/wiktionary";
import { sharedWiktionaryKeys } from "../../scripts/core/fetch";
import { sha256 } from "../../scripts/core/pins";
import { COLLECTIONS } from "./collections";
import { CACHE } from "./common";

const USER_AGENT = "ClassicsReader/1.0 (static parallel-text reader; build-time fetch)";
const ATTEMPTS = 4;

async function get(rel: string, url: string, sha: string, force: boolean): Promise<void> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return console.log(`cached  greek/${rel}`);
  let problem = "";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const actual = sha256(bytes);
    if (actual === sha) {
      await mkdir(dirname(dest), { recursive: true });
      await Bun.write(dest, bytes);
      return console.log(`fetched greek/${rel} (${bytes.length.toLocaleString()} bytes)`);
    }
    problem = `${url}: SHA-256 ${actual} (${bytes.length.toLocaleString()} bytes), expected ${sha}`;
    console.log(`retry   greek/${rel}: ${problem}`);
  }
  throw new Error(`${problem}; the source changed upstream or its download stays incomplete`);
}

/** The lemmas of every collection, for the Ancient Greek readers' shared Wiktionary extract. */
export async function wiktionaryKeys(): Promise<Set<string>> {
  const wanted = new Set<string>();
  for (const { lemmas } of COLLECTIONS) for (const lemma of await lemmas()) wanted.add(lemma);
  return wanted;
}

/**
 * The downloads and the extract's check or rewrite. Not awaited at the top level: the rewrite imports every Ancient
 * Greek reader's fetch.ts (sharedWiktionaryKeys), this one included, which must have finished evaluating by then.
 */
async function main(): Promise<void> {
  const force = process.argv.includes("--force");
  for (const [rel, [url, sha]] of Object.entries(GRC_SOURCES)) await get(rel, url, sha, force);
  for (const { id, sources } of COLLECTIONS) {
    for (const [rel, [url, sha]] of Object.entries(sources)) await get(join(id, rel), url, sha, force);
  }
  await keepWiktionary(() => sharedWiktionaryKeys("grc"), process.argv.includes("--kaikki"), force);
}

if (import.meta.main) void main();
