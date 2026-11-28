# What to read next

**Start with Sophocles’ *Antigone*.** Two sisters arguing about their brother’s burial make a good first page even if you never read another. The Greek dictionaries, numbered lines and speaker cues exist, and the treebank names the edition it annotates. Build the opening exchange and the chorus entrance first. If both read well, finish the play.

**For a new medieval language, pick the *Chanson de Roland*.** The Oxford text already has verified lemmas and grammatical tags. The investment is an Old French glossary and a reliable match to the English laisses, not a tokenizer. **For medieval poetry without a new pack, pick *Beowulf*.** Slade supplies a licensed facing text; the cost is checking the words, not aligning two editions.

## Candidate map

Each linked plan names a first passage, source and translation leads, what the current reader can reuse, and what has to be built or cleared before expanding.

| Where to invest | Candidates | First decision |
|---|---|---|
| [Import a passage that already has word-level annotation](candidates/annotated-passages.md) | *Antigone*, *Metamorphoses*, *Zhuangzi*, *Rāmāyaṇa* | For the smallest Latin change, choose Ovid’s Arachne in Book VI: it’s in the LASLA release we already use. For a different voice on the Chinese shelf, try the giant fish becoming a bird in *Zhuangzi*. |
| [Reuse a language, invest in editing](candidates/editorial-pilots.md) | *Beowulf*, *Hrafnkels saga*, *Apology*, *Decameron*, *Thousand and One Nights* | A short saga or a Boccaccio tale can stand alone. For the *Nights*, settle which Arabic text the English translates before tagging anything. |
| [Open a new language shelf](candidates/new-language-packs.md) | *Chanson de Roland*, *Canterbury Tales*, *Tale of Genji*, *Táin Bó Cúailnge*, *Epic of Gilgamesh* | Try *Roland* first. For *Genji*, the *Táin* and *Gilgamesh*, establish a redistributable source **and** translation before writing a pack. |

The baseline is the [reader list](../README.md) and [registry](../src/sites/registry.ts) at `71a9501` (13 readers, nine packs). Completing Homer or Vergil is a separate choice. Herodotus and Thucydides have work underway separately; Gothic and Old Church Slavonic readers also exist on a topic branch. None is counted as a new start here. Boethius's *Consolation of Philosophy*, once a candidate here, is now a collection of the Latin reader.

The *Shahnameh*, also once a candidate, is now the Shahnameh Reader: Rostam and Sohrab, on a Persian pack.

## What counts as a working backbone?

1. **Pin the inputs.** In `corpora/<id>/`, identify the edition, translation, annotations and lexicon separately, with revision/hash, credits and redistribution terms. The poem may be public domain while its transcription is not. Record noncommercial restrictions on the affected data.
2. **Prove the alignment.** Use the existing [work, row and unit types](../scripts/core/types.ts). Every unit appears once or has a documented omission. Anchor links to the source edition, not English paragraph offsets. Check a boundary where the translation expands, moves or omits material.
3. **Prove the word panel.** Count words with a reviewed analysis, machine-only analysis, candidates only, or no analysis; count dictionary hits separately. Inspect an ambiguous word, a name and a language-specific form. Add a [language pack](../src/lang/types.ts) only for a new language; defer full paradigms if the evidence supports only glosses.
4. **Try both readers.** Register the corpus and, for a new language, wire the offline [pack loader](../app/src/packs.ts). Run the reader’s fetch, data and Astro builds and `bun run pack <id>`. Check the same citation, word click and normalized search on the static site and offline app before taking on the next chapter.
