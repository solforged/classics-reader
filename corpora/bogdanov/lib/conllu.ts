// Reads a vendored Russian CoNLL-U unit (from UDPipe 2 russian-syntagrus) for Bogdanov's Empiriomonism.
// Strict: every sentence's tokens must rebuild `# text` character for character, and every paragraph must appear in
// ascending order. Punctuation/symbol tokens without Cyrillic or Latin word characters remain plain text.
import { normalizeRussianMorph } from "../../../packs/rus/build/morph";

export interface Token {
  form: string;
  lemma: string;
  upos: string;
  /** Normalized UD morphology string ("NOUN Animacy=Inan|Case=Nom|..."). */
  morph: string;
}

export interface Surface {
  form: string;
  words: Token[];
  spaceAfter: boolean;
}

export interface Sentence {
  unit: string;
  par: number;
  id: string;
  text: string;
  surfaces: Surface[];
}

export interface Paragraph {
  par: number;
  text: string;
  sentences: Sentence[];
}

const COMMENT_KEYS = new Set([
  "generator", "udpipe_model", "udpipe_model_licence", "unit", "par", "sent_id", "text", "newdoc", "newpar",
]);

const HAS_WORD_CHAR = /[\p{L}\p{N}]/u;

export function surfaceText(surfaces: readonly Surface[]): string {
  let out = "";
  for (let i = 0; i < surfaces.length; i++) {
    out += surfaces[i]!.form;
    if (i < surfaces.length - 1 && surfaces[i]!.spaceAfter) out += " ";
  }
  return out;
}

function parseSentence(block: string, unit: string): Sentence {
  const comments: Record<string, string> = {};
  const rows: string[][] = [];
  for (const line of block.split("\n")) {
    if (!line) continue;
    if (line.startsWith("#")) {
      const match = /^# (\S+)(?: = (.*))?$/u.exec(line);
      if (!match) throw new Error(`${unit}: bad comment ${line}`);
      if (!COMMENT_KEYS.has(match[1]!)) throw new Error(`${unit}: unexpected comment ${match[1]}`);
      comments[match[1]!] = match[2] ?? "";
      continue;
    }
    const cols = line.split("\t");
    if (cols.length !== 10) throw new Error(`${unit}: token line has ${cols.length} columns, expected 10`);
    rows.push(cols);
  }
  if (comments.unit !== unit) throw new Error(`${unit}: sentence says unit "${comments.unit}"`);
  if (comments.par === undefined || comments.text === undefined || comments.sent_id === undefined) {
    throw new Error(`${unit}: sentence lacks par, sent_id or text`);
  }
  const par = Number(comments.par);
  if (!Number.isInteger(par) || par < 1) throw new Error(`${unit}: bad paragraph ${comments.par}`);
  const where = comments.sent_id;

  const surfaces: Surface[] = [];
  let i = 0;
  while (i < rows.length) {
    const cols = rows[i]!;
    const id = cols[0]!;
    if (id.includes(".")) {
      i++;
      continue;
    }
    if (id.includes("-")) {
      const [start, end] = id.split("-").map(Number) as [number, number];
      const words: Token[] = [];
      i++;
      for (let expect = start; expect <= end; expect++, i++) {
        const part = rows[i];
        if (!part || part[0] !== String(expect)) throw new Error(`${where}: range ${id} lacks word ${expect}`);
        const upos = part[3]!;
        if (upos !== "PUNCT" && HAS_WORD_CHAR.test(part[1]!)) {
          words.push({ form: part[1]!, lemma: part[2]!, upos, morph: normalizeRussianMorph(upos, part[5]!) });
        }
      }
      const noSpace = cols[9]!.includes("SpaceAfter=No");
      surfaces.push({ form: cols[1]!, words, spaceAfter: !noSpace });
      continue;
    }
    const form = cols[1]!;
    // UDPipe occasionally splits a hyphenated compound as "научно" + "-критические" with lemma "-критический".
    const lemma = cols[2]!.replace(/^-+(?=[\p{L}])/u, "");
    const upos = cols[3]!;
    const noSpace = cols[9]!.includes("SpaceAfter=No");
    const clickable = upos !== "PUNCT" && HAS_WORD_CHAR.test(form);
    const words = clickable ? [{ form, lemma, upos, morph: normalizeRussianMorph(upos, cols[5]!) }] : [];
    surfaces.push({ form, words, spaceAfter: !noSpace });
    i++;
  }
  const rebuilt = surfaceText(surfaces);
  if (rebuilt !== comments.text) {
    throw new Error(`${where}: tokens rebuild ${JSON.stringify(rebuilt)}, not ${JSON.stringify(comments.text)}`);
  }
  return { unit, par, id: where, text: comments.text, surfaces };
}

/** Parses a CoNLL-U unit into paragraphs, checking that sentences rebuild each paragraph cleanly. */
export function parseConlluUnit(conllu: string, unit: string): Paragraph[] {
  const blocks = conllu.trim().split(/\n\n+/u).filter(Boolean);
  const byPar = new Map<number, Sentence[]>();
  for (const block of blocks) {
    const sentence = parseSentence(block, unit);
    const list = byPar.get(sentence.par);
    if (list) list.push(sentence);
    else byPar.set(sentence.par, [sentence]);
  }
  return [...byPar.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([par, sentences]) => ({
      par,
      text: sentences.map((s) => s.text).join(" "),
      sentences,
    }));
}
