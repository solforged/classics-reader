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
  sh1: "56f76a3b16623fed41d794def701f5f216735cd74453601efa19fc545461330e",
  sh2: "28857669d8e9a742f2ff3761fa07dc9d93d34da3053a4cde45f1d26e2d47e8d4",
  sh3: "facda4c22ac36ba644da4b4a4a24066a42b0310bc2c4c0ef8d552fdbdb5db217",
  sh4: "249ae002274e4e6cc69cb5bfe92828b680dba665cb982be1d0ebdbf73f345069",
  sh5: "c7dd00af939d665e1fc7437b0bed8067dc581cb84af8aa69ccc6618606e8e4e2",
  sh6: "90365b134e6e38f50899a5d238ef0f3e787108d8f6ce07e667459f0d4bf1fa60",
  sh7: "85d4ba8536d74823cdb7bf8848b1e2f624ea7521ceb30470b6efa83abd163cbc",
  sh8: "44b7c5365ea5cf66141401f3fe6fcfa8e766d1631f2081b51ba978c3e3970fdb",
  sh9: "a01233d3d936aa5a46827418201ce37ccc297921b8b6d803820b08930aea38db",
  sh10: "785e1cc1816e27375ed2302ba5aeb1b2b87dac63234b5bb505000d880412aa40",
  sh11: "efccbbe8daf288ec28d133efb82f0413364afcd0d86c56b73b08608c45304c8d",
  sh12: "86d16a599ed061c11e3514c17d5fa7e0bfcd99c245392cf0ccb6c4db36b0f6d2",
  sh13: "ff1765d638ccf6ec0af6e0a8ad2c535d656824e30d189ab13022e7615a7fca42",
  sh14: "e787a1c0cea45eaf78151732ceb3965ab8ff43593c43c5d1e6743e282c04f060",
  sh15: "f688aa35db6cde0374b420b10cd5ff9aff5f33fa25f0377cd92f45ab10498da6",
  sh16: "f4ae90f07d285b9f31ce73cf5c45a808a891a5abf38af5ffc2f254fe3c89216d",
  sh17: "3c4319711672e127287bf7dad59e464225c6321e0f66b11d10a67fe0131b3bae",
  sh18: "2eb44aebc2214359fa5220ce9611125dcd3137a14ccab5c08c3a3fa80139c83b",
  sh19: "b5b1ec5b259cd7867dc2abe4cce9d25a0c2ad8c1c23738fbc979ed115d6a8702",
  sh20: "0fc063dea23874e504f68fd6299fe0c831e246094c0e4c803fb7be25cac98e47",
  sh21: "144fbb0fe005d3910844aed437bc14ffe0bbb4b5e7c4bee02bc2e71d693797ff",
};

/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "f2d24bf6cdc11150284a389677e0dbacd7e82dbc2f58b76ac24eef79c95f226f";
// <pins:end>
