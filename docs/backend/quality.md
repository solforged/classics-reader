# Evaluate the word a reader actually clicked

[Backend candidate map](../backend-candidates.md)

## First assignment: a small, independent scorecard

The [runnable pilot and its results](../../eval/parser/README.md) cover 136 words across the three starter languages. The labels still need expert review.

[Concordance](../../scripts/core/outputs.ts) counts a token with any analysis as parsed. That is a useful coverage measure; it cannot tell whether the lemma is right. A round-trip codec test proves that a mistaken analysis survives packing, not that it is correct.

**Sample.** Start with roughly 100 written tokens per language, drawn from two short held-out passages each for Latin, Sanskrit and Arabic. Sample consecutive text before inspecting predictions; keep a separate challenge set of rare failures so it doesn’t distort the headline. A language reader labels the sample from the named edition, blind to the parser output. Have a second reader adjudicate disagreements or mark acceptable alternatives. Keep the fixture small enough to review by hand.

**Fixture.** Pin edition/revision, work, citation, source surface span, ordered grammatical words, acceptable lemma/homograph and UD features per word. Keep the English unit or explicit omission at each passage boundary. Include one Latin *-que* form, Sanskrit sandhi with multiple cards, and an Arabic clitic with ambiguous unpointed spelling. For each new pack, add a representative passage and one hard case (e.g. a Classical Chinese word boundary).

**Run three comparisons.** Check the source-to-edition alignment first, then the generated tokens against the human labels, then the decoded SQLite rows against the generated rows. Report a bad edition boundary separately from a wrong parse. Fail on missing/duplicated units; allow documented many-to-one translations. No new server or model is needed.

| Measure | What to report |
|---|---|
| Segmentation | Exact ordered split per written token; include unsplit tokens. |
| Lemma and morphology | Top-1 lemma accuracy, correct lemma anywhere in the candidates, candidate count, feature accuracy and full-bundle match. Count abstentions, not just attempted words. |
| Alignment and lookup | Correct citation/English block, plus whether the click opens the right dictionary **sense or homograph**, not merely an entry. |

Break out reviewed, machine-tagged, candidate-only and unknown. Use source provenance: the per-token edition flag alone doesn’t certify human review. Report per-language numerators, denominators and changed examples; a hundred tokens can diagnose failures, not certify 99% accuracy. Keep tuning passages separate. If evaluating candidate prediction, exclude the held-out annotations from form-frequency tables and exception lists; scoring reimport of supplied tags is an importer test.

## Second assignment: make dictionary merging lossless

[mergeDictRecords](../../scripts/core/pack.ts) deduplicates within a dictionary by headword and number of sections. A two-record probe with the same head and one section each but different glosses returned only the first gloss; reversing reader order reversed the survivor. That is an observed collision in a fixture, **not** a claim of lost Italian text: none of 2,286 shared signatures compared between the sampled Dante and Machiavelli shards differed.

Add that case beside the [pack tests](../../scripts/core/pack.test.ts). Deduplicate identical article content only; preserve distinct senses, attribution, corpus-only names and meaningful homograph order. Check that corpus-restricted data doesn’t become a dependency for unrelated readers of the language.

Also compare paradigm cells and attested counts per reader: the current merge sums attestations. Decide explicitly whether a highlight means “seen in this reader” or “seen in this language” before moving more data into a shared DB.
