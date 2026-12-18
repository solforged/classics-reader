# German scholarship on antiquity: what to add next

[Back to the candidate map](../reader-candidates.md)

Nine works for the `altertum` reader (pack `deu`). Each would be made like the collections already there: a transcription from the page images checked against OCRs of two copies, page-cut source TSVs (`data/de/`), UDPipe 2 CoNLL-U, a termbase (`data/terms/`), a new English translation with the author's notes in both languages, and glossary entries for the names and terms. Books in Fraktur follow the Droysen workflow (Tesseract `frak2021` on both copies, the page read off its image, `data/TEXT-droysen.md`). Books in roman type follow the Mommsen and Usener workflow. Every author died by 1931, so all nine texts are in the public domain in Germany. The United States is the exception for Wilamowitz, whose volumes were published in 1931–32.

| Order | Work | Type | Scans | English |
|---|---|---|---|---|
| 1 | **Done: vol. II (II.1 pp. 1–324, II.2 pp. 1–399, with its *Beilage*) and vol. III (III.1 pp. 1–452, III.2 pp. 1–391, with both *Beilagen*).** Droysen, *Geschichte des Hellenismus*, vols. II–III (1878) | Fraktur | California and Michigan copies, as for vol. I | none |
| 2 | Usener, *Das Weihnachtsfest* (1889) | roman, nouns in lower case | one Google scan | none |
| 3 | The quarrel over *The Birth of Tragedy* (1872–73) | roman | DTA TEI, Munich and Google scans | Nietzsche: public domain; Wilamowitz: in copyright; Rohde: none found |
| 4 | Eduard Meyer, *Caesars Monarchie und das Principat des Pompejus* (3rd ed., 1922) | roman | two Google scans | none |
| 5 | Mommsen, *Römisches Strafrecht* (1899) | roman | Toronto, Harvard and Munich | none |
| 6 | Seeck, *Geschichte des Untergangs der antiken Welt* (1895–1921) | roman | Toronto set of 1921 with the *Anhänge* | none |
| 7 | Pöhlmann, *Geschichte der sozialen Frage und des Sozialismus in der antiken Welt* (2nd ed., 1912) | Fraktur | Internet Archive, both volumes | none |
| 8 | Burckhardt, *Griechische Kulturgeschichte* (1898–1902) | Fraktur | Toronto vols. I–III; vol. IV to find | abridged only |
| 9 | Wilamowitz, *Der Glaube der Hellenen* (1931–32) | to check | vol. I only | none |

The order starts with shorter works that reuse settled conventions: Usener's lower-case nouns, Rohde's terms, Meyer's collection. The long systematic works come next. Wilamowitz is last: his volumes remain in US copyright until 1 January 2027 (vol. I) and 2028 (vol. II), and vol. II has no open scan.

## Droysen, *Geschichte des Hellenismus*, vols. II and III · done

**Done:** the first half-volume, *Hell.² II.1* pp. 1–324. Book One (pp. 1–178): chapter 1 (pp. 1–39) as `hellenismus-babylon`, chapter 2, the Lamian War (pp. 40–88), as `hellenismus-lamia`, chapter 3, Perdiccas and the war against Ptolemy (pp. 89–139), as `hellenismus-perdikkas`, and chapter 4, Triparadeisus to the death of Antipater (pp. 140–178), as `hellenismus-triparadeisos`. Book Two (pp. 179–324): chapter 1, Polysperchon's regency to Olympias' death (pp. 179–252), as `hellenismus-polysperchon`, and chapter 2, Eumenes in the east to his death (pp. 253–324), as `hellenismus-eumenes`. From the second half-volume (*Hell.² II.2*, paginated from 1), Book Three (pp. 1–229): chapter 1, the coalition against Antigonus to the peace of 311 (pp. 1–68), as `hellenismus-gaza`, chapter 2, the murders of Alexander IV and Heracles (pp. 69–100), as `hellenismus-herakles`, chapter 3, the Greek states, Demetrius at Athens and Salamis (pp. 101–138), as `hellenismus-salamis`, chapter 4, the year of the kings and the siege of Rhodes (pp. 139–193), as `hellenismus-rhodos`, and chapter 5, Ipsus and the partition (pp. 194–229), as `hellenismus-ipsos`. Book Four (pp. 231–358): chapter 1, Demetrius in Greece and king in Macedonia (pp. 233–289), as `hellenismus-demetrios`, and chapter 2, the coalition against Demetrius, Corupedium, the Celts and Antigonus Gonatas, with the conclusion (pp. 290–358), as `hellenismus-korupedion`. The *Beilage* (pp. 359–399), six inscriptions with Droysen's commentary, as `hellenismus-inschriften`: its inscriptions are one printed line per row (the assembler's `L` lines), the same Greek in both columns. From vol. III (*Hell.² III.1*), Book One (pp. 1–284): chapter 1, Droysen's survey of the Hellenistic world (pp. 3–115), as `hellenismus-grundlagen`, chapter 2, Pyrrhus in Italy and Sicily (pp. 116–184), as `hellenismus-tarent`, and chapter 3, the Gallic invasion to the First Syrian War (pp. 185–284), as `hellenismus-chremonides`; Book Two (pp. 285–452): chapter 1, the western states, the First Punic War, the Second Syrian War, Bactria and Parthia (pp. 287–373), as `hellenismus-karthago`, and chapter 2, the Third Syrian War, Aratus and Agis (pp. 374–452), as `hellenismus-agis`. From *Hell.² III.2*, Book Three (pp. 1–186): chapter 1, Seleucus II in the east, the Demetrian War and Illyria (pp. 3–73), as `hellenismus-illyrien`, and chapter 2, Cleomenes and Sellasia with Droysen's closing remarks (pp. 74–186), as `hellenismus-sellasia`; *Beilage I*, the city foundations of Alexander and his successors (pp. 187–358), as `hellenismus-staedte`, and *Beilage II*, on chronology, with the Macedonian chronological table one year to a row (pp. 359–391), as `hellenismus-zeittafel`. Schulz's index and the genealogical tables are left out. Vol. II's working directory is `.cache/sources/altertum/droysen-ii/`, vol. III's `.cache/sources/altertum/droysen-iii/`; in each, `TRANSCRIBE.md`, `QA.md` (vol. III) and `TRANSLATE.md` brief the page, checking and translation passes, `leaves.py` maps pages to leaves (`HALF=2` for the second half-volume, whose files live in `draft2/`, `crops2/` and `final2/`), `compare.py` and `bagcheck.py` check the pages against the witnesses, and `assemble.py` and `merge.py` write the reader's data.

**Text:** *Theil 2: Geschichte der Diadochen* and *Theil 3: Geschichte der Epigonen*, second edition (Gotha: F. A. Perthes, 1878). Each is in two half-volumes paginated from 1, cited like vol. I: *Hell.² II.1* and *Hell.² II.2*. Volume III has three books and two appendices (*Beilage I*: *Die Städtegründungen Alexanders und seiner Nachfolger*; *Beilage II*: *Zur Chronologie*, with the *Makedonische Zeittafel*), and ends with Alfred Schulz's index to all three volumes and fold-out genealogical tables. Droysen's preface to the first edition of 1843 is not in it; zeno.org's 1952/53 reprint adds it. Volume I is complete in the reader (`hellenismus-*`), so these volumes continue the `droysen` collection, its termbase (`data/terms/droysen.tsv`) and its names glossary.

**Scans:** the same two libraries as vol. I. Vol. II: University of California [`bub_gb_McM_AQAAIAAJ`](https://archive.org/details/bub_gb_McM_AQAAIAAJ) (743 images, copy A; II.1 p. *p* is leaf *p* + 10) and University of Michigan [`bub_gb_e444AAAAMAAJ`](https://archive.org/details/bub_gb_e444AAAAMAAJ) (739, copy B). Vol. III: [`bub_gb_q8c_AQAAIAAJ`](https://archive.org/details/bub_gb_q8c_AQAAIAAJ) (1014) and [`bub_gb_j484AAAAMAAJ`](https://archive.org/details/bub_gb_j484AAAAMAAJ) (1017). zeno.org's 1952/53 reprint is the third witness for the main text, as it was for vol. I.

**Shape of vol. II** (about 680 printed pages, about 230,000 words of German by the OCR's count):

| Half-volume | Book | Chapters | Pages |
|---|---|---|---|
| II.1 | One, 323–320 | 1 Alexander's death and the settlement at Babylon; 2 the Lamian War (323–322); 3 Perdiccas, Eumenes and the war against Ptolemy (322–321); 4 Triparadeisus to the death of Antipater (321–320) | 1–178 |
| II.1 | Two, 319–315 | 1 Polyperchon's regency, Eumenes' flight from Nora (319–316); 2 the eastern satrapies and Eumenes' end (318–315) | 179–324 |
| II.2 | Three, 316–301 | 1 the coalition against Antigonus (316–311); 2 the young king's murder (311–308); 3 the Greek states and Demetrius at Athens (308–306); 4 the year of the kings and Rhodes (306–302); 5 Ipsus (302–301) | 1–230 |
| II.2 | Four, 301–278 | 1 Demetrius in Greece and Macedonia (301–288); 2 Lysimachus, Seleucus, Ceraunus and the Celts (288–278), ending with the *Schluß* (pp. 357–358) | 231–358 |
| II.2 | Appendix (*Beilage*) | six inscriptions, from the return of the exiles to the archon year of Nicias | 359–399 |

**Shape of vol. III** (about 830 printed pages of text):

| Half-volume | Book | Chapters | Pages |
|---|---|---|---|
| III.1 | One, 280–262 | 1 survey of the Hellenistic world; 2 Pyrrhus in Italy and Sicily (280–275); 3 the Gallic invasion to the First Syrian War (275–262) | 1–284 |
| III.1 | Two, 262–239 | 1 the western states, the First Punic War and the Second Syrian War, Bactria and Parthia (262–247); 2 the Third Syrian War, Aratus and Agis (247–239) | 285–452 |
| III.2 | Three, 239–221 | 1 Seleucus II in the east, the Demetrian War, Illyria (239–227); 2 Cleomenes and Sellasia, with Droysen's closing remarks (227–221) | 1–186 |
| III.2 | *Beilage I* | the city foundations of Alexander and his successors | 187–358 |
| III.2 | *Beilage II* | the era of Aradus, the Macedonian king-list in Eusebius and the *Makedonische Zeittafel* (337–146) | 359–391 |

**First read:** II.1 pp. 3–39 (in the reader): Alexander's death, the generals' arrangement of the regency, the infantry proclaiming Arrhidaeus king against the cavalry, Meleager's death and the distribution of the satrapies.

**English:** none. The only complete translation is Bouché-Leclercq's French (1883–85).

**Build:** as for vol. I, with Tesseract run through `pixi exec --spec tesseract` and the `frak2021` model in `~/.cache/tessdata`. `hellenismusChapter` in `site.ts` takes the half-volume as `"II.1"` or `"II.2"`. Each chapter adds its names to the termbase and the glossary; check the existing glosses of persons who return with a new office (Perdiccas, Craterus, Seleucus).

## Usener, *Das Weihnachtsfest*

**Text:** *Religionsgeschichtliche Untersuchungen*, Teil 1: *Das Weihnachtsfest* (Bonn: Friedrich Cohen, 1889). It is set in roman type with nouns in lower case, as in *Götternamen*, so the reader's search hint and `lib/lemmas.ts` already handle its spelling. The second edition (1911) was revised by Lietzmann. Use Usener's own edition.

**Scans:** University of California copy, Google: [`religionsgeschi00usengoog`](https://archive.org/details/religionsgeschi00usengoog) (472 images, Teile 1–2 bound together).

**First read:** Usener's starting point, the Chronograph of 354, where 25 December first appears as the birthday of Christ, and his argument that Epiphany, not Christmas, was the older feast.

**English:** none.

*First decision:* Teil 1 alone, or with Teil 2 from the same volume.

## The quarrel over *The Birth of Tragedy* (1872–73)

**Texts:** Nietzsche, *Die Geburt der Tragödie aus dem Geiste der Musik* (Leipzig: E. W. Fritzsch, 1872); Wilamowitz, *Zukunftsphilologie! Eine Erwidrung auf Friedrich Nietzsches „Geburt der Tragödie“* (Berlin: Gebr. Borntraeger, 1872); Rohde, *Afterphilologie* (Leipzig: Fritzsch, 1872); and, to locate, Wilamowitz's *Zukunftsphilologie! Zweites Stück* (1873) and Wagner's open letter to Nietzsche (*Norddeutsche Allgemeine Zeitung*, 23 June 1872). Rohde is already in the reader, and Wilamowitz was Usener's student.

**Sources:** the Deutsches Textarchiv's TEI of the first edition, [`nietzsche_tragoedie_1872`](https://www.deutschestextarchiv.de/book/show/nietzsche_tragoedie_1872) (CC BY-SA 4.0), the same source family as the Zarathustra checkout; Wilamowitz from the Bayerische Staatsbibliothek (MDZ `bsb11009646`); Rohde from Google, [`bub_gb__o4uAAAAYAAJ`](https://archive.org/details/bub_gb__o4uAAAAYAAJ) (58 images).

**First read:** Wilamowitz's opening pages against §§1–2 of the *Geburt*, then Rohde's reply to the same charges.

**English:** the *Geburt* has public-domain translations (Haussmann, 1909). Wilamowitz's first pamphlet was translated by Postl, Babich and Schmid (*New Nietzsche Studies* 4, 2000; in copyright). No English of *Afterphilologie* was found.

*First decision:* put the *Geburt* in the Nietzsche reader beside *Zarathustra* and the pamphlets in `altertum`, cross-linked, or keep the whole quarrel together here.

## Eduard Meyer, *Caesars Monarchie und das Principat des Pompejus*

**Text:** *Innere Geschichte Roms von 66 bis 44 v. Chr.*, third edition (Stuttgart and Berlin: Cotta, 1922), the last in Meyer's lifetime (first edition 1918, second 1919). Its thesis is that Pompey's principate, not Caesar's monarchy, prefigured Augustus. It sits beside Mommsen's *Staatsrecht* and continues Meyer, whose Egypt is being built as the `meyer` collection.

**Scans:** University of California [`bub_gb_-7QxAQAAMAAJ`](https://archive.org/details/bub_gb_-7QxAQAAMAAJ) (661 images) and University of Minnesota [`bub_gb_fsAvAQAAMAAJ`](https://archive.org/details/bub_gb_fsAvAQAAMAAJ) (650); first edition, Toronto [`caesarsmonarchie00meyeuoft`](https://archive.org/details/caesarsmonarchie00meyeuoft).

**First read:** “Das Principat des Pompejus und Ciceros Bücher vom Staat” (3rd ed., from p. 174), where Meyer finds in Cicero's *De re publica* the theory behind Pompey's position.

**English:** none.

*First decision:* whether the third edition differs from the second; long Latin quotations from Cicero run through the notes, so word help needs a decision on Latin within German rows.

## Mommsen, *Römisches Strafrecht*

**Text:** Leipzig: Duncker & Humblot, 1899 (Binding's *Systematisches Handbuch der deutschen Rechtswissenschaft* I.4), in roman type like the *Staatsrecht*. Five books: I, the nature and limits of criminal law (pp. 1–134); II, the criminal authorities (135–338); III, criminal procedure (339–522); IV, the individual offenses (523–896); V, the penalties (897 to the end).

**Scans:** Toronto [`rmischesstrafrec00momm`](https://archive.org/details/rmischesstrafrec00momm) (1112 images), Harvard [`rmischesstrafre00mommgoog`](https://archive.org/details/rmischesstrafre00mommgoog) (1104), and the Bayerische Staatsbibliothek [`11834995bsb`](https://archive.org/details/11834995bsb) (1113).

**First read:** the preface, beginning “Rechtsgelehrte wie Historiker und Philologen sind darüber wohl einig, dass es der Wissenschaft an einem römischen Strafrecht fehlt”, then Book I.

**English:** none.

**Build:** a second Mommsen work in the `mommsen` collection, reusing its constitutional glossary. Book IV's offenses (*perduellio*, *maiestas*, *parricidium*, *repetundae*) need new entries.

## Seeck, *Geschichte des Untergangs der antiken Welt*

**Text:** six volumes, each with a separate *Anhang* of notes (Berlin: Siemenroth & Troschel, then Stuttgart: Metzler, 1895–1921). Volume I went through four editions; take the last edition Seeck revised of each volume. It is a history of the decline of antiquity written two decades before Spengler, and so a bridge to the Conservative Revolution shelf.

**Scans:** Toronto's set of 1921 (`geschichtedesunt02seecuoft` … `06seecuoft`, with `suppgeschichtedesunt02seecuoft` … for the *Anhänge*); University of California (`geschichtedesunt01seec` … `06seec`).

**First read:** vol. I, book 2, chapter 3, “Die Ausrottung der Besten”, Seeck's thesis that Rome's civil wars and proscriptions killed off its ablest men.

**English:** none.

*First decision:* whether the notes in the *Anhang* volumes attach to rows like footnotes or stand as a separate work.

## Pöhlmann, *Geschichte der sozialen Frage und des Sozialismus in der antiken Welt*

**Text:** second edition (Munich: C. H. Beck, 1912), two volumes, Fraktur. The first edition (1893–1901) was titled *Geschichte des antiken Kommunismus und Sozialismus*. The third (1925) adds an appendix by Friedrich Oertel, who died in 1975, so it stays out.

**Scans:** Internet Archive [`geschichtedersoz01phlm`](https://archive.org/details/geschichtedersoz01phlm) and [`geschichtedersoz02phlm`](https://archive.org/details/geschichtedersoz02phlm); first edition, Toronto `geschichtedesant01phuoft` and `02phuoft`. Check that the 1912 items are open, not lending copies.

**First read:** the Hellenistic state romances (Theopompus, Hecataeus of Abdera, Euhemerus, Iambulus): the utopias that Rohde's Part Two reads as forerunners of the novel, read here as social theory.

**English:** none.

## Burckhardt, *Griechische Kulturgeschichte*

**Text:** edited by Jacob Oeri from Burckhardt's lectures, four volumes (Berlin and Stuttgart: W. Spemann, 1898–1902), Fraktur.

**Scans:** Toronto vols. I–III (`griechischekultu01burcuoft`, `02`, `03`); vol. II also at the Pomeranian Digital Library (Gdańsk). Vol. IV has not been found on the Internet Archive.

**First read:** vol. I, “Die Polis” (pp. 57–90), Burckhardt's account of the Greek city as a state that claimed the whole citizen.

**English:** abridged only: *History of Greek Culture* (Hilty, 1963) and *The Greeks and Greek Civilization* (Stern, ed. Murray, 1998).

*First decision:* a source for vol. IV, or start with vol. I alone.

## Wilamowitz, *Der Glaube der Hellenen*

**Text:** two volumes (Berlin: Weidmann, 1931–32); the second was published after his death. It is Greek religion after Usener's *Götternamen*, by Usener's student.

**Scans:** vol. I from the Institute of Archaeology and Ethnology of the Polish Academy of Sciences (RCIN), on the Internet Archive as `rcin.org.pl.WA308_14755_II16636-T1_GLAUBE-DER-HELLENE_I_8314`; a microfilm (`MN40017ucmf_0`). Vol. II has only the 1955 reprint as a lending copy.

**English:** none.

*First decision:* wait for US public domain (vol. I on 1 January 2027, vol. II in 2028) before publishing, and find an open scan of vol. II.
