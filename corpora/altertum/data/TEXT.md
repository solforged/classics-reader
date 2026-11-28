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
