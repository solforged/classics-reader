# Classics Reader

Static parallel-text readers modelled on [The Aristotle Reader](https://aristotle.johnhboyer.com).
Each reader is one site built from the same pages: the original language sits beside an English
translation (in the public domain, except the Muqaddimah Reader's new one and Svarlien's CC BY-SA
Pindar), one aligned stanza, verse, chapter or paragraph per row.

The readers began as one author or work each ("The Homer Reader"). As they grow, a language's texts
become one reader named for the language, with each author a collection in it, as in **Ancient Greek**
and **Latin**. The other readers keep their names until their languages gain more texts.

The Bible's texts are the exception: each keeps a reader of its own in the library's Bible
section, so neither the Greek New Testament nor the Septuagint is a collection of Ancient Greek.

- **The Edda Reader**: the Poetic and Prose Eddas in Old Norse.
- **The Gītā Reader**: the Bhagavadgītā, all 18 chapters, in Sanskrit (IAST or Devanagari).
- **Latin**: Vergil’s Aeneid, all twelve books, Horace’s Odes, all four books, Cicero’s four speeches
  *In Catilinam* and dialogues *De Senectute* and *De Amicitia*, and Boethius’s *Consolation of
  Philosophy*, all five books.
- **The Old English Reader**: *Apollonius of Tyre* and the West-Saxon Gospel of Mark.
- **Ancient Greek**: Homer's Iliad and Odyssey, book 1 of each, Hesiod's Works and Days and Theogony
  in full, Pindar's 45 victory odes, the whole of Herodotus's Histories, Thucydides' Peloponnesian
  War, Xenophon's Hellenica and Anabasis, Plutarch's Parallel Lives, and the prologue and first
  eight books of Anna Komnene's Alexiad.
- **The Tanakh Reader**: the whole Hebrew Bible, all 39 books, in Hebrew and Aramaic.
- **The Greek New Testament Reader**: the whole New Testament, all 27 books, in Koine Greek.
- **The Septuagint Reader**: the Greek Old Testament, all 59 books of Rahlfs's edition, in Koine Greek.
- **The Analects Reader**: the Analects of Confucius, all 20 books, in Classical Chinese.
- **The Dante Reader**: the Divine Comedy, all 100 cantos, in Dante's Italian.
- **The Machiavelli Reader**: *Il Principe*, the dedication and all 26 chapters, *Dell'arte della guerra*, the proemio and all seven books, and the *Discorsi sopra la prima deca di Tito Livio*, the dedication and all three books, in Italian.
- **The Muqaddimah Reader**: Ibn Khaldūn's preface, the Introduction, and Book One's preface and six prefatory discussions, in Arabic.
- **The Old Church Slavonic Reader**: the four Gospels of the Codex Marianus, in Old Church Slavonic.
- **The Gothic Reader**: what survives of Wulfila's Bible, the Gospels and the Epistles of Paul, in Gothic.
- **The Vulgate Reader**: the Vulgate, all 73 books of the Old and New Testaments, in Latin.
- **The Nibelungenlied Reader**: the Nibelungenlied, all 39 adventures, in Middle High German.
- **The Shahnameh Reader**: the story of Rostam and Sohrab from Ferdowsi's *Shahnameh*, in Persian.
- **The Bogdanov Reader**: Alexander Bogdanov’s *Empiriomonism* (Book I, Essay 1: *The Ideal of Cognition*, Introduction and Section I), in Russian.
- **The Conservative Revolution Reader**: chapters and essays from Moeller van den Bruck (*Der preußische Stil* I–IV; *Das dritte Reich* Preface and I–III), Ernst Jünger (*Sizilischer Brief*; *Das abenteuerliche Herz* 2nd ed., pieces 1–47), Hans Freyer (*Soziologie als Wirklichkeitswissenschaft* Introduction and I §§ 1–7), and Oswald Spengler (*Urfragen* I–III), in German.

The library groups readers into thematic sections (`SECTIONS` in `src/sites/registry.ts`): **Classics** (the ancient,
medieval and early modern readers), **The Bible** (the Hebrew Bible and the Greek New Testament in their own
languages, then their early translations: the Septuagint, Wulfila's Gothic, Jerome's Vulgate and the Old Church Slavonic Gospels), **Marx & the Radical
Left** (starting with Bogdanov), **Russian Cosmism**, and **German Conservative Revolution**. Keeping sections as
library-level metadata leaves reader URLs flat (`/<id>/`) and lets shared language packs serve multiple sections.

For possible additions, see [What to read next](docs/reader-candidates.md): candidate works, first passages to try, and the texts and language support each would need.

## Navigation

- **Library.** The combined site (`bun run build:site`) serves every reader from one server: the
  library page at `/` lists the readers by language, takes a citation of any work in its go-to box,
  and offers to continue at the latest place read in any reader. Each reader lives at `/<id>/`.
- **Breadcrumbs.** Library › reader › collection › work. Each crumb's ▾ lists the other items at its
  level; the reader's crumb lists the other readers. The library crumb appears only on the combined
  site. The collection level appears only in a reader with several collections: the Edda has pages
  for the Poetic Edda (`/poetic-edda/`) and the Prose Edda (`/prose-edda/`).
- **Go-to.** The box in a work's toolbar takes a place in the open work (`45`, `1 23`, `1:23`) or a
  citation of any work in the reader (`Háv 77`, `BhG 2.47`, `Aen. 1.157`; accents and case are
  optional). On the combined site it also reaches the other readers (`Gen 3:1` from the Edda): the
  reader's own works come first, so `Od 5` in the Edda is Oddrúnargrátr, while `Od 1.33`, which a
  stanza number cannot hold, is the Odyssey. Anything else with words opens search.
- **Outline.** The rail beside the text (or the Outline sheet on narrower screens) lists a prose
  work's chapters with their headings, or an epic's paragraphs by first line and opening words, and
  then the other works of the collection. It marks where the reader is.
- **Position bar.** It holds the previous and next outline entry, progress through the work, and the
  previous and next work.
- **Word panel.** Its back button returns to the word shown before.

## The Edda Reader

- Click any Old Norse word for its lemma, morphology and dictionary entries (Zoëga,
  Cleasby–Vigfússon, Wiktionary), or, for names, Bellows's index of proper names.
- The panel also shows the word's declension or conjugation table, with the clicked form
  highlighted and the forms attested in the Eddas marked.
- Bellows's notes open from the `n` markers beside his stanzas.
- Every row has a stable anchor (`/voluspa/#45`); the margin number copies a link.
- Full-text search covers both languages, and accents are optional (`thorr` finds *Þórr*).
- The lexicon lists 4,600 lemmas with frequency by work and a concordance.
- Views: Old Norse, both, or English; night mode; print; continue reading.

### Texts

| Side | Poetic Edda | Snorri's Edda |
|---|---|---|
| Old Norse | Codex Regius, EAE electronic edition (2024, CC BY-SA 4.0), with per-word lemma and morphology; Bugge (1867) for poems outside the Codex Regius and for Sigrdrífumál 30–37 | Guðni Jónsson's text via Icelandic Wikisource (CC BY-SA 4.0) |
| English | Bellows (1923) | Brodeur (1916). Brodeur did not translate Háttatal, so it is shown in Old Norse only |

See `corpora/edda/Sources.astro` (served at `/sources/`) for full credits and licences.
[The Edda source manifest](corpora/edda/sources.ts) pins revisions and checksums. Run
`READER=edda bun run fetch --check` to check the cache without downloading. Fetch and build both
reject drift. Brodeur’s checksums exclude HTML comments: Wikisource puts fresh timing reports in
them even on old revisions. To update a source, compare the old and new text and generated works
before committing a new revision and checksum.

Codex Regius words use the edition's own annotation. Other texts get *candidate*
analyses: spellings the edition annotates elsewhere (most frequent first), then
Wiktionary inflection tables, then Bellows's name index for capitalized words.
Lookup bridges the prose's middle-voice *-st* to Wiktionary's *-sk*, and Bugge's
unaccented manuscript spellings match accented and unaccented forms alike.
About 80–93% of those words get a candidate. A Wiktionary headword that is only
another spelling of a word the edition lemmatizes (*ec*, *enginn*, *sunr*) reads
as that word (*ek*, *engi*, *sonr*). When the edition annotates a word only in its
own spelling (*að* for the prose's *at*), those readings come before Wiktionary's,
and Wiktionary-only readings are ordered by how often the edition uses the word.
Name readings get case and number when the written form matches the name's table.

A Wiktionary candidate such as the contraction *skaltu* can supply a headword but no grammatical
class. The reader labels it “unclassified word” rather than guessing a class. The Edda build checks
every distinct morphology it publishes and stops on an unrecognised word class, feature or value.

Dictionary lookup bridges the edition's spellings to the dictionaries' headwords
(*loft*/*lopt*, *ǿði*/*œði*) and splits unlisted compounds into listed parts
(`corpora/edda/build.ts`). The panel renders Zoëga's entries as numbered senses and
opens the homograph section that fits the reading (`src/lib/entry.ts`). Enclitic
suffixes (*-a*, *-at*, *-gi*) get their own short entries rather than the folded
homograph *a*/*at*/*gi*.

Inflection tables count each word of an enclitic group by its own written part,
so *skulu*'s table lists *skal* for *skalat*, not the whole written form. Verb
tables open the block holding the clicked form, decline past participles where
Wiktionary gives the participle's table, and note the text's spelling when the
table spells the form differently (*skoðask*, here *skoðast*). Comparatives the
edition files under their own headword (*betri*, *meiri*) use the positive's
table, so superlatives such as *beztr* land on a cell, and compound adjectives and
nouns without a table are declined like their last part (*ósnjallr* like
*snjallr*, *árdagr* like *dagr*). Where every attested form of a cell is spelled
differently from the table (*álfa* against Wiktionary's *alfa*), the cell shows
the edition's spelling and keeps the table's in its tooltip.

The edition tags pronouns without their kind, so the build adds it from the lemma
(personal, reflexive, demonstrative, article, possessive, interrogative,
indefinite); possessives name their personal pronoun (*minn*, possessive of *ek*).
The lexicon gives a spelling one page per word class when it is clearly two words
(*vit* "consciousness" and *vit* "we two" at `/lexicon/vit-pron/`), and each page's
gloss comes from the dictionary section for that class.

## The Gītā Reader

The Sanskrit of all 700 verses uses the lemma and morphology of the Digital Corpus of Sanskrit
(Oliver Hellwig, CC BY 4.0); the English is Annie Besant's fourth edition (1922), aligned verse by
verse. Chapters 1 and 2 show Besant's sandhied Devanagari text, transliterated into IAST and aligned
to the DCS analyses; chapters 3–18 retain the DCS surface text. A written form that joins words by
sandhi or in a compound (*parayopetāste*) opens one card per word, each with its segmented form,
grammar and entry from the DCS dictionary; a single word whose written form sandhi changed (*mano*) shows
its segmented form (*manaḥ*) too. Of the thirteen written forms DCS leaves unannotated (Besant's
extra speaker captions, *vidhīyate* at 2.67, four words in chapter 13), all but *tajjyotis* show
*candidate* analyses that DCS gives the same form elsewhere. Search ignores IAST diacritics (`sraddha` finds *śraddhā*)
and accepts Devanagari (`श्रद्धा` finds *śraddhā* too), in the search page and the lexicon filter. It treats
anusvāra and a class nasal before a stop as the same letter (`saṃjaya` finds *sañjaya*). Queries also match
the words as DCS segments them, so `"parayā upetāḥ"` finds *parayopetāste* and `manah` finds *mano*;
`search.json` carries those segmentations per verse (`scripts/core/outputs.ts`). Old Norse forms the edition
splits into a word and an enclitic (*vildu*, segmented *vild u*) match the same way.
The top-bar toggle shows the Sanskrit in Devanagari on every page (`packs/san/script.ts`,
`src/scripts/script.ts`); text is still stored, searched and linked in IAST. Credits are in
`corpora/gita/Sources.astro`.

## Latin

One reader at `/latin/`, with a page for each collection (`/latin/vergil/`, `/latin/horace/`,
`/latin/cicero/` and `/latin/boethius/`). The collections share the dictionaries, inflection tables,
lexicon and search. The combined site forwards the old `/aeneid/`, `/horace/` and `/cicero/`
addresses to their collections and works.

The annotation of Vergil, Horace and Cicero comes from the LASLA corpus (Université de Liège, via
CIRCSE), **CC BY-NC-SA 4.0**: LASLA's data and the word data built from it are for non-commercial use
only, with attribution and under the same licence. Boethius's is machine-tagged in LASLA's
conventions and checked by hand (below), under the same licence.

When LASLA's edition prints another word, candidates come from the readings LASLA gives that form
elsewhere in the Latin texts.

### Vergil

The Latin is Greenough's text (1881) from Perseus, one work per book and one row per paragraph of his,
beside Theodore C. Williams's blank-verse English (1910), whose paragraphs Perseus numbers by the same
Latin lines. Every fifth line is numbered; the go-to box and links accept a line inside a paragraph
(`/aeneid-1/#1.23`), and the concordance cites lines. Search ignores macrons, case, and v/u and j/i
(`uirum` finds *virum*).

A paragraph of Williams's own inside one of Greenough's is a stanza of its own. A paragraph that
begins inside a line (2.13, 10.62) divides the line between two rows, and both parts keep its number.
Greenough prints 10.717–718 before 714–716, and so does the reader.

`corpora/latin/vergil/lib/perseus.ts` corrects Perseus's slips: four paragraph numbers (7.706, 11.399,
12.672, 12.728) and nineteen mistyped words (`MISTYPED`: *Pota* for *vota*, 5.514). Credits are in
`corpora/latin/Sources.astro`.

LASLA follows another edition, so `corpora/latin/vergil/alignment.ts` pairs each printed word with
LASLA's word on the same line. Other spellings (*ruunt*, LASLA *ruont*) and words one edition joins
and the other splits (*cupido est*, LASLA *cupidost*) keep LASLA's annotation. The 225 words where
Greenough prints another word or another form (`READINGS`: *adoret*, LASLA *adorat*) get candidate
analyses LASLA gives the same form elsewhere in the Latin texts.

So do the words of the eleven lines LASLA's edition leaves out (`OMITTED`) and the words only
Greenough prints (`UNEVEN`, which also lists the words only LASLA's edition has, left out). Four pairs
of lines LASLA divides differently (`SHIFTED`) are aligned together; a line whose words still do not
pair stops the build. Words joined by *-que*, *-ne* or *-ve* open one card per word.

The dictionary is Frieze's Aeneid vocabulary as revised by Dickinson College Commentaries (CC BY-SA
4.0), which DCC keyed to LASLA's lemmas; lemmas show its headword form (*canō*, *vir*), and where a
lemma has several entries (*ut*), each LASLA homograph takes the entry with its Aeneid count and the
panel opens the entries for the word's class. Lewis and Short (Perseus, CC BY-SA 4.0) follows, closed;
it is open for a word Frieze lacks.

The word panel and lemma pages show the word's declension or conjugation from Wiktionary (CC BY-SA
4.0), highlighting the clicked form and marking the forms LASLA attests. A verb's table holds every
tense, mood and voice, its infinitives, gerund and supine, and its declined participles and gerundive,
so *ruptīs* lands on its case. The perfect passive is written out (*ruptus sum*); deponents use the
active tables, as Wiktionary files them.

An adjective's table adds its comparative and superlative (*superus*: *suprēmus* and *summus*); where
LASLA and Wiktionary disagree about a word's degree (*prīmus* a superlative), the table follows LASLA.
A form the text uses that the table lacks is shown in italics beside the table's (*superum* by
*superōrum*, *olli* by *illī*).

Words Wiktionary has no Latin page for, mostly names (*Hector*, *Eurus*), get a table of their
attested forms when they have two or more.

The shared extract `packs/lat/data/wiktionary.jsonl.gz` holds lemmas from all collections and the
participles and comparison forms their entries name. Fetch checks the SHA-256 of the uncompressed
JSONL in `packs/lat/build/wiktionary.ts`; it needs no Wiktionary download. To regenerate the extract,
run `READER=latin bun run fetch --kaikki`. It caches the dump under `.cache/sources/latin/`. Review
the changed tables before updating the pin.

### Horace

The Latin is Shorey and Laing's text (1919) from Perseus, one ode per work and one row per stanza,
beside John Conington's rhymed English (1882), which keeps the Latin's line count. The fourteen odes
printed without stanzas, and 1.8 and 3.6, where Conington's count differs, are one row each.
Conington left out 1.25, 2.5, 3.20 and 4.10, which are shown in Latin only. Citations run book, ode
and line (`Carm. 1.9.5`).

The annotation is LASLA's (**CC BY-NC-SA 4.0**), aligned an ode at a time, as LASLA divides the
lines of 3.12 differently. Fifteen words where Shorey and Laing print another reading
(`corpora/latin/horace/alignment.ts`) get candidate analyses. A word broken across two lines (*u-*|*xorius*)
opens from either part, and counts once for each.

### Cicero

The four speeches against Catiline are Clark's Latin (1908) beside Yonge's English (1856), with
Yonge's argument before each. *De Senectute* and *De Amicitia* are Falconer's Loeb (1923), Latin
and English. All come from Perseus, one work per speech or dialogue.

Each row is a section, numbered alike in the Latin, the English and LASLA, with the edition's
paragraphs, verse quotations and speakers. Citations run work and section (`Cat. 1.5`, `Amic. 27`).

LASLA's annotation (**CC BY-NC-SA 4.0**) follows other editions, so each section is aligned whole
(`alignProse` in `packs/lat/build/align.ts`). Other spellings (*optume*, *adsentatio*) keep LASLA's
analysis unless LASLA writes the printed form elsewhere as another form. Other words, about 1%, get
the analyses LASLA gives the same form elsewhere.

The conversion damages twenty joined forms (*nonne*, *etsi*), which `repairLasla` restores.

### Boethius

The *Consolation of Philosophy*, one work per book, is Rand's Latin beside the English of "I. T."
(1609) as Stewart revised it, facing each other in the Loeb of 1918, from Project Gutenberg's
transcription (#13316, pinned by hash). Its 78 sections keep their numbering: a meter is one row,
its lines numbered (`Cons. 1.m1.5`); a prose is divided into passages, grouped by hand
(`corpora/latin/boethius/data/rows/`), that end where the Latin and the English reach the same point
(`Cons. 4.p6.3`), 270 rows in all.

¶ marks a passage that opens one of Rand's paragraphs; where I. T. runs the end of a paragraph into
a Greek quotation set apart (I.p5, III.p6, IV.p6, V.p3), the passage holds both. The transcription
gives the Greek in Latin letters, which `GREEK` in `edition.ts` replaces with the Loeb's Greek; Greek
words get no analysis.

`LATIN_FIXES` mends two misreadings of the Loeb (*potent* for *poterit*, IV.p6; *leuata* for
*leuato*, V.m5), checked against the scan. Rand's apparatus is left out; Stewart's 77 notes open
from the English.

No hand-annotated Boethius exists, so the morphology is machine-tagged: UDPipe 2 with the model
trained on LASLA's annotation (`latin-circse-ud-2.17-251125`; the service marks its output CC
BY-NC-SA), normalized to LASLA's features and spellings of lemmas, then checked by hand word by word
(lemma, part of speech, features, LASLA's homograph number) and made consistent across the sections.

An independent reading of 2,360 sampled words after that corrected 200 (8.5%), mostly features LASLA
sets by convention (about 2% changed the analysis), so all 25,062 words were read a second time (467
corrections). A last independent reading of 2,101 other sampled words found 10 errors of analysis
(0.5%) and 10 of convention, which were corrected.

The CoNLL-U is vendored in `corpora/latin/boethius/data/conllu/`, one file per section, pinned
together by `ANNOTATION_SHA`. Lemmas are looked up in Lewis and Short and Wiktionary as for the other
Latin texts. Credits are in `corpora/latin/boethius/Sources.astro`.

## The Old English Reader

Both texts and their annotation come from the ISWOC treebank (Kristin Bech, University of Oslo), whose
lemma and morphology were reviewed by hand for every sentence: **CC BY-NC-SA 4.0**, so the reader's
Old English data is for non-commercial use only. *Apollonius of Tyre* is ISWOC's text, which follows
Goolden's edition (1958); its 22 chapters face Benjamin Thorpe's literal translation (1834), cut by
hand at the Old English chapter openings, with the passages Thorpe supplied from the Latin left out.
The Gospel of Mark is Skeat's text, one verse per row beside the King James Version; the seven verses
the edition lacks show the English alone. `packs/ang/build/morph.ts` converts ISWOC's PROIEL tags to
UD; a value ISWOC leaves undecided (accusative or dative) is shown as such. Written forms of two
words (*næs*, *nolde*) open two cards. Lemmas show Bosworth–Toller's headwords with macrons
(*hālig*); its entries (CC BY 4.0) cover 99.8% of the words that are not names, Wiktionary most of
the rest, and a hand-written glossary (`corpora/oldenglish/names.ts`) the 98 names. Search ignores
length marks and case and accepts *th* for þ and ð and *ae* for æ (`thaet` finds *þæt*). Credits are
in `corpora/oldenglish/Sources.astro`.

The word panel and lemma pages show Wiktionary's declension or conjugation, as in Latin,
from the same pinned kaikki.org file. Spellings the table lacks are shown in italics beside its own
(*hi* by *hīe*, *synt* by *sind*). A spelling Wiktionary only points from (*eal*) takes its target's
table (*eall*).

Participles land on the participle's row, as Wiktionary does not decline them. 93.4% of the
inflected words ISWOC annotates get a Wiktionary table; the rest, mostly names, show their attested
forms.

## Ancient Greek

One reader at `/greek/`, with a collection page for each author (`/greek/homer/`, `/greek/hesiod/`,
`/greek/pindar/`, `/greek/herodotus/`, `/greek/thucydides/`, `/greek/xenophon/`, `/greek/plutarch/`,
`/greek/anna/`).
The collections keep their own editions, annotation, translations and exception tables under
`corpora/greek/<collection>/`, and share one dictionary lookup, one set of inflection tables, one
lexicon and one search. The combined site forwards the old `/homer/` and `/pindar/` addresses to
the new pages (`MOVED` in `src/sites/registry.ts`). Search ignores accents, breathings and case
(`μηνιν` finds *μῆνιν*). Credits are in `corpora/greek/Sources.astro` and each collection's
`Sources.astro`.

The dictionaries are Autenrieth's Homeric dictionary, for Homer's lemmas only, then the Middle
Liddell and LSJ (Perseus, CC BY-SA), with LSJ's longest entries cut after a whole sense
(`packs/grc/build/lookup.ts`). A lemma found only by ignoring an accent (or, failing that, the iota
subscript: GLAUx's *ἀποθνῄσκω*) says so. Names may lack an entry, as most of Pindar's do; any other lemma without one must be listed in a collection's
`NO_ENTRY`.

The word panel and lemma pages show Wiktionary's declension or conjugation, as in Latin.
Where Wiktionary gives an Epic table beside the Attic one, the two are tabs, opening on the one that
has the clicked form; other dialects are left out. A verb's table holds every tense, mood and voice
Wiktionary gives, the dual where it has one, and its participles, declined from their own entries.

A form the text uses that a table lacks is shown in italics beside it (*Ὀδυσῆος* by *Ὀδυσσῆος*),
with accents, the movable nu and elision ignored (*ἐστιν* is *ἐστί*, *δʼ* is *δέ*). The build reads
one extract of kaikki.org's Ancient Greek dump for every collection, kept gzipped in
`corpora/greek/data/wiktionary.jsonl.gz` (75 MB of JSON, 4.7 MB gzipped) and its text pinned in
`corpora/greek/sources.ts`;
`bun corpora/greek/fetch.ts --kaikki` streams the current 400 MB dump and rewrites it.

### Homer

Iliad 1 and Odyssey 1 in the Monro–Allen text from Perseus, with lemma and morphology from the
Ancient Greek Dependency Treebank 2.1 (CC BY-SA 3.0 US), which annotates that text. The treebank's
line citations are unreliable in Odyssey 1.95–269, so `corpora/greek/homer/alignment.ts` pairs words
by sequence; `annotation.ts` lists the 23 tokens the treebank leaves untagged or splits wrongly and
the lemmas it misspells, and the build stops on an entry it does not use. Each row is a Loeb page (a
Perseus card), with A. T. Murray's prose translation of the same page (1924 and 1919, public domain);
Murray's five-line marks fall mid-sentence and are not used. Lines are numbered as in the Aeneid
(`Il. 1.33`). *οὐδέ* and *μηδέ*, which the treebank divides, open two cards.

### Hesiod

The complete *Works and Days* and *Theogony* in Hugh G. Evelyn-White's Loeb Greek and facing English
(1914, Perseus's CC BY-SA 4.0 encodings), with his notes. The lemma and grammar come from the manual
Perseus treebank as distributed in GLAUx 2.1. `corpora/greek/hesiod/annotation.ts` records the few
different readings and dictionary headwords.

The facing rows follow Perseus's cards, with exact
citations for lettered verses (e.g. `Op. 169a`, `Theog. 929e`). The Greek retains Evelyn-White's
verse order, including transpositions and the gap at *Works and Days* 310, and brackets editorial
deletions even where the English translates them.

### Pindar

The Olympian, Pythian, Nemean and Isthmian odes in Sandys's Loeb text (1915) from Perseus, one work
per ode, cited `O. 1.1`, `P. 4.200`, `N. 3.10`, `I. 2.5`. Each row is a strophe, antistrophe or
epode. Lines are numbered as in Homer; Isthmian 4's half-lines 17b and 18b are printed with the
lines before them.

The English is Diane Arnson Svarlien's (1990), which Perseus publishes under CC BY-SA 4.0. Her
passages are keyed to the Greek line they open at and break where the strophes do. Her notes open
from the `n` markers.

No treebank annotates Pindar by hand, so lemma and morphology come from GLAUx 2.1 (KU Leuven,
CC BY-SA 4.0), a tagger's annotation of the same Perseus text. `packs/grc/build/glaux.ts` reads it
and Homer's tag table converts it. It is not reviewed word by word.

`corpora/greek/lib/glaux.ts` pairs words by sequence, reading GLAUx's divided words (*οὐ* +
*-δʼ*) and crases (*τω-* + *τωὔτʼ*). `annotation.ts` lists the slips in the Perseus text, the words
GLAUx spells otherwise, and the lemmas no dictionary knows. Those are repaired from the LSJ's
citation of the line where it has one (Doric *ταύταν* was a lemma of its own, *ἐσλῶν* a verb). The
build stops on an entry it does not use. Pindar's Doric forms are mostly shown in italics beside
Wiktionary's tables.

### Herodotus and Thucydides

The Histories in Godley's Loeb text (1920–1925) and the Peloponnesian War in Jones's Oxford text
(1910), both from Perseus, one work per book (`Hdt. 1`, `Thuc. 2`) and one section per row, cited
`Hdt. 1.47.3`. The English beside them is Godley's own (with his 528 notes) and Crawley's (1874),
which Perseus divides into the Greek's sections.

Verse quoted in a section, such as an oracle, is set as a stanza; a speech keeps its speaker. A
section that opens a paragraph of the Greek opens with ¶; the others carry on the paragraph before
them (`Row.continues`).

Both take lemma and morphology from GLAUx 2.1, which annotates the same Perseus texts: nearly half
of Herodotus's sentences and a fifth of Thucydides' were checked by its annotators, the rest are
its tagger's. One build serves both (`corpora/greek/prose.ts`, with the parser in
`lib/prose.ts`); each history's `annotation.ts` holds its exceptions, and the build stops on one
it does not use.

GLAUx annotates an older state of the Perseus files, so the Greek has a few slips
since (`TEXT_FIXES`, checked against the English) and GLAUx a few of its own (`VARIANTS`, with
`TAG_PATCHES` where it then analysed another word). Its lemmas in Ionic or rare spellings are mapped
to the dictionaries' headwords (`LEMMA_FIXES`); names whose lemma GLAUx spelt as an English
transliteration in Greek letters (*τηεριμενες*) take their printed form.

### Xenophon

The Hellenica and the Anabasis in Marchant's Oxford text (1900, 1904) from Perseus, one work per
book (`Xen. Hell. 2`, `Xen. Anab. 4`), cited and cut as the histories are (`Xen. Anab. 4.7.24`),
beside Brownson's Loeb translation (1918–1922) with his notes, which in the Hellenica include his
marginal years.

The build is the histories'. GLAUx 2.1 annotates the same texts, about one sentence in ten of the
Hellenica by hand and the rest by its tagger; its lemmas that are not a dictionary's headword are
mapped in `annotation.ts`. Words Marchant marks as corrupt (`<sic>` standing alone) are set between
cruxes.

Perseus marks Brownson's quotations up (`<said>`, `<q>`) rather than printing their marks, as it
does Perrin's in Plutarch. `lib/prose.ts` sets the marks, single within double, and leaves the
closing mark off a speech that runs on into the next section (`rend="merge"`), reopening it where
a paragraph opens.

### Plutarch

The Parallel Lives in Perrin's Loeb text (1914–1926) from Perseus, beside Perrin's own English
(with his notes): all fifty lives and the eighteen comparisons that survive, one work each, grouped
by pair on the collection page, with the four unpaired lives at the end. Each row is a section,
cited `Plut. Alex. 1.1` or `Plut. Comp. Thes. Rom. 1.1`. Agis and Cleomenes share a Perseus file,
as do the Gracchi; each life is a work of its own.

The build is the histories' (`corpora/greek/prose.ts`); lemma and morphology come from GLAUx 2.1,
about one sentence in twenty checked by its annotators.

Perseus's Plutarch has many slips where a page break fell inside a word: the word printed in
pieces or run into the next, stray letters, a letter misread. GLAUx annotates the pieces as words
of their own, so `lib/glaux.ts` lets a printed word take up to five tokens. `annotation.ts` gives
the whole word's analysis (`ANALYSES`), the repair of a slip GLAUx read as another word
(`MISREAD`), the words to divide (`RUN_TOGETHER`), and the Latin words Plutarch transliterates,
which no dictionary of Greek lists (`LATIN`).

### Anna Komnene

The prologue and first eight books of the Alexiad (`Alex. Prol.`, `Alex. 1`–`Alex. 8`), in
Reifferscheid's Teubner text (1884) as First1KGreek transcribes it (`tlg2703.tlg001.1st1K-grc2`, CC
BY-SA 4.0), beside Dawes's translation (1928) from English Wikisource, each page pinned to a
revision.

The free texts divide the Alexiad no further than the chapter, so a row is a chapter, cited
`Alex. 1.3`; Dawes numbers the Preface's chapters in her text, and `lib/dawes.ts` drops the page
numbers Wikisource keeps in brackets. `lib/first1k.ts` reads the TEI, leaving out the apparatus and
joining words broken at a line's end.

First1K's text is OCR, corrected but not proofread: it drops and repeats words, sets apparatus words
inside words broken at a page's end and misreads accents. In `Alex. 5.7` it sets page 176 of
volume 2 (Book 13) in place of volume 1's, which `annotation.ts` restores whole.

Every page was compared with a scan on the Internet Archive (Toronto's copy of volume 1, Oxford's of
volume 2 for Book 8), and `annotation.ts` repairs each difference (`TEXT_FIXES`, about 1,600);
`build.ts` also stops on a word that cannot be as printed.

No annotation of the Alexiad exists, so `tools/tag.ts` makes one: UDPipe 2's Ancient Greek model
(LINDAT's service, output CC BY-NC-SA 4.0) tags the build's own words, and where its lemma is no
dictionary's headword the lemma of CLTK's table of Morpheus analyses takes its place. The output is
kept in `corpora/greek/anna/data/` and pinned by SHA-256 (`CONLLU_SHA`); the build stops if the text
no longer matches it. Rerun the tagger after changing the text: `bun corpora/greek/anna/tools/tag.ts`.

`annotation.ts` repairs the analyses found wrong (`TAG_PATCHES`, `LEMMA_FIXES`) and lists the
Byzantine words no dictionary has (`NO_ENTRY`); the rest is the tagger's, not checked word by word.

## The Tanakh Reader

The 39 books of the Hebrew Bible, one work per book and one verse per row, in the Westminster
Leningrad Codex with the lemma and morphology of the Open Scriptures Hebrew Bible (CC BY 4.0),
beside the Jewish Publication Society's translation (1917), in the order of the printed Hebrew
Bible: Torah, Nevi'im, Ketuvim. The Hebrew keeps its vowel points and drops the cantillation
marks; it reads right to left, with the English on the left.

A written word holds one to four morphemes (preposition, article, conjunction, stem, suffix) and
opens a card for each. The Aramaic of Daniel and Ezra has its own stems and the Aramaic entries of
the lexicon.

Lemmas are Brown–Driver–Briggs headwords through the Open Scriptures Hebrew Lexicon;
1,894 entries without a definition there (mostly names) show the lexicon's gloss. Where a word is
read otherwise than written, the reader prints the qere and its card names the ketiv.

eBible's JPS numbers the verses as the King James Version does but marks where each Hebrew verse
begins; the build cuts the English at those marks (`corpora/tanakh/lib/jps.ts`, corrections in
`alignment.ts`). Chapters form the outline, and go-to accepts `Gen 3:1`, `1 Sam 3:4`, `Ps 23` or a
bare chapter number. Search ignores points and accents and folds final letters (`בראשית` finds
*בְּרֵאשִׁית*). Credits are in `corpora/tanakh/Sources.astro`.

## The Greek New Testament Reader

The 27 books of the New Testament, one work per book and one row per verse, in Tischendorf's
eighth critical edition (1869–72) beside the King James Version. Text, lemmas and morphology are
Ulrik Sandborg-Petersen's digital edition (MorphGNT's `tischendorf-data`, version 2.8), public
domain: Friberg's lemmas and Robinson's tags, which `packs/grc/build/robinson.ts` converts to
Universal Dependencies in the Ancient Greek reader's conventions. Citations use the SBL
abbreviations, as in the Tanakh Reader: `John 1:1`, `1 Cor 13:12`, `Rev 22:21`.

Rows are the King James verses, so a citation names the same verse here as in the Gothic and Old
Church Slavonic Readers. Where the King James Version translates a verse Tischendorf leaves out
(Matthew 17:21, John 5:4, Acts 8:37 and 17 others), the English stands alone; `alignment.ts`
lists them and the four places Tischendorf numbers otherwise, and the build stops on any other.

The edition gives John 7:53–8:11 twice, first unaccented in the wording of Codex Bezae; the reader
keeps Tischendorf's own text. His paragraphs open with ¶.

The word panel shows the entries of Dodson's lexicon of the New Testament that the edition's
Strong's numbers name, then the Middle Liddell and the LSJ, read from the Ancient Greek reader's
cache. Inflection tables come from a Wiktionary extract kept in `data/wiktionary.jsonl.gz`
(`bun corpora/greeknt/fetch.ts --kaikki` rewrites it). Credits are in
`corpora/greeknt/Sources.astro`.

## The Septuagint Reader

The Greek Old Testament in Alfred Rahlfs's *Septuaginta* (1935), all 59 books, one work per book
and one row per verse, beside Sir Lancelot Brenton's English translation (1844). Rahlfs's second
texts are works of their own: Codex Alexandrinus's Joshua 15 and 18–19 and Judges, Codex
Sinaiticus's Tobit, and Theodotion's Susanna, Daniel and Bel beside the Old Greek.

Citations read `LXX Gen 1:1`, `LXX Ps 22:1`. Rows keep Rahlfs's numbers, so the Psalms are
numbered as the Greek numbers them.

The words are Greek Wikisource's transcription of Rahlfs, with its punctuation and capitals, at a
pinned revision of each page. Their lemmas and morphology come from Seth Kushniryk's lxx-morph
(CC BY 4.0), which `packs/grc/build/lxxmorph.ts` converts to Universal Dependencies. lxx-morph
transcribes the same text without punctuation, and `lib/align.ts` joins the two word by word.

The build stops on any difference that `alignment.ts` does not list, and on a listed one it does
not meet. It lists the titles of the Odes and of the Psalms of Solomon, which lxx-morph leaves out,
and repairs Wikisource's misprints. `annotation.ts` repairs the few analyses lxx-morph gets wrong.

Brenton translated the Sixtine edition (1587). For the books outside the Hebrew Bible his edition
mostly prints the King James Version's Apocrypha. Brenton does not translate the Odes, the Psalms
of Solomon, the second texts or the Old Greek Daniel.

A verse of Brenton goes with Rahlfs's verse of its number, except in the chapters `alignment.ts`
lists (all of Proverbs, Sirach and 1 Esdras). There `lib/brenton.ts` joins them by their words,
scored with the English words each Greek lemma keeps company with in the verses whose numbers
agree. A verse of Brenton that Rahlfs lacks has a row of its own.

The word panel shows the Middle Liddell and the LSJ, read from the Ancient Greek reader's cache,
under a related headword where lxx-morph's lemma is not one (the active of a deponent, the
adjective of an adverb). Names and the Hebrew words the Septuagint transliterates need no entry.
Inflection tables come from a Wiktionary extract kept in `data/wiktionary.jsonl.gz`
(`bun corpora/septuagint/fetch.ts --kaikki` rewrites it). Credits are in
`corpora/septuagint/Sources.astro`.

## The Analects Reader

All 20 books of the Analects, one work per book and one row per chapter of James Legge's
translation (1861; 2nd ed. 1893), in the text of the Kyoto University treebank for Classical
Chinese (Universal Dependencies, CC BY-SA 4.0), which supplies the word division, lemma, part of
speech and a gloss for every word. Kyoto prints no punctuation; the reader carries Legge's across
by aligning the two Chinese texts character by character (`corpora/analects/alignment.ts` lists the
differences), and prints each Kyoto sentence on its own line. The word panel shows the word's
pinyin and Middle Chinese reading, Kyoto's gloss for that occurrence, then Wiktionary and Unihan
entries; names have only Kyoto's gloss. Variant characters are interchangeable in lookup and
search (*為* finds *爲*). Citations read `An. 2.4`. Credits are in `corpora/analects/Sources.astro`.

## The Dante Reader

The whole Commedia, one work per canto and one row per tercet, in Petrocchi's text with the lemma
and morphology of UD_Italian-Old (Universal Dependencies 2.18, CC BY-SA 4.0, from the DanteSearch
corpus), beside Longfellow's translation (1867), which keeps the Italian's lines and tercets in
every canto. The treebank gives nearly every word its canto and line; `corpora/dante/lines.ts`
places the rest (punctuation, and 1,250 words of the Paradiso) by aligning the treebank's words with
Project Gutenberg's Italian text, and `alignment.ts` lists the few places where that needs help. The
treebank records spacing fully only in the Inferno, so the reader spaces by rules that reproduce
the Inferno's. A written word that joins two (*del*, *dimmi*, *meco*) opens a card for each.
Lemmas are modern citation forms (*loco* under *luogo*) and are looked up in Wiktionary's Italian
entries (a capture of kaikki.org's file), following Wiktionary from Dante's spellings to the modern
word (*surgere* to *sorgere*); names also show Paget Toynbee's *Concise Dictionary of Proper Names
and Notable Matters in the Works of Dante* (1914), parsed from the Internet Archive's OCR text by
`packs/ita/build/toynbee.ts`. The three cantiche are collections; citations read `Inf. 5.121`.
Search ignores accents and apostrophes (`perche` finds *perché*). The library shelves the reader
under Medieval Italian. Credits are in `corpora/dante/Sources.astro`.

The word panel and lemma pages show Wiktionary's conjugation or declension, with the clicked form
highlighted: every simple tense of a verb, archaic and poetic forms included, and the forms of a noun's
or adjective's head line. Spellings a table lacks show in italics (*avea* beside *aveva*); forms cut
short before another word (*esser*, *quel*) count as the table's. 98.5% of the inflected words get a
table (4,647, and 54 of attested forms only).

## The Machiavelli Reader

Six works in two collections: *Il Principe* and *Dell'arte della guerra* in one, and in the other the
*Discorsi sopra la prima deca di Tito Livio*, whose dedication and three books are works of their own.
*Il Principe* is the Italian Wikisource transcription of the anonymous
"Italia, 1814" printing (CC BY-SA 3.0 and GFDL, proofread against the scan), one row per Italian
paragraph, beside Luigi Ricci's translation (Oxford, 1909; Project Gutenberg #57037).
*Dell'arte della guerra* is Mario Martelli's text (Sansoni, 1971) in Liber Liber's transcription
(CC BY-NC-SA 4.0; the file says *DIRITTI D'AUTORE: no*, and a critical edition's right lasts twenty
years under art. 85-quater of law 633/1941), one row per Martelli paragraph, beside Ellis
Farneworth's translation (1762) as English Wikisource transcribes the 1775 *Works* (PD-old; the
transcription is CC BY-SA 4.0 and proofread once, not validated). The *Discorsi* is Martelli's text
in Liber Liber's transcription too, read from its OpenDocument file (same licence), one row per
Martelli paragraph, beside Ninian Hill Thomson's translation (London, 1883; Project Gutenberg
#10827). No hand-annotated text of
Machiavelli exists, so the morphology is machine-tagged: UDPipe 2 with the UD_Italian-ISDT model
(`italian-isdt-ud-2.17-251125`; the service marks its output CC BY-NC-SA), then checked by hand
word by word (lemma, part of speech, features, splitting of *del*, *de'* and enclitic clusters). The
Art of War's and the *Discorsi*'s (37 units of about 4,000 words) then got a consistency pass across
their units; an independent reading of 2,220 sampled *Discorsi* words after that pass found 9
errors (about 0.4%), which were corrected. Every work must have a Wiktionary entry for 99% of its
common words. The tagger is a web service, so the CoNLL-U is
vendored in `corpora/machiavelli/data/` (the Prince's), `data/arte/conllu/` and
`data/discorsi/conllu/` and pinned by hash. `lib/morph.ts` rewrites ISDT's conventions into
those `packs/ita/morph.ts` labels (the gerund, the past historic). Each English translation is
aligned to the Italian sentences by a length-based pass corrected by hand (`data/alignment/`,
`data/arte/alignment/`, `data/discorsi/alignment/`), which places the English at the Italian
paragraph breaks; Ricci leaves out
the close of chapter 13, and the reader says so there, Farneworth leaves out 17 Italian sentences,
each noted, and Thomson leaves out the dedication and a quotation from Livy that Machiavelli repeats
(Disc. 3.10.2), both noted; three of Thomson's clauses span two Italian paragraphs and stand whole
with the first (`SPANNING` in `discorsi.ts`). The Arte's Italian is derived at build time from the pinned Liber Liber download
(`fetch.ts` decodes its Windows-1252 text; `lib/liberliber.ts` strips the colophon, reads the
headings and speaker labels, and applies the eight corrections of `ARTE_TEXT_FIXES`) and must equal,
character for character, the text of the CoNLL-U. The *Discorsi*'s is derived the same way from the
pinned ODT (`lib/discorsi-text.ts` reads the paragraphs and headings of its `content.xml`, blocks
208 to 719, and applies the sixteen corrections of `DISCORSI_FIXES` in `discorsi-sources.ts`).
Farneworth's English (`data/arte/en*/`) is the
Wikisource extract with its apparatus stripped, pinned by hash with the Wikisource revisions it was
taken from; his clause ids are what the alignment names. Thomson's (`data/discorsi/en*/`) is the
Gutenberg text with its apparatus stripped, pinned by hash. A paragraph that opens a speaker's turn in
the dialogue shows the speaker (*Fabrizio*, *Cosimo*, *Zanobi*, *Batista*, *Luigi*) as a small-caps
cue on both sides (`SourceUnit.speaker`, drawn by `WorkPage.astro`, outside the words and the search
text); Farneworth's and Thomson's footnotes are translator's notes. Lemmas are looked up in Wiktionary as in the
Dante Reader. Citations read `Prin. 18.2` (chapter, paragraph; the dedication is `Prin. 0`),
`AdG. 3.12` (book, Martelli's paragraph within it; the proemio is `AdG. 0`) and `Disc. 1.11.3`
(book, chapter, paragraph; the proemi of Books I and II are chapter 0, `Disc. 1.0`, and the
dedication is `Disc. 0.1`). The reader shares the
Medieval Italian shelf. Credits are in `corpora/machiavelli/Sources.astro`.

Inflection tables come from Wiktionary as in the Dante Reader: 99.2% of the inflected words get one
(3,796 tables, and 70 of attested forms only).

## The Muqaddimah Reader

The opening of Ibn Khaldūn's *Muqaddima* in nine works of one collection: the author's preface, the
Introduction, the preface to Book One and the six prefatory discussions of its first chapter, 294 rows
in all. The Arabic is Khaḷīl Shaḥāda's edition, revised by Suhayl Zakkār (Dar al-Fikr, Beirut, 1988),
typed for al-Maktaba al-Shāmila and carried into OpenITI (file
`0808IbnKhaldun.Tarikh.Shamela0012320-ara1`, lines 39–3204; release 2025.1.9), **CC BY-NC-SA 4.0**: the
reader's Arabic data is for non-commercial use only. The text has no vowel marks and is shown without
them. The build derives it from the pinned download (`lib/openiti.ts`) and stops unless it equals,
character for character, the text of the CoNLL-U. The edition's paragraphs are long, so a row ends at
a sentence end, about 150 words in, and none runs past about 250; ¶ marks the rows that begin a
paragraph of the edition, and a verse row shows its hemistichs with a gap. Citations read `Muq. Pr. 3`
(the author's preface), `Muq. In. 12` (the Introduction), `Muq. 1.0.4` (the preface to Book One) and
`Muq. 1.2.14` (Book One, chapter 1, second discussion); `src/lib/cite.ts` accepts a dotted number
after an abbreviation such as `Muq. 1.2`. The morphology is CAMeL Tools 1.6.0 (its BERT-unfactored MSA
disambiguator over the calima-msa-r13 database, which is GPL-2: the reader keeps its lemmas, roots
and features, derived from it, and not its English glosses). `tools/annotate.py` and its patch tables
convert the output to UD CoNLL-U, with clitics as multiword tokens, and each unit was then reviewed
word by word (one reviewer to each of 14 units) and given a consistency pass across the units. The
CoNLL-U is vendored in `data/conllu/` and pinned by hash. A written word with clitics opens one card
per word, and each card shows the vocalized form, the vocalized lemma and the root. The dictionaries
are Lane's Lexicon and Wiktionary. Lane is the Perseus TEI as corrected by the Lane's Lexicon project,
converted from Buckwalter to Arabic and looked up by root and vocalized headword; a long article is
cut after a whole sense, and where Lane has no article for the lemma the root's first articles are
shown and the panel says so (1,041 of 4,491 dictionary records). Wiktionary comes from a vendored
kaikki.org extract (`data/wiktionary.json`), which `tools/extract.ts` can derive again from the pinned
dump, though kaikki has deprecated that file. Names have no dictionary. The English is a new
translation made for this reader with AI assistance: drafted unit by unit from the Arabic, checked
against de Slane's French (1863–68, consulted in the Classiques des sciences sociales transcription
and not reproduced), reviewed by a second reader against the Arabic and swept for consistency. It
has 85 translator's notes, which mark emendations, uncertain readings and the edition's repetitions.
It is not a published translation, and Rosenthal's, which is in copyright, was not used. Search
ignores vowel marks and tatweel, treats the hamza seats (أ إ آ ٱ) as ا, ى as ي and ة as ه
(`عصبيه` finds `العصبية`). The Arabic reads right to left, as in the Tanakh Reader. There are no
inflection tables. The library shelves the reader under Classical Arabic. Credits are in
`corpora/muqaddimah/Sources.astro`.

## The Old Church Slavonic Reader

The four Gospels of the Codex Marianus, a Glagolitic manuscript of about 1000, one work per Gospel
and one row per verse, beside the King James Version. The text is Jagić's Cyrillic transcription
(1883) as the PROIEL treebank annotates it, every sentence reviewed: **CC BY-NC-SA 4.0**, so the
reader's Old Church Slavonic data is for non-commercial use only. Citations read `OCS Mt 5.24`.

The manuscript begins at Matthew 5:24 and lacks John before 1:23 and after 21:17. Rows run from the
first verse of each chapter it has to the last. A verse or two it lacks show the English alone; a
lost leaf (John 18:14–28) is left out.

Jagić numbers a few verses otherwise than the King James Version: `alignment.ts` places them, and
the build stops on a verse out of place or an exception it does not use.

The shared PROIEL conversion (`scripts/core/proiel-morph.ts`) converts the tags; the pack calls
PROIEL's weak and strong adjectives long and short, and its subjunctive the conditional. Lemmas
are PROIEL's without homograph numbers.

The word panel shows Wiktionary's entry, from an extract kept in `data/wiktionary.jsonl`, which
covers five words in six. It also shows the Greek the word translates. PROIEL aligns nine words in
ten with its Greek New Testament; the panel lists the Greek lemmas each lemma renders, with their
counts and the glosses of Dodson's lexicon of the Greek New Testament (public domain).

A word without a Wiktionary entry takes its lexicon gloss from that Greek.

Search folds case, titlos, breathings and the variant letters, and accepts Latin letters as
Wiktionary romanizes them (`bogu` finds *богъ*). The text is set in Monomakh (OFL, `src/fonts/`),
which has the early Cyrillic letters and the letters written above the line. Credits are in
`corpora/slavonic/Sources.astro`.

## The Gothic Reader

What survives of Wulfila's Gothic New Testament, one work per book and one row per verse, beside
the King James Version: the Gospels of the Codex Argenteus and the Epistles of Paul of the
Ambrosian palimpsests. The text is Streitberg's (1919) as the PROIEL treebank annotates it, every
sentence reviewed: **CC BY-NC-SA 4.0**, so the reader's Gothic data is for non-commercial use only.
Citations read `Got. Mk 1.1` and `Got. 1 Cor 13.12`.

The reader is built like the Old Church Slavonic Reader, by `scripts/core/proiel-bible.ts`. Rows
run from the first verse of each chapter the Gothic has to the last. A gap of three verses or fewer
shows the English alone; a longer one, a lost leaf, is left out. `corpora/gothic/alignment.ts`
lists the gaps and the two verses Streitberg numbers otherwise. The manuscripts' incipits and
explicits stand above a book's first verse and below its last.

Wiktionary covers the lemmas of 98 words in 100, and the word panel adds the Greek each word
translates, as in the Old Church Slavonic Reader. Lemmas keep PROIEL's hyphen after a prefix
(*ga-saiƕan*), and an asterisk before a lemma marks a form the texts do not attest. The script
toggle shows the text in Wulfila's alphabet (`packs/got/script.ts`), set in the Gothic subset of
Noto Sans Gothic (OFL, `src/fonts/`). Search accepts *th* for þ and *hw* for ƕ. Credits are in
`corpora/gothic/Sources.astro`.

## The Vulgate Reader

The Vulgate, one work per book and one row per verse, beside the Douay-Rheims (Challoner's revision,
American edition of 1899), in two collections: the Old Testament (Pentateuch, Historical Books,
Wisdom Books, Prophets, Machabees) and the New. The New Testament's Latin is the PROIEL treebank's,
every sentence reviewed: **CC BY-NC-SA 4.0**, so the reader's Latin data is for non-commercial use
only. Citations read `Vulg. Gen 1.1`, `Vulg. Ps 22.1` and `Vulg. 1 Cor 13.12`; the Psalms keep the
Vulgate's numbering.

The reader is built like the Gothic and Old Church Slavonic Readers, by `scripts/core/proiel-bible.ts`,
and shares the Latin pack's grammar labels and search. PROIEL numbers the verses as its Greek New
Testament does and the Douay-Rheims as the Clementine Vulgate does; `corpora/vulgate/alignment.ts`
places the verses the two number or divide otherwise, and the Clementine verses that eBible's
Douay-Rheims divides otherwise in ten chapters of the Old Testament.

The Old Testament, and the thousand-odd New Testament verses PROIEL leaves unannotated (nearly all of
Hebrews, the Catholic Epistles and 1 Timothy, and parts of a few dozen more), print the Clementine
Vulgate (1592, from eBible.org), with its punctuation, in the treebank's letters. Each New Testament
book's introduction names its Clementine verses.

`corpora/vulgate/tools/tag.ts` tagged them once with UDPipe 2 (`latin-proiel-ud-2.17-251125`, trained
on PROIEL, **CC BY-NC-SA 4.0** output), dividing words and converting tags as the treebank's are, into
pinned CoNLL-U in `data/clementine/`. It repairs by rule what it can: lemmas neither the treebank nor
Wiktionary has take Wiktionary's, nouns take their lemma's gender, and the Hebrew letters of Psalm 118
and Lamentations are foreign words. `tools/lemmas.ts` fixes the lemmas UDPipe makes up or spells
otherwise.

`tools/corrections/` holds a language model's review of every word the tagging flagged in the New
Testament and of random samples: 65 of 1,000 New Testament words were wrong, so about one unreviewed
word in twenty may still be; 223 of 2,000 Old Testament words, mostly in case or gender, so there
about one in ten.

Wiktionary covers the lemmas of 98 words in 100 that are not names, and in the New Testament the word
panel adds the Greek each word translates (PROIEL aligns four words in five), as in the Old Church
Slavonic Reader.

In the Old Testament the panel adds instead the Hebrew word and the Septuagint's in the same place.
Jerome translated the Hebrew Bible's books from the Hebrew, but for the Psalms, which he revised from
the Greek; the Septuagint is a parallel translation.

`tools/hebrew.ts` and `tools/septuagint.ts` aligned the Clementine once, through `tools/align.ts`,
with the Westminster Leningrad Codex as the Tanakh Reader reads it (`corpora/tanakh/hebrew.ts`) and
with Rahlfs's Septuagint as lxx-morph analyses it. They read the other readers' caches and write
`data/hebrew.json.gz` and `data/septuagint.json.gz`.

Verses are paired by their words where the two number or order them otherwise, and words linked with
IBM Model 1 trained both ways: two Latin words in three have a Hebrew word, three in five a Greek
one. A language model found 967 of a random 1,000 links right in each.

The Hebrew lemmas carry the Tanakh Reader's glosses (Brown–Driver–Briggs), the Greek the Septuagint
Reader's (Middle Liddell, LSJ). Credits are in `corpora/vulgate/Sources.astro`.

## The Nibelungenlied Reader

The Nibelungenlied, one work per adventure and one row per stanza, beside George Henry Needler's
verse translation (1904), which numbers its stanzas as Bartsch does. The text is Bartsch and de
Boor's manuscript B as MHDBDB lemmatizes it: **CC BY-NC-SA 4.0**, so the reader's Middle High German
data is for non-commercial use only. Citations read `Nib. 14.817`, adventure and stanza; the go-to
box does not take the stanza alone (`Nib 817`).

MHDBDB gives lemmas but no inflection, so the grammar is tagged by machine. A tagger trained on
the Referenzkorpus Mittelhochdeutsch proposed HiTS tags, and a language model chose among them in
two passes, right in full on about nine words in ten. `corpora/nibelungen/data/tags.tsv` keeps the
tags, both where the passes differ, and `packs/gmh/build/hits.ts` converts them to Universal
Dependencies. The pronouns MHDBDB leaves without a lemma take one by rule
(`corpora/nibelungen/lib/lemmas.ts`).

Wright's glossary (*A Middle High German Primer*, 1917) and Wiktionary cover the lemmas of 94.5% of
the words that are not names, found by spelling, a short list of aliases or a looser key. Search
ignores case, circumflexes and umlauts, and takes *ae* and *oe* for æ and œ. Credits are in
`corpora/nibelungen/Sources.astro`.

## The Shahnameh Reader

The story of Rostam and Sohrab from Ferdowsi's *Shahnameh*, one work per section of Ganjoor's text
(21 sections, 1,057 couplets), beside Arthur George and Edmond Warner's verse translation (1906),
transcribed for the reader from the Internet Archive's scan (`data/warner/sohrab.txt`, format in
`data/warner/FORMAT.md`). Ganjoor states no licence for its text.

A row pairs a run of couplets with the Warner paragraphs that translate them (`data/alignment.tsv`,
203 rows); 23 rows hold English alone, where the Warners' edition has couplets Ganjoor's lacks.
Citations read `Soh. 5.12`, Ganjoor's section and couplet; a row of English alone is cited after the
couplet before it (`Soh. 5.30a`). The couplets are numbered, with their hemistichs apart. Warner's
section headings open the English, his footnotes are notes, and his Argument and Note introduce the
first section.

The lemmas and grammar in `data/conllu/` were drafted by Stanza's Persian model (`tools/tag.py`) and
corrected couplet by couplet by a language model following `data/ANNOTATION.md` and
`data/FEATURES.md`, then reviewed again in a second pass; no person has checked them, and the word
panel says so. A written word that joins words (`بخاک` = `به` + `خاک`) opens one card per word.
`tools/check.ts` checks the files against Ganjoor and the feature inventory, and `tools/pins.ts` pins
them.

The Persian shows its short vowels and ezafes, written in with Arabic vowel signs by a language model
(`# vocalized` in `data/conllu/`, rules in `data/VOWELS.md`). The build reads each hemistich by those
rules and stops unless it scans as *motaqāreb* (`lib/meter.ts`) and unless dropping the signs gives
Ganjoor's text back. The metre checks syllable length, not vowel quality.

The dictionaries are Steingass's *Comprehensive Persian-English Dictionary* (1892), scraped from the
Digital Dictionaries of South Asia, and Wiktionary, from a vendored extract
(`data/wiktionary.jsonl`). Where the scrape spells a headword otherwise, or gives a word only inside
another entry or under its simple verb, `lib/aliases.ts` names the entry. Between them they cover
the lemmas of 99.8% of the words that are not names; the other 30 words, compounds neither has
(`پراندیشه`, `تیره‌کوه`), show Steingass's entries for their two parts, folded.

Search ignores vowel marks, hamza and madda, the tatweel and the zero-width non-joiner, and reads
Arabic ي and ك as Persian ی and ک. The Persian reads right to left. The library shelves the reader
under Classical Persian. Credits are in `corpora/shahnameh/Sources.astro`.

## The Bogdanov Reader

Alexander Bogdanov’s *Empiriomonism: Essays in Philosophy* (*Эмпириомонизм. Статьи по философии*, 1904–1906), beginning
with Book I, Essay 1 (*Идеал познания* — *The Ideal of Cognition*, Introduction and Section I: 32 paragraphs and
Bogdanov’s 8 original footnotes), beside a new paragraph-aligned English translation drafted for this reader. Citations
read `Emp. 1.1.12` (Book, Essay, Paragraph).

The Russian text is V. N. Sadovsky’s Respublika edition (Moscow, 2003), read from the pinned RoyalLib FB2 archive
(`corpora/bogdanov/lib/fb2.ts`). Lemmas and Universal Dependencies morphology are machine-tagged with UDPipe 2
(`russian-syntagrus-ud-2.17-251125`, **CC BY-NC-SA 4.0**), vendored per section under `corpora/bogdanov/data/conllu/`
and verified character for character against the FB2 paragraphs.

Wiktionary’s Russian entries (`corpora/bogdanov/data/wiktionary.jsonl`, preserving stress marks on displayed headwords)
and a short philosophical glossary (`corpora/bogdanov/lib/glossary.ts`) cover 99.6% of common words. Search ignores
stress marks, case, and `ё`/`е` differences, and accepts Latin transliteration (`poznanie` finds *познание*, `zhizn`
finds *жизнь*). Credits are in `corpora/bogdanov/Sources.astro`.

## The Conservative Revolution Reader

Opening texts from four figures of the German Conservative Revolution under one reader (`/gcr/`), with one collection
per author (`/gcr/moeller/`, `/gcr/juenger/`, `/gcr/freyer/`, `/gcr/spengler/`), beside new paragraph-aligned English
translations drafted for this reader.

The reader currently holds fourteen works across those four collections: Moeller van den Bruck’s *Der preußische Stil*
(1922, Ch. I–III `PrSt 1`–`3`) and *Das dritte Reich* (1931, Preface `DR Vorw.`, Ch. I *Revolutionär* `DR 1`, Ch. II
*Sozialistisch* `DR 2`), and Ernst Jünger’s *Sizilischer Brief* (1930, `SizBr`) and *Das abenteuerliche Herz* (2nd ed.,
1938, pieces 1–33, `AbH 1`–`2`).

It also includes Hans Freyer’s *Soziologie als Wirklichkeitswissenschaft* (1930, *Einleitung* `SaW Einl.`, Ch. I §§ 1–5
`SaW 1`, `SaW 1b`) and Oswald Spengler’s *Urfragen* (1965, complete Ch. I *Flamme* `Urf. 1` and Ch. II
*Erwachen — Wachsein / Ich und Welt* `Urf. 2`).

The German texts come from verified OCR transcriptions preserving 1922–1965 orthography (`daß`, `muß`, `Bewußtsein`)
and Koktanek’s editorial `[…]` brackets in *Urfragen*, vendored as pinned TSVs under `corpora/gcr/data/de/`.

Lemmas and morphology come from UDPipe 2 (`german-gsd-ud-2.17-251125`, **CC BY-NC-SA 4.0**), enriched with STTS XPOS
cues for separable verb particles, infinitive *zu*, and modal verbs, and verified character for character against the
TSVs. Preposition-article contractions (*im* = *in* + *dem*) open one card per word.

Wiktionary’s German entries (`corpora/gcr/data/wiktionary.jsonl`, folding `ß` to `ss` for lookup) and a corpus glossary
(`corpora/gcr/lib/glossary.ts`) cover 97.5% of common words. Search ignores umlauts, case, and `ß`/`ss` (`preussisch`
finds *preußisch*, `uber` finds *über*). Credits are in `corpora/gcr/Sources.astro`.

## Building

```sh
bun install
bun run fetch          # Edda sources into .cache/sources (about 85 MB)
bun run data           # parse, align, index → generated/edda/
bun run build          # static site → dist/edda/
bun run preview

READER=gita bun run fetch   # DCS chapters, DCS dictionary, Besant pages → .cache/sources/gita
READER=gita bun run data    # → generated/gita/
bun run build:gita          # → dist/gita/ (READER=gita astro build)

READER=latin bun run fetch  # LASLA, Perseus texts, Frieze, Lewis and Short → .cache/sources/latin
READER=latin bun run data   # → generated/latin/
bun run build:latin        # → dist/latin/

READER=oldenglish bun run fetch  # ISWOC, Bosworth–Toller, Wiktionary, Thorpe, KJV (about 230 MB)
READER=greek bun run fetch       # Autenrieth, Middle Liddell, LSJ, and each collection's texts and annotation (about 575 MB); the Wiktionary extract is in the repo
READER=tanakh bun run fetch      # OSHB (39 books), Open Scriptures lexicon, JPS 1917 (about 35 MB)
READER=greeknt bun run fetch     # Tischendorf (27 books), KJV, Dodson (about 17 MB); the Middle Liddell and LSJ into the greek cache; the Wiktionary extract is in the repo
READER=septuagint bun run fetch  # lxx-morph (59 books), Rahlfs's pages on Wikisource, Brenton (about 220 MB); the Middle Liddell and LSJ into the greek cache; the Wiktionary extract is in the repo
READER=analects bun run fetch    # Kyoto treebank, Legge, Unihan, Wiktionary
READER=dante bun run fetch       # UD_Italian-Old, Gutenberg Italian and Longfellow, Toynbee, Wiktionary (streams 650 MB)
READER=machiavelli bun run fetch # Ricci, Thomson, Liber Liber's Arte and Discorsi, Wiktionary (streams 650 MB); the CoNLL-U, Farneworth and the aligned English of the Discorsi are in the repo
READER=muqaddimah bun run fetch  # OpenITI text, Lane's Lexicon; the CoNLL-U, English and Wiktionary extract are in the repo
READER=slavonic bun run fetch    # PROIEL's Marianus and Greek New Testament, KJV, Dodson (about 50 MB); the Wiktionary extract is in the repo
READER=gothic bun run fetch      # PROIEL's Gothic Bible and Greek New Testament, KJV, Dodson (about 50 MB); the Wiktionary extract is in the repo
READER=vulgate bun run fetch     # PROIEL's Vulgate and Greek New Testament, eBible's Douay-Rheims and Clementine Vulgate, Dodson (about 60 MB); the tagged Clementine verses and the Wiktionary extract are in the repo
READER=nibelungen bun run fetch  # MHDBDB's TEI and lexicon, Needler, Wright (about 50 MB); the tags and the Wiktionary extract are in the repo
READER=shahnameh bun run fetch   # Ganjoor's JSON, Steingass in SQLite (about 26 MB); the CoNLL-U, Warner, the alignment and the Wiktionary extract are in the repo
READER=bogdanov bun run fetch    # RoyalLib FB2 of Empiriomonism (456 KB); CoNLL-U, English TSVs and the Wiktionary extract are in the repo
READER=gcr bun run fetch         # verifies vendored German TSVs, CoNLL-U and the Wiktionary extract in the repo
# then READER=<id> bun run data and bun run build:<id> for each

bun run build:site     # every reader's data and site, and the library → dist/site/
bun run build:site -- --no-data   # the same without the data builds
bun run preview:site   # serve dist/site/ (library at /, readers at /<id>/)
bun run deploy:pages -- --no-data   # build for GitHub Pages and publish it

bun run pack               # Wire v2 packs (.pack.zst, catalog.json) from generated/ → dist/packs/
bun run pack latin greek   # pack specific readers (add --no-fts to omit FTS5)
bun run publish:r2         # incrementally sync dist/packs/ to Cloudflare R2 (packs.solforged.io)
bun run app:dev            # offline-first web shell dev server (serves dist/packs/ at /packs/)
bun run app:build          # build offline-first web shell → dist/app/
bun run app:preview        # preview dist/app/ with dist/packs/
bun run deploy:cloudflare  # pack, sync packs to R2, build shell, deploy to Cloudflare Pages
```

`READER` picks the reader for every step and defaults to `edda`; `bun run all` runs the steps for
the reader `READER` names. `build:site` needs every reader's sources fetched first.
`bun test` runs the unit tests (citation formatting/parsing, SQLite pack codecs/builder, web shell
learning/drill helpers, Machiavelli alignment checks, PROIEL written words, the Old Church
Slavonic, Gothic and Middle High German spelling keys, the Middle High German tag conversion
and glossary parser, and the Greek New Testament's and the Septuagint's tag conversions).

The static site is published at <https://solforged.github.io/classics-reader/>. `deploy:pages` builds it
under that path (`SITE_BASE=/classics-reader/`; set `SITE` and `SITE_BASE=/` for a custom domain),
uploads `dist/site/` as `site.tar.gz` to the repository's `site` release, and starts
`.github/workflows/pages.yml`, which deploys the archive unchanged. The sources are too large to
fetch in CI, so the build runs locally. Run it from a clean, committed `main`.

The installable web app is published at <https://reader.solforged.io/>. Look for Chrome or Edge’s
install icon in the address bar or the install option in the browser menu. Chrome may wait until
you’ve interacted with the page before showing the icon. On iPhone and iPad, use Safari’s
Share → Add to Home Screen. To test installation locally, run `bun run app:build` then
`bun run app:preview` and open the localhost URL.

`bun run pack` converts built readers in `generated/<id>/` into content-addressed zstd Wire v2
columnar packs (`corpus-<id>.<hash>.pack.zst`, or per-collection `corpus-<id>-<col>.<hash>.pack.zst`
for multi-collection readers), corpus-independent per-language dictionary/paradigm packs
(`lang-<pack>.<hash>.pack.zst`), and `catalog.json`. The PWA shell (`app/`) downloads packs on demand
and hydrates them into browser OPFS via SQLite WASM (`@sqlite.org/sqlite-wasm` `opfs-sahpool`)
alongside a local `user.db` for reading progress, bookmarks, vocabulary states, and spaced-repetition
cards.

`deploy:cloudflare` packs built readers, syncs changed `.pack.zst` files incrementally to Cloudflare
R2 (<https://packs.solforged.io/>) with immutable caching (uploading `catalog.json` last), builds the
shell pointed at `PACKS_URL`, and deploys `dist/cloudflare/` to Cloudflare Pages
(<https://reader.solforged.io/>). It accepts `--no-pack`, `--no-build`, `--prune-r2`, `--preview`
(which leaves live R2 packs untouched), and `--stage-only`.

## Commit style

Write short, plain-English imperative subjects, such as `Accept Devanagari in Sanskrit search`.
Aim for about 50 characters, with no type or scope prefix and no trailing period. Keep each commit
to one logical change. If the reason isn't obvious, explain it in a body separated by a blank
line and wrapped at 72 columns.

## Layout

For measured opportunities to improve parser accuracy, pack size and lookup costs, see the [backend candidate map](docs/backend-candidates.md).

```text
src/                 shared pages, word panel, search, lexicon, script toggle
library/             the combined site's library page (astro.library.mjs)
app/                 offline-first PWA web shell (Vite, SQLite WASM worker, OPFS)
packs/<lang>/        a language: runtime pack (index.ts) and build helpers (build/)
corpora/<id>/        a reader site: site.ts, Sources.astro, fetch.ts, build.ts, alignment data
corpora/<id>/<col>/  a collection of a reader of several (corpora/greek/homer/)
scripts/core/        what every build shares: outputs, data types, analysis table, HTML helpers, SQLite packs
```

- `src/sites/registry.ts` lists the readers and each one's pack. `READER` picks one;
  `astro.config.mjs` aliases `@reader/site`, `@reader/pack` and `@reader/sources` to its files,
  so each browser bundle ships only its own pack. `scripts/run.ts` runs a reader's `fetch.ts`
  or `build.ts`.
- The combined site: `scripts/site.ts` (`build:site`) writes the citation index with
  `scripts/library.ts` (`generated/library/public/citations.json`: every reader's works and
  abbreviations; it fails if two readers share an abbreviation), builds the library page with
  `astro.library.mjs` into `dist/site/`, then each reader with `BASE=/<id>/` into `dist/site/<id>/`.
  `BASE` sets Astro's `base` and tells the reader where the library is (`src/lib/library.ts`): its
  breadcrumb starts at the library, and its go-to box fetches `citations.json` for citations it
  cannot resolve itself. Standalone builds are unchanged.
- `src/sites/types.ts` is the site contract. A site lists its columns as `sides`, each a source
  text (words with analyses, in the pack's language) or a translation; rows store their units per
  side id, and the reader's column toggle, the search filter and `search.json` follow the list.
  Each work names its citation `levels`, outermost first (`["Stanza"]`, or `["Book", "Line"]` with
  row ids like `1.23`); a listed level (a prose work's chapters) is the work's outline, listed by
  heading or, with `opening`, by the division's first words, and the
  go-to box accepts `1.23`, `1 23` or `1:23`. A source unit with `firstLine` is
  numbered stichic verse (an epic paragraph): its lines carry their numbers, every fifth shows one,
  the outline lists its paragraphs, and the go-to box, `#1.23` links and concordance citations reach
  a line inside its row. A translation unit marked `stichic` is continuous verse too, without the
  alternate indent; a source unit marked `hemistichs` is Arabic verse (two hemistichs to a line,
  divided by ` ... ` in its pieces), drawn without the alternate indent and with that break as a gap.
  A work with `paragraphMarks` has rows cut from longer paragraphs of its edition: a row with
  `continues` carries on the paragraph of the row before it, and the other prose rows open with ¶.
  Works belong to one of the site's `collections` by id; with more than one, each
  collection gets a page at `/<id>/`, and `src/lib/site.ts` fails the build if an id is also a
  work slug.
- `src/lib/cite.ts`: citations as printed (`formatCite`: `Vsp 45`, `BhG 12.47`, `Aen. 1.742`) and
  as typed (`resolveCite`, for the go-to box).
- `src/lang/types.ts` is the pack contract the shared code uses (spelling fold, search key,
  morphology labels, dictionary list, optional inflection tables and scripts, and `dir` for a
  right-to-left script); `src/lang/index.ts` exposes the reader's pack as `lang`. A dictionary
  record may carry a `reading` (Chinese pinyin), shown beside the lemma, and `notes`, a line under
  a dictionary's title (Arabic: Lane's articles shown are the word's root's).
- `src/lib/morph.ts`: the analysis format. Word analyses carry Universal Dependencies morphology,
  e.g. `NOUN Case=Acc|Definite=Ind|Gender=Masc|Number=Sing`.
- `src/lib/entry.ts` and `src/lib/entry-html.ts`: render dictionary articles (`entry-html.ts` is
  framework-free and shared with `app/`). A section listing `classes` opens only for those classes.
  `src/lib/paradigm.ts` defines inflection tables (each pack's `tables.ts` draws them).
- `src/lib/pack-codec.ts` and `src/lib/pack-wire.ts`: browser-safe binary codecs (varint token
  streams, postings, compressed dictionary/paradigm blocks, row layouts), Wire v2 columnar container
  + local SQLite hydrator/collection ingester, and the `user.db` schema shared by `scripts/core/pack.ts`
  and `app/`.
- `app/` and `vite.app.config.ts`: the offline-first PWA shell. `app/src/db.worker.ts` runs SQLite
  WASM on OPFS (`opfs-sahpool`), downloads and hydrates `.pack.zst` packs incrementally by collection,
  and exposes RPC queries (`protocol.ts`, `study.ts`) for reading, lookup, lexicon, FTS5 search, i+1
  passages, review, coverage, and drills. `app/src/packs.ts` lazy-loads language packs.
- `scripts/core/outputs.ts`: what every reader's build writes under `generated/<reader>/`.
  `scripts/core/analyses.ts` deduplicates analyses and tags candidates. `scripts/core/pack.ts`
  (`scripts/pack.ts`) builds `dist/packs/`, `scripts/publish-r2.ts` syncs them to Cloudflare R2, and
  `scripts/deploy-cloudflare.ts` deploys both R2 packs and `dist/app/` to Cloudflare Pages.
- `scripts/core/proiel.ts` reads treebanks in PROIEL XML (ISWOC's Old English, PROIEL's Codex
  Marianus) and turns a run of tokens into a line of written words; `proiel-morph.ts` converts
  PROIEL tags to UD, with each language's auxiliaries, possessives and quantifiers.
  `scripts/core/kjv.ts` reads a book of Project Gutenberg's King James Bible.
- `packs/non/`: Old Norse. The build helpers hold the form index for unannotated words
  (`forms.ts`), dictionary loading (`lexicon.ts`), Wiktionary tables (`paradigms.ts`), tables
  generated from Zoëga's grammar notes and from proper names (`inflect/`, validated against
  Wiktionary), Menota tags to UD morphology (`menota.ts`) and structured dictionary articles
  (`articles.ts`).
- `packs/san/`: Sanskrit. The build helpers read DCS CoNLL-U (`conllu.ts`) and the DCS dictionary
  (`dictionary.ts`), convert DCS tags to UD (`morph.ts`) and repair damaged characters (`repair.ts`).
- `packs/lat/`: Latin. Lookup folds macrons, case, v/u and j/i. The build helpers read LASLA
  (`lasla.ts`, `morph.ts`), Frieze (`frieze.ts`) and Lewis and Short (`lewis-short.ts`), pair a
  text's words with LASLA's (`align.ts`) and annotate them (`annotate.ts`), and build Wiktionary's
  tables (`wiktionary.ts`, `paradigms.ts`). `paradigm.ts` defines the cells; `tables.ts` draws them.
- `packs/ang/`: Old English. Lookup folds length marks, case, ð to þ and ƿ to w. The build helpers
  give the PROIEL conversion Old English's lemmas (`morph.ts`), parse Bosworth–Toller
  (`bt.ts`) and Wiktionary (`wiktionary.ts`), and map ISWOC lemmas to headwords (`lemmas.ts`).
- `packs/grc/`: Ancient Greek. The build helpers read the AGDT (`agdt.ts`, tags to UD), convert
  Beta Code (`beta.ts`), parse the three Perseus lexica (`lexica.ts`) and find headwords
  (`headwords.ts`).
- `packs/hbo/`: Biblical Hebrew and Aramaic. The build helpers read OSHB (`oshb.ts`), convert its
  morphology codes to UD (`morph.ts`) and resolve lemmas to BDB (`lexicon.ts`, `bdb.ts`).
- `packs/lzh/`: Classical Chinese. The build helpers read Kyoto CoNLL-U (`conllu.ts`), label its
  features (`morph.ts`) and build entries from Unihan and Wiktionary (`unihan.ts`,
  `wiktionary.ts`, `dictionary.ts`).
- `packs/ara/`: Arabic. Lookup folds vowel marks, tatweel, hamza seats, ى and ة (`spelling.ts`), and
  the pack labels UD morphology (`morph.ts`). The build helpers parse Lane's Lexicon from Perseus's
  TEI with its Buckwalter transliteration converted to Arabic (`lane.ts`, `buckwalter.ts`), make
  and read the Wiktionary extract (`wiktionary.ts`) and look a lemma up by lemma and root (`lexicon.ts`).
- `packs/chu/`: Old Church Slavonic. Lookup folds case, titlos, the letters written above the line
  and the manuscripts' variant letters (`spelling.ts`); `morph.ts` labels the PROIEL conversion's
  morphology with the shared labels of `src/lang/ud.ts`.
- `packs/got/`: Gothic. Lookup transliterates Gothic letters and folds case, length marks and the
  diaeresis (`spelling.ts`); `script.ts` converts to Wulfila's alphabet for the script toggle.
- `packs/gmh/`: Middle High German. Lookup folds case, length marks, umlauts, æ, œ and ȥ
  (`spelling.ts`); `morph.ts` labels the morphology with the shared labels of `src/lang/ud.ts`.
  The build helpers convert HiTS tags (`hits.ts`) and parse Wright's glossary (`wright.ts`).
- `packs/rus/`: Modern Russian. Lookup preserves NFC so `й` stays distinct from `и`, strips stress
  marks and folds `ё` to `е` (`spelling.ts`), and search accepts Cyrillic or Latin transliteration.
  `morph.ts` labels UD_Russian-SynTagRus morphology via `src/lang/ud.ts` (mapping `Loc` to
  prepositional and `Voice=Mid` to reflexive). `build/morph.ts` normalizes SynTagRus CoNLL-U features.
- `scripts/core/proiel-bible.ts` builds a reader of New Testament books from a PROIEL treebank:
  rows by an English Bible's verses, verses the treebank lacks from a tagged supplement, Wiktionary
  entries (`scripts/core/wiktionary.ts`) and the Greek each lemma translates
  (`packs/grc/build/equivalents.ts`). `scripts/core/fetch.ts` downloads pinned sources (a zip
  member by its own hash) and keeps a reader's Wiktionary extract.
- `corpora/edda/`: the Edda build (`build.ts`, `catalog.ts`) and its parsers (`lib/`: `eae.ts`,
  `bugge.ts`, `bellows.ts`, `snorra.ts`, Bellows's name index `names.ts`). It fails if an
  alignment misses or repeats a unit. `alignment/<slug>.json` is the curated row-by-row crosswalk
  between the two sides of the Eddas.
- `corpora/gita/`: the Gītā build: pinned sources (`sources.ts`), Besant's pages (`lib/`), and the
  exceptions: DCS blocks without verse numbers, recovered and unanalysed words (`alignment.ts`),
  Besant's extra verse 13.1 (`english-alignment.ts`) and his Devanagari against DCS
  (`surface-alignment.ts`). It fails if a verse is missing or repeated on either side, or on a
  morphology value with no English label.
- `corpora/latin/`: one reader with `vergil/`, `horace/`, `cicero/` and `boethius/` collections, each
  pinning its sources in `sources.ts`. The first three parse Perseus TEI and align printed words to
  LASLA by line, ode and section; Boethius reads Gutenberg's text and its vendored CoNLL-U. The
  shared build matches Frieze's entries and combines the collections for lexicon, tables and search.
- `corpora/greek/`: a reader of several collections, one directory each (see below).
- `corpora/oldenglish/`, `corpora/tanakh/`, `corpora/analects/`,
  `corpora/machiavelli/`, `corpora/muqaddimah/`: reader-level builds (pinned `sources.ts`,
  `fetch.ts`, parsers in `lib/`, exception tables in `alignment.ts`, Old English `names.ts`;
  Machiavelli's `build.ts` runs `principe.ts`, `arte.ts` and `discorsi.ts`). Each build stops on an
  unexplained difference between its texts, on a morphology value with no English label, and on an
  exception it does not use.
- `corpora/muqaddimah/tools/`: the annotation pipeline (`annotate.py`, `camel_run.py` and the patch
  tables), `check.ts` (the CoNLL-U against the OpenITI paragraphs), `pins.ts` (rewrites the pin
  block of `sources.ts`) and `extract.ts` (the Wiktionary extract). The English is
  `corpora/muqaddimah/data/en/<unit>.tsv`, one line per row, with translator's notes in
  `data/notes.tsv`.
- `corpora/vulgate/tools/`: `tag.ts` tags the Clementine verses the treebank lacks with UDPipe into
  `data/clementine/<book>.conllu`, applying `lemmas.ts` (lemmas UDPipe gets wrong everywhere) and
  `corrections/*.json` (the review's analyses by verse, form and occurrence); it stops on a
  correction no word uses. Re-pin `CLEMENTINE_SHA` and rerun `fetch.ts --kaikki` after tagging.
- `corpora/shahnameh/tools/`: `tag.py` (Stanza's draft), `check.ts` (the CoNLL-U against Ganjoor and
  the feature inventory, and the lemmas Steingass lacks), `lookup.ts` (Steingass by word), `dump.ts`
  (both sides, for alignment) and `pins.ts` (rewrites the pin block of `sources.ts`).
- `src/pages/`: home, works and collection pages (`[slug]`, rendering `src/components/WorkPage.astro`
  or `CollectionPage.astro`), search, lexicon, sources.

## Readers of several collections

`corpora/greek/` is the first reader of this kind. Its files:

- `site.ts` joins the collections' sites. Each `<collection>/site.ts` is a `Collection`
  (`src/sites/types.ts`): its info, groups, works and credits. A collection's `notes` (translator's
  notes) override the site's.
- `collections.ts` lists each collection's pinned sources, lemmas and build.
- `build.ts` runs the collections' builds (`<collection>/build.ts`), which give works and lemma
  counts (`common.ts`). It then looks the lemmas up, draws the tables and writes the outputs once.
- `fetch.ts` fetches the shared dictionaries (`sources.ts`) and every collection's sources into
  `.cache/sources/greek/`.
- `Sources.astro` shows each collection's `Sources.astro`, then the dictionaries.

A collection keeps the shape of a single-work reader: parsers in `lib/`, exception tables in
`alignment.ts` and `annotation.ts` (Homer's treebank repairs, Pindar's GLAUx repairs). What several
collections share sits beside them: `lib/text.ts` (a printed text's words, with the editor's
additions and deletions), `lib/glaux.ts` (words to GLAUx tokens), and the prose collections' build
(`prose.ts`, `lib/prose.ts`) and sources (`ProseSources.astro`).

## Edda alignment

Each `corpora/edda/alignment/<slug>.json` lists rows of unit keys:

```json
{ "rows": [{ "id": "intro", "on": ["h1", "p2"], "en": ["p1"] }, { "on": ["s3"], "en": ["s1"] }],
  "omit": { "en": ["c42.s30"] } }
```

Rows follow the Old Norse order. Where Bellows moves a stanza, his stanza sits beside the Old
Norse stanza it translates. Every unit appears once, either in a row or in `omit`.
To review or edit one:

```sh
bun run data --raw voluspa                 # refresh .cache/raw/voluspa.json only
bun run align dump voluspa                 # list both sides' units
bun run align check voluspa                # validate and print the rows side by side
bun run data                               # rebuild everything with the edited alignment
```

Unit keys come from the source snapshots. If an upstream source changes (a Wikisource edit,
for example), `bun run data` stops with the unit keys that no longer match.
