// Downloads the pinned Aeneid sources (sources.ts) into .cache/sources/aeneid and checks each file's SHA-256, and
// checks the Wiktionary extract kept in data/. With --kaikki, streams kaikki.org's current Latin dump into the cache
// and rewrites the extract from it (packs/lat/build/wiktionary.ts) for book 1's lemmas.
import { exists, mkdir, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { extractWiktionary, formatExtract } from "../../packs/lat/build/wiktionary";
import { laslaWords } from "../../packs/lat/build/lasla";
import { ROOT } from "../../scripts/core/outputs";
import { KAIKKI_URL, laslaFile, SOURCES, WIKTIONARY_SHA } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "aeneid");
export const WIKTIONARY = join(import.meta.dir, "data", "wiktionary.jsonl");
const USER_AGENT = "AeneidReader/1.0 (static parallel-text reader; build-time fetch)";

const sha256 = (bytes: Uint8Array | string): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function get(rel: string, url: string, sha: string, force: boolean): Promise<void> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return console.log(`cached  aeneid/${rel}`);
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  console.log(`fetched aeneid/${rel} (${bytes.length.toLocaleString()} bytes)`);
}

/** Streams kaikki's current dump to the cache; it is not pinned, as kaikki republishes it weekly. */
async function getDump(force: boolean): Promise<string> {
  const dest = join(CACHE, "kaikki-la.jsonl");
  if (!force && await exists(dest)) {
    console.log("cached  aeneid/kaikki-la.jsonl");
    return dest;
  }
  const response = await fetch(KAIKKI_URL, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok || !response.body) throw new Error(`${KAIKKI_URL}: HTTP ${response.status}`);
  await mkdir(CACHE, { recursive: true });
  await Bun.write(`${dest}.part`, response);
  await rename(`${dest}.part`, dest);
  console.log(`fetched aeneid/kaikki-la.jsonl (${Bun.file(dest).size.toLocaleString()} bytes)`);
  return dest;
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  for (const [rel, [url, sha]] of Object.entries(SOURCES)) await get(rel, url, sha, force);
  if (process.argv.includes("--kaikki")) {
    const dump = await getDump(force);
    const lemmas = laslaWords(await Bun.file(join(CACHE, laslaFile(1))).text()).map(({ lemma }) => lemma);
    const text = formatExtract(await extractWiktionary(dump, lemmas));
    await Bun.write(WIKTIONARY, text);
    const sha = sha256(text);
    console.log(`wrote corpora/aeneid/data/wiktionary.jsonl (${Buffer.byteLength(text).toLocaleString()} bytes), SHA-256 ${sha}`);
    if (sha !== WIKTIONARY_SHA) console.log("the extract changed: set WIKTIONARY_SHA in corpora/aeneid/sources.ts");
  } else {
    const actual = sha256(await Bun.file(WIKTIONARY).bytes());
    if (actual !== WIKTIONARY_SHA) {
      throw new Error(`corpora/aeneid/data/wiktionary.jsonl: SHA-256 ${actual}, expected ${WIKTIONARY_SHA}`);
    }
    console.log("checked aeneid/data/wiktionary.jsonl");
  }
}
