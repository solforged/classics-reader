// Builds a prose history for the Ancient Greek reader: Herodotus or Thucydides, one work per book. Perseus's Greek is
// the text, cut into sections; each printed word takes GLAUx's annotation of the same word (lib/glaux.ts). Each row is
// a section of the Greek (cited book.chapter.section) beside the same section of the English. A row that does not open
// a paragraph of the Greek carries on the one before (Row.continues), and verse quoted in a section (an oracle) is a
// stanza of its own.
import type { AgdtWord } from "../../packs/grc/build/agdt";
import { readGlaux, type GlauxWord } from "../../packs/grc/build/glaux";
import { AnalysisTable } from "../../scripts/core/analyses";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../scripts/core/types";
import type { WorkInfo } from "../../src/sites/types";
import { analysis, cached, countLemma, type CollectionBuild } from "./common";
import { align, crasis, segments, type AlignedWord } from "./lib/glaux";
import { parseEnglish, parseGreek, type Block, type Section } from "./lib/prose";
import { cut, fixText, textOf, type Part, type Span, type Word } from "./lib/text";

/** A repair to one token: the fields it replaces. */
export interface Patch {
  lemma?: string;
  postag?: string;
}

/** Where the Perseus texts or GLAUx's annotation of them need repair; every entry must be used. */
export interface ProseAnnotation {
  /** Slips in the Greek, by section ("Hdt. 1.12.3"): [as Perseus has it, as printed]. */
  TEXT_FIXES: Readonly<Record<string, readonly (readonly [string, string])[]>>;
  /** Printed words that GLAUx spells otherwise, by "section word": GLAUx's form, whose token annotates the word. */
  VARIANTS: Readonly<Record<string, string>>;
  /** Tokens to repair, by "section word": one patch per token of the printed word (null: the token is fine). */
  TAG_PATCHES: Readonly<Record<string, readonly (Patch | null)[]>>;
  /** Lemmas no dictionary knows, by GLAUx's lemma: the lemma the dictionaries know. Applied to every token. */
  LEMMA_FIXES: Readonly<Record<string, string>>;
  /** Lemmas that no dictionary lists, with the reason. */
  NO_ENTRY: Readonly<Record<string, string>>;
  /** Printed words GLAUx leaves out, by "section word": their lemma and tag, given here. */
  MISSING: Readonly<Record<string, Required<Patch>>>;
  /** A GLAUx token that stands for no printed word, the first of its form in its section, by "section form": why. */
  EXTRA: Readonly<Record<string, string>>;
  /** Sections the English numbers otherwise, by the Greek's citation ("Hdt. 6.11.3"): the English's number. */
  SECTION_NUMBERS: Readonly<Record<string, string>>;
}

export interface History {
  /** The collection's id, its cache directory. */
  id: string;
  /** Citation abbreviation without the book, e.g. "Hdt.". */
  abbr: string;
  /** The translator, for the build's log. */
  translator: string;
  /** Key prefix of the translator's notes, e.g. "go". */
  noteKey: string;
  /** Cache files: the Greek, the English, GLAUx. */
  files: { greek: string; english: string; glaux: string };
  /** The works the collection's site lists, one per book in order. */
  works: readonly WorkInfo[];
  annotation: ProseAnnotation;
}

/** What a section may print besides its words: punctuation, quotation marks, an ellipsis, the editor's brackets and cruxes. */
const PUNCTUATION = /[ ,.;·:!?—–'’‘“”«»()…〈〉†-]/gu;

const read = (history: History) => cached(history.id);
const bookOf = (token: GlauxWord): number => Number(token.line.split(".")[0]);

/** GLAUx's lemmas, with the repairs of annotation.ts; the Wiktionary extract's lemmas. */
export async function historyLemmas(history: History): Promise<Set<string>> {
  const { LEMMA_FIXES, TAG_PATCHES } = history.annotation;
  const out = new Set<string>([...Object.values(LEMMA_FIXES),
    ...Object.values(TAG_PATCHES).flat().flatMap((patch) => (patch?.lemma ? [patch.lemma] : []))]);
  for (const { lemma } of readGlaux(await read(history)(history.files.glaux))) if (lemma) out.add(LEMMA_FIXES[lemma] ?? lemma);
  return out;
}

/** A section's Greek: its blocks, each prose text or verse lines in parts. */
type Cut = Block<Part[]>;

export async function buildHistory(history: History): Promise<CollectionBuild> {
  const { abbr, annotation: { TEXT_FIXES, VARIANTS, TAG_PATCHES, LEMMA_FIXES, NO_ENTRY, MISSING, EXTRA, SECTION_NUMBERS } } = history;
  const greekXml = await read(history)(history.files.greek);
  const englishXml = await read(history)(history.files.english);
  const tokensByBook = Map.groupBy(readGlaux(await read(history)(history.files.glaux)), bookOf);
  const used = {
    text: new Set<string>(), variants: new Set<string>(), patches: new Set<string>(), fixes: new Set<string>(),
    missing: new Set<string>(), extra: new Set<string>(), sections: new Set<string>(),
  };
  const counts = { tokens: 0, words: 0, divided: 0, crasis: 0, patched: 0, garbled: 0, notes: 0, verse: 0, deleted: 0 };
  const lemmaTokens = new Map<string, number>();
  const works: Work[] = [];

  for (const [i, info] of history.works.entries()) {
    const book = i + 1;
    const greek = parseGreek(greekXml, book, `${abbr} (Greek)`);
    const english = pairEnglish(parseEnglish(englishXml, book, `${abbr} (English)`), greek, `${abbr} ${book}`, SECTION_NUMBERS, used.sections);

    // 1. The text, repaired and cut into words; the words joined to GLAUx's tokens.
    const words: Word[] = [];
    const cuts = greek.map((section): Cut[] => {
      const at = `${abbr} ${book}.${section.chapter}.${section.section}`;
      const fixes = [...TEXT_FIXES[at] ?? []];
      const piece = (spans: Span[]): Part[] => {
        const text = textOf(spans);
        for (let f = fixes.length - 1; f >= 0; f--) {
          if (!text.chars.join("").includes(fixes[f]![0])) continue;
          fixText(text, fixes[f]![0], fixes[f]![1], at);
          fixes.splice(f, 1);
          used.text.add(at);
        }
        return cut(text, at, words, PUNCTUATION);
      };
      const out = section.blocks.map((block): Cut => (block.kind === "prose"
        ? { kind: "prose", text: piece(block.text) }
        : { kind: "verse", lines: block.lines.map(piece) }));
      if (fixes.length) throw new Error(`${at}: TEXT_FIXES not found: ${fixes.map(([from]) => from).join(", ")}`);
      return out;
    });
    const aligned = align(words, tokensByBook.get(book) ?? [], {
      variant: (at, surface, token) => {
        const key = `${at} ${surface}`;
        if (VARIANTS[key] !== token.form) return false;
        used.variants.add(key);
        return true;
      },
      missing: (at, surface) => {
        const key = `${at} ${surface}`;
        const given = MISSING[key];
        if (!given) return undefined;
        used.missing.add(key);
        return { at: "given", form: surface, lemma: given.lemma, postag: given.postag, relation: "", line: at };
      },
      extra: (token) => { // the first token of the section with that form
        const key = `${abbr} ${token.line} ${token.form}`;
        if (!(key in EXTRA) || used.extra.has(key)) return false;
        used.extra.add(key);
        return true;
      },
    });

    // 2. The tokens of each word, repaired where GLAUx is incomplete or wrong.
    const repaired = aligned.map(({ surface, tokens }, w): AgdtWord[] => {
      if (words[w]!.deleted) counts.deleted++;
      if (!tokens.length) return [];
      const key = `${words[w]!.at} ${surface}`;
      const patches = TAG_PATCHES[key];
      if (patches) {
        if (patches.length !== tokens.length) throw new Error(`${key}: ${patches.length} patches for ${tokens.length} tokens`);
        used.patches.add(key);
      }
      counts.words++;
      if (tokens.length > 1) counts.divided++;
      if (tokens.some(crasis)) counts.crasis++;
      return tokens.map((token, k): AgdtWord => {
        const patch = patches?.[k];
        if (patch) counts.patched++;
        const patched = { ...token, ...patch };
        if (untagged(patched)) throw new Error(`${key}: ${token.form} (GLAUx ${token.at}) has no lemma or tag and no patch`);
        if (garbled(patched)) {
          counts.garbled++;
          patched.lemma = surface;
        }
        const lemma = LEMMA_FIXES[patched.lemma] ?? patched.lemma;
        if (patched.lemma in LEMMA_FIXES) used.fixes.add(patched.lemma);
        counts.tokens++;
        countLemma(lemmaTokens, lemma);
        return { at: patched.at, form: patched.form, lemma, postag: patched.postag, relation: patched.relation };
      });
    });

    // 3. Analyses, pieces and rows: one row per section.
    const table = new AnalysisTable();
    const piece = (part: Part): Piece => {
      if (typeof part === "string") return part;
      const tokens = repaired[part]!;
      if (!tokens.length) return words[part]!.surface; // deleted by the editor, and not annotated
      const parts = tokens.length > 1 ? segments(words[part]!.surface, aligned[part]!.tokens) : [undefined];
      const ids = tokens.map((token, k) => table.add(analysis(token, parts[k])));
      return words[part]!.supplied ? [words[part]!.surface, ids, 1] : [words[part]!.surface, ids];
    };
    const notes: Record<string, string> = {};
    const rows = greek.map((section, s): Row => {
      const cite = `${section.chapter}.${section.section}`;
      const source = cuts[s]!.map((block, b): SourceUnit => {
        const unit: SourceUnit = block.kind === "prose"
          ? { key: `g-${cite}-${b}`, kind: "prose", lines: [block.text.map(piece)] }
          : { key: `g-${cite}-${b}`, kind: "stanza", lines: block.lines.map((line) => line.map(piece)) };
        if (block.kind === "verse") counts.verse++;
        return b === 0 && section.speaker ? { ...unit, speaker: section.speaker } : unit;
      });
      const other = english[s]!;
      const keys = other.notes.map((note, k) => {
        const key = `${history.noteKey}-${cite}-${k + 1}`;
        notes[key] = note;
        return key;
      });
      counts.notes += keys.length;
      const translation = other.blocks.map((block, b): TextUnit => {
        const unit: TextUnit = block.kind === "prose"
          ? { key: `${history.noteKey}-${cite}-${b}`, kind: "prose", lines: [block.text] }
          : { key: `${history.noteKey}-${cite}-${b}`, kind: "stanza", lines: block.lines };
        return {
          ...unit,
          ...(b === 0 && section.speaker && other.speaker ? { speaker: other.speaker } : {}),
          ...(b === other.blocks.length - 1 && keys.length ? { notes: keys } : {}),
        };
      });
      return { id: `${book}.${cite}`, sides: { grc: source, en: translation }, ...(section.paragraph ? {} : { continues: true }) };
    });
    works.push({ slug: info.slug, rows, analyses: table.list, notes });
  }

  const unused = (what: string, keys: readonly string[], seen: ReadonlySet<string>) => {
    const missing = keys.filter((key) => !seen.has(key));
    if (missing.length) throw new Error(`${history.id}: ${what} not used: ${missing.join(", ")}`);
  };
  unused("TEXT_FIXES", Object.keys(TEXT_FIXES), used.text);
  unused("VARIANTS", Object.keys(VARIANTS), used.variants);
  unused("TAG_PATCHES", Object.keys(TAG_PATCHES), used.patches);
  unused("LEMMA_FIXES", Object.keys(LEMMA_FIXES), used.fixes);
  unused("MISSING", Object.keys(MISSING), used.missing);
  unused("EXTRA", Object.keys(EXTRA), used.extra);
  unused("SECTION_NUMBERS", Object.keys(SECTION_NUMBERS), used.sections);
  return {
    works, lemmaTokens, noEntry: NO_ENTRY,
    summary: [`  ${works.length} books, ${works.reduce((n, w) => n + w.rows.length, 0)} sections, ${counts.verse} passages of verse; ` +
      `tokens: ${counts.tokens} in ${counts.words} printed words (${counts.divided} divided by GLAUx, ${counts.crasis} of them crases), ` +
      `${counts.patched} patched, ${counts.garbled} names lemmatized by their printed form, ${counts.deleted} deleted by the editor; ` +
      `${history.translator}'s notes: ${counts.notes}`],
  };
}

/**
 * A name whose lemma GLAUx garbled: it spelt the name's English transliteration in Greek letters (σολψγεια for
 * Σολύγεια, τηεριμενες for Θηριμένης). Such a lemma has no accent or breathing, which no name's lemma lacks; the word
 * then takes its printed form as lemma.
 */
const garbled = (token: AgdtWord): boolean => /^\p{Lu}/u.test(token.form) && !/[\u0300\u0301\u0313\u0314\u0342]/u.test(token.lemma.normalize("NFD"));

/** True when the token has no usable lemma or part of speech. */
const untagged = (token: AgdtWord): boolean => !token.lemma || token.postag[0] === "-" || token.postag[0] === "x";

/**
 * The English sections in the Greek's order: the same chapters and sections, numbered alike but for those listed in
 * SECTION_NUMBERS (and Herodotus's preface, which the English numbers "pr" and the Greek "0").
 */
function pairEnglish(english: Section<string>[], greek: readonly Section<Span[]>[], what: string,
  numbers: Readonly<Record<string, string>>, used: Set<string>): Section<string>[] {
  if (english.length !== greek.length) throw new Error(`${what}: ${greek.length} Greek sections, ${english.length} English`);
  return greek.map((g, s) => {
    const e = english[s]!;
    const at = `${what}.${g.chapter}.${g.section}`;
    const want = numbers[at] ?? (g.section === "0" ? "pr" : g.section);
    if (at in numbers) used.add(at);
    if (e.chapter !== g.chapter || e.section !== want) throw new Error(`${at}: the English has ${e.chapter}.${e.section} here`);
    if (!e.blocks.length) throw new Error(`${at}: no English`);
    return e;
  });
}
