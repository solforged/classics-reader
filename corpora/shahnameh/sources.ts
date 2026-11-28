// Pinned sources for the Shahnameh Reader (Ferdowsi's Shāhnāma: the story of Rostam and Sohrab). Downloads are checked
// against their SHA-256; fetch.ts keeps what the build reads under .cache/sources/shahnameh. The morphology, the English
// and the alignment are not downloaded: they are checked into data/.
//
// Persian: Ganjoor's text (ganjoor.net, "ferdousi/shahname/sohrab", 21 sections, 1,057 couplets), from the JSON export
// of ganjoor/ganjoor-data at a fixed commit. Ganjoor names its source as the wiki "Wikidorj" and offers the Moscow
// edition (Bertels et al., 1960–71) beside it for comparison; it states no licence for the text, and says its texts
// are not necessarily free of copyright. lib/ganjoor.ts reads the couplets (two hemistichs each) from each section's
// `Verses`, and the CoNLL-U # text lines must be those couplets, so these pins cover the whole chain from the download
// to the page. The section files carry Ganjoor's AI summaries too; the reader does not use them.
//
// Morphology: data/conllu/<section>.conllu, Stanza's draft corrected couplet by couplet (data/ANNOTATION.md), pinned by
// CONLLU_SHA. A corrected file is a copy into data/conllu and a run of tools/pins.ts, which rewrites the pin block below.
//
// English: Arthur George and Edmond Warner, The Sháhnáma of Firdausí, vol. II (Kegan Paul, 1906), Part III, transcribed
// from the Internet Archive's scan (data/warner/FORMAT.md) and vendored, not downloaded; data/alignment.tsv pairs its
// paragraphs with the couplets. The build checks both against the Persian rather than by hash.
//
// Dictionaries: Francis Joseph Steingass, A Comprehensive Persian-English Dictionary (1892), as the University of
// Chicago's Digital Dictionaries of South Asia publish it, scraped into SQLite by Theodore S. Beers (steingass-scraper,
// MIT for the code), and the Wiktionary Persian entries (CC BY-SA 4.0 and GFDL) of kaikki.org's extract. The build reads
// data/wiktionary.jsonl, the entries of the corpus's lemmas, pinned by WIKTIONARY_SHA; `bun corpora/shahnameh/fetch.ts
// --kaikki` rewrites it from kaikki's current dump (KAIKKI_URL), and tools/pins.ts pins the result.

/** ganjoor/ganjoor-data at this commit: the story's category file and its 21 sections. */
export const GANJOOR = {
  commit: "7d7beabc1edfbddbd51835e979b309d653d25e39",
  path: "poets/ferdousi/shahname/sohrab",
  sha256: {
    "_cat": "19c495299a5aef7d456b4f019ca5820d0a330f5bc2f18ddd3d0af9a0c48611ca",
    "sh1": "4218d5b4964989570939225fc22ddaebed32ce8105a613e1bfdc00db917b9478",
    "sh2": "d22748c6259b8ba3ecd5e6bc5adb3a992a1f257350acc1616853a95aa02d1c60",
    "sh3": "b6cd393af4a9a4466134275820797389c2881064f58c6f72667d38a3c5bd4385",
    "sh4": "55049f5c7a4dbdaeea9f0d8be4ec6a08e0e5a04729cfd86efedb3c7bcaca1fc8",
    "sh5": "a77e51e0edb6612086377c0f44f2b4949d6094370fdec1c8fc159d8b9bd7222d",
    "sh6": "6baf214201da3b08a31091fda61b9c15335ec6f65631c3f31917123befe7adc9",
    "sh7": "5ab0f6088bfc68681dfe7cac11085326019cd2560e7f8367721f8dfdc0976cb6",
    "sh8": "acf1edc8bf3c2ee6ff59b734f33ab24f27abbb3f6bce6bdf7f26dcf6fba08ade",
    "sh9": "abf8acb45b130a5aaa4b292ecc27ec91bf0c01217161d6d391f656b7408cb85b",
    "sh10": "6f156db086fcb519daae824238a933a7536e932781044fe772414af8f77451b2",
    "sh11": "5561210ed3b390e04812a995460a434bdc68655a6f1009c05710d41164eb0ddf",
    "sh12": "52652f99bb282c04c7d9c527d2575a2db25f78eb462bf1b6a0bbabbe386eba68",
    "sh13": "31660bfb9c9465636a1fb2b41e4188f759c513063e96c5d9270cdd98d1b74057",
    "sh14": "8c620aa1c18e47465d247cbc992bfdf7d9845055a3b2c732e4f819d368595a08",
    "sh15": "21e60a22e0590fc57d23d367e85a2cea8ef076027460ed75457d3ac71d36bca3",
    "sh16": "89a561276b2e1115f3404513979a252e6231c41668f87fae5088b8f826f1b787",
    "sh17": "bde194fc0bd288afa74363583843059e872195779fc00cc191fb55cfe9b1024c",
    "sh18": "bdfdc3c061d4c50e7b607e0a66f3b484809adac4073cd2feb6a92a77bc612fe8",
    "sh19": "b6f07c3eb2ef7121f46a37eff543e0f39383b7c6fc5fe0491b093c3d228f84e7",
    "sh20": "92c5eff0a78c42ac40417564a287c69ce3b8188bcd7951dca3a1a00c39d34657",
    "sh21": "9cf70cb3886812a5e86f6ab42d28ed4436a166409fe959c9f7b17e53337063f0",
  },
} as const;

export type Section = Exclude<keyof typeof GANJOOR.sha256, "_cat">;
/** The story's sections in Ganjoor's order. */
export const SECTIONS = Object.keys(GANJOOR.sha256).filter((name): name is Section => name !== "_cat");

/** Steingass in SQLite (theodore-s-beers/steingass-scraper at this commit, entries.sqlite). */
export const STEINGASS = {
  url: "https://github.com/theodore-s-beers/steingass-scraper/raw/4f33acdaa65c0a076d4787450fbb65fce4f850ba/entries.sqlite",
  sha256: "5da34a130d11bc1aba18a71e56b578fb34cbc264395009d47044e7fdaf41055f",
} as const;

/** What fetch.ts derives, under .cache/sources/shahnameh (names relative to that directory). */
export const DERIVED = {
  /** Ganjoor's JSON files as downloaded: ganjoor/<name>.json. */
  ganjoor: "ganjoor",
  steingass: "steingass.sqlite",
} as const;

/** Warner's volume as scanned, for the credits. */
export const WARNER = {
  archive: "https://archive.org/details/FirdausiShahnamaTrWarnerVol2",
  pages: "118–187",
} as const;

/** kaikki.org's Persian Wiktionary dump (about 100 MB), the source of data/wiktionary.jsonl. Only fetched on request. */
export const KAIKKI_URL = "https://kaikki.org/dictionary/Persian/kaikki.org-dictionary-Persian.jsonl";

// The pin block below is rewritten by `bun corpora/shahnameh/tools/pins.ts`: the SHA-256 of every vendored CoNLL-U file
// and of the Wiktionary extract. Do not edit it by hand.
// <pins:begin>
/** SHA-256 of data/conllu/<section>.conllu. */
export const CONLLU_SHA: Readonly<Record<Section, string>> = {
  sh1: "cfd430643a007bbb4cc9f24e6c022c2496049b1ab7fdeb5147948f310ca76883",
  sh2: "11318d6f9bb5fb5e2faab1b522f3c4a0ce4f34daf58d1a1c63d7f005d06f1357",
  sh3: "b8aa2a5fbfbb3b4aa286ce7aafd5d4ed399af4e1a5477588d7312dd445415fdc",
  sh4: "8070d6ede35dd50c5719047f29a325efcdd9b652a8341b98e6a721bb8fbc4853",
  sh5: "1e86380112a7f61ad40328e784e35ef922c851bf9adccbff0c08b6e0f403af90",
  sh6: "f9f4dfec5bb947a011b4778166aa71f8342b1f9ca4dcdfdf8701ddf415bdcd9f",
  sh7: "3145e6c6d838d5e7b82ece3f22ad26f4941dd5d2bc7fb129d6ffed098bc4c3db",
  sh8: "df60e79c60eebaaabda4bbf1f25f7252a53d474016a36b05473c8f381507bde3",
  sh9: "156a94ed7cfcdcd7c8d435b6e5348ecc86974846fe204c2553427ea7be078773",
  sh10: "1c956b13c1a8411b84817bb34f7a254f47083b8bd909ce8a298e0721f5ce7f3e",
  sh11: "8c4af99e7641d759958e6c3016b26239ae42841c941c1455d614c6b7336a4a02",
  sh12: "40cf907dcf8d195959126c94bf794d2250cf41acc535b476520a065cfbd02380",
  sh13: "ec822a823a9199568794f11350af9f4ec7e8e2e83282e28129768b53d22fd0a0",
  sh14: "a3092f9fd30e45a555bc34c22edfc3e844fa7ef2eeb215e32805ff4fe5bb5e52",
  sh15: "ef7618ac0bdce2ffccbdad9a9baf6dab1144aac6384a9b56525aee2590b0a8e7",
  sh16: "79edd8caa3cbb457a1f29222b5c4b5ab1d2569516a0735eef21f01cbca1eb7a5",
  sh17: "c4a176f62a1557cbec62dbaa6a5d4a9e6ae9d269161341571714fc4fcd17469d",
  sh18: "4eb553a71b139bde2599812d165ddd3713a8af366f9b5e83b1dac305b1d7e940",
  sh19: "88f744626d39abbe58ab5281939b65d39b4bdfcb8df78e5bfe36136aeff1aa86",
  sh20: "b685496f283f1cb27e4ca42c35c73b37b26e8f36fe2a7ad4f59e404cd72645e8",
  sh21: "4b2cc2d58b43f706d01d07c4090959c578731ebc16f1f6831218548ffa53457a",
};

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "f2d24bf6cdc11150284a389677e0dbacd7e82dbc2f58b76ac24eef79c95f226f";
// <pins:end>
