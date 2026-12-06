import { fetchPinned } from "../../scripts/core/fetch";
import { loadEditions } from "../wisdom/build";
import { PINS, sources } from "./sources";

// The edition uses only its own reading glossary, not a shared Wiktionary extract.
export const wiktionaryKeys = async () => new Set<string>();
if (import.meta.main) {
  await loadEditions(import.meta.dir, PINS);
  await fetchPinned({ reader: "wisdom-persian", sources, verify: true }, process.argv.includes("--force"));
}
