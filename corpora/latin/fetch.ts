// Downloads and checks the pinned Latin sources. With --kaikki, refreshes the shared Wiktionary extract.
import { exists, mkdir, rename } from "node:fs/promises";
import { dirname, join } from "node:path";
import { gzipSync } from "node:zlib";
import { checkedExtract, extractWiktionary, formatExtract, WIKTIONARY, WIKTIONARY_SHA } from "../../packs/lat/build/wiktionary";
import { COLLECTIONS } from "./collections";
import { CACHE } from "./common";
import { KAIKKI_URL, SOURCES } from "./sources";

const headers = { "User-Agent": "ClassicsReader/1.0 (Latin; build-time fetch)" };
const sha256 = (bytes: Uint8Array | string) => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function get(rel: string, url: string, sha: string, force: boolean): Promise<void> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) {
    const actual = sha256(await Bun.file(dest).bytes());
    if (actual !== sha) throw new Error(`${dest}: SHA-256 ${actual}, expected ${sha}; fetch with --force to replace it`);
    return;
  }
  let response = await fetch(url, { headers });
  // Wikisource's API limits the rate of requests and says how long to wait.
  for (let attempt = 1; response.status === 429 && attempt < 8; attempt++) {
    await Bun.sleep(1000 * Number(response.headers.get("retry-after") ?? 10));
    response = await fetch(url, { headers });
  }
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  const actual = sha256(bytes);
  if (actual !== sha) throw new Error(`${url}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  console.log(`fetched latin/${rel} (${bytes.length.toLocaleString()} bytes)`);
}

const force = process.argv.includes("--force");
for (const [rel, [url, sha]] of Object.entries(SOURCES)) await get(rel, url, sha, force);
for (const { id, sources } of COLLECTIONS) {
  for (const [rel, [url, sha]] of Object.entries(sources)) await get(join(id, rel), url, sha, force);
}

if (process.argv.includes("--kaikki")) {
  const lemmas = new Set<string>();
  for (const { words } of COLLECTIONS) for (const { lemma } of await words()) lemmas.add(lemma);
  // kaikki republishes the dump weekly, so it is kept in the cache unpinned and only read to rewrite the extract.
  const dump = join(CACHE, "kaikki-la.jsonl");
  if (force || !await exists(dump)) {
    const response = await fetch(KAIKKI_URL, { headers });
    if (!response.ok || !response.body) throw new Error(`${KAIKKI_URL}: HTTP ${response.status}`);
    await mkdir(CACHE, { recursive: true });
    await Bun.write(`${dump}.${process.pid}.part`, response);
    await rename(`${dump}.${process.pid}.part`, dump);
  }
  const text = formatExtract(await extractWiktionary(dump, lemmas));
  if (!text.trim()) throw new Error("No Latin entries extracted; refusing to replace the shared extract");
  await Bun.write(`${WIKTIONARY}.${process.pid}.part`, gzipSync(text, { level: 9 }));
  await rename(`${WIKTIONARY}.${process.pid}.part`, WIKTIONARY);
  const sha = sha256(text);
  console.log(`wrote ${WIKTIONARY}; SHA-256 of JSONL: ${sha}`);
  if (sha !== WIKTIONARY_SHA) console.log("review the changed tables before updating WIKTIONARY_SHA in packs/lat/build/wiktionary.ts");
} else {
  await checkedExtract();
  console.log("checked Latin sources and the Wiktionary extract");
}
