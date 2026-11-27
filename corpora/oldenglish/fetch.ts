// Downloads the pinned Old English sources (sources.ts) into .cache/sources/oldenglish and checks each file's SHA-256.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ROOT } from "../../scripts/core/outputs";
import { MIRRORS, SOURCES } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "oldenglish");

async function get(rel: string, url: string, sha: string, force: boolean): Promise<void> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return console.log(`cached  oldenglish/${rel}`);
  let lastError: unknown;
  for (const address of [url, ...MIRRORS[rel] ?? []]) {
    try {
      const response = await fetch(address, { headers: { "User-Agent": "OldEnglishReader/1.0 (static parallel-text reader; build-time fetch)" } });
      if (!response.ok) throw new Error(`${address}: HTTP ${response.status}`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      const actual = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
      if (actual !== sha) throw new Error(`${address}: SHA-256 ${actual}, expected ${sha}; the source changed upstream`);
      await mkdir(dirname(dest), { recursive: true });
      await Bun.write(dest, bytes);
      console.log(`fetched oldenglish/${rel} (${bytes.length.toLocaleString()} bytes)`);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  for (const [rel, [url, sha]] of Object.entries(SOURCES)) await get(rel, url, sha, force);
}
