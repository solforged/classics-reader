// Per-reader localStorage helpers for Navigation Plan Phase 6 ("Your reading"):
//   <id>-bookmarks  saved passage citations with timestamps
//   <id>-progress   furthest row index and total row count per work
//   <id>-words      saved lemmas (with page slug and word class) + CSV export
// All reads tolerate missing, cleared, or malformed storage without throwing.

export interface BookmarkEntry {
  slug: string;
  row: string;
  at: number;
}

export interface WorkProgressEntry {
  furthest: number;
  total: number;
  row?: string;
  at: number;
}

export interface SavedWordEntry {
  lemma: string;
  slug: string;
  pos?: string;
  at: number;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const defaultStorage = (): StorageLike | undefined =>
  typeof localStorage !== "undefined" ? localStorage : undefined;

function readJson<T>(storage: StorageLike | undefined, key: string, fallback: T): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(storage: StorageLike | undefined, key: string, value: unknown): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

export const bookmarksKey = (reader: string) => `${reader}-bookmarks`;
export const progressKey = (reader: string) => `${reader}-progress`;
export const wordsKey = (reader: string) => `${reader}-words`;

export function loadBookmarks(reader: string, storage = defaultStorage()): BookmarkEntry[] {
  const raw = readJson<unknown>(storage, bookmarksKey(reader), []);
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is BookmarkEntry =>
    Boolean(item && typeof item === "object"
      && typeof (item as BookmarkEntry).slug === "string"
      && typeof (item as BookmarkEntry).row === "string"
      && typeof (item as BookmarkEntry).at === "number"),
  );
}

export function isBookmarked(reader: string, slug: string, row: string, storage = defaultStorage()): boolean {
  return loadBookmarks(reader, storage).some((b) => b.slug === slug && b.row === row);
}

/** Toggles a bookmark; returns true if now bookmarked, false if removed. */
export function toggleBookmark(
  reader: string,
  slug: string,
  row: string,
  storage = defaultStorage(),
  now = Date.now(),
): boolean {
  const list = loadBookmarks(reader, storage);
  const idx = list.findIndex((b) => b.slug === slug && b.row === row);
  if (idx >= 0) {
    list.splice(idx, 1);
    writeJson(storage, bookmarksKey(reader), list);
    return false;
  }
  list.unshift({ slug, row, at: now });
  writeJson(storage, bookmarksKey(reader), list);
  return true;
}

export function loadProgress(reader: string, storage = defaultStorage()): Record<string, WorkProgressEntry> {
  const raw = readJson<unknown>(storage, progressKey(reader), {});
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, WorkProgressEntry> = {};
  for (const [slug, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!val || typeof val !== "object") continue;
    const p = val as Partial<WorkProgressEntry>;
    if (typeof p.furthest === "number" && typeof p.total === "number" && p.total > 0) {
      out[slug] = {
        furthest: Math.max(0, Math.min(p.furthest, p.total - 1)),
        total: p.total,
        ...(typeof p.row === "string" ? { row: p.row } : {}),
        at: typeof p.at === "number" ? p.at : 0,
      };
    }
  }
  return out;
}

/** Updates furthest row index seen for a work (monotonically increasing `furthest`, latest `row` and `at`). */
export function recordProgress(
  reader: string,
  slug: string,
  rowIndex: number,
  totalRows: number,
  rowId?: string,
  storage = defaultStorage(),
  now = Date.now(),
): WorkProgressEntry | undefined {
  if (totalRows <= 0 || rowIndex < 0) return undefined;
  const all = loadProgress(reader, storage);
  const prev = all[slug];
  const clamped = Math.min(rowIndex, totalRows - 1);
  const next: WorkProgressEntry = {
    furthest: prev ? Math.max(prev.furthest, clamped) : clamped,
    total: totalRows,
    ...(rowId ? { row: rowId } : prev?.row ? { row: prev.row } : {}),
    at: now,
  };
  all[slug] = next;
  writeJson(storage, progressKey(reader), all);
  return next;
}

/** Classifies a work's progress as "read" (>=95% or last row reached), "in-progress", or undefined. */
export function progressState(entry: WorkProgressEntry | undefined): { status: "read" | "in-progress"; pct: number } | undefined {
  if (!entry || entry.total <= 0) return undefined;
  const pct = Math.min(100, Math.round(((entry.furthest + 1) / entry.total) * 100));
  const read = entry.furthest >= entry.total - 1 || pct >= 95;
  return { status: read ? "read" : "in-progress", pct };
}

export function loadSavedWords(reader: string, storage = defaultStorage()): SavedWordEntry[] {
  const raw = readJson<unknown>(storage, wordsKey(reader), []);
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is SavedWordEntry =>
    Boolean(item && typeof item === "object"
      && typeof (item as SavedWordEntry).lemma === "string"
      && typeof (item as SavedWordEntry).slug === "string"
      && typeof (item as SavedWordEntry).at === "number"),
  );
}

const wordKey = (lemma: string, slug: string) => `${lemma}\t${slug}`;

export function isWordSaved(reader: string, lemma: string, slug: string, storage = defaultStorage()): boolean {
  const want = wordKey(lemma, slug);
  return loadSavedWords(reader, storage).some((w) => wordKey(w.lemma, w.slug) === want);
}

/** Toggles a lemma in the reader's word list; returns true if added, false if removed. */
export function toggleSavedWord(
  reader: string,
  lemma: string,
  slug: string,
  pos?: string,
  storage = defaultStorage(),
  now = Date.now(),
): boolean {
  const list = loadSavedWords(reader, storage);
  const want = wordKey(lemma, slug);
  const idx = list.findIndex((w) => wordKey(w.lemma, w.slug) === want);
  if (idx >= 0) {
    list.splice(idx, 1);
    writeJson(storage, wordsKey(reader), list);
    return false;
  }
  list.unshift({ lemma, slug, ...(pos ? { pos } : {}), at: now });
  writeJson(storage, wordsKey(reader), list);
  return true;
}

const csvCell = (value: string): string => {
  const safe = /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
  return safe;
};

/** Exports the reader's saved word list as RFC 4180 CSV (UTF-8 with header). */
export function wordsToCsv(words: readonly SavedWordEntry[]): string {
  const header = "lemma,pos,slug,saved_at";
  const rows = words.map((w) =>
    [
      csvCell(w.lemma),
      csvCell(w.pos ?? ""),
      csvCell(w.slug),
      csvCell(w.at ? new Date(w.at).toISOString() : ""),
    ].join(","),
  );
  return `${[header, ...rows].join("\r\n")}\r\n`;
}
