// Fetches pinned VedaWeb and DCS Rigveda sources into .cache/sources/rigveda/.
// Usage: READER=rigveda bun run fetch [--force]
import { fetchSanDictionaries } from "../../packs/san/build/sources";
import { cacheDir, fetchPinned } from "../../scripts/core/fetch";
import { SOURCES } from "./sources";

export { DCS_COMMIT, DCS_HYMNS, SOURCES, VEDAWEB_COMMIT } from "./sources";

export const CACHE = cacheDir("rigveda");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchSanDictionaries(force);
  await fetchPinned({ reader: "rigveda", sources: SOURCES, concurrency: 16, attempts: 3, backoffMs: 400 }, force);
}
