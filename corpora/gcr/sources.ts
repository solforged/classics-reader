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
  "preussischer-stil-4",
  "preussischer-stil-5",
  "preussischer-stil-6",
  "drittes-reich-vorwort",
  "drittes-reich-1",
  "drittes-reich-2",
  "drittes-reich-3",
  "drittes-reich-4",
  "drittes-reich-5",
  "sizilischer-brief",
  "abenteuerliches-herz-1",
  "abenteuerliches-herz-2",
  "abenteuerliches-herz-3",
  "abenteuerliches-herz-4",
  "abenteuerliches-herz-5",
  "wirklichkeitswissenschaft-einl",
  "wirklichkeitswissenschaft-1",
  "wirklichkeitswissenschaft-1b",
  "wirklichkeitswissenschaft-1c",
  "wirklichkeitswissenschaft-1d",
  "wirklichkeitswissenschaft-2a",
  "urfragen-flamme",
  "urfragen-erwachen",
  "urfragen-wissen",
  "urfragen-bewegung",
  "urfragen-individuum",
] as const;

export type WorkSlug = (typeof WORK_SLUGS)[number];

/** SHA-256 of data/wiktionary.jsonl (updated after `bun corpora/gcr/fetch.ts --kaikki`). */
export const WIKTIONARY_SHA = "622e8bdae424beeb925a8b0c2ee592b39ea44dcbc31646f61ea5ff81148f661f";

/** Vendored German source TSVs → SHA-256. */
export const SOURCE_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "73bc56afe6a3c42b8c1826115bfbfbae493e43fe7d5a9363eb7daf2405778adc",
  "preussischer-stil-2": "ea23c5e499e8edeade8167315db8bae7a6f29574e9dcc68cc0f5297decb4a3b9",
  "preussischer-stil-3": "c8f044184657be68c2ea0d1bf71ea24c860f0a4947973b0ec8702081b1ef6e13",
  "preussischer-stil-4": "df6ad704ee6efae5c209a460418dff6ccd0a3e490e1414d2255b364e46506727",
  "preussischer-stil-5": "0bda72d50c89c37a70a6abf6975979f3a7009e0ec3805edb2a51391beba96b9b",
  "preussischer-stil-6": "f4492da23670abf5cb5c2fef5e96738ed4ef053a377aa67019546d99fd5d0663",
  "drittes-reich-vorwort": "d9ed829f0ebb4784f1af5cc6f0cc5baef92f0779188958c2b1d20fef0358ec5b",
  "drittes-reich-1": "8f7c4613cde042ac0dd9220ce2c260e1158ab6cff9bb1a6fc5c152babb09d42d",
  "drittes-reich-2": "e9204444cb4636b7877eec0cd3c09d83b830d7f99edd4cbb818b235a1d520847",
  "drittes-reich-3": "81f19ddda08d2b517f964903493bca2dd56512171b6e95d4f1747dc745de8195",
  "drittes-reich-4": "a6a8afc61f8609bb2a3ca3deec73f9c1dfe4ab91aaa19f473db79e126ea84fdf",
  "drittes-reich-5": "13496808f58949d667206d3569ed485fe7e15b42e52f4158431107986d34ab56",
  "sizilischer-brief": "f7707bb63342a5cd5b0de8c9615ec05fbddb07506b726f6999446f3705649124",
  "abenteuerliches-herz-1": "8da056806e2898bc57d00a77b5e939eba3194e8ebc97dc69742b34bf60cb1802",
  "abenteuerliches-herz-2": "b0f21e55276195655803a6dbe84519ed766f4a004624d4e83b45693009e7bd9c",
  "abenteuerliches-herz-3": "3bdc79257467044d925482b760680790eefb8c3d0dad324737eb0a74107dbd22",
  "abenteuerliches-herz-4": "641179a0f205ac1046e1392fe02101f7f2ba83469e50d104106356b7d9eccc26",
  "abenteuerliches-herz-5": "449544d248b27abc1fab5db65e38bc9e525eae8102e7f9862d631434e3da5986",
  "wirklichkeitswissenschaft-einl": "cd0ad5d13fc0ad707df7dde13a5e6687926f39274d6a0604d683086661943859",
  "wirklichkeitswissenschaft-1": "e7c6d150c2f32e9b990ac74671e31c414f6f403288f4cda8e4e602c08dd33725",
  "wirklichkeitswissenschaft-1b": "3e48121b58a86484eb6cd87bb4bf02a59b07d9aa02fc5c9d2d34e1d7926b149c",
  "wirklichkeitswissenschaft-1c": "dcaf1912d1dad4d88f1cccdde7fc7e5af6cbd2899ee39861fb902b435101fffc",
  "wirklichkeitswissenschaft-1d": "3ca53eebe6678af821795d26fa9059ff629dca399ec65197808a0379432956c0",
  "wirklichkeitswissenschaft-2a": "dd25d1d5e0af1d5011eb92ef8f50044568bbc5353194d53d03ed9f68b25e5cd2",
  "urfragen-flamme": "0a9c3b402ac5e5f191d6745dcdb25729fac9a0278589a139ef93d2fef3eb7991",
  "urfragen-erwachen": "44a63274d6dbc0380a23809bd0523b6be3bf7860e7add91ca2c91e643e0f35f9",
  "urfragen-wissen": "bf1efd9eda5091a9a79d9933ceb1ec5bb835a92523a53e8432b3f3cb0911e97f",
  "urfragen-bewegung": "9b9eda752b5713096a4a0a95af97f9bc2fdd9d1527a515aa6d842e772041a6c7",
  "urfragen-individuum": "4d4d7458ab162a816e5d1dc6831f408db47ca19c0a4eb5c1d41a843b084dc57c",
};

/** Vendored CoNLL-U files → SHA-256. */
export const CONLLU_SHA: Readonly<Record<WorkSlug, string>> = {
  "preussischer-stil-1": "6d2a7246cea133ee65bec11a2ab6d21ffe9dbba8b049f5979715892fd4ee0cad",
  "preussischer-stil-2": "9c0cfed805806113a3eec0dc7528b6e42e6c93ceb2feeab2f2d27ff5a277fd7d",
  "preussischer-stil-3": "82baa1f71040fec250f1afe10eb8b5fbb1d1f48785f1f61a9c33a6524f0782cc",
  "preussischer-stil-4": "c84286e43a76186adfefbe3e2cf46e407994df23cf077732cc0d299dfb7af733",
  "preussischer-stil-5": "97b7741710926847334e056b487682e69bf6dd52013125fcc36044b38946bb0f",
  "preussischer-stil-6": "30ec13ac5017d596ec92da3ed311d346d0098c7b279eadc13a5f7d1439d740b9",
  "drittes-reich-vorwort": "94b0de71c46b6f56aecddbc1e251041c2bd28411b6984be0c68b3ad1823f76e0",
  "drittes-reich-1": "01ff8b69a94409aa526c2cee11416a3109566036ba9d4394f3c3b516fd37a022",
  "drittes-reich-2": "157b08cd6284b6dacf2c751b7c3510c0d962ab2c4cccd3dd86db368184b8830c",
  "drittes-reich-3": "9aef2fe1b764a40a71930594c0a439afa728add7014622ff8b6a2d4b84b20710",
  "drittes-reich-4": "7c8bd2a3246cbbdcb04d404e303a0a6577a5ff9276746a2f920f98cc2c216012",
  "drittes-reich-5": "2841e61e41ac756251f3a08e14d7395c2886c16469b0b749488047fe51057dd1",
  "sizilischer-brief": "5c9ac8ab330f3d19a0fda5eb21fc5b9fe131008b7e32ef8247fc7b47bfb912ff",
  "abenteuerliches-herz-1": "93021ae5cee73486b1b148c27c46b1d0db99f6c5b61b8868b82fe9dc6d11f532",
  "abenteuerliches-herz-2": "5522f2d206cb2c6c24aa5e1b1b92cdbb6226d86c1787904be04d44c2afa19be7",
  "abenteuerliches-herz-3": "d101e1d7d022e8c7f45659829506043fac3575f035b48561427a2eaf31d55d8a",
  "abenteuerliches-herz-4": "a79ed14ae6e8929f0dd9ddd8f2200d2c74a87f1a94cdf82e8d8ceba67d30e214",
  "abenteuerliches-herz-5": "bb1a3decc3696e86e8607486d5693e622e4e3b4b3bbd5ec8f727a2b6f44d005e",
  "wirklichkeitswissenschaft-einl": "466c924a01bb2a4528cd492806c28e91b50aae25be208cb3f293fc1c6a7966dd",
  "wirklichkeitswissenschaft-1": "5874d943bf260c64cad7aef9edc61aa98ab87ab5b7538f20bee74b37e5588b52",
  "wirklichkeitswissenschaft-1b": "47669827e5765fbdc4112c8e7b8e2969735cbdc4eec419d96743096098828250",
  "wirklichkeitswissenschaft-1c": "b58e7e7578e5cc6c9d97ccdda2c2c7b7b2bca05a399468fa22dd0a00ecbfa253",
  "wirklichkeitswissenschaft-1d": "ce0b847e04f3fc95abb0de8b6e3ca2c286990fc456a5072c86153058a69c1fb6",
  "wirklichkeitswissenschaft-2a": "eef4ce1b711f9944accb9d56a3fce77fe6d5f3be565ded05b5fde0d0aa13618b",
  "urfragen-flamme": "e96316aef4015f126f508490218143a62eef43c7fb3346c6e10256cfe88108b2",
  "urfragen-erwachen": "1a57539773c295256c67977553a136b01ea6facbecda6cffca159796f795eac4",
  "urfragen-wissen": "03e98a7cbb82fd73cd8fdf339e85a0cdb5bff5fbd170fdf41933e10ef6fd77c7",
  "urfragen-bewegung": "877d0e87e1ccb8acbf6cc45cb1afbb00280c007d1b1d4233ab544b1e3e8db163",
  "urfragen-individuum": "2de2e7e2d44e8a2366a8fba842de2a78bd374bf12fd7b704ac213751f52b9ae8",
};
