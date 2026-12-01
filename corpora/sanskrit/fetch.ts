// Downloads the Sanskrit reader's pinned sources into .cache/sources/sanskrit, and the shared CDSL dictionaries.
// Run `READER=sanskrit bun run fetch [--force]`.
import { fetchSanDictionaries } from "../../packs/san/build/sources";
import { fetchPinned } from "../../scripts/core/fetch";
import { SOURCES } from "./sources";

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchSanDictionaries(force);
  await fetchPinned({ reader: "sanskrit", sources: SOURCES }, force);
}
