// Builds Fustel de Coulanges's La Cité antique into generated/fustel/. Run `READER=fustel bun run fetch` first.
//
// Reads the pinned French source TSVs against their UDPipe 2 CoNLL-U and the English (lib/works.ts), and looks up
// every lemma in Wiktionary's French extract (in 1864 and modern spelling) and the corpus glossary (lib/glossary.ts).
import { FRENCH } from "../../packs/fra/build/reader";
import { buildUdpipeReader } from "../../scripts/core/udpipe-reader";
import { GLOSSARY } from "./lib/glossary";
import { modernKey, repairWord } from "./lib/lemmas";
import { fustelWorks } from "./lib/works";
import { site } from "./site";

await buildUdpipeReader({
  site,
  language: FRENCH,
  glossary: GLOSSARY,
  minCoverage: 0.99,
  repair: repairWord,
  // Prefer modern headwords (complètement, privilège, stratège, poète) for both Wiktionary and the corpus glossary.
  lookupKeys: (key) => [modernKey(key), key].filter((k) => k !== undefined),
  works: fustelWorks,
});
