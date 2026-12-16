// Builds Georges Sorel's La Ruine du monde antique into generated/sorel/. Run `READER=sorel bun run fetch` first.
//
// Reads the pinned French source TSVs against their UDPipe 2 CoNLL-U and the English (lib/works.ts), and looks up
// every lemma in Wiktionary's French extract and the corpus glossary (lib/glossary.ts).
import { FRENCH } from "../../packs/fra/build/reader";
import { buildUdpipeReader } from "../../scripts/core/udpipe-reader";
import { GLOSSARY } from "./lib/glossary";
import { modernKey, repairWord } from "./lib/lemmas";
import { sorelWorks } from "./lib/works";
import { site } from "./site";

await buildUdpipeReader({
  site,
  language: FRENCH,
  glossary: GLOSSARY,
  minCoverage: 0.99,
  repair: repairWord,
  lookupKeys: (key) => [modernKey(key), key].filter((k) => k !== undefined),
  works: sorelWorks,
});
