// Pure dictionary-entry HTML renderer for the offline-first web shell. Takes the active LanguagePack explicitly,
// since the shell switches between languages.
import type { Dictionary, LanguagePack } from "../lang/types";
import type { Article, ArticleSection, DictHit, Sense } from "./dict";
import { parseMorph } from "./morph";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const abbreviationPatterns = new Map<string, RegExp | undefined>();
/** One pattern for all of a dictionary's abbreviations, longest first, not inside a longer word. */
function abbreviationPattern(packCode: string, dict: Dictionary): RegExp | undefined {
  const cacheKey = `${packCode}:${dict.id}`;
  if (abbreviationPatterns.has(cacheKey)) return abbreviationPatterns.get(cacheKey);
  const all = [...Object.keys(dict.abbreviations ?? {}), ...Object.keys(dict.grammarAbbreviations ?? {})];
  const pattern = all.length
    ? new RegExp(`(?<![\\p{L}\\p{N}-])(?:${all.sort((a, b) => b.length - a.length).map(escapeRegExp).join("|")})(?![\\p{L}-])`, "gu")
    : undefined;
  abbreviationPatterns.set(cacheKey, pattern);
  return pattern;
}

/** Marks up abbreviations and replaces the headword mark, outside tags. */
function enrich(packCode: string, dict: Dictionary, html: string, headword: string, grammar = false): string {
  const pattern = abbreviationPattern(packCode, dict);
  const mark = dict.headwordMark;
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith("<")) return part;
    let out = pattern
      ? part.replace(pattern, (abbr) => {
        const title = dict.abbreviations?.[abbr] ?? (grammar ? dict.grammarAbbreviations?.[abbr] : undefined);
        return title ? `<abbr title="${esc(title)}">${abbr}</abbr>` : abbr;
      })
      : part;
    if (mark) out = out.replaceAll(mark, `<span class="headword-repeat" data-headword-repeat>${esc(headword)}</span>`);
    return out;
  }).join("");
}

/** The headword as repeated in examples, without compound separators. */
const repeatedHead = (article: Article) => article.head.replace(/[-‑·.]/g, "");

function senseHtml(packCode: string, dict: Dictionary, sense: Sense, headword: string): string {
  // The gutter fits "12." or "b."; Toller's nested markers ("(a α)") would run into the gloss, so they go inline.
  const cls = sense.marker && sense.marker.length > 3 ? "sense-number is-long" : "sense-number";
  const marker = sense.marker ? `<span class="${cls}">${sense.marker}</span>` : "";
  const gloss = `<span class="sense-gloss">${enrich(packCode, dict, sense.gloss, headword)}</span>`;
  const examples = sense.examples ? `<span class="sense-examples">${enrich(packCode, dict, sense.examples, headword)}</span>` : "";
  return marker + gloss + examples;
}

function sectionContent(packCode: string, dict: Dictionary, section: ArticleSection, headword: string): string {
  if (section.text !== undefined) return `<p class="entry-fallback">${enrich(packCode, dict, section.text, headword)}</p>`;
  const senses = section.senses ?? [];
  if (!senses.some((s) => s.marker)) {
    return senses.map((s) => `<p class="entry-sense">${senseHtml(packCode, dict, s, headword)}</p>`).join("");
  }
  const first = senses.slice(0, 3).map((s) => `<li>${senseHtml(packCode, dict, s, headword)}</li>`).join("");
  const more = senses.slice(3).map((s) => `<li>${senseHtml(packCode, dict, s, headword)}</li>`).join("");
  let content = `<ol class="entry-senses">${first}</ol>`;
  if (more) {
    content += `<details class="more-senses">` +
      `<summary data-entry-ui>more senses (${senses.length - 3})</summary>` +
      `<ol class="entry-senses" start="4">${more}</ol></details>`;
  }
  return content;
}

/** An "article" entry: homograph sections, numbered senses; sections that do not fit the reading are collapsed. */
function articleHtml(pack: LanguagePack, dict: Dictionary, article: Article, morph?: string): string {
  const headword = repeatedHead(article);
  const upos = morph ? parseMorph(morph).upos : "";
  const byClass = article.sections.some((section) => section.classes);
  const fits = article.sections.map((section) => {
    if (section.classes) return section.classes.includes(upos);
    const grammar = (section.grammar || section.text || "").replace(/\([^)]*\)/g, "");
    return morph && dict.fits ? dict.fits(morph, grammar) : false;
  });
  // A dictionary's `fits` test collapses the other sections only when one section alone fits; build-time classes
  // collapse every section that does not list the reading's class.
  const fitting = fits.filter(Boolean).length;
  const collapse = (i: number) => fitting > 0 && !fits[i] && (byClass || fitting === 1);
  // A Wiktionary head line opens with the headword printed just above it ("даръ • (darŭ) m", "а! • (a!)"): show what follows.
  const repeated = new RegExp(`^${escapeRegExp(esc(article.head))}[!?]?(?: •)?(?:\\s+|$)`);
  const blocks = article.sections.map((section, i) => {
    const label = `${section.label ?? ""}${enrich(pack.code, dict, (section.grammar ?? "").replace(repeated, ""), headword, true)}`;
    const source = `${label ? `<div class="entry-grammar">${label}</div>` : ""}${sectionContent(pack.code, dict, section, headword)}`;
    if (collapse(i)) {
      const firstGloss = /<i>[^]*?<\/i>/.exec(section.senses?.[0]?.gloss ?? section.text ?? "")?.[0] ?? "";
      const textLabel = section.text?.split("<i>")[0]?.replace(/<[^>]+>/g, "").slice(0, 120) ?? "";
      // Sections with build-time classes (Frieze) have plain glosses, not italic ones: show the start of the first.
      const plainLabel = byClass && !firstGloss ? (section.senses?.[0]?.gloss ?? "").replace(/<[^>]+>/g, "") : "";
      const plainSummary = plainLabel.length > 80 ? `${plainLabel.slice(0, 80).trimEnd()}…` : plainLabel;
      const summary = label + (section.grammar ? "" : esc(textLabel)) +
        (firstGloss ? ` <span class="homograph-gloss">${enrich(pack.code, dict, firstGloss, headword)}</span>` : "") +
        (plainSummary ? ` <span class="homograph-gloss">${esc(plainSummary)}</span>` : "");
      return `<details class="entry-section other-homograph">` +
        `<summary data-entry-ui>${summary}</summary>${source}</details>`;
    }
    return `<section class="entry-section">${source}</section>`;
  }).join("");
  // A right-to-left or script-switching language's headword carries its code for direction, font, and script conversion.
  const attrs = pack.dir || pack.scripts?.length ? ` lang="${pack.code}"` : "";
  return `<article class="dict-article"><b class="entry-headword"${attrs} data-entry-ui>${esc(article.head)}</b>${blocks}</article>`;
}

/** First gloss of an "article" entry, for a compound's component. */
function firstGlossHtml(packCode: string, dict: Dictionary, article: Article): string {
  const first = article.sections[0];
  const html = first?.senses?.[0]?.gloss ?? first?.text ?? "";
  const gloss = /<i>([^]*?)<\/i>/.exec(html)?.[1];
  return enrich(packCode, dict, gloss ?? html, repeatedHead(article));
}

const COMMEDIA_CANTICA: Readonly<Record<string, string>> = {
  Inf: "inferno",
  Purg: "purgatorio",
  Par: "paradiso",
};
const COMMEDIA_CITE = /\b(Inf|Purg|Par)\.\s*(\d+)\.(\d+)(?:–\d+(?:\.\d+)?)?/gu;
const RIGVEDA_CITE = /\bRV\s*(\d+)\.(\d+)(?:\.(\d+))?(?:–\d+(?:\.\d+)?)?/gu;
const GITA_CITE = /\bBhG\s*(\d+)\.(\d+)(?:–\d+)?/gu;
const UPANISHAD_CITE = /\b(Kena|Kaṭha|Muṇḍ|ChU)\s*(\d+)\.(\d+)(?:\.(\d+))?(?:–\d+(?:\.\d+)?)?/gu;

/** Turns normalized Commedia, Rigveda, Upaniṣad, and Bhagavadgītā citations into links outside HTML tags. */
function linkCitations(html: string, citeHref: (workSlug: string, cite: string, targetReader?: string) => string): string {
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith("<")) return part;
    return part
      .replace(COMMEDIA_CITE, (match, abbr: string, canto: string, line: string) => {
        const cantica = COMMEDIA_CANTICA[abbr];
        if (!cantica) return match;
        return `<a class="cite-ref" href="${esc(citeHref(`${cantica}-${canto}`, `${canto}.${line}`))}">${match}</a>`;
      })
      .replace(RIGVEDA_CITE, (match, mandala: string, hymn: string, stanza?: string) => {
        const cite = `${hymn}.${stanza ?? "1"}`;
        return `<a class="cite-ref" href="${esc(citeHref(`mandala-${mandala}`, cite, "rigveda"))}">${match}</a>`;
      })
      .replace(GITA_CITE, (match, chapter: string, verse: string) =>
        `<a class="cite-ref" href="${esc(citeHref(`bhagavad-gita-${chapter}`, verse, "gita"))}">${match}</a>`)
      .replace(UPANISHAD_CITE, (match, abbr: string, a: string, b: string, c?: string) => {
        if (abbr === "Kena") return `<a class="cite-ref" href="${esc(citeHref("kena", `${a}.${b}`, "upanishads"))}">${match}</a>`;
        if (abbr === "Kaṭha") return `<a class="cite-ref" href="${esc(citeHref("katha", `${a}.${b}.${c ?? "1"}`, "upanishads"))}">${match}</a>`;
        if (abbr === "Muṇḍ") return `<a class="cite-ref" href="${esc(citeHref("mundaka", `${a}.${b}.${c ?? "1"}`, "upanishads"))}">${match}</a>`;
        return `<a class="cite-ref" href="${esc(citeHref(`chandogya-${a}`, `${b}.${c ?? "1"}`, "upanishads"))}">${match}</a>`;
      });
  }).join("");
}

function entriesHtml(
  pack: LanguagePack,
  dict: Dictionary,
  articles: Article[],
  morph?: string,
  citeHref?: (workSlug: string, cite: string, targetReader?: string) => string,
): string {
  switch (dict.style) {
    case "article":
      return articles.map((article) => articleHtml(pack, dict, article, morph)).join("");
    case "plain":
      return articles.map((article) =>
        `<p><b>${esc(article.head)}</b> ${article.sections.map((s) => s.text ?? "").join(" ")}</p>`).join("");
    case "glosses":
      return articles.flatMap((article) => article.sections.map((s) =>
        `<p><i>${s.grammar ?? ""}</i> ${(s.senses ?? []).map((sense) => sense.gloss).join("; ")}</p>`)).join("");
    case "names":
      return articles.map((article) => {
        const desc = article.sections[0]?.senses?.[0]?.gloss ?? "";
        const body = citeHref && desc ? linkCitations(desc, citeHref) : desc;
        if (desc.startsWith("<p>")) {
          return `<article class="dict-article name-entry"><b class="entry-headword" data-entry-ui>${esc(article.head)}</b>${body}</article>`;
        }
        return `<p class="name-gloss"><b>${esc(article.head)}</b>${body ? ` — ${body}` : ""}</p>`;
      }).join("");
  }
}

export interface DictionaryOptions {
  /** Exact lemma, for pack-specific senses that share a dictionary lookup key. */
  lemma?: string;
  /** The reading's UD morphology, to open the homograph section that fits it. */
  morph?: string;
  /** Current work slug, to prefer names entries that cite it. */
  work?: string;
  properNoun?: boolean;
  parts?: ReadonlyMap<string, DictHit | undefined>;
  fullTitles?: boolean;
  /** Turns a normalized passage citation into an href in the app (optional targetReader for cross-corpus links). */
  citeHref?: (workSlug: string, cite: string, targetReader?: string) => string;
  /** Optional link target for a compound part's own lemma page. */
  lemmaHref?: (lemma: string) => string | undefined;
}

/** Renders dictionary source blocks for a given language pack. */
export function dictionaryHtmlFor(pack: LanguagePack, hit: DictHit | undefined, options: DictionaryOptions = {}): string {
  if (options.lemma) hit = pack.dictionaryEntry?.(options.lemma) ?? hit;
  if (!hit) return `<p class="wp-empty">No dictionary entry found.</p>`;
  const blocks: string[] = [];
  const common: string[] = [];
  const upos = options.morph === undefined ? undefined : parseMorph(options.morph).upos;
  const proper = options.properNoun || upos === "PROPN";
  const heading = options.fullTitles ? "h2" : "h4";
  const via = hit.via ? `<p class="dict-via">Listed as <i>${esc(hit.via)}</i>.</p>` : "";
  const capitalized = (article: Article) => /^\p{Lu}/u.test(article.head);
  let defines = false;
  for (const dict of pack.dictionaries) {
    const all = hit.entries[dict.id];
    if (!all?.length) continue;
    const primary = dict.fallbackFor ? hit.entries[dict.fallbackFor] : undefined;
    // An entry for a common homograph, or only for a different word class, cannot replace the fallback.
    if (primary?.some((a) => (!proper || capitalized(a))
      && (!upos || a.sections.some((s) => !s.classes || s.classes.includes(upos))))) continue;
    // A collapsed dictionary opens when it is the first to define the word (Lewis and Short beside Frieze).
    const collapsed = dict.collapsed && defines;
    if (dict.style !== "names") defines = true;
    const title = options.fullTitles ? dict.fullTitle : dict.title;
    if (dict.style === "names") {
      if (!proper && !dict.anyPos) continue;
      const work = options.work;
      // Contextual glossary entries share folded keys (e.g. Eofor the warrior and eofor “boar”).
      // A class-tagged identification is only an entry for its own reading, not a general name fallback.
      const applicable = dict.anyPos ? all.filter((article) => {
        const classes = article.sections[0]?.classes;
        return !classes || ((!options.lemma || article.head === options.lemma)
          && (!upos || classes.includes(upos)) && (!work || article.works?.includes(work)));
      }) : all;
      if (!applicable.length) continue;
      const inWork = work ? applicable.filter((article) => article.works?.includes(work)) : [];
      const html = entriesHtml(pack, dict, inWork.length ? inWork : applicable, undefined, options.citeHref);
      blocks.push(collapsed
        ? `<details class="dict-collapsed"><summary>${title}</summary>${html}</details>`
        : `<${heading}>${title}</${heading}>${html}`);
      continue;
    }
    const noteText = hit.notes?.[dict.id];
    const note = noteText ? `<p class="dict-via">${esc(noteText)}</p>` : "";
    // For a proper noun, entries for the common word that shares its spelling go into a closed section.
    const own = proper ? all.filter(capitalized) : all;
    const others = proper && !primary?.length ? all.filter((article) => !capitalized(article)) : [];
    for (const [articles, target] of [[own, blocks], [others, common]] as const) {
      if (!articles.length) continue;
      const html = entriesHtml(pack, dict, articles, options.morph);
      target.push(collapsed
        ? `<details class="dict-collapsed"><summary>${title}</summary>${via}${note}${html}</details>`
        : `<${heading}>${title}</${heading}>${via}${note}${html}`);
    }
  }
  if (common.length) {
    blocks.push(`<details class="common-dictionary"><summary>Dictionary entries for the common word</summary>` +
      `${common.join("")}</details>`);
  }
  const defined = pack.dictionaries.some((dict) => dict.style !== "names" && hit.entries[dict.id]?.length);
  const glossary = pack.dictionaries.find((dict) => dict.style === "article");
  if (hit.parts?.length && !defined && glossary) {
    const partHead = (part: string) => {
      const href = options.lemmaHref?.(part);
      return href ? `<a href="${esc(href)}"><b>${esc(part)}</b></a>` : `<b>${esc(part)}</b>`;
    };
    // A right-to-left pack's line runs from the right edge; the English label is isolated so its colon stays with it.
    const line = pack.dir
      ? `<p class="compound" dir="${pack.dir}"><bdi dir="ltr">Compound:</bdi> `
      : `<p class="compound">Compound: `;
    blocks.push(`${line}${hit.parts.map(partHead).join(" + ")}</p>`);
    for (const part of hit.parts) {
      const articles = options.parts?.get(part)?.entries[glossary.id] ?? [];
      // A running text (Steingass) holds several senses, and its first homograph is often not the compound's: the
      // part's entries are shown whole, folded, where a sense-structured entry (Zoëga) gives its first gloss.
      if (articles[0] && !articles[0].sections[0]?.senses) {
        blocks.push(`<details class="compound-part"><summary>${partHead(part)}</summary>` +
          `${entriesHtml(pack, glossary, articles)}</details>`);
        continue;
      }
      const gloss = articles[0]
        ? firstGlossHtml(pack.code, glossary, articles[0])
        : `<span class="wp-empty">No ${esc(glossary.title)} entry found.</span>`;
      blocks.push(`<p class="compound-part">${partHead(part)} — ${gloss}</p>`);
    }
  }
  return blocks.join("") || `<p class="wp-empty">No dictionary entry found.</p>`;
}
