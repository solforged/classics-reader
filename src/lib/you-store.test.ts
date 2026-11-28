import { describe, expect, test } from "bun:test";
import {
  isBookmarked,
  isWordSaved,
  loadBookmarks,
  loadProgress,
  loadSavedWords,
  progressState,
  recordProgress,
  toggleBookmark,
  toggleSavedWord,
  wordsToCsv,
  type StorageLike,
} from "./you-store";

function memStorage(): StorageLike & { clear(): void } {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => { map.set(k, v); },
    removeItem: (k) => { map.delete(k); },
    clear: () => map.clear(),
  };
}

describe("Phase 6 static reader storage (you-store)", () => {
  test("bookmarks and saved words toggle, persist, and clear cleanly", () => {
    const store = memStorage();
    expect(toggleBookmark("edda", "voluspa", "45", store, 1000)).toBe(true);
    expect(isBookmarked("edda", "voluspa", "45", store)).toBe(true);
    expect(loadBookmarks("edda", store)).toEqual([{ slug: "voluspa", row: "45", at: 1000 }]);

    expect(toggleSavedWord("edda", "hljóð", "hljóð", "noun", store, 2000)).toBe(true);
    expect(isWordSaved("edda", "hljóð", "hljóð", store)).toBe(true);
    expect(loadSavedWords("edda", store)).toEqual([{ lemma: "hljóð", slug: "hljóð", pos: "noun", at: 2000 }]);

    // Clearing site data empties everything without throwing.
    store.clear();
    expect(loadBookmarks("edda", store)).toEqual([]);
    expect(loadSavedWords("edda", store)).toEqual([]);
    expect(loadProgress("edda", store)).toEqual({});
  });

  test("tolerates malformed JSON in localStorage without errors", () => {
    const store = memStorage();
    store.setItem("edda-bookmarks", "{broken");
    store.setItem("edda-progress", "[]");
    store.setItem("edda-words", "null");
    expect(loadBookmarks("edda", store)).toEqual([]);
    expect(loadProgress("edda", store)).toEqual({});
    expect(loadSavedWords("edda", store)).toEqual([]);
  });

  test("tracks monotonic furthest row index and classifies in-progress vs read", () => {
    const store = memStorage();
    recordProgress("aeneid", "aeneid-1", 10, 39, "1.157", store, 100);
    recordProgress("aeneid", "aeneid-1", 4, 39, "1.65", store, 200);
    const mid = loadProgress("aeneid", store)["aeneid-1"]!;
    expect(mid.furthest).toBe(10);
    expect(mid.row).toBe("1.65");
    expect(progressState(mid)).toEqual({ status: "in-progress", pct: 28 });

    recordProgress("aeneid", "aeneid-1", 38, 39, "1.748", store, 300);
    expect(progressState(loadProgress("aeneid", store)["aeneid-1"])).toEqual({ status: "read", pct: 100 });
  });

  test("exports saved word list to RFC 4180 CSV", () => {
    const csv = wordsToCsv([
      { lemma: "arma", slug: "arma", pos: "noun", at: Date.UTC(2026, 0, 1) },
      { lemma: 'a, "b"', slug: "ab", pos: "verb", at: Date.UTC(2026, 0, 2) },
    ]);
    expect(csv).toBe(
      'lemma,pos,slug,saved_at\r\n'
      + 'arma,noun,arma,2026-01-01T00:00:00.000Z\r\n'
      + '"a, ""b""",verb,ab,2026-01-02T00:00:00.000Z\r\n',
    );
  });
});
