# How Usener's *Götternamen* was made

Hermann Usener, *Götternamen: Versuch einer Lehre von der religiösen Begriffsbildung* (Bonn: Friedrich Cohen, 1896),
the first edition, from the Harvard copy that Google scanned: Internet Archive item
[`gtternamenversu01usengoog`](https://archive.org/details/gtternamenversu01usengoog). The book is in the public domain.
So far the text covers the preface (pp. V–VII), the motto (p. 2) and sections 1–5 (pp. 3–73). The other texts of the
reader are described in [TEXT.md](TEXT.md).

1. Page images: `https://archive.org/download/gtternamenversu01usengoog/page/n<leaf>.jpg` (3104 × 4996). Printed page
   *p* is leaf *p* + 15; the preface is leaves 10–12.
2. Four OCRs of each page: the Archive's own of this copy and of a second Harvard copy of 1896
   ([`gtternamenversu00usengoog`](https://archive.org/details/gtternamenversu00usengoog), page *p* at leaf *p* + 14), and
   Apple Vision's (`tools/ocr.swift`) of both. None of them reads Greek.
3. Every page read against its image, then the Greek and the Sanskrit and other transliterated forms read a second
   time, letter by letter, on enlargements of each line; the second copy where the first is blurred or cut off. Every
   German word was checked against the four OCRs.
4. The text keeps the 1896 spelling and punctuation, Usener's lower-case nouns and his accented *éin* among them,
   joining only words hyphenated at line ends. Hyphens of the text (*götter- und heldengestalten*) and of stems cited
   as such (*παν-ϝαϝ-*, *sam-*) are kept.
5. The space the printer set before punctuation is dropped. Italics, letter-spacing and small capitals are not marked;
   Roman numerals set in small capitals are written as capitals.
6. Usener's single quotes are ‘ ’, his guillemets » «. Digamma is ϝ; a *j* in a Greek form (*κράν-ϳω*) is the Greek yot
   ϳ. Edition numbers are superscript digits (*I³*). The Greek raised stop is the middle dot · (U+00B7). Long and short
   marks on single letters are kept.
7. A row is the part of a paragraph on one page, cited page.part. A sentence that runs over a page break stays with the
   page it begins on, so 7.1 starts with the first sentence that begins on p. 7.
8. Usener numbers his footnotes through each section. A note's id is the page it is printed on and its number there;
   a note that runs onto the next page is joined to its beginning.

## What is left out

- The half-title, the dedication to Wilhelm and Karl Dilthey, the table of contents, running heads, page numbers and
  signatures.
- The bars Usener sets over a suffix or a group of letters (*ιδ* and *ιαδ* on p. 11, *της τηρ τωρ* on p. 7): the letters
  are kept, the bar is not.
- The footnote markers in the German: each footnote is attached to the row that carries its marker, and the English
  marks its place.
- The number that opens the first paragraph of each section: it goes into the section's heading, whose wording is the
  body's (section 1 prints no number).
- The register, whose entries in brackets are Usener's addenda.

## Misprints corrected

| Page | Print | Text |
| --- | --- | --- |
| 27 n. 78 | *Nilikien* | *Kilikien* |
| 31 | *Indräṇī* (a diaeresis for the macron) | *Indrāṇī* |
| 40 | *γῆν).* (a closing parenthesis without an opening one) | *γῆν.* |
| 40 n. 40 | *Ἐλλήνων* | *Ἑλλήνων* |
| 43 | *ὀλοιῆσι* | *ὀλοιῇσι* |
| 54 n. 16 | *δς* | *ὃς* |
| 57 n. 3 | *εὔδιε* with a breve over the υ in place of breathing and accent | *εὔδιε* |
| 65 | *znr* | *zur* |
| 68 | *zuruckzuführen* | *zurückzuführen* |
