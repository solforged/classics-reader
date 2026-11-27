// Joins a printed Latin text's words to LASLA's annotated tokens. LASLA follows its own edition: a word may be spelled
// differently (ruont for ruunt, omnis for omnes), written as two (quod si for quodsi), or be another word altogether
// (adorat for adoret). Spellings and joined words keep LASLA's annotation; the reader lists the different words in its
// readings, and they get candidate analyses instead (annotate.ts). Two words in another order pair by spelling.
import type { LaslaToken } from "./lasla";
import { fold } from "../spelling";

/** A printed word and the citation its reading is listed under ("48", "1.12.31"). */
export interface PrintedWord {
  surface: string;
  cite: string;
}

export interface AlignedWord {
  /** The word as printed. */
  surface: string;
  token: LaslaToken;
  /** same: the editions agree (u/v, i/j and case aside); spelling: LASLA spells it differently; reading: listed. */
  match: "same" | "spelling" | "reading";
}

/**
 * LASLA's tokens with each pair the text prints as one word joined (quod + si as quodsi). Up to such joins the words
 * and tokens run in step, so a word is compared with the token at its own place.
 */
function joinTokens(words: readonly PrintedWord[], tokens: readonly LaslaToken[]): LaslaToken[] {
  if (words.length >= tokens.length) return [...tokens];
  const joined: LaslaToken[] = [];
  let j = 0;
  for (const [i, { surface }] of words.entries()) {
    const token = tokens[j];
    const next = tokens[j + 1];
    const behind = tokens.length - j > words.length - i;
    if (token && next && behind && fold(surface) !== fold(token.form) && fold(surface) === fold(token.form + next.form)) {
      joined.push({ form: token.form + next.form, words: [...token.words, ...next.words] });
      j += 2;
    } else if (token) {
      joined.push(token);
      j++;
    }
  }
  return [...joined, ...tokens.slice(j)];
}

/**
 * The printed words of a passage (a line, a poem) paired with LASLA's tokens. `readings` lists the words LASLA's
 * edition replaces ("cite word": LASLA's word); each one found is added to `used`. Throws when the counts differ or a
 * listed reading is not LASLA's word there.
 */
export function alignWords(
  passage: string,
  words: readonly PrintedWord[],
  laslaTokens: readonly LaslaToken[],
  readings: Readonly<Record<string, string>>,
  used: Set<string>,
): AlignedWord[] {
  const tokens = joinTokens(words, laslaTokens);
  if (words.length !== tokens.length) {
    throw new Error(`${passage}: the text has ${words.length} words, LASLA ${tokens.length} tokens`);
  }
  // Pair equal spellings first, in order, so that two swapped words still find each other.
  const pairs = new Array<LaslaToken | undefined>(words.length);
  const free = new Set(tokens.keys());
  words.forEach(({ surface }, i) => {
    if (fold(surface) === fold(tokens[i]!.form)) {
      pairs[i] = tokens[i];
      free.delete(i);
    }
  });
  words.forEach(({ surface }, i) => {
    if (pairs[i]) return;
    const j = [...free].find((k) => fold(tokens[k]!.form) === fold(surface)) ?? [...free][0]!;
    pairs[i] = tokens[j];
    free.delete(j);
  });
  return words.map(({ surface, cite }, i) => {
    const token = pairs[i]!;
    if (fold(surface) === fold(token.form)) return { surface, token, match: "same" };
    const key = `${cite} ${surface}`;
    if (readings[key] === undefined) return { surface, token, match: "spelling" };
    if (fold(readings[key]) !== fold(token.form)) throw new Error(`${passage}: LASLA reads ${token.form}, not ${readings[key]}`);
    used.add(key);
    return { surface, token, match: "reading" };
  });
}
