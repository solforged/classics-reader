# Egypt: plan

[Back to the candidate map](../reader-candidates.md) · [Arabic, Meyer and the backlog](egypt-later.md)

None of the readers has Egypt as its subject yet. Herodotus Book II is the only exception. The plan has three waves, done in order:

1. Greek sources in the Greek reader (this page).
2. Arabic histories beside the *Muqaddimah*.
3. Eduard Meyer's history in the Altertum reader.

Everything else stays in the backlog until it has been considered further. Sources were checked on 2026-12-05 against the commits the readers already pin (Perseus `6d5136f`, GLAUx v2.1 `be838c1`) or against current `master`.

## Wave 1 · Greek, in the Greek reader

Each work is a new collection under `corpora/greek/`, in the *History & Biography* group, built by `prose.ts` like Herodotus: the Perseus or First1KGreek text, GLAUx's annotation of the same words, and a public-domain English translation, with one section per row.

| Order | Work | Greek | English | GLAUx | Size |
|---|---|---|---|---|---|
| 1 | Josephus, *Against Apion* I, with Manetho on the Hyksos and the Exodus (I.73–105, 227–287) | Niese (1889), `tlg0526.tlg003.perseus-grc2` | Whiston, `perseus-eng2` | `0526-003`, tagger only | done: all of Book I, 11,735 words in 320 sections |
| 2 | Diodorus I.10–98: Egypt | Vogel (Teubner, 1888), `tlg0060.tlg001.perseus-grc5` (Books 1–5) | Oldfather, Loeb vol. I (1933), on [LacusCurtius](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/1A*.html), pages `1A`–`1D` | `0060-001` | 32,016 words; all of Book I is 34,984 (723 sections; GLAUx has 722) |
| 3 | Plutarch, *On Isis and Osiris* | Bernardakis (1889), `tlg0007.tlg089.perseus-grc2` | Babbitt, Loeb (1936), `perseus-eng3` | `0007-089`, tagger only | 18,149 words in 80 sections |
| 4 | Strabo XVII.1: Alexandria and the Nile | Meineke (1877), `tlg0099.tlg001.perseus-grc2` | Hamilton and Falconer (1854–1857), `perseus-eng4` | `0099-001` | 14,068 words; all of Book XVII is 21,827 |
| 5 | Philo, *Against Flaccus*: Alexandria in 38 CE | Cohn and Reiter, First1KGreek `tlg0018.tlg030.1st1K-grc1` | Yonge (1854–1855), `1st1K-eng1` | `0018-030`, tagger only | 18,783 words |

### Josephus: done

Book I is in the reader as `corpora/greek/josephus`. Niese's books have sections but no chapters, so the prose builder now reads such a book as one chapter numbered as the book.

Whiston's English comes in 35 blocks, each under the Niese section where his chapter begins. Every other section opens at a hand-placed `ENGLISH_SPLITS` cut. Manetho's Egyptian words and the compound numerals are glossed in `NO_ENTRY`.

Book II stays in the backlog. Its sections 51–113 survive only in an old Latin translation, which Perseus prints in place of the Greek.

### Diodorus

Perseus has no English for Books 1–5. Oldfather's pages carry `chapter.section` anchors (`NAME="2.4"`) that match the Greek. They are public domain under LacusCurtius's one-asterisk rule, and need a `parseEnglish` for the HTML (`ProseCollection.parseEnglish`).

Oldfather printed his own text on Vogel's basis, so check section boundaries where the two differ. Chapters 1–9 are the general preface. A prose work can now print only part of its book (`ProseWork.excerpts`), so chapters 10–98 alone need no new code.

### Plutarch and Strabo

*On Isis and Osiris* is the easiest alignment: the 80 sections match one for one, and Babbitt adds an introduction. The `plutarch` collection is the *Lives*, so the work either opens a *Moralia* group there or becomes a collection of its own.

Jones's Strabo (`perseus-eng3`) ends at Book XIV, so Book XVII takes Hamilton and Falconer. Their section numbers run parallel to Meineke's; check each chapter's opening.
