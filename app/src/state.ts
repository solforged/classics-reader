// Shared application state, preferences, catalog/pack management, and navigation helpers.
import { hydrateCatalogWorks, type CatalogCollection, type CatalogReader, type PackCatalog } from "../../src/lib/pack-codec";
import { READERS, type ReaderId } from "../../src/sites/registry";
import { authorsFor, type Person } from "./authors";
import { db } from "./db.client";
import { hasCollectionEditions } from "./manuscript";
import type { BootInfo, InstallProgress, InstalledPackRecord } from "./protocol";

export const PACKS_BASE = (import.meta.env.VITE_PACKS_URL as string | undefined) ?? "/packs";

export type ReadingMode = "parallel" | "veil" | "source";
export type Theme = "light" | "sepia" | "dark";
export type FontSize = "sm" | "md" | "lg" | "xl";
export type LineHeight = "tight" | "normal" | "loose";

export interface PaletteContext {
  readerId?: string;
  workSlug?: string;
  works?: readonly { slug: string; abbr: string; title: string; english: string; levels: readonly { name: string; list?: boolean; opening?: boolean }[] }[];
  onJumpWorkCite?: (cite: string) => void;
  onToggleMode?: (mode: ReadingMode) => void;
  onToggleMarks?: () => void;
  onToggleOutline?: () => void;
  onToggleScript?: () => void;
  /** Opens the Highlight form picker; only present while the bar has one. */
  onOpenHighlight?: () => void;
  scriptNextLabel?: string;
}

export const appState = {
  bootInfo: null as unknown as BootInfo,
  catalog: null as PackCatalog | null,
  /** Settles once the network catalog has been adopted or failed; true when it replaced `catalog`. */
  catalogSettled: Promise.resolve(false) as Promise<boolean>,
  installedSet: new Set<string>(),
  activeInstallReader: null as string | null,
  paletteContext: {} as PaletteContext,
  renderRoute: (() => {}) as () => Promise<void> | void,
};

export function syncInstalled(records: InstalledPackRecord[]): void {
  appState.bootInfo = { ...appState.bootInfo, installed: records };
  appState.installedSet = new Set(records.map((r) => r.file));
}

export function getInstalledPack(file: string): InstalledPackRecord | undefined {
  return appState.bootInfo?.installed.find((p) => p.file === file);
}

export function isReaderInstalled(readerId: string): boolean {
  return appState.installedSet.has(`corpus-${readerId}.db`);
}

export function isStorageLocked(): boolean {
  return appState.bootInfo?.storageReason === "locked";
}

/**
 * What a downloaded text is to the reader: "Offline" when OPFS keeps it across visits, only "Downloaded" when
 * this window holds it in memory until it closes.
 */
export function savedLabel(): "Offline" | "Downloaded" {
  return appState.bootInfo?.storageMode === "memory" ? "Downloaded" : "Offline";
}

/**
 * Asks the browser to exempt OPFS (packs and user.db) from eviction. Chromium and Safari decide silently;
 * Firefox asks once and remembers the answer.
 */
export function requestPersistentStorage(): void {
  if (appState.bootInfo.storageMode !== "opfs") return;
  void navigator.storage.persisted().then((persisted) => persisted || navigator.storage.persist());
}

export function isCollectionInstalled(readerId: string, collectionId: string): boolean {
  const rec = getInstalledPack(`corpus-${readerId}.db`);
  if (!rec) return false;
  // Legacy monolithic corpus DBs have no `collections` map and include all collections.
  if (!rec.collections) return true;
  return Object.hasOwn(rec.collections, collectionId);
}

export function findCatalogReader(readerId: string): CatalogReader | undefined {
  return appState.catalog?.readers.find((r) => r.id === readerId);
}

export interface Crumb {
  label: string;
  href?: string;
}

/** The language dictionary is shared across the readers that use it. */
export function downloadBytes(reader: CatalogReader, collection?: CatalogCollection): number {
  const language = appState.catalog?.languages[reader.pack];
  return (collection ?? reader).zstBytes + (language && !appState.installedSet.has(language.file) ? language.zstBytes : 0);
}

/** The crumbs above any reader-scoped page; the reader's own crumb follows. */
export function libraryCrumbs(): Crumb[] {
  return [{ label: "Library", href: "#/" }];
}

export function findCollectionForWork(reader: CatalogReader | undefined, workSlug: string): CatalogCollection | undefined {
  return reader?.collections?.find((c) => c.works.some((w) => w.slug === workSlug));
}

/**
 * A reader in more collections than this (or with multiple collections totaling more than MAX_WORKS_ON_ONE_PAGE works)
 * opens on an index of them, and each has a page of its own; so does a reader whose collections wear editions of their
 * own (one page wears one).
 */
const MAX_COLLECTIONS_ON_ONE_PAGE = 5;
const MAX_WORKS_ON_ONE_PAGE = 40;

export function hasCollectionPages(reader: CatalogReader | undefined): boolean {
  const cols = reader?.collections;
  const count = cols?.length ?? 0;
  if (!count) return false;
  if (count > MAX_COLLECTIONS_ON_ONE_PAGE || hasCollectionEditions(reader?.id)) return true;
  if (count === 1) return false;
  const totalWorks = reader?.works?.length || cols!.reduce((sum, c) => sum + c.works.length, 0);
  return totalWorks > MAX_WORKS_ON_ONE_PAGE;
}

/** A collection's own page: its contents, downloads and progress. */
export function collectionHash(readerId: string, collectionId: string): string {
  return `#/${encodeURIComponent(readerId)}/${encodeURIComponent(collectionId)}`;
}

export function workHash(readerId: string, slug: string, cite?: string): string {
  return `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(slug)}${cite ? `?cite=${encodeURIComponent(cite)}` : ""}`;
}

export function isWorkInstalled(readerId: string, workSlug: string): boolean {
  if (!isReaderInstalled(readerId)) return false;
  const reader = findCatalogReader(readerId);
  if (!reader?.collections?.length) return true;
  const col = findCollectionForWork(reader, workSlug);
  return col ? isCollectionInstalled(readerId, col.id) : true;
}

/**
 * Bytes to download to update one installed collection (plus its language pack if stale).
 * Returns 0 when the collection is not installed or is current.
 */
export function collectionUpdateBytes(reader: CatalogReader, col: CatalogCollection): number {
  const rec = getInstalledPack(reader.file);
  if (!rec) return 0;
  const cols = rec.collections;
  if (cols && !Object.hasOwn(cols, col.id)) return 0;
  const installedSha = cols ? cols[col.id] : "";
  const colStale = Boolean(col.sha256 && installedSha !== col.sha256);
  const language = appState.catalog?.languages[reader.pack];
  const langRec = language ? getInstalledPack(language.file) : undefined;
  const langStale = Boolean(language?.sha256 && langRec?.sha256 && langRec.sha256 !== language.sha256);
  return (colStale ? col.zstBytes : 0) + (langStale ? language!.zstBytes : 0);
}

/**
 * What updating an installed reader would download: its corpus pack (or stale installed collections)
 * and its language pack when the catalogue lists a different build from the one installed.
 */
export function readerUpdateBytes(reader: CatalogReader): number {
  const rec = getInstalledPack(reader.file);
  if (!rec) return 0;
  const language = appState.catalog?.languages[reader.pack];
  const langRec = language ? getInstalledPack(language.file) : undefined;
  const langStale = Boolean(language?.sha256 && langRec?.sha256 && langRec.sha256 !== language.sha256);

  if (reader.collections?.length) {
    let bytes = 0;
    for (const col of reader.collections) {
      if (rec.collections && !Object.hasOwn(rec.collections, col.id)) continue;
      const installedSha = rec.collections ? rec.collections[col.id] : "";
      if (col.sha256 && installedSha !== col.sha256) bytes += col.zstBytes;
    }
    return bytes + (langStale ? language!.zstBytes : 0);
  }

  const corpusStale = Boolean(reader.sha256 && rec.sha256 && rec.sha256 !== reader.sha256);
  return (corpusStale ? reader.zstBytes : 0) + (langStale ? language!.zstBytes : 0);
}

export function packIdForReader(readerId: string): string {
  const fromCatalog = findCatalogReader(readerId)?.pack;
  if (fromCatalog) return fromCatalog;
  if (Object.hasOwn(READERS, readerId)) return READERS[readerId as ReaderId].pack;
  return "";
}

const CATALOG_CACHE_KEY = "classics-catalog-cache";

/**
 * Returns the catalog saved by the last successful fetch (null if none) and a promise of the
 * network copy. `fresh` resolves to null when the fetch fails or returns the saved text unchanged,
 * so callers can paint from `cached` at once and adopt `fresh` only when it differs.
 */
export function loadCatalog(): { cached: PackCatalog | null; fresh: Promise<PackCatalog | null> } {
  let cachedText: string | null = null;
  let cached: PackCatalog | null = null;
  try {
    const text = localStorage.getItem(CATALOG_CACHE_KEY);
    if (text) {
      cached = hydrateCatalogWorks(JSON.parse(text) as PackCatalog);
      cachedText = text;
    }
  } catch {
    cached = null;
  }
  const fresh = (async (): Promise<PackCatalog | null> => {
    try {
      const res = await fetch(`${PACKS_BASE.replace(/\/?$/, "/")}catalog.json`, { cache: "no-cache" });
      if (!res.ok) return null;
      const text = await res.text();
      if (text === cachedText) return null;
      const data = hydrateCatalogWorks(JSON.parse(text) as PackCatalog);
      try {
        localStorage.setItem(CATALOG_CACHE_KEY, text);
      } catch {
        // Quota exceeded: still use the fresh catalog this session.
      }
      return data;
    } catch {
      return null;
    }
  })();
  return { cached, fresh };
}

/** Re-reads a reader from the settled network catalog, so an install never uses pack files a newer catalog pruned. */
async function settledCatalogReader(
  readerId: string,
): Promise<{ reader: CatalogReader; language: PackCatalog["languages"][string] } | null> {
  await appState.catalogSettled;
  const reader = findCatalogReader(readerId);
  const language = reader && appState.catalog?.languages[reader.pack];
  return reader && language ? { reader, language } : null;
}

/** Ensures OPFS is not held by another tab before a persistent write (download or import), toasting if still locked. */
export async function requireStorage(
  message = "Offline storage is in use by another tab — close it or tap “Use storage here” first.",
  durationMs = 4200,
): Promise<boolean> {
  if (!isStorageLocked() || await db.claimStorage()) return true;
  toast(message, { durationMs });
  return false;
}

export async function installReaderPack(
  reader: CatalogReader,
  onProgress?: (p: InstallProgress) => void,
  options?: { onlyInstalled?: boolean },
): Promise<boolean> {
  if (!appState.catalog || appState.activeInstallReader) return false;
  if (!(await requireStorage())) return false;
  appState.activeInstallReader = reader.id;
  const unsub = onProgress ? db.onProgress(onProgress) : null;
  try {
    const current = await settledCatalogReader(reader.id);
    if (!current) return false;
    const installed = await db.call("installReader", {
      reader: current.reader,
      language: current.language,
      packsBaseUrl: PACKS_BASE,
      ...(options?.onlyInstalled ? { onlyInstalled: true } : {}),
    });
    syncInstalled(installed);
    requestPersistentStorage();
    return true;
  } catch (err) {
    toast(`Download failed: ${err instanceof Error ? err.message : String(err)}`);
    return false;
  } finally {
    unsub?.();
    appState.activeInstallReader = null;
  }
}

export async function installCollectionPack(
  reader: CatalogReader,
  collection: CatalogCollection,
  onProgress?: (p: InstallProgress) => void,
): Promise<boolean> {
  if (!appState.catalog || appState.activeInstallReader) return false;
  if (!(await requireStorage())) return false;
  appState.activeInstallReader = `${reader.id}:${collection.id}`;
  const unsub = onProgress ? db.onProgress(onProgress) : null;
  try {
    const current = await settledCatalogReader(reader.id);
    const currentCollection = current?.reader.collections?.find((c) => c.id === collection.id);
    if (!current || !currentCollection) return false;
    const installed = await db.call("installCollection", {
      readerId: reader.id,
      collection: currentCollection,
      language: current.language,
      packsBaseUrl: PACKS_BASE,
      ...(current.reader.siteFile && current.reader.siteSha256
        ? { siteFile: current.reader.siteFile, siteSha256: current.reader.siteSha256 }
        : {}),
    });
    syncInstalled(installed);
    requestPersistentStorage();
    return true;
  } catch (err) {
    toast(`Download failed: ${err instanceof Error ? err.message : String(err)}`);
    return false;
  } finally {
    unsub?.();
    appState.activeInstallReader = null;
  }
}

export async function removeCollectionPack(readerId: string, collectionId: string, packId: string): Promise<boolean> {
  try {
    const installed = await db.call("removeCollection", { readerId, collectionId, packId });
    syncInstalled(installed);
    return true;
  } catch (err) {
    toast(`Remove failed: ${err instanceof Error ? err.message : String(err)}`);
    return false;
  }
}

export function go(hash: string): void {
  if (location.hash === hash) void appState.renderRoute();
  else location.hash = hash;
}

/**
 * A scroll event alone can't distinguish a reader's movement from scrollTo or layout anchoring.
 * Count vertical page movement after a wheel, one-finger pan, scroll key or scrollbar drag.
 * A jump resets the gesture; scrollend ends momentum. Expire unused input (e.g. scrolling a panel)
 * and keep following momentum in browsers without scrollend.
 */
export function wireReadingScroll(onScroll: (byHand: boolean) => void): { reset: () => void; dispose: () => void } {
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  const keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
  let lastY = window.scrollY;
  let inputUntil = 0;
  let dragging = false;
  const arm = () => { inputUntil = performance.now() + 200; };
  const reset = () => {
    inputUntil = 0;
    dragging = false;
  };
  window.addEventListener("wheel", (e) => {
    if (e.deltaY && !e.ctrlKey) arm();
  }, options);
  window.addEventListener("touchmove", (e) => {
    if (e.touches.length === 1) arm();
  }, options);
  window.addEventListener("keydown", (e) => {
    reset();
    if (e.defaultPrevented || !keys.includes(e.key)) return;
    const target = e.target as HTMLElement | null;
    if (target?.isContentEditable || target?.closest("input, textarea, select")) return;
    if (e.key === " " && target?.closest("button, summary")) return;
    arm();
  }, options);
  window.addEventListener("pointerdown", (e) => {
    reset();
    const root = document.documentElement;
    dragging = e.pointerType === "mouse" && e.button === 0 && (e.target === root || e.clientX >= root.clientWidth);
  }, options);
  const release = () => {
    if (dragging) arm();
    dragging = false;
  };
  window.addEventListener("pointerup", release, options);
  window.addEventListener("pointercancel", release, options);
  window.addEventListener("scrollend", reset, options);
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const byHand = y !== lastY && (dragging || performance.now() < inputUntil);
    lastY = y;
    if (byHand) arm();
    onScroll(byHand);
  }, options);
  return { reset, dispose: () => controller.abort() };
}

export function readerEntryHash(reader: Pick<CatalogReader, "id" | "works">): string {
  return reader.works.length === 1 ? workHash(reader.id, reader.works[0]!.slug) : `#/${encodeURIComponent(reader.id)}`;
}

export interface AuthorLink extends Person {
  href: string;
  title: string;
  language: string;
}

/** Authors can point to a reader, a collection, or a single text in an anthology. */
export function authorLinks(readers: readonly CatalogReader[], offline = false): AuthorLink[] {
  return readers.flatMap((reader) => authorsFor(reader).flatMap((a) => {
    const col = reader.collections?.find((c) => c.id === a.collection);
    if (offline && !(col ? isCollectionInstalled(reader.id, col.id) : isReaderInstalled(reader.id))) return [];
    const href = a.slug ? workHash(reader.id, a.slug) : col ? collectionHash(reader.id, col.id) : readerEntryHash(reader);
    const title = a.slug ? reader.works.find((w) => w.slug === a.slug)?.title : col?.title;
    return [{ ...a, href, title: title ?? reader.name, language: reader.language }];
  }));
}

export interface ToastOptions {
  actionLabel?: string;
  onAction?: () => void;
  durationMs?: number;
}

export function toast(msg: string, options?: ToastOptions): void {
  document.querySelectorAll(".toast").forEach((n) => n.remove());
  const el = document.createElement("div");
  el.className = "toast";
  const span = document.createElement("span");
  span.textContent = msg;
  el.append(span);
  let timer = 0;
  if (options?.actionLabel && options.onAction) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action";
    btn.textContent = options.actionLabel;
    btn.addEventListener("click", () => {
      clearTimeout(timer);
      el.remove();
      options.onAction!();
    });
    el.append(btn);
  }
  document.body.append(el);
  const ms = options?.durationMs ?? (options?.actionLabel ? 5200 : 2200);
  timer = window.setTimeout(() => el.remove(), ms);
}

const THEME_COLORS: Readonly<Record<Theme, string>> = {
  light: "#faf9f6",
  sepia: "#f5efe2",
  dark: "#141618",
};

export function getTheme(): Theme {
  const t = document.documentElement.dataset.theme;
  return t === "dark" || t === "sepia" ? t : "light";
}

export function syncThemeColor(): void {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg || THEME_COLORS[getTheme()]);
}

export function setTheme(theme: Theme): void {
  if (theme === "light") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  syncThemeColor();
}

export function toggleTheme(): void {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

export function getFontSize(): FontSize {
  const s = document.documentElement.dataset.size;
  return s === "sm" || s === "lg" || s === "xl" ? s : "md";
}

export function setFontSize(size: FontSize): void {
  if (size === "md") delete document.documentElement.dataset.size;
  else document.documentElement.dataset.size = size;
  localStorage.setItem("cr-font-size", size);
}

export function getLineHeight(): LineHeight {
  const l = document.documentElement.dataset.leading;
  return l === "tight" || l === "loose" ? l : "normal";
}

export function setLineHeight(leading: LineHeight): void {
  if (leading === "normal") delete document.documentElement.dataset.leading;
  else document.documentElement.dataset.leading = leading;
  localStorage.setItem("cr-line-height", leading);
}

export function getReadingMode(): ReadingMode {
  const saved = localStorage.getItem("cr-reading-mode");
  if (saved === "veil" || saved === "source") return saved;
  return "parallel";
}

export function setReadingMode(mode: ReadingMode): void {
  localStorage.setItem("cr-reading-mode", mode);
}

export function getMarksEnabled(): boolean {
  return localStorage.getItem("cr-marks") === "1";
}

export function setMarksEnabled(on: boolean): void {
  localStorage.setItem("cr-marks", on ? "1" : "0");
}

/** Below this width the outline rail is an overlay drawer, not a docked column (app.css `max-width: 1119px`). */
const OVERLAY_RAIL = "(max-width: 1119px)";

/** The stored preference is the docked rail's: the overlay drawer always starts closed, so it never covers the text on load. */
export function getOutlineOpen(): boolean {
  if (window.matchMedia(OVERLAY_RAIL).matches) return false;
  const stored = localStorage.getItem("cr-outline");
  if (stored === "0") return false;
  if (stored === "1") return true;
  return window.innerWidth >= 1280;
}

/** Opening or closing the overlay drawer leaves the docked rail's preference alone. */
export function setOutlineOpen(open: boolean): void {
  if (window.matchMedia(OVERLAY_RAIL).matches) return;
  localStorage.setItem("cr-outline", open ? "1" : "0");
}
