# Start with an annotated passage

[Back to the candidate map](../reader-candidates.md)

These are the shortest routes to a new work with useful word clicks. The evidence is for the named passage, **not** necessarily the whole work. Links identify source materials to inspect, not blanket redistribution clearances.

## Sophocles, *Antigone* · Greek

**First read:** the sisters’ exchange, lines 1–99, then the chorus entrance at 100. These two samples test speech and song before committing to the whole tragedy.

**Build:** use [Storr’s Greek and Jebb’s English](https://github.com/PerseusDL/canonical-greekLit/tree/master/data/tlg0011/tlg002). The [AGDT file](https://github.com/PerseusDL/treebank_data/blob/master/v2.1/Greek/texts/tlg0011.tlg002.perseus-grc2.tb.xml) names Storr and cites individual lines. Reuse `packs/grc`; its AGDT reader currently selects `book.` prefixes, whereas the play starts with `subdoc="1-3"`. Align by turn or choral passage and keep `Ant. 100` reachable inside a row. The small UI change: show the existing speaker cue on numbered source verse in both renderers. Keep cues out of the concordance.

## Ovid, *Metamorphoses* · Latin

**First read:** Arachne challenges a goddess to a weaving contest, 6.1–145. Start in Book VI rather than Book I: the [LASLA release already pinned for Vergil](https://github.com/CIRCSE/LASLA/blob/d54a3044dabd9367bad38f0b76f8a95269e6da32/conllup/Ovidius_Metamorphoseon_OvMETAM06.conllup) contains this episode, including split enclitics.

**Build:** pair [Magnus’s Latin and Brookes More’s English](https://github.com/PerseusDL/canonical-latinLit/tree/master/data/phi0959/phi006) in narrative blocks with Latin line anchors. Align LASLA’s words to those lines by sequence, reuse Lewis and Short and the Latin tables, and retain the noncommercial licence notice. If Book I is the priority, [a different treebank covers 1.1–778](https://github.com/PerseusDL/treebank_data/tree/master/v2.1/Latin); that choice costs a tag conversion.

## *Zhuangzi*, “Free and Easy Wandering” · Classical Chinese

**First read:** the fish Kun becoming the bird Peng at the opening of chapter 1. A click on 鯤 should explain a name, not just return a generic character reading.

**Build:** the [TueCL data](https://github.com/UniversalDependencies/UD_Classical_Chinese-TueCL) starts `北冥有魚`, already divided into words with lemmas and glosses. Pair it by passage with [Legge’s 1891 translation](https://archive.org/details/sacredbooksofchi01oxfo). Reuse the Analects pack’s variant-character search and dictionaries. Write a small TueCL import: the Kyoto parser expects twenty Analects books, different sentence metadata and different token fields. The distributed file ends at `神人无功`, not at the end of chapter 1. Label the excerpt; don’t turn sentence IDs into canonical section numbers.

## Vālmīki, *Rāmāyaṇa* · Sanskrit

**First read:** Vālmīki asks Nārada whether anyone actually possesses all the virtues, *Bālakāṇḍa* 1, opening verses. This is also a useful test of what happens when the reader clicks a whole compound.

**Build:** [DCS has a Rāmāyaṇa directory](https://github.com/OliverHellwig/sanskrit/tree/master/dcs/data/conllu/files/R%C4%81m%C4%81ya%E1%B9%87a); its Bāla 1 file opens with a written form split into three analysed parts. Reuse the Gītā pack’s dictionary IDs, sandhi cards and IAST/Devanagari search. Group half-verses under kāṇḍa, sarga and verse; check the Sanskrit numbering against a named edition and crosswalk [Griffith’s English](https://www.gutenberg.org/ebooks/24869) by verse **range**. Agreement of canto titles is not evidence that Griffith translates every verse of this recension.
