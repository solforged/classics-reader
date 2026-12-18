// bun corpora/altertum/meyer/import.ts — no shared reader build or publication.
import { readFileSync } from "node:fs";
import { pack } from "../../../packs/deu";
import { buildCorpusPack } from "../../../scripts/core/pack";
import type { SourceUnit, TextUnit, Work } from "../../../scripts/core/types";
import type { ReaderSite } from "../../../src/sites/types";
import { loadVolume, outPath, scans } from "./volume";

const { parts, rows } = loadVolume();
scans(false);
const title = "Geschichte des alten Aegyptens";
const collection = "meyer";
const site: ReaderSite = {
  id: "altertum", name: title, shortName: "Meyer", eyebrow: "Berlin · 1887",
  corpus: "Meyer and Dümichen",
  lede: "Eduard Meyer’s History of Ancient Egypt, with Johannes Dümichen’s introduction on geography, writing and language.",
  credits: "G. Grote, Berlin. Munich copies <a href=\"https://archive.org/details/11623000bsb\">A</a> and <a href=\"https://archive.org/details/17051560078888bsb-11623048\">C</a>, collated with <a href=\"https://archive.org/details/bub_gb_U6TNAAAAMAAJ\">Michigan</a>. The second caption line on the Philae plate is from <a href=\"https://archive.org/details/bub_gb_3g6Ea0jouBcC/page/n52\">Oxford</a>. Machine-assisted transcription and English translation.",
  searchPlaceholder: "e.g. Theben, Nile", searchHint: "Citations: f = preliminaries, d = Dümichen, m = Meyer. Letters after a page identify inserts.",
  countNote: "Unannotated text. Footnotes are printed in parallel on their original pages.",
  sides: [{ id: "de", role: "source", label: "German" }, { id: "en", role: "translation", label: "English", lang: "en" }],
  collections: [{ id: collection, title, subtitle: "History of Ancient Egypt" }],
  groups: [...new Set(parts.map((p) => p.group))], sourceNotes: {},
  works: parts.map((part, index) => ({
    ...part, collection, abbr: `Äg. ${index + 1}`, summary: `${part.group} · ${part.english}`,
    levels: [{ name: "Page", list: true, example: "m015" }, { name: "Block" }],
    sources: { de: "G. Grote, Berlin, 1879 / 1887", en: "Glossa · machine-assisted English translation" },
  })),
};

const works = new Map<string, Work>();
for (const { slug } of parts) works.set(slug, { slug, rows: [], notes: {}, analyses: [] });
for (const { id, type, slug, de, en, page, picture } of rows) {
  const kind = type === "H" ? "head" : "prose";
  const label = type === "N" ? "Note" : type === "F" ? "Fig." : undefined;
  const source: SourceUnit[] = [{ key: `de-${id}`, kind, label, lines: [[de]] }];
  const translation: TextUnit[] = [{ key: `en-${id}`, kind, label, lines: [en] }];
  if (picture) {
    const src = `data:image/webp;base64,${readFileSync(picture).toString("base64")}`;
    source.push({ key: `scan-${page}`, kind: "figure", lines: [], figure: { src, alt: type === "F" ? en : `Facsimile · ${page}` } });
  }
  works.get(slug)!.rows.push({ id, sides: { de: source, en: translation }, ...(type === "C" ? { continues: true } : {}) });
}

const stats = await buildCorpusPack({
  outPath, site, collectionId: collection, pack, packId: "deu", works: [...works.values()], lexicon: [],
});
console.log(`Imported ${stats.works} sections and ${stats.rows} aligned blocks into ${outPath} (${stats.bytes} bytes).`);
