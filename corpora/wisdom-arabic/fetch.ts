import { loadEditions } from "../wisdom/build";
import { PINS } from "./sources";

// The editions use only their own reading glossary, not a shared Wiktionary extract.
export const wiktionaryKeys = async () => new Set<string>();
if (import.meta.main) await loadEditions(import.meta.dir, PINS);
