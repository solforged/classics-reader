// Pinned sources for the Klyuchevsky reader. Each file is checked against its SHA-256 on fetch and build.
//
// Russian text: V. O. Klyuchevsky, «Курс русской истории» (lectures, Part I first published 1904), pinned to Russian
// Wikisource revisions of the lecture pages (public domain), which follow Сочинения в девяти томах, vols. 1–5, ed.
// V. L. Yanin (Moscow: Mysl, 1987–1990).
//
// Lemmas and morphology: UDPipe 2 (russian-syntagrus-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per lecture under
// data/conllu/ and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's Russian entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/klyuchevsky/fetch.ts --kaikki` regenerates the extract from the current dump).

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "lecture-1.wiki": [
    "https://ru.wikisource.org/w/index.php?title=%D0%9A%D1%83%D1%80%D1%81%20%D1%80%D1%83%D1%81%D1%81%D0%BA%D0%BE%D0%B9%20%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D0%B8%20%28%D0%9A%D0%BB%D1%8E%D1%87%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%29/%D0%9B%D0%B5%D0%BA%D1%86%D0%B8%D1%8F%20I&oldid=5636945&action=raw",
    "c5b9151d781a907cd5658c5a9d84afdf2db91e38fc7bc11751a5f4d5fe409dea",
  ],
};

/** Work slug → SHA-256 of data/conllu/<slug>.conllu. */
export const CONLLU_SHA: Readonly<Record<string, string>> = {
  "lecture-1": "e5784637e9442d4b190c87fdb56efddbdfc60777f5f349bf00751b8fc585d7a0",
};

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "b33dc2e5ca04c990dbb3cf830227f7a0d1b07bef69b62ee2bab6a3d56fd1f48a";
