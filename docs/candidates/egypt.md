# Egypt: plan

[Back to the candidate map](../reader-candidates.md) · [How the Greek works were built](egypt-greek.md) · [Arabic, Meyer and the backlog](egypt-later.md)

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
| 5 | Philo, *Against Flaccus*: Alexandria in 38 CE | Cohn and Reiter, First1KGreek `tlg0018.tlg030.1st1K-grc1` | Yonge (1854–1855), `1st1K-eng1` | `0018-030`, tagger only, of a Greek Wikisource copy of nearly the same text | done: 8,922 words in 191 sections |

Wave 1 is done. [How the Greek works were built](egypt-greek.md) records each work's sources, repairs and builder changes.
