// Shared application state, preferences, catalog/pack management, and navigation helpers.
import type { CatalogReader, PackCatalog } from "../../src/lib/pack-codec";
import { READERS, type ReaderId } from "../../src/sites/registry";
import { db } from "./db.client";
import type { BootInfo, InstallProgress, InstalledPackRecord } from "./protocol";

export const PACKS_BASE = (import.meta.env.VITE_PACKS_URL as string | undefined) ?? "/packs";

export type ReadingMode = "parallel" | "veil" | "source";

export interface PaletteContext {
  readerId?: string;
  workSlug?: string;
  works?: readonly { slug: string; abbr: string; title: string; english: string; levels: readonly { name: string; list?: boolean; opening?: boolean }[] }[];
  onJumpWorkCite?: (cite: string) => void;
  onToggleMode?: (mode: ReadingMode) => void;
  onToggleMarks?: () => void;
  onToggleOutline?: () => void;
}

export const appState = {
  bootInfo: null as unknown as BootInfo,
  catalog: null as PackCatalog | null,
  installedSet: new Set<string>(),
  activeInstallReader: null as string | null,
  paletteContext: {} as PaletteContext,
  renderRoute: (() => {}) as () => Promise<void> | void,
};

export function syncInstalled(records: InstalledPackRecord[]): void {
  appState.bootInfo = { ...appState.bootInfo, installed: records };
  appState.installedSet = new Set(records.map((r) => r.file));
}

export function isReaderInstalled(readerId: string): boolean {
  return appState.installedSet.has(`corpus-${readerId}.db`);
}

export function findCatalogReader(readerId: string): CatalogReader | undefined {
  return appState.catalog?.readers.find((r) => r.id === readerId);
}

/**
 * What updating an installed reader would download: its corpus pack and its language pack, each when the catalogue
 * lists a different build from the one installed. 0 when the reader is not installed or is current.
 */
export function readerUpdateBytes(reader: CatalogReader): number {
  const installed = new Map(appState.bootInfo.installed.map((p) => [p.file, p.sha256]));
  const stale = (pack: { file: string; sha256: string } | undefined) => {
    const sha = pack && installed.get(pack.file);
    return Boolean(pack?.sha256 && sha && sha !== pack.sha256);
  };
  if (!installed.has(reader.file)) return 0;
  const language = appState.catalog?.languages[reader.pack];
  return (stale(reader) ? reader.zstBytes : 0) + (stale(language) ? language!.zstBytes : 0);
}

export function packIdForReader(readerId: string): string {
  const fromCatalog = findCatalogReader(readerId)?.pack;
  if (fromCatalog) return fromCatalog;
  if (Object.hasOwn(READERS, readerId)) return READERS[readerId as ReaderId].pack;
  return "";
}

export async function fetchCatalog(): Promise<PackCatalog | null> {
  try {
    const res = await fetch(`${PACKS_BASE.replace(/\/?$/, "/")}catalog.json`, { cache: "no-cache" });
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

export async function installReaderPack(
  reader: CatalogReader,
  onProgress?: (p: InstallProgress) => void,
): Promise<boolean> {
  if (!appState.catalog || appState.activeInstallReader) return false;
  const language = appState.catalog.languages[reader.pack];
  if (!language) return false;
  appState.activeInstallReader = reader.id;
  const unsub = onProgress ? db.onProgress(onProgress) : null;
  try {
    const installed = await db.call("installReader", { reader, language, packsBaseUrl: PACKS_BASE });
    syncInstalled(installed);
    return true;
  } catch (err) {
    toast(`Download failed: ${err instanceof Error ? err.message : String(err)}`);
    return false;
  } finally {
    unsub?.();
    appState.activeInstallReader = null;
  }
}

export function go(hash: string): void {
  if (location.hash === hash) void appState.renderRoute();
  else location.hash = hash;
}

export function readerEntryHash(reader: Pick<CatalogReader, "id" | "works">): string {
  if (reader.works.length === 1) {
    return `#/${encodeURIComponent(reader.id)}/read/${encodeURIComponent(reader.works[0]!.slug)}`;
  }
  return `#/${encodeURIComponent(reader.id)}`;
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

export function toggleTheme(): void {
  const dark = document.documentElement.dataset.theme === "dark";
  if (dark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("theme", "dark");
  }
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

export function getOutlineOpen(): boolean {
  const stored = localStorage.getItem("cr-outline");
  if (stored === "0") return false;
  if (stored === "1") return true;
  return window.innerWidth >= 1280;
}

export function setOutlineOpen(open: boolean): void {
  localStorage.setItem("cr-outline", open ? "1" : "0");
}

export function getManuscriptEnabled(): boolean {
  return localStorage.getItem("cr-manuscript") !== "0";
}

export function setManuscriptEnabled(on: boolean): void {
  localStorage.setItem("cr-manuscript", on ? "1" : "0");
}
