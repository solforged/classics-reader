# What a 20-word reading session downloads

The static reader used to fetch every dictionary entry or inflection table sharing a lemma’s first character. In Edda, a cold click on *sól* could fetch over 400 KiB. The [writer](../../scripts/core/static-shards.ts) now splits only groups exceeding 64 KiB at gzip level 6 and containing more than one entry. It hashes the full folded key into at most eight files. This is a target, not a maximum: we don’t divide one article. Small groups keep their filenames.

Astro embeds the split counts in the reader bundle. There’s no index request, change to the first visible table, or new data dependency in the installed app. Rebuild generated data and the static site together.

## Before and after

The [browser replay](../../scripts/bench-clicks.py) opens a fresh work page, clicks its first 20 distinct annotated surfaces in order, then repeats them on the same page. A click finishes when the dictionary and paradigm slots have been filled. Body bytes are Chromium’s `encodedBodySize` from a local gzip-6 server, excluding headers. Times are the median of three cold sessions with 80 ms emulated latency and 5 Mbit/s bandwidth, not measurements from readers’ devices.

| Work | Cold lookup body bytes | Requests | Initial JS change | First settled panel | All 20 panels, summed |
|---|---:|---:|---:|---:|---:|
| *Völuspá* | 2,088,353 → 1,227,134 | 24 → 29 | +189 B | 666 → 235 ms | 4.34 → 3.38 s |
| *Iliad* 1 | 1,596,931 → 1,168,931 | 28 → 32 | +193 B | 366 → 241 ms | 3.81 → 3.39 s |
| *Analects* 1 | 13,307 → 13,307 | 20 → 20 | +129 B | 96 → 96 ms | 1.74 → 1.73 s |

The Norse and Greek sessions paid for a few more requests but fetched **41% and 27% fewer bytes**. Chinese lookup traffic was unchanged. Every warm replay issued zero requests. The settled panel HTML matched before and after for every replay. Across the three builds, all dictionary/table records matched, as did 8,172 lexicon pages apart from asset filenames. All six rebuilt offline corpus and language databases were byte-identical.

## Repeat the measurement

Run the same steps on both revisions, using the replay script from the newer one. After `READER=<id> bun run fetch` for each reader:

```sh
bun scripts/library.ts
for r in edda homer analects; do
  READER=$r bun run data && BASE=/$r/ READER=$r bun run build || exit 1
done
uv run --with starlette --with uvicorn python -c 'import uvicorn; from starlette.staticfiles import StaticFiles; from starlette.middleware.gzip import GZipMiddleware; uvicorn.run(GZipMiddleware(StaticFiles(directory="dist/site",html=True),compresslevel=6),host="127.0.0.1",port=8000)'
```

In a second terminal:

```sh
uv run --with playwright playwright install chromium --only-shell
for work in edda/voluspa homer/iliad-1 analects/analects-1; do
  uv run --with playwright scripts/bench-clicks.py --throttle "http://127.0.0.1:8000/$work/"
done
```

On a long session that visits almost every shard, smaller files could lose on requests and compression. Test that workload before lowering the threshold. None of the 60 clicked surfaces had an unsegmented candidate with a second dictionary lemma to defer. Test a passage with ambiguous readings before adding another loading path.
