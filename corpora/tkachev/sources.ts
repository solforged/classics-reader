// Pinned sources for the Tkachev reader. Each file is checked against its SHA-256 on fetch and build.
//
// Russian text: P. N. Tkachev's articles from the émigré journal Набат (Geneva, 1875–1876), pinned to Russian
// Wikisource revisions (public domain). Wikisource imported them from az.lib.ru, which transcribed Ткачев П. Н.,
// Избранное (Moscow: ROSSPEN, 2010), itself reprinting Сочинения в двух томах (Moscow, 1975–1976). The modern editors'
// commentary on the page is not used; transcription slips are corrected in corpus.ts (works[].fixes).
//
// Lemmas and morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per work under
// data/conllu/ and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's Russian entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/tkachev/fetch.ts --kaikki` regenerates the extract from the current dump).

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "nabat.wiki": [
    "https://ru.wikisource.org/w/index.php?title=%C2%AB%D0%9D%D0%B0%D0%B1%D0%B0%D1%82%C2%BB%20%28%D0%A2%D0%BA%D0%B0%D1%87%D0%B5%D0%B2%29&oldid=5327312&action=raw",
    "03742ace8c68a34c55e1183647bcc2a30abc6f221984fb66a3d72c2857a7d7ec",
  ],
};

/** Work slug → SHA-256 of data/conllu/<slug>.conllu. */
export const CONLLU_SHA: Readonly<Record<string, string>> = {
  "nabat-programme": "35786dbcf855a141d37eba5b5816ae4097a098754f6e16202626759a4d34490f",
};

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "690893fd280e74eb79b8ac920181d586b15645f48aa9484a7d1632abf170b2a6";
