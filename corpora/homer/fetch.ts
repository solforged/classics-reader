// Downloads the pinned Homer sources (sources.ts) into .cache/sources/homer and checks each file's SHA-256. Perseus's
// hopper truncates a download now and then, so a file whose hash differs is fetched again before the fetch fails.
// Checks the Wiktionary extract kept in data/; with --kaikki, streams kaikki.org's current Ancient Greek dump into the
// cache and rewrites the extract from it (packs/grc/build/wiktionary.ts) for the lemmas of the books read.
import { exists, mkdir, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { readAgdt } from "../../packs/grc/build/agdt";
import { extractWiktionary, formatExtract } from "../../packs/grc/build/wiktionary";
import { ROOT } from "../../scripts/core/outputs";
import { LEMMA_FIXES, TAG_PATCHES } from "./annotation";
import { KAIKKI_URL, SOURCES, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "homer");
export const WIKTIONARY = join(import.meta.dir, "data", "wiktionary.jsonl");
const USER_AGENT = "HomerReader/1.0 (static parallel-text reader; build-time fetch)";
const ATTEMPTS = 4;

async function get(rel: string, url: string, sha: string, force: boolean): Promise<void> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return console.log(`cached  homer/${rel}`);
  let problem = "";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const actual = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
    if (actual === sha) {
      await mkdir(dirname(dest), { recursive: true });
      await Bun.write(dest, bytes);
      return console.log(`fetched homer/${rel} (${bytes.length.toLocaleString()} bytes)`);
    }
    problem = `${url}: SHA-256 ${actual} (${bytes.length.toLocaleString()} bytes), expected ${sha}`;
    console.log(`retry   homer/${rel}: ${problem}`);
  }
  throw new Error(`${problem}; the source changed upstream or its download stays incomplete`);
}

const sha256 = (bytes: Uint8Array | string): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

/** Streams kaikki's current dump to the cache; it is not pinned, as kaikki republishes it weekly. */
async function getDump(force: boolean): Promise<string> {
  const dest = join(CACHE, "kaikki-grc.jsonl");
  if (!force && await exists(dest)) {
    console.log("cached  homer/kaikki-grc.jsonl");
    return dest;
  }
  const response = await fetch(KAIKKI_URL, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok || !response.body) throw new Error(`${KAIKKI_URL}: HTTP ${response.status}`);
  await mkdir(CACHE, { recursive: true });
  await Bun.write(`${dest}.part`, response);
  await rename(`${dest}.part`, dest);
  console.log(`fetched homer/kaikki-grc.jsonl (${Bun.file(dest).size.toLocaleString()} bytes)`);
  return dest;
}

/** The lemmas of the books read: AGDT's, with the build's repairs (annotation.ts). */
async function lemmas(): Promise<Set<string>> {
  const out = new Set<string>([...Object.values(LEMMA_FIXES),
    ...Object.values(TAG_PATCHES).flat().flatMap((patch) => (patch?.lemma ? [patch.lemma] : []))]);
  for (const file of ["agdt-iliad.xml", "agdt-odyssey.xml"]) {
    for (const { lemma } of readAgdt(await Bun.file(join(CACHE, file)).text(), 1)) if (lemma) out.add(lemma);
  }
  return out;
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  for (const [rel, [url, sha]] of Object.entries(SOURCES)) await get(rel, url, sha, force);
  if (process.argv.includes("--kaikki")) {
    const text = formatExtract(await extractWiktionary(await getDump(force), await lemmas()));
    await Bun.write(WIKTIONARY, text);
    const sha = sha256(text);
    console.log(`wrote corpora/homer/data/wiktionary.jsonl (${Buffer.byteLength(text).toLocaleString()} bytes), SHA-256 ${sha}`);
    if (sha !== WIKTIONARY_SHA) console.log("the extract changed: set WIKTIONARY_SHA in corpora/homer/sources.ts");
  } else {
    const actual = sha256(await Bun.file(WIKTIONARY).bytes());
    if (actual !== WIKTIONARY_SHA) {
      throw new Error(`corpora/homer/data/wiktionary.jsonl: SHA-256 ${actual}, expected ${WIKTIONARY_SHA}`);
    }
    console.log("checked homer/data/wiktionary.jsonl");
  }
}
