// Downloads the pinned Tanakh sources (sources.ts) into .cache/sources/tanakh and checks each file's SHA-256.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ROOT } from "../../scripts/core/outputs";
import { zipMember } from "../../scripts/core/zip";
import { SOURCES, type Source } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "tanakh");

/** Downloads, by URL: the books' members share one archive, fetched once. */
const downloads = new Map<string, Promise<Uint8Array>>();
function download(url: string): Promise<Uint8Array> {
  let bytes = downloads.get(url);
  if (!bytes) {
    bytes = fetch(url, { headers: { "User-Agent": "TanakhReader/1.0 (static parallel-text reader; build-time fetch)" } })
      .then(async (response) => {
        if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
        return new Uint8Array(await response.arrayBuffer());
      });
    downloads.set(url, bytes);
  }
  return bytes;
}

async function get(rel: string, source: Source, force: boolean): Promise<void> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return console.log(`cached  tanakh/${rel}`);
  let bytes = await download(source.url);
  if (source.member) bytes = zipMember(bytes, source.member);
  const actual = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
  if (actual !== source.sha256) {
    throw new Error(`${source.url}${source.member ? ` (${source.member})` : ""}: SHA-256 ${actual}, expected ${source.sha256}; the source changed upstream`);
  }
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  console.log(`fetched tanakh/${rel} (${bytes.length.toLocaleString()} bytes)`);
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  for (const [rel, source] of Object.entries(SOURCES)) await get(rel, source, force);
}
