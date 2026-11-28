// Pinned sources for the Bogdanov Reader. Each file is checked against its SHA-256 on fetch and build.
//
// Russian text: A. A. Bogdanov, Эмпириомонизм. Статьи по философии (Books I–III, 1904–1906), V. N. Sadovsky's
// Respublika edition (Moscow, 2003), distributed as structured FictionBook XML (FB2) by RoyalLib.
//
// Tektology: A. A. Bogdanov, Тектология. Всеобщая организационная наука, the third edition as reprinted in two books by
// Ekonomika (Moscow, 1989), one FB2 per book from RoyalLib.
//
// Lemmas and morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per section under
// data/conllu/ (Empiriomonism) and data/tektology/conllu/ (Tektology), pinned by SHA-256 below.
//
// Dictionary: Wiktionary's Russian entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/bogdanov/fetch.ts --kaikki` regenerates the extract from the current dump).

export const UDPIPE_MODEL = "russian-syntagrus-ud-2.17-251125";

export const KAIKKI_URL = "https://kaikki.org/dictionary/Russian/kaikki.org-dictionary-Russian.jsonl";

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "e3836e0a307ab9030c381eb028b34ea0630006683d099c77eb60c273b39c6c3a";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "empiriomonizm.fb2.zip": [
    "https://royallib.com/get/fb2/bogdanov_aleksandr/empiriomonizm.zip",
    "3f669a1774ccfa0c8949012754be103b103997572ad5a9e2464c66356d2e1962",
  ],
  "tektologiya-1.fb2.zip": [
    "https://royallib.com/get/fb2/bogdanov_aleksandr/tektologiya_vseobshchaya_organizatsionnaya_nauka.zip",
    "07054fdd60c3430501fdebc24928e4e7315e07b8481718201253f5408869aa01",
  ],
  "tektologiya-2.fb2.zip": [
    "https://royallib.com/get/fb2/bogdanov_aleksandr/tektologiya_vseobshchaya_organizatsionnaya_nauka_kniga_2.zip",
    "bd670fbb7bcbf8381439907c325381070e4032f3f878873737c0142c044e1b0f",
  ],
};

/**
 * Wayback Machine copies of the RoyalLib downloads, byte for byte the pinned files: RoyalLib answers scripted downloads
 * with a browser check page once a client has made a few requests. Book 2 of Tektology has no snapshot yet.
 */
export const MIRRORS: Readonly<Record<string, readonly string[]>> = {
  "empiriomonizm.fb2.zip": [
    "https://web.archive.org/web/20150604032608id_/http://royallib.com/get/fb2/bogdanov_aleksandr/empiriomonizm.zip",
  ],
  "tektologiya-1.fb2.zip": [
    "https://web.archive.org/web/20220401050751id_/https://royallib.com/get/fb2/bogdanov_aleksandr/tektologiya_vseobshchaya_organizatsionnaya_nauka.zip",
  ],
};

/** Vendored CoNLL-U section files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<string, string>> = {
  "1-1-intro": "50c237f956b54dbc35bfeca194d77e8b1a527bfcdc37a4beb23a7eea19a5d942",
  "1-1-s1": "84ad2bb89b2351577501be36f2599d2075081157b01dd1f0c54a50f9368b5160",
};

/** Vendored CoNLL-U of Tektology's chapter parts (data/tektology/conllu/, units "t<chapter>-<part>") → SHA-256. */
export const TEKTOLOGY_CONLLU_SHA: Readonly<Record<string, string>> = {
  "t1-1": "b090c010ff566098b8d3db12196db3afd6ed25978fbfa8e5ea3651b200e6d848",
  "t1-2": "6bf3c90eb3046c75c4adb4ec24cbd4fcfe704797576e2537fdb44dc1740df559",
  "t1-3": "dd0709a9d9bc674a7bcaaf418994ffce837cf257c4bd6cc10b31db4cfe0e15f6",
  "t1-4": "f833ffeb0c8d7aa6d2fe1310a65d57970b639692c9200092f0b22fbf7f52625a",
};
