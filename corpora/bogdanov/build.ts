// Builds the Bogdanov edition into generated/bogdanov/. Run `READER=bogdanov bun run fetch` first.
//
// Reads A. A. Bogdanov's Empiriomonism and Tektology from the pinned FB2 archives against the vendored UDPipe 2 CoNLL-U
// (lib/works.ts), and looks up every lemma in Wiktionary's Russian extract and the philosophical glossary
// (lib/glossary.ts).
import { RUSSIAN } from "../../packs/rus/build/reader";
import { buildUdpipeReader } from "../../scripts/core/udpipe-reader";
import { GLOSSARY } from "./lib/glossary";
import { bogdanovWorks } from "./lib/works";
import { site } from "./site";

/** Small table repairing UDPipe lemmatization quirks (e.g. pluralia tantum путы, fleeting vowel мох, Ле-Шателье). */
const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  "пут": "путы",
  "мх": "мох",
  "ле-шателое": "Ле-Шателье",
  "ле-шатяеуье": "Ле-Шателье",
  "ле-шатьть": "Ле-Шателье",
};
/**
 * UDPipe feature errors by lemma: [wrong, right] in the feature string. Мах is Ernst Mach, tagged a zoonym; the пол of
 * «полвека», which UDPipe splits off, is a fraction, not a Roman numeral.
 */
const MORPH_FIXES: Readonly<Record<string, readonly [string, string]>> = {
  "Мах": ["NameType=Zoo", "NameType=Prs"],
  "пол": ["NumForm=Roman|", ""],
};

await buildUdpipeReader({
  site,
  language: RUSSIAN,
  glossary: GLOSSARY,
  minCoverage: 0.94,
  repair: ({ lemma, morph }) => {
    const fix = MORPH_FIXES[lemma];
    return { lemma: LEMMA_ALIASES[lemma] ?? lemma, morph: fix ? morph.replace(fix[0], fix[1]) : morph };
  },
  works: bogdanovWorks,
});
