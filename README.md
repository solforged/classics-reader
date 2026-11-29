# Classics Reader

Read the Eddas, Homer, the Bhagavadgītā, and more in the original language alongside an English translation. Click a word for its dictionary entry and grammar, or jump to a passage by citation.

[**Open the reader**](https://reader.solforged.io/) and download texts to read offline.

## Run locally

With [mise](https://mise.jdx.dev/), build the Eddas and serve the app:

```sh
mise trust
mise install
mise run setup
mise run fetch
mise run data
mise run pack
mise run dev
```

`fetch` and `data` act on one [reader](src/sites/registry.ts), the Eddas unless `READER` names another (e.g. `export READER=greek`); `pack` packs every reader whose data is built, and `dev` serves the app with those packs.

Use `mise tasks --no-global` to list project tasks, including `check` (type-check) and `test`. The existing `bun run` commands still work.

For **Michelet, Histoire de France**, use `READER=french-history`. Michelet’s complete *Histoire de France*, volume I (1876), is available in French beside an AI-assisted English draft, including all 318 notes. Word help is limited to selected words in twelve opening paragraphs. The [Michelet reading and editorial guide](corpora/french-history/README.md) identifies the edition, gives starting citations and describes what still needs review.

For **Old English**, use `READER=oldenglish`. Read [*Apollonius of Tyre*](https://reader.solforged.io/#/oldenglish/read/apollonius-of-tyre) alongside Benjamin Thorpe’s translation (1834) and [*The Gospel of Mark*](https://reader.solforged.io/#/oldenglish/read/mark) alongside the King James Version (1611). Both translations are in the public domain; the ISWOC prose texts and annotations are CC BY-NC-SA 4.0. Every reading in both prose works has a dictionary entry, including each part of a joined form, the embedded Latin words in *Apollonius of Tyre* and foreign expressions in Mark.

Read [**Beowulf**](https://reader.solforged.io/#/oldenglish/read/beowulf) in Benjamin Slade’s edition and facing translation (2002–2022; CC BY 4.0 for those texts). Every word has a contextual lemma, grammatical analysis and dictionary entry. Start with [Scyld’s ship burial, lines 26–52](https://reader.solforged.io/#/oldenglish/read/beowulf?cite=26).

The poem’s readings draw on grammatical facts, not glossary prose, from [*Electronic Beowulf*](https://ebeowulf.uky.edu/eBeowulf/) (5th ed., 2026, edited by Kevin Kiernan, software by Ionut Emil Iacob). The reader supplies its own readings for the funeral and where the editions differ. ISWOC annotates only the prose works.

All three works use Bosworth–Toller (CC BY 4.0), including entries under variant headwords, and Wiktionary (CC BY-SA 4.0). Separate prose and *Beowulf* glossaries explain readings those dictionaries miss. For poetic compounds and names, editors consulted Slade’s glossary and translation and Harrison and Sharp’s public-domain glossary and list of names. Some readings remain disputed.

Each edition’s credits are in its `corpora/<id>/site.ts` (`credits`) and its pinned sources in `corpora/<id>/sources.ts`.

## Deploy

`mise run deploy:cloudflare` publishes packs to R2 and deploys the app to production. The live catalog is built from locally generated data, so generate data for every reader you want to keep in the catalog before deploying. Set the [Cloudflare and R2 credentials](scripts/deploy-cloudflare.ts). Use `mise run deploy:cloudflare --stage-only` to build into `dist/cloudflare/` without uploading anything, or `--preview` to deploy a Pages preview without touching R2.
