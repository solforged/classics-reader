// Sources for the scholarship texts: Mommsen's Staatsrecht and Rohde's Der griechische Roman.
//
// German text: Theodor Mommsen, Römisches Staatsrecht, Bd. 1 (3rd ed., Leipzig: S. Hirzel, 1887), and Erwin Rohde,
// Der griechische Roman und seine Vorläufer (Leipzig: Breitkopf und Härtel, 1876), each transcribed from a Google scan
// on the Internet Archive (SCANS below) and checked against its page images (data/TEXT.md), vendored as page-cut
// paragraph TSVs under data/de/. The build checks each against the CoNLL-U that UDPipe 2 made of it (data/conllu/,
// `bun corpora/altertum/tools/tag.ts`) character for character.
//
// Dictionary: Wiktionary's German entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/altertum/fetch.ts --kaikki` regenerates the extract from the current dump), and the glossary of the
// texts' terms and names in lib/glossary.ts.

export { UDPIPE_MODEL } from "../gcr/sources";

export const KAIKKI_URL = "https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl";

/** The scans the German was transcribed from (Internet Archive items), by collection. */
export const SCANS = {
  mommsen: { item: "handbuchderrmis06wissgoog", url: "https://archive.org/details/handbuchderrmis06wissgoog" },
  rohde: { item: "bub_gb_Z8PDE6tgCX0C", url: "https://archive.org/details/bub_gb_Z8PDE6tgCX0C" },
} as const;

export const WORK_SLUGS = [
  "staatsrecht-vorwort",
  "staatsrecht-amt",
  "staatsrecht-magistratus",
  "staatsrecht-gewalt",
  "staatsrecht-collegialitaet",
  "staatsrecht-domi-militiae",
  "roman-vorrede",
  "roman-einleitung",
  "roman-mythos",
  "roman-individualismus",
  "roman-mythische-stoffe",
  "roman-legenden",
  "roman-tragiker",
  "roman-pantomimus",
  "roman-historiker",
  "roman-philosophen",
  "roman-frauen",
  "roman-erotiker",
  "roman-parthenius",
  "roman-vorlaeufer",
  "roman-reisefabel",
  "roman-reisemaerchen",
  "roman-utopien",
  "roman-antonius-diogenes",
  "roman-rhetorik",
  "roman-sophisten",
  "roman-sophistenlitteratur",
  "roman-schulthemen",
  "roman-jamblichus",
  "roman-xenophon",
  "roman-apollonius",
  "roman-heliodor",
  "roman-achilles-tatius",
  "roman-chariton",
  "roman-longus",
  "roman-byzantiner",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** SHA-256 of data/wiktionary.jsonl (updated after `bun corpora/altertum/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "5206c17c1b868ff2c176bf6cd080ac4c4d80e36a8ee94a1e662470d7125dda5e";
