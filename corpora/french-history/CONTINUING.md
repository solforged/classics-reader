# Continuing the Michelet translation

The [reading and editorial guide](README.md) covers the edition, citations and review conventions. This page covers adding English to the reader.

## Continue tome II

[volume.ts](volume.ts) defines every division of tome II, with its slug and its French book and chapter rubrics. To publish one:

1. Write `data/<slug>.json`: one `{ "id", "en" }` object per French row, in order, with an optional reader’s `note`. Keep each `[n]` note call in the English, in the same order.
2. Add English for the division’s notes to `data/michelet-t2-notes.json`, one block per French block. The build rejects English for notes in divisions that are not yet published.
3. If [volume.ts](volume.ts) gives the division French rubrics, add English rubrics with the same blocks and line breaks to `englishHeadings` in [site.ts](site.ts).
4. Add the division to tome 2 in [site.ts](site.ts) in print order, with its abbreviation, pages and summary. Give a new book its own group.

The remaining divisions are, in order: `michelet-t2-l3` (pp. 79–193), `michelet-t2-l3-supplement` (pp. 194–198), `michelet-t2-l4-c1` to `-c5` (pp. 199–427) and `michelet-t2-contents` (pp. 429–440).

## Add a tome

Pin the Gutenberg HTML in `TOMES` in [sources.ts](sources.ts) and run `bun run fetch`. Add its print divisions, French rubrics and note count to `layouts` in [volume.ts](volume.ts). Selectors match the elements, with their page anchors, that open each division. Then add its roman numeral, collection and translated divisions to [site.ts](site.ts). `bun run data` stops if the transcription contains markup the extractor does not recognize, rather than silently dropping text. The 1876 tome numbers do not match Gutenberg’s ten-volume *Moyen Âge* edition (#38243 and following), which is a different edition.
