// Repairs UDPipe 2 (french-gsd-ud-2.17-251125) lemma and morphology slips on 19th-century literary French and maps
// 1864 spellings to modern Wiktionary headwords without altering Fustel de Coulanges's displayed text.
import type { Token } from "../../../scripts/core/conllu";
import type { Repaired } from "../../../scripts/core/udpipe-reader";

/** UDPipe French-GSD lemma → corrected French lemma. */
const LEMMA_REPAIRS: Readonly<Record<string, string>> = {
  poûvoir: "pouvoir",
  pusser: "pouvoir",
  mœur: "mœurs",
  mâne: "mânes",
  Lares: "Lare",
  pénate: "Pénates",
  prémice: "prémices",
  ossement: "ossements",
  entraille: "entrailles",
  prononçer: "prononcer",
  plaçer: "placer",
  essaier: "essayer",
  répondître: "répondre",
  accroisser: "accroître",
  mangr: "manger",
  disparer: "disparaître",
  resplendre: "resplendir",
  passâr: "passer",
  participâer: "participer",
  "donne-nous": "donner",
  "pardonne-nous": "pardonner",
  "rends-nous": "rendre",
  "dieux-là": "dieu",
  "temps-là": "temps",
  "très-ancien": "ancien",
  "très-antique": "antique",
  "très-bonne": "bon",
  "très-grave": "grave",
  "très-éloigné": "éloigné",
  "très-étroit": "étroit",
  "non-seulement": "non seulement",
};

/** 1864 spelling → modern Wiktionary headword (folded keys). */
const MODERN_SPELLINGS: Readonly<Record<string, string>> = {
  complétement: "complètement",
  privilége: "privilège",
  poëte: "poète",
  o: "ô",
};

/** Embedded Latin words in Fustel's prose that UDPipe French-GSD misclassifies as French words. */
const LATIN_TOKENS = new Set(["manesque", "dii", "quisque"]);

/** Unambiguous 3rd-person imperfect subjunctive forms that UD_French-GSD (trained on journalism) mislabels. */
const IMPERFECT_SUBJ_3SG = new Set(["fût", "eût", "pût", "répondît", "mangeât", "passât", "participât"]);
const IMPERFECT_SUBJ_3PL = new Set(["fussent", "fusent", "eussent", "pussent"]);

export function normalizeLemma(lemma: string, form: string): string {
  const lower = form.toLowerCase();
  // 1864 Durand edition prints "fusent comptés" (typo for "fussent comptés") in I.2.3.
  if (lower === "fusent") return "être";
  if (lower === "impiété") return "impiété";
  return LEMMA_REPAIRS[lemma] ?? lemma;
}

export function repairWord(word: Token): Repaired {
  const lower = word.form.toLowerCase();
  const lemma = normalizeLemma(word.lemma, word.form);
  if (lower === "impiété") return { lemma, morph: "NOUN Gender=Fem|Number=Sing" };
  if (LATIN_TOKENS.has(lower)) return { lemma: word.form, morph: "X Foreign=Yes" };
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
