// Sources of the Classical Scholarship Reader.
//
// German text: Theodor Mommsen, Römisches Staatsrecht, Bd. 1 (3rd ed., Leipzig: S. Hirzel, 1887), transcribed from the
// Google scan of the University of Michigan copy on the Internet Archive (SCAN below) and checked against its page
// images (data/TEXT.md), vendored as page-cut paragraph TSVs under data/de/. The build checks each against the CoNLL-U
// that UDPipe 2 made of it (data/conllu/, `bun corpora/altertum/tools/tag.ts`) character for character.
//
// Dictionary: Wiktionary's German entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/altertum/fetch.ts --kaikki` regenerates the extract from the current dump), and the Roman-law glossary
// in lib/glossary.ts.

export { UDPIPE_MODEL } from "../gcr/sources";

export const KAIKKI_URL = "https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl";

/** The scan the German was transcribed from (an Internet Archive item). */
export const SCAN = {
  item: "handbuchderrmis06wissgoog",
  url: "https://archive.org/details/handbuchderrmis06wissgoog",
} as const;

export const WORK_SLUGS = [
  "staatsrecht-vorwort",
  "staatsrecht-amt",
  "staatsrecht-magistratus",
  "staatsrecht-gewalt",
  "staatsrecht-collegialitaet",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** SHA-256 of data/wiktionary.jsonl (updated after `bun corpora/altertum/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "c0da50831afe2427b2347e182001310342c0df2d55b0228ebc94100564c033f4";
