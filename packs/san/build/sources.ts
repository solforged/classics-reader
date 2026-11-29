// Pinned Cologne Digital Sanskrit Dictionaries (CDSL) sources shared across Sanskrit readers.
// Repository: https://github.com/sanskrit-lexicon/csl-orig (CC BY-SA 4.0).
// Underlying print dictionaries are public domain:
// - Arthur Anthony Macdonell, A Practical Sanskrit Dictionary (London, 1893)
// - A. A. Macdonell & A. B. Keith, Vedic Index of Names and Subjects (London, 1912)
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { ROOT } from "../../../scripts/core/outputs";

export const CSL_COMMIT = "cf53a4240ac83c8f7dfd275533ebd0a0639e6b57";

const CSL_BASE = `https://raw.githubusercontent.com/sanskrit-lexicon/csl-orig/${CSL_COMMIT}/v02`;

export const SAN_CACHE = join(ROOT, ".cache", "sources", "san");

export const SAN_DICT_SOURCES: Readonly<Record<string, string>> = {
  "md.txt": `${CSL_BASE}/md/md.txt`,
  "vei.txt": `${CSL_BASE}/vei/vei.txt`,
};

export async function fetchSanDictionaries(force = false): Promise<void> {
  for (const [rel, url] of Object.entries(SAN_DICT_SOURCES)) {
    const dest = join(SAN_CACHE, rel);
    if (!force && await exists(dest)) {
      console.log(`cached  san/${rel}`);
      continue;
    }
    const res = await fetch(url, { headers: { "User-Agent": "ClassicsReader/1.0 (build-time Sanskrit lexicon fetch)" } });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    await mkdir(dirname(dest), { recursive: true });
    await Bun.write(dest, bytes);
    console.log(`fetched san/${rel} (${bytes.length.toLocaleString()} bytes)`);
  }
}
