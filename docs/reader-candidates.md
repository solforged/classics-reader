# What to read next

**Start with Sophocles’ *Antigone*.** Two sisters arguing about their brother’s burial make a good first page even if you never read another. The Greek dictionaries, numbered lines and speaker cues exist, and the treebank names the edition it annotates. Build the opening exchange and the chorus entrance first. If both read well, finish the play.

**For a new medieval language, pick the *Chanson de Roland*.** The Oxford text already has verified lemmas and grammatical tags. The investment is an Old French glossary and a reliable match to the English laisses, not a tokenizer.

## Candidate map

Each linked plan names a first passage, source and translation leads, what the current reader can reuse, and what has to be built or cleared before expanding.

| Where to invest | Candidates | First decision |
|---|---|---|
| [Import a passage that already has word-level annotation](candidates/annotated-passages.md) | *Antigone*, *Metamorphoses*, *Zhuangzi*, *Rāmāyaṇa* | For the smallest Latin change, choose Ovid’s Arachne in Book VI: it’s in the LASLA release we already use. For a different voice on the Chinese shelf, try the giant fish becoming a bird in *Zhuangzi*. |
| [Reuse a language, invest in editing](candidates/editorial-pilots.md) | *Hrafnkels saga*, *Apology*, *Decameron*, *Thousand and One Nights* | A short saga or a Boccaccio tale can stand alone. For the *Nights*, settle which Arabic text the English translates before tagging anything. |
| [Open a new language shelf](candidates/new-language-packs.md) | *Chanson de Roland*, *Canterbury Tales*, *Tale of Genji*, *Táin Bó Cúailnge*, *Epic of Gilgamesh* | Try *Roland* first. For *Genji*, the *Táin* and *Gilgamesh*, establish a redistributable source **and** translation before writing a pack. |
| [Bring in Egypt, in three waves](candidates/egypt.md) | Josephus’s Manetho, Diodorus I, *On Isis and Osiris*, Strabo XVII, *Against Flaccus*; then ʿAbd al-Laṭīf and *Futūḥ Miṣr*; then Meyer | The Greek wave is done: Josephus, Diodorus, *On Isis and Osiris*, Strabo XVII.1 and *Against Flaccus* are in the Greek reader. ʿAbd al-Laṭīf’s *Ifāda* is in the Arabic reader, whole, and *Futūḥ Miṣr* through the conquest, the topography of al-Fusṭāṭ and ʿAmr’s government of Egypt (§§1–40). Next, Meyer or the *Futūḥ*’s later chapters (North Africa and al-Andalus, §§41–64). Coptic, hieroglyphic Egyptian, Maspero and Erman stay in the backlog. |
| [Read The Alchemist’s Bookshelf](candidates/alchemists-bookshelf.md) | All six planned readings are in the Latin reader | The *Emerald Tablet* with Hortulanus; Pseudo-Geber on melting; the *Asclepius* with Augustine; the *Mirror of Alchemy* on colours; the *Liber de causis* beside Boethius; and John of Rupescissa on wine as “human heaven”. |
| [Continue the German scholarship shelf](candidates/altertum.md) | Droysen’s *Diadochen* and *Epigonen*, Usener’s *Weihnachtsfest*, the quarrel over *The Birth of Tragedy*, Meyer’s *Caesars Monarchie*, Mommsen’s *Strafrecht*, Seeck, Pöhlmann, Burckhardt, Wilamowitz | Droysen’s vol. II is in the reader whole: Books One to Four (*Hell.² II.1* and *II.2* pp. 1–358), from Alexander’s death to the Celtic invasion and Antigonus Gonatas’ kingship in Macedonia, and the *Beilage* of inscriptions (pp. 359–399). Vol. III, the *Epigonen*, is in whole too (*Hell.² III.1* pp. 1–452, *III.2* pp. 1–391), from Droysen’s survey of the Hellenistic world through Pyrrhus’ Italian war, the First Punic War, Aratus and Agis to Cleomenes and Sellasia, with both *Beilagen*: the city foundations of Alexander and his successors, and the chronology with the Macedonian chronological table. Then Usener’s *Weihnachtsfest*: it is short, and the reader already handles its spelling. Wilamowitz waits for US public domain (2027–28). |
| [Build a House of Wisdom shelf](candidates/house-of-wisdom.md) | Ḥunayn on Galen, the Medina pact, Bayhaqī on Ḥasanak, al-Bīrūnī’s bilingual *Tafhīm*, al-Kindī’s *On First Philosophy*, Ibn Sīnā’s Persian *Logic*, al-Ṭabarī’s Kūfans’ letters; then PERF 558 and *Kalīla wa-Dimna* | Read `Ṭab. 352.2–353.6` for the Kūfans’ letters and al-Ḥusayn’s reply, then `355.4–355.6` for the assembly in Kūfa. Next, try PERF 558 or *Kalīla wa-Dimna*. |

The baseline is the [reader list](../README.md) and [registry](../src/sites/registry.ts) at `71a9501` (13 readers, nine packs). Completing Homer or Vergil is a separate choice. Herodotus and Thucydides have work underway separately; Gothic and Old Church Slavonic readers also exist on a topic branch. None is counted as a new start here. Boethius's *Consolation of Philosophy*, once a candidate here, is now a collection of the Latin reader.

The *Shahnameh*, also once a candidate, now has an edition with Rostam and Sohrab, on a Persian pack.

[*Beowulf*](candidates/editorial-pilots.md#beowulf--old-english--completed) is complete. Every word in Slade’s edition has a contextual lemma, grammatical analysis and dictionary entry. The Old English reader includes its own glossary for poetic compounds, names and senses not covered by Bosworth–Toller or Wiktionary.

## What counts as a working backbone?

1. **Pin the inputs.** In `corpora/<id>/`, identify the edition, translation, annotations and lexicon separately, with revision/hash, credits and redistribution terms. The poem may be public domain while its transcription is not. Record noncommercial restrictions on the affected data.
2. **Prove the alignment.** Use the existing [work, row and unit types](../scripts/core/types.ts). Every unit appears once or has a documented omission. Anchor links to the source edition, not English paragraph offsets. Check a boundary where the translation expands, moves or omits material.
3. **Prove the word panel.** Count words with a reviewed analysis, machine-only analysis, candidates only, or no analysis; count dictionary hits separately. Inspect an ambiguous word, a name and a language-specific form. Add a [language pack](../src/lang/types.ts) only for a new language; defer full paradigms if the evidence supports only glosses.
4. **Try it in the app.** Register the corpus and, for a new language, wire the offline [pack loader](../app/src/packs.ts). Run the reader’s fetch and data builds and `bun run pack <id>`. Check a citation, a word click and a normalized search in the app before taking on the next chapter.
