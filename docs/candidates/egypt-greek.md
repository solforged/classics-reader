# Egypt: how the Greek works were built

[Back to the Egypt plan](egypt.md)

## Josephus

Book I is in the reader as `corpora/greek/josephus`. Niese's books have sections but no chapters, so the prose builder now reads such a book as one chapter numbered as the book.

Whiston's English comes in 35 blocks, each under the Niese section where his chapter begins. Every other section opens at a hand-placed `ENGLISH_SPLITS` cut. Manetho's Egyptian words and the compound numerals are glossed in `NO_ENTRY`.

Book II stays in the backlog. Its sections 51–113 survive only in an old Latin translation, which Perseus prints in place of the Greek.

## Diodorus

Chapters 10–98 of Book I are in the reader as `corpora/greek/diodorus`. Chapters 1–9, the general preface, are left out with `ProseWork.excerpts`.

Perseus has no English for Books 1–5, so the English is Oldfather's, from the four LacusCurtius pages. A work's English may now span several files, which the collection's `parseEnglish` receives in order (`diodorus/oldfather.ts`). Oldfather's `chapter.section` anchors match Vogel's sections one for one from 1.2 on; his notes become the translator's notes, and Thayer's own notes are dropped.

Vogel's table of contents (chapter `arg`) is skipped. The Perseus text needed five small repairs (stray bars, a line-end hyphen, two run-together words, a misprint), and GLAUx a dozen lemma fixes.

## On Isis and Osiris

The essay is in the `plutarch` collection, as a *Moralia* group after the *Lives*. Bernardakis's text is cited by chapter alone, so the prose builder now reads an edition divided into sections without books or chapters. Babbitt's English pairs one for one, and his introduction becomes the work's (`Work.intro`), with its notes.

GLAUx's `0007-089` does not annotate the Perseus text, but a copy on the Greek Wikisource of another edition (GLAUx's `metadata.txt` gives the source). The two differ in some 350 places, and some sentences sit in the next or previous chapter.

Every difference is repaired by hand in `plutarch/isis.ts`: about 200 printed words that GLAUx's text spells or reads otherwise, about 200 that it lacks, and about 190 of its tokens that Bernardakis does not print. Since a chapter holds about 200 words, a repair can name the nth of several like words (`"13 τῶν#2"`).

## Strabo

Chapter 1 of Book XVII is in the reader as `corpora/greek/strabo`, cut from the whole *Geography* with `ProseWork.excerpts`. Jones's Strabo (`perseus-eng3`) ends at Book XIV, so the English is Hamilton and Falconer's. Their 54 sections pair one for one with Meineke's; at three of them (17.1.1, 2 and 5) a linking sentence sits in the section before or after.

Their book summary (chapter `argument`) is skipped, like Vogel's, and the tables of figures in their notes print as tables. GLAUx's `0099-001` is Perseus's text, so every word aligned. The Perseus text needed a dozen small repairs: capitals printed as a breathing before a small letter, asterisks where GLAUx's copy prints a crux, and a word broken in two. GLAUx needed about a dozen lemma fixes.

## Against Flaccus

The treatise is in the reader as `corpora/greek/philo`, all 191 of Cohn and Reiter's sections, beside Yonge's English, which First1KGreek divides into the same sections. In a few places a sentence of the English sits in the section before or after.

GLAUx's `0018-030` annotates a Greek Wikisource copy, but that copy is nearly Cohn and Reiter's text: it differs in only six words, which are repaired in `philo/annotation.ts`. Some of its sentences sit in the next or previous section, which does not matter, since the build aligns the whole text at once.

First1KGreek's OCR needed repairs: low and straight quotation marks made curly, stray bars, two articles read twice, and one bracketed word read three times. Its numbered `<lb n="5"/>` line marks no longer read as verse. GLAUx needed eight lemma fixes and two glosses.
