// Downloads the pinned Wikisource pages (sources.ts) into .cache/sources/klyuchevsky and checks the vendored CoNLL-U
// and Wiktionary extract in data/; with --kaikki, rewrites data/wiktionary.jsonl from kaikki.org's Russian dump.
import { fetchReader } from "../tkachev/lib/reader";
import { KLYUCHEVSKY } from "./corpus";

if (import.meta.main) await fetchReader(KLYUCHEVSKY, process.argv);
