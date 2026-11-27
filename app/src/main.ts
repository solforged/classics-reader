// Offline-first Classics Reader web shell.
// Runs 100% locally in the browser over SQLite WASM + OPFS (app/src/db.worker.ts).
import "./app.css";
import type { LanguagePack } from "../../src/lang/types";
import { formatCite, resolveCite, type CiteWork } from "../../src/lib/cite";
import { dictionaryHtmlFor } from "../../src/lib/entry-html";
import { parseMorph } from "../../src/lib/morph";
import type { CatalogReader, PackCatalog } from "../../src/lib/pack-codec";
import { db } from "./db.client";
import { activeDisplayScript, applyDisplayScript, loadLanguagePack, readOriginalText, setDisplayScript } from "./packs";
import type { AnalysisSummary, BootInfo, InstallProgress, InstalledPackRecord, WorkMetaData } from "./protocol";
import { esc, formatBytes, renderRowHtml, renderVocabStatusBar, renderWordPanelBody } from "./render";
import {
  buildFtsQuery,
  formatInterval,
  highlightSnippet,
  scheduleReview,
  VOCAB_NEW,
  type ReviewRating,
  type VocabStatus,
} from "./study";

const PACKS_BASE = (import.meta.env.VITE_PACKS_URL as string | undefined) ?? "/packs";
const root = document.getElementById("app")!;

let bootInfo!: BootInfo;
let catalog: PackCatalog | null = null;
let installedSet = new Set<string>();
let activeCleanup: (() => void) | null = null;
let activeInstallReader: string | null = null;

function toast(msg: string): void {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  document.body.append(el);
  setTimeout(() => el.remove(), 2000);
}

function toggleTheme(): void {
  const dark = document.documentElement.dataset.theme === "dark";
  if (dark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("theme", "dark");
  }
}

function syncInstalled(records: InstalledPackRecord[]): void {
  bootInfo = { ...bootInfo, installed: records };
  installedSet = new Set(records.map((r) => r.file));
}

function isReaderInstalled(readerId: string): boolean {
  return installedSet.has(`corpus-${readerId}.db`);
}

function findCatalogReader(readerId: string): CatalogReader | undefined {
  return catalog?.readers.find((r) => r.id === readerId);
}

function packIdForReader(readerId: string): string {
  const fromCatalog = findCatalogReader(readerId)?.pack;
  if (fromCatalog) return fromCatalog;
  // Offline fallback: if only one lang pack is installed, or infer from installed corpus metadata later.
  return bootInfo.installed.find((p) => p.kind === "lang")?.packId ?? "";
}

async function fetchCatalog(): Promise<PackCatalog | null> {
  try {
    const res = await fetch(`${PACKS_BASE.replace(/\/?$/, "/") }catalog.json`, { cache: "no-cache" });
    if (!res.ok) return null;
    const data = (await res.json()) as PackCatalog;
    localStorage.setItem("classics-catalog-cache", JSON.stringify(data));
    return data;
  } catch {
    try {
      const cached = localStorage.getItem("classics-catalog-cache");
      return cached ? (JSON.parse(cached) as PackCatalog) : null;
    } catch {
      return null;
    }
  }
}

function topbarHtml(options: {
  crumbs: { label: string; href?: string }[];
  readerId?: string;
  pack?: LanguagePack;
  dueCount?: number;
}): string {
  const crumbsHtml = options.crumbs.map((c, i) => {
    const sep = i > 0 ? '<span class="sep">›</span>' : "";
    const cls = i === 0 ? "library-link" : i === 1 ? "home-link" : "";
    const inner = c.href
      ? `<a class="${cls}" href="${c.href}">${esc(c.label)}</a>`
      : `<span class="here">${esc(c.label)}</span>`;
    return `${sep}<span class="crumb">${inner}</span>`;
  }).join("");

  const readerNav = options.readerId
    ? `<a href="#/${esc(options.readerId)}/lexicon">Lexicon</a>`
      + `<a href="#/${esc(options.readerId)}/search">Search</a>`
      + `<a href="#/${esc(options.readerId)}/study" class="wide-only">Study</a>`
    : "";

  const due = options.dueCount ?? bootInfo.dueReviewCount;
  const reviewLink = `<a href="#/review">Review${due > 0 ? ` <span class="due-badge">${due}</span>` : ""}</a>`;

  let scriptBtn = "";
  if (options.readerId && options.pack?.scripts?.length) {
    const cur = activeDisplayScript(options.readerId, options.pack);
    const nextLabel = cur ? (options.pack.scriptLabel ?? options.pack.name) : options.pack.scripts[0]!.label;
    scriptBtn = `<button class="script-toggle" type="button" id="script-toggle" title="Switch script">${esc(nextLabel)}</button>`;
  }

  return `<header class="topbar no-print">
    <div class="crumbs">${crumbsHtml}</div>
    <nav>
      ${readerNav}
      ${reviewLink}
      ${scriptBtn}
      <button class="icon-btn" type="button" id="theme-toggle" aria-label="Toggle dark mode" title="Toggle theme">◐</button>
    </nav>
  </header>`;
}

function wireTopbar(readerId?: string, pack?: LanguagePack, onScriptChange?: () => void): void {
  document.getElementById("theme-toggle")?.addEventListener("click", toggleTheme);
  document.getElementById("script-toggle")?.addEventListener("click", () => {
    if (!readerId || !pack?.scripts?.length) return;
    const cur = activeDisplayScript(readerId, pack);
    setDisplayScript(readerId, cur ? "" : pack.scripts[0]!.id);
    const btn = document.getElementById("script-toggle");
    if (btn) btn.textContent = cur ? pack.scripts[0]!.label : (pack.scriptLabel ?? pack.name);
    onScriptChange?.();
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Router

interface Route {
  path: string;
  params: URLSearchParams;
}

function parseHash(): Route {
  const raw = location.hash.replace(/^#/, "") || "/";
  const qIdx = raw.indexOf("?");
  const path = (qIdx >= 0 ? raw.slice(0, qIdx) : raw).replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(qIdx >= 0 ? raw.slice(qIdx + 1) : "");
  return { path, params };
}

function go(hash: string): void {
  if (location.hash === hash) void renderRoute();
  else location.hash = hash;
}

async function renderRoute(): Promise<void> {
  activeCleanup?.();
  activeCleanup = null;
  document.body.className = "";

  const { path, params } = parseHash();
  const segs = path.split("/").filter(Boolean).map(decodeURIComponent);

  try {
    if (!segs.length) {
      await renderLibrary();
      return;
    }
    if (segs[0] === "review") {
      await renderReview();
      return;
    }
    const readerId = segs[0]!;
    if (!isReaderInstalled(readerId)) {
      await renderNeedInstall(readerId, location.hash);
      return;
    }
    if (segs.length === 1) {
      await renderReaderHome(readerId);
      return;
    }
    if (segs[1] === "read" && segs[2]) {
      await renderWorkView(readerId, segs[2], params.get("cite") ?? undefined, params.get("w") ?? undefined);
      return;
    }
    if (segs[1] === "lexicon") {
      await renderLexicon(readerId, params.get("q") ?? "");
      return;
    }
    if (segs[1] === "lemma" && segs[2]) {
      await renderLemmaDetail(readerId, Number(segs[2]));
      return;
    }
    if (segs[1] === "search") {
      await renderSearch(readerId, params.get("q") ?? "");
      return;
    }
    if (segs[1] === "study") {
      await renderStudy(readerId, params.get("work") ?? undefined);
      return;
    }
    await renderLibrary();
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    root.innerHTML = `${topbarHtml({ crumbs: [{ label: "Classics Reader", href: "#/" }] })}
      <main class="page">
        <h1>Unable to open view</h1>
        <p class="prose-note">${esc(msg)}</p>
        <p><a class="btn" href="#/">Back to Library</a></p>
      </main>`;
    wireTopbar();
  }
}

// ---------------------------------------------------------------------------------------------------------------
// View 1: Library & Offline Pack Manager

async function renderLibrary(): Promise<void> {
  const latest = await db.call("boot");
  bootInfo = latest;
  syncInstalled(latest.installed);

  const readers = catalog?.readers ?? [];
  const languages = [...new Set(readers.map((r) => r.language))];
  const totalWorks = readers.reduce((n, r) => n + r.works.length, 0);
  const installedCount = bootInfo.installed.filter((p) => p.kind === "corpus").length;
  const installedBytes = bootInfo.installed.reduce((n, p) => n + p.bytes, 0);

  // Resume card from user.db progress
  let resumeHtml = "";
  const lp = bootInfo.latestProgress;
  if (lp && isReaderInstalled(lp.corpusId)) {
    const cr = findCatalogReader(lp.corpusId);
    const work = cr?.works.find((w) => w.slug === lp.workSlug);
    const where = work ? `${cr?.shortName ?? lp.corpusId} · ${formatCite(work, lp.lastCite)}` : `${lp.corpusId} · ${lp.workSlug} ${lp.lastCite}`;
    resumeHtml = `<a class="card" href="#/${esc(lp.corpusId)}/read/${esc(lp.workSlug)}?cite=${encodeURIComponent(lp.lastCite)}">
      <span class="card-title">Continue reading</span>
      <span class="eyebrow-muted">${esc(where)}</span>
      <span class="chev">›</span>
    </a>`;
  }

  const reviewHtml = bootInfo.dueReviewCount > 0
    ? `<a class="card" href="#/review">
        <span class="card-title">Review vocabulary</span>
        <span class="eyebrow-muted">${bootInfo.dueReviewCount} card${bootInfo.dueReviewCount === 1 ? "" : "s"} due</span>
        <span class="chev">›</span>
      </a>`
    : "";

  const shelvesHtml = readers.length
    ? languages.map((langName) => {
      const langReaders = readers.filter((r) => r.language === langName);
      const cards = langReaders.map((r) => {
        const langPack = catalog!.languages[r.pack]!;
        const installed = isReaderInstalled(r.id);
        const langInstalled = installedSet.has(langPack.file);
        const downloadSize = r.zstBytes + (langInstalled ? 0 : langPack.zstBytes);
        const extent = r.works.length === 1 ? r.works[0]!.title : `${r.works.length} works`;
        const actions = installed
          ? `<a class="btn primary" href="#/${esc(r.id)}">Open</a>
             <a class="btn" href="#/${esc(r.id)}/study">Study i+1</a>
             <button class="btn subtle" type="button" data-remove="${esc(r.id)}" data-pack="${esc(r.pack)}">Remove</button>`
          : `<button class="btn primary" type="button" data-install="${esc(r.id)}"${activeInstallReader ? " disabled" : ""}>
              Install (${formatBytes(downloadSize)})
             </button>`;
        const sizeNote = installed
          ? `Installed locally · ${formatBytes(r.bytes)} SQLite`
          : `${r.tokens.toLocaleString("en")} tokens · ${r.lemmas.toLocaleString("en")} lemmas`
            + (!langInstalled ? ` (+ ${formatBytes(langPack.zstBytes)} shared ${langPack.name} dict)` : "");
        return `<article class="card pack-card" data-reader-card="${esc(r.id)}">
          <h3>${esc(r.name)}</h3>
          <p class="on">${esc(r.eyebrow)}</p>
          <p>${esc(extent)}</p>
          <div class="pack-meta">${esc(sizeNote)}</div>
          <div class="pack-actions">${actions}</div>
          <div class="install-bar" data-progress-for="${esc(r.id)}" hidden>
            <div class="install-bar-track"><span class="install-bar-fill" style="width:0%"></span></div>
            <div class="install-bar-label"></div>
          </div>
        </article>`;
      }).join("");
      return `<section class="shelf"><p class="eyebrow section-label">${esc(langName)}</p>${cards}</section>`;
    }).join("")
    : `<div class="card">
        <h3>No pack catalog found at <code>${esc(PACKS_BASE)}/catalog.json</code></h3>
        <p>Build packs with <code>bun run pack</code> (after building reader data with <code>READER=machiavelli bun run data</code>), then reload.</p>
      </div>`;

  root.innerHTML = `${topbarHtml({ crumbs: [{ label: "Classics Reader" }] })}
    <main class="page wide">
      <header class="hero">
        <p class="eyebrow">${readers.length ? `${languages.length} language${languages.length === 1 ? "" : "s"} · ${totalWorks} works · ` : ""}${installedCount} installed offline</p>
        <h1>Classics Reader</h1>
        <p class="lede">
          Offline-first classical parallel-text library. Download compact SQLite packs once, then read, search, browse
          uncapped concordances, track known vocabulary, and review contextual passages locally.
        </p>
      </header>

      <div class="quick-cards">
        <form id="global-goto" class="card goto">
          <label class="card-title" for="global-goto-input">Go to</label>
          <input id="global-goto-input" type="search" autocomplete="off" spellcheck="false"
            placeholder="e.g. Pr. 1, Muq. 1.1.1, Vsp 45" title="Jump to a citation in any catalog work" />
        </form>
        ${resumeHtml}
        ${reviewHtml}
      </div>

      <section class="shelves">${shelvesHtml}</section>

      <footer class="app-foot">
        <span class="storage-pill">
          <span class="storage-dot${bootInfo.storageMode === "memory" ? " mem" : ""}"></span>
          SQLite ${esc(bootInfo.sqliteVersion)} · ${bootInfo.storageMode === "opfs" ? "OPFS persistent" : "In-memory session"}
          ${installedBytes > 0 ? ` · ${formatBytes(installedBytes)} stored` : ""}
        </span>
        <div class="backup-controls">
          <button class="btn subtle" type="button" id="export-user-db">Export user.db</button>
          <label class="btn subtle" for="import-user-db">Import user.db</label>
          <input id="import-user-db" type="file" accept=".db,.sqlite,.sqlite3" hidden />
        </div>
      </footer>
    </main>`;

  wireTopbar();

  // Global citation jump
  document.getElementById("global-goto")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("global-goto-input") as HTMLInputElement;
    const typed = input.value.trim();
    if (!typed || !catalog) return;
    const allWorks = catalog.readers.flatMap((r) => r.works.map((w) => ({ ...w, reader: r.id })));
    const found = resolveCite(typed, allWorks);
    if (found) {
      const qs = found.cite ? `?cite=${encodeURIComponent(found.cite)}` : "";
      go(`#/${found.work.reader}/read/${found.work.slug}${qs}`);
      return;
    }
    input.setCustomValidity(`No work matches "${typed}"`);
    input.reportValidity();
    setTimeout(() => input.setCustomValidity(""), 1500);
  });

  // Pack install handler
  const offProgress = db.onProgress((p: InstallProgress) => {
    if (!activeInstallReader) return;
    const box = root.querySelector<HTMLElement>(`[data-progress-for="${CSS.escape(activeInstallReader)}"]`);
    if (!box) return;
    box.hidden = false;
    const fill = box.querySelector<HTMLElement>(".install-bar-fill")!;
    const label = box.querySelector<HTMLElement>(".install-bar-label")!;
    const pct = p.total > 0 ? Math.min(100, Math.round((p.loaded / p.total) * 100)) : 0;
    fill.style.width = `${p.phase === "download" ? Math.round(pct * 0.75) : p.phase === "decompress" ? 82 : p.phase === "verify" ? 90 : p.phase === "import" ? 96 : 100}%`;
    label.textContent = p.phase === "download"
      ? `Downloading ${p.file} (${formatBytes(p.loaded)} / ${formatBytes(p.total)})…`
      : p.phase === "decompress" ? `Decompressing ${p.file}…`
        : p.phase === "verify" ? `Verifying SHA-256…`
          : p.phase === "import" ? `Saving ${p.file} to OPFS…`
            : `Installed ${p.file}`;
  });
  activeCleanup = offProgress;

  root.querySelectorAll<HTMLButtonElement>("[data-install]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const readerId = btn.dataset.install!;
      const reader = findCatalogReader(readerId);
      const language = reader && catalog?.languages[reader.pack];
      if (!reader || !language) return;
      activeInstallReader = readerId;
      btn.disabled = true;
      btn.textContent = "Installing…";
      try {
        const updated = await db.call("installReader", { reader, language, packsBaseUrl: PACKS_BASE });
        syncInstalled(updated);
        toast(`Installed ${reader.name}`);
      } catch (err) {
        toast(`Install failed: ${err instanceof Error ? err.message : String(err)}`);
      } finally {
        activeInstallReader = null;
        await renderLibrary();
      }
    });
  });

  root.querySelectorAll<HTMLButtonElement>("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const readerId = btn.dataset.remove!;
      const packId = btn.dataset.pack!;
      const updated = await db.call("removeReader", { readerId, packId });
      syncInstalled(updated);
      toast(`Removed ${readerId} pack (your vocabulary and progress stay in user.db)`);
      await renderLibrary();
    });
  });

  // Backup / restore user.db
  document.getElementById("export-user-db")?.addEventListener("click", async () => {
    const bytes = await db.call("exportUserDb");
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/x-sqlite3" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `classics-reader-user-${new Date().toISOString().slice(0, 10)}.db`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Exported user.db");
  });

  document.getElementById("import-user-db")?.addEventListener("change", async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const bytes = new Uint8Array(await file.arrayBuffer());
    bootInfo = await db.call("importUserDb", { bytes });
    syncInstalled(bootInfo.installed);
    toast("Imported user.db");
    await renderLibrary();
  });
}

async function renderNeedInstall(readerId: string, returnHash: string): Promise<void> {
  const reader = findCatalogReader(readerId);
  const language = reader && catalog?.languages[reader.pack];
  if (!reader || !language) {
    root.innerHTML = `${topbarHtml({ crumbs: [{ label: "Classics Reader", href: "#/" }] })}
      <main class="page">
        <h1>Reader “${esc(readerId)}” not available</h1>
        <p class="prose-note">This reader is not installed locally and was not found in the pack catalog.</p>
        <p><a class="btn primary" href="#/">Back to Library</a></p>
      </main>`;
    wireTopbar();
    return;
  }
  const needBytes = reader.zstBytes + (installedSet.has(language.file) ? 0 : language.zstBytes);
  root.innerHTML = `${topbarHtml({ crumbs: [{ label: "Classics Reader", href: "#/" }, { label: reader.shortName }] })}
    <main class="page">
      <p class="eyebrow">${esc(reader.language)}</p>
      <h1>${esc(reader.name)}</h1>
      <p class="prose-note">Install this reader’s offline SQLite pack (${formatBytes(needBytes)} download) to open it.</p>
      <div class="pack-actions">
        <button class="btn primary" type="button" id="install-now">Install & Open (${formatBytes(needBytes)})</button>
        <a class="btn" href="#/">Back to Library</a>
      </div>
      <div class="install-bar" id="need-progress" hidden>
        <div class="install-bar-track"><span class="install-bar-fill" style="width:0%"></span></div>
        <div class="install-bar-label"></div>
      </div>
    </main>`;
  wireTopbar();

  const off = db.onProgress((p) => {
    const box = document.getElementById("need-progress");
    if (!box) return;
    box.hidden = false;
    const pct = p.total > 0 ? Math.min(100, Math.round((p.loaded / p.total) * 100)) : 0;
    box.querySelector<HTMLElement>(".install-bar-fill")!.style.width = `${pct}%`;
    box.querySelector<HTMLElement>(".install-bar-label")!.textContent = `${p.phase}: ${p.file}`;
  });
  activeCleanup = off;

  document.getElementById("install-now")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    btn.disabled = true;
    btn.textContent = "Installing…";
    try {
      const updated = await db.call("installReader", { reader, language, packsBaseUrl: PACKS_BASE });
      syncInstalled(updated);
      go(returnHash);
    } catch (err) {
      btn.disabled = false;
      btn.textContent = "Retry install";
      toast(err instanceof Error ? err.message : String(err));
    }
  });
}

// ---------------------------------------------------------------------------------------------------------------
// View 2: Reader Home

async function renderReaderHome(readerId: string): Promise<void> {
  const packId = packIdForReader(readerId);
  const data = await db.call("getReaderHome", { readerId, packId });
  const pack = await loadLanguagePack(data.langCode);
  const { site, works, vocab, bookmarks } = data;
  const total = Math.max(1, vocab.totalLemmas);
  const pctKnown = ((vocab.known / total) * 100).toFixed(1);
  const pctFam = ((vocab.familiar / total) * 100).toFixed(1);
  const pctLearn = ((vocab.learning / total) * 100).toFixed(1);

  const groupsHtml = site.groups.map((groupName) => {
    const inGroup = works.filter((w) => w.meta.group === groupName);
    if (!inGroup.length) return "";
    const cards = inGroup.map((w) => {
      const pct = w.rowCount > 0 && w.progress ? Math.min(100, Math.round(((w.progress.furthestOrd + 1) / w.rowCount) * 100)) : 0;
      const href = w.progress
        ? `#/${esc(readerId)}/read/${esc(w.slug)}?cite=${encodeURIComponent(w.progress.lastCite)}`
        : `#/${esc(readerId)}/read/${esc(w.slug)}`;
      return `<a class="card work-card" href="${href}">
        <span class="abbr">${esc(w.meta.abbr)}</span>
        <h3>${esc(w.meta.title)}</h3>
        <span class="on">${esc(w.meta.english)}</span>
        <p>${esc(w.meta.summary)}</p>
        <div class="work-prog">
          <div class="pack-meta">${w.progress ? `At ${esc(formatCite(w.meta, w.progress.lastCite))} · ${pct}%` : `${w.rowCount} passages`}</div>
          ${pct > 0 ? `<div class="work-prog-track"><span class="work-prog-fill" style="width:${pct}%"></span></div>` : ""}
        </div>
      </a>`;
    }).join("");
    return `<section><p class="eyebrow section-label">${esc(groupName)}</p><div class="work-grid">${cards}</div></section>`;
  }).join("");

  const bmHtml = bookmarks.length
    ? `<section>
        <p class="eyebrow section-label">Bookmarks</p>
        <ul class="bookmarks-list">
          ${bookmarks.map((b) => {
            const w = works.find((x) => x.slug === b.workSlug);
            const label = w ? `${w.meta.title} (${formatCite(w.meta, b.cite)})` : `${b.workSlug} ${b.cite}`;
            return `<li><a href="#/${esc(readerId)}/read/${esc(b.workSlug)}?cite=${encodeURIComponent(b.cite)}">★ ${esc(label)}</a></li>`;
          }).join("")}
        </ul>
      </section>`
    : "";

  root.innerHTML = `${topbarHtml({
    crumbs: [{ label: "Library", href: "#/" }, { label: site.shortName }],
    readerId,
    pack,
  })}
    <main class="page wide">
      <header class="hero">
        <p class="eyebrow">${esc(site.eyebrow)}</p>
        <h1>${esc(site.name)}</h1>
        <p class="lede">${site.lede}</p>
      </header>

      <section class="card mastery-card">
        <div class="study-card-head">
          <span class="eyebrow">Vocabulary mastery · ${esc(data.langName)}</span>
          <div class="pack-actions">
            <a class="btn" href="#/${esc(readerId)}/study">Find i+1 passages</a>
            <a class="btn" href="#/${esc(readerId)}/lexicon">Browse lexicon</a>
          </div>
        </div>
        <div class="mastery-bar" title="Known / Familiar / Learning">
          <span class="mb-known" style="width:${pctKnown}%"></span>
          <span class="mb-familiar" style="width:${pctFam}%"></span>
          <span class="mb-learning" style="width:${pctLearn}%"></span>
        </div>
        <div class="mastery-stats">
          <span><strong>${vocab.known.toLocaleString("en")}</strong> known</span>
          <span><strong>${vocab.familiar.toLocaleString("en")}</strong> familiar</span>
          <span><strong>${vocab.learning.toLocaleString("en")}</strong> learning</span>
          <span><strong>${vocab.totalLemmas.toLocaleString("en")}</strong> unique lemmas in corpus</span>
        </div>
      </section>

      ${bmHtml}
      ${groupsHtml}

      <footer class="app-foot">
        <div class="prose-note">${site.credits}</div>
      </footer>
    </main>`;

  wireTopbar(readerId, pack, () => applyDisplayScript(root, readerId, pack));
  applyDisplayScript(root, readerId, pack);
}

// ---------------------------------------------------------------------------------------------------------------
// View 3: Work Reading View + Interactive Word Panel

const ROW_CHUNK = 80;

async function renderWorkView(readerId: string, slug: string, initialCite?: string, highlightSurface?: string): Promise<void> {
  const packId = packIdForReader(readerId);
  const meta: WorkMetaData = await db.call("getWorkMeta", { readerId, packId, slug });
  const pack = await loadLanguagePack(meta.langCode);
  const { site, work, works, activeSideIds, outline } = meta;

  const workIndex = works.findIndex((w) => w.slug === slug);
  const prevWork = works[workIndex - 1];
  const nextWork = works[workIndex + 1];
  const listed = work.levels.some((l) => l.list);
  const sides = site.sides.filter((s) => activeSideIds.includes(s.id));
  const views = sides.length > 1
    ? [{ id: sides[0]!.id, label: sides[0]!.label }, { id: "all", label: sides.length === 2 ? "Both" : "All" },
      ...sides.slice(1).map((s) => ({ id: s.id, label: s.label }))]
    : [];
  const viewCss = sides.map((s) => `.view-${s.id} .col:not([data-side="${s.id}"]){display:none}`).join("");

  const vocabStatuses: Record<number, VocabStatus> = { ...meta.vocabStatuses };
  const bookmarked = new Set(meta.bookmarkedCites);

  // Determine starting row ordinal (jump straight to requested cite or start at 0).
  let startOrd = 0;
  let targetCite = initialCite;
  if (initialCite) {
    const found = await db.call("findRowOrd", { readerId, slug, cite: initialCite });
    if (found) {
      startOrd = Math.max(0, found.ord - 4);
      targetCite = found.cite;
    }
  }

  let loadedStart = startOrd;
  let loadedEnd = startOrd;
  let loadingMore = false;
  const analysisCache = new Map<number, AnalysisSummary>();
  const shadeKey = "classics-shade-vocab";
  let shadeVocab = localStorage.getItem(shadeKey) !== "0";

  const siblings = works.filter((w) => w.collection === work.collection);
  const collectionTitle = site.collections.find((c) => c.id === work.collection)?.title ?? site.shortName;

  document.body.classList.add("reader", "view-all");
  root.innerHTML = `
    <style id="work-view-css">${viewCss}</style>
    ${topbarHtml({
      crumbs: [
        { label: "Library", href: "#/" },
        { label: site.shortName, href: `#/${esc(readerId)}` },
        { label: work.title },
      ],
      readerId,
      pack,
    })}
    <main class="work">
      <nav class="outline no-print" id="outline" popover aria-label="Outline">
        ${outline.length
          ? `<p class="outline-label">${esc(work.title)}</p>
             <ol class="outline-entries">
               ${outline.map((e) => `<li><a href="#" data-jump-cite="${esc(e.cite)}" data-jump-ord="${e.ord}"><span class="onum">${esc(e.num)}</span><span class="otext" lang="${esc(pack.code)}">${esc(e.text)}</span></a></li>`).join("")}
             </ol>`
          : ""}
        <p class="outline-label">${esc(collectionTitle)}</p>
        <ol class="outline-works">
          ${siblings.map((w) => `<li><a href="#/${esc(readerId)}/read/${esc(w.slug)}"${w.slug === slug ? ' aria-current="page"' : ""}>${esc(w.title)}</a></li>`).join("")}
        </ol>
      </nav>

      <header class="work-head page">
        <p class="eyebrow">${esc(collectionTitle)} · ${esc(work.abbr)}</p>
        <h1>${esc(work.title)}</h1>
        <p class="english">${esc(work.english)}</p>
        <p class="summary">${esc(work.summary)}</p>
        <dl class="sources">
          ${site.sides.map((s) => `<dt>${esc(s.label)}</dt><dd>${esc(work.sources[s.id] ?? "")}</dd>`).join("")}
        </dl>
        ${site.notes && work.intro?.length
          ? `<details class="intro"><summary>${esc(site.notes.introLabel)}</summary>${work.intro.map((p) => `<p>${p}</p>`).join("")}</details>`
          : ""}
      </header>

      <div class="toolbar no-print">
        <div class="toolbar-inner">
          <button class="btn outline-btn" type="button" popovertarget="outline">Outline</button>
          <form id="goto" class="goto">
            <label for="goto-input">${esc(work.levels.map((l) => l.name).join("."))}</label>
            <input id="goto-input" autocomplete="off" spellcheck="false" placeholder="${esc(work.levels.map((l) => (l.list ? "12" : "1")).join("."))}" />
          </form>
          ${views.length
            ? `<div class="segmented" role="group" aria-label="Columns">
                ${views.map((v) => `<button type="button" data-view="${esc(v.id)}" aria-pressed="${v.id === "all"}">${esc(v.label)}</button>`).join("")}
              </div>`
            : ""}
          <div class="toolbar-end">
            <button class="btn" type="button" id="shade-toggle" aria-pressed="${shadeVocab}" title="Highlight new and learning vocabulary">Vocab</button>
            <button class="btn" type="button" id="print-btn">Print</button>
          </div>
        </div>
      </div>

      <div class="chunk-loader" id="load-earlier" hidden>
        <button class="btn" type="button" id="load-earlier-btn">Load earlier passages</button>
      </div>
      <div class="text ${sides.length > 1 ? "" : "single"}${shadeVocab ? " shade-vocab" : ""}" id="text" style="--cols: ${sides.length}"${pack.dir ? ` dir="${pack.dir}"` : ""}></div>
      <div class="chunk-loader" id="load-more"></div>

      <nav class="position-bar no-print" aria-label="Position">
        ${prevWork ? `<a class="pb-work" href="#/${esc(readerId)}/read/${esc(prevWork.slug)}">‹ ${esc(prevWork.title)}</a>` : '<span class="pb-work"></span>'}
        <div class="pb-track" role="progressbar" aria-valuemin="0" aria-valuemax="100"><span class="pb-fill" id="pb-fill"></span></div>
        <span class="pb-stat" id="pb-stat">0 / ${meta.rowCount}</span>
        ${nextWork ? `<a class="pb-work" href="#/${esc(readerId)}/read/${esc(nextWork.slug)}">${esc(nextWork.title)} ›</a>` : '<span class="pb-work"></span>'}
      </nav>
    </main>

    <aside class="word-panel" id="word-panel" hidden aria-live="polite">
      <header>
        <button class="wp-back" type="button" id="wp-back" hidden title="Back to previous word">‹ <span></span></button>
        <h2 id="wp-title"></h2>
        <button class="icon-btn" type="button" id="wp-close" aria-label="Close panel">×</button>
      </header>
      <div id="wp-body"></div>
    </aside>`;

  const textEl = document.getElementById("text")!;
  const loadEarlierBox = document.getElementById("load-earlier")!;
  const loadMoreEl = document.getElementById("load-more")!;
  const pbFill = document.getElementById("pb-fill")!;
  const pbStat = document.getElementById("pb-stat")!;
  const panel = document.getElementById("word-panel")!;
  const wpTitle = document.getElementById("wp-title")!;
  const wpBody = document.getElementById("wp-body")!;
  const wpBack = document.getElementById("wp-back") as HTMLButtonElement;

  const cleanups: (() => void)[] = [];
  activeCleanup = () => {
    for (const fn of cleanups) fn();
  };

  wireTopbar(readerId, pack, () => {
    applyDisplayScript(textEl, readerId, pack);
    applyDisplayScript(panel, readerId, pack);
    const outEl = document.getElementById("outline");
    if (outEl) applyDisplayScript(outEl, readerId, pack);
  });

  // View toggle
  const viewKey = `${readerId}-view`;
  const viewButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-view]")];
  const viewIds = viewButtons.map((b) => b.dataset.view!);
  const setView = (view: string) => {
    for (const v of viewIds) document.body.classList.remove(`view-${v}`);
    document.body.classList.add(`view-${view}`);
    document.body.classList.toggle("view-single", view !== "all");
    for (const b of viewButtons) b.setAttribute("aria-pressed", String(b.dataset.view === view));
    localStorage.setItem(viewKey, view);
  };
  if (viewIds.length) {
    const saved = localStorage.getItem(viewKey);
    setView(saved && viewIds.includes(saved) ? saved : "all");
    for (const b of viewButtons) b.addEventListener("click", () => setView(b.dataset.view!));
  }

  document.getElementById("shade-toggle")?.addEventListener("click", (e) => {
    shadeVocab = !shadeVocab;
    localStorage.setItem(shadeKey, shadeVocab ? "1" : "0");
    (e.currentTarget as HTMLButtonElement).setAttribute("aria-pressed", String(shadeVocab));
    textEl.classList.toggle("shade-vocab", shadeVocab);
  });
  document.getElementById("print-btn")?.addEventListener("click", () => window.print());

  // Progress observer
  let progressTimer: ReturnType<typeof setTimeout> | undefined;
  const rowObserver = new IntersectionObserver(
    (entries) => {
      const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!top) return;
      const el = top.target as HTMLElement;
      const ord = Number(el.dataset.ord ?? 0);
      const cite = el.dataset.cite ?? "";
      const pct = meta.rowCount > 0 ? Math.min(100, Math.round(((ord + 1) / meta.rowCount) * 100)) : 0;
      pbFill.style.width = `${pct}%`;
      pbStat.textContent = `${cite} · ${pct}%`;

      // Highlight current outline item
      const outlineLinks = [...root.querySelectorAll<HTMLAnchorElement>(".outline-entries a")];
      let currentIdx = -1;
      outlineLinks.forEach((a, i) => {
        if (Number(a.dataset.jumpOrd) <= ord) currentIdx = i;
      });
      outlineLinks.forEach((a, i) => (i === currentIdx ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));

      clearTimeout(progressTimer);
      progressTimer = setTimeout(() => {
        void db.call("saveProgress", { corpusId: readerId, workSlug: slug, cite, ord });
      }, 600);
    },
    { rootMargin: "-15% 0px -75% 0px" },
  );
  cleanups.push(() => {
    clearTimeout(progressTimer);
    rowObserver.disconnect();
  });

  function renderChunkIntoDom(rowsHtml: string, position: "append" | "prepend"): void {
    const temp = document.createElement("div");
    temp.innerHTML = rowsHtml;
    const nodes = [...temp.children] as HTMLElement[];
    for (const node of nodes) {
      applyDisplayScript(node, readerId, pack);
      rowObserver.observe(node);
    }
    if (position === "append") textEl.append(...nodes);
    else textEl.prepend(...nodes);
  }

  async function appendNextChunk(): Promise<void> {
    if (loadingMore || loadedEnd >= meta.rowCount) return;
    loadingMore = true;
    loadMoreEl.textContent = "Loading passages…";
    try {
      const chunk = await db.call("getWorkRows", { readerId, slug, startOrd: loadedEnd, limit: ROW_CHUNK });
      for (const [id, an] of Object.entries(chunk.analyses)) analysisCache.set(Number(id), an);
      const html = chunk.rows.map((r) =>
        renderRowHtml(r, site, pack, activeSideIds, chunk.analyses, vocabStatuses, bookmarked.has(r.cite), listed),
      ).join("");
      renderChunkIntoDom(html, "append");
      loadedEnd += chunk.rows.length;
      loadEarlierBox.hidden = loadedStart <= 0;
      loadMoreEl.textContent = loadedEnd < meta.rowCount
        ? `Loaded ${loadedEnd - loadedStart} of ${meta.rowCount} passages`
        : "";
    } finally {
      loadingMore = false;
    }
  }

  async function prependEarlierChunk(): Promise<void> {
    if (loadingMore || loadedStart <= 0) return;
    loadingMore = true;
    const prevHeight = document.documentElement.scrollHeight;
    const nextStart = Math.max(0, loadedStart - ROW_CHUNK);
    const count = loadedStart - nextStart;
    try {
      const chunk = await db.call("getWorkRows", { readerId, slug, startOrd: nextStart, limit: count });
      for (const [id, an] of Object.entries(chunk.analyses)) analysisCache.set(Number(id), an);
      const html = chunk.rows.map((r) =>
        renderRowHtml(r, site, pack, activeSideIds, chunk.analyses, vocabStatuses, bookmarked.has(r.cite), listed),
      ).join("");
      renderChunkIntoDom(html, "prepend");
      loadedStart = nextStart;
      loadEarlierBox.hidden = loadedStart <= 0;
      // Preserve viewport position after prepending rows above.
      const delta = document.documentElement.scrollHeight - prevHeight;
      if (delta > 0) window.scrollBy(0, delta);
    } finally {
      loadingMore = false;
    }
  }

  async function jumpToCite(cite: string, surfaceToSelect?: string): Promise<boolean> {
    const existing = textEl.querySelector<HTMLElement>(`.row[data-cite="${CSS.escape(cite)}"]`);
    if (existing) {
      existing.scrollIntoView({ block: "start" });
      existing.classList.add("flash");
      setTimeout(() => existing.classList.remove("flash"), 1600);
      if (surfaceToSelect) {
        const hit = [...existing.querySelectorAll<HTMLElement>(".w")].find((w) => readOriginalText(w) === surfaceToSelect);
        if (hit) void showWord(hit, false, false);
      }
      return true;
    }
    const found = await db.call("findRowOrd", { readerId, slug, cite });
    if (!found) return false;
    // Reload window around target ordinal.
    rowObserver.disconnect();
    textEl.innerHTML = "";
    loadedStart = Math.max(0, found.ord - 4);
    loadedEnd = loadedStart;
    await appendNextChunk();
    const rowEl = textEl.querySelector<HTMLElement>(`.row[data-cite="${CSS.escape(found.cite)}"]`);
    if (rowEl) {
      // Check if user requested a specific verse line inside the row.
      const lastPart = cite.split(".").pop();
      const lineEl = lastPart ? rowEl.querySelector<HTMLElement>(`.l[data-n="${CSS.escape(lastPart)}"]`) : null;
      const target = lineEl ?? rowEl;
      target.scrollIntoView({ block: lineEl ? "center" : "start" });
      target.classList.add("flash");
      setTimeout(() => target.classList.remove("flash"), 1600);
      if (surfaceToSelect) {
        const hit = [...target.querySelectorAll<HTMLElement>(".w")].find((w) => readOriginalText(w) === surfaceToSelect);
        if (hit) void showWord(hit, false, false);
      }
    }
    return true;
  }

  // Initial chunk load
  await appendNextChunk();
  const outlineEl = document.getElementById("outline");
  if (outlineEl) applyDisplayScript(outlineEl, readerId, pack);
  if (targetCite) {
    void jumpToCite(initialCite ?? targetCite, highlightSurface);
  }

  // Auto-load next chunks on scroll
  const moreObserver = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) void appendNextChunk();
  }, { rootMargin: "400px" });
  moreObserver.observe(loadMoreEl);
  cleanups.push(() => moreObserver.disconnect());

  document.getElementById("load-earlier-btn")?.addEventListener("click", () => void prependEarlierChunk());

  // Outline jumps
  outlineEl?.addEventListener("click", (e) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-jump-cite]");
    if (!link) return;
    e.preventDefault();
    if (outlineEl.matches(":popover-open")) outlineEl.hidePopover();
    void jumpToCite(link.dataset.jumpCite!);
  });

  // Go-to box (local work -> other works in reader -> other works in catalog -> search)
  document.getElementById("goto")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("goto-input") as HTMLInputElement;
    const typed = input.value.trim();
    if (!typed) return;
    const normalized = typed.replace(/\s*[\s,:]\s*/g, ".");
    if (await jumpToCite(normalized)) return;
    const localWorks: CiteWork[] = works.map((w) => ({ slug: w.slug, abbr: w.abbr, levels: w.levels }));
    const inReader = resolveCite(typed, localWorks);
    if (inReader) {
      if (inReader.work.slug === slug) {
        if (!inReader.cite || (await jumpToCite(inReader.cite))) return;
      } else {
        go(`#/${readerId}/read/${inReader.work.slug}${inReader.cite ? `?cite=${encodeURIComponent(inReader.cite)}` : ""}`);
        return;
      }
    }
    if (catalog) {
      const elsewhere = resolveCite(
        typed,
        catalog.readers.filter((r) => r.id !== readerId).flatMap((r) => r.works.map((w) => ({ ...w, reader: r.id }))),
      );
      if (elsewhere) {
        go(`#/${elsewhere.work.reader}/read/${elsewhere.work.slug}${elsewhere.cite ? `?cite=${encodeURIComponent(elsewhere.cite)}` : ""}`);
        return;
      }
    }
    if (/\p{L}{2,}/u.test(typed)) {
      go(`#/${readerId}/search?q=${encodeURIComponent(typed)}`);
      return;
    }
    input.setCustomValidity(`No passage ${typed}`);
    input.reportValidity();
    setTimeout(() => input.setCustomValidity(""), 1500);
  });

  // ------------------------------------------------------------------ Word Panel
  let selectedEl: HTMLElement | null = null;
  const wordHistory: HTMLElement[] = [];

  function syncBackBtn(): void {
    const prev = wordHistory.at(-1);
    wpBack.hidden = !prev;
    if (!prev) return;
    const span = wpBack.querySelector("span")!;
    span.textContent = readOriginalText(prev);
    span.setAttribute("lang", pack.code);
    applyDisplayScript(wpBack, readerId, pack);
  }

  function closePanel(): void {
    panel.hidden = true;
    document.body.classList.remove("panel-open");
    selectedEl?.classList.remove("sel");
    selectedEl = null;
    wordHistory.length = 0;
    syncBackBtn();
  }

  document.getElementById("wp-close")?.addEventListener("click", closePanel);
  wpBack.addEventListener("click", () => {
    const prev = wordHistory.pop();
    if (prev && prev.isConnected) void showWord(prev, true, false);
    else syncBackBtn();
  });

  function updateDomLemmaStatus(lemmaId: number, status: VocabStatus): void {
    vocabStatuses[lemmaId] = status;
    // Update every visible token referencing this lemmaId.
    textEl.querySelectorAll<HTMLElement>(`.w[data-l~="${lemmaId}"]`).forEach((w) => {
      const ids = (w.dataset.l ?? "").split(" ").filter(Boolean).map(Number);
      let worst: VocabStatus = status;
      for (const id of ids) {
        const s = vocabStatuses[id] ?? VOCAB_NEW;
        if (s < worst) worst = s;
      }
      w.dataset.s = String(worst);
    });
  }

  async function showWord(el: HTMLElement, fromHistory = false, recordLookup = true): Promise<void> {
    if (!fromHistory && !panel.hidden && selectedEl && selectedEl !== el) {
      if (wordHistory.at(-1) !== selectedEl) wordHistory.push(selectedEl);
      if (wordHistory.length > 30) wordHistory.shift();
    }
    syncBackBtn();
    selectedEl?.classList.remove("sel");
    selectedEl = el;
    el.classList.add("sel");

    const rowEl = el.closest<HTMLElement>(".row")!;
    const cite = rowEl.dataset.cite!;
    const tokIdx = Number(el.dataset.t ?? 0);
    const analysisIds = (el.dataset.a ?? "").split(" ").filter(Boolean).map(Number);
    const word = readOriginalText(el);

    wpTitle.textContent = word;
    wpTitle.setAttribute("lang", pack.code);
    applyDisplayScript(wpTitle, readerId, pack);
    wpBody.innerHTML = '<p class="wp-empty">Looking up…</p>';
    panel.hidden = false;
    document.body.classList.add("panel-open");

    const result = await db.call("lookupWord", {
      readerId,
      packId,
      workSlug: slug,
      cite,
      tokIdx,
      analysisIds,
      recordLookup,
    });
    if (selectedEl !== el) return;

    wpBody.innerHTML = renderWordPanelBody({
      readerId,
      workSlug: slug,
      cite,
      tokIdx,
      word,
      site,
      pack,
      analyses: result.analyses,
      dicts: result.dicts,
      partDicts: result.partDicts,
      paradigms: result.paradigms,
      vocab: result.vocab,
      cards: result.cards,
    });
    applyDisplayScript(wpBody, readerId, pack);
  }

  // Word panel interactive actions (status pills + Save sentence to review)
  wpBody.addEventListener("click", async (e) => {
    const target = e.target as HTMLElement;
    const pill = target.closest<HTMLButtonElement>("[data-set-status]");
    if (pill) {
      const group = pill.closest<HTMLElement>(".vocab-pills")!;
      const status = Number(pill.dataset.setStatus) as VocabStatus;
      const lemmaId = Number(group.dataset.lemmaId);
      await db.call("setVocabStatus", {
        lang: group.dataset.lang!,
        lemma: group.dataset.lemma!,
        homograph: group.dataset.homograph ?? "",
        status,
      });
      group.querySelectorAll<HTMLButtonElement>("[data-set-status]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === pill)),
      );
      updateDomLemmaStatus(lemmaId, status);
      return;
    }

    const saveBtn = target.closest<HTMLButtonElement>("[data-save-card]");
    if (saveBtn) {
      const lemma = saveBtn.dataset.lemma!;
      const homograph = saveBtn.dataset.homograph ?? "";
      const morphUd = saveBtn.dataset.morph || null;
      const cite = saveBtn.dataset.cite!;
      const tokIdx = Number(saveBtn.dataset.tok ?? 0);
      await db.call("saveCard", {
        lang: pack.code,
        lemma,
        homograph,
        corpusId: readerId,
        workSlug: slug,
        cite,
        tokIdx,
        morphUd,
      });
      bootInfo.dueReviewCount++;
      saveBtn.classList.add("is-saved");
      saveBtn.textContent = "✓ Saved to review";
      toast(`Saved “${lemma}” at ${formatCite(work, cite)} to review deck`);
    }
  });

  // Reading text clicks (word, note, bookmark, citation link)
  textEl.addEventListener("click", async (e) => {
    const target = e.target as HTMLElement;
    const w = target.closest<HTMLElement>(".w");
    if (w) {
      void showWord(w);
      return;
    }
    const noteBtn = target.closest<HTMLElement>(".note-btn");
    if (noteBtn) {
      const html = await db.call("getNote", { readerId, workSlug: slug, key: noteBtn.dataset.note! });
      if (!panel.hidden && selectedEl) {
        wordHistory.push(selectedEl);
        syncBackBtn();
      }
      selectedEl?.classList.remove("sel");
      selectedEl = null;
      wpTitle.textContent = "Translator’s note";
      wpTitle.removeAttribute("lang");
      wpBody.innerHTML = `<div class="wp-note">${html}</div><p class="props">${esc(site.notes?.credit ?? "")}</p>`;
      panel.hidden = false;
      document.body.classList.add("panel-open");
      return;
    }
    const bmBtn = target.closest<HTMLButtonElement>("[data-bm]");
    if (bmBtn) {
      const cite = bmBtn.dataset.bm!;
      const saved = await db.call("toggleBookmark", { corpusId: readerId, workSlug: slug, cite });
      if (saved) bookmarked.add(cite);
      else bookmarked.delete(cite);
      bmBtn.classList.toggle("is-saved", saved);
      bmBtn.textContent = saved ? "★" : "☆";
      bmBtn.setAttribute("aria-pressed", String(saved));
      toast(saved ? `Bookmarked ${formatCite(work, cite)}` : `Removed bookmark`);
      return;
    }
    const citeLink = target.closest<HTMLAnchorElement>("[data-cite-copy]");
    if (citeLink) {
      e.preventDefault();
      const cite = citeLink.dataset.citeCopy!;
      const url = `${location.origin}${location.pathname}#/${readerId}/read/${slug}?cite=${encodeURIComponent(cite)}`;
      history.replaceState(null, "", `#/${readerId}/read/${slug}?cite=${encodeURIComponent(cite)}`);
      navigator.clipboard?.writeText(url).then(
        () => toast(`Copied link to ${formatCite(work, cite)}`),
        () => toast(formatCite(work, cite)),
      );
    }
  });

  // Keyboard shortcuts while reading (Escape closes panel; 0/1/2/3 marks first lemma status when panel is open)
  const onKeydown = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === "Escape" && !panel.hidden) {
      closePanel();
      return;
    }
    if (!panel.hidden && ["0", "1", "2", "3"].includes(e.key)) {
      const firstPill = wpBody.querySelector<HTMLButtonElement>(`.vocab-pills [data-set-status="${e.key}"]`);
      firstPill?.click();
    }
  };
  document.addEventListener("keydown", onKeydown);
  cleanups.push(() => document.removeEventListener("keydown", onKeydown));
}

// ---------------------------------------------------------------------------------------------------------------
// View 4: Lexicon

async function renderLexicon(readerId: string, initialQuery: string): Promise<void> {
  const packId = packIdForReader(readerId);
  const home = await db.call("getReaderHome", { readerId, packId });
  const pack = await loadLanguagePack(home.langCode);
  const { site } = home;

  let query = initialQuery;
  let sort: "freq" | "alpha" = "freq";
  let statusFilter: "all" | "new" | "learning" | "familiar" | "known" = "all";
  let offset = 0;
  const LIMIT = 100;

  root.innerHTML = `${topbarHtml({
    crumbs: [
      { label: "Library", href: "#/" },
      { label: site.shortName, href: `#/${esc(readerId)}` },
      { label: "Lexicon" },
    ],
    readerId,
    pack,
  })}
    <main class="page">
      <p class="eyebrow">Lexicon</p>
      <h1>${esc(home.langName)} lexicon</h1>
      <p class="prose-note" id="lex-summary"></p>
      <div class="controls">
        <input type="search" id="lex-filter" value="${esc(initialQuery)}" placeholder="Filter lemmas or glosses…" autocomplete="off" />
        <div class="segmented" role="group" aria-label="Sort">
          <button type="button" data-sort="freq" aria-pressed="true">By frequency</button>
          <button type="button" data-sort="alpha" aria-pressed="false">A–Z</button>
        </div>
        <div class="segmented" role="group" aria-label="Status">
          <button type="button" data-status="all" aria-pressed="true">All</button>
          <button type="button" data-status="new" aria-pressed="false">New</button>
          <button type="button" data-status="learning" aria-pressed="false">Learning</button>
          <button type="button" data-status="familiar" aria-pressed="false">Familiar</button>
          <button type="button" data-status="known" aria-pressed="false">Known</button>
        </div>
      </div>
      <table class="lex">
        <thead><tr><th>Lemma</th><th>Class</th><th>Gloss</th><th class="n">Count</th></tr></thead>
        <tbody id="lex-body"></tbody>
      </table>
      <div class="chunk-loader" id="lex-more"></div>
    </main>`;

  wireTopbar(readerId, pack, () => applyDisplayScript(root, readerId, pack));

  const tbody = document.getElementById("lex-body")!;
  const summaryEl = document.getElementById("lex-summary")!;
  const moreEl = document.getElementById("lex-more")!;
  const filterInput = document.getElementById("lex-filter") as HTMLInputElement;

  async function loadPage(reset: boolean): Promise<void> {
    if (reset) {
      offset = 0;
      tbody.innerHTML = "";
    }
    const page = await db.call("getLexicon", {
      readerId,
      packId,
      query,
      sort,
      statusFilter,
      offset,
      limit: LIMIT,
    });
    summaryEl.innerHTML = `${page.filtered.toLocaleString("en")} of ${page.total.toLocaleString("en")} entries · `
      + `${page.totalOccurrences.toLocaleString("en")} occurrences. ${site.countNote}`;
    const html = page.rows.map((r) => `<tr>
      <td><span class="sdot sdot-${r.status}" title="Status"></span><a href="#/${esc(readerId)}/lemma/${r.id}" lang="${esc(pack.code)}">${esc(r.lemma)}</a></td>
      <td class="pos">${esc(pack.describeMorph(r.morph).pos)}</td>
      <td class="gloss">${esc(r.gloss)}</td>
      <td class="n">${r.count.toLocaleString("en")}</td>
    </tr>`).join("");
    tbody.insertAdjacentHTML("beforeend", html);
    applyDisplayScript(tbody, readerId, pack);
    offset += page.rows.length;
    if (offset < page.filtered) {
      moreEl.innerHTML = `<button class="btn" type="button" id="lex-more-btn">Load more (${(page.filtered - offset).toLocaleString("en")} remaining)</button>`;
      document.getElementById("lex-more-btn")?.addEventListener("click", () => void loadPage(false));
    } else {
      moreEl.innerHTML = "";
    }
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  filterInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = filterInput.value;
      void loadPage(true);
    }, 140);
  });
  root.querySelectorAll<HTMLButtonElement>("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sort = btn.dataset.sort as "freq" | "alpha";
      root.querySelectorAll("[data-sort]").forEach((o) => o.setAttribute("aria-pressed", String(o === btn)));
      void loadPage(true);
    });
  });
  root.querySelectorAll<HTMLButtonElement>("[data-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      statusFilter = btn.dataset.status as typeof statusFilter;
      root.querySelectorAll("[data-status]").forEach((o) => o.setAttribute("aria-pressed", String(o === btn)));
      void loadPage(true);
    });
  });

  await loadPage(true);
}

// ---------------------------------------------------------------------------------------------------------------
// View 5: Lemma & Uncapped Concordance

async function renderLemmaDetail(readerId: string, lemmaId: number): Promise<void> {
  const packId = packIdForReader(readerId);
  const PAGE = 50;
  const detail = await db.call("getLemmaDetail", { readerId, packId, lemmaId, concOffset: 0, concLimit: PAGE });
  const pack = await loadLanguagePack(detail.langCode);
  const { site, lemma, vocab, dict, partDicts, paradigms, byWork, totalPostings } = detail;
  const pos = pack.describeMorph(lemma.morph).pos;
  const partsMap = new Map(Object.entries(partDicts).map(([k, v]) => [k, v ?? undefined]));

  const tableSet = pack.tables;
  const tableKind = tableSet?.kind(lemma.morph, lemma.lemma);
  const tables = tableSet
    ? paradigms.filter((t) => (lemma.classes.length ? t.kind === tableKind : t.lemma === lemma.lemma || t.kind === tableKind))
    : [];

  const renderConcItems = (hits: typeof detail.concordance) => hits.map((h) => {
    const citeStr = formatCite({ slug: h.workSlug, abbr: h.workAbbr, levels: h.workLevels }, h.excerpt.cite);
    const href = `#/${esc(readerId)}/read/${esc(h.workSlug)}?cite=${encodeURIComponent(h.excerpt.cite)}&w=${encodeURIComponent(h.excerpt.match)}`;
    return `<li>
      <a class="ref" href="${href}">${esc(citeStr)}</a>
      <span lang="${esc(pack.code)}">${esc(h.excerpt.before)}<mark>${esc(h.excerpt.match)}</mark>${esc(h.excerpt.after)}</span>
      ${h.probable ? '<span class="tag">probable</span>' : ""}
    </li>`;
  }).join("");

  root.innerHTML = `${topbarHtml({
    crumbs: [
      { label: "Library", href: "#/" },
      { label: site.shortName, href: `#/${esc(readerId)}` },
      { label: "Lexicon", href: `#/${esc(readerId)}/lexicon` },
      { label: lemma.lemma },
    ],
    readerId,
    pack,
  })}
    <main class="page lemma-page">
      <p class="eyebrow">Lemma</p>
      <h1 lang="${esc(pack.code)}">${esc(lemma.lemma)}</h1>
      <p class="meta">
        <i>${esc(pos)}</i>${lemma.gloss ? ` · ${esc(lemma.gloss)}` : ""} · ${lemma.count.toLocaleString("en")} occurrence${lemma.count === 1 ? "" : "s"}
        ${vocab.lookups > 0 ? ` · looked up ${vocab.lookups}×` : ""}
      </p>
      ${renderVocabStatusBar(pack.code, lemma.lemma, lemma.homograph, lemma.id, vocab.status)}

      <section class="dict">
        ${dictionaryHtmlFor(pack, dict ?? undefined, {
          lemma: lemma.lemma,
          morph: lemma.morph,
          parts: partsMap,
          fullTitles: true,
          properNoun: parseMorph(lemma.morph).upos === "PROPN",
        })}
      </section>

      ${tableSet && tables.length
        ? tables.map((t, i) => `<section><h2>${tableSet.heading(t.kind)}</h2>${tableSet.html(t, { id: `lemma-para-${i}` })}</section>`).join("")
        : ""}

      <section>
        <h2>Frequency by work</h2>
        <ul class="freq">
          ${byWork.map((w) => `<li><a href="#/${esc(readerId)}/read/${esc(w.slug)}">${esc(w.title)}</a> <span>${w.count.toLocaleString("en")}</span></li>`).join("")}
        </ul>
      </section>

      <section>
        <h2>Concordance (${totalPostings.toLocaleString("en")} total — uncapped)</h2>
        <ol class="conc" id="conc-list">${renderConcItems(detail.concordance)}</ol>
        <div class="chunk-loader" id="conc-more"></div>
      </section>
    </main>`;

  wireTopbar(readerId, pack, () => applyDisplayScript(root, readerId, pack));
  applyDisplayScript(root, readerId, pack);

  // Status bar handler
  root.querySelector<HTMLElement>(".vocab-pills")?.addEventListener("click", async (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-set-status]");
    if (!btn) return;
    const status = Number(btn.dataset.setStatus) as VocabStatus;
    await db.call("setVocabStatus", { lang: pack.code, lemma: lemma.lemma, homograph: lemma.homograph, status });
    root.querySelectorAll<HTMLButtonElement>(".vocab-pills [data-set-status]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === btn)),
    );
  });

  // Uncapped concordance pagination
  let loaded = detail.concordance.length;
  const concList = document.getElementById("conc-list")!;
  const concMore = document.getElementById("conc-more")!;
  const renderMoreBtn = () => {
    if (loaded >= totalPostings) {
      concMore.innerHTML = "";
      return;
    }
    concMore.innerHTML = `<button class="btn" type="button" id="conc-more-btn">Load more (${(totalPostings - loaded).toLocaleString("en")} remaining)</button>`;
    document.getElementById("conc-more-btn")?.addEventListener("click", async () => {
      const next = await db.call("getLemmaDetail", { readerId, packId, lemmaId, concOffset: loaded, concLimit: PAGE });
      concList.insertAdjacentHTML("beforeend", renderConcItems(next.concordance));
      applyDisplayScript(concList, readerId, pack);
      loaded += next.concordance.length;
      renderMoreBtn();
    });
  };
  renderMoreBtn();
}

// ---------------------------------------------------------------------------------------------------------------
// View 6: Instant FTS5 Full-Text Search

async function renderSearch(readerId: string, initialQuery: string): Promise<void> {
  const packId = packIdForReader(readerId);
  const home = await db.call("getReaderHome", { readerId, packId });
  const pack = await loadLanguagePack(home.langCode);
  const { site } = home;

  let sideFilter: "all" | "src" | "tr" = "all";
  let collFilter = "all";

  root.innerHTML = `${topbarHtml({
    crumbs: [
      { label: "Library", href: "#/" },
      { label: site.shortName, href: `#/${esc(readerId)}` },
      { label: "Search" },
    ],
    readerId,
    pack,
  })}
    <main class="page">
      <p class="eyebrow">Search · ${home.ftsIncluded ? "SQLite FTS5" : "Local scan"}</p>
      <h1>Search ${esc(site.corpus)}</h1>
      <p class="prose-note">${site.searchHint} Put a phrase in quotes.</p>
      <form id="search-form" role="search">
        <input type="search" id="search-q" value="${esc(initialQuery)}" placeholder="${esc(site.searchPlaceholder)}" autocomplete="off" />
        <div class="controls">
          <div class="segmented" role="group" aria-label="Language">
            <button type="button" data-side="all" aria-pressed="true">All</button>
            <button type="button" data-side="src" aria-pressed="false">${esc(home.langName)}</button>
            <button type="button" data-side="tr" aria-pressed="false">Translation</button>
          </div>
          ${site.collections.length > 1
            ? `<div class="segmented" role="group" aria-label="Collection">
                <button type="button" data-coll="all" aria-pressed="true">All works</button>
                ${site.collections.map((c) => `<button type="button" data-coll="${esc(c.id)}" aria-pressed="false">${esc(c.title)}</button>`).join("")}
              </div>`
            : ""}
        </div>
      </form>
      <p id="search-status" class="prose-note"></p>
      <ol id="search-results" class="search-results"></ol>
    </main>`;

  wireTopbar(readerId, pack, () => applyDisplayScript(root, readerId, pack));

  const qInput = document.getElementById("search-q") as HTMLInputElement;
  const statusEl = document.getElementById("search-status")!;
  const resultsEl = document.getElementById("search-results")!;

  async function runSearch(): Promise<void> {
    const raw = qInput.value.trim();
    if (!raw) {
      statusEl.textContent = "";
      resultsEl.innerHTML = "";
      return;
    }
    const t0 = performance.now();
    const col = sideFilter === "all" ? undefined : sideFilter;
    const parsed = buildFtsQuery(raw, pack.searchKey, pack.searchContext, col);
    if (!parsed.terms.length) {
      statusEl.textContent = "";
      resultsEl.innerHTML = "";
      return;
    }
    const res = await db.call("searchCorpus", {
      readerId,
      ftsQuery: parsed.ftsQuery,
      rawTerms: parsed.terms,
      sideFilter,
      collection: collFilter,
      limit: 200,
    });
    const ms = (performance.now() - t0).toFixed(1);
    statusEl.textContent = res.total
      ? `${res.total.toLocaleString("en")} passage${res.total === 1 ? "" : "s"}${res.total > res.hits.length ? ` (showing first ${res.hits.length})` : ""} · ${ms} ms`
      : `No passages found · ${ms} ms`;

    const trTerms = raw.toLowerCase().split(/\s+/).map((w) => w.replace(/^["“]+|["”]+$/g, "")).filter(Boolean);
    resultsEl.innerHTML = res.hits.map((h) => {
      const href = `#/${esc(readerId)}/read/${esc(h.workSlug)}?cite=${encodeURIComponent(h.cite)}`;
      const srcHtml = sideFilter !== "tr"
        ? `<p class="source" lang="${esc(pack.code)}"${pack.dir ? ` dir="${pack.dir}"` : ""}>${highlightSnippet(h.srcText, parsed.terms, pack)}</p>`
        : "";
      const trHtml = sideFilter !== "src" && h.trText
        ? `<p class="translation">${highlightSnippet(h.trText, trTerms)}</p>`
        : "";
      return `<li><a class="ref" href="${href}">${esc(h.workTitle)} <span>${esc(h.cite)}</span></a>${srcHtml}${trHtml}</li>`;
    }).join("");
    applyDisplayScript(resultsEl, readerId, pack);
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  qInput.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => void runSearch(), 120);
  });
  document.getElementById("search-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    void runSearch();
  });
  root.querySelectorAll<HTMLButtonElement>("[data-side]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sideFilter = btn.dataset.side as typeof sideFilter;
      root.querySelectorAll("[data-side]").forEach((o) => o.setAttribute("aria-pressed", String(o === btn)));
      void runSearch();
    });
  });
  root.querySelectorAll<HTMLButtonElement>("[data-coll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      collFilter = btn.dataset.coll!;
      root.querySelectorAll("[data-coll]").forEach((o) => o.setAttribute("aria-pressed", String(o === btn)));
      void runSearch();
    });
  });

  if (initialQuery) void runSearch();
  qInput.focus();
}

// ---------------------------------------------------------------------------------------------------------------
// View 7: Study — i+1 Passage Recommender

async function renderStudy(readerId: string, initialWorkSlug?: string): Promise<void> {
  const packId = packIdForReader(readerId);
  const home = await db.call("getReaderHome", { readerId, packId });
  const pack = await loadLanguagePack(home.langCode);
  const { site, works, vocab } = home;
  let workSlug = initialWorkSlug ?? "";

  root.innerHTML = `${topbarHtml({
    crumbs: [
      { label: "Library", href: "#/" },
      { label: site.shortName, href: `#/${esc(readerId)}` },
      { label: "Study (i+1)" },
    ],
    readerId,
    pack,
  })}
    <main class="page">
      <p class="eyebrow">Comprehensible input</p>
      <h1>Recommended passages</h1>
      <p class="prose-note">
        ${vocab.known + vocab.familiar > 0
          ? `Ranked against your ${(vocab.known + vocab.familiar).toLocaleString("en")} known/familiar ${esc(home.langName)} lemmas to surface passages with 1–3 new words.`
          : `You haven’t marked known words yet, so these are starter passages built from the highest-frequency vocabulary in ${esc(site.corpus)}. Click words while reading to mark them Known or Familiar.`}
      </p>
      <div class="controls">
        <label for="study-work" class="eyebrow-muted">Scope</label>
        <select id="study-work" class="btn">
          <option value="">All works in ${esc(site.shortName)}</option>
          ${works.map((w) => `<option value="${esc(w.slug)}"${w.slug === workSlug ? " selected" : ""}>${esc(w.meta.title)}</option>`).join("")}
        </select>
      </div>
      <div id="study-list" class="study-list"><p class="prose-note">Scanning passages…</p></div>
    </main>`;

  wireTopbar(readerId, pack, () => applyDisplayScript(root, readerId, pack));

  const listEl = document.getElementById("study-list")!;
  async function loadPassages(): Promise<void> {
    const t0 = performance.now();
    const hits = await db.call("getStudyPassages", {
      readerId,
      packId,
      workSlug: workSlug || undefined,
      limit: 25,
    });
    const ms = (performance.now() - t0).toFixed(1);
    if (!hits.length) {
      listEl.innerHTML = '<p class="prose-note">No passages matched.</p>';
      return;
    }
    listEl.innerHTML = `<p class="pack-meta">Scanned corpus in ${ms} ms · showing top ${hits.length} passages</p>`
      + hits.map((h) => {
        const citeStr = formatCite({ slug: h.workSlug, abbr: h.workAbbr, levels: h.workLevels }, h.cite);
        const pct = Math.round(h.coverage * 100);
        const unkCount = h.totalLemmas - h.knownLemmas;
        const badge = vocab.known + vocab.familiar > 0
          ? `${pct}% known · ${unkCount} new`
          : `${h.totalLemmas} unique words`;
        const chips = h.unknownLemmas.map((u) =>
          `<a class="uchip" href="#/${esc(readerId)}/lemma/${u.id}"><span lang="${esc(pack.code)}">${esc(u.lemma)}</span>${u.gloss ? ` <span>· ${esc(u.gloss)}</span>` : ""}</a>`,
        ).join("");
        return `<article class="card">
          <div class="study-card-head">
            <a href="#/${esc(readerId)}/read/${esc(h.workSlug)}?cite=${encodeURIComponent(h.cite)}"><strong>${esc(h.workTitle)}</strong> · ${esc(citeStr)}</a>
            <span class="coverage-pill">${esc(badge)}</span>
          </div>
          <p lang="${esc(pack.code)}"${pack.dir ? ` dir="${pack.dir}"` : ""}>${esc(h.srcPreview)}</p>
          ${h.trPreview ? `<p class="prose-note">${esc(h.trPreview)}</p>` : ""}
          ${chips ? `<div class="unknown-chips">${chips}</div>` : ""}
        </article>`;
      }).join("");
    applyDisplayScript(listEl, readerId, pack);
  }

  document.getElementById("study-work")?.addEventListener("change", (e) => {
    workSlug = (e.target as HTMLSelectElement).value;
    void loadPassages();
  });
  await loadPassages();
}

// ---------------------------------------------------------------------------------------------------------------
// View 8: Contextual Spaced Repetition Review

async function renderReview(): Promise<void> {
  const queue = await db.call("getDueReviews", { limit: 30 });
  bootInfo.dueReviewCount = queue.length;
  let idx = 0;
  let revealed = false;

  const cleanups: (() => void)[] = [];
  activeCleanup = () => {
    for (const fn of cleanups) fn();
  };

  async function renderCurrent(): Promise<void> {
    const item = queue[idx];
    if (!item) {
      root.innerHTML = `${topbarHtml({ crumbs: [{ label: "Library", href: "#/" }, { label: "Review" }], dueCount: 0 })}
        <main class="page review-shell">
          <p class="eyebrow">Spaced repetition</p>
          <h1>All caught up</h1>
          <p class="prose-note">
            No cards are due right now. While reading any work, click a word and choose
            <strong>+ Save sentence to review</strong> to build your personal contextual review deck.
          </p>
          <p><a class="btn primary" href="#/">Back to Library</a></p>
        </main>`;
      wireTopbar();
      return;
    }

    const pack = await loadLanguagePack(item.langCode);
    const morphDesc = item.card.morphUd ? pack.describeMorph(item.card.morphUd) : null;
    const prevState = {
      stability: item.vocab.stability,
      difficulty: item.vocab.difficulty,
      dueAt: item.vocab.dueAt,
      updatedAt: item.vocab.updatedAt,
      status: item.vocab.status,
    };
    const previews: Record<ReviewRating, string> = {
      1: formatInterval(scheduleReview(prevState, 1).intervalDays),
      2: formatInterval(scheduleReview(prevState, 2).intervalDays),
      3: formatInterval(scheduleReview(prevState, 3).intervalDays),
      4: formatInterval(scheduleReview(prevState, 4).intervalDays),
    };

    root.innerHTML = `${topbarHtml({
      crumbs: [{ label: "Library", href: "#/" }, { label: "Review" }],
      dueCount: queue.length - idx,
    })}
      <main class="page review-shell">
        <div class="study-card-head">
          <p class="eyebrow">${esc(item.langName)} · Card ${idx + 1} of ${queue.length}</p>
          <a class="pack-meta" href="#/${esc(item.card.corpusId)}/read/${esc(item.card.workSlug)}?cite=${encodeURIComponent(item.card.cite)}&w=${encodeURIComponent(item.excerpt.match)}">${esc(item.workTitle)} ${esc(item.excerpt.cite)} ›</a>
        </div>
        <article class="card review-card">
          <p class="review-sentence" lang="${esc(item.langCode)}"${item.langDir ? ` dir="${item.langDir}"` : ""}>
            ${esc(item.excerpt.before)}<mark>${esc(item.excerpt.match)}</mark>${esc(item.excerpt.after)}
          </p>
          ${!revealed
            ? `<div class="pack-actions">
                <button class="btn primary" type="button" id="reveal-btn">Show answer (Space)</button>
                <button class="btn subtle" type="button" id="delete-card-btn">Remove card</button>
              </div>`
            : `<div class="review-answer">
                <div><strong class="lemma" lang="${esc(item.langCode)}">${esc(item.card.lemma)}</strong>${morphDesc ? ` <span class="pos">${esc(morphDesc.pos)}</span>` : ""}</div>
                ${morphDesc?.form ? `<p class="prose-note">${esc(morphDesc.form)}</p>` : ""}
                ${item.gloss ? `<p><strong>Gloss:</strong> ${esc(item.gloss)}</p>` : ""}
                ${item.translation ? `<p class="prose-note">${esc(item.translation)}</p>` : ""}
                <div class="review-ratings">
                  <button class="btn rate-1" type="button" data-rate="1">Again<small>${previews[1]}</small></button>
                  <button class="btn rate-2" type="button" data-rate="2">Hard<small>${previews[2]}</small></button>
                  <button class="btn rate-3" type="button" data-rate="3">Good<small>${previews[3]}</small></button>
                  <button class="btn rate-4" type="button" data-rate="4">Easy<small>${previews[4]}</small></button>
                </div>
              </div>`}
        </article>
      </main>`;

    wireTopbar();
    document.getElementById("reveal-btn")?.addEventListener("click", () => {
      revealed = true;
      void renderCurrent();
    });
    document.getElementById("delete-card-btn")?.addEventListener("click", async () => {
      await db.call("deleteCard", { cardId: item.card.id });
      queue.splice(idx, 1);
      bootInfo.dueReviewCount = Math.max(0, queue.length - idx);
      revealed = false;
      void renderCurrent();
    });
    root.querySelectorAll<HTMLButtonElement>("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const rating = Number(btn.dataset.rate) as ReviewRating;
        await db.call("submitReview", {
          lang: item.card.lang,
          lemma: item.card.lemma,
          homograph: item.card.homograph,
          rating,
        });
        idx++;
        bootInfo.dueReviewCount = Math.max(0, queue.length - idx);
        revealed = false;
        void renderCurrent();
      });
    });
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (!revealed && (e.code === "Space" || e.key === "Enter")) {
      e.preventDefault();
      document.getElementById("reveal-btn")?.click();
    } else if (revealed && ["1", "2", "3", "4"].includes(e.key)) {
      root.querySelector<HTMLButtonElement>(`[data-rate="${e.key}"]`)?.click();
    }
  };
  document.addEventListener("keydown", onKey);
  cleanups.push(() => document.removeEventListener("keydown", onKey));

  await renderCurrent();
}

// ---------------------------------------------------------------------------------------------------------------
// Boot

async function main(): Promise<void> {
  if ("serviceWorker" in navigator && !import.meta.env.DEV) {
    navigator.serviceWorker.register("./sw.js").catch(() => undefined);
  }
  const [info, cat] = await Promise.all([db.call("boot"), fetchCatalog()]);
  bootInfo = info;
  catalog = cat;
  syncInstalled(info.installed);
  window.addEventListener("hashchange", () => void renderRoute());
  await renderRoute();
}

void main();
