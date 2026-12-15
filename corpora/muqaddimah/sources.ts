// Pinned sources of the Arabic shelf (reader `muqaddimah`): each text an OpenITI file, with its own data under
// data/<text>/, and the dictionaries they share. Downloads are checked against their SHA-256; fetch.ts keeps what the
// build reads under .cache/sources/muqaddimah. The morphology is not downloaded: the CoNLL-U is checked into
// data/<text>/conllu (the tagger is a model, and a build must not depend on it).
//
// Arabic: the Muqaddimah (Ibn Khaldūn, al-Muqaddima: the author's preface, the Introduction, the Book One preface and
// the six prefatory discussions, lines 39–3204 of the OpenITI file) is Khalīl Shaḥāda's edition (revised by Suhayl
// Zakkār, Dār al-Fikr, Beirut 1988), typed for al-Maktaba al-Shāmila #12320 and carried into OpenITI (release 2025.1.9,
// Zenodo 10.5281/zenodo.17767721) as mARkdown, CC BY-NC-SA 4.0. The file has no vowel marks. lib/texts.ts names the
// parser that derives a text's rows from its download (lib/openiti.ts for the Muqaddimah: page, folio and footnote
// markers stripped, verse and headings kept as rows); the CoNLL-U # text lines, joined by a space within a row, must be
// those rows, so these pins are the whole chain from the download to the page.
//
// Morphology: CAMeL Tools 1.6.0, the BERT-unfactored MSA disambiguator over the calima-msa-r13 analyser database (the
// database is GPL-2: lemma, root, part of speech and features are kept, CAMeL's English glosses are not). The CoNLL-U
// in data/<text>/conllu is that output, converted to Universal Dependencies by tools/annotate.py (clitic clusters as
// multiword tokens, a patch table for the words CAMeL cannot analyse) and then, REVIEW_STATUS says, checked by hand.
// CONLLU_SHA are the hashes of those files; the build throws if a file does not match, so a reviewed replacement is a
// copy into data/<text>/conllu and a run of tools/pins.ts, which rewrites the pin block below.
//
// English: a new translation made from the Arabic, the Muqaddimah's and the Ifāda's also checked against a French one
// (the Futūḥ has none to check against). data/<text>/en/<unit>.tsv (one line per Arabic row) and data/<text>/notes.tsv
// are vendored, not downloaded; they are not hashed, and the build checks them row by row against the text's units.json.
//
// Dictionaries: Lane's Arabic–English Lexicon in the Perseus TEI as amended by laneslexicon (free distribution with the
// credit "Text provided by Perseus Digital Library, with funding from The U.S. Department of Education and The Max
// Planck Society" and the availability statement intact), and the Wiktionary Arabic entries (CC BY-SA 4.0 and GFDL) of
// kaikki.org's extract. kaikki.org has deprecated its Arabic file, so the build reads data/wiktionary.json, the entries
// of the shelf's lemmas and what they redirect to, pinned by WIKTIONARY_SHA. tools/extract.ts re-derives that file from
// the pinned dump (KAIKKI) and the lemmas in every data/<text>/conllu, byte for byte, and `bun
// corpora/muqaddimah/fetch.ts --kaikki` checks the result against the pin whenever the dump can still be had.

/** The texts of the shelf, in the site's order: each one's OpenITI file and its name in the cache. */
export const TEXTS = {
  muqaddimah: {
    url: "https://raw.githubusercontent.com/OpenITI/0825AH/bae1fba53712c020fe43e3e60b37dfe61f2b64a8/data/0808IbnKhaldun/0808IbnKhaldun.Tarikh/0808IbnKhaldun.Tarikh.Shamela0012320-ara1.mARkdown",
    sha256: "581ef74982d8b208361f286a5a446dcf7be7df9008aed529cc952e12bd9729a5",
    bytes: 14_129_313,
    file: "openiti.mARkdown",
  },
  ifada: {
    url: "https://raw.githubusercontent.com/OpenITI/0650AH/15542bc9cc4373c7d7132735050ca1335060fd26/data/0629CabdLatifBaghdadi/0629CabdLatifBaghdadi.IfadaWaIctibar/0629CabdLatifBaghdadi.IfadaWaIctibar.LAL2021040601-ara2",
    sha256: "868567ee3f6b6409de57541458db743b971b3b222cadeab29480530c9a79bd87",
    bytes: 201_872,
    file: "ifada.mARkdown",
  },
  futuh: {
    url: "https://raw.githubusercontent.com/OpenITI/0275AH/44e1c36738a2bf5c14dafa232a6ae1891e6171cd/data/0257IbnCabdHakam/0257IbnCabdHakam.FutuhMisr/0257IbnCabdHakam.FutuhMisr.Shamela0011404-ara1.completed",
    sha256: "dddd24486e40b85ff8d60e3c1ec23a65399e1578ab3aba386de7ffec24d3ee8b",
    bytes: 880_369,
    file: "futuh.mARkdown",
  },
} as const;
export type TextId = keyof typeof TEXTS;
export const TEXT_IDS = Object.keys(TEXTS) as TextId[];

/** Lane's Lexicon, laneslexicon/lexicon_xml at f3c19fb. The tarball's one top directory is dropped when it is unpacked. */
export const LANE = {
  url: "https://github.com/laneslexicon/lexicon_xml/archive/f3c19fb29f2cf2e12de3f97b7ce2b7a0d6682ea6.tar.gz",
  sha256: "630d8bcdddf59bec019516631cb1290d26d016abdb378f3611df7b99cf190177",
  credit: "Text provided by Perseus Digital Library, with funding from The U.S. Department of Education and The Max Planck Society",
} as const;

/** kaikki.org's Arabic Wiktionary dump (868 MB), the source of data/wiktionary.json. Only fetched on request. */
export const KAIKKI = {
  url: "https://kaikki.org/dictionary/Arabic/kaikki.org-dictionary-Arabic.jsonl",
  sha256: "19eee17681c23b3da039878ee7c970d93b75a339989a17a842f14aa7f44ea236",
} as const;

/** What fetch.ts derives besides the texts (TEXTS[…].file), under .cache/sources/muqaddimah. */
export const DERIVED = {
  /** Lane's XML, one file per letter, unpacked. */
  lane: "lane",
  /** The full kaikki.org dump; present only after `fetch.ts --kaikki`. */
  kaikki: "kaikki-Arabic.jsonl",
} as const;

/** The tagger, for the credits. */
export const ANNOTATOR = { tool: "CAMeL Tools 1.6.0", model: "BERT-unfactored MSA", db: "calima-msa-r13" } as const;

/**
 * Where the review of data/<text>/conllu stands, for every text of the shelf: "machine-tagged" (CAMeL's output after
 * tools/annotate.py and its patch table, not yet read by a person) or "reviewed" (every word read and corrected, one
 * reviewer per unit, then a consistency pass across units).
 */
export const REVIEW_STATUS: "machine-tagged" | "reviewed" = "reviewed";

// The pin block below is rewritten by `bun corpora/muqaddimah/tools/pins.ts`: each text's review units in reading order
// and the SHA-256 of every vendored file. Do not edit it by hand.
// <pins:begin>
/** Each text's review units, in reading order (data/<text>/units.json). */
export const UNITS: Readonly<Record<TextId, readonly string[]>> = {
  "muqaddimah": ["preface", "introduction-1", "introduction-2", "book-one", "discussion-1", "discussion-2-1", "discussion-2-2", "discussion-2-3", "discussion-3", "discussion-4", "discussion-5", "discussion-6-1", "discussion-6-2", "discussion-6-3"],
  "ifada": ["ifada-preface", "ifada-1-1", "ifada-1-2", "ifada-1-3", "ifada-1-4-1", "ifada-1-4-2", "ifada-1-5", "ifada-1-6", "ifada-2-1", "ifada-2-2", "ifada-2-3"],
  "futuh": ["futuh-1", "futuh-2", "futuh-3", "futuh-4", "futuh-5", "futuh-6", "futuh-7", "futuh-8", "futuh-9", "futuh-10", "futuh-11", "futuh-12", "futuh-13", "futuh-14", "futuh-15", "futuh-16", "futuh-17", "futuh-18", "futuh-19", "futuh-20", "futuh-21", "futuh-22-1", "futuh-22-2", "futuh-23", "futuh-24", "futuh-31", "futuh-32", "futuh-33", "futuh-34", "futuh-35", "futuh-36", "futuh-37", "futuh-38", "futuh-39", "futuh-40"],
};

/** SHA-256 of data/<text>/conllu/<unit>.conllu, by "<text>/<unit>". */
export const CONLLU_SHA: Readonly<Record<string, string>> = {
  "muqaddimah/preface": "263ad96f364a3810786d22b817b37cb78954f5f6d79fb59e42b91b7795ad2d8d",
  "muqaddimah/introduction-1": "16d059b8cec8181833c42c6b9ba7c1de1552c83360cd741dd3e89b6afb110d46",
  "muqaddimah/introduction-2": "61ce91008dd20ddaac90115bb9932e18bf205ecef58f4fed57c442942495b5ff",
  "muqaddimah/book-one": "68d0e881262d77737f67dac15fd98c8721f9dc6362071a8e91f059b6a136a66c",
  "muqaddimah/discussion-1": "582d8f2f99bf374aa9935f406bf6e7c9c084f9dde6abedd63d3e860a1d150803",
  "muqaddimah/discussion-2-1": "fbcaefe3ff285d4a50ed9598b41e5c396b8ce4cda80366a7b18655b344376e78",
  "muqaddimah/discussion-2-2": "64fb274bc1813c04c2b9f7cf8d29eae01727e6dc0b775bd5a6ceea5155df8fd8",
  "muqaddimah/discussion-2-3": "d5bae953914f3ec2f8bec1616ca2baa70df2609d6550d48166fb26541fcbf3a1",
  "muqaddimah/discussion-3": "9c0d1aa2a4ea4efce5fb780208aba1c2460dd81c5c9481722327c4e84663e0ac",
  "muqaddimah/discussion-4": "90de00720ddbe60eb5a4c63bf36cd6e61b9dcdfdc5960371c1b0b724f968c92e",
  "muqaddimah/discussion-5": "dd1164f54973a417bcf0ca45ba485d81e69457a26ea4ffdc8e27b1b368f4eaa3",
  "muqaddimah/discussion-6-1": "08632fe5e131ff14dc3f0d1692aa359386daf8e8190a91df8f84ce38999dd219",
  "muqaddimah/discussion-6-2": "801840157205a6e9aec97a918346e59342d9c8a0e2fec3320af2b26e604dd747",
  "muqaddimah/discussion-6-3": "da71728b1f4b168494d9e059e3ce884ca7d1692eebbaff0715892b819379f439",
  "ifada/ifada-preface": "f074d32d6239730e0a4a6c1eba96f61bc5841b61920823c7a2742b5161f5cf6f",
  "ifada/ifada-1-1": "bef5521d013cab120b0302a6655c0a0427b77540c826cb420c7378f3fd14d750",
  "ifada/ifada-1-2": "694eec352b6c19826a9b7673d07e5e1ef693ecff249650bb3aa9c47fcd7dc60e",
  "ifada/ifada-1-3": "a83e8a0dddda1743b2ceca870f0c8046ba67b8bbed76ad57d1a04525480ce2f4",
  "ifada/ifada-1-4-1": "0489e372643e0141d5d0d3b1cd734b5ba85856342087e54c2a70e99ac77f1b81",
  "ifada/ifada-1-4-2": "789a39613d19c1fc0d7c56bd2430366a5e0655cfc4579d4188de3c614d7c10ca",
  "ifada/ifada-1-5": "7f08ec1ccf83d4ae31b2798446b0849264930af27fe09354fd23226b74ec61d0",
  "ifada/ifada-1-6": "4f9e56956d44f6c9648c6317786b52224bc2686a6badcc24e832ec2377f0dc20",
  "ifada/ifada-2-1": "5f493c6e27edc84b49f9d31e731c232e4ebb6411ef33ac39b1fdfa721dd3318f",
  "ifada/ifada-2-2": "5c774fdd558da188cb4cc9263acdae86ea5f3c406813a3185b3178b0d8bbe1c8",
  "ifada/ifada-2-3": "b4025b6928e5e45f89a667331b1d469bb3786b25b522b1d2c8d44d9419eec159",
  "futuh/futuh-1": "44262383f72b8366e25eaf876b28090b62291867047ffd1d8bc8153d5ac6bab1",
  "futuh/futuh-2": "3b6d88e356ff2529927a12615d8816797025d8e8acfbab32983ec0a144170a82",
  "futuh/futuh-3": "c92128ce9f895552d0730f4e296e79d522de80e2f8c247093ec888ef3ae13af0",
  "futuh/futuh-4": "fcd05b78527d8ecc6a604b79367d4dea44e3c6211687fd67a4eb34cd1fbbf476",
  "futuh/futuh-5": "e1f7ce8c5e37908d752a8daa3efe1853c15f18051b3914b49188359795c6edea",
  "futuh/futuh-6": "8c85015313f3a44ddd666a2bac7bbde4edf453f996a0f3f856f8538c53f8994e",
  "futuh/futuh-7": "8d0c0cf8cd846cb3b27fa0efcf40eea840956dbdc69083f3a3702c66e32bca29",
  "futuh/futuh-8": "7f7cf6bdb2885cb12efa97ed8edf3345740a3c969517028d1becb61325d42b0c",
  "futuh/futuh-9": "21fc64933d5a9e93b5ebbcd3a8b25403b09c501fd7e059d867b79ea7ff216755",
  "futuh/futuh-10": "a233167fb9ef7844bcaa89ba507bb27f59899b6099b4bddb733318561f82e1ad",
  "futuh/futuh-11": "c3f33df2803c199ee7998059a2ac172f382afee773d757de36721bed68a2efb7",
  "futuh/futuh-12": "6fd15799b7970bbc480feb3c4c0bc4c53a8ee639df21a44ad3a19af7bfc9e1bf",
  "futuh/futuh-13": "2891f5b7d685c0e79fdb7938b0dab68b50bf2884ac924024654d588780f39a39",
  "futuh/futuh-14": "7a93c84f63575aeb87c83f6e5c4a050f73abb752d2e1a2978e7d0bc1d94a268b",
  "futuh/futuh-15": "efd12540980a5b39f3178f61f1b668244b9531a0fefffbcc98565e235fc76bc5",
  "futuh/futuh-16": "24e731c4e9fa8d14ed9b397bb3ce4de9da67881fbcc4e6492da310db88d48390",
  "futuh/futuh-17": "f8abe2ab0d23288ac74b7281f331fbdee48f825812789db97df423c911158754",
  "futuh/futuh-18": "143969d3e0c1392b83b06470ed82493e0176776816388508c8c371da4226f293",
  "futuh/futuh-19": "e0ecc0d047cc288779b470b72c1b47e228821763d37001d43c03934efa339f3f",
  "futuh/futuh-20": "7b71ec382ff01ac8d4d843206b160ceacbfe4a35a52aea7332ed81306b3c5a86",
  "futuh/futuh-21": "e42cdc7f73375398da662f06fedbd401c88e75af28ef20cef9dd3dd9958e5b56",
  "futuh/futuh-22-1": "0d9d26eae1d470c140834441f54ab0edb6c63e58571d8584c80a5f83d2d22fbf",
  "futuh/futuh-22-2": "da5a9eda3c8ae6be1c3f8958d76beff5b0b666e16dea4192a7cc5bee72099118",
  "futuh/futuh-23": "5e8b4b2f770f2b65b38dd4a87fde825b099145337cfaf17a14ffc06625e82b84",
  "futuh/futuh-24": "bd429921c6db5e6012da0b4eb9f4d369ecc8839bc4fd74d7d23f6fe4a15fe444",
  "futuh/futuh-31": "f419696832029604527455c25b6e0654019aab6687e8c63c91069a9e2bc7537b",
  "futuh/futuh-32": "080c6cef6d4480e262e311caa16b252e179779f754951337394de0822ee13fc0",
  "futuh/futuh-33": "e2641eb9ba33e6840e56d8547063cc55c95f4443b8f8060b78c2a8474ac6101c",
  "futuh/futuh-34": "4a91c32e0406df41b8faf0a4441d2d5f392a50b3fecce07beb843abdf79bb12a",
  "futuh/futuh-35": "9429ed2f179200b00a749660fca6bca4c067f9f3b7e8ec106bff45343383ba7a",
  "futuh/futuh-36": "1b7ae995ea4887ab6d14cf1a996314528491363d23178e65d0a29da2b66358af",
  "futuh/futuh-37": "4fe56cec68d8a72cca1fac0a7408ed976a199820e8347c6f919057c96570a4ec",
  "futuh/futuh-38": "4bab3c589544af2b0d2fa2751463887ac9fc4b9a2137634135ce86299d909381",
  "futuh/futuh-39": "571c396c58fe11acae15d98077cab4da2805ad18fb0de89623666bdf0898d961",
  "futuh/futuh-40": "ae11f67664a010065516ce7cf88d6b807ae57806a963c79c5bd01992ce927782",
};

/** SHA-256 of data/<text>/units.json. */
export const UNITS_SHA: Readonly<Record<TextId, string>> = {
  "muqaddimah": "64d3a7c196812597463b5ae7d7513cacc66a6a2d0ae675cdd072e0e819f3e1b7",
  "ifada": "d1d50288fdf14eab8104463505eaaeb11a47cdb6fa49f9935ae82caeb7a3fe23",
  "futuh": "b79275f8980a7e26892cc3f8926eec5509b8d9913ee9d90943db14868bd7d769",
};

/** SHA-256 of data/wiktionary.json. */
export const WIKTIONARY_SHA = "fad862662500fb1ddd99b00cea30565c736caaeb2b16783bcb1d84fde20de7bc";
// <pins:end>
