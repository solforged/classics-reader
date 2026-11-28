// Library catalogue (2-zone editorial desk with seamless on-click install) and multi-work Reader Contents view.
import { formatCite, resolveCite } from "../../../src/lib/cite";
import type { CatalogReader } from "../../../src/lib/pack-codec";
import { openStorageModal, renderTopbar, wireTopbar } from "../chrome";
import { db } from "../db.client";
import { hasManuscript, normalizeCantica, renderCanticaPlate } from "../manuscript";
import { loadLanguagePack } from "../packs";
import type { InstallProgress } from "../protocol";
import { esc, formatBytes } from "../render";
import {
  appState,
  findCatalogReader,
  go,
  installReaderPack,
  isReaderInstalled,
  packIdForReader,
  readerEntryHash,
  readerUpdateBytes,
  toast,
} from "../state";

function wireSizeBytes(reader: CatalogReader): number {
  const lang = appState.catalog?.languages[reader.pack];
  const langNeeded = lang && !appState.installedSet.has(lang.file) ? lang.zstBytes : 0;
  return reader.zstBytes + langNeeded;
}

const isRtlTitle = (title: string): boolean => /[\u0590-\u06FF]/u.test(title);

function compactWorkTitle(title: string, english?: string): string {
  return english && isRtlTitle(title) ? english : title;
}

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

export async function renderLibrary(root: HTMLElement): Promise<() => void> {
  document.title = "Classics Reader";
  appState.paletteContext = {};

  const info = appState.bootInfo;
  const catalog = appState.catalog;
  const readers = catalog?.readers ?? [];
  const cachedCount = info.installed.filter((p) => p.kind === "corpus").length;
  const totalBytes = info.installed.reduce((sum, p) => sum + p.bytes, 0);

  // Recent reading ribbons (installed works only)
  const ribbons = (info.recentProgress ?? (info.latestProgress ? [info.latestProgress] : []))
    .filter((p) => isReaderInstalled(p.corpusId))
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
            <span class="ribbon-cite">${esc(p.lastCite)} →</span>
          </a></li>`;
        }).join("")}
      </ul>`
    : `<p class="muted" style="margin:0;font-size:0.9rem;line-height:1.45">Select any text from the catalogue to open it immediately for offline reading.</p>`;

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
    const rightMeta = update
      ? `<span class="cat-state">Update available</span>`
      : installed
        ? `<span class="cat-state">Offline</span>`
        : `<span>${formatBytes(wireSizeBytes(r))}</span>`;
    const eyebrow = r.eyebrow || r.works.slice(0, 2).map((w) => compactWorkTitle(w.title, w.english)).join(", ");
    const facts = `${r.tokens.toLocaleString("en")} words · ${r.lemmas.toLocaleString("en")} lemmas${r.works.length > 1 ? ` · ${r.works.length} works` : ""}`;
    const inner = `<span class="cat-head">
        <span class="cat-lang">${esc(r.language)}</span>
        <span class="cat-right">${rightMeta}</span>
      </span>
      <span class="cat-title">${esc(r.name)}</span>
      <span class="cat-eyebrow" title="${esc(eyebrow)}"><bdi>${esc(eyebrow)}</bdi></span>
      <span class="cat-facts">${esc(facts)}</span>`;

    // An installed reader opens as it is; a newer build in the catalogue adds an update button beside it.
    return installed
      ? `<li class="cat-item">
          <a class="cat-row" href="${readerEntryHash(r)}">${inner}</a>
          ${update ? `<button class="text-action cat-update" type="button" data-update="${esc(r.id)}">Update · ${formatBytes(update)}</button>
          ${dlSlot(r.id)}` : ""}
        </li>`
      : `<li class="cat-item" data-cat-item="${esc(r.id)}">
          <button class="cat-row" type="button" data-open-install="${esc(r.id)}">${inner}</button>
          ${dlSlot(r.id)}
        </li>`;
  }).join("");

  let catalogueBody = "";
  if (readers.length) {
    catalogueBody = multiSection
      ? catalogSections.map((s) => `<section class="cat-section" data-section="${esc(s.id)}">
          <header class="cat-section-head">
            <h2>${esc(s.title)}</h2>
            ${s.subtitle ? `<p class="cat-section-sub">${esc(s.subtitle)}</p>` : ""}
          </header>
          <ul class="cat-grid">${renderReaderItems(s.readers)}</ul>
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

  const sectionTabsHtml = multiSection
    ? `<nav class="cat-section-tabs" aria-label="Filter by section">
        <button class="cat-tab" type="button" data-section-filter="all" aria-pressed="true">All <span>${readers.length}</span></button>
        ${catalogSections.map((s) => `<button class="cat-tab" type="button" data-section-filter="${esc(s.id)}" aria-pressed="false">${esc(s.title)} <span>${s.readers.length}</span></button>`).join("")}
      </nav>`
    : "";

  root.innerHTML = `${renderTopbar({
    crumbs: [{ label: "Classics Reader" }],
  })}
  <div class="lib-shell">
    <aside class="lib-aside">
      <section class="lib-aside-block">
        <h2 class="lib-kicker">${ribbons.length ? "Continue reading" : "Reading desk"}</h2>
        ${readingAsideHtml}
      </section>

      <section class="lib-aside-block">
        <h2 class="lib-kicker">Jump to passage</h2>
        <form class="goto-line" id="lib-goto">
          <input type="search" id="lib-goto-input" autocomplete="off" spellcheck="false"
            placeholder="Aen. 1.157, Il. 1.1, Gen 3:1…" aria-label="Jump to citation" />
        </form>
      </section>

      <section class="lib-aside-block">
        <h2 class="lib-kicker">Library</h2>
        <div class="lib-stats">
          <div class="lib-stats-row">
            <span>Review queue</span>
            <a href="#/review">${info.dueReviewCount > 0 ? `${info.dueReviewCount} due` : "Open"}</a>
          </div>
          <div class="lib-stats-row">
            <span>Cached offline</span>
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
  </div>`;

  const unwireBar = wireTopbar({});
  document.getElementById("cat-storage")?.addEventListener("click", () => openStorageModal());

  // Section filter tabs
  root.querySelectorAll<HTMLButtonElement>("[data-section-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.sectionFilter!;
      root.querySelectorAll<HTMLButtonElement>("[data-section-filter]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn)),
      );
      root.querySelectorAll<HTMLElement>(".cat-section").forEach((sec) => {
        sec.hidden = target !== "all" && sec.dataset.section !== target;
      });
    });
  });

  // Inline citation jump across all catalog readers (flattened so longest abbreviation wins across readers).
  document.getElementById("lib-goto")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("lib-goto-input") as HTMLInputElement | null;
    const q = input?.value.trim() ?? "";
    if (!q || !catalog) return;
    const allWorks = catalog.readers.flatMap((reader) =>
      reader.works.map((w) => ({ readerId: reader.id, slug: w.slug, abbr: w.abbr, levels: w.levels })),
    );
    const res = resolveCite(q, allWorks);
    if (res) {
      const qs = res.cite ? `?cite=${encodeURIComponent(res.cite)}` : "";
      go(`#/${encodeURIComponent(res.work.readerId)}/read/${encodeURIComponent(res.work.slug)}${qs}`);
      return;
    }
    toast(`Citation “${q}” not recognized`);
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

      const ok = await installReaderPack(reader, cardProgress(slot));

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

/** Seamless auto-install screen when opening a deep link to an uncached reader. */
export async function renderAutoInstall(root: HTMLElement, readerId: string, targetHash: string): Promise<() => void> {
  const reader = findCatalogReader(readerId);
  if (!reader) {
    root.innerHTML = `${renderTopbar({ crumbs: [{ label: "Classics", href: "#/" }, { label: readerId }] })}
      <main class="folio">
        <div class="folio-head"><h1>Text unavailable</h1></div>
        <p class="muted">“${esc(readerId)}” is not installed locally and could not be found in the catalogue.</p>
        <p><a href="#/">Return to catalogue</a></p>
      </main>`;
    return wireTopbar({});
  }

  root.innerHTML = `${renderTopbar({ crumbs: [{ label: "Classics", href: "#/" }, { label: reader.shortName }] })}
    <main class="folio">
      <div class="folio-head">
        <h1>${esc(reader.name)}</h1>
        <p class="folio-sub">Fetching local pack (${formatBytes(wireSizeBytes(reader))})…</p>
      </div>
      <div class="cat-dl-bar"><span class="cat-dl-fill" id="auto-dl-fill" style="width:0%"></span></div>
      <p class="cat-dl-label" id="auto-dl-label">Connecting…</p>
    </main>`;
  const unwire = wireTopbar({});

  const fill = document.getElementById("auto-dl-fill");
  const label = document.getElementById("auto-dl-label");
  const ok = await installReaderPack(reader, (p) => {
    if (!fill || !label) return;
    const pct = p.total > 0 ? Math.min(100, Math.round((p.loaded / p.total) * 100)) : 0;
    fill.style.width = `${p.phase === "download" ? Math.round(pct * 0.75) : p.phase === "import" ? 95 : 85}%`;
    label.textContent = p.phase === "download"
      ? `Downloading ${p.file} (${formatBytes(p.loaded)} / ${formatBytes(p.total)})`
      : `Preparing ${p.file}…`;
  });

  if (ok) go(targetHash);
  else if (label) label.innerHTML = `Could not download pack. <a href="#/">Return to catalogue</a>`;
  return unwire;
}

/** Table of contents for a reader, matching the Library 2-zone editorial desk. */
export async function renderReaderContents(root: HTMLElement, readerId: string): Promise<() => void> {
  const packId = packIdForReader(readerId);
  const home = await db.call("getReaderHome", { readerId, packId });
  const hasVocabProgress = home.vocab.known + home.vocab.familiar + home.vocab.learning > 0;
  const [pack, coverage] = await Promise.all([
    loadLanguagePack(packId || home.langCode),
    hasVocabProgress ? db.call("getWorkCoverage", { readerId, includePassages: false }) : Promise.resolve([]),
  ]);
  const covBySlug = new Map(coverage.map((c) => [c.workSlug, c]));

  document.title = `${home.site.name} · Classics Reader`;
  const paletteWorks = home.works.map((w) => ({
    slug: w.slug,
    abbr: w.meta.abbr,
    title: w.meta.title,
    english: w.meta.english,
    levels: w.meta.levels,
  }));
  appState.paletteContext = { readerId, works: paletteWorks };

  const nonEmptyCollections = home.site.collections
    .map((col) => ({ col, works: home.works.filter((w) => w.meta.collection === col.id) }))
    .filter((g) => g.works.length > 0);

  const recentWorks = home.works
    .filter((w) => w.progress)
    .sort((a, b) => b.progress!.updatedAt - a.progress!.updatedAt)
    .slice(0, 3);

  const firstWork = home.works[0];
  const readingItems = recentWorks.length
    ? recentWorks.map((w) => ({
      title: compactWorkTitle(w.meta.title, w.meta.english),
      href: `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}?cite=${encodeURIComponent(w.progress!.lastCite)}`,
      right: `${w.progress!.lastCite} →`,
    }))
    : (firstWork
      ? [{
        title: compactWorkTitle(firstWork.meta.title, firstWork.meta.english),
        href: `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(firstWork.slug)}`,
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

  const sampleCite = firstWork
    ? formatCite(firstWork.meta, firstWork.meta.levels.map(() => "1").join("."))
    : "1.1";

  const collectionsNavHtml = nonEmptyCollections.length > 1
    ? `<section class="lib-aside-block">
        <h2 class="lib-kicker">Collections</h2>
        <ul class="toc-nav">
          ${nonEmptyCollections.map(({ col, works }) => `<li>
            <button type="button" class="toc-nav-btn" data-scroll-col="${esc(col.id)}">
              <span>${esc(col.title)}</span>
              <span class="ui-sans muted num">${works.length}</span>
            </button>
          </li>`).join("")}
        </ul>
      </section>`
    : "";

  const bookmarksAsideHtml = home.bookmarks.length
    ? `<section class="lib-aside-block">
        <h2 class="lib-kicker">Bookmarks</h2>
        <ul class="ribbon-list">
          ${home.bookmarks.slice(0, 8).map((b) => {
            const w = home.works.find((x) => x.slug === b.workSlug);
            const title = w ? compactWorkTitle(w.meta.title, w.meta.english) : b.workSlug;
            return `<li><a class="ribbon-link" href="#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(b.workSlug)}?cite=${encodeURIComponent(b.cite)}">
              <span class="ribbon-title">${esc(title)}</span>
              <span class="ribbon-cite">${esc(b.cite)} →</span>
            </a></li>`;
          }).join("")}
        </ul>
      </section>`
    : "";

  const renderWorkItems = (works: typeof home.works) => works.map((w) => {
    const cov = covBySlug.get(w.slug);
    const metaBits: string[] = [];
    if (w.progress) metaBits.push(`at ${w.progress.lastCite}`);
    if (hasVocabProgress && cov && cov.totalTokens > 0) metaBits.push(`${Math.round(cov.tokenCoverage * 100)}% known`);
    if (!metaBits.length) metaBits.push(`${w.rowCount} passages`);
    const href = w.progress
      ? `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}?cite=${encodeURIComponent(w.progress.lastCite)}`
      : `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}`;
    const subtitle = w.meta.english && w.meta.english !== w.meta.title ? w.meta.english : "";
    return `<li><a class="toc-row" href="${href}">
      <span class="toc-row-top">
        <span class="toc-title" title="${esc(w.meta.title)}"><bdi>${esc(w.meta.title)}</bdi></span>
        <span class="toc-meta">${esc(metaBits.join(" · "))}</span>
      </span>
      ${subtitle ? `<span class="toc-en" title="${esc(subtitle)}">${esc(subtitle)}</span>` : ""}
    </a></li>`;
  }).join("");

  const multiCol = nonEmptyCollections.length > 1;
  const isManuscriptReader = hasManuscript(readerId);
  const contentsMainHtml = nonEmptyCollections.map(({ col, works }) => {
    const canticaAttr = isManuscriptReader ? ` data-cantica="${esc(normalizeCantica(col.id))}"` : "";
    return `<section class="toc-section" id="toc-col-${esc(col.id)}"${canticaAttr}>
      <header class="lib-main-head${multiCol ? " toc-col-head" : ""}">
        <h2>${esc(multiCol ? col.title : "Contents")}</h2>
        <span class="ui-sans muted">${works.length} ${isManuscriptReader ? "canto" : "work"}${works.length === 1 ? "" : "s"}</span>
      </header>
      ${isManuscriptReader ? renderCanticaPlate(col.id, col.intro) : ""}
      <ul class="toc-list${works.length > 4 ? " toc-grid" : ""}">
        ${renderWorkItems(works)}
      </ul>
    </section>`;
  }).join("");

  root.innerHTML = `${renderTopbar({
    crumbs: [{ label: "Classics", href: "#/" }, { label: home.site.shortName }],
    readerId,
    pack,
  })}
  <div class="lib-shell is-reader">
    <aside class="lib-aside">
      <header class="lib-aside-block">
        <p class="lib-kicker">${esc(home.langName)}</p>
        <h1 class="reader-aside-title">${esc(home.site.name)}</h1>
        ${home.site.eyebrow ? `<p class="reader-aside-eyebrow">${esc(home.site.eyebrow)}</p>` : ""}
        ${home.site.lede ? `<p class="reader-aside-lede">${esc(home.site.lede)}</p>` : ""}
      </header>

      ${readingBlockHtml}

      <section class="lib-aside-block">
        <h2 class="lib-kicker">Jump to passage</h2>
        <form class="goto-line" id="reader-goto">
          <input type="search" id="reader-goto-input" autocomplete="off" spellcheck="false"
            placeholder="${esc(sampleCite)}…" aria-label="Jump to citation in ${esc(home.site.shortName)}" />
        </form>
      </section>

      ${collectionsNavHtml}
      ${bookmarksAsideHtml}

      <section class="lib-aside-block">
        <h2 class="lib-kicker">Edition</h2>
        <div class="lib-stats">
          <div class="lib-stats-row">
            <span>Works</span>
            <span class="num">${home.works.length.toLocaleString("en")}</span>
          </div>
          <div class="lib-stats-row">
            <span>Lemmas</span>
            <span class="num">${home.vocab.totalLemmas.toLocaleString("en")}</span>
          </div>
          ${hasVocabProgress
            ? `<div class="lib-stats-row">
                <span>Known or familiar</span>
                <span class="num">${(home.vocab.known + home.vocab.familiar).toLocaleString("en")}</span>
              </div>`
            : ""}
        </div>
      </section>
    </aside>

    <main class="lib-main">
      ${contentsMainHtml}
    </main>
  </div>`;

  // Scoped citation jump for this reader
  document.getElementById("reader-goto")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("reader-goto-input") as HTMLInputElement | null;
    const q = input?.value.trim() ?? "";
    if (!q) return;
    const res = resolveCite(q, paletteWorks);
    if (res) {
      const qs = res.cite ? `?cite=${encodeURIComponent(res.cite)}` : "";
      go(`#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(res.work.slug)}${qs}`);
      return;
    }
    toast(`Citation “${q}” not recognized`);
  });

  // Collection anchor smooth scroll (without altering hash router)
  root.querySelectorAll<HTMLButtonElement>("[data-scroll-col]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(`toc-col-${btn.dataset.scrollCol!}`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  return wireTopbar({ readerId, pack });
}
