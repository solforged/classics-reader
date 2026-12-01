// Pinned sources for the Han Feizi edition. Every download is checked against its SHA-256; fetch.ts keeps the raw
// Wikisource chapter revisions and Unihan files in .cache/sources/hanfeizi, and verifies the vendored Wiktionary
// extract in data/wiktionary.jsonl (regenerated with --kaikki).
//
// Chinese text: Chinese Wikisource (zh.wikisource.org/wiki/韓非子), punctuated Traditional Chinese, CC BY-SA 4.0 / public
// domain ancient text, pinned by exact MediaWiki revision ID (oldid) and SHA-256.
//
// Lemmas, parts of speech and Kyoto semantic classes: Stanza 1.15.1 Classical Chinese (lzh, kyoto_nocharlm model,
// trained on UD_Classical_Chinese-Kyoto), run over each chapter's clauses without punctuation and vendored as CoNLL-U
// in data/conllu/.
//
// Unicode Unihan database 18.0.0 (kDefinition, kMandarin, kCantonese, kXHC1983, variant relations): Unicode Terms of Use.
//
// Wiktionary's Chinese entries (CC BY-SA 4.0 and GFDL) as extracted by Wiktextract and published by kaikki.org, reduced
// to the headwords and characters of this corpus in data/wiktionary.jsonl.
import { UNIHAN_FILES } from "../../packs/lzh/build/sources";

export interface ChapterSource {
  /** Traditional chapter number (1–55). */
  number: number;
  /** Traditional juan (fascicle) number (1–20). */
  juan: number;
  /** URL slug and filename stem. */
  slug: string;
  /** Traditional Chinese title as printed on Chinese Wikisource. */
  zh: string;
  /** Pinyin romanization of the title. */
  pinyin: string;
  /** English chapter title. */
  english: string;
  /** Thematic group in the reader catalog. */
  group: ChapterGroup;
  /** Short chapter summary shown in the catalog. */
  summary: string;
  /** Chinese Wikisource revision ID (oldid). */
  revid: number;
  /** SHA-256 of the raw wikitext returned by index.php?oldid=<revid>&action=raw. */
  sha: string;
}

export const GROUPS = [
  "The Art of Rulership",
  "Ministers, Persuasion & Ruin",
  "Polemics & Political Philosophy",
] as const;

export type ChapterGroup = (typeof GROUPS)[number];

/** Core twelve chapters in canonical order; structured so the remaining chapters can be appended directly. */
export const CHAPTERS: readonly ChapterSource[] = [
  {
    number: 5, juan: 1, slug: "zhudao", zh: "主道", pinyin: "Zhǔdào",
    english: "The Way of the Ruler",
    group: "The Art of Rulership",
    summary: "The ruler models himself on the Way—still, empty, and inscrutable—matching names to realities while ministers bear the burden of action.",
    revid: 2327639,
    sha: "c025127c8a5064304d9c47bc1235e8b715c7ad162c3c56603e6ef0ec26d974c8",
  },
  {
    number: 6, juan: 2, slug: "youdu", zh: "有度", pinyin: "Yǒudù",
    english: "Having Standards",
    group: "The Art of Rulership",
    summary: "No state is permanently strong or weak: those who uphold the law grow strong, and the law shows no favor to the noble.",
    revid: 2327676,
    sha: "fb7268a59bc4d5060b3ce210326d11f532f0c2de1367fac696db95274ee4ab74",
  },
  {
    number: 7, juan: 2, slug: "erbing", zh: "二柄", pinyin: "Èrbǐng",
    english: "The Two Handles",
    group: "The Art of Rulership",
    summary: "Punishment and reward are the two handles by which an enlightened ruler controls his ministers; to yield them is to surrender a tiger’s claws and fangs to a dog.",
    revid: 2327640,
    sha: "e3768985f0a5d322605e45e3a4b3587341d0a12978c255df7ffb30e79ad70ff9",
  },
  {
    number: 8, juan: 2, slug: "yangquan", zh: "揚權", pinyin: "Yángquán",
    english: "Wielding Power",
    group: "The Art of Rulership",
    summary: "Rhymed aphorisms on Daoist-Legalist statecraft: matching titles to duties, pruning overgrown ministerial branches, and guarding the sole pivot of authority.",
    revid: 2327675,
    sha: "51faa4891df784ba89b37c0d62d2524f4d25d629810a3cef0647d6b59280dbbe",
  },
  {
    number: 11, juan: 4, slug: "gufen", zh: "孤憤", pinyin: "Gūfèn",
    english: "Solitary Indignation",
    group: "Ministers, Persuasion & Ruin",
    summary: "Why men of law and statecraft are irreconcilably pitted against entrenched powerful ministers, and why loyal reformers so rarely survive.",
    revid: 2327667,
    sha: "726b8b4bc63d903784993df80e016cab6e55f2edf36f6a0ecb30d543f5de961e",
  },
  {
    number: 12, juan: 4, slug: "shuonan", zh: "說難", pinyin: "Shuōnán",
    english: "The Difficulties of Persuasion",
    group: "Ministers, Persuasion & Ruin",
    summary: "The perilous psychology of advising a ruler—reading his hidden vanity and fears without brushing the inverted scales beneath the dragon’s throat.",
    revid: 2327684,
    sha: "b62955ef14ac3bfd791883b0e00532708eb2219190b2375d018446a01e3a6d03",
  },
  {
    number: 13, juan: 4, slug: "heshi", zh: "和氏", pinyin: "Héshì",
    english: "Mr. He",
    group: "Ministers, Persuasion & Ruin",
    summary: "From Bian He’s uncut jade—twice rejected at the cost of his feet—to the tragic fates of Wu Qi and Lord Shang, whose reforms enriched their states yet cost them their lives.",
    revid: 2327657,
    sha: "a155d6807be78c7bed4f53837a43ceb4ac39f2b792dce6d0a694edcdbe74d66f",
  },
  {
    number: 14, juan: 4, slug: "jianjie-shichen", zh: "奸劫弑臣", pinyin: "Jiānjié shìchén",
    english: "Treacherous, Usurping, and Regicidal Ministers",
    group: "Ministers, Persuasion & Ruin",
    summary: "How cunning ministers blind rulers, usurp authority, and bring down dynasties, and why objective law rather than benevolence preserves the state.",
    revid: 2327665,
    sha: "91c9268ccbb993ed96a474d484121cd3778d60881b69de634c855725312bb0cb",
  },
  {
    number: 15, juan: 5, slug: "wangzheng", zh: "亡徵", pinyin: "Wángzhēng",
    english: "Portents of Ruin",
    group: "Ministers, Persuasion & Ruin",
    summary: "Forty-seven structural warning signs that render a state vulnerable to downfall, paired with a sober reminder that portents mark danger rather than inevitable doom.",
    revid: 2327641,
    sha: "44ee3f31cad2e5d62c05ade563f93e339f51d7b9c970bcf944cedc152654be62",
  },
  {
    number: 17, juan: 5, slug: "beinei", zh: "備內", pinyin: "Bèinèi",
    english: "Precautions Within",
    group: "Ministers, Persuasion & Ruin",
    summary: "Why a ruler must guard even against his consort and heir: human relations turn on interest, just as the carriage-maker hopes men grow rich and the coffin-maker hopes they die.",
    revid: 2327645,
    sha: "a3bc1bbb8869a08978c6d1117d665e3906677066cd394c70867488862ad4f6f5",
  },
  {
    number: 49, juan: 19, slug: "wudu", zh: "五蠹", pinyin: "Wǔdù",
    english: "The Five Vermin",
    group: "Polemics & Political Philosophy",
    summary: "History changes and institutions must change with it; Han Fei’s sharpest indictment of the five classes—scholars, rhetoricians, knights-errant, draft-evaders, and merchants—that gnaw away at the state.",
    revid: 2642850,
    sha: "c77e24d387740c1e591cc8f76d634f68b763826d39f0fe5603a8c8f8acf3df52",
  },
  {
    number: 50, juan: 19, slug: "xianxue", zh: "顯學", pinyin: "Xiǎnxué",
    english: "Eminent Schools",
    group: "Polemics & Political Philosophy",
    summary: "Confucians have split into eight factions and Mohists into three, all claiming antiquity without proof; an enlightened ruler tests men by offices and laws rather than reputation.",
    revid: 2327691,
    sha: "5020116039cbbf40e56afb7a43bd805df586650b816b4174059395fe6aa69850",
  },
];

export const wikisourceUrl = (revid: number): string =>
  `https://zh.wikisource.org/w/index.php?oldid=${revid}&action=raw`;

export const UNICODE_VERSION = "18.0.0";
export const UNIHAN: { url: string; sha: string; members: Readonly<Record<string, string>> } = {
  url: `https://www.unicode.org/Public/${UNICODE_VERSION}/ucd/Unihan.zip`,
  sha: "4c93ea9c1f636451729a840978f1667a53886af37ba854fdcce109721c63d43e",
  members: {
    "Unihan_Readings.txt": "9d39995b5de714e8ce93716ed5d15eaa0792d68e407cdf8a0add2893b8f4150b",
    "Unihan_Variants.txt": "4ccfd34b08ac7b9c14353f6668ba43e3796d85c4cdce7952b635be16015aafa2",
  },
};

export const KAIKKI_URL = "https://kaikki.org/dictionary/Chinese/kaikki.org-dictionary-Chinese.jsonl";

/** SHA-256 of corpora/hanfeizi/data/wiktionary.jsonl (updated when --kaikki rewrites the extract). */
export const WIKTIONARY_SHA = "681f3ed86ac01739bded3d12056b6f592453fb319dce3a7f452abf53487c13de";

/** What fetch.ts leaves under .cache/sources/hanfeizi. */
export const CACHE = {
  chapter: (slug: string) => `chapters/${slug}.txt`,
  readings: UNIHAN_FILES.readings,
  variants: UNIHAN_FILES.variants,
} as const;
