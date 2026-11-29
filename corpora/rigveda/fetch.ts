// Fetches pinned VedaWeb and DCS Rigveda sources into .cache/sources/rigveda/.
// Usage: READER=rigveda bun run fetch [--force]
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fetchSanDictionaries } from "../../packs/san/build/sources";
import { ROOT } from "../../scripts/core/outputs";
import { CORE_SOURCES, DCS_HYMNS, SOURCES } from "./sources";

export { CORE_SOURCES, DCS_COMMIT, DCS_HYMNS, SOURCES, VEDAWEB_COMMIT } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "rigveda");

const CONCURRENCY = 16;

async function fetchOne(rel: string, url: string, force: boolean): Promise<"cached" | "fetched"> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return "cached";
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "ClassicsReader/1.0 (build-time Rigveda fetch)" },
      });
      if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      await mkdir(dirname(dest), { recursive: true });
      await Bun.write(dest, bytes);
      return "fetched";
    } catch (err) {
      lastErr = err;
      if (attempt < 3) await Bun.sleep(400 * attempt);
    }
  }
  throw lastErr;
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchSanDictionaries(force);
  for (const [rel, url] of Object.entries(CORE_SOURCES)) {
    const status = await fetchOne(rel, url, force);
    console.log(`${status.padEnd(7)} rigveda/${rel}`);
  }
  let cached = 0;
  let fetched = 0;
  let next = 0;
  const worker = async () => {
    while (next < DCS_HYMNS.length) {
      const h = DCS_HYMNS[next++]!;
      const status = await fetchOne(h.relPath, h.url, force);
      if (status === "cached") cached++;
      else fetched++;
      const done = cached + fetched;
      if (fetched > 0 && (done % 200 === 0 || done === DCS_HYMNS.length)) {
        console.log(`dcs     ${done}/${DCS_HYMNS.length} hymns (${fetched} fetched, ${cached} cached)`);
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  console.log(`ready   rigveda (${DCS_HYMNS.length} hymns: ${fetched} fetched, ${cached} cached)`);
}
