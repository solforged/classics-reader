// Repairs UDPipe 2 (french-gsd-ud-2.17-251125) lemma and morphology slips on 19th-century literary French and maps
// 1864 spellings to modern Wiktionary headwords without altering Fustel de Coulanges's displayed text.
import type { Token } from "../../../scripts/core/conllu";
import type { Repaired } from "../../../scripts/core/udpipe-reader";

/** UDPipe French-GSD lemma → corrected French lemma. */
const LEMMA_REPAIRS: Readonly<Record<string, string>> = {
  poûvoir: "pouvoir",
  pusser: "pouvoir",
  dûevoir: "devoir",
  dvoir: "durer",
  êre: "être",
  uînt: "venir",
  mœur: "mœurs",
  mâne: "mânes",
  Lares: "Lare",
  pénate: "Pénates",
  prémice: "prémices",
  ossement: "ossements",
  entraille: "entrailles",
  scipion: "Scipions",
  institute: "Institutes",
  sapindas: "sapinda",
  samanodacas: "samanodaca",
  gentile: "gentiles",
  consorte: "consortes",
  libripen: "libripens",
  leg: "legs",
  disposion: "disposition",
  "petits-fil": "petit-fils",
  "toute-puissant": "tout-puissant",
  épar: "épars",
  sacr: "sacra",
  prononçer: "prononcer",
  plaçer: "placer",
  traçer: "tracer",
  exerçer: "exercer",
  commençer: "commencer",
  avançer: "avancer",
  essaier: "essayer",
  répondître: "répondre",
  accroisser: "accroître",
  mangr: "manger",
  disparer: "disparaître",
  resplendre: "resplendir",
  passâr: "passer",
  participâer: "participer",
  prescrivre: "prescrire",
  désaisir: "dessaisir",
  restâtir: "rester",
  mourer: "mourir",
  meurer: "mourir",
  revêtre: "revêtir",
  vêtre: "vêtir",
  éteigner: "éteindre",
  éteignîre: "éteindre",
  feigner: "feindre",
  cruer: "croire",
  croyer: "croire",
  imprévoir: "imprévu",
  contraigner: "contraindre",
  délèéuer: "déléguer",
  imbuer: "imbu",
  préférâr: "préférer",
  transmetter: "transmettre",
  interdiser: "interdire",
  conservir: "conserver",
  régisser: "régir",
  permîre: "permettre",
  commandâr: "commander",
  suffir: "suffire",
  sacrifer: "sacrifier",
  vir: "vivre",
  arrivâer: "arriver",
  règler: "régler",
  véner: "vénérer",
  "aurions-noure": "avoir",
  payâer: "payer",
  enjoigner: "enjoindre",
  naisser: "naître",
  osât: "oser",
  "donne-nous": "donner",
  "pardonne-nous": "pardonner",
  "rends-nous": "rendre",
  "dieux-là": "dieu",
  "temps-là": "temps",
  "très-bonne": "bon",
  "non-seulement": "non seulement",
};

/** 1864 spelling → modern Wiktionary headword (folded keys). */
const MODERN_SPELLINGS: Readonly<Record<string, string>> = {
  complétement: "complètement",
  privilége: "privilège",
  cortége: "cortège",
  sacrilége: "sacrilège",
  emblême: "emblème",
  poëte: "poète",
  o: "ô",
};

/** Embedded Latin words in Fustel's prose that UDPipe French-GSD misclassifies as French words. */
const LATIN_TOKENS = new Set([
  "manesque", "dii", "quisque", "gignere", "genitor", "genus", "prœnomen",
]);

/** Unambiguous 3rd-person imperfect subjunctive forms that UD_French-GSD (trained on journalism) mislabels. */
const IMPERFECT_SUBJ_3SG = new Set([
  "fût", "eût", "pût", "dût", "bût", "vînt", "reçût", "répondît", "éteignît", "permît",
  "mangeât", "passât", "participât", "restât", "trouvât", "touchât", "séparât", "laissât",
  "préférât", "existât", "conférât", "commandât", "osât", "arrivât", "portât", "payât",
]);
const IMPERFECT_SUBJ_3PL = new Set([
  "fussent", "fusent", "eussent", "pussent", "rencontrassent", "adressassent", "offrissent",
]);

/** Section-marker Roman numerals tagged NUM by UDPipe (kept readable without requiring a dictionary entry). */
const ROMAN_SECTION_NUMS = new Set(["I", "II", "III"]);

export function normalizeLemma(lemma: string, form: string): string {
  const lower = form.toLowerCase();
  // 1864 Durand edition prints "fusent comptés" (I.2.3) and "les disposions" (II.7.11).
  if (lower === "fusent") return "être";
  if (lower === "bût") return "boire";
  if (lower === "impiété") return "impiété";
  if (lemma === "êtare") return "état";
  const mapped = LEMMA_REPAIRS[lemma];
  if (mapped) return mapped;
  // 19th-century French hyphenates très- before adjectives and adverbs (très-antique, très-clairement).
  if (lemma.startsWith("très-")) return lemma.slice(5);
  return lemma;
}

export function repairWord(word: Token): Repaired {
  const lower = word.form.toLowerCase();
  const lemma = normalizeLemma(word.lemma, word.form);
  if (lower === "impiété") return { lemma, morph: "NOUN Gender=Fem|Number=Sing" };
  if (word.lemma === "êtare") return { lemma: "état", morph: "NOUN Gender=Masc|Number=Sing" };
  if (LATIN_TOKENS.has(lower)) return { lemma: word.form, morph: "X Foreign=Yes" };
  if (word.upos === "NUM" && ROMAN_SECTION_NUMS.has(word.form)) return { lemma: word.form, morph: "NUM NumForm=Roman|NumType=Ord" };
  if (IMPERFECT_SUBJ_3SG.has(lower)) {
    return { lemma, morph: `${word.upos === "AUX" ? "AUX" : "VERB"} Mood=Sub|Number=Sing|Person=3|Tense=Imp|VerbForm=Fin` };
  }
  if (IMPERFECT_SUBJ_3PL.has(lower)) {
    return { lemma, morph: `${word.upos === "AUX" ? "AUX" : "VERB"} Mood=Sub|Number=Plur|Person=3|Tense=Imp|VerbForm=Fin` };
  }
  return { lemma, morph: word.morph };
}

/** Modern French Wiktionary key for an 1864 spelling, when it differs from the author's spelling. */
export function modernKey(folded: string): string | undefined {
  return MODERN_SPELLINGS[folded];
}
