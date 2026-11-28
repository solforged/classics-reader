// Pinned sources for the Edda Reader. Each file is checked against its SHA-256 after download (or with --check).
//
// Poetic Edda (Old Norse): Eddukvæði electronic edition (EAE, 2024), CC BY-SA 4.0, plus Sophus Bugge's 1867
// transcriptions (etext.old.no) for poems outside Codex Regius.
// Poetic Edda (English): Henry Adams Bellows 1923 (Project Gutenberg #73533, public domain).
// Prose Edda: Icelandic Wikisource (Guðni Jónsson text) and Arthur Gilchrist Brodeur 1916 (English Wikisource).
// Dictionaries: Zoëga's Concise Dictionary of Old Icelandic and Cleasby–Vigfusson (public domain, stscoundrel JSON
// exports), and Wiktionary's Old Norse entries via kaikki.org (CC BY-SA 4.0). Live exports and rolling dumps are
// pinned to the snapshot this build was verified against.

const wsRender = (host: string, title: string) =>
  `https://${host}/w/index.php?title=${encodeURIComponent(title)}&action=render`;
const wsRaw = (host: string, title: string) =>
  `https://${host}/w/index.php?title=${encodeURIComponent(title)}&action=raw`;

const BRODEUR = "The Prose Edda (1916 translation by Arthur Gilchrist Brodeur)";

/** Cache path under .cache/sources/ → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [url: string, sha256: string]>> = {
  // Poetic Edda, Old Norse: Eddukvæði electronic edition (EAE, 2024), CC BY-SA 4.0
  "eae/codex-regius.xml": [
    "https://menotag.ku.dk/q?o=menotageditionxmldownload&id=7&type=orig",
    "17d14773e6cc51573bf8918540e68bac16fb23ccbd77dab23d7caa494890f318",
  ],
  "eae/menota-entities.txt": [
    "https://www.menota.org/menota-entities.txt",
    "88187801d3fb7591401872f777f56ea9822abe847d268b8c9a921d022514f263",
  ],
  // Poetic Edda, Old Norse, poems outside Codex Regius: Sophus Bugge 1867 (transcription by Tor Gjerde)
  "bugge/vegtams.html": [
    "https://etext.old.no/Bugge/vegtams.html",
    "824b3d8d374fa61ebad7a3f95f63a16888fb35e5df7883259d9f8dfc3b22d360",
  ],
  "bugge/rigstula.html": [
    "https://etext.old.no/Bugge/rigstula.html",
    "758fd09a44d6188970f45dfc7ffb178f929ab36eebbb7706cece63d29bf89b10",
  ],
  "bugge/hyndlu.html": [
    "https://etext.old.no/Bugge/hyndlu.html",
    "ad3125956938774850f5f0534cd2b68d6f7148a5a3a9b0a6827419c482af3c89",
  ],
  "bugge/svipdag1.html": [
    "https://etext.old.no/Bugge/svipdag/svipdag1.html",
    "77a80c06eca4406504aa9d6aea68aec6f2f81d2b7df75135752e8a6d1216a5f9",
  ],
  "bugge/svipdag2.html": [
    "https://etext.old.no/Bugge/svipdag/svipdag2.html",
    "82cebda416b221c5a9122536d30beda0476d1654a9d545c1735269d950f5e8bf",
  ],
  "bugge/grotta.html": [
    "https://etext.old.no/Bugge/grotta.html",
    "e33a9be0c7ade01f286ad3e003830aa512af2d9a24e96f56f531c2b18982be1e",
  ],
  "bugge/sigrdrif.html": [
    "https://etext.old.no/Bugge/sigrdrif.html",
    "7bab8698037db488c886eec8055cc40b6504911842b270f265e8710b3539afa8",
  ],
  // Poetic Edda, English: Henry Adams Bellows 1923 (Project Gutenberg #73533)
  "bellows/bellows.html": [
    "https://www.gutenberg.org/files/73533/73533-h/73533-h.htm",
    "942078b203759b45288479fa48942b243cf9e827d8e9831f800ee2d4cb5406cc",
  ],
  // Prose Edda, Old Norse: Icelandic Wikisource (Guðni Jónsson text via Heimskringla.no)
  "snorra/prologus.wiki": [
    wsRaw("is.wikisource.org", "Snorra Edda/Prologus"),
    "ea9688a1c26bd517a5249a7c3f3d48eb1ac32209f5a9fae8b86fb2446562c808",
  ],
  "snorra/gylfaginning.wiki": [
    wsRaw("is.wikisource.org", "Snorra Edda/Gylfaginning"),
    "d100e8ebfa8f135b4237e20d5e60cda4d9590755460fffb365be0436488b1cf1",
  ],
  "snorra/skaldskaparmal.wiki": [
    wsRaw("is.wikisource.org", "Snorra Edda/Skáldskaparmál"),
    "cfe15e5b6371455504ee897fc510060ed64679472c8ebc1bdc3b6ddbf6497945",
  ],
  "snorra/hattatal.wiki": [
    wsRaw("is.wikisource.org", "Snorra Edda/Háttatal"),
    "fd78cab831533beb68238a2652f5a13321b5b1a0fe9da031de6eb8483c9bc5cb",
  ],
  // Prose Edda, English: Arthur Gilchrist Brodeur 1916 (English Wikisource)
  "brodeur/prologue.html": [
    wsRender("en.wikisource.org", `${BRODEUR}/Prologue`),
    "13faecdb9cccc24d5349f32dc05132850f2bdb85cf302a5c7de47b31659dc66a",
  ],
  "brodeur/gylfaginning.html": [
    wsRender("en.wikisource.org", `${BRODEUR}/Gylfaginning`),
    "308ecb35fa27dcae5b114c9aff5a986e9d5c536feecfb3a2c88e286b07ec8fd4",
  ],
  "brodeur/skaldskaparmal.html": [
    wsRender("en.wikisource.org", `${BRODEUR}/Skáldskaparmál`),
    "4be218470738a04e8fa96b260604360edee3992402665f5554df42e15318b8e7",
  ],
  // Dictionaries
  "lex/zoega.json": [
    "https://raw.githubusercontent.com/stscoundrel/old-icelandic-zoega/master/json/zoega.json",
    "286cfcec43b8124d65b1c8992a6f1f92ebeb8b1d1a863d85816c00615aba60b3",
  ],
  "lex/cleasby-vigfusson.json": [
    "https://raw.githubusercontent.com/stscoundrel/cleasby-vigfusson-dictionary/master/json/cleasby-vigfusson-no-markup.json",
    "d0225cd6c11dd0ce559e90771c4cc49eddb44359e61eb251638a07f6e4788bd8",
  ],
  "lex/wiktionary-non.jsonl": [
    "https://kaikki.org/dictionary/Old%20Norse/kaikki.org-dictionary-OldNorse.jsonl",
    "3d661ea0667ef3954a2df3d0726196f41b9f9d1458b9d3fe4dbaafb29bb3246b",
  ],
};
