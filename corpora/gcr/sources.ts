// Pinned sources for the Conservative Revolution Reader. Each file is checked against its SHA-256 on fetch and build.
//
// German texts: curated opening slices from OCR transcriptions verified against the original print editions
// (Moeller van den Bruck 1922/1931, Jünger 1961 [1930], Freyer 1930, Spengler 1965), vendored as paragraph TSVs under
// data/de/ and pinned by SHA-256 below.
//
// Lemmas and morphology: UDPipe 2 (german-gsd-ud-2.17-251125, CC BY-NC-SA 4.0), vendored per work under data/conllu/
// and pinned by SHA-256 below.
//
// Dictionary: Wiktionary's German entries (CC BY-SA 4.0 / GFDL) extracted from kaikki.org into data/wiktionary.jsonl
// (`bun corpora/gcr/fetch.ts --kaikki` regenerates the extract from the current dump).

export const UDPIPE_MODEL = "german-gsd-ud-2.17-251125";

export const KAIKKI_URL = "https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl";

export const WORK_SLUGS = [
  "preussischer-stil-1",
  "preussischer-stil-2",
  "drittes-reich-vorwort",
  "drittes-reich-1",
  "sizilischer-brief",
  "abenteuerliches-herz-1",
  "wirklichkeitswissenschaft-einl",
  "wirklichkeitswissenschaft-1",
  "urfragen-flamme",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** SHA-256 of data/wiktionary.jsonl (updated after `bun corpora/gcr/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "2355ddf4cf1faf94661e800043cf00eb66368bc761979f3a15a68819a627941f";

/** Vendored German source TSVs → SHA-256. */
export const SOURCE_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "73bc56afe6a3c42b8c1826115bfbfbae493e43fe7d5a9363eb7daf2405778adc",
  "preussischer-stil-2": "ea23c5e499e8edeade8167315db8bae7a6f29574e9dcc68cc0f5297decb4a3b9",
  "drittes-reich-vorwort": "d9ed829f0ebb4784f1af5cc6f0cc5baef92f0779188958c2b1d20fef0358ec5b",
  "drittes-reich-1": "8f7c4613cde042ac0dd9220ce2c260e1158ab6cff9bb1a6fc5c152babb09d42d",
  "sizilischer-brief": "f7707bb63342a5cd5b0de8c9615ec05fbddb07506b726f6999446f3705649124",
  "abenteuerliches-herz-1": "8da056806e2898bc57d00a77b5e939eba3194e8ebc97dc69742b34bf60cb1802",
  "wirklichkeitswissenschaft-einl": "cd0ad5d13fc0ad707df7dde13a5e6687926f39274d6a0604d683086661943859",
  "wirklichkeitswissenschaft-1": "e7c6d150c2f32e9b990ac74671e31c414f6f403288f4cda8e4e602c08dd33725",
  "urfragen-flamme": "0a9c3b402ac5e5f191d6745dcdb25729fac9a0278589a139ef93d2fef3eb7991",
};

/** Vendored CoNLL-U files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "6d2a7246cea133ee65bec11a2ab6d21ffe9dbba8b049f5979715892fd4ee0cad",
  "preussischer-stil-2": "9c0cfed805806113a3eec0dc7528b6e42e6c93ceb2feeab2f2d27ff5a277fd7d",
  "drittes-reich-vorwort": "94b0de71c46b6f56aecddbc1e251041c2bd28411b6984be0c68b3ad1823f76e0",
  "drittes-reich-1": "01ff8b69a94409aa526c2cee11416a3109566036ba9d4394f3c3b516fd37a022",
  "sizilischer-brief": "5c9ac8ab330f3d19a0fda5eb21fc5b9fe131008b7e32ef8247fc7b47bfb912ff",
  "abenteuerliches-herz-1": "93021ae5cee73486b1b148c27c46b1d0db99f6c5b61b8868b82fe9dc6d11f532",
  "wirklichkeitswissenschaft-einl": "466c924a01bb2a4528cd492806c28e91b50aae25be208cb3f293fc1c6a7966dd",
  "wirklichkeitswissenschaft-1": "5874d943bf260c64cad7aef9edc61aa98ab87ab5b7538f20bee74b37e5588b52",
  "urfragen-flamme": "e96316aef4015f126f508490218143a62eef43c7fb3346c6e10256cfe88108b2",
};
