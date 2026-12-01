// DCS text, annotation and dictionary: Oliver Hellwig, CC BY 4.0.
// Besant's fourth edition (1922): public-domain English, transcribed on Wikisource.
// The discourse is a transclusion, so its Page: sources also need revision pins.
import { cacheDir, fetchPinned } from "../../scripts/core/fetch";
import { fetchSanDictionaries } from "../../packs/san/build/sources";
import { SOURCES } from "./sources";

export { CHAPTERS, DCS_COMMIT, SOURCES } from "./sources";

export const CACHE = cacheDir("gita");

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchSanDictionaries(force);
  // Hundreds of Page: transclusions otherwise trigger Wikimedia's HTTP 429 limit.
  await fetchPinned({ reader: "gita", sources: SOURCES, spacing: { "en.wikisource.org": 1000 } }, force);
}
