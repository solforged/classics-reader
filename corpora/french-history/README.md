# Reading and revising Michelet, volume I

Jules Michelet, *Histoire de France*, nouvelle édition, revue et augmentée, tome premier (Paris: Librairie internationale, A. Lacroix & Cie, 1876). The date and imprint come from the title page transcribed in [Project Gutenberg #47969](https://www.gutenberg.org/files/47969/47969-h/47969-h.htm). The HTML matches the SHA-256 in [sources.ts](sources.ts). We have not collated it against images of this printing.

The facing English draft covers 15 divisions: the preliminaries and publisher’s lists; the *Préface de 1869* and its contents; Livre I, chapters I–IV, and Livre II, chapters I–II, with all five supplements; and the volume contents and printer’s colophon. The advertised *Histoire de la Révolution française* is a separate work.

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

Read the English beside the French in the **Parallel** layout, and switch divisions with **Contents**. There are 1,004 numbered rows. Cite by division and local row number, not printed page: `Mich. I Préf. 9` opens `#/french-history/read/michelet-t1-preface-1869?cite=9`.

The preface ¶¶1–9 and “Celtes et Ibères” ¶¶1–3 retain their pilot citations. Only selected words in these twelve paragraphs have glossary entries. Search covers both languages throughout the running text. Use **n** after the English to open a note; all 318 of Michelet’s numbered notes have French and English, including continuations and tables. Reader’s notes are labelled separately.

## Review and revise

The English has had a second AI-assisted comparison against the pinned French: 1,004 rows, ten book and chapter rubrics, and 392 blocks in the 318 notes. Corrections included the placement of note calls, quoted speakers and the distinction between *les Gaules* (territory) and *les Gaulois* (people). Neither the translation nor the word help has had independent human review.

When reviewing a passage, compare clauses, negations, quotations, citations and changes of speaker. Keep doubtful readings for collation rather than silently correcting them.

- **Voice:** France is *she*. Keep “July” and explain 1830 in a note. *Sources primitives* are “original sources”; *résurrection* is “resurrection.” Listen for the turn from solemnity to wit at the end of preface ¶9.
- **Historical distance:** distinguish Michelet’s *Galls* from *Gaulois* (“Gauls”). Keep his *race* and explain his categories outside his prose. Translate ancient authorities as he quotes them in French; retain the Greek or Latin when he gives it.
- **Editing:** change the matching [row](data/) or [note block](data/michelet-t1-notes.json), not its slug, ID or number. English rubrics in [site.ts](site.ts) match French in [volume.ts](volume.ts).
- **Checking:** rerun `bun run data`, `bun test corpora/french-history` and `bun run pack french-history`. Revisit a citation, a gloss and a continued note in the app. Record the witness, reviewer, ranges and unresolved readings before marking a range reviewed.
