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
  "preussischer-stil-3",
  "drittes-reich-vorwort",
  "drittes-reich-1",
  "drittes-reich-2",
  "sizilischer-brief",
  "abenteuerliches-herz-1",
  "abenteuerliches-herz-2",
  "wirklichkeitswissenschaft-einl",
  "wirklichkeitswissenschaft-1",
  "wirklichkeitswissenschaft-1b",
  "urfragen-flamme",
  "urfragen-erwachen",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** SHA-256 of data/wiktionary.jsonl (updated after `bun corpora/gcr/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "5fde67fcbd41917db000c1055923c64e93325e98e2bf8833b3eacebc0b1c2a0d";

/** Vendored German source TSVs → SHA-256. */
export const SOURCE_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "73bc56afe6a3c42b8c1826115bfbfbae493e43fe7d5a9363eb7daf2405778adc",
  "preussischer-stil-2": "ea23c5e499e8edeade8167315db8bae7a6f29574e9dcc68cc0f5297decb4a3b9",
  "preussischer-stil-3": "c8f044184657be68c2ea0d1bf71ea24c860f0a4947973b0ec8702081b1ef6e13",
  "drittes-reich-vorwort": "d9ed829f0ebb4784f1af5cc6f0cc5baef92f0779188958c2b1d20fef0358ec5b",
  "drittes-reich-1": "8f7c4613cde042ac0dd9220ce2c260e1158ab6cff9bb1a6fc5c152babb09d42d",
  "drittes-reich-2": "e9204444cb4636b7877eec0cd3c09d83b830d7f99edd4cbb818b235a1d520847",
  "sizilischer-brief": "f7707bb63342a5cd5b0de8c9615ec05fbddb07506b726f6999446f3705649124",
  "abenteuerliches-herz-1": "8da056806e2898bc57d00a77b5e939eba3194e8ebc97dc69742b34bf60cb1802",
  "abenteuerliches-herz-2": "b0f21e55276195655803a6dbe84519ed766f4a004624d4e83b45693009e7bd9c",
  "wirklichkeitswissenschaft-einl": "cd0ad5d13fc0ad707df7dde13a5e6687926f39274d6a0604d683086661943859",
  "wirklichkeitswissenschaft-1": "e7c6d150c2f32e9b990ac74671e31c414f6f403288f4cda8e4e602c08dd33725",
  "wirklichkeitswissenschaft-1b": "3e48121b58a86484eb6cd87bb4bf02a59b07d9aa02fc5c9d2d34e1d7926b149c",
  "urfragen-flamme": "0a9c3b402ac5e5f191d6745dcdb25729fac9a0278589a139ef93d2fef3eb7991",
  "urfragen-erwachen": "44a63274d6dbc0380a23809bd0523b6be3bf7860e7add91ca2c91e643e0f35f9",
};

/** Vendored CoNLL-U files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "6d2a7246cea133ee65bec11a2ab6d21ffe9dbba8b049f5979715892fd4ee0cad",
  "preussischer-stil-2": "9c0cfed805806113a3eec0dc7528b6e42e6c93ceb2feeab2f2d27ff5a277fd7d",
  "preussischer-stil-3": "82baa1f71040fec250f1afe10eb8b5fbb1d1f48785f1f61a9c33a6524f0782cc",
  "drittes-reich-vorwort": "94b0de71c46b6f56aecddbc1e251041c2bd28411b6984be0c68b3ad1823f76e0",
  "drittes-reich-1": "01ff8b69a94409aa526c2cee11416a3109566036ba9d4394f3c3b516fd37a022",
  "drittes-reich-2": "157b08cd6284b6dacf2c751b7c3510c0d962ab2c4cccd3dd86db368184b8830c",
  "sizilischer-brief": "5c9ac8ab330f3d19a0fda5eb21fc5b9fe131008b7e32ef8247fc7b47bfb912ff",
  "abenteuerliches-herz-1": "93021ae5cee73486b1b148c27c46b1d0db99f6c5b61b8868b82fe9dc6d11f532",
  "abenteuerliches-herz-2": "5522f2d206cb2c6c24aa5e1b1b92cdbb6226d86c1787904be04d44c2afa19be7",
  "wirklichkeitswissenschaft-einl": "466c924a01bb2a4528cd492806c28e91b50aae25be208cb3f293fc1c6a7966dd",
  "wirklichkeitswissenschaft-1": "5874d943bf260c64cad7aef9edc61aa98ab87ab5b7538f20bee74b37e5588b52",
  "wirklichkeitswissenschaft-1b": "47669827e5765fbdc4112c8e7b8e2969735cbdc4eec419d96743096098828250",
  "urfragen-flamme": "e96316aef4015f126f508490218143a62eef43c7fb3346c6e10256cfe88108b2",
  "urfragen-erwachen": "1a57539773c295256c67977553a136b01ea6facbecda6cffca159796f795eac4",
};
