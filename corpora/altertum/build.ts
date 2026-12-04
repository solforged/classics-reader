// Builds the scholarship texts (Mommsen, Rohde, Usener) into generated/altertum/. Run `READER=altertum bun run fetch`
// first.
//
// Reads the German source TSVs against their UDPipe 2 CoNLL-U and the English (lib/works.ts), and looks up every lemma
// in Wiktionary's German extract, in the authors' spelling and the modern one, and the reader's glossary
// (lib/glossary.ts).
import { GERMAN } from "../../packs/deu/build/reader";
import { buildUdpipeReader } from "../../scripts/core/udpipe-reader";
import { GLOSSARY } from "./lib/glossary";
import { modernKey, normalizeLemma } from "./lib/lemmas";
import { altertumWorks } from "./lib/works";
import { site } from "./site";

await buildUdpipeReader({
  site,
  language: GERMAN,
  glossary: GLOSSARY,
  minCoverage: 0.94,
  repair: ({ lemma, form, morph }) => ({ lemma: normalizeLemma(lemma, form), morph }),
  // The author's spelling first, then the modern one (Function → Funktion, Theil → Teil), except for names and Latin
  // (capitales ↛ Kapitales).
  lookupKeys: (key, native) => [key, ...(native ? [modernKey(key)] : [])].filter((k) => k !== undefined),
  works: altertumWorks,
});
