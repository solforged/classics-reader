// Wiktionary's Latin inflection tables, from kaikki.org's extract of the English Wiktionary (one JSON object per entry
// per part of speech, 1.25 GB). The reader's build does not read the dump: it reads a small extract kept in the
// repository (corpora/aeneid/data/wiktionary.jsonl), which `extractWiktionary` makes by streaming the dump twice. The
// first pass keeps the entries spelt like a lemma of the text; the second the entries for the participles, gerundives
// and comparison forms those entries name (rumpō → rumpēns, ruptus, ruptūrus, rumpendus; bonus → melior, optimus),
// whose declensions are pages of their own.
//
// An entry keeps its word, part of speech, the tags every sense shares (comparative, participle …) and its table forms
// (the forms kaikki took from the declension or conjugation template, with their tags), plus the comparison forms of
// its head line. Placeholders ("-") and table metadata are left out.
import { formatEntries, parseEntries, scanKaikki, sortEntries } from "../../../scripts/core/kaikki";
import { fold } from "../spelling";

export interface WiktForm {
  form: string;
  tags: string[];
}

export interface WiktEntry {
  word: string;
  pos: string;
  /** Tags every sense has, e.g. ["comparative", "declension-3"]. */
  tags: string[];
  /** Forms from the inflection table. */
  forms: WiktForm[];
  /** Comparative and superlative forms the head line names (bonus: melior, optimus, optumus). */
  head?: WiktForm[];
}

interface RawEntry {
  word?: string;
  pos?: string;
  lang_code?: string;
  senses?: { tags?: string[] }[];
  forms?: { form: string; tags?: string[]; source?: string }[];
}

/** Parts of speech whose entries can carry a table the reader uses. */
const POS = new Set(["noun", "name", "adj", "verb", "pron", "det", "num", "participle"]);
const META = new Set(["table-tags", "inflection-template", "canonical"]);
/** kaikki's sources for forms read from an inflection table; head-line forms have none. */
const TABLE = new Set(["declension", "conjugation", "inflection"]);

/** The fields the reader uses, or undefined for an entry without a table. */
export function trimEntry(raw: RawEntry): WiktEntry | undefined {
  if (!raw.word || !raw.pos || !POS.has(raw.pos) || raw.lang_code !== "la") return undefined;
  const forms: WiktForm[] = [];
  const head: WiktForm[] = [];
  for (const form of raw.forms ?? []) {
    const tags = form.tags ?? [];
    if (!form.form || form.form === "-" || tags.some((tag) => META.has(tag))) continue;
    if (form.source && TABLE.has(form.source)) forms.push({ form: form.form, tags });
    else if (!form.source && (tags.includes("comparative") || tags.includes("superlative"))) {
      head.push({ form: form.form, tags });
    }
  }
  if (!forms.length) return undefined;
  const senses = raw.senses ?? [];
  const tags = senses.length ? (senses[0]!.tags ?? []).filter((tag) => senses.every((sense) => sense.tags?.includes(tag))) : [];
  return { word: raw.word, pos: raw.pos, tags: [...new Set(tags)].sort(), forms, ...(head.length ? { head } : {}) };
}

/** Citation forms an entry's table names whose declensions are entries of their own. */
export function namedForms(entry: WiktEntry): string[] {
  const named = entry.forms.filter(({ tags }) => tags.includes("participle") && !tags.includes("potential")
    && (tags.includes("present") || tags.includes("perfect") || tags.includes("future")));
  return [...named, ...entry.head ?? []].map(({ form }) => form).filter((form) => !form.includes(" "));
}

/** The extract for these lemmas (any spelling fold() accepts), in dump order within each word. */
export async function extractWiktionary(dumpPath: string, lemmas: Iterable<string>): Promise<WiktEntry[]> {
  const keys = new Set([...lemmas].map(fold));
  const entries: WiktEntry[] = [];
  for await (const raw of scanKaikki<RawEntry>(dumpPath, "Latin", fold, keys)) {
    const entry = trimEntry(raw);
    if (entry) entries.push(entry);
  }
  const named = new Set(entries.flatMap(namedForms).map(fold).filter((key) => !keys.has(key)));
  for await (const raw of scanKaikki<RawEntry>(dumpPath, "Latin", fold, named)) {
    const entry = trimEntry(raw);
    if (entry && (entry.pos === "verb" || entry.pos === "adj" || entry.pos === "participle")) entries.push(entry);
  }
  return sortEntries(entries);
}

export const formatExtract = (entries: readonly WiktEntry[]): string => formatEntries(entries);
export const parseExtract = (text: string): WiktEntry[] => parseEntries<WiktEntry>(text);
