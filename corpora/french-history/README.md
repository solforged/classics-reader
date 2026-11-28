# Translating Michelet for the French History Reader

Try the last two sentences of **Préface de 1869, ¶9**: *Nul homme sage n'y eût songé. Par bonheur, je ne l'étais pas.* “No sensible man would have thought of it. Fortunately I was not sensible.” If the English makes Michelet sound solemn even here, revise it.

## Edition and coverage

Jules Michelet, *Histoire de France*, nouvelle édition, revue et augmentée, tome premier (Paris: Librairie internationale, A. Lacroix & Cie, 1876). [Gutenberg #47969](https://www.gutenberg.org/ebooks/47969) supplies the transcription. [sources.ts](sources.ts) pins the HTML and its mirror. The 1869 preface looks back on decades of writing; it is not an introduction from 1833.

| Tome I | Print pages | Reader slug and paragraph range | English |
|---|---|---|---|
| [Préface de 1869](https://www.gutenberg.org/files/47969/47969-h/47969-h.htm#pagei) | i–iv | `michelet-t1-preface-1869` ¶¶1–9 | Draft |
| [Livre I, ch. I, « Celtes et Ibères »](https://www.gutenberg.org/files/47969/47969-h/47969-h.htm#page1) | 1–3 | `michelet-t1-l1-c1` ¶¶1–3; notes 5–6 | Draft |

Both are excerpts. Paragraph numbers are ours; they follow the French, not the English or the page breaks. The French has not been collated against a facsimile. The English and glossary are AI-assisted and await human review.

## Read and revise

At the repository root, after `bun install --frozen-lockfile`:

```sh
export READER=french-history
bun run fetch
bun run data
bun run dev
```

Open `/michelet-t1-preface-1869/#9`. Revise the matching numbered record in [data/](data/), then rerun `bun run data`. Keep the slug and paragraph ID even when every word of the English changes.

- **Voice:** France is *she*: the pronoun builds toward “a soul and a person.” Keep questions, repetitions, abrupt verdicts and changes of tense. Split a sentence if necessary, not its paragraph.
- **Terms:** Keep “July” and explain 1830 in a note. *Sources primitives* means “original sources.” *Résurrection* is “resurrection,” not reconstruction. Preserve the source spelling even when a headword differs (*pléïade* → *pléiade*).
- **Historical distance:** Keep Michelet’s *race* and distinguish *Galls* from *Gaulois* (“Gauls”). Explain his categories outside his prose. Log a citation here if later usage calls a choice into question.
- **Attribution:** Translate Strabo as Michelet quotes him in French. Distinguish the quotation, Michelet’s judgment and the reader’s gloss. Translate Michelet’s French notes; retain his Greek, Latin and references. Note significant emphasis lost in plain type, e.g. *presse* in ¶3.

## Next batch

1. **Review the twelve paragraphs.** Check each clause, negation, name, emphasis and note against the French. Read the English aloud on its own. Check doubtful readings against a scan of the **1876** tome; record reviewer, range, witness and open readings here before marking anything reviewed.
2. **Continue livre I, ch. I, ¶¶4–9** (pp. 3–6): from *Une autre race, celle des Ibères* through *une idée sociale*. This completes the opening contrast. Include calls [7]–[9] and their notes. The preface resumes separately at ¶10, *Dans le brillant matin de Juillet*.
3. **Append, then build.** Add numbered English records and [note translations](data/michelet-t1-notes.json). Update counts, summaries and page spans in [site.ts](site.ts). Extend `glossedThrough` only after checking [word readings](words.ts) in context. Run `bun run data`, `bun test corpora/french-history`, `bun run build` and `bun run pack french-history`. Check a citation, word and note.

Tome I has four chapters in livre I and two in livre II. Give each new chapter its own slug. Treat *Éclaircissements* (first on p. 33) separately from narrative and footnotes. Verify each later tome by its title page and contents; don’t mix editions. The separately titled *Histoire de la Révolution française* is outside this pilot.
