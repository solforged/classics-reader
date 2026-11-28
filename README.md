# Classics Reader

Read the Eddas, Homer, the Bhagavadgītā, and more in the original language alongside an English translation. Click a word for its dictionary entry and grammar, or jump to a passage by citation.

[**Open the reader**](https://reader.solforged.io/) and download texts to read offline, or [browse the static library](https://solforged.github.io/classics-reader/).

## Run locally

With [Bun](https://bun.sh/), start the Edda Reader:

```sh
bun install
bun run fetch
bun run data
bun run dev
```

To build another [reader](src/sites/registry.ts), set `READER` first (e.g. `export READER=greek`). To serve the offline app instead, replace `bun run dev` with `bun run pack` followed by `bun run app:dev`.

Edition credits and licences are on each static reader’s **Sources & licences** page.
