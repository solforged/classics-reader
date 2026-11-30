// Downloads the pinned Wikisource pages (sources.ts) into .cache/sources/tkachev and checks the vendored CoNLL-U and
// Wiktionary extract in data/; with --kaikki, rewrites data/wiktionary.jsonl from kaikki.org's Russian dump.
import { TKACHEV } from "./corpus";
import { fetchReader } from "./lib/reader";

if (import.meta.main) await fetchReader(TKACHEV, process.argv);
