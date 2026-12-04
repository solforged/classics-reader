// Extracts the 100%-validated 1864 Durand edition of Fustel de Coulanges's La Cité antique from French Wikisource
// into data/fr/<slug>.tsv (scripts/core/source-tsv.ts) and prints the chapter footnotes and page spans for review.
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { load } from "cheerio";
import { sha256 } from "../../../scripts/core/pins";

interface ChapterSpec {
  slug: string;
  page: string;
  headFr: string;
  headEn: string;
}

const CHAPTERS: readonly ChapterSpec[] = [
  {
    slug: "introduction",
    page: "La Cité antique, 1864/Introduction",
    headFr: "Introduction — De la nécessité d’étudier les plus vieilles croyances des anciens pour connaître leurs institutions",
    headEn: "Introduction — On the Necessity of Studying the Earliest Beliefs of the Ancients in Order to Understand Their Institutions",
  },
  {
    slug: "book1-ch1",
    page: "La Cité antique, 1864/Livre I/Chapitre I",
    headFr: "Chapitre I — Croyances sur l’âme et sur la mort",
    headEn: "Chapter I — Beliefs Concerning the Soul and Death",
  },
  {
    slug: "book1-ch2",
    page: "La Cité antique, 1864/Livre I/Chapitre II",
    headFr: "Chapitre II — Le culte des morts",
    headEn: "Chapter II — The Worship of the Dead",
  },
  {
    slug: "book1-ch3",
    page: "La Cité antique, 1864/Livre I/Chapitre III",
    headFr: "Chapitre III — Le feu sacré",
    headEn: "Chapter III — The Sacred Fire",
  },
  {
    slug: "book1-ch4",
    page: "La Cité antique, 1864/Livre I/Chapitre IV",
    headFr: "Chapitre IV — La religion domestique",
    headEn: "Chapter IV — The Domestic Religion",
  },
];

const DATA = join(import.meta.dir, "..", "data");
const cleanSpaces = (text: string): string =>
  text.replace(/[\u00a0\u2007\u2009\u202f]/gu, " ").replace(/\s+/gu, " ").trim();

await mkdir(join(DATA, "fr"), { recursive: true });
await mkdir(join(DATA, "notes"), { recursive: true });

for (const ch of CHAPTERS) {
  const url = `https://fr.wikisource.org/w/api.php?action=parse&page=${encodeURIComponent(ch.page)}&prop=text|revid&disablelimitreport=1&format=json`;
  const resp = await fetch(url, { headers: { "User-Agent": "ClassicsReader/1.0 (fustel; build-time import)" } });
  if (!resp.ok) throw new Error(`${ch.page}: HTTP ${resp.status}`);
  const json = (await resp.json()) as { parse: { revid: number; text: { "*": string } } };
  const html = json.parse.text["*"];
  const $ = load(html);

  const pageSpan = $("#ws-data .ws-pages").text().trim();
  const rawNotes = new Map<string, string>();
  $("ol.references li").each((i, el) => {
    const id = String(i + 1);
    const noteText = cleanSpaces($(el).find(".reference-text").text());
    rawNotes.set(id, noteText);
  });

  const out = $(".prp-pages-output");
  out.find(".ws-noexport, style, .pagenum, hr").remove();
  const lines: string[] = [`H\th-1\t${ch.headFr}\t${ch.headEn}`];
  const seenRefs: string[] = [];
  let par = 0;

  out.find("p").each((_, el) => {
    const $el = $(el).clone();
    const refs: string[] = [];
    $el.find("sup.reference").each((__, sup) => {
      const m = /\[(\d+)\]/u.exec($(sup).text());
      if (!m) throw new Error(`${ch.slug}: unexpected sup.reference ${$(sup).text()}`);
      refs.push(m[1]!);
      seenRefs.push(m[1]!);
      $(sup).remove();
    });
    const text = cleanSpaces($el.text());
    if (!text) return;
    par++;
    lines.push(refs.length ? `P\t${par}\t${text}\t${refs.join(",")}` : `P\t${par}\t${text}`);
  });

  if (seenRefs.length !== rawNotes.size) {
    throw new Error(`${ch.slug}: found ${seenRefs.length} inline refs vs ${rawNotes.size} footnotes`);
  }
  for (let i = 1; i <= rawNotes.size; i++) {
    if (seenRefs[i - 1] !== String(i)) {
      throw new Error(`${ch.slug}: footnote order mismatch at ${i} (got ${seenRefs[i - 1]})`);
    }
  }

  const frTsv = lines.join("\n") + "\n";
  const frPath = join(DATA, "fr", `${ch.slug}.tsv`);
  await Bun.write(frPath, frTsv);

  if (rawNotes.size > 0) {
    const noteLines = [...rawNotes.entries()].map(([id, fr]) => `${id}\t${fr}\tTODO`);
    await Bun.write(join(DATA, "notes", `${ch.slug}.fr.tsv`), noteLines.join("\n") + "\n");
  }

  console.log(`${ch.slug}: revid=${json.parse.revid}, pp. ${pageSpan}, ${par} pars, ${rawNotes.size} notes, SHA=${sha256(frTsv)}`);
}
