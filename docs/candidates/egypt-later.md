# Egypt: Arabic, Meyer and the backlog

[Back to the Egypt plan](egypt.md)

## Wave 2 · Arabic, beside the *Muqaddimah*

These are new collections of the `muqaddimah` reader (pack `ara`). The reader keeps its id and is now titled as an Arabic shelf, “Ibn Khaldūn, ʿAbd al-Laṭīf, Ibn ʿAbd al-Ḥakam”. Morphology comes from the *Muqaddimah*'s CAMeL Tools pipeline (`tools/annotate.py`), checked by hand word by word; the English is new.

| Order | Work | Arabic | English | Size |
|---|---|---|---|---|
| 1 | **Done.** ʿAbd al-Laṭīf al-Baghdādī, *Kitāb al-Ifāda wa-l-iʿtibār* (c. 1204): Egypt's plants, animals and monuments, and the famine of 1200–1202, seen at first hand | Library of Arabic Literature edition, OpenITI `0650AH`, `0629CabdLatifBaghdadi.IfadaWaIctibar.LAL2021040601-ara2`, with numbered paragraphs | new, checked against de Sacy's French (1810). Mackintosh-Smith's *A Physician on the Nile* (NYU Press, 2021) is in copyright | 19,121 words |
| 2 | **Part 1 done (§§1–40).** Ibn ʿAbd al-Ḥakam, *Futūḥ Miṣr* (9th c.), from the preface through the conquest, the topography of al-Fusṭāṭ and ʿAmr's government of Egypt | Cairo edition of 1995 after Torrey (1922), OpenITI `0275AH`, `0257IbnCabdHakam.FutuhMisr.Shamela0011404-ara1` | new, reviewed against the Arabic only: no free translation of these chapters was found | 48,201 words of about 92,500 |

**How the Ifāda was built.** The whole book is in the reader, one row per numbered section of the edition, so Ifāda 1.4.58 is the edition's [1.4.58]. `corpora/muqaddimah/lib/lal.ts` reads the OpenITI file. The shelf's tools take a text id (`sources.ts` `TEXTS`), and each text keeps its data under `data/<text>/`; the Wiktionary extract is shared.

**How the Futūḥ was built.** The reader has the book's first 40 sections (*dhikr*), continuously from the preface to the digging of the canal: Egypt before Islam as the Arabic tradition told it, the Prophet's letter to al-Muqawqis, ʿAmr's conquest, and the reports on whether Egypt was taken by treaty or by force (§§1–24); the topography of al-Fusṭāṭ (*al-khiṭaṭ*), Giza, the houses taken at Alexandria, the enlargements of the congregational mosque, and the land grants (§§25–30); and how ʿAmr governed the conquered land—the army's spring camps and pastures, the horses of Egypt, ʿUmar's halving of his governors' wealth, the Nile and ʿUmar's letter to it, the poll tax, al-Muqaṭṭam, the quarrel over the slow land tax, the ban on soldiers farming, and the canal to al-Qulzum (§§31–40). A section is a work and a row is a paragraph of the edition, mostly one report with its chain of transmitters; long paragraphs are cut into rows.

`corpora/muqaddimah/lib/futuh.ts` reads the OpenITI file, which reproduces the Cairo edition of 1995 (Maktabat al-Thaqāfa al-Dīniyya). That edition builds on Torrey's of 1922.

For §§25–40 the morphology started from a pre-fill: CAMeL's output rewritten wherever the shelf's reviewed units had settled the same machine analysis the same way. One reader reviewed every word and drafted the English and notes, and a second reader checked both against the Arabic, with al-Maqrīzī's *Khiṭaṭ* and al-Suyūṭī's *Ḥusn al-muḥāḍara* for the reports they quote. Section 26 (8,834 words in 202 rows) is two reader units (`futuh-26-1`, `futuh-26-2`), drafted and second-read in six parts joined after review.

Next: the conquest of North Africa and al-Andalus (§§41–64), the judges of Egypt, and the Companions who came to Egypt.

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
