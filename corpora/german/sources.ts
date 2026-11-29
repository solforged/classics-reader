// Shared sources for the German classics reader. Collection-specific text pins live under corpora/german/<author>/sources.ts.
export { UDPIPE_MODEL } from "../gcr/sources";
export { DRACOR_COMMIT, FAUST1_CONLLU_SHA, GOETHE_MIRRORS, GOETHE_SOURCES } from "./goethe/sources";

export const KAIKKI_URL = "https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl";

/** SHA-256 of corpora/german/data/wiktionary.jsonl (updated after `bun corpora/german/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "952080e49cccdbc48762f1be343e0d8fa65327c2b53069789de64aea6895b6d6";
