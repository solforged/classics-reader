# How the German text was made

Theodor Mommsen, *Römisches Staatsrecht*, Bd. 1, 3rd edition (Leipzig: S. Hirzel, 1887), from the University of
Michigan copy that Google scanned: Internet Archive item
[`handbuchderrmis06wissgoog`](https://archive.org/details/handbuchderrmis06wissgoog) (its metadata says 1871; the
title page reads *Dritte Auflage*, 1887). The book is in the public domain.

1. Page images: `https://archive.org/download/handbuchderrmis06wissgoog/page/n<leaf>.jpg` (3310 × 5120). Printed page
   *p* of the text is leaf *p* + 33; the prefaces (pp. VII–XVI) are leaves 12–21.
2. Two OCRs of each page: the Archive's own (`_hocr_searchtext.txt.gz`, cut into pages by `_hocr_pageindex.json.gz`)
   and Apple Vision's (`tools/ocr.swift`, German). They fail differently: the Archive's misreads letters (*Beekersehen*,
   *nnd*, *Yon*), Apple's drops whole lines and misreads umlauts (*Handbtichern*).
3. A word-level diff of the two, hyphenation joined, and each disagreement decided against the page image. Paragraph
   breaks, footnotes and their numbers were read off the image.
4. The text keeps the 1887 spelling and punctuation, joining only words hyphenated at line ends. Hyphens that belong to
   the text (*Stück- und Flickwerk*) are kept. Mommsen's single quotes are ‘ ’.

## What is left out

- The running heads and page numbers (a row's id gives the page), the marginal summaries (they repeat the table of
  contents), and the page numbers of the second edition printed in the margin.
- The footnote markers in the German: each footnote is attached to the row on its page, and the English marks its
  place.

## Misprints corrected

| Page | Print | Text |
| --- | --- | --- |
| VIII | *eine weit grössere Ausdehung* | *Ausdehnung* |
| X | *geschehen ist,. zu bezeichnen* | *ist, zu* |
| XII | *das Wesen des Geschwornen darzustellen, Wenn daher* | *darzustellen. Wenn* |
| 13 | *Oberamt nnd* | *und* |
| 19 n. 2 | *S. 16 A 1* | *S. 16 A. 1* |
| 21 n. 3 | Zonaras quotation without its full stop | full stop added |
| 22 n. 1 | *astionum* (as the scan seems to read) | *actionum*, as in Dig. 19, 5, 2 |
| 26 n. 1 | *Polybios sagt (6. 12, 2)* | *(6, 12, 2)* |
| 35 | *resultßrende* (a damaged letter) | *resultirende* |
| 38 n. 4 | *funfzigtägige* | *fünfzigtägige* |
| 46 | *nicht gegeben hat. vielmehr* | *hat, vielmehr* |
| 55 n. 2 | *Liv. 22, 28* (of the Macedonian war of 557) | *32, 28* |
| 56 | *Zwar griff auch iu diese* | *in* |
| 56 n. 3 | *(Liv. 32, 28,.9)* | *(Liv. 32, 28, 9)* |
| 57 nn. 2, 4 | *Liv,* | *Liv.* |
| 57 n. 7 (on p. 58) | *iu den von Gellius* | *in* |
| 59 | *Domilicirung* | *Domicilirung* |
| 60 | *Titel zn geben* | *zu* |
| 61 | *zn entwickeln* | *zu* |
| 62 | *Kriegsgeschäfte, welcher innerhalb* | *welche* |
| 63 n. 2 | *templum verstauden*; *das juliche Municipalgesetz* | *verstanden*; *julische* |
| 64 | *auspiciumurbanum* | *auspicium urbanum* |
| 67 n. 4 | *propiusve it oppidum* | *id* |

# Rohde, *Der griechische Roman* (1876)

Erwin Rohde, *Der griechische Roman und seine Vorläufer* (Leipzig: Breitkopf und Härtel, 1876), the first edition,
from a copy Google scanned: Internet Archive item
[`bub_gb_Z8PDE6tgCX0C`](https://archive.org/details/bub_gb_Z8PDE6tgCX0C). The book is in the public domain. The second
(1900) and third (1914) editions, published after Rohde's death, add material; this text is the first edition of 1876.

1. Page images: `https://archive.org/download/bub_gb_Z8PDE6tgCX0C/page/n<leaf>.jpg` (2500 wide). Printed page *p* is
   leaf *p* + 17; the preface (pp. VII–X) is leaves 12–15.
2. Six OCRs of each page: the Archive's own of this copy and of two other copies of 1876
   ([`dergriechischer03rohdgoog`](https://archive.org/details/dergriechischer03rohdgoog),
   [`bub_gb_AGoNAAAAQAAJ`](https://archive.org/details/bub_gb_AGoNAAAAQAAJ)) and of the second edition
   ([`bub_gb_weFxAAAAIAAJ`](https://archive.org/details/bub_gb_weFxAAAAIAAJ), catalogued as 1876), and Apple Vision's
   (`tools/ocr.swift`, compiled with `swiftc`) of this copy and of `dergriechischer03rohdgoog`.
3. A word-level vote of the six, hyphenation joined, then every page read against its image. The Archive's OCRs of
   the different copies share errors (*Hesse* for *liesse*), so the vote only proposes; the image decides. Paragraph
   breaks, footnotes, note markers and the Greek were read off the image.
4. The text keeps the 1876 spelling and punctuation, joining only words hyphenated at line ends. The space the printer
   set before commas, colons and semicolons is dropped. Letter-spaced emphasis is not marked.
5. Rohde's guillemets » « and apostrophes ’ are kept, but not the » he repeats at the start of each line of a long
   quotation. The Greek raised stop is the middle dot · (U+00B7).

## What is left out

- The dedication to Otto Ribbeck, the table of contents, running heads, page numbers and signatures.
- The footnote markers in the German: each footnote is attached to the row that carries its marker, and the English
  marks its place.

The introduction has no printed heading; its title comes from the table of contents. Its numbered parts (2, 3) and
those of Parts One to Three are printed as headings, and their titles are the first sentence of their entries in the
table of contents.

## Misprints corrected

| Page | Print | Text |
| --- | --- | --- |
| 22 n. 1 | *an den Bergk achte* | *dachte* |
| 56 | *ἐρωτικόι* | *ἐρωτικοί* |
| 61 | *die Liebe aber der Hetärea aufbehalten* | *Hetäre* |
| 72 n. 3 (on p. 73) | *von der Lectüre des Antimachus herkommen läst* | *lässt* |
| 82 | *durchaus Mode. derartige abgeschlossene Bilder* | *Mode, derartige* |
| 85 n. 1 | *wie erklär* (at the foot of the page; p. 86 goes on *es sich*) | *erklärt* |
| 96 | *gewesen zu zein* | *sein* |
| 128 | *in seine Erzählung eindrängt. und* | *eindrängt, und* |
| 130 | *Methamorphosen* | *Metamorphosen* |
| 139 | *ursprünlich* | *ursprünglich* |
| 158 n. 2 (on p. 159) | *ein siebenbürgisches Märchen be* | *bei* |
| 169 | *Emfindungsweise* | *Empfindungsweise* |
| 169 | *nach der verlorenen Sicherhei des Lebens* (at the end of a line) | *Sicherheit* |
| 198 | *dem philosopischen Musterstaat* | *philosophischen* |
| 212 | the second note numbered *1)* | *2)* |
| 222 | *in die pragmatische Mythendeutung ein. zu deren Aufnahme* | *ein, zu* |
| 239 n. 2 (on p. 240) | *Hierocles in seinen abenteuerlichsn Φιλίστορες* | *abenteuerlichsten* |
| 247 n. 1 (on p. 248) | *welches Antheus den mit ihm Herumschwärmenden* | *Antheas* |
| 266 | *die wundenbarsten Nachrichten* | *wunderbarsten* |
| 272 | *760 Nächte«, Dinias der Arkader* | *»Dinias* |
| 274 | *jene aberteuerliche Gelehrsamkeit* | *abenteuerliche* |
| 280 | *die weltlenkende und vewirrende Macht* | *verwirrende* |
| 281 | *in dem Volksbewustsein* | *Volksbewusstsein* |
| 284 | *in einer ewig »jenseits» gelegenen Welt* | *»jenseits«* |
| 288 | *in leidlichem Frieden blühen- / ten Städten* | *blühenden* |
| 328 | *fördersam ent- / entgegenkamen* (the syllable repeated across the line break) | *entgegenkamen* |
| 331 | *eingemauerte antike Bruckstücke* | *Bruchstücke* |
| 346 n. 2 | *Schauplatzt* | *Schauplatz* |
