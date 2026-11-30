// Fetch, tag and build steps of a Russian reader made from pinned Wikisource pages, one page per work. Shared by the
// Tkachev and Klyuchevsky readers, whose fetch.ts, tools/tag.ts and build.ts call these with their own config.
//
// Per reader, under corpora/<id>/data/:
//   conllu/<slug>.conllu  UDPipe 2 tagging of the work's paragraphs (tools/tag.ts), pinned in sources.ts
//   en/<slug>.tsv         the English: headings keyed h1, h2, … and rows keyed by their number in the work
//   notes.tsv             `<slug>:fn<k>`, the author's k-th footnote in the work, in English; `<slug>:<row>`, a
//                         translator's note on that row
//   wiktionary.jsonl      kaikki.org's Russian entries for the lemmas (`fetch.ts --kaikki`), pinned in sources.ts
// Paragraphs over 140 words are cut at sentence ends into rows (marked `continues`, see ../../mikhailovsky/lib/chunks.ts).
//
// To add a work: pin its page (`&oldid=…&action=raw`) in sources.ts and run fetch; list it in corpus.ts (with `fixes`
// for slips the text shows) and site.ts; run tools/tag.ts <slug> and pin the CoNLL-U; write en/<slug>.tsv and any
// notes; run `fetch.ts --kaikki` and pin the new extract; then build. The build names whatever is missing.
import { join } from "node:path";
import { pack } from "../../../packs/rus";
import { AnalysisTable } from "../../../scripts/core/analyses";
import { cacheDir, fetchPinned, keepWiktionary } from "../../../scripts/core/fetch";
import { Concordance, Outputs, statsLine } from "../../../scripts/core/outputs";
import type { Piece, Row, SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import { Wiktionary } from "../../../scripts/core/wiktionary";
import type { Article, DictHit } from "../../../src/lib/dict";
import { parseMorph } from "../../../src/lib/morph";
import type { ReaderSite } from "../../../src/sites/types";
import { chunkSection } from "../../mikhailovsky/lib/chunks";
import { parseConlluUnit, type Sentence } from "../../mikhailovsky/lib/conllu";
import { tagParagraphs } from "../../mikhailovsky/lib/udpipe";
import { paragraphsOf, parseWikisource, type WikiText } from "./wikisource";

export const UDPIPE_MODEL = "russian-syntagrus-ud-2.17-251125";
const KAIKKI_URL = "https://kaikki.org/dictionary/Russian/kaikki.org-dictionary-Russian.jsonl";

export interface GlossaryItem {
  /** Stressed headword. */
  head: string;
  pos: string;
  gloss: string;
}

export interface WikisourceWork {
  slug: string;
  /** Cache file of the pinned page (a key of `sources`). */
  source: string;
  /** Exact corrections of transcription slips, [wrong, right] (see parseWikisource). */
  fixes?: readonly (readonly [string, string])[];
}

export interface WikisourceReader {
  site: ReaderSite;
  /** The reader's corpus directory (corpora/<id>). */
  dir: string;
  works: readonly WikisourceWork[];
  /** Cache path → [URL, SHA-256]. */
  sources: Readonly<Record<string, readonly [string, string]>>;
  /** Work slug → SHA-256 of data/conllu/<slug>.conllu. */
  conllu: Readonly<Record<string, string>>;
  /** SHA-256 of data/wiktionary.jsonl. */
  wiktionary: string;
  glossary: readonly GlossaryItem[];
  /** UDPipe lemma → the lemma meant, where SynTagRus lemmatizes a word wrongly. */
  lemmaAliases?: Readonly<Record<string, string>>;
  /** Minimum share of common Russian words (not names or foreign words) with a dictionary entry. */
  minCoverage: number;
  /** Notes HTML for the author's footnotes and the translator's, by kind. */
  noteHtml?: (en: string, kind: "author" | "translator") => string;
}

const sha256 = (bytes: Uint8Array | string): string => new Bun.CryptoHasher("sha256").update(bytes).digest("hex");

async function readPinned(path: string, expected: string, label: string): Promise<string> {
  const bytes = await Bun.file(path).bytes();
  const actual = sha256(bytes);
  if (actual !== expected) throw new Error(`${label}: SHA-256 ${actual}, expected ${expected}`);
  return new TextDecoder().decode(bytes);
}

const esc = (s: string): string => s.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

export function parseTsvMap(text: string, label: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const tab = line.indexOf("\t");
    if (tab <= 0) throw new Error(`${label}: malformed TSV line ${JSON.stringify(line.slice(0, 60))}`);
    const key = line.slice(0, tab);
    if (map.has(key)) throw new Error(`${label}: duplicate key "${key}"`);
    map.set(key, line.slice(tab + 1));
  }
  return map;
}

/** A work's page from the cache, checked against its pin and parsed. */
export async function loadWork(reader: WikisourceReader, work: WikisourceWork): Promise<WikiText> {
  const pin = reader.sources[work.source];
  if (!pin) throw new Error(`${work.slug}: no pinned source ${work.source}`);
  const raw = await readPinned(join(cacheDir(reader.site.id), work.source), pin[1], work.source);
  return parseWikisource(raw, work.fixes);
}

async function loadConllu(reader: WikisourceReader, slug: string) {
  const sha = reader.conllu[slug];
  if (!sha) throw new Error(`${slug}: no pinned CoNLL-U (tag it with tools/tag.ts)`);
  return parseConlluUnit(await readPinned(join(reader.dir, "data", "conllu", `${slug}.conllu`), sha, `data/conllu/${slug}.conllu`), slug);
}

/** fetch.ts: downloads the pinned pages and checks the vendored data; `--kaikki` rewrites the Wiktionary extract. */
export async function fetchReader(reader: WikisourceReader, argv: readonly string[]): Promise<void> {
  const force = argv.includes("--force");
  await fetchPinned({ reader: reader.site.id, sources: reader.sources }, force);
  for (const work of reader.works) {
    await loadWork(reader, work);
    await loadConllu(reader, work.slug);
    console.log(`checked corpora/${reader.site.id}/data/conllu/${work.slug}.conllu`);
  }
  await keepWiktionary({
    reader: reader.site.id,
    path: join(reader.dir, "data", "wiktionary.jsonl"),
    sha: reader.wiktionary,
    url: KAIKKI_URL,
    language: "Russian",
    fold: pack.fold,
    keys: async () => {
      const keys = new Set<string>();
      for (const work of reader.works) {
        for (const par of await loadConllu(reader, work.slug)) {
          for (const sent of par.sentences) {
            for (const surf of sent.surfaces) for (const w of surf.words) keys.add(pack.fold(w.lemma));
          }
        }
      }
      for (const lemma of Object.values(reader.lemmaAliases ?? {})) keys.add(pack.fold(lemma));
      return keys;
    },
  }, argv.includes("--kaikki"), force);
}

/** tools/tag.ts: tags the named works (all, without names) and writes their CoNLL-U for pinning. */
export async function tagReader(reader: WikisourceReader, slugs: readonly string[]): Promise<void> {
  const chosen = slugs.length ? slugs : reader.works.map((w) => w.slug);
  for (const slug of chosen) {
    const work = reader.works.find((w) => w.slug === slug);
    if (!work) throw new Error(`unknown work "${slug}"; expected one of ${reader.works.map((w) => w.slug).join(", ")}`);
    const pars = paragraphsOf(await loadWork(reader, work));
    const { conllu, sentences } = await tagParagraphs(slug, pars, UDPIPE_MODEL);
    await Bun.write(join(reader.dir, "data", "conllu", `${slug}.conllu`), conllu);
    console.log(`wrote data/conllu/${slug}.conllu (${pars.length} pars, ${sentences} sentences) SHA-256 ${sha256(conllu)}`);
  }
}

function buildGlossary(items: readonly GlossaryItem[]): Map<string, { article: Article; gloss: string }> {
  const map = new Map<string, { article: Article; gloss: string }>();
  for (const item of items) {
    const key = pack.fold(item.head);
    if (map.has(key)) throw new Error(`glossary: duplicate headword ${item.head}`);
    map.set(key, {
      article: { head: item.head, sections: [{ label: `<i>${item.pos}</i> `, senses: [{ gloss: item.gloss }] }] },
      gloss: item.gloss,
    });
  }
  return map;
}

/** build.ts: writes generated/<id>/. */
export async function buildReader(reader: WikisourceReader): Promise<void> {
  const data = join(reader.dir, "data");
  const wiktText = await readPinned(join(data, "wiktionary.jsonl"), reader.wiktionary, "data/wiktionary.jsonl");
  const wikt = new Wiktionary(wiktText, { fold: pack.fold, lemmasOnly: true });
  const wiktFallback = new Wiktionary(wiktText, { fold: pack.fold });
  const glossary = buildGlossary(reader.glossary);
  const aliases = reader.lemmaAliases ?? {};
  const noteHtml = reader.noteHtml ?? ((en: string) => `<p>${esc(en)}</p>`);
  const notes = parseTsvMap(await Bun.file(join(data, "notes.tsv")).text(), "data/notes.tsv");
  const usedNotes = new Set<string>();

  const lemmas = new Map<string, { lemma: string; name: boolean; foreign: boolean; tokens: number }>();
  const labelled = new Set<string>();

  function buildPieces(sentences: readonly Sentence[], table: AnalysisTable): Piece[] {
    const pieces: Piece[] = [];
    for (let s = 0; s < sentences.length; s++) {
      if (s > 0) pieces.push(" ");
      const surfaces = sentences[s]!.surfaces;
      for (let i = 0; i < surfaces.length; i++) {
        const surf = surfaces[i]!;
        if (!surf.words.length) {
          pieces.push(surf.form);
        } else {
          const ids = surf.words.map((w) => {
            const lemma = aliases[w.lemma] ?? w.lemma;
            if (!labelled.has(w.morph)) {
              pack.describeMorph(w.morph);
              labelled.add(w.morph);
            }
            const key = pack.fold(lemma);
            const { upos, feats } = parseMorph(w.morph);
            const isName = upos === "PROPN";
            const isForeign = upos === "X" || feats.Foreign?.includes("Yes") || !/[а-яё]/iu.test(lemma);
            const cur = lemmas.get(key);
            if (cur) {
              cur.tokens++;
              cur.name &&= isName;
              cur.foreign &&= isForeign;
            } else {
              lemmas.set(key, { lemma, name: isName, foreign: isForeign, tokens: 1 });
            }
            return table.add([lemma, w.morph, "e"]);
          });
          pieces.push([surf.form, ids]);
        }
        if (i < surfaces.length - 1 && surf.spaceAfter) pieces.push(" ");
      }
    }
    return pieces.reduce<Piece[]>((out, piece) => {
      if (typeof piece === "string" && typeof out.at(-1) === "string") out[out.length - 1] += piece;
      else out.push(piece);
      return out;
    }, []);
  }

  const works: Work[] = [];
  for (const plan of reader.works) {
    if (!reader.site.works.some((w) => w.slug === plan.slug)) throw new Error(`${plan.slug}: not in site.ts`);
    const text = await loadWork(reader, plan);
    const conllu = await loadConllu(reader, plan.slug);
    const pars = paragraphsOf(text);
    if (conllu.length !== pars.length) throw new Error(`${plan.slug}: CoNLL-U has ${conllu.length} paragraphs, the page ${pars.length}`);
    for (let i = 0; i < pars.length; i++) {
      if (conllu[i]!.par !== pars[i]!.n || conllu[i]!.text !== pars[i]!.text) {
        throw new Error(`${plan.slug} par ${pars[i]!.n}: CoNLL-U text differs from the page (retag it)`);
      }
    }
    const chunks = chunkSection(conllu);
    const enLabel = `data/en/${plan.slug}.tsv`;
    const en = parseTsvMap(await Bun.file(join(data, "en", `${plan.slug}.tsv`)).text(), enLabel);
    const expected = new Set<string>();
    const english = (key: string, what: string): string => {
      const value = en.get(key);
      if (!value) throw new Error(`${enLabel}: missing ${what} ${key}`);
      expected.add(key);
      return value;
    };

    const table = new AnalysisTable();
    const rows: Row[] = [];
    const workNotes: Record<string, string> = {};
    let heads = 0;
    let footnotes = 0;
    for (const block of text.blocks) {
      if (block.kind === "head") {
        const id = `h${++heads}`;
        rows.push({
          id,
          sides: {
            ru: [{ key: `ru-${id}`, kind: "head", lines: [[block.text]] } satisfies SourceUnit],
            en: [{ key: `en-${id}`, kind: "head", lines: [english(id, "heading")] } satisfies TextUnit],
          },
        });
        continue;
      }
      // The paragraph's rows, and where each starts in its text (sentences are joined by one space).
      const parRows = chunks.filter((c) => c.origPar === block.n);
      let start = 0;
      const spans = parRows.map((c) => {
        const span = { row: c, start, end: start + c.text.length };
        start = span.end + 1;
        return span;
      });
      if (start - 1 !== block.text.length) throw new Error(`${plan.slug} par ${block.n}: rows do not cover the paragraph`);
      for (const { row, start: from, end } of spans) {
        const noteKeys: string[] = [];
        for (const fn of block.notes) {
          if (fn.at < from || fn.at > end || (fn.at === from && from > 0)) continue;
          const key = `${plan.slug}:fn${++footnotes}`;
          const enNote = notes.get(key);
          if (!enNote) throw new Error(`data/notes.tsv: missing ${key}, the author's note “${fn.text.slice(0, 60)}…”`);
          usedNotes.add(key);
          const nid = `fn${footnotes}`;
          workNotes[nid] = noteHtml(enNote, "author");
          noteKeys.push(nid);
        }
        const trKey = `${plan.slug}:${row.id}`;
        const trNote = notes.get(trKey);
        if (trNote) {
          usedNotes.add(trKey);
          const nid = `n${row.id}`;
          workNotes[nid] = noteHtml(trNote, "translator");
          noteKeys.push(nid);
        }
        rows.push({
          id: row.id,
          ...(row.continues ? { continues: true as const } : {}),
          sides: {
            ru: [{ key: `ru-${row.id}`, kind: "prose", lines: [buildPieces(row.sentences, table)] } satisfies SourceUnit],
            en: [{
              key: `en-${row.id}`,
              kind: "prose",
              lines: [english(row.id, "row")],
              ...(noteKeys.length ? { notes: noteKeys } : {}),
            } satisfies TextUnit],
          },
        });
      }
    }
    const footnoteCount = text.blocks.reduce((n, b) => n + (b.kind === "par" ? b.notes.length : 0), 0);
    if (footnotes !== footnoteCount) throw new Error(`${plan.slug}: placed ${footnotes} of ${footnoteCount} footnotes`);
    const extra = [...en.keys()].filter((k) => !expected.has(k));
    if (extra.length) throw new Error(`${enLabel}: keys not in the work: ${extra.join(", ")}`);
    works.push({ slug: plan.slug, rows, analyses: table.list, notes: workNotes });
  }
  const unused = [...notes.keys()].filter((k) => !usedNotes.has(k));
  if (unused.length) throw new Error(`data/notes.tsv: notes for no row: ${unused.join(", ")}`);

  const records = new Map<string, DictHit>();
  const coverage = { wikt: 0, glossary: 0, none: 0 };
  const missing = new Map<string, number>();
  for (const [key, { lemma, name, foreign, tokens }] of lemmas) {
    const wiktHit = wikt.article(key, name) ?? wiktFallback.article(key, name);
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
  const concordance = new Concordance(reader.site.sides, { markPosition: true });
  for (const work of works) await outputs.writeWork(work);
  for (const work of works) console.log(statsLine(work.slug, work.rows.length, concordance.addWork(work.slug, work.rows, work.analyses)));
  await outputs.writeShards("lex", records);
  await concordance.write(outputs, (lemma, morph) => {
    const key = pack.fold(lemma);
    const upos = parseMorph(morph).upos;
    const name = upos === "PROPN";
    return glossary.get(key)?.gloss || wikt.gloss(key, name, upos) || wiktFallback.gloss(key, name, upos);
  });

  const pct = (n: number) => `${((100 * n) / counted).toFixed(2)}%`;
  console.log(
    `common words ${counted}: Wiktionary ${coverage.wikt} (${pct(coverage.wikt)}), `
    + `glossary only ${coverage.glossary} (${pct(coverage.glossary)}), `
    + `missing ${coverage.none} (${pct(coverage.none)})${topMissing.length ? `: ${topMissing.slice(0, 30).join(", ")}` : ""}`,
  );
  console.log(`lemmas ${lemmas.size}, dictionary records ${records.size}, labelled morphologies ${labelled.size}`);
}
