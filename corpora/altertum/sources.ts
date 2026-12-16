// Sources for the scholarship texts: Mommsen's Staatsrecht, Rohde's Der griechische Roman, Usener's Götternamen and
// Droysen's Geschichte des Hellenismus.
//
// German text: Theodor Mommsen, Römisches Staatsrecht, Bd. 1 (3rd ed., Leipzig: S. Hirzel, 1887), Erwin Rohde, Der
// griechische Roman und seine Vorläufer (Leipzig: Breitkopf und Härtel, 1876), Hermann Usener, Götternamen (Bonn:
// Friedrich Cohen, 1896), and Johann Gustav Droysen, Geschichte des Hellenismus, Theile 1–2 (2nd ed., Gotha: F. A.
// Perthes, 1877–1878), each transcribed from a Google scan on the Internet Archive (SCANS below) and checked against its
// page images (data/TEXT.md, data/TEXT-usener.md, data/TEXT-droysen.md), vendored as page-cut paragraph TSVs under
// data/de/. The build checks each against the CoNLL-U that UDPipe 2 made of it (data/conllu/,
// `bun corpora/altertum/tools/tag.ts`) character for character.
//
// Dictionary: Wiktionary's German entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into
// packs/deu/data/wiktionary.jsonl (`READER=<id> bun run fetch --kaikki` regenerates it from the current dump), and the
// glossary of the texts' terms and names in lib/glossary.ts.

/** The scans the German was transcribed from (Internet Archive items), by collection; Droysen's by volume. */
export const SCANS = {
  mommsen: { item: "handbuchderrmis06wissgoog", url: "https://archive.org/details/handbuchderrmis06wissgoog" },
  rohde: { item: "bub_gb_Z8PDE6tgCX0C", url: "https://archive.org/details/bub_gb_Z8PDE6tgCX0C" },
  usener: { item: "gtternamenversu01usengoog", url: "https://archive.org/details/gtternamenversu01usengoog" },
  droysen: { item: "bub_gb_o8I_AQAAIAAJ", url: "https://archive.org/details/bub_gb_o8I_AQAAIAAJ" },
  droysenII: { item: "bub_gb_McM_AQAAIAAJ", url: "https://archive.org/details/bub_gb_McM_AQAAIAAJ" },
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
  "goetternamen-vorwort",
  "goetternamen-wort-und-begriff",
  "goetternamen-formale-wucherung",
  "goetternamen-weibliche-goetternamen",
  "goetternamen-begriffliche-wucherung",
  "goetternamen-erneuerung",
  "goetternamen-durchsichtige-goetternamen",
  "goetternamen-litauische-goetter",
  "goetternamen-heilige",
  "goetternamen-attische-sondergoetter",
  "goetternamen-goettlicher-arzt",
  "goetternamen-stadterhaltende-goetter",
  "goetternamen-licht-des-himmels",
  "goetternamen-beinamen",
  "goetternamen-daemonen-und-heroen",
  "goetternamen-umblick",
  "goetternamen-augenblicksgoetter",
  "goetternamen-persoenliche-goetter",
  "goetternamen-sprachgeschichte",
  "goetternamen-folgerungen",
  "goetternamen-ausgestaltung",
  "goetternamen-eigennamen",
  "goetternamen-abstracte-begriffe",
  "hellenismus-vorwort",
  "hellenismus-aufgabe",
  "hellenismus-makedonien",
  "hellenismus-gefahren",
  "hellenismus-granikos",
  "hellenismus-issos",
  "hellenismus-gaugamela",
  "hellenismus-dareios",
  "hellenismus-bessos",
  "hellenismus-sogdiana",
  "hellenismus-hydaspes",
  "hellenismus-indus",
  "hellenismus-gedrosien",
  "hellenismus-opis",
  "hellenismus-tod",
  "hellenismus-chronologie",
  "hellenismus-materialien",
  "hellenismus-babylon",
  "hellenismus-lamia",
  "hellenismus-perdikkas",
  "hellenismus-triparadeisos",
  "hellenismus-polysperchon",
  "hellenismus-eumenes",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];
