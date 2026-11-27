// Builds Homer's works for the Ancient Greek reader (corpora/greek/build.ts): Iliad 1 and Odyssey 1.
// Perseus's Greek is the text; each printed word takes the Ancient Greek Dependency Treebank's annotation of the same
// word (alignment.ts). Rows are the Loeb pages of Murray's English (Perseus's "cards"), which name the Greek line
// they open at and begin at sentence starts; within a row the Greek runs in Allen's paragraphs.
import { readAgdt, type AgdtWord } from "../../../packs/grc/build/agdt";
import { AnalysisTable } from "../../../scripts/core/analyses";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import { analysis, cached, countLemma, type CollectionBuild } from "../common";
import { alignLines, segments, type AlignedWord } from "./alignment";
import { LEMMA_FIXES, NO_ENTRY, TAG_PATCHES, untagged } from "./annotation";
import { parseEnglish, parseGreek, type EnglishCard } from "./lib/perseus";
import { homer } from "./site";

const BOOK = 1;

interface BookSource {
  slug: string;
  /** The abbreviation the exception tables use for the poem. */
  poem: string;
  agdt: string;
  greek: string;
  english: string;
  /** Murray's Iliad file breaks paragraphs with a new line; the Odyssey file wraps its lines. */
  newlines: "paragraphs" | "spaces";
}
const BOOKS: readonly BookSource[] = [
  { slug: "iliad-1", poem: "Il.", agdt: "agdt-iliad.xml", greek: "iliad-greek.xml", english: "iliad-murray.xml", newlines: "paragraphs" },
  { slug: "odyssey-1", poem: "Od.", agdt: "agdt-odyssey.xml", greek: "odyssey-greek.xml", english: "odyssey-murray.xml", newlines: "spaces" },
];
const read = cached("homer");

/** Marks that stray into AGDT lemmas: a breathing or reversed comma opening the word, a homograph number closing it. */
const cleanLemma = (lemma: string): string => lemma.replace(/^[\u0313\u0314\u02bd\u02bc\u1fbf\u1ffe\u2018\u2019']+/u, "").replace(/\d+$/u, "").trim();

/** The lemmas of the books read: AGDT's, with the build's repairs (annotation.ts); the Wiktionary extract's lemmas. */
export async function lemmas(): Promise<Set<string>> {
  const out = new Set<string>([...Object.values(LEMMA_FIXES),
    ...Object.values(TAG_PATCHES).flat().flatMap((patch) => (patch?.lemma ? [patch.lemma] : []))]);
  for (const { agdt } of BOOKS) for (const { lemma } of readAgdt(await read(agdt), BOOK)) if (lemma) out.add(lemma);
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// 1. The printed words of each book with their tokens, repaired where AGDT is incomplete.

interface Line {
  n: number;
  text: string;
  words: AlignedWord[];
}
interface BookData {
  source: BookSource;
  lines: Line[];
  cards: number[];
  paragraphs: Set<number>;
  english: EnglishCard[];
}

/** Builds the books: their works, and the tokens of each lemma. */
export async function build(): Promise<CollectionBuild> {
  const usedPatches = new Set<string>();
  const usedFixes = new Set<string>();
  const counts = { tokens: 0, words: 0, divided: 0, patched: 0 };
  const lemmaTokens = new Map<string, number>();

  const books: BookData[] = [];
  for (const source of BOOKS) {
    const tokens = readAgdt(await read(source.agdt), BOOK);
    const text = parseGreek(await read(source.greek), BOOK);
    const english = parseEnglish(await read(source.english), BOOK, source.newlines);
    if (english.map((card) => card.start).join() !== text.cards.join()) {
      throw new Error(`${source.slug}: Murray's pages (${english.map((c) => c.start).join()}) differ from the Greek's (${text.cards.join()})`);
    }
    const aligned = alignLines(text.lines, tokens, source.slug);
    const lines = text.lines.map((line, i): Line => ({
      n: line.n,
      text: line.text,
      words: aligned[i]!.map((word) => {
        const key = `${source.poem} ${BOOK}.${line.n} ${word.surface}`;
        const patches = TAG_PATCHES[key];
        if (patches) {
          if (patches.length !== word.tokens.length) throw new Error(`${key}: ${patches.length} patches for ${word.tokens.length} tokens`);
          usedPatches.add(key);
        }
        counts.words++;
        if (word.tokens.length > 1) counts.divided++;
        return {
          surface: word.surface,
          tokens: word.tokens.map((token, k): AgdtWord => {
            const patch = patches?.[k];
            if (patch) counts.patched++;
            const patched = { ...token, ...patch };
            if (untagged(patched)) throw new Error(`${key}: ${token.form} (AGDT ${token.at}) has no lemma or tag and no patch`);
            const lemma = cleanLemma(patched.lemma);
            if (lemma in LEMMA_FIXES) usedFixes.add(lemma);
            counts.tokens++;
            countLemma(lemmaTokens, LEMMA_FIXES[lemma] ?? lemma);
            return { ...patched, lemma: LEMMA_FIXES[lemma] ?? lemma };
          }),
        };
      }),
    }));
    books.push({
      source, lines, cards: text.cards, english,
      paragraphs: new Set(text.lines.filter((line) => line.paragraph).map((line) => line.n)),
    });
  }
  const unusedPatches = Object.keys(TAG_PATCHES).filter((key) => !usedPatches.has(key));
  if (unusedPatches.length) throw new Error(`TAG_PATCHES not found in the text: ${unusedPatches.join(", ")}`);
  const unusedFixes = Object.keys(LEMMA_FIXES).filter((lemma) => !usedFixes.has(lemma));
  if (unusedFixes.length) throw new Error(`LEMMA_FIXES not found in the annotation: ${unusedFixes.join(", ")}`);

  // 2. Analyses, pieces and rows.
  const works: Work[] = [];
  const summary: string[] = [];
  for (const { source, lines, cards, paragraphs, english } of books) {
    const table = new AnalysisTable();
    const pieces = lines.map((line): Piece[] => {
      let next = 0;
      return line.text.split(/([\p{L}\p{M}]+)/u).filter(Boolean)
        .map((part) => (/^[\p{L}\p{M}]/u.test(part) ? [part, wordIds(line.words[next++]!, table)] : part));
    });
    const rows: Row[] = cards.map((start, i) => {
      const end = (cards[i + 1] ?? lines.length + 1) - 1;
      const units: SourceUnit[] = [];
      for (let n = start; n <= end; n++) {
        if (!units.length || paragraphs.has(n)) units.push({ key: `hg-${n}`, kind: "stanza", firstLine: n, lines: [] });
        units.at(-1)!.lines.push(pieces[n - 1]!);
      }
      const page = english[i]!;
      const translation: TextUnit[] = page.paragraphs.map((text, p) => ({ key: `mu-${start}-${p}`, kind: "prose", lines: [text] }));
      return { id: `${BOOK}.${start}`, sides: { grc: units, en: translation } };
    });
    works.push({ slug: source.slug, rows, analyses: table.list, notes: {} });
    summary.push(`  ${source.slug}: ${lines.length} lines in ${rows.length} pages and ${units(rows)} Greek paragraphs; ` +
      `Murray ${english.reduce((n, c) => n + c.paragraphs.length, 0)} paragraphs`);
  }
  if (homer.works.map((w) => w.slug).join() !== works.map((w) => w.slug).join()) throw new Error("Homer lists other works than the books built");
  summary.push(`  tokens: ${counts.tokens} in ${counts.words} printed words (${counts.divided} divided by AGDT: one analysis per part), ${counts.patched} patched`);
  return { works, lemmaTokens, noEntry: NO_ENTRY, summary };
}

/**
 * A printed word's analyses: one for each token. A word that AGDT divides (οὐδέ as οὐ + δέ) has one analysis for each
 * of its parts, named by the part's letters.
 */
function wordIds(word: AlignedWord, table: AnalysisTable): number[] {
  const { surface, tokens } = word;
  if (tokens.length === 1) return [table.add(analysis(tokens[0]!))];
  const parts = segments(surface, tokens);
  return tokens.map((token, i) => table.add(analysis(token, parts[i])));
}

function units(rows: readonly Row[]): number {
  return rows.reduce((n, row) => n + (row.sides.grc?.length ?? 0), 0);
}
