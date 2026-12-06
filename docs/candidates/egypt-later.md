# Egypt: Arabic, Meyer and the backlog

[Back to the Egypt plan](egypt.md)

## Wave 2 · Arabic, beside the *Muqaddimah*

These are new collections of the `muqaddimah` reader (pack `ara`). The reader keeps its id and is now titled as an Arabic shelf, “Ibn Khaldūn and ʿAbd al-Laṭīf”. Morphology comes from the *Muqaddimah*'s CAMeL Tools pipeline (`tools/annotate.py`), checked by hand word by word; the English is new.

| Order | Work | Arabic | English | Size |
|---|---|---|---|---|
| 1 | **Done.** ʿAbd al-Laṭīf al-Baghdādī, *Kitāb al-Ifāda wa-l-iʿtibār* (c. 1204): Egypt's plants, animals and monuments, and the famine of 1200–1202, seen at first hand | Library of Arabic Literature edition, OpenITI `0650AH`, `0629CabdLatifBaghdadi.IfadaWaIctibar.LAL2021040601-ara2`, with numbered paragraphs | new, checked against de Sacy's French (1810). Mackintosh-Smith's *A Physician on the Nile* (NYU Press, 2021) is in copyright | 19,121 words |
| 2 | Ibn ʿAbd al-Ḥakam, *Futūḥ Miṣr* (9th c.) | OpenITI `0275AH`, `0257IbnCabdHakam.FutuhMisr.Shamela0011404-ara1` (primary, cleaned) | new | about 92,500 words in all |

**How the Ifāda was built.** The whole book is in the reader, one row per numbered section of the edition, so Ifāda 1.4.58 is the edition's [1.4.58]. `corpora/muqaddimah/lib/lal.ts` reads the OpenITI file. The shelf's tools take a text id (`sources.ts` `TEXTS`), and each text keeps its data under `data/<text>/`; the Wiktionary extract is shared.

**Futūḥ Miṣr:** the first slice runs from the author's preface to *ذكر فتح مصر*. It covers Egypt before Islam as the Arabic tradition told it: the Copts, Joseph and the Fayyum, Queen Dalūka and the temples, Nebuchadnezzar, the Romans and Persians, Alexandria. Then come the Prophet's letter to the Muqawqis and ʿAmr's conquest.

The topography of Fustat (*al-khiṭaṭ*) and the later governors are a second slice. Before tagging, identify which printing the Shamela file reproduces (Torrey, 1922, or a later Cairo edition).

## Wave 3 · Eduard Meyer, in the Altertum reader

A new collection, `meyer`, of `corpora/altertum/`, made like Droysen and Rohde: a transcription from the page images (`data/TEXT-meyer.md`), page-cut TSVs, UDPipe CoNLL-U, a new English translation, and glossary entries.

- **Text:** *Geschichte des alten Aegyptens* (Berlin: G. Grote, 1887), in Oncken's *Allgemeine Geschichte in Einzeldarstellungen*. Johannes Dümichen's *Einleitung* (geography, script and language, 322 pp.) precedes Meyer's 420 pages in the same volume.
- **Scans:** Internet Archive [`bub_gb_U6TNAAAAMAAJ`](https://archive.org/details/bub_gb_U6TNAAAAMAAJ) (Google, 845 images, both parts) and [`11623000bsb`](https://archive.org/details/11623000bsb) (Bayerische Staatsbibliothek, 901 images).
- **English:** none found.
- *First decision:* Meyer alone, or Dümichen's introduction as well.

## Backlog: pending further consideration

- **Coptic reader** (new pack `cop`). Coptic SCRIPTORIUM ([corpora](https://github.com/CopticScriptorium/corpora), CoNLL-U, mostly CC BY) aligns English with the *Life of Pisentius* and the *Martyrdom of Victor* (both Budge), Besa's letters, and the *Life of Apa Aphou*. The lexicon would be [Coptic Dictionary Online](https://github.com/KELLIA/dictionary). Prove the pack on Victor part 1, which is gold.
- **Egyptian in transliteration.** The Thesaurus Linguae Aegyptiae (CC BY-SA 4.0) has lemma IDs, glosses and German translations. Its [Hugging Face sets](https://huggingface.co/datasets/thesaurus-linguae-aegyptiae/tla-Earlier_Egyptian_original-v18-premium) hold only intact sentences; whole texts need the raw-data release. Candidates: Weni, Ahmose son of Ebana, Thutmose III's Annals, Kadesh, Piye's stela.
- **Maspero, *Les contes populaires de l'Égypte ancienne*** (4th ed. 1911): French renderings of Sinuhe, the Shipwrecked Sailor, the Two Brothers and Setne, with an English translation of 1915.
- **Erman, *Aegypten und aegyptisches Leben im Altertum*** (1885–1887), with Tirard's English of 1894.
