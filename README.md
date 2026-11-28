# Classics Reader

Read the Eddas, Homer, the Bhagavadgītā, and more in the original language alongside an English translation. Click a word for its dictionary entry and grammar, or jump to a passage by citation.

[**Open the reader**](https://reader.solforged.io/) and download texts to read offline, or [browse the static library](https://solforged.github.io/classics-reader/).

## Run locally

With [mise](https://mise.jdx.dev/), start the Eddas edition:

```sh
mise trust
mise install
mise run setup
mise run fetch
mise run data
mise run dev
```

To build another [reader](src/sites/registry.ts), set `READER` first (e.g. `export READER=greek`). To serve the offline app instead, run `mise run pack` followed by `mise run app:dev`.

Use `mise tasks --no-global` to list project tasks, including `check` (type-check) and `test`. The existing `bun run` commands still work.

For **Michelet, Histoire de France**, use `READER=french-history`. Michelet’s complete *Histoire de France*, volume I (1876), is available in French beside an AI-assisted English draft, including all 318 notes. Word help is limited to selected words in twelve opening paragraphs. The [Michelet reading and editorial guide](corpora/french-history/README.md) identifies the edition, gives starting citations and describes what still needs review.

Edition credits and licences are on each static reader’s **Sources & licences** page.

## Deploy

- **GitHub Pages (static library):** `mise run deploy:pages` builds the combined site, uploads it, and starts the Pages workflow. Sign in with the GitHub CLI (`gh auth login`) and run `READER=<id> mise run fetch` for each reader first. If all generated data is already current, use `mise run deploy:pages --no-data` to reuse it.
- **Cloudflare (offline app):** `mise run deploy:cloudflare` publishes packs to R2 and deploys the app to production. The live catalog is built from locally generated data, so generate data for every reader you want to keep in the catalog before deploying. Set the [Cloudflare and R2 credentials](scripts/deploy-cloudflare.ts). Use `mise run deploy:cloudflare --stage-only` to build into `dist/cloudflare/` without uploading anything, or `--preview` to deploy a Pages preview without touching R2.
