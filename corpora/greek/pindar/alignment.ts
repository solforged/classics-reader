// Joins the printed Greek words (Perseus) to GLAUx's annotated tokens by sequence. GLAUx annotates the same Perseus
// text, so the two agree word for word once accents, breathings, elision marks, capitals and the final sigma are
// ignored, after the repairs of annotation.ts. GLAUx divides some printed words: οὐδʼ as οὐ + -δʼ (the hyphen opens the
// second part) and a crasis as its first word, written with a closing hyphen and no letters of its own, + the whole
// (τωὔτʼ as τω- + τωὔτʼ). A printed word thus takes one, two or three consecutive tokens whose spellings, joined, are
// its own.
import type { GlauxWord } from "../../../packs/grc/build/glaux";
import { searchKey } from "../../../packs/grc/spelling";

export interface AlignedWord {
  /** The word as printed. */
  surface: string;
  /** The tokens that annotate it, in order. */
  tokens: GlauxWord[];
}

/** A word's letters alone: no accents, breathings, elision marks or capitals, and one sigma. */
const skeleton = searchKey;
/** The letters a token spells: none for the first word of a crasis (τω-), the rest without the hyphen (-δʼ). */
const spelling = (token: GlauxWord): string => (token.form.endsWith("-") ? "" : skeleton(token.form.replace(/^-/u, "")));
/** The first word of a crasis. */
export const crasis = (token: GlauxWord): boolean => token.form.endsWith("-");

const MAX_TOKENS = 3;

/**
 * Pairs every printed word with its tokens. `tokens` are GLAUx's tokens of the book in order, punctuation included;
 * `variant(word, token)` names a printed word that GLAUx spells otherwise (annotation.ts), which takes that one token.
 * Throws at the first word that no run of tokens spells, and when tokens remain.
 */
export function align(words: readonly { surface: string; at: string }[], tokens: readonly GlauxWord[],
  variant: (at: string, surface: string, token: GlauxWord) => boolean): AlignedWord[] {
  const real = tokens.filter((token) => /\p{L}/u.test(token.form));
  let next = 0;
  const aligned = words.map(({ surface, at }): AlignedWord => {
    const want = skeleton(surface);
    let spelled = "";
    for (let length = 1; length <= MAX_TOKENS && next + length <= real.length; length++) {
      spelled += spelling(real[next + length - 1]!);
      if (spelled === want) {
        const run = real.slice(next, next + length);
        next += length;
        return { surface, tokens: run };
      }
    }
    if (real[next] && variant(at, surface, real[next]!)) return { surface, tokens: [real[next++]!] };
    const around = real.slice(next, next + MAX_TOKENS).map((token) => `${token.form} (${token.line})`).join(" ");
    throw new Error(`${at}: "${surface}" is not spelled by GLAUx's tokens: ${around}`);
  });
  if (next !== real.length) throw new Error(`${real.length - next} GLAUx tokens remain after the last line`);
  return aligned;
}

/**
 * The parts of a written word that its tokens spell (οὐδʼ → οὐ, δʼ): each token takes the letters of its own
 * spelling; marks and elision stay with the letters before them, and the last part takes whatever follows. A crasis
 * is not divided: both its words are the whole written word.
 */
export function segments(surface: string, tokens: readonly GlauxWord[]): string[] {
  if (tokens.some(crasis)) {
    if (tokens.length !== 2 || !crasis(tokens[0]!)) throw new Error(`Cannot divide ${surface} between its tokens`);
    return [surface, surface];
  }
  const rest = [...surface];
  const parts = tokens.map((token, i) => {
    const want = spelling(token).length;
    let part = "";
    let got = 0;
    while (rest.length && (got < want || (i === tokens.length - 1) || skeleton(rest[0]!) === "")) {
      const char = rest.shift()!;
      part += char;
      got += skeleton(char).length;
    }
    return part;
  });
  if (parts.join("") !== surface || parts.some((part) => !part)) throw new Error(`Cannot divide ${surface} between its tokens`);
  return parts;
}
