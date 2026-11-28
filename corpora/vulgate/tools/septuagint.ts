// Aligns the Clementine Old Testament (data/clementine/) with the Septuagint word by word, for the word panel: the
// Greek word of the parallel verse that each Latin word stands for, with its gloss. Writes data/septuagint.json.gz,
// which sources.ts pins (SEPTUAGINT_SHA) and build.ts reads. Run `READER=septuagint bun run fetch` first: the Greek is
// lxx-morph's analysis of Rahlfs's Septuagint with the Septuagint Reader's corrections (corpora/septuagint/), and the
// glosses are the Septuagint Reader's, from the Middle Liddell and the LSJ.
// Usage: bun corpora/vulgate/tools/septuagint.ts
//
// Jerome translated most of the Old Testament from the Hebrew, so the Latin does not translate the Greek: the two
// translate one text (the Greek itself only in the Psalms, which Jerome revised from the Greek, and in the books the
// Vulgate keeps in the Old Latin). They number most verses alike, but the Greek orders, divides or numbers whole
// passages otherwise (Jeremiah, 3 Kingdoms, Sirach, the end of Exodus). So the verses are paired by their words: the
// first round pairs the verses of one number, and each later round learns from the pairs which Latin lemmas go with
// which Greek ones, then pairs each Latin verse with the Greek verse of its book that best shares its words,
// preferring the verse after the last one's (pairVerses). Then IBM Model 1 (Brown et al. 1993), trained both ways on
// the pairs, links a Latin word to the Greek word it makes likeliest, nearer the same place in the verse, when that
// Greek word's likeliest Latin word is it in turn (link); a word without such a Greek word has none. The Greek article,
// which the Latin lacks, takes no part, nor do the foreign words (the Hebrew letters of Psalm 118 and Lamentations).
import { join } from "node:path";
import { lookUpLemmas } from "../../../packs/grc/build/lookup";
import { lxxHeadwords } from "../../../packs/grc/build/lxxmorph";
import { LSJ_PARTS, lsjFile } from "../../greek/sources";
import { MOVES, UNPRINTED } from "../../septuagint/alignment";
import { fixWord } from "../../septuagint/annotation";
import { CACHE as LXX_CACHE, GREEK_CACHE } from "../../septuagint/fetch";
import { readLxxMorph } from "../../septuagint/lib/lxxmorph";
import { lxxMorphFile } from "../../septuagint/sources";
import { BOOKS, OLD_TESTAMENT } from "../books";
import { clementineVerses, SEPTUAGINT, type SeptuagintAlignment } from "../fetch";

/**
 * The Greek of each book of the Old Testament: lxx-morph's files (corpora/septuagint/books.ts), each with the Greek
 * chapters taken (all by default) and what to add to their numbers for the Latin's. Joshua and Judges are Codex
 * Vaticanus's text, as in the Septuagint Reader; Tobit the longer text of Codex Sinaiticus, nearer the Vulgate's;
 * Daniel, Susanna and Bel Theodotion's, which the Vulgate's additions translate. Esdras and Nehemias are 2 Esdras,
 * and Baruch 6 is the Letter of Jeremiah.
 */
const GREEK: Readonly<Record<string, readonly { file: string; chapters?: readonly [number, number]; offset?: number }[]>> = {
  GEN: [{ file: "genesis" }],
  EXO: [{ file: "exodus" }],
  LEV: [{ file: "leviticus" }],
  NUM: [{ file: "numbers" }],
  DEU: [{ file: "deuteronomy" }],
  JOS: [{ file: "joshua-vaticanus-b" }],
  JDG: [{ file: "judges-vaticanus-b" }],
  RUT: [{ file: "ruth" }],
  "1SA": [{ file: "1-samuel" }],
  "2SA": [{ file: "2-samuel" }],
  "1KI": [{ file: "1-kings" }],
  "2KI": [{ file: "2-kings" }],
  "1CH": [{ file: "1-chronicles" }],
  "2CH": [{ file: "2-chronicles" }],
  EZR: [{ file: "2-esdras", chapters: [1, 10] }],
  NEH: [{ file: "2-esdras", chapters: [11, 23], offset: -10 }],
  TOB: [{ file: "tobit-sinaiticus" }],
  JDT: [{ file: "judith" }],
  EST: [{ file: "esther-greek" }],
  JOB: [{ file: "job-lxx" }],
  PSA: [{ file: "psalms-lxx" }],
  PRO: [{ file: "proverbs" }],
  ECC: [{ file: "ecclesiastes" }],
  SOL: [{ file: "song-of-solomon" }],
  WIS: [{ file: "wisdom" }],
  SIR: [{ file: "sirach" }],
  ISA: [{ file: "isaiah" }],
  JER: [{ file: "jeremiah-lxx" }],
  LAM: [{ file: "lamentations" }],
  BAR: [{ file: "baruch" }, { file: "letter-of-jeremiah", offset: 5 }],
  EZE: [{ file: "ezekiel" }],
  DAN: [
    { file: "daniel-theodotion" }, { file: "susanna-theodotion", offset: 12 },
    { file: "bel-and-the-dragon-theodotion", offset: 13 },
  ],
  HOS: [{ file: "hosea" }],
  JOE: [{ file: "joel" }],
  AMO: [{ file: "amos" }],
  OBA: [{ file: "obadiah" }],
  JON: [{ file: "jonah" }],
  MIC: [{ file: "micah" }],
  NAH: [{ file: "nahum" }],
  HAB: [{ file: "habakkuk" }],
  ZEP: [{ file: "zephaniah" }],
  HAG: [{ file: "haggai" }],
  ZEC: [{ file: "zechariah" }],
  MAL: [{ file: "malachi" }],
  "1MA": [{ file: "1-maccabees" }],
  "2MA": [{ file: "2-maccabees" }],
};

/** Rounds of pairing the verses, the first by their numbers. */
const ROUNDS = 3;
/** Iterations of IBM Model 1's training. */
const ITERATIONS = 5;
/** A verse pair scoring below this (pairScores) is no pair: its words are not linked, nor learnt from. */
const MIN_SCORE = 0.3;
/** pairVerses: the weight of a pair's score, and what moving on otherwise than to the next Greek verse costs. */
const WEIGHT = 6;
const STAY = -0.8;
const SKIP = -0.8;
const SKIP_TWO = -1.6;
const JUMP = -3;
/** A Latin lemma's Greek ones, for pairing verses: those its words are linked with at least this share of the time. */
const MIN_PAIRING_SHARE = 0.1;
/** link: how fast a word's likelihood falls with its distance from the same place, and the least share it must have. */
const DIAGONAL = 4;
const MIN_SHARE = 0.3;
/** The likelihood of a pair the model has not learnt. */
const FLOOR = 1e-3;

interface LatinVerse {
  key: string;
  /** "1.1" */
  number: string;
  /** The lemma of each of its words, "" for a foreign word. */
  words: string[];
}
interface GreekVerse {
  /** lxx-morph's file and verse: "genesis 1:1". */
  ref: string;
  /** Its chapter and verse in the Latin's numbering: "1.1". */
  number: string;
  /** Its lemmas but the article's. */
  lemmas: string[];
}

const oldTestament = BOOKS.filter((book) => (OLD_TESTAMENT as readonly string[]).includes(book.group));
const missing = oldTestament.filter((book) => !GREEK[book.code]);
if (missing.length) throw new Error(`No Greek for ${missing.map((book) => book.code).join(", ")}`);

const latin = new Map<string, LatinVerse[]>(oldTestament.map((book) => [book.code, []]));
for (const verse of await clementineVerses()) {
  latin.get(verse.book)?.push({
    key: `${verse.book} ${verse.id}`,
    number: verse.id,
    words: verse.tokens.flatMap((token) => token.words.map((word) => (word.morph === "X" ? "" : word.lemma))),
  });
}

const greek = new Map<string, GreekVerse[]>();
for (const book of oldTestament) {
  const verses: GreekVerse[] = [];
  for (const { file, chapters, offset = 0 } of GREEK[book.code]!) {
    for (const verse of readLxxMorph(await Bun.file(join(LXX_CACHE, lxxMorphFile(file))).text(), file, MOVES[file] ?? [])) {
      const [chapter, number] = verse.ref.split(":") as [string, string];
      if (chapters && (Number(chapter) < chapters[0] || Number(chapter) > chapters[1])) continue;
      const unprinted = UNPRINTED[`${file} ${verse.ref}`];
      const at = unprinted === undefined ? -1 : verse.words.findIndex((word) => word.surface === unprinted);
      const words = at < 0 ? verse.words : verse.words.toSpliced(at, 1);
      verses.push({
        ref: `${file} ${verse.ref}`,
        number: `${Number(chapter) + offset}.${number}`,
        lemmas: words.map((word) => fixWord(file, verse.ref, word).lemma).filter((lemma) => lemma !== "ὁ"),
      });
    }
  }
  greek.set(book.code, verses);
}

/** IBM Model 1: the likelihood of each word given each word of the other language, or given none (""). */
type Model = Map<string, Map<string, number>>;
const likelihood = (model: Model, given: string, word: string): number => model.get(given)?.get(word) ?? FLOOR;

/** Trains the model of `words` given `given` on the pairs [given, words], from even likelihoods. */
function train(pairs: readonly (readonly [readonly string[], readonly string[]])[]): Model {
  let model: Model = new Map();
  for (let iteration = 0; iteration < ITERATIONS; iteration++) {
    const counts: Model = new Map();
    for (const [given, words] of pairs) {
      const sources = ["", ...given];
      for (const word of words) {
        let total = 0;
        for (const source of sources) total += likelihood(model, source, word);
        for (const source of sources) {
          const row = counts.get(source) ?? new Map<string, number>();
          row.set(word, (row.get(word) ?? 0) + likelihood(model, source, word) / total);
          counts.set(source, row);
        }
      }
    }
    model = new Map([...counts].map(([source, row]) => {
      const sum = [...row.values()].reduce((a, b) => a + b, 0);
      return [source, new Map([...row].map(([word, n]) => [word, n / sum] as const).filter(([, p]) => p > 1e-4))];
    }));
  }
  return model;
}

/**
 * The index in `others` of the word the model makes likeliest for the word at `at` of `count`, each likelihood
 * lowered with the distance from the same place in the verse (`diagonal`), or -1 when its share falls below MIN_SHARE.
 */
function link(model: Model, word: string, at: number, count: number, others: readonly string[], diagonal: number): number {
  let total = likelihood(model, "", word);
  let best = -1;
  let bestLikelihood = 0;
  others.forEach((other, k) => {
    const p = likelihood(model, other, word) * Math.exp(-diagonal * Math.abs(at / count - k / others.length));
    total += p;
    if (p > bestLikelihood) [best, bestLikelihood] = [k, p];
  });
  return best >= 0 && bestLikelihood / total >= MIN_SHARE ? best : -1;
}

const verseCount = new Map<string, number>();
const greekVerseCount = new Map<string, number>();
let latinVerses = 0;
for (const verses of latin.values()) for (const { words } of verses) {
  latinVerses++;
  for (const lemma of new Set(words)) if (lemma) verseCount.set(lemma, (verseCount.get(lemma) ?? 0) + 1);
}
let greekVerses = 0;
for (const verses of greek.values()) for (const { lemmas } of verses) {
  greekVerses++;
  for (const lemma of new Set(lemmas)) greekVerseCount.set(lemma, (greekVerseCount.get(lemma) ?? 0) + 1);
}
/** How telling a lemma is: the log of the share of the verses without it. */
const weight = (lemma: string) => Math.log(latinVerses / (verseCount.get(lemma) ?? 1));
const greekWeight = (lemma: string) => Math.log(greekVerses / (greekVerseCount.get(lemma) ?? 1));

/**
 * How well each Greek verse of the book matches a Latin verse: the mean of the weighted shares of its Latin lemmas
 * that have a Greek one of theirs in the Greek verse, and of the Greek verse's lemmas that are such a lemma.
 */
function pairScores(verse: LatinVerse, verses: readonly GreekVerse[], holding: ReadonlyMap<string, readonly number[]>,
  greekTotals: readonly number[], dictionary: ReadonlyMap<string, ReadonlySet<string>>): Float64Array {
  const lemmas = [...new Set(verse.words)].filter(Boolean);
  const total = lemmas.reduce((sum, lemma) => sum + weight(lemma), 0) || 1;
  const latinShare = new Float64Array(verses.length);
  const greekFound = new Map<number, Set<string>>();
  for (const lemma of lemmas) {
    const seen = new Set<number>();
    for (const g of dictionary.get(lemma) ?? []) {
      for (const j of holding.get(g) ?? []) {
        if (!seen.has(j)) {
          seen.add(j);
          latinShare[j]! += weight(lemma);
        }
        const found = greekFound.get(j) ?? new Set<string>();
        found.add(g);
        greekFound.set(j, found);
      }
    }
  }
  return latinShare.map((share, j) => {
    const found = [...greekFound.get(j) ?? []].reduce((sum, g) => sum + greekWeight(g), 0);
    return (share / total + found / (greekTotals[j] || 1)) / 2;
  });
}

/**
 * Pairs each Latin verse of a book with a Greek verse, by Viterbi's algorithm: a path scores each pair's match, and
 * pays for each step other than to the next Greek verse (STAY, SKIP, SKIP_TWO, JUMP anywhere else).
 */
function pairVerses(code: string, dictionary: ReadonlyMap<string, ReadonlySet<string>>): { greek: number; score: number }[] {
  const latinVerses = latin.get(code)!;
  const greekVerses = greek.get(code)!;
  const holding = new Map<string, number[]>();
  greekVerses.forEach(({ lemmas }, j) => {
    for (const lemma of new Set(lemmas)) holding.set(lemma, [...holding.get(lemma) ?? [], j]);
  });
  const greekTotals = greekVerses.map(({ lemmas }) => [...new Set(lemmas)].reduce((sum, lemma) => sum + greekWeight(lemma), 0));
  const n = greekVerses.length;
  let best = new Float64Array(n);
  const back: Int32Array[] = [];
  const scores: Float64Array[] = [];
  latinVerses.forEach((verse, i) => {
    const score = pairScores(verse, greekVerses, holding, greekTotals, dictionary);
    scores.push(score);
    const next = new Float64Array(n);
    const from = new Int32Array(n);
    let top = 0;
    for (let j = 1; j < n; j++) if (best[j]! > best[top]!) top = j;
    for (let j = 0; j < n; j++) {
      let value = i === 0 ? (j === 0 ? 0 : JUMP) : best[top]! + JUMP;
      let previous = i === 0 ? -1 : top;
      if (i > 0) {
        for (const [k, cost] of [[j - 1, 0], [j, STAY], [j - 2, SKIP], [j - 3, SKIP_TWO]] as const) {
          if (k >= 0 && best[k]! + cost > value) [value, previous] = [best[k]! + cost, k];
        }
      }
      next[j] = value + WEIGHT * score[j]!;
      from[j] = previous;
    }
    back.push(from);
    best = next;
  });
  let j = 0;
  for (let k = 1; k < n; k++) if (best[k]! > best[j]!) j = k;
  const pairs: { greek: number; score: number }[] = [];
  for (let i = latinVerses.length - 1; i >= 0; i--) {
    pairs[i] = { greek: j, score: scores[i]![j]! };
    j = back[i]![j]!;
  }
  return pairs;
}

let pairing = new Map<string, { greek: number; score: number }[]>();
let model: Model = new Map();
/** The verse pairs of the current pairing: [Greek lemmas, Latin lemmas, Latin verse, Greek verse]. */
const pairsOf = () => oldTestament.flatMap(({ code }) => pairing.get(code)!.flatMap(({ greek: j, score }, i) =>
  score >= MIN_SCORE ? [{ latin: latin.get(code)![i]!, greek: greek.get(code)![j]! }] : []));
for (let round = 0; round < ROUNDS; round++) {
  if (round === 0) {
    for (const { code } of oldTestament) {
      const numbered = new Map(greek.get(code)!.map(({ number }, j) => [number, j]));
      pairing.set(code, latin.get(code)!.map(({ number }) => {
        const j = numbered.get(number);
        return { greek: j ?? 0, score: j === undefined ? 0 : 1 };
      }));
    }
  } else {
    // A Latin lemma's Greek ones: those its words are linked with, without regard to place, often enough.
    const linked = new Map<string, Map<string, number>>();
    for (const pair of pairsOf()) {
      const words = pair.latin.words.filter(Boolean);
      words.forEach((word, at) => {
        const k = link(model, word, at, words.length, pair.greek.lemmas, 0);
        if (k < 0) return;
        const counts = linked.get(word) ?? new Map<string, number>();
        counts.set(pair.greek.lemmas[k]!, (counts.get(pair.greek.lemmas[k]!) ?? 0) + 1);
        linked.set(word, counts);
      });
    }
    const dictionary = new Map([...linked].map(([word, counts]) => {
      const total = [...counts.values()].reduce((a, b) => a + b, 0);
      return [word, new Set([...counts].filter(([, n]) => n >= MIN_PAIRING_SHARE * total).map(([g]) => g))] as const;
    }));
    pairing = new Map(oldTestament.map(({ code }) => [code, pairVerses(code, dictionary)]));
  }
  model = train(pairsOf().map((pair) => [pair.greek.lemmas, pair.latin.words.filter(Boolean)] as const));
  console.log(`round ${round + 1}: ${pairsOf().length} verse pairs`);
}

const reverse = train(pairsOf().map((pair) => [pair.latin.words.filter(Boolean), pair.greek.lemmas] as const));
const out: SeptuagintAlignment = { verses: {}, glosses: {} };
const lemmaTokens = new Map<string, number>();
const summary: string[] = [];
let linkedAll = 0;
let wordsAll = 0;
for (const { code } of oldTestament) {
  let linkedWords = 0;
  let words = 0;
  let paired = 0;
  pairing.get(code)!.forEach(({ greek: j, score }, i) => {
    const verse = latin.get(code)![i]!;
    const parallel = greek.get(code)![j]!;
    const lemmas = verse.words.filter(Boolean);
    words += lemmas.length;
    if (score < MIN_SCORE) return;
    paired++;
    const back = parallel.lemmas.map((lemma, k) => link(reverse, lemma, k, parallel.lemmas.length, lemmas, DIAGONAL));
    let at = 0;
    out.verses[verse.key] = [parallel.ref, verse.words.map((word) => {
      if (!word) return "";
      const k = link(model, word, at, lemmas.length, parallel.lemmas, DIAGONAL);
      const linked = k >= 0 && back[k] === at;
      at++;
      if (!linked) return "";
      linkedWords++;
      const lemma = parallel.lemmas[k]!;
      lemmaTokens.set(lemma, (lemmaTokens.get(lemma) ?? 0) + 1);
      return lemma;
    })];
  });
  linkedAll += linkedWords;
  wordsAll += words;
  summary.push(`${code} ${paired}/${latin.get(code)!.length} verses, ${(100 * linkedWords / words).toFixed(0)}% of words`);
}

const { glosses } = await lookUpLemmas({
  lemmaTokens, read: (rel) => Bun.file(join(GREEK_CACHE, rel)).text(), homeric: new Set(), noEntry: {}, minCoverage: 0,
  // Any lemma may lack an entry: it is shown without a gloss.
  names: () => true, related: lxxHeadwords,
  files: { liddell: "middle-liddell.xml", lsj: lsjFile, lsjParts: LSJ_PARTS },
});
for (const lemma of [...lemmaTokens.keys()].sort()) {
  const gloss = glosses.get(lemma);
  if (gloss) out.glosses[lemma] = gloss;
}

const text = JSON.stringify(out);
await Bun.write(SEPTUAGINT, Bun.gzipSync(new TextEncoder().encode(text), { level: 9 }));
console.log(summary.join("; "));
console.log(`words linked: ${linkedAll} of ${wordsAll} (${(100 * linkedAll / wordsAll).toFixed(1)}%); Greek lemmas: ` +
  `${lemmaTokens.size}, glossed: ${Object.keys(out.glosses).length}`);
console.log(`SHA-256 ${new Bun.CryptoHasher("sha256").update(text).digest("hex")}: SEPTUAGINT_SHA in sources.ts`);
