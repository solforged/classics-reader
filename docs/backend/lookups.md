# Where a lookup spends time and bytes

[Backend candidate map](../backend-candidates.md)

## Static reader: split oversized dictionary files

[showWord](../../src/scripts/reader.ts) already has the morphology on the page. It concurrently fetches dictionary and paradigm JSON for **every** candidate lemma, then dictionary entries for compound parts. Dictionary and table files are fetched once per page and reused on later clicks. The first table opens by default; fetching it only after another click would be a UX regression.

[Replaying 20 clicks in three readers](static-clicks.md) showed that splitting only oversized files reduces cold lookup bytes by 41% in Edda and 27% in Homer without dividing the small Chinese files. The tradeoff is four or five extra requests. Check longer sessions before splitting further; a separate reliability check is whether a transient fetch failure leaves a failed or empty promise in the page cache.

## Installed PWA: a click should cost zero grammar requests

[lookupBlockRecord and lookupWord](../../app/src/db.worker.ts) read corpus and language SQLite blocks, not a remote dictionary. The 64-entry LRU avoids repeat inflate/JSON parse, but even a hit selects `first_fold, body` before checking the cache. Concurrent lookups can request the same uncached block. Larger blocks can improve compression while increasing first-click parsing and worker memory.

**Experiment:** run the same click trace offline. Count selected blob bytes, inflations, cache hits, RPC payload and cold/warm p95 on one named low-memory device. If warm SQL copies dominate, try caching block boundaries and fetching bodies only on misses. Compare against today’s single indexed query: an extra query on every miss may be worse. Preserve compound order, homographs, saved-card counts and invalidation on pack replacement.

## Do less work before showing a page

**Search:** The worker now filters by collection and limits the page in SQLite. If the page is full it counts matches using the same predicate, without selecting their text. On the local Tanakh pack, searching the translation for `the` returned the same first 100 rows, in order, and the same totals as the unbounded queries:

| Search path | Total matches | Source + translation bytes selected before → after |
|---|---:|---:|
| Full-text index | 18,758 | 6,947,719 → 34,585 |
| Substring fallback | 21,101 | 7,623,081 → 34,038 |

These are UTF-8 text bytes returned by SQLite, not device timings or network bytes. The fallback intentionally retains substring rather than full-word matching.

**Open work:** `getWorkMeta` reads all source/translation text and source layouts to build the outline, and scans corpus lemmas for user status before the first 45 rows. For Psalms that means **2,527 rows**, 580,643 text/layout bytes and 9,209 corpus lemmas.

First try skipping the lemma scan when user vocab is empty. If row transfer dominates, store the small outline and active sides at build time. Test prose, verse and missing translations; don’t build a second pagination system.
