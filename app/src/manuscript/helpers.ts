// Shared DOM helpers for edition opening-word panels, Dante tercet initials, and historical figures.
import { esc } from "../render";
import type { HistoricalFigureSpec } from "./types";

const RESOLVED_CSS = Promise.resolve();
export const noExtraCss = (): Promise<unknown> => RESOLVED_CSS;
export const noDivider = (): string => "";

/** Quiet centered explicit label at the close of an edition work. */
export function renderExplicitHtml(labelHtml: string, attrs = ""): string {
  return `<div class="ms-only ms-tailpiece" aria-hidden="true"><span class="ms-explicit-label"${attrs ? ` ${attrs}` : ""}>${labelHtml}</span></div>`;
}

/**
 * Marks the opening word token in row ord=0 as a whole-word initial panel (Tanakh teivat peticha
 * and Gothic incipit). Keeps the word a single clickable `.w` token without splitting combining
 * marks or display-script text nodes, skips lacuna-prefixed openings (e.g. Gothic Matt 5:15 `...ak`),
 * and marks words directly followed by a Hebrew maqaf (`־`) so no gap opens before it.
 */
export function decorateOpeningWord(
  textEl: HTMLElement,
  options: { selector: string },
): void {
  const scoped = options.selector
    .split(",")
    .map((part) => `.row[data-ord="0"] .col.source ${part.trim()}`)
    .join(", ");
  const target = textEl.querySelector<HTMLElement>(scoped);
  if (!target || target.querySelector(".ms-init-word") || target.querySelector(":scope > .speaker")) return;
  const firstWord = target.querySelector<HTMLElement>(".w");
  if (!firstWord) return;

  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
  let leading = "";
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (firstWord.contains(node)) break;
    leading += node.textContent ?? "";
  }
  if (/\.{2,}|…/.test(leading)) return;

  firstWord.classList.add("ms-init-word");
  const next = firstWord.nextSibling;
  if (next?.nodeType === Node.TEXT_NODE && next.textContent?.startsWith("\u05BE")) {
    firstWord.classList.add("has-maqaf");
  }
}

/**
 * Flags Dante tercet-opening lines whose first letter is uppercase for alternating red/blue
 * rubrication via `::first-letter`, without splitting `.w` text nodes or coloring lowercase starts.
 */
export function decorateTercetInitials(textEl: HTMLElement): void {
  for (const line of textEl.querySelectorAll<HTMLElement>(".row .col.source .stanza .l:first-child")) {
    if (line.classList.contains("ms-tercet-a") || line.classList.contains("ms-tercet-b")) continue;
    const match = (line.textContent ?? "").match(/\p{L}/u);
    if (!match || !/\p{Lu}/u.test(match[0])) continue;
    const ord = Number(line.closest<HTMLElement>(".row")?.dataset.ord ?? 0);
    line.classList.add(ord % 2 === 0 ? "ms-tercet-a" : "ms-tercet-b");
  }
}

/** Renders a compact expandable `<details class="hist-figure">` disclosure for a historical plate or map. */
export function renderHistoricalFigureHtml(fig: HistoricalFigureSpec, inline: boolean): string {
  const monoCls = fig.kind === "monochrome" ? " is-mono" : "";
  const rotateBtn = fig.rotatable
    ? `<button type="button" class="hist-fig-btn hist-fig-rotate" data-fig-rotate="${esc(fig.id)}" data-label-a="${esc(fig.rotatable.initialLabel)}" data-label-b="${esc(fig.rotatable.rotatedLabel)}" aria-pressed="false">${esc(fig.rotatable.initialLabel)}</button>`
    : "";
  return `<details class="hist-figure${inline ? " hist-figure-inline" : ""}" dir="ltr" data-hist-fig="${esc(fig.id)}">
    <summary>
      <span class="hist-fig-caret" aria-hidden="true">▸</span>
      <span class="hist-fig-label"><span class="hist-fig-title">${esc(fig.summary)}</span></span>
    </summary>
    <div class="hist-fig-body">
      <figure class="hist-fig-frame">
        <img class="hist-fig-img${monoCls}" src="${fig.src}" alt="${esc(fig.alt)}" loading="lazy" decoding="async"
          data-zoom-src="${fig.src}" data-zoom-title="${esc(fig.title)}" data-zoom-caption="${esc(fig.caption)}"
          data-zoom-credit="${esc(fig.credit)}" data-zoom-kind="${fig.kind}"${fig.rotatable ? ` data-zoom-rotate-a="${esc(fig.rotatable.initialLabel)}" data-zoom-rotate-b="${esc(fig.rotatable.rotatedLabel)}"` : ""} />
      </figure>
      <div class="hist-fig-meta">
        <div>
          <p class="hist-fig-caption">${esc(fig.caption)}</p>
          <p class="hist-fig-credit">${esc(fig.credit)}</p>
        </div>
        <div class="hist-fig-actions">
          ${rotateBtn}
          <button type="button" class="hist-fig-btn hist-fig-zoom" data-fig-zoom="${esc(fig.id)}">Enlarge</button>
        </div>
      </div>
    </div>
  </details>`;
}
