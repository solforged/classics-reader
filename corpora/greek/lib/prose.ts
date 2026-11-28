// Parses Perseus canonical-greekLit EpiDoc TEI for prose divided into chapters and sections, in books or not: the Greek
// (perseus-grc2: Godley's Herodotus, Jones's Thucydides, Perrin's Plutarch) and an English translation of the same
// divisions (Godley's Herodotus, Crawley's Thucydides, Perrin's Plutarch). A section holds paragraphs (<p>), or a
// speech (<sp> with its <speaker>, <said>), and verse quoted in it (oracles, inscriptions: <quote> of <l> lines) becomes
// a block of its own.
import { DOMParser, type Element, type Node } from "@xmldom/xmldom";
import type { Span, SpanKind } from "./text";

/** A section's text in order: prose, or verse lines quoted in it. */
export type Block<T> = { kind: "prose"; text: T } | { kind: "verse"; lines: T[] };

export interface Section<T> {
  /** The chapter's number, with a lowercase letter where the edition divides one ("121a"). */
  chapter: string;
  /** The section's number as the edition gives it ("0" or "pr" for Herodotus's preface). */
  section: string;
  /** The section opens a paragraph of the edition. */
  paragraph: boolean;
  /** The speaker of a speech (<sp>, <said who>), e.g. "ΑΘ.", "Athenian envoys". */
  speaker?: string;
  blocks: Block<T>[];
  /** Translator's notes (HTML), in the English only. */
  notes: string[];
}

const children = (node: Node): Node[] => Array.from(node.childNodes as unknown as ArrayLike<Node>);
const isElement = (node: Node): node is Element => node.nodeType === 1;
const collapse = (text: string): string => text.replace(/\s+/gu, " ").trim();
const esc = (text: string): string => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");
const subtype = (el: Element): string => (el.getAttribute("subtype") ?? "").toLowerCase();
const divs = (el: Element, kind: string): Element[] =>
  children(el).filter(isElement).filter((c) => c.localName === "div" && subtype(c) === kind);

/**
 * The division of the file that holds a work: the book whose n is `book` ("1", "Agis"), or with no book the whole
 * edition or translation.
 */
function workDiv(xml: string, book: string | undefined, what: string): Element {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const all = Array.from(doc.getElementsByTagName("div") as unknown as ArrayLike<Element>);
  const div = book === undefined
    ? all.find((d) => /^(edition|translation)$/u.test(d.getAttribute("type") ?? ""))
    : all.find((d) => subtype(d) === "book" && d.getAttribute("n") === book);
  if (!div) throw new Error(`${what}: no ${book === undefined ? "edition" : `book ${book}`}`);
  return div;
}

/** Collects a section's text into blocks: verse lines (<l>) break the prose around them into blocks of their own. */
class Blocks<T> {
  readonly blocks: Block<T[]>[] = [];
  private inLine = false;

  /** Adds text; blank text between verse lines is not a block of prose. */
  add(item: T, blank: boolean): void {
    const last = this.blocks.at(-1);
    if (blank && !this.inLine && last?.kind === "verse") return;
    if (this.inLine) (last as { kind: "verse"; lines: T[][] }).lines.at(-1)!.push(item);
    else if (last?.kind === "prose") last.text.push(item);
    else this.blocks.push({ kind: "prose", text: [item] });
  }

  /** Opens a new prose block (a new <p>). */
  paragraph(): void {
    const last = this.blocks.at(-1);
    if (last && !(last.kind === "prose" && !last.text.length)) this.blocks.push({ kind: "prose", text: [] });
  }

  line(read: () => void): void {
    const last = this.blocks.at(-1);
    if (last?.kind === "verse") last.lines.push([]);
    else this.blocks.push({ kind: "verse", lines: [[]] });
    this.inLine = true;
    read();
    this.inLine = false;
  }
}

/**
 * Every section of a work (a book, or an edition without books), in order, read by `read`, which fills a section's
 * blocks from one of its elements.
 */
function sections<T>(work: Element, what: string,
  read: (el: Element, out: Section<T>, where: string) => void): Section<T>[] {
  const out: Section<T>[] = [];
  for (const chapter of divs(work, "chapter")) {
    const c = (chapter.getAttribute("n") ?? "").toLowerCase();
    if (!/^\d+[a-z]?$/u.test(c)) throw new Error(`${what}: chapter "${c}"`);
    for (const child of children(chapter).filter(isElement)) {
      if (child.localName === "milestone") continue; // Crawley's paragraph marks between chapters
      // A division inside a chapter is a section, whatever its subtype: Perseus calls four of a comparison's chapters.
      if (child.localName !== "div" || !["section", "chapter"].includes(subtype(child))) {
        throw new Error(`${what} ${c}: unexpected ${child.localName}`);
      }
      const section: Section<T> = { chapter: c, section: child.getAttribute("n") ?? "", paragraph: false, blocks: [], notes: [] };
      read(child, section, `${what} ${c}.${section.section}`);
      out.push(section);
    }
  }
  if (!out.length) throw new Error(`${what}: no sections`);
  return out;
}

/**
 * The Greek of a work (`book`, or the whole edition), section by section, in spans. Editorial notes (<note>, footnote
 * numbers) and references (<bibl>) are left out; a lacuna (<gap>) is an ellipsis; a <choice> reads its correction. A
 * section opens a paragraph when its first <p> is indented.
 */
export function parseGreek(xml: string, book: string | undefined, what: string): Section<Span[]>[] {
  return sections<Span[]>(workDiv(xml, book, what), what, (div, section, where) => {
    const blocks = new Blocks<Span>();
    let first = true;
    let supplied = false; // inside the editor's angle brackets
    let quoted = 0; // inside a quotation
    let label: string | undefined; // a speaker in a quoted dialogue, printed before his next line
    const walk = (node: Node, kind: SpanKind): void => {
      if (node.nodeType === 3) {
        const text = greekText(node.nodeValue ?? "");
        // Angle brackets set off the editor's supplements: they stay in the text, and what they hold is supplied.
        for (const part of text.split(/([〈〉])/u)) {
          if (!part) continue;
          if (part === "〈") supplied = true;
          blocks.add({ text: part, kind: supplied && kind === "text" && part !== "〈" ? "supplied" : kind }, !/\S/u.test(part));
          if (part === "〉") supplied = false;
        }
        return;
      }
      if (!isElement(node)) return;
      switch (node.localName) {
        case "p":
          if (first) section.paragraph = /indent/u.test(node.getAttribute("rend") ?? "");
          first = false;
          blocks.paragraph();
          return children(node).forEach((c) => walk(c, kind));
        case "sp":
          return children(node).forEach((c) => walk(c, kind));
        case "speaker":
          if (quoted) label = collapse(node.textContent ?? "");
          else section.speaker = collapse(node.textContent ?? "");
          return;
        case "l":
          return blocks.line(() => {
            if (label) blocks.add({ text: `${label} `, kind: "label" }, false);
            label = undefined;
            children(node).forEach((c) => walk(c, kind));
          });
        case "quote":
        case "cit":
          quoted++;
          children(node).forEach((c) => walk(c, kind));
          quoted--;
          return;
        case "q":
        case "choice":
        case "corr":
          return children(node).forEach((c) => walk(c, kind));
        case "add":
          return children(node).forEach((c) => walk(c, kind === "text" ? "supplied" : kind));
        case "del":
          return children(node).forEach((c) => walk(c, "deleted"));
        case "gap":
          return blocks.add({ text: " … ", kind }, false);
        case "note": // a footnote number, set between two words without a space
        case "bibl":
        case "title": // a reference the text cites, as a <bibl>
          return blocks.add({ text: " ", kind }, true);
        case "sic":
        case "milestone":
        case "pb":
          return;
        default:
          throw new Error(`${where}: unexpected element ${node.localName}`);
      }
    };
    children(div).forEach((c) => walk(c, "text"));
    section.blocks = blocks.blocks.flatMap((block): Block<Span[]>[] => {
      if (block.kind === "verse") return [{ kind: "verse", lines: block.lines.map(tidySpans).filter((line) => line.length) }];
      const text = tidySpans(block.text);
      return text.length ? [{ kind: "prose", text }] : [];
    });
  });
}

/**
 * The Greek's marks made one: the elision mark is ʼ (U+02BC, a letter, so the word keeps it), where the files have a
 * koronis (also for a lost first vowel, ᾽θέλοιεν) or a right quotation mark after a letter. Herodotus's file has a stray
 * ʽ (U+02BD) where Godley opens a parenthesis; it is left out. Plutarch's files keep two traces of their conversion:
 * breathings and elision marks after a space or punctuation, belonging to no word ("καὶ ʼ Ἀντίγονος", "Φαώνιος)̓"),
 * and a question mark where a page break fell inside a word ("μ?ὲν"); both are left out.
 */
const greekText = (text: string): string =>
  text.replace(/\u1fbd|(?<=\p{L}\p{M}*)\u2019/gu, "\u02bc").replace(/\u02bd/gu, "")
    .replace(/(?<=[\s\p{P}])[\u02bc\u1fdd\p{M}]+(?!\p{L})/gu, "")
    .replace(/\?+(?=\p{L})/gu, "");

/** Spaces collapsed and trimmed, none before punctuation; runs of one kind joined. */
function tidySpans(spans: readonly Span[]): Span[] {
  const chars: { c: string; kind: SpanKind }[] = [];
  for (const span of spans) {
    for (const c of span.text) {
      const space = /\s/u.test(c);
      if (space && (!chars.length || chars.at(-1)!.c === " ")) continue;
      if (/[,.;·:!?]/u.test(c) && chars.at(-1)?.c === " ") chars.pop();
      chars.push(space ? { c: " ", kind: span.kind } : { c, kind: span.kind });
    }
  }
  if (chars.at(-1)?.c === " ") chars.pop();
  const out: Span[] = [];
  for (const { c, kind } of chars) {
    const last = out.at(-1);
    if (last && last.kind === kind) last.text += c;
    else out.push({ text: c, kind });
  }
  return out;
}

/**
 * The English of a work (`book`, or the whole translation), section by section. Names are read as their text, without
 * the gazetteer's regularized form (<reg>); references (<bibl>) outside a note are left out; each <note> is cut out to
 * the section's notes, as HTML. A section opens a paragraph when a paragraph milestone or an indented <p> opens it.
 */
export function parseEnglish(xml: string, book: string | undefined, what: string): Section<string>[] {
  return sections<string>(workDiv(xml, book, what), what, (div, section, where) => {
    const blocks = new Blocks<string>();
    let opening = true; // nothing of the section's text read yet
    let quoted = 0; // inside a quotation
    let label: string | undefined; // a speaker in a quoted dialogue, printed before his next line
    const html = (node: Node): string => {
      if (node.nodeType === 3) return esc(node.nodeValue ?? "");
      if (!isElement(node)) return "";
      const inner = () => children(node).map(html).join("");
      switch (node.localName) {
        case "title":
        case "emph":
          return `<i>${inner()}</i>`;
        case "foreign":
          return node.getAttribute("xml:lang") === "grc" ? `<span lang="grc">${inner()}</span>` : `<i>${inner()}</i>`;
        case "reg":
          return "";
        case "name":
        case "placeName":
        case "persName":
        case "date":
        case "bibl":
        case "quote":
        case "l":
        case "q":
        case "gloss":
        case "hi":
          return inner();
        default:
          throw new Error(`${where}: unexpected element ${node.localName} in a note`);
      }
    };
    const walk = (node: Node): void => {
      if (node.nodeType === 3) {
        const text = node.nodeValue ?? "";
        if (/\S/u.test(text)) opening = false;
        return blocks.add(text, !/\S/u.test(text));
      }
      if (!isElement(node)) return;
      switch (node.localName) {
        case "p":
          if (opening && /indent/u.test(node.getAttribute("rend") ?? "")) section.paragraph = true;
          blocks.paragraph();
          return children(node).forEach(walk);
        case "milestone":
          if (opening && node.getAttribute("unit") === "para") section.paragraph = true;
          return;
        case "said":
          if (node.getAttribute("who") && !section.speaker) section.speaker = node.getAttribute("who")!;
          return children(node).forEach(walk);
        case "sp":
          return children(node).forEach(walk);
        case "speaker":
          if (quoted) label = collapse(node.textContent ?? "");
          else section.speaker = collapse(node.textContent ?? "");
          return;
        case "note":
          section.notes.push(collapse(children(node).map(html).join("")));
          return blocks.add(" ", true);
        case "l":
          return blocks.line(() => {
            if (label) blocks.add(`${label}: `, false);
            label = undefined;
            children(node).forEach(walk);
          });
        case "reg":
        case "bibl":
        case "pb":
        case "sic":
          return;
        case "gap":
          return blocks.add(" … ", false);
        case "quote":
        case "cit":
          quoted++;
          children(node).forEach(walk);
          quoted--;
          return;
        case "name":
        case "placeName":
        case "persName":
        case "date":
        case "title":
        case "foreign":
        case "q":
        case "gloss":
        case "emph":
        case "hi":
        case "choice":
        case "corr":
          return children(node).forEach(walk);
        default:
          throw new Error(`${where}: unexpected element ${node.localName}`);
      }
    };
    children(div).forEach(walk);
    const tidy = (parts: readonly string[]) => collapse(parts.join("")).replace(/\s+([,.;:!?])/gu, "$1");
    section.blocks = blocks.blocks.flatMap((block): Block<string>[] => {
      if (block.kind === "verse") return [{ kind: "verse", lines: block.lines.map(tidy).filter(Boolean) }];
      const text = tidy(block.text);
      return text ? [{ kind: "prose", text }] : [];
    });
  });
}
