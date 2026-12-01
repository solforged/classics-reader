// Builds the Mikhailovsky edition into generated/mikhailovsky/. Run `READER=mikhailovsky bun run fetch` first.
//
// Reads N. K. Mikhailovsky's «Герои и толпа» against the vendored UDPipe 2 CoNLL-U (lib/works.ts), and looks up every
// lemma in Wiktionary's Russian extract and the corpus glossary (lib/glossary.ts).
import { RUSSIAN } from "../../packs/rus/build/reader";
import { buildUdpipeReader } from "../../scripts/core/udpipe-reader";
import { GLOSSARY } from "./lib/glossary";
import { mikhailovskyWorks } from "./lib/works";
import { site } from "./site";

/** Repairs UDPipe SynTagRus lemmatization quirks (fleeting vowels, emphatic -то clitics, superlatives, variants). */
const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  ротной: "ротный",
  молебн: "молебен",
  молебный: "молебен",
  моро: "мор",
  "этоова-ь": "это",
  "его-то": "он",
  жмяться: "жаться",
  реть: "реветь",
  колеблаться: "колебаться",
  "настолько-": "настолько",
  благороднейший: "благородный",
  подлейший: "подлый",
  приспособленнейший: "приспособленный",
  военно: "военный",
  патриция: "патриций",
  геликонид: "геликонида",
  стигмата: "стигмат",
  омерятить: "омерячить",
};

await buildUdpipeReader({
  site,
  language: RUSSIAN,
  glossary: GLOSSARY,
  minCoverage: 0.94,
  repair: ({ lemma, morph }) => ({ lemma: LEMMA_ALIASES[lemma] ?? lemma, morph }),
  works: mikhailovskyWorks,
});
