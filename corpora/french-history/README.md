# Reading and revising Michelet

Jules Michelet, *Histoire de France*, nouvelle édition, revue et augmentée (Paris: Librairie internationale, A. Lacroix & Cie, 1876), in nineteen tomes. Each tome is a separate Project Gutenberg transcription, and the title pages give the date and imprint:

| Tome | Project Gutenberg | Printed divisions | Notes | Translated |
|---|---|---|---|---|
| I | [#47969](https://www.gutenberg.org/files/47969/47969-h/47969-h.htm) | 15 divisions, 1,004 rows | 318 | complete |
| II | [#43321](https://www.gutenberg.org/files/43321/43321-h/43321-h.htm) | 10 divisions, 796 rows | 515 | complete |
| III | [#20415](https://www.gutenberg.org/files/20415/20415-h/20415-h.htm) | 8 divisions, 701 rows | 390 | complete |
| IV | [#22552](https://www.gutenberg.org/files/22552/22552-h/22552-h.htm) | 9 divisions, 805 rows | 452 | none yet |

The HTML files match the SHA-256 hashes in [sources.ts](sources.ts). We have not collated them against images of the printings.

Tome I covers the preliminaries and publisher’s lists; the *Préface de 1869* and its contents; Livre I, chapters I–IV, and Livre II, chapters I–II, with all five supplements; and the volume contents and printer’s colophon. The advertised *Histoire de la Révolution française* is a separate work.

Tome II opens with Livre II, chapitre III, “Suite du chapitre II”, which continues tome I. It then has Livre III, *Tableau de la France*, and its supplement on the Colliberts and Cagots; Livre IV, chapters I–V (1000–1180); and the volume contents.

Tome III continues Livre IV with chapters VI–VIII (1180–1270) and a supplement, then opens Livre V with chapters I–II (1270–1304) before the volume contents. [Its review record](REVIEW-tome-3.md) lists what its older transcription changed.

Tome IV opens with the *Préface de 1837*, then has Livre V, chapters III–V (1305–1328), Livre VI, chapters I–III (1328–1364), and the contents. [Its review record](REVIEW-tome-4.md) lists what its transcription changed.

## Read and cite

From the repository root:

```sh
bun install --frozen-lockfile
export READER=french-history
bun run fetch
bun run data
bun run pack french-history
bun run dev
```

Each tome is a collection. Read the English beside the French in the **Parallel** layout, and switch divisions with **Contents**. Cite by division and local row number, not printed page: `Mich. I Préf. 9` opens `#/french-history/read/michelet-t1-preface-1869?cite=9`, `Mich. II.2.3 1` opens `#/french-history/read/michelet-t2-l2-c3?cite=1`, and `Mich. II.3 1` opens `#/french-history/read/michelet-t2-l3?cite=1`.

Tome I’s preface ¶¶1–9 and “Celtes et Ibères” ¶¶1–3 retain their pilot citations. Only selected words in these twelve paragraphs have glossary entries. Search covers both languages throughout the translated text. Use **n** after the English to open a note. Michelet’s numbered notes have French and English, including continuations and tables. Reader’s notes are labelled separately.

To add a later tome, follow [Continuing the Michelet translation](CONTINUING.md).

## Review and revise

The English for tome I has had a second AI-assisted comparison against the pinned French: 1,004 rows, ten book and chapter rubrics, and 392 blocks in the 318 notes. Corrections included the placement of note calls, quoted speakers and the distinction between *les Gaules* (territory) and *les Gaulois* (people). Neither the translation nor the word help has had independent human review.

Each translated division of tomes II and III has had one AI-assisted check against the pinned French; the review records for [tome II](REVIEW.md) and [tome III](REVIEW-tome-3.md) list the corrections and doubtful readings for each.

When reviewing a passage, compare clauses, negations, quotations, citations and changes of speaker. Keep doubtful readings for collation rather than silently correcting them.

- **Voice:** France is *she*. Keep “July” and explain 1830 in a note. *Sources primitives* are “original sources”; *résurrection* is “resurrection.” Listen for the turn from solemnity to wit at the end of preface ¶9.
- **Historical distance:** distinguish Michelet’s *Galls* from *Gaulois* (“Gauls”). Keep his *race* and explain his categories outside his prose. Translate ancient authorities as he quotes them in French; retain the Greek or Latin when he gives it.
- **Names:** use the forms already in the English: Louis the Pious, Lothair, Charles the Bald, Northmen (*Northmans*), Carolingians (*Carlovingiens*), Austrasia, Germania (*Germanie*) beside Germany (*Allemagne*).
- **Editing:** change the matching [row](data/) or note block (`data/michelet-tN-notes.json`), not its slug, ID or number. English rubrics in [site.ts](site.ts) match French in [volume.ts](volume.ts).
- **Checking:** rerun `bun run data`, `bun test corpora/french-history` and `bun run pack french-history`. Revisit a citation, a gloss and a continued note in the app. Record the witness, reviewer, ranges and unresolved readings before marking a range reviewed.
