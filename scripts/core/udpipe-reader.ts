// Builds a reader of prose that UDPipe 2 tagged, vendored as CoNLL-U (scripts/core/conllu.ts): the Russian readers
// (Russian Radical Thought, Klyuchevsky) and the German ones (Conservative Revolution, scholarship, Faust). Each
// reader's build gives it the rows of its works (from its own source format, matched against the CoNLL-U) and the
// places where UDPipe's lemmas or its own spelling need repair. This builder shows each word through the language's
// pack, collects the lemmas, looks them up in the language's Wiktionary extract and the reader's glossary, checks that
// enough of the common words have an entry, and writes generated/<id>/ (works, dictionary shards, lexicon).
import type { LanguagePack } from "../../src/lang/types";
import type { Article, DictHit } from "../../src/lib/dict";
import { parseMorph } from "../../src/lib/morph";
import type { ReaderSite } from "../../src/sites/types";
import type { AnalysisTable } from "./analyses";
import { parseConlluUnit, type Paragraph, type Sentence, type Surface, type Token, type UdpipeModel } from "./conllu";
import { buildGlossary, type GlossaryItem } from "./glossary";
import { Concordance, Outputs, statsLine } from "./outputs";
import { readPinned } from "./pins";
import type { Piece, Work } from "./types";
import { Wiktionary } from "./wiktionary";

export type { GlossaryItem } from "./glossary";

/** What the readers of one language share (packs/<lang>/build/reader.ts). */
export interface UdpipeLanguage {
  pack: LanguagePack;
  model: UdpipeModel;
  /** A lemma with none of these letters is foreign (Latin, a formula) and needs no dictionary entry. */
  letters: RegExp;
  /** The language's shared Wiktionary extract, checked against its pin (packs/<lang>/build/wiktionary.ts). */
  wiktionary: () => Promise<string>;
  /** What a reader's fetch.ts calls to check the extract or, with `rewrite`, to rewrite it. */
  keepExtract: (rewrite: boolean, force: boolean) => Promise<void>;
}

/** A word as the reader shows it: UDPipe's lemma and morphology, repaired. */
export type Repaired = Pick<Token, "lemma" | "morph">;

export interface UdpipeReader {
  site: ReaderSite;
  language: UdpipeLanguage;
  /** The reader's own terms, which Wiktionary lacks or glosses too narrowly. */
  glossary: readonly GlossaryItem[];
  /** Minimum share of common words (not names or foreign words) with a dictionary entry. */
  minCoverage: number;
  /** Repairs UDPipe's lemma and morphology of a word; the lemma is shown as given. `Words.repairing` gives a collection its own. */
  repair?: (word: Token) => Repaired;
  /**
   * The folded keys to look a lemma up under in Wiktionary, in order: the lemma's own, then its older or poetic
   * spellings' modern forms. `native` is false for a name or a foreign word.
   */
  lookupKeys?: (key: string, native: boolean) => readonly string[];
  /** The reader's works, their words made with `words`. */
  works: (words: Words) => Promise<Work[]>;
}

/** Turns CoNLL-U surfaces into the pieces of a row, noting each word's lemma for the dictionary. */
export interface Words {
  /** A token's piece: its text alone for punctuation, else the text and the analyses of its words. */
  surface(surface: Surface, table: AnalysisTable): Piece;
  /** A paragraph's pieces: its sentences, a space between them and between tokens that are not joined. */
  pieces(sentences: readonly Sentence[], table: AnalysisTable): Piece[];
  /**
   * Words that repair with `repair` instead of the reader's, for the works of one collection of a reader whose
   * collections need different repairs. They note their lemmas in the same table as these.
   */
  repairing(repair: (word: Token) => Repaired): Words;
}

/** The text pieces of a row with neighbouring plain strings joined. */
export function mergeStrings(pieces: readonly Piece[]): Piece[] {
  return pieces.reduce<Piece[]>((out, piece) => {
    if (typeof piece === "string" && typeof out.at(-1) === "string") out[out.length - 1] += piece;
    else out.push(piece);
    return out;
  }, []);
}

/** A pinned CoNLL-U unit read from `path`, parsed for the language (unchecked if `sha` is not given). */
export async function readConllu(language: UdpipeLanguage, unit: string, path: string, sha?: string): Promise<Paragraph[]> {
  const text = sha ? await readPinned(path, sha, path) : await Bun.file(path).text();
  return parseConlluUnit(text, unit, language.model);
}

/** The folded keys of the words of CoNLL-U units, for the Wiktionary extract: what a reader's `keysOf` makes of each word. */
export async function conlluKeys(
  language: UdpipeLanguage,
  units: Iterable<readonly [unit: string, path: string, ...rest: unknown[]]>,
  keysOf: (word: Token) => Iterable<string>,
): Promise<Set<string>> {
  const keys = new Set<string>();
  for (const [unit, path] of units) {
    for (const par of await readConllu(language, unit, path)) {
      for (const sent of par.sentences) {
        for (const surf of sent.surfaces) for (const word of surf.words) for (const key of keysOf(word)) keys.add(key);
      }
    }
  }
  return keys;
}

interface Lemma {
  lemma: string;
  name: boolean;
  foreign: boolean;
  tokens: number;
}

/** Writes generated/<id>/ for the reader. Run its fetch first. */
export async function buildUdpipeReader(reader: UdpipeReader): Promise<void> {
  const { pack, letters } = reader.language;
  const wiktText = await reader.language.wiktionary();
  // Prefer non-form-of senses first, falling back to full entries for verbal nouns, comparatives and adverbs.
  const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
  const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
  const glossary = buildGlossary(reader.glossary, pack.fold, `${reader.site.id} glossary`);
  const lookupKeys = reader.lookupKeys ?? ((key: string) => [key]);

  const lemmas = new Map<string, Lemma>();
  const labelled = new Set<string>();
  const isForeign = (lemma: string, upos: string, feats: ReturnType<typeof parseMorph>["feats"]): boolean =>
    upos === "X" || Boolean(feats.Foreign?.includes("Yes")) || !letters.test(lemma);

  const wordsRepairedBy = (repair: UdpipeReader["repair"]): Words => {
    const surface = (surf: Surface, table: AnalysisTable): Piece => {
      if (!surf.words.length) return surf.form;
      const isMulti = surf.words.length > 1;
      const ids = surf.words.map((w) => {
        const { lemma, morph } = repair?.(w) ?? w;
        if (!labelled.has(morph)) {
          pack.describeMorph(morph); // Fails fast on any unlabelled UD feature or value.
          labelled.add(morph);
        }
        const key = pack.fold(lemma);
        const { upos, feats } = parseMorph(morph);
        const name = upos === "PROPN";
        const foreign = isForeign(lemma, upos, feats);
        const cur = lemmas.get(key);
        if (cur) {
          cur.tokens++;
          cur.name &&= name;
          cur.foreign &&= foreign;
        } else {
          lemmas.set(key, { lemma, name, foreign, tokens: 1 });
        }
        return table.add(isMulti ? [lemma, morph, "e", w.form] : [lemma, morph, "e"]);
      });
      return [surf.form, ids];
    };
    const pieces = (sentences: readonly Sentence[], table: AnalysisTable): Piece[] => {
      const out: Piece[] = [];
      for (let s = 0; s < sentences.length; s++) {
        if (s > 0) out.push(" ");
        const surfaces = sentences[s]!.surfaces;
        for (let i = 0; i < surfaces.length; i++) {
          out.push(surface(surfaces[i]!, table));
          if (i < surfaces.length - 1 && surfaces[i]!.spaceAfter) out.push(" ");
        }
      }
      return mergeStrings(out);
    };
    return { surface, pieces, repairing: wordsRepairedBy };
  };

  const works = await reader.works(wordsRepairedBy(reader.repair));

  const records = new Map<string, DictHit>();
  const coverage = { wikt: 0, glossary: 0, none: 0 };
  const missing = new Map<string, number>();
  for (const [key, { lemma, name, foreign, tokens }] of lemmas) {
    const wiktHit = lookupKeys(key, !name && !foreign).map((k) => wikt.article(k, name) ?? wiktFallback.article(k, name)).find(Boolean);
    const glossHit = glossary.get(key);
    const entries: Record<string, Article[]> = {};
    if (wiktHit) entries.wikt = wiktHit;
    if (glossHit) entries.glossary = [glossHit.article];
    if (Object.keys(entries).length) records.set(key, { entries });

    if (name || foreign) continue;
    if (wiktHit) coverage.wikt += tokens;
    else if (glossHit) coverage.glossary += tokens;
    else {
      coverage.none += tokens;
      missing.set(lemma, tokens);
    }
  }
  const counted = coverage.wikt + coverage.glossary + coverage.none;
  const topMissing = [...missing].sort((a, b) => b[1] - a[1]).map(([l, n]) => `${l} (${n})`);
  if (coverage.none > (1 - reader.minCoverage) * counted) {
    throw new Error(`${coverage.none} of ${counted} common words have no dictionary entry: ${topMissing.slice(0, 40).join(", ")}`);
  }

  const outputs = new Outputs(reader.site.id);
  await outputs.reset();
  const concordance = new Concordance(reader.site.sides);
  for (const work of works) await outputs.writeWork(work);
  for (const work of works) console.log(statsLine(work.slug, work.rows.length, concordance.addWork(work.slug, work.rows, work.analyses)));
  await outputs.writeShards("lex", records);
  await concordance.write(outputs, (lemma, morph) => {
    const key = pack.fold(lemma);
    const { upos, feats } = parseMorph(morph);
    const name = upos === "PROPN";
    const native = !name && !isForeign(lemma, upos, feats);
    return glossary.get(key)?.gloss
      || lookupKeys(key, native).map((k) => wikt.gloss(k, name, upos) || wiktFallback.gloss(k, name, upos)).find(Boolean)
      || "";
  });

  const pct = (n: number) => `${((100 * n) / counted).toFixed(2)}%`;
  console.log(
    `common words ${counted}: Wiktionary ${coverage.wikt} (${pct(coverage.wikt)}), `
    + `glossary only ${coverage.glossary} (${pct(coverage.glossary)}), `
    + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 20).join(", ")}` : ""}`,
  );
  console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
}
