// Extracts essays, numbered paragraphs, and author footnotes from the pinned FictionBook (FB2) ZIP of
// Alexander Bogdanov's Empiriomonism (Books I–III, Respublika 2003 critical edition).
import { inflateRawSync } from "node:zlib";
import { DOMParser, type Element, type Node } from "@xmldom/xmldom";

const EOCD = 0x06054b50;
const CENTRAL = 0x02014b50;
const LOCAL = 0x04034b50;

/** Returns the bytes of the first ZIP member whose filename ends with `suffix`. */
export function zipMemberBySuffix(zip: Uint8Array, suffix: string): Uint8Array {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  let end = zip.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== EOCD) end--;
  if (end < 0) throw new Error("not a ZIP archive: no end-of-directory record");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const decoder = new TextDecoder("latin1");
  for (let i = 0; i < count; i++) {
    if (view.getUint32(at, true) !== CENTRAL) throw new Error("ZIP central directory is damaged");
    const method = view.getUint16(at + 10, true);
    const packed = view.getUint32(at + 20, true);
    const size = view.getUint32(at + 24, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const entry = decoder.decode(zip.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + extraLength + commentLength;
    if (!entry.endsWith(suffix)) continue;
    if (packed === 0xffffffff || size === 0xffffffff) throw new Error(`${entry}: ZIP64 entries are not supported`);
    if (view.getUint32(local, true) !== LOCAL) throw new Error(`${entry}: ZIP local header is damaged`);
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const data = zip.subarray(start, start + packed);
    const bytes = method === 0 ? data : method === 8 ? inflateRawSync(data) : undefined;
    if (!bytes) throw new Error(`${entry}: ZIP compression method ${method} is not supported`);
    if (bytes.length !== size) throw new Error(`${entry}: ${bytes.length} bytes, the directory says ${size}`);
    return bytes;
  }
  throw new Error(`ZIP archive has no member ending in ${suffix}`);
}

export interface Fb2Paragraph {
  /** 1-based paragraph index within the essay. */
  n: number;
  /** Clean paragraph text (inline footnote refs and editorial asterisks stripped). */
  text: string;
  /** FB2 note ids referenced in this paragraph (e.g. ["n_4", "n_5"]). */
  noteIds: string[];
}

export interface Fb2Section {
  /** Section key within the essay: "intro", "1", "2", ..., or "end" (for "* * *"). */
  key: string;
  /** Section heading as printed (e.g. "I", or undefined for the opening intro). */
  heading?: string;
  paragraphs: Fb2Paragraph[];
}

export interface Fb2Essay {
  title: string;
  subtitle?: string;
  sections: Fb2Section[];
  notes: ReadonlyMap<string, string>;
}

const ROMAN_TO_KEY: Readonly<Record<string, string>> = {
  I: "1", II: "2", III: "3", IV: "4", V: "5", VI: "6", VII: "7", VIII: "8", IX: "9", X: "10",
  "* * *": "end",
};

/**
 * Minor typographical cleanups on the FB2 transcription (Respublika 2003 editorial commentary asterisks after words and
 * a missing space after an ellipsis in paragraph 16).
 */
export function cleanParagraphText(raw: string): string {
  return raw
    .replace(/\u00a0/gu, " ")
    // Strip Respublika 2003 back-matter commentary asterisks attached to words (e.g. "эмпириокритицизм*").
    .replace(/([а-яА-ЯёЁ])\*/gu, "$1")
    // Restore missing space after ellipsis before a capitalized Russian word ("эмоциональные…Собственно").
    .replace(/…([А-ЯЁ])/gu, "… $1")
    .replace(/\s+/gu, " ")
    .trim();
}

function childElements(el: Element): Element[] {
  const out: Element[] = [];
  for (let n = el.firstChild; n; n = n.nextSibling) {
    if (n.nodeType === 1) out.push(n as Element);
  }
  return out;
}

function localName(el: Element): string {
  return el.localName ?? el.nodeName.replace(/^.*:/u, "");
}

function collectParagraph(el: Element): { text: string; noteIds: string[] } {
  const parts: string[] = [];
  const noteIds: string[] = [];
  const walk = (node: Node) => {
    for (let ch = node.firstChild; ch; ch = ch.nextSibling) {
      if (ch.nodeType === 3) {
        parts.push(ch.nodeValue ?? "");
      } else if (ch.nodeType === 1) {
        const child = ch as Element;
        if (localName(child) === "a" && child.getAttribute("type") === "note") {
          const href = child.getAttribute("l:href") ?? child.getAttribute("xlink:href") ?? child.getAttribute("href") ?? "";
          const id = href.replace(/^#/u, "");
          if (id) noteIds.push(id);
        } else {
          walk(child);
        }
      }
    }
  };
  walk(el);
  return { text: cleanParagraphText(parts.join("")), noteIds };
}

function plainText(el: Element): string {
  return cleanParagraphText(el.textContent ?? "");
}

/** Decodes the FB2 XML from the pinned ZIP bytes (handles windows-1251 or UTF-8 declaration). */
export function decodeFb2Zip(zip: Uint8Array): string {
  const raw = zipMemberBySuffix(zip, ".fb2");
  const asciiHead = new TextDecoder("latin1").decode(raw.subarray(0, 128));
  const enc = /encoding=["']([^"']+)["']/iu.exec(asciiHead)?.[1]?.toLowerCase() ?? "utf-8";
  return new TextDecoder(enc).decode(raw);
}

/** Extracts a named essay (e.g. "Идеал познания") and the document's footnote map from FB2 XML. */
export function parseFb2Essay(xml: string, essayTitle: string): Fb2Essay {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const root = doc.documentElement;
  if (!root) throw new Error("FB2 has no root element");
  const bodies = childElements(root).filter((el) => localName(el) === "body");
  const mainBody = bodies.find((b) => !b.getAttribute("name"));
  if (!mainBody) throw new Error("FB2 has no main <body>");

  const notes = new Map<string, string>();
  for (const body of bodies) {
    if (body.getAttribute("name") !== "notes") continue;
    for (const sec of childElements(body)) {
      if (localName(sec) !== "section") continue;
      const id = sec.getAttribute("id");
      if (!id) continue;
      const text = childElements(sec)
        .filter((el) => localName(el) === "p")
        .map(plainText)
        .filter(Boolean)
        .join(" ");
      notes.set(id, text);
    }
  }

  // Recursively find the <section> whose <title> matches `essayTitle`.
  const findSection = (el: Element): Element | undefined => {
    for (const child of childElements(el)) {
      if (localName(child) !== "section") continue;
      const titleEl = childElements(child).find((c) => localName(c) === "title");
      if (titleEl && plainText(titleEl) === essayTitle) return child;
      const nested = findSection(child);
      if (nested) return nested;
    }
    return undefined;
  };

  const essayEl = findSection(mainBody);
  if (!essayEl) throw new Error(`FB2 has no essay titled "${essayTitle}"`);

  let subtitle: string | undefined;
  const sections: Fb2Section[] = [];
  let current: Fb2Section = { key: "intro", paragraphs: [] };
  let n = 0;

  for (const child of childElements(essayEl)) {
    const tag = localName(child);
    if (tag === "title") continue;
    if (tag === "subtitle") {
      const text = plainText(child);
      if (!subtitle && n === 0 && text.startsWith("(") && text.endsWith(")")) {
        subtitle = text.slice(1, -1);
        continue;
      }
      const key = ROMAN_TO_KEY[text];
      if (!key) throw new Error(`${essayTitle}: unexpected subtitle "${text}"`);
      if (current.paragraphs.length) sections.push(current);
      current = { key, heading: text, paragraphs: [] };
      continue;
    }
    if (tag === "p") {
      const { text, noteIds } = collectParagraph(child);
      if (!text) continue;
      n++;
      current.paragraphs.push({ n, text, noteIds });
    }
  }
  if (current.paragraphs.length) sections.push(current);
  return { title: essayTitle, subtitle, sections, notes };
}
