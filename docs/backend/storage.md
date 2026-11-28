# Budget bytes by what the reader pays for

[Backend candidate map](../backend-candidates.md)

## Baseline and repeatable comparisons

The sample catalog (SHA-256 prefix `54f4674f614a`) totals **68,739,072 installed DB bytes** and **32,500,993 compressed bytes** across all packs. That is not a single user download. For first install sum one corpus and its language; a second reader in that language needs only changed or missing packs. Compare identical reader sets: [pack.ts](../../scripts/pack.ts) merges only its selected readers into each language DB.

Record three numbers per change: SQLite bytes by table/index, final `.zst` bytes, and peak inflated bytes during install/lookup. Use `catalog.json` fields `bytes` and `zstBytes`. For page allocation run this against a **read-only** DB; page counts are not predicted download savings:

```sh
sqlite3 -readonly dist/packs/corpus-tanakh.db \
  'SELECT name, sum(pgsize) AS bytes FROM dbstat GROUP BY name ORDER BY bytes DESC;'
```

## Search index: a measured saving that fails a reading test

Tanakh allocates **5,275,648 bytes** to FTS5 shadow tables. On two disposable DB copies, vacuum both, dropping `rows_fts` only on one, then compress each with zstd level 19. The control was 7,522,145 bytes compressed; without FTS it was 4,940,015. This isolates the index; it is not a rebuilt release pack.

But `rows_fts MATCH 'src:"בראשית"'` finds five rows; the fallback `lower(src_text) LIKE '%בראשית%'` finds zero in the pointed text. The worker scans raw text without FTS; it does **not** create an equivalent local index. Keep FTS by default. Before testing smaller index settings, freeze expected row IDs for Hebrew marks, Arabic clitics, Sanskrit segments, Greek accents, CJK phrases, negatives and translation-only queries.

## Share repeated content, not surface spellings

Across Arabic dictionary blocks, 9,818 article instances reduce to 8,297 distinct (dictionary ID, exact article content) pairs. Canonical UTF-8 JSON bytes attributable to repeated instances: **2,086,460 before compression**. Prototype references to whole identical articles in a disposable Arabic pack. Count reference/index bytes and extra reads; compare real zstd size and cold lookup p95. Don’t merge by root or spelling: related entries can have different senses.

Greek paradigm blocks contain 7,744,062 bytes of inflated JSON but only 1,146,775 bytes of deflated bodies. Try 8/16/32 KiB block targets in [buildCompressedBlocks](../../src/lib/pack-codec.ts) before designing a cross-language morphology format. Require identical rendered cells, dialect variants and attestation counts. Defer a codec change unless it materially reduces the **whole** install without slowing clicks.

## Update and offline rehearsal

Install A, install B in the same language, then rebuild unchanged inputs and again with one corrected passage. Record changed hashes, requests, peak worker memory and OPFS bytes. The worker buffers compressed chunks, joins them and decompresses to a raw DB; progress events do not mean constant-memory installation. Test offline relaunch immediately after install, *before* first opening that language’s lazy JS chunk.

Retokenize a saved passage and verify its card still targets the same lemma: cards store citation and token index. Narrow broken updates or add a stale-card check before considering delta packs. Split stable dictionary data from frequently changing attestations only if measured update downloads justify the extra dependency.
