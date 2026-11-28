// Offline-first Classics Reader v2 entry point & hash router.
import "./app.css";
import "./manuscript.css";
import { MOVED } from "../../src/sites/registry";
import { db } from "./db.client";
import { applyManuscriptAttrs, clearManuscriptAttrs } from "./manuscript";
import { esc } from "./render";
import { appState, fetchCatalog, getManuscriptEnabled, isReaderInstalled, syncInstalled } from "./state";
import { renderAutoInstall, renderLibrary, renderReaderContents } from "./views/library";
import { renderWorkView } from "./views/reader";
import { renderLemmaDetail, renderLexicon, renderSearch } from "./views/reference";
import { renderGlobalReview, renderStudyRoom } from "./views/study";

const root = document.getElementById("app")!;
let activeCleanup: (() => void) | null = null;
let routeSeq = 0;

function parseHash(): { path: string; params: URLSearchParams } {
  const raw = location.hash.replace(/^#/, "") || "/";
  const qIdx = raw.indexOf("?");
  const path = (qIdx >= 0 ? raw.slice(0, qIdx) : raw).replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(qIdx >= 0 ? raw.slice(qIdx + 1) : "");
  return { path, params };
}

async function renderRoute(): Promise<void> {
  const seq = ++routeSeq;
  activeCleanup?.();
  activeCleanup = null;
  document.body.className = "";
  clearManuscriptAttrs();

  const { path, params } = parseHash();
  const segs = path.split("/").filter(Boolean).map(decodeURIComponent);
  const finish = (cleanup: (() => void) | null) => {
    if (seq !== routeSeq) cleanup?.();
    else activeCleanup = cleanup;
  };

  try {
    if (!segs.length) {
      finish(await renderLibrary(root));
      return;
    }
    if (segs[0] === "review") {
      finish(await renderGlobalReview(root));
      return;
    }
    let readerId = segs[0]!;
    if (Object.hasOwn(MOVED, readerId)) {
      readerId = MOVED[readerId]!.reader;
      const qs = params.toString();
      const nextHash = `#/${[readerId, ...segs.slice(1)].map(encodeURIComponent).join("/")}${qs ? `?${qs}` : ""}`;
      history.replaceState(null, "", nextHash);
    }
    if (!isReaderInstalled(readerId)) {
      finish(await renderAutoInstall(root, readerId, location.hash));
      return;
    }
    const initialCantica = segs[1] === "read" && segs[2] ? segs[2].split("-")[0] : "index";
    applyManuscriptAttrs(readerId, getManuscriptEnabled(), initialCantica);
    if (segs.length === 1) {
      finish(await renderReaderContents(root, readerId));
      return;
    }
    if (segs[1] === "read" && segs[2]) {
      finish(await renderWorkView(root, readerId, segs[2], params.get("cite") ?? undefined, params.get("w") ?? undefined));
      return;
    }
    if (segs[1] === "lexicon") {
      finish(await renderLexicon(root, readerId, params.get("q") ?? ""));
      return;
    }
    if (segs[1] === "lemma" && segs[2]) {
      finish(await renderLemmaDetail(root, readerId, Number(segs[2])));
      return;
    }
    if (segs[1] === "search") {
      finish(await renderSearch(root, readerId, params.get("q") ?? ""));
      return;
    }
    if (segs[1] === "study") {
      finish(await renderStudyRoom(root, readerId, params.get("tab") ?? undefined));
      return;
    }
    finish(await renderLibrary(root));
  } catch (err) {
    if (seq !== routeSeq) return;
    root.innerHTML = `<main class="folio">
      <div class="folio-head"><h1>Unable to open view</h1></div>
      <p class="muted">${esc(err instanceof Error ? err.message : String(err))}</p>
      <p><a href="#/">Return to catalogue</a></p>
    </main>`;
  }
}

appState.renderRoute = renderRoute;

async function main(): Promise<void> {
  if ("serviceWorker" in navigator && import.meta.env.PROD) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  const [boot, cat] = await Promise.all([db.call("boot"), fetchCatalog()]);
  appState.bootInfo = boot;
  appState.catalog = cat;
  syncInstalled(boot.installed);

  window.addEventListener("hashchange", () => void renderRoute());
  await renderRoute();
}

void main();
