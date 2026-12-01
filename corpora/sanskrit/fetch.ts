// Downloads the Sanskrit reader's pinned sources into .cache/sources/sanskrit, and the shared CDSL dictionaries.
// Run `READER=sanskrit bun run fetch [--force]`.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fetchSanDictionaries } from "../../packs/san/build/sources";
import { CACHE, SOURCES } from "./sources";

const force = process.argv.includes("--force");
await fetchSanDictionaries(force);
for (const [rel, url] of Object.entries(SOURCES)) {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) {
    console.log(`cached  sanskrit/${rel}`);
    continue;
  }
  const response = await fetch(url, { headers: { "User-Agent": "ClassicsReader/1.0 (static parallel-text reader; build-time fetch)" } });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  console.log(`fetched sanskrit/${rel} (${bytes.length.toLocaleString()} bytes)`);
}
