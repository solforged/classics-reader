# Where a lookup spends time and bytes

[Backend candidate map](../backend-candidates.md)

## Static reader: a click can fetch the whole initial letter

[showWord](../../src/scripts/reader.ts) already has the morphology on the page. It concurrently fetches dictionary and paradigm JSON for **every** candidate lemma, then dictionary entries for compound parts. Shards are keyed by first folded character and cached by promise for that page. The first table opens by default; fetching it only after another click would be a UX regression.

For example, Edda’s *sól* occurs in both `public/lex/73.json` and `public/para/73.json`. On a cold page those two files alone cost **419,514 bytes** using gzip level 6 (324,961 + 94,553). That is a compression proxy, not an HTTP measurement. The opposite extreme: the Analects has 1,329 dictionary shards with median gzip size **444 bytes**. Splitting every language’s shards more finely works against Chinese.

**Experiment:** replay the first click, a repeat, a compound and 20 distinct word clicks from one passage each in Edda, Homer and the Analects. Log requests, transferred bytes, cache hits and time to first definition/table, cold and warm. Try splitting **only large** shards using a second key; separately try loading collapsed alternative cards on expansion.

Include index/manifest bytes. Keep a change only if the whole session improves, not just one cold click. Check a transient fetch failure: the current promise maps can retain failed or empty responses.

## Installed PWA: a click should cost zero grammar requests

[lookupBlockRecord and lookupWord](../../app/src/db.worker.ts) read corpus and language SQLite blocks, not a remote dictionary. The 64-entry LRU avoids repeat inflate/JSON parse, but even a hit selects `first_fold, body` before checking the cache. Concurrent lookups can request the same uncached block. Larger blocks can improve compression while increasing first-click parsing and worker memory.

**Experiment:** run the same click trace offline. Count selected blob bytes, inflations, cache hits, RPC payload and cold/warm p95 on one named low-memory device. If warm SQL copies dominate, try caching block boundaries and fetching bodies only on misses. Compare against today’s single indexed query: an extra query on every miss may be worse. Preserve compound order, homographs, saved-card counts and invalidation on pack replacement.

## Do less work before showing a page

**Search:** `searchCorpus` materializes every matching text, then filters by collection and slices to the requested limit. On the sampled Tanakh, `tr:the` matches **18,758** rows; the UI asks for 100. Push collection and limit into SQL; count separately if exact totals are required. Compare identical ordered citations, side filters and total, plus worker allocation and first-page latency.

**Open work:** `getWorkMeta` reads all source/translation text and source layouts to build the outline, and scans corpus lemmas for user status before the first 45 rows. For Psalms that means **2,527 rows**, 580,643 text/layout bytes and 9,209 corpus lemmas.

First try skipping the lemma scan when user vocab is empty. If row transfer dominates, store the small outline and active sides at build time. Test prose, verse and missing translations; don’t build a second pagination system.
