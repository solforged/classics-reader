// Shared top bar, unified command/jump palette, and offline storage modal.
import type { LanguagePack } from "../../src/lang/types";
import { formatCite, resolveCite, type CiteWork } from "../../src/lib/cite";
import { db } from "./db.client";
import { activeDisplayScript, setDisplayScript } from "./packs";
import { esc, formatBytes } from "./render";
import {
  appState,
  go,
  isCollectionInstalled,
  isReaderInstalled,
  readerEntryHash,
  removeCollectionPack,
  savedLabel,
  syncInstalled,
  toast,
  toggleTheme,
  type Crumb,
  type ReadingMode,
} from "./state";

export interface TopbarOptions {
  crumbs: Crumb[];
  readerId?: string;
  /** Keep reader-scoped style controls visible while hiding Lexicon/Search/Study/Words links before any pack is installed. */
  hideReaderNav?: boolean;
  activeNav?: "lexicon" | "search" | "study" | "words" | "review";
  pack?: LanguagePack;
  /** Reading-view inline controls (only rendered on the reading desk). */
  reading?: {
    hasTranslation: boolean;
    mode: ReadingMode;
    marksOn: boolean;
    outlineOpen: boolean;
    hasOutline: boolean;
    /** Whether any word is marked Learning or Known in this reader's language. */
    hasLearned: boolean;
    /** Grammar the Highlight lens offers, grouped by dimension; empty for readers without inflection. */
    lens: readonly { label: string; options: readonly { key: string; label: string }[] }[];
  };
}

/** Mac and iOS get ⌘; everywhere else the shortcut is Ctrl. */
const paletteKey = (() => {
  const platform = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ?? navigator.platform;
  return /^(Mac|iPhone|iPad|iPod)/i.test(platform) ? "⌘K" : "Ctrl K";
})();

const TRANSLATION = [
  { mode: "parallel", label: "Shown", help: "Original and translation side by side" },
  { mode: "veil", label: "Peek", help: "Translation blurred until you hover or tap a passage" },
  { mode: "source", label: "Hidden", help: "Original only" },
] as const satisfies readonly { mode: ReadingMode; label: string; help: string }[];

const isDark = () => document.documentElement.dataset.theme === "dark";
const themeAction = () => (isDark() ? "Switch to light theme" : "Switch to dark theme");

/** Keeps the Theme segments in step with the theme, however it was toggled. */
function switchTheme(): void {
  toggleTheme();
  document.querySelectorAll<HTMLButtonElement>("[data-theme-set]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String((btn.dataset.themeSet === "dark") === isDark()));
  });
}

/** The accent dot on Highlight (and on Aa, where phones keep the Highlight section) shows while Marks or a form is on. */
function syncHighlightDots(): void {
  const marks = document.getElementById("tb-hl-marks")?.getAttribute("aria-checked") === "true";
  const lens = Boolean((document.getElementById("tb-lens") as HTMLSelectElement | null)?.value);
  document.querySelectorAll<HTMLElement>('.bar-pop[data-pop="highlight"], .bar-pop[data-pop="aa"]').forEach((btn) => {
    btn.dataset.active = String(marks || lens);
  });
}

/** Brings the popover controls in step with reader state changed outside them (keys, palette, vocabulary edits). */
export function syncReadingBar(s: { mode?: ReadingMode; marksOn?: boolean; hasLearned?: boolean; lensCount?: number | null }): void {
  if (s.mode) {
    document.querySelectorAll<HTMLButtonElement>("[data-read-mode]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.readMode === s.mode));
    });
    const help = document.getElementById("tb-tr-help");
    if (help) help.textContent = TRANSLATION.find((t) => t.mode === s.mode)?.help ?? "";
  }
  if (s.marksOn !== undefined) document.getElementById("tb-hl-marks")?.setAttribute("aria-checked", String(s.marksOn));
  const empty = document.getElementById("tb-hl-empty");
  if (empty && s.hasLearned !== undefined) empty.hidden = s.hasLearned;
  if (s.lensCount !== undefined) {
    const count = document.getElementById("tb-hl-count");
    const clear = document.getElementById("tb-hl-clear");
    if (count) {
      count.hidden = s.lensCount === null;
      count.textContent = s.lensCount === null ? "" : `${s.lensCount || "None"} on this page`;
    }
    if (clear) clear.hidden = s.lensCount === null;
  }
  syncHighlightDots();
}

export function renderTopbar(options: TopbarOptions): string {
  // Ancestors carry "anc": CSS collapses them into the single ‹ parent link below 1100px.
  const last = options.crumbs.length - 1;
  const crumbsHtml = options.crumbs.map((c, i) => {
    const anc = i < last ? " anc" : "";
    const sep = i > 0 ? `<span class="sep${anc}" aria-hidden="true">›</span>` : "";
    const inner = c.href
      ? `<a${anc ? ' class="anc"' : ""} href="${c.href}" dir="auto" title="${esc(c.label)}">${esc(c.label)}</a>`
      : `<span class="here${anc}" dir="auto" title="${esc(c.label)}">${esc(c.label)}</span>`;
    return `${sep}${inner}`;
  }).join("");

  const parentCrumb = options.crumbs.length >= 2 ? options.crumbs[options.crumbs.length - 2] : undefined;
  const backHtml = parentCrumb?.href
    ? `<a class="crumb-back" href="${parentCrumb.href}">‹ <span>${esc(parentCrumb.label)}</span></a>`
    : "";

  const reading = options.reading;
  const outlineBtn = reading?.hasOutline
    ? `<button class="bar-btn bar-toggle" type="button" id="tb-outline" aria-pressed="${reading.outlineOpen}" title="Outline (o)">Outline</button><span class="bar-sep"></span>`
    : "";

  const popBtn = (name: string, haspopup: "dialog" | "menu", label: string, dot: boolean, active = false) =>
    `<button class="bar-btn bar-pop" type="button" id="tb-btn-${name}" data-pop="${name}" data-active="${active}" aria-expanded="false" aria-haspopup="${haspopup}" aria-controls="tb-pop-${name}">`
    + `<span class="bar-pop-label">${label}</span>${dot ? '<span class="tb-dot" aria-hidden="true"></span>' : ""}<span class="tb-caret" aria-hidden="true">▾</span></button>`;

  // Highlight: Marks switch with its legend, and the grammatical-form picker. Phones move this block into the Aa sheet.
  let highlightBody = "";
  if (reading) {
    const lensHtml = reading.lens.length
      ? `<div class="tb-pop-sec">
          <label class="tb-pop-label" for="tb-lens">A grammatical form</label>
          <span class="tb-select"><select id="tb-lens">
            <option value="">None</option>
            ${reading.lens.map((g) => `<optgroup label="${esc(g.label)}">${g.options.map((o) => `<option value="${esc(o.key)}">${esc(o.label)}</option>`).join("")}</optgroup>`).join("")}
          </select></span>
          <div class="tb-pop-foot"><span id="tb-hl-count" hidden></span><button class="text-action" type="button" id="tb-hl-clear" hidden>Clear ✕</button></div>
        </div>`
      : "";
    highlightBody = `<div class="tb-hl-body" id="tb-hl-body">
      <h2 class="tb-pop-title" id="tb-hl-title">Highlight in the text</h2>
      <div class="tb-pop-sec">
        <div class="tb-pop-row">
          <button class="tb-switch" type="button" id="tb-hl-marks" role="switch" aria-checked="${reading.marksOn}" title="Underline words you haven't learned (m)"><span class="tb-switch-track" aria-hidden="true"></span>Words I haven't learned</button>
          <kbd class="tb-key">m</kbd>
        </div>
        <ul class="tb-legend" aria-label="Underline styles">
          <li><span class="lg lg-new">word</span> new</li>
          <li><span class="lg lg-learning">word</span> learning</li>
          <li><span class="lg lg-grammar">word</span> grammar you track</li>
        </ul>
        <p class="tb-pop-note" id="tb-hl-empty"${reading.hasLearned ? " hidden" : ""}>Nothing learned yet — click a word and mark it Learning or Known.</p>
      </div>
      ${lensHtml}
    </div>`;
  }

  const showReaderNav = Boolean(options.readerId && !options.hideReaderNav);
  const navItems = [
    { key: "lexicon", label: "Lexicon", title: "" },
    { key: "search", label: "Search", title: "" },
    { key: "study", label: "Study", title: "" },
    { key: "words", label: "My words", title: "My words: what you are learning, tracked grammar and review cards" },
  ] as const;
  const readerNav = showReaderNav
    ? `<nav class="bar-group bar-nav mobile-hide" aria-label="Reader">`
      + navItems.map((n) => {
        const on = options.activeNav === n.key;
        return `<a class="bar-link${on ? " is-active" : ""}" href="#/${esc(options.readerId!)}/${n.key}"${on ? ' aria-current="page"' : ""}${n.title ? ` title="${esc(n.title)}"` : ""}>${n.label}</a>`;
      }).join("")
      + `</nav><span class="bar-sep mobile-hide"></span>`
    : "";

  // Aa: text settings only. Nothing in it navigates.
  const pack = options.pack;
  const scripts = showReaderNav && pack?.scripts?.length ? pack.scripts : undefined;
  let scriptSec = "";
  if (scripts) {
    const cur = activeDisplayScript(options.readerId!, pack!);
    const segs = [{ id: "", label: pack!.scriptLabel ?? pack!.name }, { id: scripts[0]!.id, label: scripts[0]!.label }];
    scriptSec = `<div class="tb-pop-sec">
      <span class="tb-pop-label" id="tb-script-label">Script</span>
      <div class="tb-seg tb-seg-2" role="group" aria-labelledby="tb-script-label">
        ${segs.map((s) => `<button type="button" class="tb-seg-btn" data-script="${esc(s.id)}" aria-pressed="${(cur?.id ?? "") === s.id}">${esc(s.label)}</button>`).join("")}
      </div>
    </div>`;
  }
  const translationSec = reading?.hasTranslation
    ? `<div class="tb-pop-sec">
        <div class="tb-pop-row"><span class="tb-pop-label" id="tb-tr-label">Translation</span><kbd class="tb-key">v</kbd></div>
        <div class="tb-seg tb-seg-3" role="group" aria-labelledby="tb-tr-label">
          ${TRANSLATION.map((t) => `<button type="button" class="tb-seg-btn" data-read-mode="${t.mode}" aria-pressed="${reading.mode === t.mode}">${t.label}</button>`).join("")}
        </div>
        <p class="tb-pop-note" id="tb-tr-help">${TRANSLATION.find((t) => t.mode === reading.mode)?.help ?? ""}</p>
      </div>`
    : "";
  const aaPop = `<div class="tb-pop no-print" id="tb-pop-aa" role="dialog" aria-labelledby="tb-aa-title" hidden>
      <h2 class="tb-pop-title" id="tb-aa-title">Reading settings</h2>
      ${translationSec}
      ${scriptSec}
      <div class="tb-pop-sec">
        <span class="tb-pop-label" id="tb-theme-label">Theme</span>
        <div class="tb-seg tb-seg-2" role="group" aria-labelledby="tb-theme-label">
          <button type="button" class="tb-seg-btn" data-theme-set="light" aria-pressed="${!isDark()}">Light</button>
          <button type="button" class="tb-seg-btn" data-theme-set="dark" aria-pressed="${isDark()}">Dark</button>
        </div>
      </div>
      ${reading ? '<div class="tb-aa-hl" id="tb-aa-hl"></div>' : ""}
    </div>`;
  const highlightPop = reading
    ? `<div class="tb-pop no-print" id="tb-pop-highlight" role="dialog" aria-labelledby="tb-hl-title" hidden>${highlightBody}</div>`
    : "";

  // Phones: ⋯ is the navigation menu, so the links that sit on the bar elsewhere stay reachable.
  const navMenu = showReaderNav
    ? `<div class="tb-pop tb-pop-menu no-print" id="tb-pop-nav" role="menu" aria-label="Go to" hidden>
        ${[...navItems, { key: "review", label: "Review", title: "" }].map((n) =>
          `<a class="tb-menu-link${options.activeNav === n.key ? " is-active" : ""}" role="menuitem" href="#/${n.key === "review" ? "review" : `${esc(options.readerId!)}/${n.key}`}"${options.activeNav === n.key ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
        <a class="tb-menu-link" role="menuitem" href="#/">Library</a>
      </div>`
    : "";

  const storageBanner = appState.bootInfo?.storageMode === "memory"
    ? `<div class="storage-banner no-print" role="status">
        <span>${appState.bootInfo.storageReason === "locked"
          ? "Another tab is holding offline storage — this tab is in temporary memory mode and changes will not be saved."
          : "Offline storage (OPFS) is unavailable in this window — changes will not be saved after closing."}</span>
        ${appState.bootInfo.storageReason === "locked"
          ? `<button class="text-action" type="button" id="tb-retry-storage">Retry storage</button>`
          : ""}
      </div>`
    : "";

  const active = Boolean(reading?.marksOn);
  return `<header class="topbar no-print">
    <div class="topbar-left">
      ${outlineBtn}
      ${backHtml}
      <nav class="crumbs" aria-label="Breadcrumb">${crumbsHtml}</nav>
    </div>
    <div class="topbar-right">
      ${readerNav}
      ${reading ? `<span class="bar-hl-slot mobile-hide">${popBtn("highlight", "dialog", "Highlight", true, active)}</span>` : ""}
      ${popBtn("aa", "dialog", "Aa", Boolean(reading), active)}
      <span class="bar-sep"></span>
      <button class="bar-btn" type="button" id="tb-palette" aria-label="Jump or search" title="Jump to passage, work, or command (${paletteKey} or /)"><span class="kbd-hint desktop-only">${paletteKey}</span><span class="mobile-only icon-search" aria-hidden="true">⌕</span></button>
      ${showReaderNav ? `<button class="bar-btn bar-pop mobile-only" type="button" id="tb-btn-nav" data-pop="nav" aria-expanded="false" aria-haspopup="menu" aria-controls="tb-pop-nav" aria-label="Go to" title="Go to">⋯</button>` : ""}
    </div>
    ${highlightPop}
    ${aaPop}
    ${navMenu}
  </header>${storageBanner}`;
}

export function wireTopbar(options: {
  readerId?: string;
  pack?: LanguagePack;
  onScriptChange?: () => void;
  onModeChange?: (mode: ReadingMode) => void;
  onMarksToggle?: () => void;
  onOutlineToggle?: () => void;
  /** A Highlight lens choice: a grammar feature key, or "" for none. The handler reports the page count via syncReadingBar. */
  onLensChange?: (key: string) => void;
}): () => void {
  // Popovers (Highlight, Aa, ⋯): one open at a time, anchored under their trigger.
  const triggers = [...document.querySelectorAll<HTMLButtonElement>(".bar-pop")];
  const popOf = (btn: HTMLElement) => document.getElementById(btn.getAttribute("aria-controls")!)!;
  const phone = window.matchMedia("(max-width: 760px)");
  let openBtn: HTMLButtonElement | null = null;

  const closePop = (returnFocus = false) => {
    if (!openBtn) return;
    const btn = openBtn;
    openBtn = null;
    popOf(btn).hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (returnFocus) btn.focus();
  };
  const placePop = () => {
    if (!openBtn) return;
    const pop = popOf(openBtn);
    if (phone.matches) {
      pop.style.left = "";
      return;
    }
    const bar = pop.offsetParent?.getBoundingClientRect();
    const rect = openBtn.getBoundingClientRect();
    if (!bar) return;
    // Physical coordinates, so right-to-left pages anchor the same way.
    const left = Math.min(Math.max(rect.right - pop.offsetWidth, 8), window.innerWidth - pop.offsetWidth - 8);
    pop.style.left = `${left - bar.left}px`;
  };
  const openPop = (btn: HTMLButtonElement) => {
    closePop();
    openBtn = btn;
    const pop = popOf(btn);
    pop.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    placePop();
    pop.querySelector<HTMLElement>("button:not([hidden]), select, a[href]")?.focus();
  };
  for (const btn of triggers) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (openBtn === btn) closePop(true);
      else openPop(btn);
    });
  }
  const onDocClick = (e: MouseEvent) => {
    if (!openBtn) return;
    const t = e.target as Node;
    if (!popOf(openBtn).contains(t) && !openBtn.contains(t)) closePop();
  };
  document.addEventListener("click", onDocClick);
  document.querySelectorAll(".tb-pop-menu a").forEach((a) => a.addEventListener("click", () => closePop()));

  // On phones the Highlight block is a section of the Aa sheet instead of a popover of its own.
  const hlBody = document.getElementById("tb-hl-body");
  const hlHome = document.getElementById("tb-pop-highlight");
  const hlSlot = document.getElementById("tb-aa-hl");
  const placeHighlight = () => {
    closePop();
    if (hlBody && hlHome && hlSlot) (phone.matches ? hlSlot : hlHome).append(hlBody);
  };
  placeHighlight();
  phone.addEventListener("change", placeHighlight);
  window.addEventListener("resize", placePop);

  document.getElementById("tb-retry-storage")?.addEventListener("click", () => location.reload());
  document.getElementById("tb-palette")?.addEventListener("click", () => {
    closePop();
    openCommandPalette();
  });
  document.getElementById("tb-outline")?.addEventListener("click", () => {
    closePop();
    options.onOutlineToggle?.();
  });
  document.getElementById("tb-hl-marks")?.addEventListener("click", () => options.onMarksToggle?.());
  const lens = document.getElementById("tb-lens") as HTMLSelectElement | null;
  const chooseLens = () => {
    options.onLensChange?.(lens!.value);
    if (!lens!.value) syncReadingBar({ lensCount: null });
    else syncHighlightDots();
  };
  lens?.addEventListener("change", chooseLens);
  document.getElementById("tb-hl-clear")?.addEventListener("click", () => {
    lens!.value = "";
    chooseLens();
    lens!.focus();
  });
  document.querySelectorAll<HTMLButtonElement>("[data-read-mode]").forEach((btn) => {
    btn.addEventListener("click", () => options.onModeChange?.(btn.dataset.readMode as ReadingMode));
  });
  document.querySelectorAll<HTMLButtonElement>("[data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if ((btn.dataset.themeSet === "dark") !== isDark()) switchTheme();
    });
  });

  const scripts = options.pack?.scripts;
  const setScript = (scriptId: string) => {
    if (!options.readerId || !options.pack || !scripts?.length) return;
    if ((activeDisplayScript(options.readerId, options.pack)?.id ?? "") === scriptId) return;
    setDisplayScript(options.readerId, scriptId, options.pack);
    document.querySelectorAll<HTMLButtonElement>("[data-script]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.script === scriptId));
    });
    appState.paletteContext.scriptNextLabel = scriptId ? (options.pack.scriptLabel ?? options.pack.name) : scripts[0]!.label;
    options.onScriptChange?.();
  };
  if (options.readerId && options.pack && scripts?.length) {
    const cur = activeDisplayScript(options.readerId, options.pack);
    appState.paletteContext.scriptNextLabel = cur ? (options.pack.scriptLabel ?? options.pack.name) : scripts[0]!.label;
    appState.paletteContext.onToggleScript = () => {
      setScript(activeDisplayScript(options.readerId!, options.pack!) ? "" : scripts[0]!.id);
    };
  } else {
    delete appState.paletteContext.scriptNextLabel;
    delete appState.paletteContext.onToggleScript;
  }
  document.querySelectorAll<HTMLButtonElement>("[data-script]").forEach((btn) => {
    btn.addEventListener("click", () => setScript(btn.dataset.script!));
  });

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && openBtn) {
      closePop(true);
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      closePop();
      openCommandPalette();
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
      return;
    }
    if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      closePop();
      openCommandPalette();
    }
  };
  document.addEventListener("keydown", onKey);
  return () => {
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("click", onDocClick);
    window.removeEventListener("resize", placePop);
    phone.removeEventListener("change", placeHighlight);
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Unified Command & Citation Jump Palette

interface PaletteAction {
  title: string;
  hint: string;
  run: () => void;
}

export function openCommandPalette(): void {
  document.getElementById("cr-palette-modal")?.remove();
  const ctx = appState.paletteContext;

  const backdrop = document.createElement("div");
  backdrop.id = "cr-palette-modal";
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `<div class="modal-panel" role="dialog" aria-modal="true" aria-label="Jump or command">
    <div class="palette-input-wrap">
      <input class="palette-input" id="cr-palette-input" type="search" autocomplete="off" spellcheck="false"
        placeholder="Jump to citation (e.g. 1.23, Aen. 1.157), work, or search…" />
      <button class="palette-close" type="button" id="cr-palette-close" aria-label="Close"><span class="kbd-hint desktop-only">Esc</span><span class="mobile-only" aria-hidden="true">×</span></button>
    </div>
    <ul class="palette-list" id="cr-palette-list" role="listbox"></ul>
  </div>`;
  document.body.append(backdrop);

  const input = backdrop.querySelector<HTMLInputElement>("#cr-palette-input")!;
  const listEl = backdrop.querySelector<HTMLUListElement>("#cr-palette-list")!;
  let selected = 0;
  let actions: PaletteAction[] = [];

  const close = () => {
    document.removeEventListener("keydown", onKey);
    backdrop.remove();
  };

  const buildActions = (rawQuery: string): PaletteAction[] => {
    const q = rawQuery.trim();
    const ql = q.toLowerCase();
    const out: PaletteAction[] = [];

    // 1. Direct citation match in current work / current reader, then across catalog readers.
    if (q) {
      const here = ctx.works?.find((w) => w.slug === ctx.workSlug);
      if (here && ctx.onJumpWorkCite && /^\d/.test(q)) {
        const normCite = q.trim().replace(/[\s:,]+/g, ".");
        out.push({
          title: `Go to ${here.title} ${normCite}`,
          hint: "Passage",
          run: () => ctx.onJumpWorkCite?.(normCite),
        });
      }

      if (ctx.readerId && ctx.works?.length) {
        const citeWorks: CiteWork[] = ctx.works.map((w) => ({ slug: w.slug, abbr: w.abbr, levels: w.levels }));
        const res = resolveCite(q, citeWorks);
        if (res) {
          const targetWork = ctx.works.find((w) => w.slug === res.work.slug);
          const title = targetWork?.title ?? res.work.slug;
          out.push({
            title: `Go to ${res.cite ? formatCite(res.work, res.cite) : title}`,
            hint: res.cite ? title : "Citation",
            run: () => {
              if (res.work.slug === ctx.workSlug && res.cite && ctx.onJumpWorkCite) {
                ctx.onJumpWorkCite(res.cite);
              } else {
                const qs = res.cite ? `?cite=${encodeURIComponent(res.cite)}` : "";
                go(`#/${encodeURIComponent(ctx.readerId!)}/read/${encodeURIComponent(res.work.slug)}${qs}`);
              }
            },
          });
        }
      }

      if (appState.catalog) {
        const otherWorks = appState.catalog.readers
          .filter((reader) => reader.id !== ctx.readerId)
          .flatMap((reader) =>
            reader.works.map((w) => ({
              readerId: reader.id,
              readerShortName: reader.shortName,
              title: w.title,
              slug: w.slug,
              abbr: w.abbr,
              levels: w.levels,
            })),
          );
        const res = resolveCite(q, otherWorks);
        if (res) {
          out.push({
            title: `Go to ${res.cite ? formatCite(res.work, res.cite) : res.work.title}`,
            hint: res.cite ? `${res.work.readerShortName} · ${res.work.title}` : res.work.readerShortName,
            run: () => {
              const qs = res.cite ? `?cite=${encodeURIComponent(res.cite)}` : "";
              go(`#/${encodeURIComponent(res.work.readerId)}/read/${encodeURIComponent(res.work.slug)}${qs}`);
            },
          });
        }
      }

      if (ctx.readerId) {
        out.push({
          title: `Search “${q}”`,
          hint: "Full-text search",
          run: () => go(`#/${encodeURIComponent(ctx.readerId!)}/search?q=${encodeURIComponent(q)}`),
        });
        out.push({
          title: `Filter lexicon for “${q}”`,
          hint: "Lexicon",
          run: () => go(`#/${encodeURIComponent(ctx.readerId!)}/lexicon?q=${encodeURIComponent(q)}`),
        });
      }
    }

    // 2. Works in the active reader.
    if (ctx.readerId && ctx.works?.length) {
      for (const w of ctx.works) {
        if (ql && !`${w.title} ${w.english} ${w.abbr}`.toLowerCase().includes(ql)) continue;
        out.push({
          title: w.title,
          hint: w.english || w.abbr,
          run: () => go(`#/${encodeURIComponent(ctx.readerId!)}/read/${encodeURIComponent(w.slug)}`),
        });
      }
    }

    // 3. Installed & catalog readers.
    if (appState.catalog) {
      for (const r of appState.catalog.readers) {
        if (ql && !`${r.name} ${r.shortName} ${r.language}`.toLowerCase().includes(ql)) continue;
        const cols = r.collections;
        const offlineNote = cols?.length
          ? (() => {
            const n = cols.filter((c) => isCollectionInstalled(r.id, c.id)).length;
            return n === cols.length ? ` · ${savedLabel()}` : n > 0 ? ` · ${n}/${cols.length} ${savedLabel().toLowerCase()}` : "";
          })()
          : (isReaderInstalled(r.id) ? ` · ${savedLabel()}` : "");
        out.push({
          title: r.name,
          hint: `${r.language}${offlineNote}`,
          run: () => go(cols?.length ? `#/${encodeURIComponent(r.id)}` : readerEntryHash(r)),
        });
      }
    }

    // 4. Navigation & mode commands.
    const cmds: PaletteAction[] = [
      ...(ctx.onToggleMode
        ? TRANSLATION.map((t) => ({ title: `Translation: ${t.label}`, hint: t.help, run: () => ctx.onToggleMode?.(t.mode) }))
        : []),
      ...(ctx.onToggleMarks
        ? [{ title: `Words I haven't learned: ${document.body.classList.contains("marks-on") ? "off" : "on"}`, hint: "Underline them in the text (m)", run: () => ctx.onToggleMarks?.() }]
        : []),
      ...(ctx.onToggleOutline
        ? [{ title: `${document.getElementById("reading-desk")?.classList.contains("has-outline") ? "Hide" : "Show"} outline`, hint: "o", run: () => ctx.onToggleOutline?.() }]
        : []),
      ...(ctx.onToggleScript && ctx.scriptNextLabel
        ? [{ title: `Switch script to ${ctx.scriptNextLabel}`, hint: "Script", run: () => ctx.onToggleScript?.() }]
        : []),
      ...(ctx.readerId
        ? [
          { title: "Open Study room", hint: "Passages · Parsing · Review", run: () => go(`#/${encodeURIComponent(ctx.readerId!)}/study`) },
          { title: "Open Lexicon", hint: "Frequency & vocabulary", run: () => go(`#/${encodeURIComponent(ctx.readerId!)}/lexicon`) },
        ]
        : []),
      { title: "Open Library catalogue", hint: "All texts", run: () => go("#/") },
      { title: "Open Review queue", hint: "All languages", run: () => go("#/review") },
      { title: "Offline storage & backup", hint: "OPFS · user.db", run: () => openStorageModal() },
      { title: themeAction(), hint: "Theme", run: switchTheme },
    ];
    for (const c of cmds) {
      if (ql && !`${c.title} ${c.hint}`.toLowerCase().includes(ql)) continue;
      out.push(c);
    }

    return out.slice(0, 14);
  };

  const renderList = () => {
    actions = buildActions(input.value);
    if (selected >= actions.length) selected = Math.max(0, actions.length - 1);
    listEl.innerHTML = actions.length
      ? actions.map((a, i) => `<li class="palette-item" role="option" data-idx="${i}" aria-selected="${i === selected}">
          <span class="palette-title">${esc(a.title)}</span>
          <span class="palette-hint">${esc(a.hint)}</span>
        </li>`).join("")
      : `<li class="palette-item"><span class="muted">No matching passages or commands.</span></li>`;
  };

  const execute = (idx: number) => {
    const action = actions[idx];
    if (!action) return;
    close();
    action.run();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      selected = actions.length ? (selected + 1) % actions.length : 0;
      renderList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selected = actions.length ? (selected - 1 + actions.length) % actions.length : 0;
      renderList();
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(selected);
    }
  };

  input.addEventListener("input", () => {
    selected = 0;
    renderList();
  });
  listEl.addEventListener("click", (e) => {
    const item = (e.target as HTMLElement).closest<HTMLLIElement>("[data-idx]");
    if (item) execute(Number(item.dataset.idx));
  });
  backdrop.querySelector("#cr-palette-close")?.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", onKey);
  renderList();
  input.focus();
}

// ---------------------------------------------------------------------------------------------------------------
// Offline Storage & user.db Backup Modal

export function openStorageModal(): void {
  document.getElementById("cr-storage-modal")?.remove();
  const backdrop = document.createElement("div");
  backdrop.id = "cr-storage-modal";
  backdrop.className = "modal-backdrop";

  const renderInner = () => {
    const info = appState.bootInfo;
    const totalBytes = info.installed.reduce((sum, p) => sum + p.bytes, 0);
    const corpusPacks = info.installed.filter((p) => p.kind === "corpus");
    const langPacks = info.installed.filter((p) => p.kind === "lang");

    const rowsHtml = corpusPacks.length
      ? `<table class="ruled-table">
          <thead><tr><th>Reader</th><th class="num" title="Unpacked size; downloads are compressed and smaller">On device</th><th class="num"></th></tr></thead>
          <tbody>
            ${corpusPacks.map((p) => {
              const cat = appState.catalog?.readers.find((r) => r.id === p.packId);
              const colIds = p.collections ? Object.keys(p.collections) : [];
              const colRows = colIds.length > 1
                ? colIds.map((cid) => {
                  const colInfo = cat?.collections?.find((c) => c.id === cid);
                  return `<tr class="storage-sub-row">
                    <td>${esc(colInfo?.title ?? cid)}</td>
                    <td class="num muted">collection</td>
                    <td class="num"><button class="text-action muted-action" type="button" data-rm-col-reader="${esc(p.packId)}" data-rm-col="${esc(cid)}" data-rm-pack="${esc(cat?.pack ?? "")}">Remove</button></td>
                  </tr>`;
                }).join("")
                : "";
              return `<tr>
                <td>${esc(cat?.name ?? p.packId)}</td>
                <td class="num">${formatBytes(p.bytes)}</td>
                <td class="num"><button class="text-action muted-action" type="button" data-rm-reader="${esc(p.packId)}" data-rm-pack="${esc(cat?.pack ?? "")}">${colIds.length > 1 ? "Remove all" : "Remove"}</button></td>
              </tr>${colRows}`;
            }).join("")}
          </tbody>
        </table>`
      : `<p class="muted">No texts cached locally yet. Open any text from the catalogue to download it automatically.</p>`;

    backdrop.innerHTML = `<div class="modal-panel" role="dialog" aria-modal="true" aria-label="Offline storage">
      <div class="modal-head">
        <h2>Offline storage &amp; backup</h2>
        <button class="scholia-close" type="button" id="st-close" aria-label="Close">×</button>
      </div>
      <div class="modal-body">
        <p class="ui-sans muted" style="margin:0 0 1rem">
          SQLite ${esc(info.sqliteVersion)} · ${info.storageMode === "opfs" ? "OPFS persistent" : "Session memory"}
          · ${corpusPacks.length} text${corpusPacks.length === 1 ? "" : "s"}, ${langPacks.length} language pack${langPacks.length === 1 ? "" : "s"} (${formatBytes(totalBytes)})
        </p>
        ${rowsHtml}
        <div style="margin-top:1.4rem;padding-top:1rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.75rem">
          <span class="ui-sans muted">Learner database (progress, bookmarks, vocabulary, cards)</span>
          <span style="display:inline-flex;gap:0.6rem">
            <button class="rule-btn" type="button" id="st-export">Export user.db</button>
            <button class="rule-btn" type="button" id="st-import">Import</button>
            <input type="file" id="st-import-file" accept=".db,.sqlite,.sqlite3" hidden />
          </span>
        </div>
      </div>
    </div>`;

    backdrop.querySelector("#st-close")?.addEventListener("click", close);
    backdrop.querySelectorAll<HTMLButtonElement>("[data-rm-reader]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const installed = await db.call("removeReader", {
          readerId: btn.dataset.rmReader!,
          packId: btn.dataset.rmPack ?? "",
        });
        syncInstalled(installed);
        toast("Removed offline pack");
        renderInner();
        if (location.hash === "" || location.hash === "#/" || location.hash.startsWith("#/?") || location.hash.startsWith(`#/${encodeURIComponent(btn.dataset.rmReader!)}`)) {
          void appState.renderRoute();
        }
      });
    });

    backdrop.querySelectorAll<HTMLButtonElement>("[data-rm-col]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const ok = await removeCollectionPack(btn.dataset.rmColReader!, btn.dataset.rmCol!, btn.dataset.rmPack ?? "");
        if (!ok) return;
        toast("Removed collection");
        renderInner();
        void appState.renderRoute();
      });
    });

    backdrop.querySelector("#st-export")?.addEventListener("click", async () => {
      const bytes = await db.call("exportUserDb");
      const blob = new Blob([new Uint8Array(bytes)], { type: "application/x-sqlite3" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `classics-reader-user-${new Date().toISOString().slice(0, 10)}.db`;
      a.click();
      URL.revokeObjectURL(url);
      toast("Exported user.db");
    });

    const fileInput = backdrop.querySelector<HTMLInputElement>("#st-import-file");
    backdrop.querySelector("#st-import")?.addEventListener("click", () => fileInput?.click());
    fileInput?.addEventListener("change", async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        appState.bootInfo = await db.call("importUserDb", { bytes });
        syncInstalled(appState.bootInfo.installed);
        toast("Imported user.db");
        renderInner();
        void appState.renderRoute();
      } catch (err) {
        toast(`Import failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    });
  };

  const close = () => {
    document.removeEventListener("keydown", onKey);
    backdrop.remove();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", onKey);
  renderInner();
  document.body.append(backdrop);
}
