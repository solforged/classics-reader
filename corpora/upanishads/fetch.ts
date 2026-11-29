// Fetches pinned DCS CoNLL-U files, SBE Page: wikitexts (batched by revid), Sanskrit Wikisource pages,
// and shared Cologne Sanskrit dictionaries into .cache/sources/upanishads/.
import { exists, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fetchSanDictionaries } from "../../packs/san/build/sources";
import { ROOT } from "../../scripts/core/outputs";
import { DCS_DICTIONARY_URL, DCS_FILES, dcsRawUrl, SA_WIKISOURCE_PAGES, SBE_PAGES } from "./sources";

export const CACHE = join(ROOT, ".cache", "sources", "upanishads");

const USER_AGENT = "ClassicsReader/1.0 (static parallel-text Upanishads reader; build-time fetch)";

async function fetchToCache(rel: string, url: string, force: boolean): Promise<boolean> {
  const dest = join(CACHE, rel);
  if (!force && await exists(dest)) return false;
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await Bun.write(dest, bytes);
  return true;
}

/** Fetches pinned MediaWiki revision contents in batches of up to 45 revids per API request. */
async function fetchWikisourceBatch(
  host: "en.wikisource.org" | "sa.wikisource.org",
  items: readonly { revid: number; local: string }[],
  force: boolean,
): Promise<number> {
  const missing: { revid: number; local: string }[] = [];
  for (const item of items) {
    if (force || !(await exists(join(CACHE, item.local)))) missing.push(item);
  }
  if (!missing.length) return 0;

  let fetched = 0;
  for (let i = 0; i < missing.length; i += 45) {
    if (i > 0) await Bun.sleep(600);
    const slice = missing.slice(i, i + 45);
    const revids = slice.map((s) => s.revid).join("|");
    const url = `https://${host}/w/api.php?action=query&prop=revisions&revids=${revids}&rvprop=ids|content&rvslots=main&format=json`;
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!response.ok) throw new Error(`${host} revids batch: HTTP ${response.status}`);
    const data = await response.json() as {
      query?: { pages?: Record<string, { revisions?: { revid: number; slots?: { main?: { "*": string } } }[] }> };
    };
    const byRev = new Map<number, string>();
    for (const page of Object.values(data.query?.pages ?? {})) {
      for (const rev of page.revisions ?? []) {
        const text = rev.slots?.main?.["*"];
        if (text !== undefined) byRev.set(rev.revid, text);
      }
    }
    for (const item of slice) {
      const content = byRev.get(item.revid);
      if (content === undefined) throw new Error(`${host}: revid ${item.revid} missing from API response (${item.local})`);
      const dest = join(CACHE, item.local);
      await mkdir(dirname(dest), { recursive: true });
      await Bun.write(dest, content);
      fetched++;
    }
  }
  return fetched;
}

async function fetchDcsPool(force: boolean, concurrency = 10): Promise<number> {
  let cursor = 0;
  let fetched = 0;
  const worker = async () => {
    while (cursor < DCS_FILES.length) {
      const item = DCS_FILES[cursor++]!;
      if (await fetchToCache(item.local, dcsRawUrl(item.path), force)) fetched++;
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));
  return fetched;
}

if (import.meta.main) {
  const force = process.argv.includes("--force");
  await fetchSanDictionaries(force);
  const dictFetched = await fetchToCache("dictionary.csv", DCS_DICTIONARY_URL, force);
  console.log(`${dictFetched ? "fetched" : "cached "} upanishads/dictionary.csv`);
  const dcsFetched = await fetchDcsPool(force);
  console.log(`dcs: ${DCS_FILES.length} files (${dcsFetched} fetched, ${DCS_FILES.length - dcsFetched} cached)`);
  const sbeFetched = await fetchWikisourceBatch("en.wikisource.org", SBE_PAGES, force);
  console.log(`sbe: ${SBE_PAGES.length} pages (${sbeFetched} fetched, ${SBE_PAGES.length - sbeFetched} cached)`);
  const saFetched = await fetchWikisourceBatch("sa.wikisource.org", SA_WIKISOURCE_PAGES, force);
  console.log(`sa.ws: ${SA_WIKISOURCE_PAGES.length} pages (${saFetched} fetched, ${SA_WIKISOURCE_PAGES.length - saFetched} cached)`);
}
