// Packages built readers from generated/<id>/ into offline-first SQLite packs under dist/packs/:
//   dist/packs/corpus-<id>.db[.zst]    one pack per reader (works, token spans, uncapped concordance, optional FTS5)
//   dist/packs/lang-<pack>.db[.zst]    shared language dictionaries & paradigms merged across readers of that language
//   dist/packs/catalog.json            manifest for the offline-first app shell (works, citations, sizes, SHA-256)
//
// Usage:
//   bun run pack                        pack every reader whose generated/<id>/ exists
//   bun run pack edda machiavelli       pack only the named readers
//   bun run pack --no-fts               omit FTS5 from corpus packs (clients build FTS5 locally on install)
//   bun run pack --out dir              write packs to a custom directory (default: dist/packs)
import { existsSync } from "node:fs";
import { mkdir, readdir, rm } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import type { LanguagePack } from "../src/lang/types";
import type { DictHit } from "../src/lib/dict";
import type { Paradigm } from "../src/lib/paradigm";
import { READERS, SECTIONS, type ReaderId } from "../src/sites/registry";
import type { ReaderSite } from "../src/sites/types";
import { ROOT } from "./core/outputs";
import {
  buildCorpusPack,
  buildLangPack,
  compressPackFile,
  corpusDictionaryIds,
  mergeDictRecords,
  mergeParadigmRecords,
  PACK_SCHEMA_VERSION,
  splitDictRecords,
  writePackCatalog,
  type CatalogLanguage,
  type CatalogReader,
} from "./core/pack";
import type { LemmaStat, Work } from "./core/types";

async function readShardDir<T>(dir: string): Promise<Map<string, T>> {
  const out = new Map<string, T>();
  if (!existsSync(dir)) return out;
  const files = (await readdir(dir)).filter((name) => name.endsWith(".json")).sort();
  for (const name of files) {
    const rec = (await Bun.file(join(dir, name)).json()) as Record<string, T>;
    for (const [key, value] of Object.entries(rec)) out.set(key, value);
  }
  return out;
}

const fmtMB = (bytes: number) => `${(bytes / 1e6).toFixed(2).padStart(6)} MB`;

function createLimiter(concurrency: number) {
  let active = 0;
  const queue: (() => void)[] = [];
  return async <T>(fn: () => Promise<T>): Promise<T> => {
    while (active >= concurrency) await new Promise<void>((resolve) => queue.push(resolve));
    active++;
    try {
      return await fn();
    } finally {
      active--;
      queue.shift()?.();
    }
  };
}

const compressConcurrency = Math.max(
  1,
  Math.min(Number(process.env.PACK_CONCURRENCY) || availableParallelism(), 6),
);
const limitCompress = createLimiter(compressConcurrency);

// Parse CLI flags
const args = process.argv.slice(2);
const includeFts = !args.includes("--no-fts");
const outIdx = args.indexOf("--out");
const outDir = outIdx >= 0 && args[outIdx + 1] ? args[outIdx + 1]! : join(ROOT, "dist", "packs");
const requested = args.filter((arg, i) => !arg.startsWith("--") && (outIdx < 0 || i !== outIdx + 1));

const allIds = Object.keys(READERS) as ReaderId[];
let targets: ReaderId[];
if (requested.length) {
  for (const id of requested) {
    if (!Object.hasOwn(READERS, id)) {
      throw new Error(`unknown reader "${id}"; expected one of ${allIds.join(", ")}`);
    }
  }
  targets = requested as ReaderId[];
} else {
  targets = allIds.filter((id) => existsSync(join(ROOT, "generated", id, "data", "lexicon.json")));
  if (!targets.length) {
    console.error("No built reader data found under generated/<id>/. Run `READER=<id> bun run data` first.");
    process.exit(1);
  }
}

await mkdir(outDir, { recursive: true });

const langBundles = new Map<string, {
  pack: LanguagePack;
  dict: Map<string, DictHit>;
  paradigms: Map<string, Paradigm[]>;
}>();
const corpusJobs: Promise<CatalogReader>[] = [];

for (const id of targets) {
  const packId = READERS[id].pack;
  const genDir = join(ROOT, "generated", id);
  const { site } = (await import(join(ROOT, "corpora", id, "site.ts"))) as { site: ReaderSite };
  const { pack } = (await import(join(ROOT, "packs", packId, "index.ts"))) as { pack: LanguagePack };

  const lexicon = (await Bun.file(join(genDir, "data", "lexicon.json")).json()) as LemmaStat[];
  const works: Work[] = [];
  for (const w of site.works) {
    works.push((await Bun.file(join(genDir, "data", "works", `${w.slug}.json`)).json()) as Work);
  }
  const allDict = await readShardDir<DictHit>(join(genDir, "public", "lex"));
  const allPara = await readShardDir<Paradigm[]>(join(genDir, "public", "para"));
  const { langRecords, corpusRecords } = splitDictRecords(allDict, corpusDictionaryIds(pack));

  let bundle = langBundles.get(packId);
  if (!bundle) {
    bundle = { pack, dict: new Map(), paradigms: new Map() };
    langBundles.set(packId, bundle);
  }
  mergeDictRecords(bundle.dict, langRecords);
  mergeParadigmRecords(bundle.paradigms, allPara);

  const dbPath = join(outDir, `corpus-${id}.db`);
  const stats = await buildCorpusPack({
    site,
    pack,
    works,
    lexicon,
    corpusDict: corpusRecords,
    outPath: dbPath,
    includeFts,
  });
  corpusJobs.push(
    limitCompress(async () => {
      const wire = await compressPackFile(dbPath);
      console.log(
        `corpus-${id.padEnd(13)} ${fmtMB(wire.bytes)} db  ${fmtMB(wire.zstBytes)} zst  `
        + `(${stats.works} works, ${stats.rows} rows, ${stats.tokens.toLocaleString()} tokens, ${stats.lemmas.toLocaleString()} lemmas)`,
      );
      return {
        id,
        pack: packId,
        section: READERS[id].section,
        name: site.name,
        shortName: site.shortName,
        language: pack.name,
        eyebrow: site.eyebrow,
        ftsIncluded: includeFts,
        rows: stats.rows,
        tokens: stats.tokens,
        lemmas: stats.lemmas,
        works: site.works.map(({ slug, abbr, title, english, levels }) => ({ slug, abbr, title, english, levels })),
        ...wire,
      };
    }),
  );
}

const langJobs: Promise<[string, CatalogLanguage]>[] = [];
for (const [packId, bundle] of langBundles) {
  const dbPath = join(outDir, `lang-${packId}.db`);
  const stats = await buildLangPack({
    packId,
    pack: bundle.pack,
    dictRecords: bundle.dict,
    paradigms: bundle.paradigms,
    outPath: dbPath,
  });
  langJobs.push(
    limitCompress(async () => {
      const wire = await compressPackFile(dbPath);
      console.log(
        `lang-${packId.padEnd(15)} ${fmtMB(wire.bytes)} db  ${fmtMB(wire.zstBytes)} zst  `
        + `(${stats.dictEntries.toLocaleString()} dict keys in ${stats.dictBlocks} blocks`
        + `${stats.paradigmKeys ? `, ${stats.paradigmKeys.toLocaleString()} paradigm keys` : ""})`,
      );
      return [
        packId,
        {
          id: packId,
          code: bundle.pack.code,
          name: bundle.pack.name,
          ...(bundle.pack.dir ? { dir: bundle.pack.dir } : {}),
          dictEntries: stats.dictEntries,
          paradigmKeys: stats.paradigmKeys,
          ...wire,
        },
      ] as [string, CatalogLanguage];
    }),
  );
}

const catalogReaders = await Promise.all(corpusJobs);
const catalogLanguages: Record<string, CatalogLanguage> = Object.fromEntries(await Promise.all(langJobs));
const activeSectionIds = new Set(catalogReaders.map((r) => r.section));
const catalogSections = SECTIONS
  .filter((s) => activeSectionIds.has(s.id))
  .map(({ id, title, subtitle }) => ({ id, title, subtitle }));

const catalogPath = await writePackCatalog(outDir, {
  schemaVersion: PACK_SCHEMA_VERSION,
  sections: catalogSections,
  languages: catalogLanguages,
  readers: catalogReaders,
});
// When packing the full set, remove stale corpus/lang packs from merged or removed readers (e.g. homer -> greek).
if (!requested.length) {
  const expected = new Set<string>([
    "catalog.json",
    ...catalogReaders.flatMap((r) => [r.file, r.zstFile]),
    ...Object.values(catalogLanguages).flatMap((l) => [l.file, l.zstFile]),
  ]);
  for (const name of await readdir(outDir)) {
    if ((name.endsWith(".db") || name.endsWith(".db.zst")) && !expected.has(name)) {
      await rm(join(outDir, name), { force: true });
      console.log(`pruned stale ${name}`);
    }
  }
}
const totalRaw = catalogReaders.reduce((n, r) => n + r.bytes, 0)
  + Object.values(catalogLanguages).reduce((n, l) => n + l.bytes, 0);
const totalZst = catalogReaders.reduce((n, r) => n + r.zstBytes, 0)
  + Object.values(catalogLanguages).reduce((n, l) => n + l.zstBytes, 0);
console.log(`TOTAL${" ".repeat(15)} ${fmtMB(totalRaw)} db  ${fmtMB(totalZst)} zst  → ${catalogPath}`);
