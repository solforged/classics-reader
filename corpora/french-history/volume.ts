import type { CheerioAPI } from "cheerio";
import type { AnyNode, Element } from "domhandler";
import { hasClass } from "../../scripts/core/html";
import { TOMES, type Tome } from "./sources";

interface Layout {
  /** Direct body children that open each division, in print order; the first division opens the book. */
  sections: readonly (readonly [slug: string, selector: string | null])[];
  /**
   * Verbatim plain-text headings bound to site metadata, not numbered rows. Each array item
   * is one printed block; LF marks a printed line break. Other rubrics are numbered rows.
   */
  headings: Readonly<Partial<Record<string, readonly string[]>>>;
  /** Printed endnotes, numbered 1 to notes. */
  notes: number;
  /**
   * Older (2007) transcriptions: plain-text license blocks in <pre>, endnotes as body paragraphs
   * anchored #noteN after the contents, and editorial matter to leave out of the printed rows.
   */
  legacy?: {
    /** Opening of the transcriber's note, which is not printed text. */
    transcriberNote: string;
    /** Openings of printed paragraphs whose <p> tag the transcription omits. */
    bareParagraphs: readonly string[];
  };
}

// Selector IDs identify page anchors, not links to those pages.
export const layouts: Readonly<Record<Tome, Layout>> = {
  1: {
    sections: [
      ["michelet-t1-front", null],
      ["michelet-t1-preface-1869", "h2:has(#pagei)"],
      ["michelet-t1-preface-contents", "p:has(#pagexlv)"],
      ["michelet-t1-l1-c1", "p:has(#page1)"],
      ["michelet-t1-l1-c1-supplement", "h4:has(#eclair1_1)"],
      ["michelet-t1-l1-c2", "h3:has(#page43)"],
      ["michelet-t1-l1-c2-supplement", "h4:has(#eclair1_2)"],
      ["michelet-t1-l1-c3", "h3:has(#page77)"],
      ["michelet-t1-l1-c3-supplement", "h4:has(#eclair1_3)"],
      ["michelet-t1-l1-c4", "h3:has(#page136)"],
      ["michelet-t1-l1-c4-supplement", "h4:has(#eclair1_4)"],
      ["michelet-t1-l2-c1", "h2:has(#page179)"],
      ["michelet-t1-l2-c1-supplement", "h4:has(#eclair2_1)"],
      ["michelet-t1-l2-c2", "h3:has(#page303)"],
      ["michelet-t1-contents", "h2:has(#page367)"],
    ],
    headings: {
      "michelet-t1-preface-1869": ["PRÉFACE DE 1869"],
      "michelet-t1-l1-c1": ["HISTOIRE DE FRANCE", "LIVRE PREMIER\nCELTES.—IBÈRES.—ROMAINS", "CHAPITRE PREMIER\nCELTES ET IBÈRES"],
      "michelet-t1-l1-c2": ["CHAPITRE II\nÉTAT DE LA GAULE DANS LE SIÈCLE QUI PRÉCÈDE LA CONQUÊTE—DRUIDISME—CONQUÊTE DE CÉSAR"],
      "michelet-t1-l1-c3": ["CHAPITRE III\nLA GAULE SOUS L'EMPIRE.—DÉCADENCE DE L'EMPIRE.—GAULE CHRÉTIENNE."],
      "michelet-t1-l1-c4": ["CHAPITRE IV\nRÉCAPITULATION—SYSTÈMES DIVERS—INFLUENCE DES RACES INDIGÈNES, DES RACES ÉTRANGÈRES—SOURCES CELTIQUES ET LATINES DE LA LANGUE FRANÇAISE—DESTINÉE DE LA RACE CELTIQUE"],
      "michelet-t1-l2-c1": ["LIVRE II\nLES ALLEMANDS", "CHAPITRE PREMIER\nMONDE GERMANIQUE—INVASION—MÉROVINGIENS"],
      "michelet-t1-l2-c2": ["CHAPITRE II\nCARLOVINGIENS—VIIIe, IXe ET Xe SIÈCLES"],
    },
    notes: 318,
  },
  // Tome II opens mid-book: its first chapter continues Livre II, chapter II, of tome I.
  2: {
    sections: [
      ["michelet-t2-front", null],
      ["michelet-t2-l2-c3", "h1:has(#page1)"],
      ["michelet-t2-l3", "h2:has(#page79)"],
      ["michelet-t2-l3-supplement", "h3:has(#page194)"],
      ["michelet-t2-l4-c1", "h2:has(#page199)"],
      ["michelet-t2-l4-c2", "h3:has(#page226)"],
      ["michelet-t2-l4-c3", "h3:has(#page272)"],
      ["michelet-t2-l4-c4", "h3:has(#page310)"],
      ["michelet-t2-l4-c5", "h3:has(#page353)"],
      ["michelet-t2-contents", "h2:has(#page429)"],
    ],
    headings: {
      "michelet-t2-l2-c3": ["HISTOIRE DE FRANCE", "CHAPITRE III\nSuite du chapitre II\nDISSOLUTION DE L'EMPIRE CARLOVINGIEN"],
      "michelet-t2-l3": ["LIVRE III\nTABLEAU DE LA FRANCE"],
      "michelet-t2-l4-c1": ["LIVRE IV", "CHAPITRE PREMIER\nL'AN 1000. LE ROI DE FRANGE ET LE PAPE FRANÇAIS. ROBERT ET GERBERT.—FRANCE FÉODALE\n1000-1031"],
      "michelet-t2-l4-c2": ["CHAPITRE II\nXIe SIÈCLE.—GRÉGOIRE VII.—ALLIANCE DES NORMANDS ET DE L'ÉGLISE.—CONQUÊTES DES DEUX-SICILES ET DE L'ANGLETERRE.\n1026-1095"],
      "michelet-t2-l4-c3": ["CHAPITRE III\nLA CROISADE\n1095-1099"],
      "michelet-t2-l4-c4": ["CHAPITRE IV\nSUITES DE LA CROISADE—LES COMMUNES\n—ABAILARD\n—PREMIÈRE MOITIÉ DU XIIe SIÈCLE\n1100-1135"],
      "michelet-t2-l4-c5": ["CHAPITRE V\nLE ROI DE FRANCE ET LE ROI D'ANGLETERRE. LOUIS LE JEUNE, HENRI II (PLANTAGENET).—SECONDE CROISADE; HUMILIATION DE LOUIS.—THOMAS BECKET, HUMILIATION D'HENRI (SECONDE MOITIÉ DU XIIe SIÈCLE).\n1135-1180"],
    },
    notes: 515,
  },
  // Tome III opens mid-book too: Livre IV continues from tome II's chapter V.
  3: {
    sections: [
      ["michelet-t3-front", null],
      ["michelet-t3-l4-c6", "h1:has(+ h3 #page001)"],
      ["michelet-t3-l4-c7", "h3:has(#page059)"],
      ["michelet-t3-l4-c8", "h3:has(#page116)"],
      ["michelet-t3-l4-supplement", "h3:has(#page196)"],
      ["michelet-t3-l5-c1", "h2:has(#page235)"],
      ["michelet-t3-l5-c2", "h3:has(#page263)"],
      ["michelet-t3-contents", "h2:has(+ span #page335)"],
    ],
    headings: {
      "michelet-t3-l4-c6": ["HISTOIRE DE FRANCE", "CHAPITRE VI", "1200. INNOCENT III. — LE PAPE PRÉVAUT PAR LES ARMES DES FRANÇAIS DU NORD, SUR LE ROI D'ANGLETERRE ET L'EMPEREUR D'ALLEMAGNE, SUR L'EMPIRE GREC ET SUR LES ALBIGEOIS. — GRANDEUR DU ROI DE FRANCE.", "1180-1204"],
      "michelet-t3-l4-c7": ["CHAPITRE VII", "RUINE DE JEAN. — DÉFAITE DE L'EMPEREUR. — GUERRE DES ALBIGEOIS. — GRANDEUR DU ROI DE FRANCE", "1204-1216"],
      "michelet-t3-l4-c8": ["CHAPITRE VIII", "PREMIÈRE MOITIÉ DU XIIIe SIÈCLE — MYSTICISME — LOUIS IX — SAINTETÉ DU ROI DE FRANCE", "1218-1270"],
      "michelet-t3-l4-supplement": ["ÉCLAIRCISSEMENTS", "LUTTE DES MENDIANTS DE L'UNIVERSITÉ — SAINT THOMAS — DOUTES DE SAINT LOUIS — LA PASSION, COMME PRINCIPE D'ART AU MOYEN ÂGE."],
      "michelet-t3-l5-c1": ["LIVRE V", "CHAPITRE PREMIER", "VÊPRES SICILIENNES", "1270-1299"],
      "michelet-t3-l5-c2": ["CHAPITRE II", "PHILIPPE LE BEL — BONIFACE VIII", "1285-1304"],
    },
    notes: 390,
    legacy: {
      transcriberNote: "[Notes au lecteur de ce fichier digital.",
      bareParagraphs: ["La mort d'Henri II fut un malheur pour Philippe;"],
    },
  },
};

const inlineTags = ["a", "b", "cite", "em", "i", "span", "sup"];
/** The paragraph that opens each endnote in a legacy transcription. */
export const legacyNoteStart = 'p:has(> a[id^="note"]:not([id^="notetag"]):first-child)';
const blank = (node: AnyNode) => node.type === "comment" || (node.type === "text" && !node.data.trim());
const prose = (s: string) => s.replace(/\s+/gu, " ").trim();
const lines = (s: string) => s.split("\n").map(prose).join("\n").trim();

function unexpected(slug: string, node: AnyNode): never {
  const what = node.type === "tag" ? `<${node.name}>` : node.type === "text" ? `text ${JSON.stringify(prose(node.data).slice(0, 60))}` : node.type;
  throw new Error(`${slug}: unexpected ${what}`);
}

function inline(node: AnyNode, slug: string): string {
  if (node.type === "text") return node.data.replace(/\s+/gu, " "); // HTML wrapping is not lineation.
  if (node.type === "comment") return "";
  if (node.type !== "tag") return unexpected(slug, node);
  if (node.name === "br") return "\n";
  if (!inlineTags.includes(node.name)) return unexpected(slug, node);
  const text = inlineChildren(node, slug);
  if (node.name === "span" && hasClass(node, "pagenum")) {
    if (!/^\(p\. (?:[ivxlcdm]+|\d+)\)$/u.test(prose(text))) throw new Error(`${slug}: unexpected page marker ${JSON.stringify(text)}`);
    return "";
  }
  return text;
}

function inlineChildren(node: Element, slug: string): string {
  return node.children.map(child => inline(child, slug)).join("");
}

function listRows(list: Element, slug: string, append: (text: string) => void): void {
  for (const item of list.children) {
    if (blank(item)) continue;
    if (item.type !== "tag" || item.name !== "li") return unexpected(slug, item);
    let text = "";
    for (const child of item.children) {
      if (child.type === "tag" && child.name === "ul") {
        append(text);
        text = "";
        listRows(child, slug, append);
      } else text += inline(child, slug);
    }
    append(text);
  }
}

/** Extract the printed text of one tome, excluding its endnote apparatus. Does not mutate the DOM. */
export function extractVolume($: CheerioAPI, tome: Tome): Array<{ slug: string; rows: Array<{ id: number; fr: string }> }> {
  const { sections, headings: volumeHeadings, legacy } = layouts[tome];
  const pg = `PG ${TOMES[tome].ebook}`;
  const matchingTag = (node: AnyNode | undefined, selector: string): Element | undefined =>
    node?.type === "tag" && $(node).is(selector) ? node : undefined;
  const body = $("body");
  if (body.length !== 1) throw new Error(`${pg}: expected one body`);
  // Drop empty navigation anchors between blocks (tome II): they carry no printed text.
  const nodes = body.contents().toArray().filter(node => !blank(node) &&
    !(node.type === "tag" && node.name === "a" && !!node.attribs.id && node.children.every(blank)));
  if (legacy) {
    const start = matchingTag(nodes.shift(), "pre");
    const end = matchingTag(nodes.pop(), "pre");
    // The license header also carries the producers' credit.
    const header = start && prose($(start).text());
    if (!header?.includes(`[EBook #${TOMES[tome].ebook}]`) || !header.includes("*** START OF THIS PROJECT GUTENBERG EBOOK HISTOIRE DE FRANCE ***") ||
        !end || !prose($(end).text()).startsWith("End of the Project Gutenberg EBook of Histoire de France")) {
      throw new Error(`${pg}: unexpected Gutenberg wrapper`);
    }
    // The endnotes run from note 1 to the end; extractEndnotes reads them.
    const notes = nodes.findIndex(node => matchingTag(node, legacyNoteStart));
    if (notes < 0 || nodes.slice(notes).some(node => !matchingTag(node, "p, div.poem"))) {
      throw new Error(`${pg}: expected the terminal endnotes`);
    }
    nodes.splice(notes);
    const note = nodes.findIndex(node => matchingTag(node, "p") && prose($(node).text()).startsWith(legacy.transcriberNote));
    if (note < 0) throw new Error(`${pg}: missing transcriber's note`);
    nodes.splice(note, 1);
  } else {
    const start = matchingTag(nodes.shift(), "div");
    const end = matchingTag(nodes.pop(), "div");
    if (!start || prose($(start).text()) !== `*** START OF THE PROJECT GUTENBERG EBOOK ${TOMES[tome].ebook} ***` ||
        !end || prose($(end).text()) !== `*** END OF THE PROJECT GUTENBERG EBOOK ${TOMES[tome].ebook} ***`) {
      throw new Error(`${pg}: unexpected Gutenberg wrapper`);
    }
    // Do not hide unrecognized trailing material by truncating everything after a Notes heading.
    const notes = matchingTag(nodes.pop(), "div.footnote");
    const notesHeading = matchingTag(nodes.pop(), "h2");
    if (!notes || !notesHeading || prose($(notesHeading).text()) !== "Notes") {
      throw new Error(`${pg}: expected the terminal Notes block`);
    }
  }
  const bare = new Set(legacy?.bareParagraphs);

  let cursor = 0;
  const volume = sections.map(([slug, selector], section) => {
    const rows: Array<{ id: number; fr: string }> = [];
    const append = (text: string) => {
      const fr = lines(text);
      if (fr) rows.push({ id: rows.length + 1, fr });
    };
    if (selector) {
      const first = matchingTag(nodes[cursor], selector);
      if (!first) throw new Error(`${slug}: expected ${selector}`);
      const headings = volumeHeadings[slug];
      if (headings) {
        for (const expected of headings) {
          const node = matchingTag(nodes[cursor++], "p, h1, h2, h3, h4");
          if (!node || lines(inlineChildren(node, slug)) !== expected) {
            throw new Error(`${slug}: expected metadata heading ${JSON.stringify(expected)}`);
          }
        }
      } else {
        append(inlineChildren(first, slug));
        cursor++;
      }
    }

    const next = sections[section + 1]?.[1];
    for (;; cursor++) {
      const node = nodes[cursor];
      if (!node || (next && matchingTag(node, next))) break;
      if (node.type === "text") {
        // A printed paragraph without its <p>: gather it up to the next block.
        const opening = [...bare].find(text => prose(node.data).startsWith(text));
        if (!opening) return unexpected(slug, node);
        bare.delete(opening);
        let text = "";
        for (; nodes[cursor] && (nodes[cursor]!.type === "text" || (nodes[cursor]!.type === "tag" && inlineTags.includes((nodes[cursor] as Element).name))); cursor++) {
          text += inline(nodes[cursor]!, slug);
        }
        cursor--;
        append(text);
        continue;
      }
      if (node.type !== "tag") return unexpected(slug, node);
      if (node.name === "p" && hasClass(node, "index")) inlineChildren(node, slug).split("\n").forEach(append);
      else if (/^h[1-6]$/u.test(node.name) || node.name === "p") append(inlineChildren(node, slug));
      else if (node.name === "span" && hasClass(node, "pagenum")) inline(node, slug);
      else if (node.name === "ul") listRows(node, slug, append);
      else if (node.name === "div" && hasClass(node, "index")) {
        for (const block of node.children) {
          if (blank(block)) continue;
          if (matchingTag(block, "ul")) listRows(block as Element, slug, append);
          else if (matchingTag(block, "p")) append(inlineChildren(block as Element, slug));
          else return unexpected(slug, block);
        }
      }
      else if (node.name === "hr") continue;
      else if (node.name === "div" && hasClass(node, "center_poem")) {
        for (const stanza of node.children) {
          if (blank(stanza)) continue;
          const poem = matchingTag(stanza, "p.poem");
          if (!poem) return unexpected(slug, stanza);
          append(inlineChildren(poem, slug));
        }
      } else if (node.name === "div" && hasClass(node, "figcenter")) {
        const [image, ...rest] = node.children.filter(child => !blank(child));
        if (!matchingTag(image, 'img[alt="Décoration"]') || rest.length) throw new Error(`${slug}: unexpected ornament content`);
      } else return unexpected(slug, node);
    }
    if (!rows.length) throw new Error(`${slug}: no printed rows`);
    return { slug, rows };
  });
  if (bare.size) throw new Error(`${pg}: missing bare paragraph ${JSON.stringify([...bare][0])}`);
  return volume;
}
