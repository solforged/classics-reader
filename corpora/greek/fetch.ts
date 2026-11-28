// Downloads the Ancient Greek reader's pinned sources into .cache/sources/greek: the dictionaries (sources.ts) at its
// top, and each collection's texts and annotation (<collection>/sources.ts) under the collection's id. Each file is
// checked against its SHA-256; Perseus's hopper truncates a download now and then, so a file whose hash differs is
// fetched again before the fetch fails. Checks the Wiktionary extract kept in data/; with --kaikki, streams kaikki.org's
// current Ancient Greek dump into the cache and rewrites the extract from it (packs/grc/build/wiktionary.ts) for the
// lemmas of every collection.
import { exists, mkdir, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { extractWiktionary, formatExtract } from "../../packs/grc/build/wiktionary";
import { COLLECTIONS } from "./collections";
import { CACHE, readWiktionary, WIKTIONARY } from "./common";
import { KAIKKI_URL, SOURCES, WIKTIONARY_SHA } from "./sources";

const USER_AGENT = "ClassicsReader/1.0 (static parallel-text reader; build-time fetch)";
const ATTEMPTS = 4;

const sha256 = (bytes: Uint8Array | string): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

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

/** Streams kaikki's current dump to the cache; it is not pinned, as kaikki republishes it weekly. */
async function getDump(force: boolean): Promise<string> {
  const dest = join(CACHE, "kaikki-grc.jsonl");
  if (!force && await exists(dest)) {
    console.log("cached  greek/kaikki-grc.jsonl");
    return dest;
  }
  const response = await fetch(KAIKKI_URL, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok || !response.body) throw new Error(`${KAIKKI_URL}: HTTP ${response.status}`);
  await mkdir(CACHE, { recursive: true });
  await Bun.write(`${dest}.part`, response);
  await rename(`${dest}.part`, dest);
  console.log(`fetched greek/kaikki-grc.jsonl (${Bun.file(dest).size.toLocaleString()} bytes)`);
  return dest;
}

const force = process.argv.includes("--force");
for (const [rel, [url, sha]] of Object.entries(SOURCES)) await get(rel, url, sha, force);
for (const { id, sources } of COLLECTIONS) {
  for (const [rel, [url, sha]] of Object.entries(sources)) await get(join(id, rel), url, sha, force);
}
if (process.argv.includes("--kaikki")) {
  const wanted = new Set<string>();
  for (const { lemmas } of COLLECTIONS) for (const lemma of await lemmas()) wanted.add(lemma);
  const text = formatExtract(await extractWiktionary(await getDump(force), wanted));
  const gzip = Bun.gzipSync(new TextEncoder().encode(text), { level: 9 });
  await Bun.write(WIKTIONARY, gzip);
  const sha = sha256(text);
  console.log(`wrote corpora/greek/data/wiktionary.jsonl.gz (${Buffer.byteLength(text).toLocaleString()} bytes, ` +
    `${gzip.length.toLocaleString()} gzipped), SHA-256 of the text ${sha}`);
  if (sha !== WIKTIONARY_SHA) console.log("the extract changed: set WIKTIONARY_SHA in corpora/greek/sources.ts");
} else {
  const actual = sha256(await readWiktionary());
  if (actual !== WIKTIONARY_SHA) throw new Error(`corpora/greek/data/wiktionary.jsonl.gz: SHA-256 ${actual}, expected ${WIKTIONARY_SHA}`);
  console.log("checked greek/data/wiktionary.jsonl.gz");
}
