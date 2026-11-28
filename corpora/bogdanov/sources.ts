// Pinned sources for the Bogdanov Reader. Each file is checked against its SHA-256 on fetch and build.
//
// Russian text: A. A. Bogdanov, Эмпириомонизм. Статьи по философии (Books I–III, 1904–1906), V. N. Sadovsky's
// Respublika edition (Moscow, 2003), distributed as structured FictionBook XML (FB2) by RoyalLib.
//
// Lemmas and morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per section under
// data/conllu/ and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's Russian entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/bogdanov/fetch.ts --kaikki` regenerates the extract from the current dump).

export const UDPIPE_MODEL = "russian-syntagrus-ud-2.17-251125";

export const KAIKKI_URL = "https://kaikki.org/dictionary/Russian/kaikki.org-dictionary-Russian.jsonl";

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "ad456ca806d0fc715dc87e450d3c49756f3ed04dd162b7a88b8891c6845bb6a4";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "empiriomonizm.fb2.zip": [
    "https://royallib.com/get/fb2/bogdanov_aleksandr/empiriomonizm.zip",
    "3f669a1774ccfa0c8949012754be103b103997572ad5a9e2464c66356d2e1962",
  ],
};

/**
 * Wayback Machine copies of the RoyalLib downloads, byte for byte the pinned files: RoyalLib answers scripted downloads
 * with a browser check page once a client has made a few requests.
 */
export const MIRRORS: Readonly<Record<string, readonly string[]>> = {
  "empiriomonizm.fb2.zip": [
    "https://web.archive.org/web/20150604032608id_/http://royallib.com/get/fb2/bogdanov_aleksandr/empiriomonizm.zip",
  ],
};

/** Vendored CoNLL-U section files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<string, string>> = {
  "1-1-intro": "50c237f956b54dbc35bfeca194d77e8b1a527bfcdc37a4beb23a7eea19a5d942",
  "1-1-s1": "84ad2bb89b2351577501be36f2599d2075081157b01dd1f0c54a50f9368b5160",
};
