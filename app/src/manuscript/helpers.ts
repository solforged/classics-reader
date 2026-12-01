// Shared DOM helpers for edition opening initials and expandable historical figures.
import { esc } from "../render";
import type { HistoricalFigureSpec } from "./types";

/**
 * Decorates the first letter of the first source word in row ord=0 inside its `.w` token so it renders as
 * a historical drop-cap (Trecento fleuronné, Renaissance woodblock capolettera, or Norse Lombardic initial)
 * while staying a single clickable word token and vanishing cleanly in Critical Edition mode.
 */
export function decorateOpeningInitial(
  textEl: HTMLElement,
  options: {
    /** CSS selector relative to `.row[data-ord="0"] .col.source` for the opening line/paragraph. */
    selector: string;
    /** Optional minified single-line SVG appended inside `.ms-init` (no whitespace text nodes!). */
    ornamentSvg?: string;
  },
): void {
  const target = textEl.querySelector<HTMLElement>(`.row[data-ord="0"] .col.source ${options.selector}`);
  if (!target || target.querySelector(".ms-init") || target.querySelector(":scope > .speaker")) return;

  const firstWord = target.querySelector<HTMLElement>(".w");
  if (!firstWord) return;

  const prev = firstWord.previousSibling;
  if (prev && prev.nodeType === Node.TEXT_NODE && prev.textContent && /[«“‘"']/.test(prev.textContent)) {
    const qSpan = document.createElement("span");
    qSpan.className = "ms-init-punct";
    qSpan.textContent = prev.textContent;
    prev.parentNode?.replaceChild(qSpan, prev);
  }

  const walker = document.createTreeWalker(firstWord, NodeFilter.SHOW_TEXT);
  const firstText = walker.nextNode() as Text | null;
  if (!firstText || !firstText.data.length) return;

  const chars = [...firstText.data];
  const initial = chars[0]!;
  const rest = chars.slice(1).join("");

  const wrap = document.createElement("span");
  wrap.className = "ms-init";
  wrap.innerHTML = `<span class="ms-init-box"><span class="ms-init-letter">${esc(initial)}</span></span>${options.ornamentSvg ?? ""}`;

  firstText.data = rest;
  firstText.parentNode?.insertBefore(wrap, firstText);
}

/**
 * Marks the opening word token in row ord=0 as a traditional framed initial-word panel (used for Hebrew
 * Masoretic Bibles, where splitting a letter would sever combining niqqud and cantillation marks).
 * Keeps the word a single clickable `.w` token and has zero visual effect in Critical Edition mode.
 */
export function decorateOpeningWord(
  textEl: HTMLElement,
  options: { selector: string },
): void {
  const target = textEl.querySelector<HTMLElement>(`.row[data-ord="0"] .col.source ${options.selector}`);
  if (!target || target.querySelector(".ms-init-word")) return;
  const firstWord = target.querySelector<HTMLElement>(".w");
  if (!firstWord) return;
  firstWord.classList.add("ms-init-word");
}

/** Renders an expandable `<details class="hist-figure">` panel for a historical diagram, map, or manuscript plate. */
export function renderHistoricalFigureHtml(fig: HistoricalFigureSpec, inline: boolean): string {
  const monoCls = fig.kind === "monochrome" ? " is-mono" : "";
  const rotateBtn = fig.rotatable
    ? `<button type="button" class="hist-fig-btn hist-fig-rotate" data-fig-rotate="${esc(fig.id)}" data-label-a="${esc(fig.rotatable.initialLabel)}" data-label-b="${esc(fig.rotatable.rotatedLabel)}" aria-pressed="false">${esc(fig.rotatable.initialLabel)}</button>`
    : "";
  return `<details class="hist-figure${inline ? " hist-figure-inline" : ""}" dir="ltr" data-hist-fig="${esc(fig.id)}">
    <summary>
      <span class="hist-fig-label">
        <span class="hist-fig-tag">Historical figure</span>
        <span class="hist-fig-title">${esc(fig.summary)}</span>
      </span>
      <span class="hist-fig-caret" aria-hidden="true">▸</span>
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
