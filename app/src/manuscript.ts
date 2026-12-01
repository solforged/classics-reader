// Edition Manuscript & Period-Press Mode: lazy-loaded historical bookcraft registry,
// monochrome woodblock plates, expandable historical figures, and zoom lightbox.
import { renderHistoricalFigureHtml } from "./manuscript/helpers";
import type { ContentsGroupSpec, EditionVisuals, PlateSpec } from "./manuscript/types";
import { esc, escInlineHtml } from "./render";
import { getManuscriptEnabled, setManuscriptEnabled } from "./state";

interface ReaderEntryMeta {
  unitLabel: string;
  modeLabel?: string;
  modeToast?: string;
  load: () => Promise<EditionVisuals>;
}

const READER_META: Readonly<Record<string, ReaderEntryMeta>> = {
  dante: {
    unitLabel: "canto",
    load: async () => (await import("./manuscript/dante")).danteEdition,
  },
  machiavelli: {
    unitLabel: "work",
    modeLabel: "Period Press",
    modeToast: "Period press edition",
    load: async () => (await import("./manuscript/machiavelli")).machiavelliEdition,
  },
  edda: {
    unitLabel: "text",
    load: async () => (await import("./manuscript/edda")).eddaEdition,
  },
  muqaddimah: {
    unitLabel: "section",
    load: async () => (await import("./manuscript/muqaddimah")).muqaddimahEdition,
  },
  greek: {
    unitLabel: "work",
    load: async () => (await import("./manuscript/greek")).greekEdition,
  },
  latin: {
    unitLabel: "work",
    load: async () => (await import("./manuscript/latin")).latinEdition,
  },
  rigveda: {
    unitLabel: "book",
    load: async () => (await import("./manuscript/sanskrit")).sanskritEditions.rigveda,
  },
  gita: {
    unitLabel: "chapter",
    load: async () => (await import("./manuscript/sanskrit")).sanskritEditions.gita,
  },
  upanishads: {
    unitLabel: "text",
    load: async () => (await import("./manuscript/sanskrit")).sanskritEditions.upanishads,
  },
  vulgate: {
    unitLabel: "book",
    load: async () => (await import("./manuscript/vulgate")).vulgateEdition,
  },
  tanakh: {
    unitLabel: "book",
    load: async () => (await import("./manuscript/tanakh")).tanakhEdition,
  },
  septuagint: {
    unitLabel: "book",
    load: async () => (await import("./manuscript/septuagint")).septuagintEdition,
  },
  greeknt: {
    unitLabel: "book",
    load: async () => (await import("./manuscript/greeknt")).greekntEdition,
  },
  gothic: {
    unitLabel: "book",
    load: async () => (await import("./manuscript/gothic")).gothicEdition,
  },
  slavonic: {
    unitLabel: "gospel",
    load: async () => (await import("./manuscript/slavonic")).slavonicEdition,
  },
};

let baseCssPromise: Promise<unknown> | undefined;
const loadedEditions = new Map<string, EditionVisuals>();
const loadingEditions = new Map<string, Promise<EditionVisuals>>();

let activeReaderId: string | undefined;
let activeCollectionId: string | undefined;
let activeWorkSlug: string | undefined;

export function hasManuscript(readerId: string | undefined): boolean {
  return Boolean(readerId && Object.hasOwn(READER_META, readerId));
}

/** Lazy-loads manuscript-base.css, the tradition's stylesheet, and its edition visual module in parallel. */
export function ensureManuscriptCss(readerId: string | undefined): Promise<unknown> | null {
  if (!readerId || !Object.hasOwn(READER_META, readerId)) return null;
  const cached = loadedEditions.get(readerId);
  if (cached) return Promise.resolve(cached);

  let pending = loadingEditions.get(readerId);
  if (!pending) {
    const meta = READER_META[readerId]!;
    baseCssPromise ??= import("./manuscript-base.css");
    pending = Promise.all([baseCssPromise, meta.load()]).then(async ([, ed]) => {
      await ed.loadCss();
      loadedEditions.set(readerId, ed);
      return ed;
    });
    loadingEditions.set(readerId, pending);
  }
  return pending;
}

export function manuscriptUnitLabel(readerId: string | undefined): string {
  return (readerId && READER_META[readerId]?.unitLabel) || "work";
}

export function manuscriptModeLabel(readerId: string | undefined): string {
  return (readerId && READER_META[readerId]?.modeLabel) || "Manuscript";
}

export function manuscriptModeToast(readerId: string | undefined): string {
  return (readerId && READER_META[readerId]?.modeToast) || "Manuscript edition";
}

export function manuscriptSectionAttr(readerId: string | undefined, collectionId: string, sectionOverride?: string): string {
  const ed = readerId ? loadedEditions.get(readerId) : undefined;
  if (!ed) return "";
  const val = sectionOverride ?? ed.resolveSection(collectionId, collectionId);
  return ` data-${ed.sectionAttr}="${esc(val)}"`;
}

export function manuscriptGroupsForCollection(
  readerId: string | undefined,
  collectionId: string,
): readonly ContentsGroupSpec[] | undefined {
  return readerId ? loadedEditions.get(readerId)?.groupsForCollection?.(collectionId) : undefined;
}

export function applyManuscriptAttrs(
  readerId: string | undefined,
  enabled: boolean,
  collectionId?: string,
  workSlug?: string,
): void {
  const html = document.documentElement;
  activeReaderId = readerId;
  activeCollectionId = collectionId;
  activeWorkSlug = workSlug;
  const ed = readerId ? loadedEditions.get(readerId) : undefined;
  delete html.dataset.cantica;
  delete html.dataset.realm;
  if (ed && enabled) {
    html.dataset.manuscript = ed.theme;
    html.dataset[ed.sectionAttr] = ed.resolveSection(collectionId, workSlug);
  } else {
    delete html.dataset.manuscript;
  }
}

export function toggleManuscript(readerId: string | undefined): boolean {
  if (!hasManuscript(readerId)) return false;
  const next = !getManuscriptEnabled();
  setManuscriptEnabled(next);
  applyManuscriptAttrs(readerId ?? activeReaderId, next, activeCollectionId, activeWorkSlug);
  document.getElementById("tb-manuscript")?.setAttribute("aria-pressed", String(next));
  const menuBtn = document.getElementById("tb-menu-manuscript");
  if (menuBtn) {
    menuBtn.setAttribute("aria-pressed", String(next));
    const stateEl = menuBtn.querySelector(".tb-menu-state");
    if (stateEl) stateEl.textContent = next ? "On" : "Off";
  }
  return next;
}

export function clearManuscriptAttrs(): void {
  activeReaderId = undefined;
  activeCollectionId = undefined;
  activeWorkSlug = undefined;
  delete document.documentElement.dataset.manuscript;
  delete document.documentElement.dataset.cantica;
  delete document.documentElement.dataset.realm;
}

function plateFrameClasses(plate: PlateSpec, extra = ""): string {
  const mod = plate.frame === "medallion" ? " is-medallion" : plate.frame === "unframed" ? " is-unframed" : "";
  return `ms-only ms-woodcut-frame${mod}${extra ? ` ${extra}` : ""}`;
}

/** Framed bookplate vignette for a work colophon (hidden automatically when Manuscript mode is off). */
export function renderColophonPlate(readerId: string | undefined, collectionId?: string, workSlug?: string): string {
  const art = readerId ? loadedEditions.get(readerId)?.plateForWork(collectionId, workSlug) : undefined;
  if (!art) return "";
  return `<figure class="${plateFrameClasses(art)}">
    <button type="button" class="ms-plate-btn" aria-label="Enlarge plate: ${esc(art.rubric)}"
      data-zoom-src="${art.src}" data-zoom-title="${esc(art.rubric)}" data-zoom-caption="${esc(art.alt)}" data-zoom-kind="monochrome">
      <img class="ms-woodcut" src="${art.src}" alt="${esc(art.alt)}" decoding="async" />
    </button>
  </figure>`;
}

/** Expandable historical figures surfaced in the work colophon (visible in both Critical & Manuscript modes). */
export function renderColophonFigures(readerId: string | undefined, workSlug: string): string {
  const figs = (readerId ? loadedEditions.get(readerId)?.figuresForWork?.(workSlug) : undefined)
    ?.filter((f) => f.inColophon);
  if (!figs?.length) return "";
  return `<div class="work-colophon-figures no-print">${figs.map((f) => renderHistoricalFigureHtml(f, false)).join("")}</div>`;
}

/** Shared illuminated banner used for collection headers and thematic work groups on #/<reader>. */
export function renderPlateBanner(
  readerId: string | undefined,
  art: PlateSpec | undefined,
  section: string,
  intro?: string,
  isGroup = false,
): string {
  const ed = readerId ? loadedEditions.get(readerId) : undefined;
  if (!ed || !art) return "";
  const bodyHtml = intro ? escInlineHtml(intro) : art.blurb ? esc(art.blurb) : "";
  return `<div class="ms-only ms-cantica-plate${isGroup ? " is-group" : ""}" data-${ed.sectionAttr}="${esc(section)}">
    <figure class="${plateFrameClasses(art, "ms-cantica-woodcut")}">
      <button type="button" class="ms-plate-btn" aria-label="Enlarge plate: ${esc(art.rubric)}"
        data-zoom-src="${art.src}" data-zoom-title="${esc(art.rubric)}" data-zoom-caption="${esc(art.alt)}" data-zoom-kind="monochrome">
        <img class="ms-woodcut" src="${art.src}" alt="${esc(art.alt)}" loading="lazy" decoding="async" />
      </button>
    </figure>
    <div class="ms-cantica-note">
      <p class="ms-cantica-rubric">${esc(art.rubric)}</p>
      ${bodyHtml ? `<p class="ms-cantica-intro">${bodyHtml}</p>` : ""}
    </div>
  </div>`;
}

/** Illuminated collection plate shown on #/<reader> above a collection's contents. */
export function renderCollectionPlate(readerId: string | undefined, collectionId: string, intro: string | undefined): string {
  const ed = readerId ? loadedEditions.get(readerId) : undefined;
  if (!ed) return "";
  return renderPlateBanner(readerId, ed.plateForCollection(collectionId), ed.resolveSection(collectionId, collectionId), intro);
}

/** Subtle inline SVG folio ornament separating the colophon from the opening text. */
export function renderManuscriptDivider(readerId: string | undefined, collectionId?: string, workSlug?: string): string {
  const ed = readerId ? loadedEditions.get(readerId) : undefined;
  if (!ed) return "";
  return ed.renderDivider(ed.resolveSection(collectionId, workSlug));
}

/** Delicate folio explicit / puṣpikā finial at the bottom of a work. */
export function renderExplicitTailpiece(readerId: string | undefined, workTitle: string): string {
  const ed = readerId ? loadedEditions.get(readerId) : undefined;
  return ed ? ed.renderTailpiece(workTitle) : "";
}

/** Applies opening text ornaments and injects inline expandable historical figures anchored to rendered citations. */
export function decorateManuscriptText(readerId: string | undefined, textEl: HTMLElement, workSlug?: string): void {
  if (!readerId) return;
  const ed = loadedEditions.get(readerId);
  if (!ed) return;
  ed.decorateText?.(textEl);
  if (!workSlug || !ed.figuresForWork) return;
  for (const fig of ed.figuresForWork(workSlug)) {
    if (!fig.cite) continue;
    const rowEl = textEl.querySelector<HTMLElement>(`.row[data-cite="${CSS.escape(fig.cite)}"]`);
    if (!rowEl) continue;
    const next = rowEl.nextElementSibling;
    if (next?.matches(`.hist-figure-inline[data-hist-fig="${CSS.escape(fig.id)}"]`)) continue;
    rowEl.insertAdjacentHTML("afterend", renderHistoricalFigureHtml(fig, true));
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Plate & Historical Figure Lightbox + Rotation Controls

function openFigureLightbox(opts: {
  src: string;
  title: string;
  caption?: string;
  credit?: string;
  kind: "monochrome" | "color";
  rotated?: boolean;
  rotateA?: string;
  rotateB?: string;
}): void {
  document.getElementById("cr-fig-lightbox")?.remove();
  const dlg = document.createElement("dialog");
  dlg.id = "cr-fig-lightbox";
  dlg.className = "fig-lightbox";
  const monoCls = opts.kind === "monochrome" ? " is-mono" : "";
  const rotCls = opts.rotated ? " is-rotated" : "";
  const rotBtn = opts.rotateA && opts.rotateB
    ? `<button type="button" class="hist-fig-btn" id="fig-lb-rot" aria-pressed="${Boolean(opts.rotated)}">${esc(opts.rotated ? opts.rotateB : opts.rotateA)}</button>`
    : "";
  dlg.innerHTML = `<div class="fig-lb-wrap">
    <div class="fig-lb-head">
      <h2 class="fig-lb-title">${esc(opts.title)}</h2>
      <div class="fig-lb-controls">
        ${rotBtn}
        <button type="button" class="scholia-close" id="fig-lb-close" aria-label="Close">×</button>
      </div>
    </div>
    <div class="fig-lb-stage">
      <img class="fig-lb-img${monoCls}${rotCls}" id="fig-lb-img" src="${opts.src}" alt="${esc(opts.caption || opts.title)}" />
    </div>
    ${opts.caption || opts.credit
      ? `<div class="fig-lb-foot">
          ${opts.caption ? `<p>${esc(opts.caption)}</p>` : ""}
          ${opts.credit ? `<p class="hist-fig-credit">${esc(opts.credit)}</p>` : ""}
        </div>`
      : ""}
  </div>`;
  document.body.append(dlg);

  const cleanup = () => dlg.remove();
  dlg.addEventListener("close", cleanup);
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector("#fig-lb-close")?.addEventListener("click", () => dlg.close());
  const lbRot = dlg.querySelector<HTMLButtonElement>("#fig-lb-rot");
  const lbImg = dlg.querySelector<HTMLImageElement>("#fig-lb-img");
  lbRot?.addEventListener("click", () => {
    const next = lbImg?.classList.toggle("is-rotated") ?? false;
    lbRot.setAttribute("aria-pressed", String(next));
    lbRot.textContent = next ? (opts.rotateB ?? "") : (opts.rotateA ?? "");
  });
  dlg.showModal();
}

/** Wires click-to-zoom lightboxes on plates/figures and rotation controls inside `root`. */
export function wireManuscriptInteractions(root: HTMLElement): () => void {
  const onClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;

    const rotBtn = target.closest<HTMLButtonElement>("[data-fig-rotate]");
    if (rotBtn) {
      const figEl = rotBtn.closest<HTMLElement>(".hist-figure");
      const img = figEl?.querySelector<HTMLImageElement>(".hist-fig-img");
      if (img) {
        const next = img.classList.toggle("is-rotated");
        rotBtn.setAttribute("aria-pressed", String(next));
        rotBtn.textContent = next ? (rotBtn.dataset.labelB ?? "") : (rotBtn.dataset.labelA ?? "");
      }
      return;
    }

    const zoomBtn = target.closest<HTMLElement>("[data-fig-zoom]");
    const zoomTarget = zoomBtn
      ? zoomBtn.closest<HTMLElement>(".hist-figure")?.querySelector<HTMLElement>("[data-zoom-src]")
      : target.closest<HTMLElement>("[data-zoom-src]");
    if (!zoomTarget) return;

    const src = zoomTarget.dataset.zoomSrc;
    if (!src) return;
    openFigureLightbox({
      src,
      title: zoomTarget.dataset.zoomTitle ?? "",
      caption: zoomTarget.dataset.zoomCaption,
      credit: zoomTarget.dataset.zoomCredit,
      kind: zoomTarget.dataset.zoomKind === "color" ? "color" : "monochrome",
      rotated: zoomTarget.classList.contains("is-rotated"),
      rotateA: zoomTarget.dataset.zoomRotateA,
      rotateB: zoomTarget.dataset.zoomRotateB,
    });
  };
  root.addEventListener("click", onClick);
  return () => root.removeEventListener("click", onClick);
}
