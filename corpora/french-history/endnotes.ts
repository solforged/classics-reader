import type { CheerioAPI } from "cheerio";
import type { AnyNode, Element } from "domhandler";
import { hasClass } from "../../scripts/core/html";

const definition = '[id^="footnote"]:not([id^="footnotetag"]), [name^="footnote"]:not([name^="footnotetag"])';
const backlink = 'a[href^="#footnotetag"]';
const prose = (s: string) => s.replace(/\s+/gu, " ").trim();
const significant = (nodes: AnyNode[]) => nodes.filter(n => n.type !== "comment" && (n.type !== "text" || n.data.trim()));

function elements(parent: Element, allowed: string[], context: string): Element[] {
  return significant(parent.children).map(node => {
    if (node.type !== "tag" || !allowed.includes(node.name)) {
      throw new Error(`${context}: stray text or unsupported block in <${parent.name}>`);
    }
    return node;
  });
}

function blockText(nodes: AnyNode[]): string {
  const fragments: string[] = [];
  function visit(node: AnyNode): void {
    if (node.type === "text") fragments.push(node.data.replace(/\s+/gu, " "));
    else if (node.type === "tag" && !hasClass(node, "pagenum")) {
      if (node.name === "br") fragments.push("\n");
      else node.children.forEach(visit);
    }
  }
  nodes.forEach(visit);
  return fragments.join("").split("\n").map(prose).join("\n").trim();
}

// One JSON block per table, one array per row. Empty cells (including the
// separator in note 111) and spans are explicit; commas and pipes are literal text.
function tableBlock(table: Element, context: string): string {
  const rows: string[] = [];
  let caption: string | undefined;
  function addRow(row: Element): void {
    rows.push(JSON.stringify(elements(row, ["td", "th"], context).map(cell => {
      const text = blockText(cell.children);
      const { colspan, rowspan } = cell.attribs;
      return colspan === undefined && rowspan === undefined ? text : {
        text,
        ...(colspan === undefined ? {} : { colspan }),
        ...(rowspan === undefined ? {} : { rowspan }),
      };
    })));
  }
  for (const part of elements(table, ["caption", "tr", "thead", "tbody", "tfoot"], context)) {
    if (part.name === "caption") {
      if (caption !== undefined) throw new Error(`${context}: duplicate table caption`);
      caption = blockText(part.children);
    } else if (part.name === "tr") addRow(part);
    else elements(part, ["tr"], context).forEach(addRow);
  }
  if (!rows.length) throw new Error(`${context}: table without rows`);
  return `{${caption === undefined ? "" : `"caption":${JSON.stringify(caption)},`}"rows":[\n${rows.join(",\n")}\n]}`;
}

/** Extract PG 47969's endnotes as printed, not as numbered by position or by note call. */
export function extractEndnotes($: CheerioAPI): Map<string, string[]> {
  const section = $("div.footnote");
  if (section.length !== 1) throw new Error(`Expected one endnote section, found ${section.length}`);
  const markers = new Set($(definition + ", " + backlink).toArray());
  const notes = new Map<string, string[]>();
  let blocks: string[] | undefined;
  let context = "Endnotes";

  for (const block of elements(section[0]!, ["p", "div", "table"], context)) {
    let children = block.children;
    if (block.name === "p") {
      const [anchor, label] = significant(children);
      if (anchor && $(anchor).is(definition)) {
        if (anchor.type !== "tag" || anchor.name !== "a" || significant(anchor.children).length) {
          throw new Error(`${context}: malformed endnote anchor`);
        }
        const { id, name } = anchor.attribs;
        const n = /^footnote(\d+)$/u.exec(id ?? name ?? "")?.[1];
        if (!n || (name !== undefined && name !== `footnote${n}`)) throw new Error(`${context}: malformed endnote anchor`);
        if (notes.has(n)) throw new Error(`Duplicate endnote ${n}`);
        const back = label?.type === "tag" && label.name === "b" ? significant(label.children) : [];
        const link = back[0];
        if (back.length !== 1 || !link || !$(link).is(backlink)
          || $(link).attr("href") !== `#footnotetag${n}` || $(link).text().trim() !== n) {
          throw new Error(`Endnote ${n}: invalid backlink`);
        }
        markers.delete(anchor);
        markers.delete(link);
        context = `Endnote ${n}`;
        blocks = [];
        notes.set(n, blocks);
        children = children.slice(children.indexOf(label!) + 1); // Keep the printed colon, even in a label-only paragraph.
      }
    }

    if (!blocks) throw new Error("Stray block before first endnote");
    if (block.name === "table") blocks.push(tableBlock(block, context));
    else {
      if (block.name === "div" && !hasClass(block, "center_poem")) throw new Error(`${context}: stray div`);
      const texts = block.name === "p" ? [blockText(children)]
        : elements(block, ["p"], context).map(p => blockText(p.children));
      for (const text of texts) if (text) blocks.push(text);
    }
  }

  const [stray] = markers;
  if (stray) {
    const marker = $(stray);
    throw new Error(`Stray endnote marker: ${marker.attr("id") ?? marker.attr("name") ?? marker.attr("href")}`);
  }
  if (!notes.size) throw new Error("No endnotes found");
  for (const [n, texts] of notes) {
    if (!texts.length || (texts.length === 1 && texts[0] === ":")) throw new Error(`Endnote ${n}: missing body`);
  }
  return notes;
}
