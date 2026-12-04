// Library catalogue (2-zone editorial desk with seamless on-click install) and multi-work Reader Contents view.
import { formatCite, type CiteWork } from "../../../src/lib/cite";
import type { CatalogCollection, CatalogReader, CatalogShelf } from "../../../src/lib/pack-codec";
import { openStorageModal, renderTopbar, wireTopbar } from "../chrome";
import { db } from "../db.client";
import {
  hasManuscript,
  manuscriptGroupsForCollection,
  manuscriptSectionAttr,
  manuscriptUnitLabel,
  renderCollectionPlate,
  renderPlateBanner,
  wireManuscriptInteractions,
} from "../manuscript";
import type { ContentsGroupSpec } from "../manuscript/types";
import { applyDisplayScript, loadLanguagePack } from "../packs";
import type { InstallProgress, ProgressRecord, ReaderHomeData, WorkCoverageStats } from "../protocol";
import { esc, escInlineHtml, formatBytes } from "../render";
import {
  appState,
  collectionHash,
  collectionUpdateBytes,
  findCatalogReader,
  findCollectionForWork,
  go,
  hasCollectionPages,
  installCollectionPack,
  installReaderPack,
  isCollectionInstalled,
  isReaderInstalled,
  isWorkInstalled,
  libraryCrumbs,
  packIdForReader,
  readerEntryHash,
  readerUpdateBytes,
  removeCollectionPack,
  sectionHash,
  savedLabel,
  toast,
} from "../state";
import type { ViewHost } from "../view-host";

function langWireNeeded(packId: string): number {
  const lang = appState.catalog?.languages[packId];
  return lang && !appState.installedSet.has(lang.file) ? lang.zstBytes : 0;
}

function wireSizeBytes(reader: CatalogReader): number {
  return reader.zstBytes + langWireNeeded(reader.pack);
}

function collectionWireSizeBytes(reader: CatalogReader, col: CatalogCollection): number {
  return col.zstBytes + langWireNeeded(reader.pack);
}

function remainingCollectionsWireBytes(reader: CatalogReader): number {
  const cols = reader.collections ?? [];
  const missing = cols.filter((c) => !isCollectionInstalled(reader.id, c.id));
  if (!missing.length) return 0;
  return missing.reduce((sum, c) => sum + c.zstBytes, 0) + langWireNeeded(reader.pack);
}

const isRtlTitle = (title: string): boolean => /[\u0590-\u06FF]/u.test(title);

function compactWorkTitle(title: string, english?: string): string {
  return english && isRtlTitle(title) ? english : title;
}

/** A collection with more works than this lists them one line each. */
const COMPACT_WORKS = 40;

/**
 * Titles without the words every title of a series begins with, for a list under a heading that names the series:
 * "Odes 1.1", "Odes 1.2" read "1.1", "1.2"; "Iliad, book 1" reads "1". Titles sharing no whole word stay as they are.
 */
function seriesTitles(titles: readonly string[]): readonly string[] {
  if (titles.length < 2) return titles;
  let prefix = titles[0]!;
  for (const t of titles) {
    while (!t.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  const cut = prefix.lastIndexOf(" ") + 1;
  return cut < 3 ? titles : titles.map((t) => t.slice(cut));
}

/** Collections under their index headings, in the order the headings first come; one untitled run if none has one. */
function byIndexHeading<T extends { group?: string }>(cols: readonly T[]): [string, T[]][] {
  return cols.every((c) => c.group) ? [...Map.groupBy(cols, (c) => c.group!)] : [["", [...cols]]];
}

/**
 * Where Continue reading resumes, cited as its work cites it ("Vsp 11", "Aen. 1.742"); "Start" while the reader has not
 * got past the first row (a title row's "t"). Without the work (gone from the catalogue) the bare cite is all there is.
 */
const resumeLabel = (p: Pick<ProgressRecord, "lastCite" | "furthestOrd">, work: CiteWork | undefined): string =>
  p.furthestOrd > 0 ? (work ? formatCite(work, p.lastCite) : p.lastCite) : "Start";

/** The download bar under a catalogue card, shown, and the progress callback that fills it. */
function cardProgress(slot: HTMLElement | null): (p: InstallProgress) => void {
  const fill = slot?.querySelector<HTMLElement>(".cat-dl-fill");
  const label = slot?.querySelector<HTMLElement>(".cat-dl-label");
  if (slot) slot.hidden = false;
  return (p) => {
    if (!fill || !label) return;
    const pct = p.total > 0 ? Math.min(100, Math.round((p.loaded / p.total) * 100)) : 0;
    fill.style.width = `${p.phase === "download" ? Math.round(pct * 0.72) : p.phase === "decompress" ? 80 : p.phase === "verify" ? 88 : p.phase === "import" ? 95 : 100}%`;
    label.textContent = p.phase === "download"
      ? `Downloading ${p.file} (${formatBytes(p.loaded)} / ${formatBytes(p.total)})`
      : p.phase === "decompress" ? `Decompressing ${p.file}…`
        : p.phase === "verify" ? `Verifying ${p.file}…`
          : p.phase === "import" ? `Saving to local storage…`
            : `Opening…`;
  };
}

const dlSlot = (readerId: string) => `<div class="cat-dl-slot" data-dl-slot="${esc(readerId)}" hidden>
    <div class="cat-dl-bar"><span class="cat-dl-fill" style="width:0%"></span></div>
    <div class="cat-dl-label">Preparing…</div>
  </div>`;

/**
 * The note under a lexicon, search or study heading when a collection-split reader has collections not yet
 * downloaded: those views read only the downloaded ones. Empty when every collection is installed.
 */
export function partialCoverageHtml(readerId: string): string {
  const reader = findCatalogReader(readerId);
  const cols = reader?.collections ?? [];
  const missing = cols.filter((c) => !isCollectionInstalled(readerId, c.id));
  if (!reader || !missing.length) return "";
  const names = missing.map((c) => c.title);
  const listed = names.length <= 3 ? names.join(", ") : `${names.slice(0, 2).join(", ")} and ${names.length - 2} more`;
  return `<div class="partial-note" role="note">
    <p>Includes ${cols.length - missing.length} of ${cols.length} collections, the ones downloaded. Not yet downloaded: ${esc(listed)}.</p>
    <button class="text-action" type="button" id="partial-install">Download the rest · ${formatBytes(remainingCollectionsWireBytes(reader))}</button>
    ${dlSlot("__partial__")}
  </div>`;
}

/** Wires the download button of {@link partialCoverageHtml}; the view re-renders with every collection once it finishes. */
export function wirePartialCoverage(root: HTMLElement, readerId: string): void {
  const btn = root.querySelector<HTMLButtonElement>("#partial-install");
  const reader = findCatalogReader(readerId);
  if (!btn || !reader) return;
  btn.addEventListener("click", async () => {
    if (appState.activeInstallReader) {
      toast("Another text is currently downloading…");
      return;
    }
    btn.disabled = true;
    const slot = root.querySelector<HTMLElement>('[data-dl-slot="__partial__"]');
    if (await installReaderPack(reader, cardProgress(slot))) {
      void appState.renderRoute();
    } else {
      btn.disabled = false;
      if (slot) slot.hidden = true;
    }
  });
}

export async function renderLibrary(host: ViewHost, initialSection: string | null): Promise<() => void> {
  const { root } = host;
  document.title = "Glossa";
  appState.paletteContext = {};

  const info = appState.bootInfo;
  const catalog = appState.catalog;
  const readers = catalog?.readers ?? [];
  const cachedCount = info.installed.filter((p) => p.kind === "corpus").length;
  const totalBytes = info.installed.reduce((sum, p) => sum + p.bytes, 0);

  // Recent reading ribbons (installed works only)
  const ribbons = (info.recentProgress ?? (info.latestProgress ? [info.latestProgress] : []))
    .filter((p) => isWorkInstalled(p.corpusId, p.workSlug))
    .slice(0, 4);

  const readingAsideHtml = ribbons.length
    ? `<ul class="ribbon-list">
        ${ribbons.map((p) => {
          const cat = findCatalogReader(p.corpusId);
          const w = cat?.works.find((x) => x.slug === p.workSlug);
          const title = w ? compactWorkTitle(w.title, w.english) : (cat?.shortName ?? p.corpusId);
          const href = `#/${encodeURIComponent(p.corpusId)}/read/${encodeURIComponent(p.workSlug)}?cite=${encodeURIComponent(p.lastCite)}`;
          return `<li><a class="ribbon-link" href="${href}">
            <span>
              <span class="ribbon-title">${esc(title)}</span>
              ${cat ? `<span class="ribbon-sub">${esc(cat.language)}</span>` : ""}
            </span>
            <span class="ribbon-cite">${esc(resumeLabel(p, w))} →</span>
          </a></li>`;
        }).join("")}
      </ul>`
    : `<p class="muted" style="margin:0;font-size:0.9rem;line-height:1.45">Read each text in its original language beside an English translation, and click a word for its dictionary entry and grammar. A text downloads when you first open it${info.storageMode === "memory" ? "" : " and then works offline"}.</p>`;

  // Section-grouped editorial catalogue (falls back to flat grid when only one section is populated).
  const catalogSections = (catalog?.sections && catalog.sections.length
    ? catalog.sections
    : [{ id: "classics", title: "Classics" }]
  ).map((s) => ({
    ...s,
    readers: readers.filter((r) => (r.section ?? "classics") === s.id),
  })).filter((s) => s.readers.length > 0);
  const multiSection = catalogSections.length > 1;

  const renderReaderItems = (list: readonly CatalogReader[]): string => list.map((r) => {
    const installed = isReaderInstalled(r.id);
    const update = installed ? readerUpdateBytes(r) : 0;
    const cols = r.collections;
    const isSplit = Boolean(cols?.length);
    const installedColCount = cols ? cols.filter((c) => isCollectionInstalled(r.id, c.id)).length : 0;

    let rightMeta: string;
    if (update) {
      rightMeta = `<span class="cat-state">Update available</span>`;
    } else if (isSplit) {
      if (installedColCount === cols!.length) rightMeta = `<span class="cat-state">${savedLabel()}</span>`;
      else if (installedColCount > 0) rightMeta = `<span class="cat-state">${installedColCount} of ${cols!.length} ${savedLabel().toLowerCase()}</span>`;
      else rightMeta = `<span>${cols!.length} collections</span>`;
    } else {
      rightMeta = installed ? `<span class="cat-state">${savedLabel()}</span>` : `<span title="Download size">${formatBytes(wireSizeBytes(r))} download</span>`;
    }

    // A reader whose collections are authors filed under headings (Greek, Latin) names them all on its card, each
    // linked to the author's page, in place of the one-line eyebrow that cut most of them off.
    const authors = hasCollectionPages(r) && cols!.every((c) => c.group) ? byIndexHeading(cols!).flatMap(([, c]) => c) : undefined;
    const eyebrow = r.eyebrow || r.works.slice(0, 2).map((w) => compactWorkTitle(w.title, w.english)).join(", ");
    const inner = `<span class="cat-head">
        <span class="cat-lang">${esc(r.language)}</span>
        <span class="cat-right">${rightMeta}</span>
      </span>
      <span class="cat-title">${esc(r.name)}</span>
      ${authors ? "" : `<span class="cat-eyebrow" title="${esc(eyebrow)}"><bdi>${esc(eyebrow)}</bdi></span>`}`;
    // The no-break space keeps each dot on the line of the name before it, so no line starts with one.
    const authorsHtml = authors
      ? `<p class="cat-authors">${authors.map((c) => `<a href="${collectionHash(r.id, c.id)}">${esc(c.title)}</a>`).join("&nbsp;· ")}</p>`
      : "";

    // Split readers open directly to their collection table of contents without downloading everything up front.
    return installed || isSplit
      ? `<li class="cat-item">
          <a class="cat-row" href="${isSplit ? `#/${encodeURIComponent(r.id)}` : readerEntryHash(r)}">${inner}</a>
          ${authorsHtml}
          ${update ? `<button class="text-action cat-update" type="button" data-update="${esc(r.id)}">Update · ${formatBytes(update)}</button>
          ${dlSlot(r.id)}` : ""}
        </li>`
      : `<li class="cat-item" data-cat-item="${esc(r.id)}">
          <button class="cat-row" type="button" data-open-install="${esc(r.id)}">${inner}</button>
          ${dlSlot(r.id)}
        </li>`;
  }).join("");

  /** A section's shelves, each under its heading; a catalogue packed before shelves has one, untitled. */
  const renderShelves = (s: (typeof catalogSections)[number]): string => {
    const shelves: (CatalogShelf & { readers: CatalogReader[] })[] = s.shelves?.length
      ? s.shelves.map((sh) => ({ ...sh, readers: s.readers.filter((r) => r.shelf === sh.id) })).filter((sh) => sh.readers.length > 0)
      : [{ id: s.id, readers: s.readers }];
    return shelves.map((sh) => `<div class="cat-shelf">
        ${sh.title
          ? `<header class="cat-shelf-head">
              <h3>${esc(sh.title)}</h3>
              ${sh.subtitle ? `<p class="cat-section-sub">${esc(sh.subtitle)}</p>` : ""}
            </header>`
          : ""}
        <ul class="cat-grid">${renderReaderItems(sh.readers)}</ul>
      </div>`).join("");
  };

  let catalogueBody = "";
  if (readers.length) {
    catalogueBody = multiSection
      ? catalogSections.map((s) => `<section class="cat-section" data-section="${esc(s.id)}">
          <header class="cat-section-head">
            <h2>${esc(s.title)}</h2>
            ${s.subtitle ? `<p class="cat-section-sub">${esc(s.subtitle)}</p>` : ""}
          </header>
          ${renderShelves(s)}
        </section>`).join("")
      : `<ul class="cat-grid">${renderReaderItems(readers)}</ul>`;
  } else {
    const installedCorpora = info.installed.filter((p) => p.kind === "corpus");
    catalogueBody = installedCorpora.length
      ? `<ul class="cat-grid">
          ${installedCorpora.map((p) => `<li class="cat-item">
            <a class="cat-row" href="#/${encodeURIComponent(p.packId)}">
              <span class="cat-head">
                <span class="cat-lang">Installed</span>
                <span class="cat-right">${formatBytes(p.bytes)}</span>
              </span>
              <span class="cat-title">${esc(p.packId)}</span>
              <span class="cat-eyebrow">Available offline</span>
            </a>
          </li>`).join("")}
        </ul>`
      : `<p class="muted">Catalogue unavailable while offline and no texts are cached yet.</p>`;
  }

  // A shelf id names its section: links from before shelves filtered by what is now a shelf ("?section=history").
  const shownSection = catalogSections.find((s) => s.id === initialSection || s.shelves?.some((sh) => sh.id === initialSection))?.id ?? "all";
  const sectionTabsHtml = multiSection
    ? `<nav class="cat-section-tabs" aria-label="Filter by section">
        <button class="cat-tab" type="button" data-section-filter="all" aria-pressed="${shownSection === "all"}">All <span>${readers.length}</span></button>
        ${catalogSections.map((s) => `<button class="cat-tab" type="button" data-section-filter="${esc(s.id)}" aria-pressed="${shownSection === s.id}">${esc(s.title)} <span>${s.readers.length}</span></button>`).join("")}
      </nav>`
    : "";

  host.commit(`${renderTopbar({
    crumbs: [{ label: "Glossa" }],
  })}
  <div class="lib-shell lib-home">
    <aside class="lib-aside">
      <section class="lib-aside-block lib-reading">
        <h2 class="lib-kicker">${ribbons.length ? "Continue reading" : "How it works"}</h2>
        ${readingAsideHtml}
      </section>

      <section class="lib-aside-block">
        <h2 class="lib-kicker">Library</h2>
        <div class="lib-stats">
          <div class="lib-stats-row">
            <span>Review queue</span>
            <a href="#/review">${info.dueReviewCount > 0 ? `${info.dueReviewCount} due` : "Open"}</a>
          </div>
          <div class="lib-stats-row">
            <span>${savedLabel()}</span>
            <span>${cachedCount}${readers.length ? ` of ${readers.length}` : ""} · ${formatBytes(totalBytes)}</span>
          </div>
          <div class="lib-stats-row">
            <span>Storage</span>
            <button class="text-action muted-action" type="button" id="cat-storage" style="padding:0">${info.storageMode === "opfs" ? "OPFS" : "Memory"} · Manage</button>
          </div>
        </div>
      </section>
    </aside>

    <main class="lib-main">
      <header class="lib-main-head">
        <h1>Texts</h1>
        <span class="ui-sans muted">${readers.length ? `${readers.length} edition${readers.length === 1 ? "" : "s"}` : ""}</span>
      </header>
      ${sectionTabsHtml}
      ${catalogueBody}
    </main>
  </div>`);

  const unwireBar = wireTopbar({});
  document.getElementById("cat-storage")?.addEventListener("click", () => openStorageModal());

  // Section filter tabs; the hash keeps the filter, so a section crumb and the back button land on it.
  const showSection = (target: string) => {
    root.querySelectorAll<HTMLButtonElement>("[data-section-filter]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.sectionFilter === target)),
    );
    root.querySelectorAll<HTMLElement>(".cat-section").forEach((sec) => {
      sec.hidden = target !== "all" && sec.dataset.section !== target;
    });
  };
  showSection(shownSection);
  root.querySelectorAll<HTMLButtonElement>("[data-section-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.sectionFilter!;
      showSection(target);
      history.replaceState(null, "", target === "all" ? "#/" : sectionHash(target));
    });
  });

  // Seamless on-click install -> open directly to text; an update downloads the newer packs and stays here.
  root.querySelectorAll<HTMLButtonElement>("[data-open-install], [data-update]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const updating = btn.dataset.update !== undefined;
      const readerId = btn.dataset.openInstall ?? btn.dataset.update!;
      const reader = findCatalogReader(readerId);
      if (!reader) return;
      if (appState.activeInstallReader) {
        toast("Another text is currently downloading…");
        return;
      }
      const slot = root.querySelector<HTMLElement>(`[data-dl-slot="${CSS.escape(readerId)}"]`);
      btn.disabled = true;

      const ok = await installReaderPack(reader, cardProgress(slot), updating ? { onlyInstalled: true } : undefined);

      if (ok && updating) {
        toast(`Updated ${reader.shortName}`);
        void appState.renderRoute();
      } else if (ok) {
        go(readerEntryHash(reader));
      } else {
        btn.disabled = false;
        if (slot) slot.hidden = true;
      }
    });
  });

  return unwireBar;
}

/** Seamless auto-install screen when opening a deep link to an uncached reader or collection work. */
export async function renderAutoInstall(
  host: ViewHost,
  readerId: string,
  targetHash: string,
  workSlug?: string,
): Promise<() => void> {
  const reader = findCatalogReader(readerId);
  if (!reader) {
    host.commit(`${renderTopbar({ crumbs: [...libraryCrumbs(), { label: readerId }] })}
      <main class="folio">
        <div class="folio-head"><h1>Text unavailable</h1></div>
        <p class="muted">“${esc(readerId)}” is not installed locally and could not be found in the catalogue.</p>
        <p><a href="#/">Return to catalogue</a></p>
      </main>`);
    return wireTopbar({});
  }

  const targetCol = workSlug ? findCollectionForWork(reader, workSlug) : undefined;
  const heading = targetCol ? `${reader.shortName} · ${targetCol.title}` : reader.name;
  const downloadBytes = targetCol ? collectionWireSizeBytes(reader, targetCol) : wireSizeBytes(reader);

  host.commit(`${renderTopbar({ crumbs: [...libraryCrumbs(), { label: reader.shortName }] })}
    <main class="folio">
      <div class="folio-head">
        <h1>${esc(heading)}</h1>
        <p class="folio-sub">Fetching local pack (${formatBytes(downloadBytes)})…</p>
      </div>
      <div class="cat-dl-bar"><span class="cat-dl-fill" id="auto-dl-fill" style="width:0%"></span></div>
      <p class="cat-dl-label" id="auto-dl-label">Connecting…</p>
    </main>`);
  const unwire = wireTopbar({});

  const fill = document.getElementById("auto-dl-fill");
  const label = document.getElementById("auto-dl-label");
  const onProgress = (p: InstallProgress) => {
    if (!fill || !label) return;
    const pct = p.total > 0 ? Math.min(100, Math.round((p.loaded / p.total) * 100)) : 0;
    fill.style.width = `${p.phase === "download" ? Math.round(pct * 0.75) : p.phase === "import" ? 95 : 85}%`;
    label.textContent = p.phase === "download"
      ? `Downloading ${p.file} (${formatBytes(p.loaded)} / ${formatBytes(p.total)})`
      : `Preparing ${p.file}…`;
  };

  const ok = targetCol
    ? await installCollectionPack(reader, targetCol, onProgress)
    : await installReaderPack(reader, onProgress);

  if (ok) go(targetHash);
  else if (label) label.innerHTML = `Could not download pack. <a href="#/">Return to catalogue</a>`;
  return unwire;
}

/**
 * Lexicon, search or study asked for (a shared link, a bookmark) before any of a split reader's collections is on the
 * device: offers the whole reader, then opens what was asked for.
 */
export function renderNeedsDownload(host: ViewHost, readerId: string, targetHash: string, view: string): () => void {
  const reader = findCatalogReader(readerId)!;
  const contents = `#/${encodeURIComponent(readerId)}`;
  host.commit(`${renderTopbar({ crumbs: [...libraryCrumbs(), { label: reader.shortName, href: contents }, { label: view }] })}
    <main class="folio">
      <div class="folio-head"><h1>${esc(view)} · ${esc(reader.shortName)}</h1></div>
      <p>${esc(view)} works on the texts on this device, and none of ${esc(reader.shortName)}’s collections is downloaded yet.</p>
      <p><button class="rule-btn" type="button" id="needs-dl">Download all · ${formatBytes(wireSizeBytes(reader))}</button>
        <a class="muted" href="${contents}">or choose a collection</a></p>
    </main>`);
  let cleanup = wireTopbar({});
  document.getElementById("needs-dl")?.addEventListener("click", () => {
    cleanup();
    cleanup = () => {};
    void renderAutoInstall(host, readerId, targetHash).then((unwire) => { cleanup = unwire; });
  });
  return () => cleanup();
}

/** Table of contents for a reader, matching the Library 2-zone editorial desk: all its works, an index of its
 *  collections when it has many, or one collection's page (`collectionId`). Supports collection-split readers both
 *  before and after individual collections are installed. */
export async function renderReaderContents(host: ViewHost, readerId: string, collectionId?: string): Promise<() => void> {
  const { root } = host;
  const packId = packIdForReader(readerId);
  const catalogReader = findCatalogReader(readerId);
  const installed = isReaderInstalled(readerId);
  const home: ReaderHomeData | null = installed ? await db.call("getReaderHome", { readerId, packId }) : null;
  if (!home && !catalogReader) {
    host.commit(`${renderTopbar({ crumbs: [...libraryCrumbs(), { label: readerId }] })}
      <main class="folio">
        <div class="folio-head"><h1>Text unavailable</h1></div>
        <p class="muted">“${esc(readerId)}” is not installed locally and could not be found in the catalogue.</p>
        <p><a href="#/">Return to catalogue</a></p>
      </main>`);
    return wireTopbar({});
  }

  const hasVocabProgress = Boolean(home && home.vocab.known + home.vocab.learning > 0);
  const [pack, coverage]: [Awaited<ReturnType<typeof loadLanguagePack>>, WorkCoverageStats[]] = await Promise.all([
    loadLanguagePack(packId || home?.langCode || ""),
    home && hasVocabProgress ? db.call("getWorkCoverage", { readerId, includePassages: false }) : Promise.resolve([]),
  ]);
  const covBySlug = new Map(coverage.map((c) => [c.workSlug, c]));
  const homeWorkBySlug = new Map((home?.works ?? []).map((w) => [w.slug, w]));
  const siteColById = new Map((home?.site.collections ?? []).map((c) => [c.id, c]));

  const readerName = home?.site.name ?? catalogReader!.name;
  const readerShortName = home?.site.shortName ?? catalogReader!.shortName;
  const readerLangName = home?.langName ?? catalogReader!.language;
  const readerEyebrow = home?.site.eyebrow ?? catalogReader!.eyebrow;
  const readerLede = home?.site.lede ?? "";

  interface DisplayWork {
    slug: string;
    abbr: string;
    title: string;
    english: string;
    levels: readonly { name: string; list?: boolean; opening?: boolean }[];
    group?: string;
    rowCount?: number;
    hasWordHelp?: boolean;
    progress: ReaderHomeData["works"][number]["progress"];
  }
  interface DisplayCollection {
    id: string;
    title: string;
    intro?: string;
    subtitle?: string;
    group?: string;
    catalogCol?: CatalogCollection;
    installed: boolean;
    works: DisplayWork[];
  }

  let sections: DisplayCollection[];
  if (catalogReader?.collections?.length) {
    sections = catalogReader.collections.map((col) => {
      const colInstalled = isCollectionInstalled(readerId, col.id);
      const siteCol = siteColById.get(col.id);
      return {
        id: col.id,
        title: siteCol?.title ?? col.title,
        intro: siteCol?.intro,
        subtitle: siteCol?.subtitle ?? col.subtitle,
        group: col.group ?? siteCol?.group,
        catalogCol: col,
        installed: colInstalled,
        works: col.works.map((w) => {
          const hw = homeWorkBySlug.get(w.slug);
          return {
            slug: w.slug,
            abbr: w.abbr,
            title: w.title,
            english: w.english,
            levels: w.levels,
            group: w.group ?? hw?.meta.group,
            rowCount: hw?.rowCount,
            hasWordHelp: hw?.hasWordHelp,
            progress: hw?.progress ?? null,
          };
        }),
      };
    });
  } else {
    sections = (home?.site.collections ?? [])
      .map((col) => ({
        id: col.id,
        title: col.title,
        intro: col.intro,
        subtitle: col.subtitle,
        group: col.group,
        installed: true,
        works: (home?.works ?? [])
          .filter((w) => w.meta.collection === col.id)
          .map((w) => ({
            slug: w.slug,
            abbr: w.meta.abbr,
            title: w.meta.title,
            english: w.meta.english,
            levels: w.meta.levels,
            group: w.meta.group,
            rowCount: w.rowCount,
            hasWordHelp: w.hasWordHelp,
            progress: w.progress,
          })),
      }))
      .filter((g) => g.works.length > 0);
  }

  const isSplit = Boolean(catalogReader?.collections?.length);
  // A collection's page shows that collection; a reader in many opens on an index of them instead of all their works.
  const page = collectionId ? sections.find((s) => s.id === collectionId) : undefined;
  const isIndex = !page && hasCollectionPages(catalogReader);
  const pageSlugs = page ? new Set(page.works.map((w) => w.slug)) : undefined;
  const onPage = (slug: string) => !pageSlugs || pageSlugs.has(slug);
  const indexGroups = byIndexHeading(sections);
  const installedSections = sections.filter((s) => s.installed);
  const recentWorks = (home?.works ?? [])
    .filter((w) => w.progress && onPage(w.slug))
    .sort((a, b) => b.progress!.updatedAt - a.progress!.updatedAt)
    .slice(0, 3);

  // Begin past front matter: at the first work with words to click.
  const installedWorks = (page ? [page] : sections).filter((s) => s.installed).flatMap((s) => s.works);
  const firstInstalledWork = installedWorks.find((w) => w.hasWordHelp) ?? installedWorks[0];
  const readingItems = recentWorks.length
    ? recentWorks.map((w) => ({
      title: compactWorkTitle(w.meta.title, w.meta.english),
      href: `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}?cite=${encodeURIComponent(w.progress!.lastCite)}`,
      right: `${resumeLabel(w.progress!, { slug: w.slug, abbr: w.meta.abbr, levels: w.meta.levels })} →`,
    }))
    : (firstInstalledWork
      ? [{
        title: compactWorkTitle(firstInstalledWork.title, firstInstalledWork.english),
        href: `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(firstInstalledWork.slug)}`,
        right: "Start →",
      }]
      : []);
  const readingBlockHtml = readingItems.length
    ? `<section class="lib-aside-block">
        <h2 class="lib-kicker">${recentWorks.length ? "Continue reading" : "Begin reading"}</h2>
        <ul class="ribbon-list">
          ${readingItems.map((it) => `<li><a class="ribbon-link" href="${it.href}">
            <span class="ribbon-title">${esc(it.title)}</span>
            <span class="ribbon-cite">${esc(it.right)}</span>
          </a></li>`).join("")}
        </ul>
      </section>`
    : "";

  let collectionsNavHtml = "";
  if (page) {
    collectionsNavHtml = `<section class="lib-aside-block toc-siblings">
        <h2 class="lib-kicker">Collections</h2>
        <ul class="toc-nav">
          ${indexGroups.flatMap(([, cols]) => cols).map((sec) => `<li>
            <a class="toc-nav-btn" href="${collectionHash(readerId, sec.id)}"${sec === page ? ' aria-current="page"' : ""}>
              <span>${esc(sec.title)}</span>
              <span class="ui-sans muted num">${sec.installed ? `${savedLabel()} · ` : ""}${sec.works.length}</span>
            </a>
          </li>`).join("")}
        </ul>
      </section>`;
  } else if (!isIndex && sections.length > 1) {
    collectionsNavHtml = `<section class="lib-aside-block">
        <h2 class="lib-kicker">Collections</h2>
        <ul class="toc-nav">
          ${sections.map((sec) => `<li>
            <button type="button" class="toc-nav-btn" data-scroll-col="${esc(sec.id)}">
              <span>${esc(sec.title)}</span>
              <span class="ui-sans muted num">${sec.installed && isSplit ? `${savedLabel()} · ` : ""}${sec.works.length}</span>
            </button>
          </li>`).join("")}
        </ul>
      </section>`;
  }

  const bookmarks = (home?.bookmarks ?? []).filter((b) => onPage(b.workSlug));
  const bookmarksAsideHtml = bookmarks.length
    ? `<section class="lib-aside-block">
        <h2 class="lib-kicker">Bookmarks</h2>
        <ul class="ribbon-list">
          ${bookmarks.slice(0, 8).map((b) => {
            const w = homeWorkBySlug.get(b.workSlug);
            const title = w ? compactWorkTitle(w.meta.title, w.meta.english) : b.workSlug;
            return `<li><a class="ribbon-link" href="#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(b.workSlug)}?cite=${encodeURIComponent(b.cite)}">
              <span class="ribbon-title">${esc(title)}</span>
              <span class="ribbon-cite">${esc(w ? formatCite({ slug: w.slug, abbr: w.meta.abbr, levels: w.meta.levels }, b.cite) : b.cite)} →</span>
            </a></li>`;
          }).join("")}
        </ul>
      </section>`
    : "";

  const remainingAllBytes = catalogReader && isSplit ? remainingCollectionsWireBytes(catalogReader) : 0;
  const readerUpdate = catalogReader && installed ? readerUpdateBytes(catalogReader) : 0;
  const bulkActionsHtml = isSplit && !page && (remainingAllBytes > 0 || readerUpdate > 0)
    ? `<section class="lib-aside-block">
        <h2 class="lib-kicker">Offline packs</h2>
        <div class="toc-bulk-actions">
          ${remainingAllBytes > 0
            ? `<button class="rule-btn" type="button" id="toc-install-all">Install all${installedSections.length ? " remaining" : ""} · ${formatBytes(remainingAllBytes)}</button>`
            : ""}
          ${readerUpdate > 0
            ? `<button class="text-action" type="button" id="toc-update-installed">Update installed · ${formatBytes(readerUpdate)}</button>`
            : ""}
          ${dlSlot("__all__")}
        </div>
      </section>`
    : "";

  const renderWorkItems = (sec: DisplayCollection, works: readonly DisplayWork[], compact: boolean) => {
    const labels = compact ? seriesTitles(works.map((w) => w.title)) : undefined;
    return works.map((w, i) => {
      const cov = covBySlug.get(w.slug);
      const metaBits: string[] = [];
      if (w.progress && w.progress.furthestOrd > 0) metaBits.push(`at ${w.progress.lastCite}`);
      if (hasVocabProgress && cov && cov.totalTokens > 0) metaBits.push(`${Math.round(cov.tokenCoverage * 100)}% known`);
      if (!compact && !metaBits.length && w.rowCount) metaBits.push(`${w.rowCount} passages`);
      const href = w.progress
        ? `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}?cite=${encodeURIComponent(w.progress.lastCite)}`
        : `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}`;
      const subtitle = w.english && w.english !== w.title ? w.english : "";
      const rowCls = `toc-row${compact ? " is-compact" : ""}${sec.installed ? "" : " is-uninstalled"}`;
      const colAttr = !sec.installed && sec.catalogCol ? ` data-col-open="${esc(sec.id)}"` : "";
      const titleLangAttr = isRtlTitle(w.title) ? ` lang="${esc(pack.code)}" dir="auto"` : "";
      const titleHtml = `<span class="toc-title"${titleLangAttr} title="${esc(w.title)}"><bdi>${esc(labels?.[i] ?? w.title)}</bdi></span>`;
      const metaHtml = metaBits.length ? `<span class="toc-meta">${esc(metaBits.join(" · "))}</span>` : "";
      const enHtml = subtitle ? `<span class="toc-en" title="${esc(subtitle)}">${esc(subtitle)}</span>` : "";
      return compact
        ? `<li><a class="${rowCls}" href="${href}"${colAttr}>${titleHtml}${enHtml}${metaHtml}</a></li>`
        : `<li><a class="${rowCls}" href="${href}"${colAttr}>
          <span class="toc-row-top">${titleHtml}${metaHtml}</span>
          ${enHtml}
        </a></li>`;
    }).join("");
  };
  const listClass = (count: number, compact: boolean) =>
    `toc-list${compact ? " toc-compact" : count > 4 ? " toc-grid" : ""}`;
  // Phones start with groups closed but the ones being read, so a long collection opens as its list of headings.
  const groupsOpen = !matchMedia("(max-width: 900px)").matches;

  const multiCol = !page && sections.length > 1;
  const isManuscriptReader = hasManuscript(readerId, page?.id);
  /** A count of works in the unit the collection's edition names them by (a page's own, else the reader's). */
  const countLabel = (n: number, collectionId = page?.id) => {
    const unitLabel = manuscriptUnitLabel(readerId, collectionId);
    return `${n.toLocaleString("en")} ${unitLabel}${n === 1 ? "" : "s"}`;
  };
  const totalWorksCount = sections.reduce((n, s) => n + s.works.length, 0);
  const totalLemmasCount = home?.vocab.totalLemmas ?? catalogReader?.lemmas ?? 0;

  /** An index card: the collection, its size and what of it is on the device; its page has the rest. */
  const renderCollectionCard = (sec: DisplayCollection): string => {
    const col = sec.catalogCol;
    const update = sec.installed && col && catalogReader ? collectionUpdateBytes(catalogReader, col) : 0;
    const state = update
      ? `<span class="cat-state">Update available</span>`
      : sec.works.some((w) => w.progress)
        ? `<span class="cat-state">Reading</span>`
        : sec.installed
          ? `<span class="cat-state">${savedLabel()}</span>`
          : col && catalogReader
            ? `<span title="Download size">${formatBytes(collectionWireSizeBytes(catalogReader, col))} download</span>`
            : "";
    const sub = sec.subtitle || sec.works.slice(0, 2).map((w) => compactWorkTitle(w.title, w.english)).join(", ");
    return `<li class="cat-item"><a class="cat-row" href="${collectionHash(readerId, sec.id)}">
      <span class="cat-head">
        <span class="cat-lang">${countLabel(sec.works.length, sec.id)}</span>
        <span class="cat-right">${state}</span>
      </span>
      <span class="cat-title">${esc(sec.title)}</span>
      ${sub ? `<span class="cat-eyebrow" title="${esc(sub)}"><bdi>${esc(sub)}</bdi></span>` : ""}
    </a></li>`;
  };
  const renderIndex = () => `<header class="lib-main-head">
      <h2>Contents</h2>
      <span class="ui-sans muted">${sections.length} collections · ${countLabel(totalWorksCount)}</span>
    </header>
    ${indexGroups.map(([title, cols]) => `<div class="cat-shelf">
      ${title ? `<header class="cat-shelf-head"><h3>${esc(title)}</h3></header>` : ""}
      <ul class="cat-grid">${cols.map(renderCollectionCard).join("")}</ul>
    </div>`).join("")}`;

  const contentsMainHtml = isIndex ? renderIndex() : (page ? [page] : sections).map((sec) => {
    const sectionAttr = manuscriptSectionAttr(readerId, sec.id);
    const workCountLabel = countLabel(sec.works.length);
    let colControlsHtml = `<span class="ui-sans muted">${workCountLabel}</span>`;
    if (isSplit && sec.catalogCol && catalogReader) {
      const colUpdate = sec.installed ? collectionUpdateBytes(catalogReader, sec.catalogCol) : 0;
      const dlBytes = collectionWireSizeBytes(catalogReader, sec.catalogCol);
      const parts: string[] = [`<span class="ui-sans muted">${workCountLabel}</span>`];
      if (sec.installed) {
        if (colUpdate > 0) {
          parts.push(`<button class="text-action" type="button" data-col-install="${esc(sec.id)}">Update · ${formatBytes(colUpdate)}</button>`);
        } else {
          parts.push(`<span class="ui-sans cat-state">${savedLabel()}</span>`);
        }
        parts.push(`<button class="text-action muted-action" type="button" data-col-remove="${esc(sec.id)}">Remove</button>`);
      } else {
        parts.push(`<button class="text-action" type="button" data-col-install="${esc(sec.id)}">Download · ${formatBytes(dlBytes)}</button>`);
      }
      colControlsHtml = `<span class="toc-col-actions">${parts.join(" · ")}</span>`;
    }
    // Headings within a collection: the edition's own, with their plates, else the groups its works name.
    const editionGroups = (isManuscriptReader ? manuscriptGroupsForCollection(readerId, sec.id) : undefined)
      ?.map((spec) => ({ id: spec.id, title: spec.title, spec, works: sec.works.filter((w) => spec.match(w.slug)) }))
      .filter((g) => g.works.length > 0);
    let groups: { id: string; title: string; spec?: ContentsGroupSpec; works: DisplayWork[] }[] = [];
    if (editionGroups && editionGroups.length > 1) {
      groups = editionGroups;
    } else if (sec.works.every((w) => w.group)) {
      const byGroup = Map.groupBy(sec.works, (w) => w.group!);
      if (byGroup.size > 1) groups = [...byGroup].map(([title, works], i) => ({ id: `g${i + 1}`, title, works }));
    }
    const compact = sec.works.length > COMPACT_WORKS;
    const collectionPlate = isManuscriptReader && !groups.some((g) => g.spec) ? renderCollectionPlate(readerId, sec.id, sec.intro) : "";
    const bodyHtml = groups.length
      ? collectionPlate + groups.map(({ id, title, spec, works }) => {
        const gAttr = spec?.section ? manuscriptSectionAttr(readerId, sec.id, spec.section) : "";
        const gCount = countLabel(works.length);
        const gPlate = spec?.plate
          ? renderPlateBanner(readerId, sec.id, spec.plate, spec.section ?? sec.id, undefined, true)
          : "";
        const open = groupsOpen || works.some((w) => w.progress);
        return `<details class="toc-group" id="toc-grp-${esc(sec.id)}-${esc(id)}"${gAttr}${open ? " open" : ""}>
          <summary class="toc-group-head">
            <h3>${esc(title)}</h3>
            <span class="ui-sans muted">${gCount}</span>
          </summary>
          ${gPlate}
          <ul class="${listClass(works.length, compact)}">
            ${renderWorkItems(sec, works, compact)}
          </ul>
        </details>`;
      }).join("")
      : `${collectionPlate}
      <ul class="${listClass(sec.works.length, compact)}">
        ${renderWorkItems(sec, sec.works, compact)}
      </ul>`;
    return `<section class="toc-section" id="toc-col-${esc(sec.id)}"${sectionAttr}>
      <header class="lib-main-head${multiCol ? " toc-col-head" : ""}">
        <h2>${esc(multiCol ? sec.title : "Contents")}</h2>
        ${colControlsHtml}
      </header>
      ${isSplit ? dlSlot(sec.id) : ""}
      ${bodyHtml}
    </section>`;
  }).join("");

  host.commit(`${renderTopbar({
    crumbs: page
      ? [...libraryCrumbs(), { label: readerShortName, href: `#/${encodeURIComponent(readerId)}` }, { label: page.title }]
      : [...libraryCrumbs(), { label: readerShortName }],
    readerId,
    hideReaderNav: !home,
    pack,
  })}
  <div class="lib-shell is-reader">
    <aside class="lib-aside">
      <header class="lib-aside-block">
        ${page
          ? `<p class="lib-kicker"><a href="#/${encodeURIComponent(readerId)}">${esc(readerName)}</a></p>
            <h1 class="reader-aside-title">${esc(page.title)}</h1>
            ${page.subtitle ? `<p class="reader-aside-eyebrow">${esc(page.subtitle)}</p>` : ""}`
          : `${readerLangName !== readerName ? `<p class="lib-kicker">${esc(readerLangName)}</p>` : ""}
            <h1 class="reader-aside-title">${esc(readerName)}</h1>
            ${readerEyebrow ? `<p class="reader-aside-eyebrow">${esc(readerEyebrow)}</p>` : ""}
            ${readerLede ? `<p class="reader-aside-lede">${escInlineHtml(readerLede)}</p>` : ""}`}
      </header>

      ${readingBlockHtml}
      ${bulkActionsHtml}
      ${collectionsNavHtml}
      ${bookmarksAsideHtml}

      <section class="lib-aside-block">
        <h2 class="lib-kicker">Edition</h2>
        <div class="lib-stats">
          ${isSplit && !page
            ? `<div class="lib-stats-row">
                <span>${savedLabel()}</span>
                <span class="num">${installedSections.length} of ${sections.length} collections</span>
              </div>`
            : ""}
          <div class="lib-stats-row">
            <span>Works</span>
            <span class="num">${(page?.works.length ?? totalWorksCount).toLocaleString("en")}</span>
          </div>
          <div class="lib-stats-row">
            <span>Lemmas</span>
            <span class="num">${(page ? page.catalogCol?.lemmas ?? 0 : totalLemmasCount).toLocaleString("en")}</span>
          </div>
          ${hasVocabProgress && home
            ? `<div class="lib-stats-row">
                <span>Known</span>
                <span class="num">${home.vocab.known.toLocaleString("en")}</span>
              </div>`
            : ""}
        </div>
      </section>
    </aside>

    <main class="lib-main">
      ${contentsMainHtml}
    </main>
  </div>`);

  document.title = page ? `${page.title} · ${readerShortName}` : `${readerName} · Glossa`;
  const paletteWorks = (catalogReader?.works ?? home?.works.map((w) => ({
    slug: w.slug,
    abbr: w.meta.abbr,
    title: w.meta.title,
    english: w.meta.english,
    levels: w.meta.levels,
  })) ?? []).map((w) => ({
    slug: w.slug,
    abbr: w.abbr,
    title: w.title,
    english: w.english,
    levels: w.levels,
  }));
  appState.paletteContext = { readerId, works: paletteWorks };

  // Collection anchor smooth scroll (without altering hash router)
  root.querySelectorAll<HTMLButtonElement>("[data-scroll-col]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(`toc-col-${btn.dataset.scrollCol!}`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Per-collection download, update, click-to-open, remove, and install-all handlers
  if (isSplit && catalogReader) {
    const colById = new Map(catalogReader.collections!.map((c) => [c.id, c]));

    const runColDownload = async (colId: string, openHref?: string): Promise<void> => {
      const col = colById.get(colId);
      if (!col) return;
      if (appState.activeInstallReader) {
        toast("Another text is currently downloading…");
        return;
      }
      const slot = root.querySelector<HTMLElement>(`[data-dl-slot="${CSS.escape(colId)}"]`);
      const ok = await installCollectionPack(catalogReader, col, cardProgress(slot));
      if (ok) {
        if (openHref) go(openHref);
        else {
          toast(`Downloaded ${col.title}`);
          void appState.renderRoute();
        }
      } else if (slot) {
        slot.hidden = true;
      }
    };

    root.querySelectorAll<HTMLButtonElement>("[data-col-install]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        await runColDownload(btn.dataset.colInstall!);
        btn.disabled = false;
      });
    });

    root.querySelectorAll<HTMLAnchorElement>("[data-col-open]").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        void runColDownload(link.dataset.colOpen!, link.getAttribute("href") ?? undefined);
      });
    });

    root.querySelectorAll<HTMLButtonElement>("[data-col-remove]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const colId = btn.dataset.colRemove!;
        btn.disabled = true;
        const ok = await removeCollectionPack(readerId, colId, catalogReader.pack);
        if (ok) {
          toast(`Removed ${colById.get(colId)?.title ?? colId}`);
          void appState.renderRoute();
        } else {
          btn.disabled = false;
        }
      });
    });

    const installAllBtn = document.getElementById("toc-install-all") as HTMLButtonElement | null;
    installAllBtn?.addEventListener("click", async () => {
      if (appState.activeInstallReader) {
        toast("Another text is currently downloading…");
        return;
      }
      installAllBtn.disabled = true;
      const slot = root.querySelector<HTMLElement>('[data-dl-slot="__all__"]');
      const ok = await installReaderPack(catalogReader, cardProgress(slot));
      if (ok) {
        toast(`Installed all of ${readerShortName}`);
        void appState.renderRoute();
      } else {
        installAllBtn.disabled = false;
        if (slot) slot.hidden = true;
      }
    });

    const updateInstBtn = document.getElementById("toc-update-installed") as HTMLButtonElement | null;
    updateInstBtn?.addEventListener("click", async () => {
      if (appState.activeInstallReader) {
        toast("Another text is currently downloading…");
        return;
      }
      updateInstBtn.disabled = true;
      const slot = root.querySelector<HTMLElement>('[data-dl-slot="__all__"]');
      const ok = await installReaderPack(catalogReader, cardProgress(slot), { onlyInstalled: true });
      if (ok) {
        toast(`Updated installed collections`);
        void appState.renderRoute();
      } else {
        updateInstBtn.disabled = false;
        if (slot) slot.hidden = true;
      }
    });
  }

  applyDisplayScript(root, readerId, pack);
  const unwireManuscript = isManuscriptReader ? wireManuscriptInteractions(root) : null;
  const unwireTopbar = wireTopbar({
    readerId,
    pack,
    onScriptChange: () => applyDisplayScript(root, readerId, pack),
  });
  return () => {
    unwireTopbar();
    unwireManuscript?.();
  };
}
