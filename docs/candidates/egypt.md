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
| 1 | Josephus, *Against Apion* I.73–105 and 227–287: Manetho on the Hyksos and the Exodus | Niese (1889), `tlg0526.tlg003.perseus-grc2` | Whiston, `perseus-eng2` | `0526-003`, tagger only | about 3,900 words; all of Book I is 13,133 |
| 2 | Diodorus I.10–98: Egypt | Vogel (Teubner, 1888), `tlg0060.tlg001.perseus-grc5` (Books 1–5) | Oldfather, Loeb vol. I (1933), on [LacusCurtius](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Diodorus_Siculus/1A*.html), pages `1A`–`1D` | `0060-001` | 32,016 words; all of Book I is 34,984 (723 sections; GLAUx has 722) |
| 3 | Plutarch, *On Isis and Osiris* | Bernardakis (1889), `tlg0007.tlg089.perseus-grc2` | Babbitt, Loeb (1936), `perseus-eng3` | `0007-089`, tagger only | 18,149 words in 80 sections |
| 4 | Strabo XVII.1: Alexandria and the Nile | Meineke (1877), `tlg0099.tlg001.perseus-grc2` | Hamilton and Falconer (1854–1857), `perseus-eng4` | `0099-001` | 14,068 words; all of Book XVII is 21,827 |
| 5 | Philo, *Against Flaccus*: Alexandria in 38 CE | Cohn and Reiter, First1KGreek `tlg0018.tlg030.1st1K-grc1` | Yonge (1854–1855), `1st1K-eng1` | `0018-030`, tagger only | 18,783 words |

### Josephus

- Whiston's English comes in 35 blocks for Book I. Each is keyed to the Niese section where it begins (`<div subtype="section" n="73">`, with `Whiston_section` milestones). The Greek has 320 sections.
- The excerpts begin and end on block boundaries: 73, 93, 103 (to 105) and 227, 251, 254, 267, 278, 279 (to 287). Within the blocks, each Greek section needs an `ENGLISH_SPLITS` entry: about 95 hand-placed cuts.
- `ProseWork` takes a whole book, and `SKIPPED` drops only GLAUx's tokens, not the Greek. The excerpts need a section range on the work in `prose.ts`.
- *First decision:* the Manetho excerpts alone, or all of Book I, Josephus's case for Jewish antiquity against the Egyptian and Greek writers. Start with the excerpts.

### Diodorus

Perseus has no English for Books 1–5. Oldfather's pages carry `chapter.section` anchors (`NAME="2.4"`) that match the Greek. They are public domain under LacusCurtius's one-asterisk rule, and need a `parseEnglish` for the HTML (`ProseCollection.parseEnglish`).

Oldfather printed his own text on Vogel's basis, so check section boundaries where the two differ. Chapters 1–9 are the general preface; include them if the whole book is wanted.

### Plutarch and Strabo

*On Isis and Osiris* is the easiest alignment: the 80 sections match one for one, and Babbitt adds an introduction. The `plutarch` collection is the *Lives*, so the work either opens a *Moralia* group there or becomes a collection of its own.

Jones's Strabo (`perseus-eng3`) ends at Book XIV, so Book XVII takes Hamilton and Falconer. Their section numbers run parallel to Meineke's; check each chapter's opening.
