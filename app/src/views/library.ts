// Library catalogue (2-zone editorial desk with seamless on-click install) and multi-work Reader Contents view.
import { resolveCite } from "../../../src/lib/cite";
import type { CatalogReader } from "../../../src/lib/pack-codec";
import { openStorageModal, renderTopbar, wireTopbar } from "../chrome";
import { db } from "../db.client";
import { loadLanguagePack } from "../packs";
import { esc, formatBytes } from "../render";
import {
  appState,
  findCatalogReader,
  go,
  installReaderPack,
  isReaderInstalled,
  packIdForReader,
  readerEntryHash,
  toast,
} from "../state";

function wireSizeBytes(reader: CatalogReader): number {
  const lang = appState.catalog?.languages[reader.pack];
  const langNeeded = lang && !appState.installedSet.has(lang.file) ? lang.zstBytes : 0;
  return reader.zstBytes + langNeeded;
}

/** Clean work summary avoiding mixed-script BiDi/italic collisions for RTL titles. */
function formatWorkSummary(reader: CatalogReader): string {
  const labelOf = (w: CatalogReader["works"][number]) => {
    const isNonLatin = /[\u0590-\u06FF\u4E00-\u9FFF]/u.test(w.title);
    if (isNonLatin && w.english) return w.english;
    return w.title;
  };
  if (reader.works.length <= 3) {
    return reader.works.map((w) => `<bdi>${esc(labelOf(w))}</bdi>`).join(", ");
  }
  const head = reader.works.slice(0, 2).map((w) => `<bdi>${esc(labelOf(w))}</bdi>`).join(", ");
  return `${head}, and ${reader.works.length - 2} more`;
}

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
          const title = w?.english && /[\u0590-\u06FF]/u.test(w.title) ? w.english : (w?.title ?? cat?.shortName ?? p.corpusId);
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

  // Group readers by language in a 2-column balanced shelf grid on wide screens.
  let catalogueBody = "";
  if (readers.length) {
    const byLang = new Map<string, CatalogReader[]>();
    for (const r of readers) {
      const list = byLang.get(r.language);
      if (list) list.push(r);
      else byLang.set(r.language, [r]);
    }
    catalogueBody = `<div class="cat-grid">${[...byLang.entries()].map(([langName, list]) => {
      const items = list.map((r) => {
        const installed = isReaderInstalled(r.id);
        const rightMeta = installed
          ? `<span class="cat-state">Offline</span>`
          : `<span>${formatBytes(wireSizeBytes(r))}</span>`;
        const facts = `${r.tokens.toLocaleString("en")} words · ${r.lemmas.toLocaleString("en")} lemmas`;
        const inner = `<span class="cat-title">${esc(r.name)}</span>
          <span class="cat-right">${rightMeta}</span>
          <span class="cat-works">${formatWorkSummary(r)}</span>
          <span class="cat-facts">${esc(facts)}</span>`;

        const quickLinks = installed && r.works.length > 1
          ? `<div class="cat-work-links">
              ${r.works.slice(0, 4).map((w) => {
                const label = /[\u0590-\u06FF]/u.test(w.title) && w.english ? w.english : w.title;
                return `<a href="#/${encodeURIComponent(r.id)}/read/${encodeURIComponent(w.slug)}">${esc(label)}</a>`;
              }).join("")}
              ${r.works.length > 4 ? `<a href="#/${encodeURIComponent(r.id)}">All ${r.works.length} works →</a>` : ""}
            </div>`
          : "";

        return installed
          ? `<li class="cat-item">
              <a class="cat-row" href="${readerEntryHash(r)}">${inner}</a>
              ${quickLinks}
            </li>`
          : `<li class="cat-item" data-cat-item="${esc(r.id)}">
              <button class="cat-row" type="button" data-open-install="${esc(r.id)}">${inner}</button>
              <div class="cat-dl-slot" data-dl-slot="${esc(r.id)}" hidden>
                <div class="cat-dl-bar"><span class="cat-dl-fill" style="width:0%"></span></div>
                <div class="cat-dl-label">Preparing…</div>
              </div>
            </li>`;
      }).join("");
      return `<section class="lang-group">
        <h2 class="lang-heading">${esc(langName)}</h2>
        <ul class="cat-list">${items}</ul>
      </section>`;
    }).join("")}</div>`;
  } else {
    const installedCorpora = info.installed.filter((p) => p.kind === "corpus");
    catalogueBody = installedCorpora.length
      ? `<section class="lang-group">
          <h2 class="lang-heading">Installed texts</h2>
          <ul class="cat-list">
            ${installedCorpora.map((p) => `<li class="cat-item">
              <a class="cat-row" href="#/${encodeURIComponent(p.packId)}">
                <span class="cat-title">${esc(p.packId)}</span>
                <span class="cat-right">${formatBytes(p.bytes)}</span>
                <span class="cat-works">Available offline</span>
              </a>
            </li>`).join("")}
          </ul>
        </section>`
      : `<p class="muted">Catalogue unavailable while offline and no texts are cached yet.</p>`;
  }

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
      ${catalogueBody}
    </main>
  </div>`;

  const unwireBar = wireTopbar({});
  document.getElementById("cat-storage")?.addEventListener("click", () => openStorageModal());

  // Inline citation jump across all catalog readers
  document.getElementById("lib-goto")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("lib-goto-input") as HTMLInputElement | null;
    const q = input?.value.trim() ?? "";
    if (!q || !catalog) return;
    for (const reader of catalog.readers) {
      const res = resolveCite(q, reader.works.map((w) => ({ slug: w.slug, abbr: w.abbr, levels: w.levels })));
      if (res) {
        const qs = res.cite ? `?cite=${encodeURIComponent(res.cite)}` : "";
        go(`#/${encodeURIComponent(reader.id)}/read/${encodeURIComponent(res.work.slug)}${qs}`);
        return;
      }
    }
    toast(`Citation “${q}” not recognized`);
  });

  // Seamless on-click install -> open directly to text
  root.querySelectorAll<HTMLButtonElement>("[data-open-install]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const readerId = btn.dataset.openInstall!;
      const reader = findCatalogReader(readerId);
      if (!reader) return;
      if (appState.activeInstallReader) {
        toast("Another text is currently downloading…");
        return;
      }
      const slot = root.querySelector<HTMLElement>(`[data-dl-slot="${CSS.escape(readerId)}"]`);
      const fill = slot?.querySelector<HTMLElement>(".cat-dl-fill");
      const label = slot?.querySelector<HTMLElement>(".cat-dl-label");
      if (slot) slot.hidden = false;
      btn.disabled = true;

      const ok = await installReaderPack(reader, (p) => {
        if (!fill || !label) return;
        const pct = p.total > 0 ? Math.min(100, Math.round((p.loaded / p.total) * 100)) : 0;
        fill.style.width = `${p.phase === "download" ? Math.round(pct * 0.72) : p.phase === "decompress" ? 80 : p.phase === "verify" ? 88 : p.phase === "import" ? 95 : 100}%`;
        label.textContent = p.phase === "download"
          ? `Downloading ${p.file} (${formatBytes(p.loaded)} / ${formatBytes(p.total)})`
          : p.phase === "decompress" ? `Decompressing ${p.file}…`
            : p.phase === "verify" ? `Verifying ${p.file}…`
              : p.phase === "import" ? `Saving to local storage…`
                : `Opening…`;
      });

      if (ok) {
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

/** Table of contents for a reader (mostly multi-work readers, or direct reader home). */
export async function renderReaderContents(root: HTMLElement, readerId: string): Promise<() => void> {
  const packId = packIdForReader(readerId);
  const [home, coverage] = await Promise.all([
    db.call("getReaderHome", { readerId, packId }),
    db.call("getWorkCoverage", { readerId }),
  ]);
  const pack = await loadLanguagePack(packId || home.langCode);
  const covBySlug = new Map(coverage.map((c) => [c.workSlug, c]));
  const hasVocabProgress = home.vocab.known + home.vocab.familiar + home.vocab.learning > 0;

  document.title = `${home.site.name} · Classics Reader`;
  appState.paletteContext = {
    readerId,
    works: home.works.map((w) => ({ slug: w.slug, abbr: w.meta.abbr, title: w.meta.title, english: w.meta.english, levels: w.meta.levels })),
  };

  const groupsHtml = home.site.collections.map((col) => {
    const colWorks = home.works.filter((w) => w.meta.collection === col.id);
    if (!colWorks.length) return "";
    const heading = home.site.collections.length > 1 ? `<h2>${esc(col.title)}</h2>` : "";
    const rows = colWorks.map((w) => {
      const cov = covBySlug.get(w.slug);
      const metaBits: string[] = [];
      if (w.progress) metaBits.push(`at ${w.progress.lastCite}`);
      if (hasVocabProgress && cov && cov.totalTokens > 0) metaBits.push(`${Math.round(cov.tokenCoverage * 100)}% known`);
      if (!metaBits.length) metaBits.push(`${w.rowCount} passages`);
      const href = w.progress
        ? `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}?cite=${encodeURIComponent(w.progress.lastCite)}`
        : `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(w.slug)}`;
      return `<li><a class="toc-row" href="${href}">
        <span class="toc-abbr">${esc(w.meta.abbr)}</span>
        <span><span class="toc-title"><bdi>${esc(w.meta.title)}</bdi></span>${w.meta.english && w.meta.english !== w.meta.title ? `<span class="toc-en">${esc(w.meta.english)}</span>` : ""}</span>
        <span class="toc-meta">${esc(metaBits.join(" · "))}</span>
      </a></li>`;
    }).join("");
    return `<section class="toc-section">${heading}<ul class="toc-list">${rows}</ul></section>`;
  }).join("");

  const bookmarksHtml = home.bookmarks.length
    ? `<section class="toc-section">
        <h2>Bookmarks</h2>
        <ul class="toc-list">
          ${home.bookmarks.slice(0, 12).map((b) => {
            const w = home.works.find((x) => x.slug === b.workSlug);
            return `<li><a class="toc-row" href="#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(b.workSlug)}?cite=${encodeURIComponent(b.cite)}">
              <span class="toc-abbr">${esc(w?.meta.abbr ?? b.workSlug)}</span>
              <span class="toc-title">${esc(w?.meta.title ?? b.workSlug)} ${esc(b.cite)}</span>
              <span class="toc-meta">${esc(b.label ?? "")}</span>
            </a></li>`;
          }).join("")}
        </ul>
      </section>`
    : "";

  const metaLine = [
    home.langName,
    `${home.vocab.totalLemmas.toLocaleString("en")} lemmas`,
    hasVocabProgress ? `${home.vocab.known + home.vocab.familiar} known` : "",
  ].filter(Boolean).join(" · ");

  root.innerHTML = `${renderTopbar({
    crumbs: [{ label: "Classics", href: "#/" }, { label: home.site.shortName }],
    readerId,
    pack,
  })}
  <main class="folio">
    <header class="folio-head">
      <h1>${esc(home.site.name)}</h1>
      ${home.site.lede ? `<p class="folio-sub">${esc(home.site.lede)}</p>` : ""}
      <p class="folio-meta">${esc(metaLine)}</p>
    </header>
    ${groupsHtml}
    ${bookmarksHtml}
  </main>`;

  return wireTopbar({ readerId, pack });
}
