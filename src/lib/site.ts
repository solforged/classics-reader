// Build-time access to the active site's works, lexicon and shards (generated/<site>/, scripts/core/outputs.ts).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { LemmaStat, Work } from "../../scripts/core/types";
import { lang, shardOf } from "../lang";
import { site } from "../sites";
import type { WorkInfo } from "../sites/types";
import type { DictHit } from "./dict";
import { parseMorph } from "./morph";
import { selectParadigm, type Paradigm } from "./paradigm";

export { site, type LemmaStat, type WorkInfo };
export const WORKS = site.works;
export const GROUPS = site.groups;
export const COLLECTIONS = site.collections;
export const collectionById = new Map(COLLECTIONS.map((c) => [c.id, c]));
/** Collections get pages of their own only when a site has several; otherwise the home page lists the works. */
export const COLLECTION_PAGES = COLLECTIONS.length > 1;

for (const w of WORKS) {
  if (!collectionById.has(w.collection)) throw new Error(`${w.slug}: unknown collection ${w.collection}`);
  if (collectionById.has(w.slug)) throw new Error(`collection id ${w.slug} is also a work slug`);
}

/** Works in a collection, in site order. */
export const worksIn = (collection: string): WorkInfo[] => WORKS.filter((w) => w.collection === collection);

/** Home-page groups in the collections before this one: group numbering runs on from one collection to the next. */
export function groupsBefore(collection: string): number {
  const earlier = COLLECTIONS.slice(0, COLLECTIONS.findIndex((c) => c.id === collection));
  return earlier.reduce((n, c) => n + GROUPS.filter((g) => worksIn(c.id).some((w) => w.group === g)).length, 0);
}

const DATA = join(process.cwd(), "generated", site.id, "data");
const PUBLIC = join(process.cwd(), "generated", site.id, "public");
const readJson = <T,>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T;

const works = new Map<string, Work>();
export function loadWork(slug: string): Work {
  let w = works.get(slug);
  if (!w) {
    try {
      w = readJson<Work>(join(DATA, "works", `${slug}.json`));
    } catch {
      throw new Error(`no data for ${slug}; run the ${site.id} data build`);
    }
    works.set(slug, w);
  }
  return w;
}

export const workBySlug = new Map(WORKS.map((w) => [w.slug, w]));

export const LEXICON = readJson<LemmaStat[]>(join(DATA, "lexicon.json"));

/** URL slugs for lemma pages: lowercase, unique even on case-insensitive file systems. */
export const lemmaSlugs = (() => {
  const map = new Map<LemmaStat, string>();
  const taken = new Set<string>();
  // Reserve every existing lemma URL before assigning class-suffixed homographs.
  const ordered = [...LEXICON.filter((l) => !l.homograph), ...LEXICON.filter((l) => l.homograph)];
  for (const stat of ordered) {
    // Unassigned and control characters (a stray U+FFDE in one DCS lemma) cannot be file names.
    const base = stat.lemma.normalize("NFC").toLowerCase().replace(/[\p{Cn}\p{Cc}\p{Co}\p{Cs}]/gu, "")
      .replace(/[\s/?#%\\]+/g, "-") + (stat.homograph ? `-${stat.homograph.toLowerCase()}` : "");
    let slug = base;
    for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;
    taken.add(slug);
    map.set(stat, slug);
  }
  return map;
})();

const lemmaPages = new Map<string, { slug: string; count: number }>();
for (const stat of LEXICON) {
  for (const upos of stat.classes ?? [""]) {
    lemmaPages.set(`${stat.lemma}\t${upos}`, { slug: lemmaSlugs.get(stat)!, count: stat.count });
  }
}

/** The reading's homograph page, or the unchanged lemma page when it is not split. */
export function lemmaPage(lemma: string, morph: string): { slug: string; count: number } | undefined {
  return lemmaPages.get(`${lemma}\t${parseMorph(morph).upos}`) ?? lemmaPages.get(`${lemma}\t`);
}

export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");

const shards = new Map<string, Record<string, DictHit>>();
/** Dictionary entries for a lemma, read from the shards the word panel fetches. */
export function dictionaryEntry(lemma: string): DictHit | undefined {
  const key = lang.fold(lemma);
  const shard = shardOf(key, "lex");
  let data = shards.get(shard);
  if (!data) {
    try {
      data = readJson<Record<string, DictHit>>(join(PUBLIC, "lex", `${shard}.json`));
    } catch {
      data = {}; // no corpus lemma with a dictionary entry starts with this letter
    }
    shards.set(shard, data);
  }
  return Object.hasOwn(data, key) ? data[key] : undefined;
}

const paradigmShards = new Map<string, Record<string, Paradigm[]>>();
/** Inflection tables from the same shards fetched by the word panel. */
export function paradigms(lemma: string): Paradigm[] {
  const key = lang.fold(lemma);
  const shard = shardOf(key, "para");
  let data = paradigmShards.get(shard);
  if (!data) {
    try {
      data = readJson<Record<string, Paradigm[]>>(join(PUBLIC, "para", `${shard}.json`));
    } catch {
      data = {};
    }
    paradigmShards.set(shard, data);
  }
  const records = Object.hasOwn(data, key) ? data[key]! : [];
  const exact = records.filter((record) => record.lemma === lemma);
  return exact.length ? exact : records;
}

/** Proper-noun lemmas in this reader's lexicon (Navigation Plan Phase 5: Names). */
export const PROPER_NOUNS = LEXICON.filter((stat) => parseMorph(stat.morph).upos === "PROPN");
export const HAS_NAMES = PROPER_NOUNS.length > 0;

export interface GrammarClass {
  id: string;
  label: string;
  model: { lemma: string; slug: string; paradigm: Paradigm };
  lemmas: { lemma: string; slug: string; count: number }[];
}

export interface GrammarSection {
  kind: string;
  heading: string;
  classes: GrammarClass[];
}

const slugifyClass = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "class";

/**
 * Groups corpus lemmas with inflection tables by `(Paradigm.kind, inflection class)` and selects one complete
 * model table per class (preferring rich non-proper-noun paradigms with high corpus frequency).
 */
export function grammarSections(): GrammarSection[] {
  const tableSet = lang.tables;
  if (!tableSet) return [];

  interface Bucket {
    kind: string;
    label: string;
    model?: { lemma: string; slug: string; paradigm: Paradigm; score: number };
    lemmas: { lemma: string; slug: string; count: number }[];
  }
  const byKind = new Map<string, Map<string, Bucket>>();

  for (const stat of LEXICON) {
    const kind = tableSet.kind(stat.morph, stat.lemma);
    if (!kind) continue;
    const paradigm = selectParadigm(paradigms(stat.lemma), stat.lemma, kind);
    if (!paradigm) continue;

    const parsed = parseMorph(stat.morph);
    let label = paradigm.label?.trim() ?? "";
    if (!label && parsed.feats.InflClass?.length === 1) {
      const inflProps = lang.describeMorph(`${parsed.upos} InflClass=${parsed.feats.InflClass[0]}`).props;
      label = inflProps[0] ?? "";
    }

    let kindMap = byKind.get(paradigm.kind);
    if (!kindMap) byKind.set(paradigm.kind, kindMap = new Map());
    let bucket = kindMap.get(label);
    if (!bucket) {
      bucket = { kind: paradigm.kind, label, lemmas: [] };
      kindMap.set(label, bucket);
    }
    const slug = lemmaSlugs.get(stat)!;
    bucket.lemmas.push({ lemma: stat.lemma, slug, count: stat.count });

    const filledCells = Object.values(paradigm.cells).filter((forms) => forms.length > 0).length;
    if (filledCells > 0) {
      const isProper = parsed.upos === "PROPN";
      // Prefer complete tables over sparse ones, common words over proper nouns, and frequent lemmas as models.
      const score = filledCells * 1000 + (isProper ? 0 : 500) + Math.min(stat.count, 400);
      if (!bucket.model || score > bucket.model.score) {
        bucket.model = { lemma: stat.lemma, slug, paradigm, score };
      }
    }
  }

  const sections: GrammarSection[] = [];
  const usedIds = new Set<string>();
  for (const [kind, kindMap] of byKind) {
    const classes: GrammarClass[] = [];
    const buckets = [...kindMap.values()]
      .filter((b): b is Bucket & { model: NonNullable<Bucket["model"]> } => Boolean(b.model))
      .sort((a, b) => {
        // Put labelled classes ahead of the unlabelled remainder, then order by number of corpus lemmas.
        if (Boolean(a.label) !== Boolean(b.label)) return a.label ? -1 : 1;
        return b.lemmas.length - a.lemmas.length || a.label.localeCompare(b.label);
      });
    for (const b of buckets) {
      const baseId = slugifyClass(`${kind}-${b.label || "other"}`);
      let id = baseId;
      for (let i = 2; usedIds.has(id); i++) id = `${baseId}-${i}`;
      usedIds.add(id);
      classes.push({
        id,
        label: b.label,
        model: { lemma: b.model.lemma, slug: b.model.slug, paradigm: b.model.paradigm },
        lemmas: b.lemmas,
      });
    }
    if (classes.length) {
      sections.push({ kind, heading: tableSet.heading(kind), classes });
    }
  }
  return sections;
}

/** Whether the reader has a grammar page: its pack draws tables and some lemma has one (the Vulgate's have none). */
export const HAS_GRAMMAR = grammarSections().length > 0;
