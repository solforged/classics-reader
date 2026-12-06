# Egypt: plan

[Back to the candidate map](../reader-candidates.md) · [Arabic, Meyer and the backlog](egypt-later.md)

None of the readers has Egypt as its subject yet. Herodotus Book II is the only exception. The plan has three waves, done in order:

1. Greek sources in the Greek reader (this page).
2. Arabic histories beside the *Muqaddimah*.
3. Eduard Meyer's history in the Altertum reader.

Everything else stays in the backlog until it has been considered further. Sources were checked on 2026-12-05 against the commits the readers already pin (Perseus `6d5136f`, GLAUx v2.1 `be838c1`) or against current `master`.

## Wave 1 · Greek, in the Greek reader

Each work is a collection under `corpora/greek/`, or joins its author's, in the *History & Biography* group, built by `prose.ts` like Herodotus: the Perseus or First1KGreek text, GLAUx's annotation of the same words, and a public-domain English translation, with one section per row.

| Order | Work | Greek | English | GLAUx | Size |
|---|---|---|---|---|---|
| 1 | Josephus, *Against Apion* I, with Manetho on the Hyksos and the Exodus (I.73–105, 227–287) | Niese (1889), `tlg0526.tlg003.perseus-grc2` | Whiston, `perseus-eng2` | `0526-003`, tagger only | done: all of Book I, 11,735 words in 320 sections |
| 2 | Diodorus I.10–98: Egypt | Vogel (Teubner, 1888), `tlg0060.tlg001.perseus-grc5` (Books 1–5) | Oldfather, Loeb vol. I (1933), on [LacusCurtius](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/1A*.html), pages `1A`–`1D` | `0060-001` | done: 28,629 words in 665 sections |
| 3 | Plutarch, *On Isis and Osiris* | Bernardakis (1889), `tlg0007.tlg089.perseus-grc2` | Babbitt, Loeb (1936), `perseus-eng3` | `0007-089`, tagger only, of another edition | done: 15,858 words in 80 chapters |
| 4 | Strabo XVII.1: Alexandria and the Nile | Meineke (1877), `tlg0099.tlg001.perseus-grc2` | Hamilton and Falconer (1854–1857), `perseus-eng4` | `0099-001` | done: 12,340 words in 54 sections; all of Book XVII is 21,827 |
| 5 | Philo, *Against Flaccus*: Alexandria in 38 CE | Cohn and Reiter, First1KGreek `tlg0018.tlg030.1st1K-grc1` | Yonge (1854–1855), `1st1K-eng1` | `0018-030`, tagger only, of a Greek Wikisource text: compare it with Cohn and Reiter first | 18,783 words |

### Josephus: done

Book I is in the reader as `corpora/greek/josephus`. Niese's books have sections but no chapters, so the prose builder now reads such a book as one chapter numbered as the book.

Whiston's English comes in 35 blocks, each under the Niese section where his chapter begins. Every other section opens at a hand-placed `ENGLISH_SPLITS` cut. Manetho's Egyptian words and the compound numerals are glossed in `NO_ENTRY`.

Book II stays in the backlog. Its sections 51–113 survive only in an old Latin translation, which Perseus prints in place of the Greek.

### Diodorus: done

Chapters 10–98 of Book I are in the reader as `corpora/greek/diodorus`. Chapters 1–9, the general preface, are left out with `ProseWork.excerpts`.

Perseus has no English for Books 1–5, so the English is Oldfather's, from the four LacusCurtius pages. A work's English may now span several files, which the collection's `parseEnglish` receives in order (`diodorus/oldfather.ts`). Oldfather's `chapter.section` anchors match Vogel's sections one for one from 1.2 on; his notes become the translator's notes, and Thayer's own notes are dropped.

Vogel's table of contents (chapter `arg`) is skipped. The Perseus text needed five small repairs (stray bars, a line-end hyphen, two run-together words, a misprint), and GLAUx a dozen lemma fixes.

### On Isis and Osiris: done

The essay is in the `plutarch` collection, as a *Moralia* group after the *Lives*. Bernardakis's text is cited by chapter alone, so the prose builder now reads an edition divided into sections without books or chapters. Babbitt's English pairs one for one, and his introduction becomes the work's (`Work.intro`), with its notes.

GLAUx's `0007-089` does not annotate the Perseus text, but a copy on the Greek Wikisource of another edition (GLAUx's `metadata.txt` gives the source). The two differ in some 350 places, and some sentences sit in the next or previous chapter.

Every difference is repaired by hand in `plutarch/isis.ts`: about 200 printed words that GLAUx's text spells or reads otherwise, about 200 that it lacks, and about 190 of its tokens that Bernardakis does not print. Since a chapter holds about 200 words, a repair can name the nth of several like words (`"13 τῶν#2"`).

### Strabo: done

Chapter 1 of Book XVII is in the reader as `corpora/greek/strabo`, cut from the whole *Geography* with `ProseWork.excerpts`. Jones's Strabo (`perseus-eng3`) ends at Book XIV, so the English is Hamilton and Falconer's. Their 54 sections pair one for one with Meineke's; at three of them (17.1.1, 2 and 5) a linking sentence sits in the section before or after.

Their book summary (chapter `argument`) is skipped, like Vogel's, and the tables of figures in their notes print as tables. GLAUx's `0099-001` is Perseus's text, so every word aligned. The Perseus text needed a dozen small repairs: capitals printed as a breathing before a small letter, asterisks where GLAUx's copy prints a crux, and a word broken in two. GLAUx needed about a dozen lemma fixes.
