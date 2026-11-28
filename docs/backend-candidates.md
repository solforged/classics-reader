# Backend work worth taking on

**Status:** The parser has a [136-word pilot awaiting human review](../eval/parser/review.md). [Static click traces](backend/static-clicks.md) guided a shard split. Offline search now returns a bounded page of text, and shared dictionary packs keep distinct articles under the same headword. The table records the original assignments; work-open latency and pack-update costs are still unmeasured.

| Priority | Assignment | First deliverable / decision |
|---|---|---|
| 1 | [Score parser and alignment accuracy](backend/quality.md) | A held-out, citation-addressed sample for Latin, Sanskrit and Arabic. Publish error counts and examples, not just the percentage of clickable words. Use the same runner for the next language. |
| 1 | [Cut cold grammar traffic on the static site](backend/lookups.md) | Replay 20 clicks. Test smaller oversized shards and deferred *secondary* readings; retain the fast path for the first visible table. No grammar service. |
| 1 | [Bound search and work-open queries in the PWA](backend/lookups.md) | Return 100 result texts, not 18,758 only to discard most of them. Measure first page latency on a phone and preserve exact counts and source citations. |
| 2 | [Make shared dictionaries safe to deduplicate](backend/quality.md) | Make two readers with different senses under the same headword survive packing in either order. Compare shared and reader-specific data before changing the format. |
| 2 | [Make a pack byte budget](backend/storage.md) | Separate installed DB, compressed download and inflated lookup block. Prototype exact article reuse in Arabic before attempting a general grammar codec. |
| 2 | [Measure warm word clicks](backend/lookups.md) | Count SQL calls, bytes crossing SQLite/WASM, inflations and panel latency. A cache hit already avoids inflate but still selects the blob. Change it only if the trace warrants it. |
| 2 | [Exercise updates and offline installs](backend/storage.md) | Rebuild the same inputs, then change one book. Record which hashes change, bytes an existing user downloads and whether saved cards still point to their words. |
| Later | [Evaluate a smaller full-text index](backend/storage.md) | Use normalized multilingual query results as the gate. Dropping FTS is smaller but demonstrably not equivalent. |

**Scope of the evidence.** Code inspected at `47bcba2`. The local schema-v1 pack catalog contains ten readers and nine language packs, not a current build of every reader. All 19 DB files and 19 `.zst` files matched its SHA-256s. Measurements below are local byte counts, queries or offline compression experiments, not production traffic or device timings.

**One limit to discover early:** many languages in the *library* is not the same as two annotated languages in one *row*. `buildCorpusPack` in [the pack builder](../scripts/core/pack.ts) accepts exactly one source side and multiple translation sides. Another translation does not need its own copy of the source tokens. For a genuinely bilingual annotated work, first try two monolingual works joined by edition citations; require a working two-source sample before redesigning token IDs, dictionaries or user vocabulary.
