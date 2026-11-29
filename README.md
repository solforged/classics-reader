# Classics Reader

Read the Eddas, Homer, the Bhagavadgītā, and more in the original language alongside an English translation. Click a word for its dictionary entry and grammar, or jump to a passage by citation.

[**Open the reader**](https://reader.solforged.io/) and download texts to read offline.

## Run locally

With [Bun](https://bun.sh/), build the Eddas and serve the app:

```sh
bun install
bun run fetch
bun run data
bun run pack
bun run dev
```

`fetch` and `data` act on one [reader](src/sites/registry.ts), the Eddas unless `READER` names another (e.g. `export READER=greek`); `pack` packs every reader whose data is built, and `dev` serves the app with those packs.

For **Michelet, Histoire de France**, use `READER=french-history`. Michelet’s complete *Histoire de France*, volume I (1876), is available in French beside an AI-assisted English draft, including all 318 notes. Word help is limited to selected words in twelve opening paragraphs. The [Michelet reading and editorial guide](corpora/french-history/README.md) identifies the edition, gives starting citations and describes what still needs review.

Each edition’s credits are in its `corpora/<id>/site.ts` (`credits`) and its pinned sources in `corpora/<id>/sources.ts`.

## Deploy

`bun run deploy:cloudflare` publishes packs to R2 and deploys the app to production. The live catalog is built from locally generated data, so generate data for every reader you want to keep in the catalog before deploying. Set the [Cloudflare and R2 credentials](scripts/deploy-cloudflare.ts). Use `bun run deploy:cloudflare --stage-only` to build into `dist/cloudflare/` without uploading anything, or `--preview` to deploy a Pages preview without touching R2.
