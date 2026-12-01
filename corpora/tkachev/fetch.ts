// Downloads the pinned Wikisource pages (sources.ts) into .cache/sources/tkachev and checks the vendored CoNLL-U and the
// Russian Wiktionary extract (packs/rus/build/wiktionary.ts); with --kaikki, rewrites the extract from kaikki.org's dump.
import { TKACHEV } from "./corpus";
import { fetchReader, wiktionaryKeys as keysOf } from "./lib/reader";

export const wiktionaryKeys = () => keysOf(TKACHEV);

if (import.meta.main) void fetchReader(TKACHEV, process.argv);
