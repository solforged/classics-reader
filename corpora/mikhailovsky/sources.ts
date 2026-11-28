// Pinned sources for the Mikhailovsky Reader. Each file is checked against its SHA-256 on fetch and build.
//
// Russian text: N. K. Mikhailovsky, «Герои и толпа» (1882, originally published in Отечественные записки, Nos. 1, 2, 5),
// pinned to Russian Wikisource revision 5769211 (derived from az.lib.ru, public domain).
//
// Lemmas and morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per section under
// data/conllu/ and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's Russian entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/mikhailovsky/fetch.ts --kaikki` regenerates the extract from the current dump).

export const UDPIPE_MODEL = "russian-syntagrus-ud-2.17-251125";

export const KAIKKI_URL = "https://kaikki.org/dictionary/Russian/kaikki.org-dictionary-Russian.jsonl";

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "f9d25581c06ef15528fe93b04c9a7284a67b57b082d8000725897bef70815cbf";

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "geroi-i-tolpa.wiki": [
    "https://ru.wikisource.org/w/index.php?title=%D0%93%D0%B5%D1%80%D0%BE%D0%B8%20%D0%B8%20%D1%82%D0%BE%D0%BB%D0%BF%D0%B0%20%28%D0%9C%D0%B8%D1%85%D0%B0%D0%B9%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%29&oldid=5769211&action=raw",
    "b1f647177f678ede15d369d4f136d1ba2cc74cd21719744da6933cf07084639e",
  ],
};

/** Vendored CoNLL-U section files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<string, string>> = {
  s1: "6635e7fa2ced70893b995a74310d0b0c37eede69db852f666100e32a9a5e4b93",
};
