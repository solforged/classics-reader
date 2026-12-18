# Glossa

Read the Eddas, Homer, the Bhagavadgītā, and more in the original language alongside an English translation. Click a word for its dictionary entry and grammar, or jump to a passage by citation.

[**Open the reader**](https://reader.solforged.io/) and download texts to read offline.

Browse the library by [language](https://reader.solforged.io/#/?view=languages) or [author](https://reader.solforged.io/#/?view=authors). The [reading guides](https://reader.solforged.io/#/?view=guides) link to individual passages across editions. Use `/` or `⌘K` (`Ctrl K`) to find a work, choose a book, or jump to a citation such as `Il. 6.390`. **Offline only** limits the library to texts saved on this device.

## Run locally

With [mise](https://mise.jdx.dev/), install the toolchain, then build the Eddas and serve the app:

```sh
mise trust
mise install
mise run setup
mise run fetch
mise run data
mise run pack
mise run dev
```

`fetch` and `data` act on one [reader](src/sites/registry.ts), the Eddas unless `READER` names another (e.g. `export READER=greek`); `pack` packs every reader whose data is built, and `dev` serves the app with those packs. Use `mise tasks --no-global` to list project tasks, including `check` (type-check) and `test`; the `bun run` commands work directly as well.

For **Michelet, Histoire de France**, use `READER=french-history`. Volumes I–XIX (1876–1877) are complete in French beside an AI-assisted English draft, with all their notes. Word help covers selected words in twelve opening paragraphs of volume I. The [Michelet reading and editorial guide](corpora/french-history/README.md) identifies the edition, gives starting citations and describes what still needs review.

For **Classical Chinese**, use `READER=chinese`: the *Analects*, the *Great Learning*, the *Doctrine of the Mean* and *Mencius* beside James Legge’s English, and the *Daodejing*, *Zhuangzi*, *Han Feizi* and *Zhanguoce* beside new AI-assisted translations. Search and the lexicon cover all eight together; each downloads separately, and addresses of the former single-text readers (`#/mencius/…`) open the same pages here.

For **German Scholarship on Antiquity**, run `export READER=altertum` before `fetch` and `data`. Install [uv](https://docs.astral.sh/uv/) first: `mise run fetch` uses it to prepare 809 facsimiles from pinned Internet Archive scans. Eduard Meyer’s *Geschichte des alten Aegyptens* (1887), including Johannes Dümichen’s introduction (title page dated 1879), downloads separately from Mommsen, Rohde, Usener and Droysen. The text and notes are available offline; the facsimiles load on demand. The German transcription and English translation of the Egypt volume are machine-assisted drafts.

Citations give the section, page and block. Start with [Meyer’s preface (`Äg. 2 f013.1`)](https://reader.solforged.io/#/altertum/read/meyer-preface?cite=f013.1), [Dümichen on the Nile (`Äg. 4 d001.1`)](https://reader.solforged.io/#/altertum/read/meyer-nile?cite=d001.1) or [the Old Kingdom (`Äg. 12 m015.1`)](https://reader.solforged.io/#/altertum/read/meyer-1-1?cite=m015.1). A letter after the page marks an insert, as in [the Rosetta Stone plate (`Äg. 8 d284a.1`)](https://reader.solforged.io/#/altertum/read/meyer-writing?cite=d284a.1).

For **The Alchemist’s Bookshelf**, use `READER=latin`; see the [guide](docs/candidates/alchemists-bookshelf.md).

For **House of Wisdom**, choose *Arabic* (`READER=arabic`) for Ḥunayn on Galen, the Medina pact, al-Kindī’s address *On First Philosophy* and al-Ṭabarī’s Kūfans’ letters to al-Ḥusayn (alongside Ibn Khaldūn’s *Muqaddimah*, *Ifāda* and *Futūḥ Miṣr*), or *Persian* (`READER=persian`) for Bayhaqī on Ḥasanak and Ibn Sīnā’s introduction to logic (alongside the *Shahnameh*). Both include al-Bīrūnī’s *Tafhīm* with Arabic and Persian side by side; choose the reader for the language whose words you want to look up. Each question’s note gives separate draft English translations. The [reading guide](docs/candidates/house-of-wisdom.md) gives starting citations and sources.

For **Old English**, use `READER=oldenglish`. Read [*Apollonius of Tyre*](https://reader.solforged.io/#/oldenglish/read/apollonius-of-tyre) alongside Benjamin Thorpe’s translation (1834) and [*The Gospel of Mark*](https://reader.solforged.io/#/oldenglish/read/mark) alongside the King James Version (1611). Both translations are in the public domain; the ISWOC prose texts and annotations are CC BY-NC-SA 4.0. Every reading in both prose works has a dictionary entry, including each part of a joined form, the embedded Latin words in *Apollonius of Tyre* and foreign expressions in Mark.

Read [**Beowulf**](https://reader.solforged.io/#/oldenglish/read/beowulf) in Benjamin Slade’s edition and facing translation (2002–2022; CC BY 4.0 for those texts). Every word has a contextual lemma, grammatical analysis and dictionary entry. Start with [Scyld’s ship burial, lines 26–52](https://reader.solforged.io/#/oldenglish/read/beowulf?cite=26).

The poem’s readings draw on grammatical facts, not glossary prose, from [*Electronic Beowulf*](https://ebeowulf.uky.edu/eBeowulf/) (5th ed., 2026, edited by Kevin Kiernan, software by Ionut Emil Iacob). The reader supplies its own readings for the funeral and where the editions differ. ISWOC annotates only the prose works.

All three works use Bosworth–Toller (CC BY 4.0), including entries under variant headwords, and Wiktionary (CC BY-SA 4.0). Separate prose and *Beowulf* glossaries explain readings those dictionaries miss. For poetic compounds and names, editors consulted Slade’s glossary and translation and Harrison and Sharp’s public-domain glossary and list of names. Some readings remain disputed.

Each edition’s credits are in its `corpora/<id>/site.ts` (`credits`) and its pinned sources in `corpora/<id>/sources.ts`; a reader made of collections (Greek, Latin, Chinese) keeps both per collection, in `corpora/<id>/<collection>/`.

## Deploy

Production deploys publish packs to R2 and the app to Cloudflare Pages. The catalog is built from locally generated data, so generate data for every reader you want to publish. Use `--no-pack` to reuse a complete `dist/packs/` instead. Before uploading anything, the publisher compares against the catalog in the target R2 bucket and refuses to drop existing readers or works. Use `--allow-catalog-removals` only for intentional removals.

`mise run deploy` loads credentials via [fnox](https://fnox.jdx.dev/) (redacting secret values in redirected output). Configure a provider and references for `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, and `R2_SECRET_ACCESS_KEY` in the gitignored `fnox.local.toml`, then deploy (pass extra flags after `--`, such as `mise run deploy -- --no-pack` or `--preview`):

```sh
mise run deploy
```

If [credentials](scripts/deploy-cloudflare.ts) are already supplied by your environment, run `mise run deploy:cloudflare` (or `bun run deploy:cloudflare`) directly. Use `mise run deploy:cloudflare -- --stage-only` to build into `dist/cloudflare/` without credentials or uploads, or `--preview` with Pages credentials to deploy a preview without touching R2.

Large pinned source blobs (UDPipe `*.conllu.zst` and the Greek/Latin Wiktionary extracts) live in the same R2 bucket under `sources/sha256/<uncompressed-sha256>.zst` and are downloaded on demand by `bun run fetch`. After adding or updating a pinned blob, upload it with `mise run publish:sources` (or `mise run publish:sources -- --check` to verify all pins are present in R2).

Deploys also need the [sync database](docs/sync.md).
