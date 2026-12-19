// Unified quiet Study room (Passages & Coverage · Parsing drills · Paradigm cloze · Contextual FSRS Review)
// and global Review view (#/review).
import type { LanguagePack } from "../../../src/lang/types";
import { formatCite } from "../../../src/lib/cite";
import { setReviewInProgress } from "../account";
import { readerHasForms, renderTopbar, wireTopbar } from "../chrome";
import { db } from "../db.client";
import { applyDisplayScript, loadLanguagePack } from "../packs";
import type {
  CardKind,
  CardsElsewhere,
  DueReviewItem,
  MorphDrillItem,
  ParadigmDrillItem,
  ReaderHomeData,
  ReviewFacet,
  ReviewSnapshot,
} from "../protocol";
import { esc, renderLemmaReadingHtml } from "../render";
import { appState, findCatalogReader, libraryCrumbs, packIdForReader, toast } from "../state";
import {
  availableParadigmKinds,
  checkParadigmAnswer,
  formatInterval,
  formatSessionDuration,
  grammarFeatureLabel,
  isRtlLang,
  learningGrammarKeys,
  mergeVocabStatusAfterReview,
  mulberry32,
  pickMorphDistractors,
  requeueReviewCard,
  scheduleReview,
  scriptLangForText,
  shuffleInPlace,
  snapPreviewEllipsis,
  truncateAtWord,
  VOCAB_KNOWN,
  VOCAB_LEARNING,
  type MorphChoiceCandidate,
  type MorphDrillChoice,
  type ReviewRating,
} from "../study";
import { partialCoverageHtml, wirePartialCoverage } from "./library";
import type { ViewHost } from "../view-host";

type StudyTab = "passages" | "parsing" | "paradigms" | "review";

const REVIEW_BATCH_LIMIT = 30;
const REVIEW_TR_MAX_CHARS = 280;
const REVIEW_TR_MAX_LINES = 3;

function translationAttrsForWork(home: ReaderHomeData | undefined, workSlug: string, text: string, fallbackHint?: string): string {
  let lang = "";
  let rtl = false;
  if (home) {
    const trSides = home.site.sides.filter((s) => s.role === "translation");
    const sources = home.works.find((w) => w.slug === workSlug)?.meta.sources;
    const side = (sources ? trSides.find((s) => Boolean(sources[s.id])) : undefined) ?? trSides[0];
    if (side?.lang) lang = side.lang;
    if (side?.dir === "rtl") rtl = true;
  }
  const detected = scriptLangForText(text, lang || fallbackHint);
  if (!lang || (detected && lang.toLowerCase().split("-")[0] === "en")) lang = detected;
  if (isRtlLang(lang)) rtl = true;
  return `${lang ? ` lang="${esc(lang)}"` : ""}${rtl ? ' dir="rtl" style="font-style:normal"' : ""}`;
}

/** Suppresses study keyboard shortcuts while modals, topbar popovers, or active interactive controls hold focus. */
function studyShortcutBlocked(e: KeyboardEvent): boolean {
  if (e.metaKey || e.ctrlKey || e.altKey) return true;
  if (document.getElementById("cr-palette-modal") || document.getElementById("cr-storage-modal") || document.getElementById("cr-sync-modal") || document.querySelector("dialog[open]")) return true;
  if (document.querySelector(".tb-pop:not([hidden])")) return true;
  const t = e.target;
  if (!(t instanceof HTMLElement)) return false;
  if (t.isContentEditable) return true;
  if ((t instanceof HTMLButtonElement || t instanceof HTMLInputElement) && t.disabled) return false;
  const tag = t.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || tag === "A" || tag === "SUMMARY";
}

export async function renderStudyRoom(
  host: ViewHost,
  readerId: string,
  initialTab?: string,
  initialGrammar: readonly string[] = [],
): Promise<() => void> {
  const { root } = host;
  const packId = packIdForReader(readerId);
  const [home, inventory] = await Promise.all([
    db.call("getReaderHome", { readerId, packId }),
    db.call("getGrammarInventory", { readerId }),
  ]);
  const pack = await loadLanguagePack(packId || home.langCode);
  const hasParsing = inventory.length > 0;
  const hasParadigms = Boolean(pack.tables);

  const validTabs: StudyTab[] = [
    "passages",
    ...(hasParsing ? (["parsing"] as const) : []),
    ...(hasParadigms ? (["paradigms"] as const) : []),
    "review",
  ];
  let activeTab: StudyTab = validTabs.includes(initialTab as StudyTab) ? (initialTab as StudyTab) : "passages";
  let tabCleanup: (() => void) | null = null;

  const tabLabel: Record<StudyTab, string> = {
    passages: "Passages",
    parsing: "Parsing",
    paradigms: "Paradigms",
    review: "Review",
  };

  const vocabMetaText = (h: ReaderHomeData) =>
    `${h.langName} · ${h.vocab.known} of ${h.vocab.totalLemmas.toLocaleString("en")} lemmas known${h.vocab.learning ? ` · ${h.vocab.learning} learning` : ""}`;

  host.commit(`${renderTopbar({
    crumbs: [
      ...libraryCrumbs(),
      { label: home.site.shortName, href: home.works.length > 1 ? `#/${encodeURIComponent(readerId)}` : `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(home.works[0]!.slug)}` },
      { label: "Study" },
    ],
    readerId,
    activeNav: "study",
    hasForms: readerHasForms(pack, inventory),
    pack,
  })}
  <main class="folio wide">
    <header class="folio-head">
      <div class="folio-row">
        <div class="folio-title">
          <h1>Study · ${esc(home.site.shortName)}</h1>
          <p class="folio-meta" id="study-vocab-meta">${esc(vocabMetaText(home))}</p>
        </div>
        ${partialCoverageHtml(readerId)}
      </div>
    </header>
    <div class="tab-strip" role="tablist" id="study-tabs">
      ${validTabs.map((t) => `<button class="tab-btn" type="button" role="tab" data-tab="${t}" aria-selected="${t === activeTab}">${tabLabel[t]}</button>`).join("")}
    </div>
    <div id="study-pane"></div>
  </main>`);

  document.title = `Study · ${home.site.shortName}`;
  appState.paletteContext = {
    readerId,
    works: home.works.map((w) => ({ slug: w.slug, abbr: w.meta.abbr, title: w.meta.title, english: w.meta.english, levels: w.meta.levels })),
  };

  const pane = document.getElementById("study-pane")!;
  const unwireBar = wireTopbar({
    readerId,
    pack,
    onScriptChange: () => applyDisplayScript(pane, readerId, pack),
  });
  wirePartialCoverage(root, readerId);

  let tabSeq = 0;
  let metaSeq = 0;
  let unmounted = false;

  const refreshStudyMeta = () => {
    const seq = ++metaSeq;
    void db.call("getReaderHome", { readerId, packId }).then((fresh) => {
      if (unmounted || seq !== metaSeq) return;
      home.vocab = fresh.vocab;
      const el = document.getElementById("study-vocab-meta");
      if (el) el.textContent = vocabMetaText(fresh);
    }).catch(() => {});
  };

  const switchTab = async (tab: StudyTab) => {
    const seq = ++tabSeq;
    const isActive = () => !unmounted && seq === tabSeq;
    tabCleanup?.();
    tabCleanup = null;
    activeTab = tab;
    document.querySelectorAll<HTMLButtonElement>("#study-tabs [data-tab]").forEach((b) => {
      b.setAttribute("aria-selected", String(b.dataset.tab === tab));
    });
    const qs = new URLSearchParams({ tab });
    if (tab === "parsing") for (const g of initialGrammar) qs.append("g", g);
    const newHash = `#/${encodeURIComponent(readerId)}/study?${qs}`;
    if (location.hash !== newHash) history.replaceState(null, "", newHash);

    let nextCleanup: (() => void) | null = null;
    if (tab === "passages") {
      await renderPassagesTab(pane, readerId, packId, home, pack, isActive);
    } else if (tab === "parsing") {
      nextCleanup = await renderParsingTab(pane, readerId, home, pack, initialGrammar, isActive);
    } else if (tab === "paradigms") {
      nextCleanup = await renderParadigmsTab(pane, readerId, packId, pack, isActive);
    } else {
      nextCleanup = await renderReviewPane(pane, { lang: home.langCode, home, isActive, onVocabChange: refreshStudyMeta });
    }
    if (!isActive()) {
      nextCleanup?.();
      return;
    }
    tabCleanup = nextCleanup;
    applyDisplayScript(pane, readerId, pack);
  };

  document.getElementById("study-tabs")?.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-tab]");
    if (btn) void switchTab(btn.dataset.tab as StudyTab);
  });

  await switchTab(activeTab);

  return () => {
    unmounted = true;
    tabSeq++;
    tabCleanup?.();
    unwireBar();
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Tab 1: Per-work coverage + i+1 Comprehensible Passages

async function renderPassagesTab(
  pane: HTMLElement,
  readerId: string,
  packId: string,
  home: ReaderHomeData,
  pack: LanguagePack,
  isActive: () => boolean,
): Promise<void> {
  const coverage = await db.call("getWorkCoverage", { readerId });
  if (!isActive()) return;
  let selectedWork = "";

  const workCoverage = (c: (typeof coverage)[number], cite?: string) => {
    const lang = scriptLangForText(c.workTitle, pack.code);
    const href = `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(c.workSlug)}${cite ? `?cite=${encodeURIComponent(cite)}` : ""}`;
    return `<a href="${href}"><bdi${lang ? ` lang="${esc(lang)}"` : ""}>${esc(c.workTitle)}</bdi>${cite ? ` · ${esc(cite)}` : ""}</a>
      <div class="passage-stats">${Math.round(c.tokenCoverage * 100)}% known · ${c.knownUnique.toLocaleString("en")}/${c.uniqueLemmas.toLocaleString("en")} lemmas</div>
      <div class="passage-stats">${c.iPlusOneRows.toLocaleString("en")} i+1 ${c.iPlusOneRows === 1 ? "passage" : "passages"}</div>`;
  };

  let opened = 0;
  let latest: ReaderHomeData["works"][number] | undefined;
  for (const work of home.works) {
    if (!work.progress) continue;
    opened++;
    if (!latest?.progress || work.progress.updatedAt > latest.progress.updatedAt) latest = work;
  }
  const current = latest && coverage.find((c) => c.workId === latest.id);
  const count = coverage.length.toLocaleString("en");
  const progress = coverage.length > 1
    ? `<aside class="ps-progress">
        <h2>Reading progress</h2>
        <div class="passage-stats ps-count">
          <span>${opened.toLocaleString("en")} of ${count} works opened</span>
          <span>${opened.toLocaleString("en")} ${opened === 1 ? "work" : "works"} opened${latest?.progress
            ? ` · <a href="#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(latest.slug)}?cite=${encodeURIComponent(latest.progress.lastCite)}">${esc(formatCite(latest.meta, latest.progress.lastCite))}</a>`
            : ""}</span>
        </div>
        ${current && latest?.progress ? `<div class="ps-current">${workCoverage(current, latest.progress.lastCite)}</div>` : ""}
        <details>
          <summary>All ${count} works</summary>
          <ul class="passage-list"></ul>
        </details>
      </aside>`
    : coverage[0]
      ? `<p class="ui-sans muted">
          ${Math.round(coverage[0].tokenCoverage * 100)}% of running words known ·
          ${coverage[0].fluentRows.toLocaleString("en")} fluent passages · ${coverage[0].iPlusOneRows.toLocaleString("en")} i+1 passages
        </p>`
      : "";

  const workFilterHtml = home.works.length > 1
    ? `<label><span>Work</span>
        <select id="ps-work" aria-label="Work">
          <option value="">All works</option>
          ${home.works.map((w) => `<option value="${esc(w.slug)}">${esc(w.meta.title)}</option>`).join("")}
        </select>
      </label>`
    : "";

  pane.innerHTML = `<div class="ps-layout">
    <div class="filter-strip ps-heading">
      <h2>Recommended passages</h2>
      ${workFilterHtml}
    </div>
    ${progress}
    <div id="ps-list"></div>
  </div>`;

  const allWorks = pane.querySelector<HTMLDetailsElement>(".ps-progress details");
  allWorks?.addEventListener("toggle", () => {
    const list = allWorks.querySelector("ul")!;
    list.innerHTML = coverage.map((c) => `<li class="passage-item">${workCoverage(c)}</li>`).join("");
    applyDisplayScript(list, readerId, pack);
  }, { once: true });

  const listEl = pane.querySelector<HTMLElement>("#ps-list")!;
  let loadSeq = 0;
  const loadPassages = async () => {
    const mySeq = ++loadSeq;
    listEl.innerHTML = `<p class="muted">Ranking passages…</p>`;
    const hits = await db.call("getStudyPassages", {
      readerId,
      packId,
      workSlug: selectedWork || undefined,
      limit: 25,
    });
    if (!isActive() || mySeq !== loadSeq) return;
    if (!hits.length) {
      listEl.innerHTML = `<p class="muted">No passages found.</p>`;
      return;
    }
    listEl.innerHTML = `<ul class="passage-list">
      ${hits.map((h) => {
        const citeLabel = formatCite({ slug: h.workSlug, abbr: h.workAbbr, levels: h.workLevels }, h.cite);
        const href = `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(h.workSlug)}?cite=${encodeURIComponent(h.cite)}`;
        const unkHtml = h.unknownLemmas.length
          ? `<p class="passage-unknowns">Unfamiliar: ${h.unknownLemmas.map((u) =>
              `<a href="#/${encodeURIComponent(readerId)}/lemma/${u.id}" lang="${esc(pack.code)}">${esc(u.lemma)}</a>`
              + (u.gloss ? ` <span class="faint">(${esc(u.gloss)})</span>` : ""),
            ).join(" · ")}</p>`
          : "";
        const srcPreview = snapPreviewEllipsis(h.srcPreview);
        const trPreview = h.trPreview ? snapPreviewEllipsis(h.trPreview) : null;
        return `<li class="passage-item">
          <div class="passage-top">
            <a class="passage-cite" href="${href}">${esc(citeLabel)}</a>
            <span class="passage-stats">${Math.round(h.coverage * 100)}% known (${h.knownLemmas.toLocaleString("en")}/${h.totalLemmas.toLocaleString("en")} lemmas)</span>
          </div>
          <p class="passage-src" lang="${esc(pack.code)}"${pack.dir ? ` dir="${pack.dir}"` : ""}>${esc(srcPreview)}</p>
          ${trPreview ? `<p class="passage-tr"${translationAttrsForWork(home, h.workSlug, trPreview)}>${esc(trPreview)}</p>` : ""}
          ${unkHtml}
        </li>`;
      }).join("")}
    </ul>`;
    applyDisplayScript(listEl, readerId, pack);
  };

  pane.querySelector<HTMLSelectElement>("#ps-work")?.addEventListener("change", (e) => {
    selectedWork = (e.target as HTMLSelectElement).value;
    void loadPassages();
  });
  await loadPassages();
}

// ---------------------------------------------------------------------------------------------------------------
// Tab 2: In-context Morphology Parsing Drills (`getMorphDrills`)

async function renderParsingTab(
  pane: HTMLElement,
  readerId: string,
  home: ReaderHomeData,
  pack: LanguagePack,
  /** Features from a form search (`?g=`), drilled together. */
  searchedGrammar: readonly string[],
  isActive: () => boolean,
): Promise<() => void> {
  let workSlug = "";
  let uposFilter = "";
  let vocabFocus: "all" | "known" | "learning" = "all";
  /** "" any form, "@learning" every feature being learned, "@search" the searched features together, else one key. */
  let grammarFilter = searchedGrammar.length ? "@search" : "";
  const grammarStatuses = await db.call("getGrammarStatuses", { lang: home.langCode });
  if (!isActive()) return () => {};
  const learningKeys = learningGrammarKeys(grammarStatuses);
  const trackedKeys = Object.keys(grammarStatuses)
    .sort((a, b) => Number(grammarStatuses[b] === VOCAB_LEARNING) - Number(grammarStatuses[a] === VOCAB_LEARNING));
  const featureLabel = (key: string) => grammarFeatureLabel(key, (m) => pack.describeMorph(m)) || key;
  let items: (MorphDrillItem & { choices: MorphDrillChoice[] })[] = [];
  let idx = 0;
  let score = 0;
  let answered = false;
  let peekTr = false;

  pane.innerHTML = `<div class="filter-strip">
      ${home.works.length > 1
        ? `<label>Work <select id="md-work"><option value="">All works</option>${home.works.map((w) => `<option value="${esc(w.slug)}">${esc(w.meta.title)}</option>`).join("")}</select></label>`
        : ""}
      <label>Class
        <select id="md-pos">
          <option value="">All inflected</option>
          <option value="VERB,AUX">Verbs</option>
          <option value="NOUN,PROPN">Nouns</option>
          <option value="ADJ">Adjectives</option>
          <option value="PRON,DET">Pronouns</option>
        </select>
      </label>
      <label>Vocabulary
        <select id="md-focus">
          <option value="all">All words</option>
          <option value="known">Known words</option>
          <option value="learning">Learning / new</option>
        </select>
      </label>
      ${trackedKeys.length || searchedGrammar.length
        ? `<label>Grammar
          <select id="md-grammar">
            <option value="">Any form</option>
            ${searchedGrammar.length ? `<option value="@search" selected>${esc(searchedGrammar.map(featureLabel).join(" + "))}</option>` : ""}
            ${learningKeys.length > 1 ? `<option value="@learning">Everything I am learning (${learningKeys.length})</option>` : ""}
            ${trackedKeys.map((k) => `<option value="${esc(k)}">${esc(featureLabel(k))}${grammarStatuses[k] === VOCAB_LEARNING ? "" : " (known)"}</option>`).join("")}
          </select>
        </label>`
        : ""}
      <button class="text-action" type="button" id="md-new">New set</button>
    </div>
    <div class="workbook" id="md-stage"></div>`;

  const stage = pane.querySelector<HTMLElement>("#md-stage")!;

  const formatMorphChoice = (ud: string): string => {
    const d = pack.describeMorph(ud);
    return d.form || d.pos;
  };

  const renderCurrent = () => {
    if (!items.length) {
      const isClassicalChinese = home.langCode === "lzh" || home.langCode.startsWith("lzh-");
      stage.innerHTML = `<p class="muted">No inflected parsing prompts match this filter${isClassicalChinese ? " (Classical Chinese is uninflected)" : ""}${grammarFilter ? ". Try another work or word class, or All words" : ""}.</p>`;
      return;
    }
    if (idx >= items.length) {
      stage.innerHTML = `<div class="wb-progress"><span>Session complete</span><span>${score} / ${items.length} correct</span></div>
        <p class="wb-prompt">Completed ${items.length} parsing prompts (${score} correct).</p>
        <p><button class="rule-btn primary" type="button" id="md-again">Start another set</button></p>`;
      stage.querySelector("#md-again")?.addEventListener("click", () => void loadSet());
      return;
    }

    const item = items[idx]!;
    const citeLabel = formatCite({ slug: item.workSlug, abbr: item.workAbbr, levels: item.workLevels }, item.excerpt.cite);
    const readHref = `#/${encodeURIComponent(readerId)}/read/${encodeURIComponent(item.workSlug)}?cite=${encodeURIComponent(item.rowCite)}&w=${encodeURIComponent(item.excerpt.match)}`;
    const targetDesc = pack.describeMorph(item.morph);

    stage.innerHTML = `<div class="wb-progress">
        <span>Prompt ${idx + 1} of ${items.length} · ${esc(targetDesc.pos)}</span>
        <span class="wb-progress-score">${score} / ${answered ? idx + 1 : idx} correct</span>
      </div>
      <p class="wb-prompt" lang="${esc(pack.code)}"${pack.dir ? ` dir="${pack.dir}"` : ""}>
        ${esc(item.excerpt.before)}<span class="wb-target">${esc(item.excerpt.match)}</span>${esc(item.excerpt.after)}
      </p>
      <div class="wb-meta">
        <span>${esc(citeLabel)}</span>
        ${item.translation ? `<button class="text-action muted-action" type="button" id="md-peek">${peekTr ? "Hide translation" : "Peek translation"}</button>` : ""}
      </div>
      ${peekTr && item.translation ? `<p class="wb-tr-peek"${translationAttrsForWork(home, item.workSlug, item.translation)}>${esc(item.translation)}</p>` : ""}
      <ul class="choice-list" id="md-choices">
        ${item.choices.map((ch, i) => `<li>
          <button class="choice-btn" type="button" data-ci="${i}">
            <span class="choice-key">${i + 1}</span>
            <span>${esc(formatMorphChoice(ch.morph))}</span>
          </button>
        </li>`).join("")}
      </ul>
      <div id="md-fb"></div>`;

    stage.querySelector("#md-peek")?.addEventListener("click", () => {
      peekTr = !peekTr;
      renderCurrent();
    });

    const choose = (choiceIdx: number) => {
      if (answered) return;
      const choice = item.choices[choiceIdx];
      if (!choice) return;
      answered = true;
      if (choice.correct) score++;
      stage.querySelector(".wb-progress-score")!.textContent = `${score} / ${idx + 1} correct`;
      const right = item.choices.find((c) => c.correct);

      stage.querySelectorAll<HTMLButtonElement>("#md-choices .choice-btn").forEach((btn, i) => {
        btn.disabled = true;
        if (item.choices[i]?.correct) btn.classList.add("is-correct");
        else if (i === choiceIdx) btn.classList.add("is-wrong");
      });

      const fb = stage.querySelector<HTMLElement>("#md-fb")!;
      fb.innerHTML = `<div class="wb-feedback">
        <div class="wb-feedback-text">
          <span class="${choice.correct ? "wb-feedback-ok" : "wb-feedback-err"}">${choice.correct ? "Correct" : `Not quite: ${esc(right ? formatMorphChoice(right.morph) : "")}`}</span>
          <a href="#/${encodeURIComponent(readerId)}/lemma/${item.lemmaId}" lang="${esc(pack.code)}">${esc(item.lemma)}</a>
          ${item.gloss ? ` — <span class="muted">${esc(item.gloss)}</span>` : ""}
          · <a href="${readHref}">Open passage</a>
        </div>
        <button class="rule-btn primary" type="button" id="md-next">${idx + 1 < items.length ? "Next →" : "Finish"}</button>
      </div>`;
      fb.querySelector("#md-next")?.addEventListener("click", next);
      applyDisplayScript(fb, readerId, pack);
    };

    stage.querySelectorAll<HTMLButtonElement>("#md-choices .choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => choose(Number(btn.dataset.ci)));
    });
    applyDisplayScript(stage, readerId, pack);
  };

  const next = () => {
    idx++;
    answered = false;
    peekTr = false;
    renderCurrent();
  };

  let loadSeq = 0;
  const loadSet = async () => {
    const mySeq = ++loadSeq;
    stage.innerHTML = `<p class="muted">Preparing parsing set…</p>`;
    const raw = await db.call("getMorphDrills", {
      readerId,
      workSlug: workSlug || undefined,
      upos: uposFilter ? uposFilter.split(",") : undefined,
      vocabFocus,
      grammar: grammarFilter === "@search" ? [...searchedGrammar]
        : grammarFilter === "@learning" ? learningKeys
          : grammarFilter ? [grammarFilter] : undefined,
      grammarAll: grammarFilter === "@search",
      limit: 10,
    });
    if (!isActive() || mySeq !== loadSeq) return;
    const labelOf = (ud: string) => pack.describeMorph(ud).form;
    items = [];
    for (const item of raw.items) {
      if (items.length >= 10) break;
      const sameSet = new Set(item.sameLemmaMorphs);
      const pool: MorphChoiceCandidate[] = [
        ...item.sameLemmaMorphs.map((ud) => ({ ud, sameLemma: true })),
        ...(raw.morphsByUpos[item.upos] ?? []).filter((ud) => !sameSet.has(ud)).map((ud) => ({ ud, sameLemma: false })),
      ];
      const choices = pickMorphDistractors(item.morph, pool, { count: 3, labelOf });
      if (choices.length < 2) continue;
      items.push({ ...item, choices });
    }
    idx = 0;
    score = 0;
    answered = false;
    peekTr = false;
    renderCurrent();
  };

  pane.querySelector<HTMLSelectElement>("#md-work")?.addEventListener("change", (e) => {
    workSlug = (e.target as HTMLSelectElement).value;
    void loadSet();
  });
  pane.querySelector<HTMLSelectElement>("#md-pos")?.addEventListener("change", (e) => {
    uposFilter = (e.target as HTMLSelectElement).value;
    void loadSet();
  });
  pane.querySelector<HTMLSelectElement>("#md-focus")?.addEventListener("change", (e) => {
    vocabFocus = (e.target as HTMLSelectElement).value as typeof vocabFocus;
    void loadSet();
  });
  pane.querySelector<HTMLSelectElement>("#md-grammar")?.addEventListener("change", (e) => {
    grammarFilter = (e.target as HTMLSelectElement).value;
    void loadSet();
  });
  pane.querySelector("#md-new")?.addEventListener("click", () => void loadSet());

  const onKey = (e: KeyboardEvent) => {
    if (studyShortcutBlocked(e)) return;
    if (!answered && e.key >= "1" && e.key <= "4") {
      const btn = stage.querySelector<HTMLButtonElement>(`#md-choices .choice-btn[data-ci="${Number(e.key) - 1}"]`);
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    } else if (answered && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      next();
    }
  };
  document.addEventListener("keydown", onKey);
  await loadSet();
  return () => document.removeEventListener("keydown", onKey);
}

// ---------------------------------------------------------------------------------------------------------------
// Tab 3: Paradigm-cell Cloze Drills (`getParadigmDrills`)

async function renderParadigmsTab(
  pane: HTMLElement,
  readerId: string,
  packId: string,
  pack: LanguagePack,
  isActive: () => boolean,
): Promise<() => void> {
  let vocabFocus: "all" | "learning" | "known" | "frequent" = "all";
  let kindFilter = "";
  let drills: ParadigmDrillItem[] = [];
  let flatPrompts: { item: ParadigmDrillItem; targetIdx: number }[] = [];
  let idx = 0;
  let score = 0;
  let answered = false;
  let showChoices = false;

  const candidateKinds = availableParadigmKinds(pack.tables);
  const kindLabel = (kind: string, allKinds: readonly string[]) => {
    if (kind === "noun") return "Nouns";
    if (kind === "verb") return "Verbs";
    if (kind === "adj") return "Adjectives";
    if (kind === "personal") return allKinds.includes("pron") ? "Personal pronouns" : "Pronouns";
    if (kind === "pron") return "Pronouns";
    return kind.charAt(0).toUpperCase() + kind.slice(1);
  };
  let unmounted = false;

  pane.innerHTML = `<div class="filter-strip">
      <label>Class
        <select id="pd-kind">
          <option value="">All classes</option>
          ${candidateKinds.map((k) => `<option value="${esc(k)}">${esc(kindLabel(k, candidateKinds))}</option>`).join("")}
        </select>
      </label>
      <label>Vocabulary
        <select id="pd-focus">
          <option value="all">All words</option>
          <option value="learning">Learning</option>
          <option value="known">Known</option>
          <option value="frequent">Most frequent</option>
        </select>
      </label>
      <button class="text-action" type="button" id="pd-new">New set</button>
    </div>
    <div class="workbook" id="pd-stage"></div>`;

  const stage = pane.querySelector<HTMLElement>("#pd-stage")!;

  const renderCurrent = () => {
    if (!flatPrompts.length) {
      stage.innerHTML = `<p class="muted">No inflection tables available for this selection.</p>`;
      return;
    }
    if (idx >= flatPrompts.length) {
      stage.innerHTML = `<div class="wb-progress"><span>Session complete</span><span>${score} / ${flatPrompts.length} correct</span></div>
        <p class="wb-prompt">Completed ${flatPrompts.length} inflection blanks (${score} correct).</p>
        <p><button class="rule-btn primary" type="button" id="pd-again">Start another set</button></p>`;
      stage.querySelector("#pd-again")?.addEventListener("click", () => void loadSet());
      return;
    }

    const { item, targetIdx } = flatPrompts[idx]!;
    const target = item.targets[targetIdx]!;
    const tableHtml = pack.tables
      ? pack.tables.html(item.paradigm, { id: `pd-tbl-${idx}`, highlight: [target.cellKey] })
      : "";

    const choices = shuffleInPlace(
      [target.forms[0]!, ...target.distractors],
      mulberry32(idx * 31 + item.lemmaId),
    );

    const headerTitle = item.gloss ? `${item.lemma} — ${item.gloss}` : item.lemma;
    stage.innerHTML = `<div class="wb-progress">
        <span class="wb-progress-main" title="${esc(headerTitle)}">Form ${idx + 1} of ${flatPrompts.length} · <a href="#/${encodeURIComponent(readerId)}/lemma/${item.lemmaId}" lang="${esc(pack.code)}">${esc(item.lemma)}</a>${item.gloss ? ` <span class="faint">(${esc(item.gloss)})</span>` : ""}</span>
        <span class="wb-progress-score">${score} / ${answered ? idx + 1 : idx} correct</span>
      </div>
      <div class="para-cloze-preview" id="pd-table-wrap">${tableHtml}</div>
      ${!showChoices
        ? `<form class="cloze-form" id="pd-form">
            <input class="cloze-input" id="pd-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
              placeholder="Type the highlighted form…" lang="${esc(pack.code)}" dir="auto" />
            <button class="rule-btn primary" type="submit">Check</button>
            <button class="text-action muted-action" type="button" id="pd-toggle-mc">Show choices</button>
          </form>`
        : `<ul class="choice-list" id="pd-choices">
            ${choices.map((form, i) => `<li>
              <button class="choice-btn" type="button" data-form="${esc(form)}" data-ci="${i}">
                <span class="choice-key">${i + 1}</span>
                <span lang="${esc(pack.code)}">${esc(form)}</span>
              </button>
            </li>`).join("")}
          </ul>`}
      <div id="pd-fb"></div>`;

    // Blank out the target cell in the rendered paradigm table until answered (clearing its hover title spoiler).
    const tableWrap = stage.querySelector<HTMLElement>("#pd-table-wrap")!;
    const blankedCells: { el: HTMLElement; original: string; title: string }[] = [];
    tableWrap.querySelectorAll<HTMLElement>(".para-cell.is-current").forEach((cellEl) => {
      blankedCells.push({ el: cellEl, original: cellEl.innerHTML, title: cellEl.title });
      cellEl.classList.add("is-cloze-blank");
      cellEl.removeAttribute("title");
      cellEl.innerHTML = "_____";
    });

    const formEl = stage.querySelector<HTMLFormElement>("#pd-form");
    const inputEl = stage.querySelector<HTMLInputElement>("#pd-input");
    const submitBtn = formEl?.querySelector<HTMLButtonElement>('button[type="submit"]');
    const toggleMcBtn = stage.querySelector<HTMLButtonElement>("#pd-toggle-mc");

    const revealResult = (ok: boolean, given: string) => {
      if (answered) return;
      answered = true;
      if (inputEl) inputEl.disabled = true;
      if (submitBtn) submitBtn.disabled = true;
      if (toggleMcBtn) toggleMcBtn.disabled = true;
      if (ok) score++;
      stage.querySelector(".wb-progress-score")!.textContent = `${score} / ${idx + 1} correct`;
      for (const b of blankedCells) {
        b.el.classList.remove("is-cloze-blank");
        b.el.innerHTML = b.original;
        if (b.title) b.el.title = b.title;
      }
      const fb = stage.querySelector<HTMLElement>("#pd-fb")!;
      fb.innerHTML = `<div class="wb-feedback">
        <div class="wb-feedback-text">
          <span class="${ok ? "wb-feedback-ok" : "wb-feedback-err"}">${ok ? "Correct" : `Expected <span lang="${esc(pack.code)}">${esc(target.forms.join(" / "))}</span>`}</span>
          ${!ok && given ? `<span class="muted">(you wrote “${esc(given)}”)</span>` : ""}
        </div>
        <button class="rule-btn primary" type="button" id="pd-next">${idx + 1 < flatPrompts.length ? "Next →" : "Finish"}</button>
      </div>`;
      fb.querySelector("#pd-next")?.addEventListener("click", next);
      applyDisplayScript(fb, readerId, pack);
    };

    formEl?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!inputEl || answered) return;
      const val = inputEl.value;
      if (!val.trim()) return;
      revealResult(checkParadigmAnswer(val, target.acceptedForms, pack.fold), val);
    });
    toggleMcBtn?.addEventListener("click", () => {
      if (answered) return;
      showChoices = true;
      renderCurrent();
    });
    stage.querySelectorAll<HTMLButtonElement>("#pd-choices .choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        const form = btn.dataset.form!;
        const ok = checkParadigmAnswer(form, target.acceptedForms, pack.fold);
        stage.querySelectorAll<HTMLButtonElement>("#pd-choices .choice-btn").forEach((b) => {
          b.disabled = true;
          if (checkParadigmAnswer(b.dataset.form!, target.acceptedForms, pack.fold)) b.classList.add("is-correct");
          else if (b === btn) b.classList.add("is-wrong");
        });
        revealResult(ok, form);
      });
    });
    applyDisplayScript(stage, readerId, pack);
    if (!showChoices) inputEl?.focus();
  };

  const next = () => {
    idx++;
    answered = false;
    showChoices = false;
    renderCurrent();
  };

  let loadSeq = 0;
  const loadSet = async () => {
    const mySeq = ++loadSeq;
    stage.innerHTML = `<p class="muted">Preparing inflection set…</p>`;
    drills = await db.call("getParadigmDrills", {
      readerId,
      packId,
      kind: kindFilter || undefined,
      vocabFocus,
      cellsPerParadigm: 2,
      limit: 6,
    });
    if (!isActive() || mySeq !== loadSeq) return;
    flatPrompts = drills.flatMap((item) => item.targets.map((_, targetIdx) => ({ item, targetIdx })));
    idx = 0;
    score = 0;
    answered = false;
    showChoices = false;
    renderCurrent();
  };

  pane.querySelector<HTMLSelectElement>("#pd-kind")?.addEventListener("change", (e) => {
    kindFilter = (e.target as HTMLSelectElement).value;
    void loadSet();
  });
  pane.querySelector<HTMLSelectElement>("#pd-focus")?.addEventListener("change", (e) => {
    vocabFocus = (e.target as HTMLSelectElement).value as typeof vocabFocus;
    void loadSet();
  });
  pane.querySelector("#pd-new")?.addEventListener("click", () => void loadSet());

  const onKey = (e: KeyboardEvent) => {
    if (studyShortcutBlocked(e)) return;
    if (answered && e.key === "Enter") {
      e.preventDefault();
      next();
    } else if (!answered && showChoices && e.key >= "1" && e.key <= "4") {
      const btn = stage.querySelector<HTMLButtonElement>(`#pd-choices .choice-btn[data-ci="${Number(e.key) - 1}"]`);
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    }
  };
  document.addEventListener("keydown", onKey);
  await loadSet();
  // Prune any paradigm class that yields no drills in the currently installed texts.
  if (candidateKinds.length > 1) {
    void Promise.all(candidateKinds.map(async (k) => {
      const probe = await db.call("getParadigmDrills", {
        readerId,
        packId,
        kind: k,
        vocabFocus: "frequent",
        cellsPerParadigm: 1,
        limit: 1,
      });
      return probe.length ? k : null;
    })).then((present) => {
      if (unmounted) return;
      const kept = present.filter((k): k is string => k !== null);
      const select = pane.querySelector<HTMLSelectElement>("#pd-kind");
      if (!select || kept.length === candidateKinds.length) return;
      const prev = select.value;
      select.innerHTML = `<option value="">All classes</option>`
        + kept.map((k) => `<option value="${esc(k)}">${esc(kindLabel(k, kept))}</option>`).join("");
      if (kept.includes(prev)) select.value = prev;
      else if (prev) {
        kindFilter = "";
        select.value = "";
        void loadSet();
      }
    });
  }
  return () => {
    unmounted = true;
    document.removeEventListener("keydown", onKey);
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Tab 4 & Standalone Global Route: Contextual FSRS Review

/** Cards saved in texts this device has not downloaded (on another device, then synced), with links that download them. */
function elsewhereHtml(works: readonly CardsElsewhere[]): string {
  if (!works.length) return "";
  const total = works.reduce((n, w) => n + w.count, 0);
  const items = works.map((w) => {
    const reader = findCatalogReader(w.corpusId);
    const work = [...(reader?.works ?? []), ...(reader?.collections?.flatMap((c) => c.works) ?? [])].find((x) => x.slug === w.workSlug);
    const title = reader && work ? `${reader.shortName} · ${work.title}` : `${w.corpusId} · ${w.workSlug}`;
    const href = `#/${encodeURIComponent(w.corpusId)}/read/${encodeURIComponent(w.workSlug)}`;
    return `<li><a href="${href}">${esc(title)}</a> <span class="muted">(${w.count})</span></li>`;
  });
  return `<div class="wb-elsewhere">
    <p class="muted">${total} saved ${total === 1 ? "card waits for a text" : "cards wait for texts"} not downloaded on this device. Open one to download it:</p>
    <ul>${items.join("")}</ul>
  </div>`;
}

const RATING_LABELS: readonly (readonly [ReviewRating, string])[] = [
  [1, "Again"],
  [2, "Hard"],
  [3, "Good"],
  [4, "Easy"],
];

interface LapsedKnown {
  lang: string;
  lemma: string;
  homograph: string;
}

interface ReviewUndoEntry {
  idx: number;
  item: DueReviewItem;
  rating: ReviewRating;
  snapshot: ReviewSnapshot | null;
  promoted: boolean;
  requeuedItem?: DueReviewItem;
  wasReviewedBefore: boolean;
  wasPracticedBefore: boolean;
  prevLapsedKnown: LapsedKnown | null;
}

async function renderReviewPane(
  pane: HTMLElement,
  options: { lang?: string; home?: ReaderHomeData; isActive?: () => boolean; onVocabChange?: () => void },
): Promise<() => void> {
  const isActive = options.isActive ?? (() => true);
  pane.innerHTML = `<div id="rv-filters"></div><div id="rv-stage"></div>`;
  const filtersEl = pane.querySelector<HTMLElement>("#rv-filters")!;
  const stageEl = pane.querySelector<HTMLElement>("#rv-stage")!;

  let queue: DueReviewItem[] = [];
  let elsewhere: CardsElsewhere[] = [];
  let facets: ReviewFacet[] = [];
  let availableKinds: CardKind[] = [];
  let totalSaved = 0;
  let practiceAll = false;
  let practiceRemaining = 0;
  let corpusFilter = "";
  let kindFilter: CardKind | "" = "";
  let idx = 0;
  let revealed = false;
  let trExpanded = false;
  let editingNote = false;
  let busy = false;
  let reviewedIds = new Set<number>();
  const practicedIds = new Set<number>();
  let ratingCounts: Record<ReviewRating, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
  let promotedCount = 0;
  let sessionStartedAt: number | null = null;
  let sessionEndedAt: number | null = null;
  let undoStack: ReviewUndoEntry[] = [];
  let lastLapsedKnown: LapsedKnown | null = null;
  let renderSeq = 0;
  let queueGen = 0;
  let unmounted = false;
  /** True once the pane is torn down, its tab was switched away, or a newer render superseded `seq`. */
  const stale = (seq: number) => unmounted || !isActive() || seq !== renderSeq;
  const sameLemma = (a: LapsedKnown, b: LapsedKnown) =>
    a.lang === b.lang && a.lemma === b.lemma && a.homograph === b.homograph;

  const notifyReviewUpdated = () => {
    window.dispatchEvent(new Event("glossa:review-updated"));
  };

  const syncReviewGuard = () => {
    setReviewInProgress(
      !unmounted && isActive() && queue.length > 0 && idx < queue.length && (revealed || undoStack.length > 0 || editingNote),
    );
  };

  const resetSession = () => {
    reviewedIds = new Set();
    ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    promotedCount = 0;
    sessionStartedAt = null;
    sessionEndedAt = null;
    undoStack = [];
    lastLapsedKnown = null;
  };

  const renderFilters = () => {
    const showCorpus = !options.lang && facets.length > 1;
    const showKind = availableKinds.length > 1;
    if (!showCorpus && !showKind) {
      filtersEl.innerHTML = "";
      return;
    }
    const allDue = facets.reduce((n, f) => n + f.due, 0);
    filtersEl.innerHTML = `<div class="filter-strip rv-filters">
      ${showCorpus
        ? `<label>Reader
            <select id="rv-corpus">
              <option value="">All readers${allDue > 0 ? ` (${allDue} due)` : ""}</option>
              ${facets.map((f) => {
                const name = findCatalogReader(f.corpusId)?.shortName ?? f.corpusId;
                const count = f.due > 0 ? `${f.due} due` : String(f.total);
                return `<option value="${esc(f.corpusId)}"${f.corpusId === corpusFilter ? " selected" : ""}>${esc(name)} (${count})</option>`;
              }).join("")}
            </select>
          </label>`
        : ""}
      ${showKind
        ? `<label>Cards
            <select id="rv-kind">
              <option value=""${kindFilter === "" ? " selected" : ""}>All</option>
              <option value="word"${kindFilter === "word" ? " selected" : ""}>Words</option>
              <option value="form"${kindFilter === "form" ? " selected" : ""}>Forms</option>
            </select>
          </label>`
        : ""}
    </div>`;
  };

  filtersEl.addEventListener("change", (e) => {
    const target = e.target as HTMLSelectElement;
    if (target.id === "rv-corpus") {
      corpusFilter = target.value;
      kindFilter = "";
      practicedIds.clear();
      void loadQueue(false);
    } else if (target.id === "rv-kind") {
      kindFilter = target.value as CardKind | "";
      practicedIds.clear();
      void loadQueue(false);
    }
  });

  const loadQueue = async (includeAll: boolean, opts?: { continuePractice?: boolean; _retried?: boolean }) => {
    if (!includeAll || !opts?.continuePractice) practicedIds.clear();
    const seq = ++renderSeq;
    queueGen++;
    const res = await db.call("getDueReviews", {
      lang: options.lang,
      corpusId: corpusFilter || undefined,
      kind: kindFilter || undefined,
      excludeIds: includeAll && practicedIds.size ? [...practicedIds] : undefined,
      limit: REVIEW_BATCH_LIMIT,
      includeAll,
    });
    if (stale(seq)) return;
    if (!opts?._retried) {
      if (corpusFilter && !res.facets.some((f) => f.corpusId === corpusFilter)) {
        corpusFilter = "";
        kindFilter = "";
        await loadQueue(includeAll, { ...opts, _retried: true });
        return;
      }
      if (kindFilter && !res.availableKinds.includes(kindFilter)) {
        kindFilter = "";
        await loadQueue(includeAll, { ...opts, _retried: true });
        return;
      }
    }
    practiceAll = includeAll;
    queue = res.items;
    elsewhere = res.elsewhere;
    facets = res.facets;
    availableKinds = res.availableKinds;
    totalSaved = res.totalSaved;
    practiceRemaining = includeAll ? res.remaining : 0;
    idx = 0;
    revealed = false;
    trExpanded = false;
    editingNote = false;
    busy = false;
    resetSession();
    renderFilters();
    await renderCard();
  };

  const setQueuedVocabStatus = (target: LapsedKnown, status: typeof VOCAB_LEARNING | typeof VOCAB_KNOWN) => {
    for (const q of queue) {
      if (sameLemma(q.vocab, target)) q.vocab = { ...q.vocab, status };
    }
  };

  const demoteToLearning = async (target: LapsedKnown) => {
    if (busy) return;
    busy = true;
    try {
      await db.call("setVocabStatus", { lang: target.lang, lemma: target.lemma, homograph: target.homograph, status: VOCAB_LEARNING });
      setQueuedVocabStatus(target, VOCAB_LEARNING);
      if (lastLapsedKnown && sameLemma(lastLapsedKnown, target)) lastLapsedKnown = null;
      options.onVocabChange?.();
      if (!unmounted && isActive()) await renderCard();
      toast("Moved back to Learning", {
        actionLabel: "Undo",
        onAction: () => {
          void db.call("setVocabStatus", { lang: target.lang, lemma: target.lemma, homograph: target.homograph, status: VOCAB_KNOWN })
            .then(() => {
              setQueuedVocabStatus(target, VOCAB_KNOWN);
              options.onVocabChange?.();
              if (!unmounted && isActive()) void renderCard();
              toast("Restored to Known");
            })
            .catch((err) => toast(`Could not update status: ${err instanceof Error ? err.message : String(err)}`));
        },
      });
    } catch (err) {
      toast(`Could not update status: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      busy = false;
    }
  };

  const undoLastRating = async (expectedEntry?: ReviewUndoEntry) => {
    if (busy || !undoStack.length) return;
    if (expectedEntry && undoStack.at(-1) !== expectedEntry) return;
    const entry = undoStack.pop()!;
    busy = true;
    document.querySelectorAll(".toast").forEach((n) => n.remove());
    try {
      let restoredItem = entry.item;
      if (entry.snapshot) {
        const res = await db.call("restoreReview", { snapshot: entry.snapshot });
        if (unmounted || !isActive()) return;
        if (!res.card) {
          toast("Card was removed — cannot undo rating");
          return;
        }
        const nextStatus = res.vocabStatus ?? entry.item.vocab.status;
        restoredItem = { ...entry.item, card: res.card, vocab: { ...entry.item.vocab, status: nextStatus } };
        if (entry.snapshot.vocabStatus !== undefined && res.vocabStatus !== null) {
          for (const q of queue) {
            if (sameLemma(q.vocab, entry.item.vocab)) q.vocab = { ...q.vocab, status: res.vocabStatus };
          }
          options.onVocabChange?.();
        }
        appState.bootInfo.dueReviewCount = res.dueReviewCount;
        notifyReviewUpdated();
      }
      if (entry.requeuedItem) {
        const rIdx = queue.indexOf(entry.requeuedItem, entry.idx + 1);
        if (rIdx !== -1) queue.splice(rIdx, 1);
      }
      queue[entry.idx] = restoredItem;
      if (!entry.wasReviewedBefore) reviewedIds.delete(restoredItem.card.id);
      if (!entry.wasPracticedBefore) practicedIds.delete(restoredItem.card.id);
      ratingCounts[entry.rating] = Math.max(0, ratingCounts[entry.rating] - 1);
      if (entry.promoted) promotedCount = Math.max(0, promotedCount - 1);
      lastLapsedKnown = entry.prevLapsedKnown;
      sessionEndedAt = null;
      idx = entry.idx;
      revealed = true;
      trExpanded = false;
      editingNote = false;
      await renderCard();
      toast("Undid rating");
    } catch (err) {
      undoStack.push(entry);
      toast(`Could not undo rating: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      busy = false;
    }
  };

  const renderLapseCue = () => {
    if (!lastLapsedKnown) return "";
    const rtl = isRtlLang(lastLapsedKnown.lang);
    return `<p class="wb-lapse-cue muted"><bdi lang="${esc(lastLapsedKnown.lang)}"${rtl ? ' dir="rtl"' : ""}>${esc(lastLapsedKnown.lemma)}</bdi> is still marked Known. <button class="text-action" type="button" id="rv-demote-lapsed">Move back to Learning</button></p>`;
  };

  const renderCard = async () => {
    const seq = ++renderSeq;
    syncReviewGuard();
    const hasFilter = Boolean(corpusFilter || kindFilter);
    if (!queue.length) {
      stageEl.innerHTML = `<div class="workbook">
        <p class="wb-prompt">${hasFilter ? "Nothing due for this filter." : "Nothing due for review."}</p>
        ${totalSaved > 0
          ? `<p class="muted">${totalSaved} saved ${totalSaved === 1 ? "passage" : "passages"} scheduled for later.</p>
             <p><button class="rule-btn" type="button" id="rv-practice">Practice saved (${totalSaved})</button></p>`
          : elsewhere.length
          ? ""
          : hasFilter
          ? `<p><button class="text-action" type="button" id="rv-clear-filters">Clear filters</button></p>`
          : `<p class="muted">While reading any text, click a word and select <em>Save word</em> or <em>Save form</em> in the margin to build contextual review cards.</p>`}
        ${elsewhereHtml(elsewhere)}
      </div>`;
      stageEl.querySelector("#rv-practice")?.addEventListener("click", () => void loadQueue(true));
      stageEl.querySelector("#rv-clear-filters")?.addEventListener("click", () => {
        corpusFilter = "";
        kindFilter = "";
        practicedIds.clear();
        void loadQueue(false);
      });
      return;
    }
    if (idx >= queue.length) {
      sessionEndedAt ??= Date.now();
      let remainingDue = 0;
      if (!practiceAll) {
        const check = await db.call("getDueReviews", {
          lang: options.lang,
          corpusId: corpusFilter || undefined,
          kind: kindFilter || undefined,
          limit: 0,
          includeAll: false,
        });
        if (stale(seq)) return;
        remainingDue = check.dueCount;
        totalSaved = check.totalSaved;
        elsewhere = check.elsewhere;
        facets = check.facets;
        availableKinds = check.availableKinds;
        renderFilters();
      }
      const doneCount = reviewedIds.size || queue.length;
      const heading = practiceAll
        ? (practiceRemaining > 0 ? "Practice batch complete." : "Practice session complete.")
        : remainingDue > 0
          ? "Batch complete."
          : "Review session complete.";
      const detail = practiceAll
        ? `Practiced ${doneCount} passage card${doneCount === 1 ? "" : "s"}${practiceRemaining > 0 ? ` · ${practiceRemaining} more remaining` : ""} (schedules unchanged).`
        : remainingDue > 0
          ? `Reviewed ${doneCount} passage card${doneCount === 1 ? "" : "s"}. ${remainingDue} more due for review.`
          : `Reviewed ${doneCount} passage card${doneCount === 1 ? "" : "s"}.`;
      const statParts: string[] = [];
      for (const [r, label] of RATING_LABELS) {
        if (ratingCounts[r] > 0) statParts.push(`${ratingCounts[r]} ${label}`);
      }
      if (!practiceAll && promotedCount > 0) {
        statParts.push(`${promotedCount} promoted to known`);
      }
      if (sessionStartedAt !== null) {
        statParts.push(formatSessionDuration(Math.max(0, sessionEndedAt - sessionStartedAt)));
      }
      stageEl.innerHTML = `<div class="workbook">
        <p class="wb-prompt">${heading}</p>
        <p class="muted">${detail}</p>
        ${statParts.length ? `<p class="wb-stats muted">${esc(statParts.join(" · "))}</p>` : ""}
        ${renderLapseCue()}
        <div class="wb-meta">
          ${!practiceAll && remainingDue > 0 ? `<button class="rule-btn primary" type="button" id="rv-continue">Review next batch (${Math.min(REVIEW_BATCH_LIMIT, remainingDue)})</button>` : ""}
          ${practiceAll && practiceRemaining > 0 ? `<button class="rule-btn primary" type="button" id="rv-practice-next">Practice next ${Math.min(REVIEW_BATCH_LIMIT, practiceRemaining)}</button>` : ""}
          ${practiceAll && totalSaved > 0 ? `<button class="text-action" type="button" id="rv-practice-reset">Start over</button>` : ""}
          ${!practiceAll && !remainingDue && totalSaved > 0 ? `<button class="text-action" type="button" id="rv-practice">Practice saved (${totalSaved})</button>` : ""}
          ${undoStack.length ? `<button class="text-action muted-action" type="button" id="rv-undo" title="Undo last rating (z)">Undo last</button>` : ""}
          <a href="#/">Return to catalogue</a>
        </div>
        ${elsewhereHtml(elsewhere)}
      </div>`;
      stageEl.querySelector("#rv-continue")?.addEventListener("click", () => void loadQueue(false));
      stageEl.querySelector("#rv-practice")?.addEventListener("click", () => void loadQueue(true));
      stageEl.querySelector("#rv-practice-next")?.addEventListener("click", () => void loadQueue(true, { continuePractice: true }));
      stageEl.querySelector("#rv-practice-reset")?.addEventListener("click", () => void loadQueue(true));
      stageEl.querySelector("#rv-undo")?.addEventListener("click", () => void undoLastRating());
      stageEl.querySelector("#rv-demote-lapsed")?.addEventListener("click", () => {
        if (lastLapsedKnown) void demoteToLearning(lastLapsedKnown);
      });
      return;
    }

    const item = queue[idx]!;
    const pack = await loadLanguagePack(item.packId || item.langCode);
    if (stale(seq)) return;
    const morphLabel = item.card.morphUd ? pack.describeMorph(item.card.morphUd) : null;
    const readHref = `#/${encodeURIComponent(item.card.corpusId)}/read/${encodeURIComponent(item.card.workSlug)}?cite=${encodeURIComponent(item.card.cite)}&w=${encodeURIComponent(item.excerpt.match)}`;
    const rtl = pack.dir === "rtl" || isRtlLang(item.langCode);
    const dirAttr = rtl ? ' dir="rtl"' : "";
    const lemmaHtml = item.lemmaId !== null
      ? `<a href="#/${encodeURIComponent(item.card.corpusId)}/lemma/${item.lemmaId}" lang="${esc(item.langCode)}"${dirAttr}><strong>${esc(item.card.lemma)}</strong></a>`
      : `<strong lang="${esc(item.langCode)}"${dirAttr}>${esc(item.card.lemma)}</strong>`;

    const cardState = {
      stability: item.card.stability,
      difficulty: item.card.difficulty,
      dueAt: item.card.dueAt,
      updatedAt: item.card.reviewedAt,
      status: item.vocab.status,
    };
    const ratings: { r: ReviewRating; label: string; ivl: string }[] = RATING_LABELS.map(([r, label]) => {
      const next = scheduleReview(cardState, r);
      return { r, label, ivl: formatInterval(next.intervalDays) };
    });
    const allSameIvl = !practiceAll && ratings.every((x) => x.ivl === ratings[0]!.ivl);

    const citeLabel = formatCite(
      { slug: item.card.workSlug, abbr: item.workAbbr, levels: item.workLevels },
      item.excerpt.cite,
    );

    const isForm = item.card.kind === "form";
    const cueTarget = item.seg || item.card.lemma;
    const showCompoundCue = !isForm && Boolean(item.isCompound) && Boolean(cueTarget)
      && pack.searchKey(cueTarget) !== pack.searchKey(item.excerpt.match);
    const askHtml = isForm
      ? `Parse this form of ${lemmaHtml}${item.gloss ? ` <span class="muted">(${esc(item.gloss)})</span>` : ""}`
      : showCompoundCue
        ? `What does <bdi class="wb-cue" lang="${esc(item.langCode)}"${dirAttr}>${esc(cueTarget)}</bdi> <span class="muted">(in <bdi lang="${esc(item.langCode)}"${dirAttr}>${esc(item.excerpt.match)}</bdi>)</span> mean here?`
        : "What does the highlighted word mean here?";

    const parseHtml = morphLabel
      ? `${esc(morphLabel.form || morphLabel.pos)}${morphLabel.form ? ` <span class="muted" style="font-style:italic">${esc(morphLabel.pos)}</span>` : ""}`
      : "";

    let answerReadingHtml = "";
    if (revealed) {
      const lemmaTranslit = pack.readingAid?.transliterate?.(item.card.lemma) || "";
      const segText = item.seg && item.seg !== item.card.lemma && (item.isCompound || pack.readingAid?.hasVowels?.(item.seg))
        ? item.seg
        : "";
      const rawSegTranslit = segText && pack.readingAid?.transliterate ? pack.readingAid.transliterate(segText) : "";
      const segTranslit = rawSegTranslit && rawSegTranslit !== segText && rawSegTranslit !== lemmaTranslit ? rawSegTranslit : "";
      const readingHtml = renderLemmaReadingHtml(
        pack,
        item.card.lemma,
        item.reading ? { entries: {}, reading: item.reading } : undefined,
        rtl,
      );
      const rawSurfaceTranslit = !readingHtml && !segTranslit && !item.isCompound && pack.readingAid?.transliterate
        ? pack.readingAid.transliterate(item.excerpt.match)
        : "";
      const surfaceTranslit = rawSurfaceTranslit && rawSurfaceTranslit !== item.excerpt.match ? rawSurfaceTranslit : "";
      const translitDir = rtl ? ' dir="ltr"' : "";
      const parts: string[] = [];
      if (segText && segText !== item.excerpt.match) {
        parts.push(`<bdi lang="${esc(item.langCode)}"${dirAttr}>${esc(segText)}</bdi>${segTranslit ? ` <span class="translit"${translitDir}>${esc(segTranslit)}</span>` : ""}`);
      } else if (segTranslit) {
        parts.push(`<span class="translit"${translitDir}>${esc(segTranslit)}</span>`);
      }
      if (readingHtml) parts.push(readingHtml);
      else if (surfaceTranslit) parts.push(`<span class="reading translit"${translitDir}>${esc(surfaceTranslit)}</span>`);
      if (parts.length) answerReadingHtml = `<p class="wb-reading">${parts.join(" · ")}</p>`;
    }

    let trHtml = "";
    if (item.translation) {
      const hint = item.langCode === "ar" ? "fa" : item.langCode === "fa" ? "ar" : undefined;
      const trAttrs = translationAttrsForWork(options.home, item.card.workSlug, item.translation, hint);
      const cut = truncateAtWord(item.translation, REVIEW_TR_MAX_CHARS, REVIEW_TR_MAX_LINES);
      const shown = cut.truncated && !trExpanded ? `${esc(cut.text)}…` : esc(item.translation);
      const toggle = cut.truncated
        ? ` <button type="button" class="rev-more" id="rv-tr-toggle">${trExpanded ? "Show less" : "Show full"}</button>`
        : "";
      trHtml = `<p class="wb-tr-peek"${trAttrs}>${shown}${toggle}</p>`;
    }

    const noteHtml = editingNote
      ? `<div class="wb-note-edit">
          <textarea class="mw-note" id="rv-note-input" rows="2" dir="auto" placeholder="Add a note for future reviews…">${esc(item.card.userNote ?? "")}</textarea>
          <div class="wb-note-actions">
            <button class="text-action" type="button" id="rv-note-save">Save</button>
            <button class="text-action muted-action" type="button" id="rv-note-cancel">Cancel</button>
          </div>
        </div>`
      : item.card.userNote
        ? `<p class="wb-note">${esc(item.card.userNote)}</p>`
        : "";

    stageEl.innerHTML = `<div class="workbook">
      <div class="wb-progress">
        <span>Card ${idx + 1} of ${queue.length}${practiceAll ? " · Practice" : ""} · ${isForm ? "Form" : "Word"} · ${esc(item.langName)}</span>
        <span class="wb-progress-right">${undoStack.length ? `<button class="text-action muted-action" type="button" id="rv-undo" title="Undo last rating (z)">Undo</button>` : ""}<span>${esc(citeLabel)}</span></span>
      </div>
      ${renderLapseCue()}
      <p class="wb-prompt" lang="${esc(item.langCode)}"${dirAttr}>
        ${esc(item.excerpt.before)}<span class="wb-target">${esc(item.excerpt.match)}</span>${esc(item.excerpt.after)}
      </p>
      <p class="wb-ask">${askHtml}</p>
      ${!revealed
        ? `<p><button class="rule-btn primary" type="button" id="rv-reveal">Show answer <span class="kbd-hint" style="margin-left:0.35rem;border-color:currentColor;color:inherit">Space</span></button></p>`
        : `<div style="border-top:1px solid var(--border);padding-top:0.9rem">
            <p style="margin:0 0 0.25rem;font-size:1.22rem">
              ${isForm
                ? parseHtml
                : `${lemmaHtml}${morphLabel ? ` <span class="muted" style="font-style:italic">${esc(morphLabel.pos)}${morphLabel.form ? ` · ${esc(morphLabel.form)}` : ""}</span>` : ""}`}
            </p>
            ${answerReadingHtml}
            ${item.gloss && !isForm ? `<p style="margin:0.2rem 0 0.55rem">${esc(item.gloss)}</p>` : ""}
            ${noteHtml}
            ${trHtml}
            <div class="wb-meta">
              <a href="${readHref}">Open passage</a>
              ${!editingNote ? `<button class="text-action muted-action" type="button" id="rv-note-edit">${item.card.userNote ? "Edit note" : "Add note"}</button>` : ""}
              ${!isForm && item.vocab.status === VOCAB_KNOWN ? `<button class="text-action muted-action" type="button" id="rv-demote">Move back to Learning</button>` : ""}
              <button class="text-action muted-action" type="button" id="rv-delete">Remove card</button>
            </div>
            <div class="rate-strip${trExpanded ? " docked" : ""}">
              ${ratings.map((x) => `<button class="rate-btn" type="button" data-rate="${x.r}">${x.label}${
                practiceAll ? `<small class="rate-key">${x.r}</small>` : `<small><span class="rate-key">${x.r} · </span>${x.ivl}</small>`
              }</button>`).join("")}
            </div>
            ${allSameIvl ? `<p class="wb-ivl-note faint">Reviewed recently — intervals stay at ${ratings[0]!.ivl} until more time passes.</p>` : ""}
          </div>`}
    </div>`;

    stageEl.querySelector("#rv-undo")?.addEventListener("click", () => void undoLastRating());
    stageEl.querySelector("#rv-demote-lapsed")?.addEventListener("click", () => {
      if (lastLapsedKnown) void demoteToLearning(lastLapsedKnown);
    });
    stageEl.querySelector("#rv-demote")?.addEventListener("click", () => {
      void demoteToLearning({ lang: item.card.lang, lemma: item.card.lemma, homograph: item.card.homograph });
    });
    stageEl.querySelector("#rv-reveal")?.addEventListener("click", () => {
      sessionStartedAt ??= Date.now();
      revealed = true;
      void renderCard();
    });
    stageEl.querySelector("#rv-tr-toggle")?.addEventListener("click", () => {
      trExpanded = !trExpanded;
      void renderCard();
    });
    stageEl.querySelector("#rv-note-edit")?.addEventListener("click", () => {
      editingNote = true;
      void renderCard();
    });

    const noteInput = stageEl.querySelector<HTMLTextAreaElement>("#rv-note-input");
    if (noteInput) {
      let noteDone = false;
      const cancelNote = () => {
        if (noteDone) return;
        noteDone = true;
        editingNote = false;
        void renderCard();
      };
      const saveNote = async () => {
        if (noteDone) return;
        noteDone = true;
        const nextNote = noteInput.value.trim() || null;
        if (nextNote === (item.card.userNote ?? null)) {
          editingNote = false;
          void renderCard();
          return;
        }
        try {
          await db.call("setCardNote", { cardId: item.card.id, note: noteInput.value });
          for (const q of queue) {
            if (q.card.id === item.card.id) q.card = { ...q.card, userNote: nextNote };
          }
          editingNote = false;
          toast("Saved");
          if (!unmounted && isActive()) void renderCard();
        } catch (err) {
          noteDone = false;
          toast(`Could not save note: ${err instanceof Error ? err.message : String(err)}`);
        }
      };
      stageEl.querySelector("#rv-note-save")?.addEventListener("pointerdown", (e) => e.preventDefault());
      stageEl.querySelector("#rv-note-cancel")?.addEventListener("pointerdown", (e) => e.preventDefault());
      stageEl.querySelector("#rv-note-save")?.addEventListener("click", () => void saveNote());
      stageEl.querySelector("#rv-note-cancel")?.addEventListener("click", cancelNote);
      noteInput.addEventListener("blur", () => void saveNote());
      noteInput.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          void saveNote();
        } else if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          cancelNote();
        }
      });
    }

    stageEl.querySelector("#rv-delete")?.addEventListener("click", async () => {
      if (busy) return;
      busy = true;
      const snapshotIdx = idx;
      const wasRevealed = revealed;
      const wasDue = item.card.dueAt === null || item.card.dueAt <= Date.now();
      const sessionGen = queueGen;
      const removedEntries = queue.map((q, i) => ({ q, i })).filter(({ q, i }) => i >= idx && q.card.id === item.card.id);
      try {
        const res = await db.call("deleteCard", { cardId: item.card.id });
        if (unmounted) return;
        queue = queue.filter((q, i) => i < idx || q.card.id !== item.card.id);
        totalSaved = Math.max(0, totalSaved - 1);
        const facet = facets.find((f) => f.corpusId === item.card.corpusId);
        if (facet) {
          facet.total = Math.max(0, facet.total - 1);
          if (wasDue) facet.due = Math.max(0, facet.due - 1);
          renderFilters();
        }
        appState.bootInfo.dueReviewCount = res.dueReviewCount;
        notifyReviewUpdated();
        revealed = false;
        trExpanded = false;
        editingNote = false;
        if (res.card) {
          const deletedCard = res.card;
          const deletedAt = res.deletedAt;
          let restored = false;
          toast("Card removed", {
            actionLabel: "Undo",
            onAction: () => {
              if (restored) return;
              restored = true;
              void (async () => {
                try {
                  const r = await db.call("restoreCard", { card: deletedCard, deletedAt });
                  appState.bootInfo.dueReviewCount = r.dueReviewCount;
                  notifyReviewUpdated();
                  if (!unmounted && isActive()) {
                    if (sessionGen === queueGen) {
                      if (r.card.id !== deletedCard.id) {
                        for (const u of undoStack) {
                          if (u.item.card.id === deletedCard.id) u.item = { ...u.item, card: { ...u.item.card, id: r.card.id } };
                          if (u.snapshot?.cardId === deletedCard.id) u.snapshot = { ...u.snapshot, cardId: r.card.id };
                        }
                        if (reviewedIds.delete(deletedCard.id)) reviewedIds.add(r.card.id);
                        if (practicedIds.delete(deletedCard.id)) practicedIds.add(r.card.id);
                      }
                      for (const { q, i } of removedEntries) {
                        queue.splice(Math.min(i, queue.length), 0, { ...q, card: r.card });
                      }
                      totalSaved++;
                      if (facet) {
                        facet.total++;
                        if (wasDue) facet.due++;
                        renderFilters();
                      }
                      idx = Math.min(snapshotIdx, Math.max(0, queue.length - 1));
                      revealed = wasRevealed;
                      sessionEndedAt = null;
                      await renderCard();
                    } else {
                      await loadQueue(practiceAll);
                    }
                  }
                  toast("Card restored");
                } catch (err) {
                  restored = false;
                  toast(`Could not restore card: ${err instanceof Error ? err.message : String(err)}`);
                }
              })();
            },
          });
        } else {
          toast("Card removed");
        }
        await renderCard();
      } catch (err) {
        toast(`Could not remove card: ${err instanceof Error ? err.message : String(err)}`);
      } finally {
        busy = false;
      }
    });

    const rateButtons = [...stageEl.querySelectorAll<HTMLButtonElement>("[data-rate]")];
    rateButtons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (busy) return;
        busy = true;
        sessionStartedAt ??= Date.now();
        rateButtons.forEach((b) => { b.disabled = true; });
        try {
          const rating = Number(btn.dataset.rate) as ReviewRating;
          const label = RATING_LABELS.find(([r]) => r === rating)![1];
          let snapshot: ReviewSnapshot | null = null;
          let promoted = false;
          let requeuedItem: DueReviewItem | undefined;
          if (!practiceAll) {
            const res = await db.call("submitReview", { cardId: item.card.id, rating });
            if (unmounted) return;
            snapshot = res.snapshot;
            promoted = res.promoted;
            appState.bootInfo.dueReviewCount = res.dueReviewCount;
            notifyReviewUpdated();
            const nextStatus = mergeVocabStatusAfterReview(item.vocab.status, res.status);
            if (res.snapshot.vocabStatus !== undefined) {
              for (const q of queue) {
                if (sameLemma(q.vocab, item.vocab)) q.vocab = { ...q.vocab, status: nextStatus };
              }
              options.onVocabChange?.();
            }
            if (rating === 1) {
              requeuedItem = {
                ...item,
                card: {
                  ...item.card,
                  stability: res.stability,
                  difficulty: res.difficulty,
                  dueAt: res.dueAt,
                  reviewedAt: res.snapshot.changedAt,
                },
                vocab: { ...item.vocab, status: nextStatus },
              };
            }
          } else if (rating === 1) {
            requeuedItem = { ...item };
          }
          const wasReviewedBefore = reviewedIds.has(item.card.id);
          const wasPracticedBefore = practicedIds.has(item.card.id);
          const entry: ReviewUndoEntry = {
            idx,
            item,
            rating,
            snapshot,
            promoted,
            requeuedItem,
            wasReviewedBefore,
            wasPracticedBefore,
            prevLapsedKnown: lastLapsedKnown,
          };
          undoStack.push(entry);
          reviewedIds.add(item.card.id);
          if (practiceAll) practicedIds.add(item.card.id);
          ratingCounts[rating]++;
          if (promoted) promotedCount++;
          lastLapsedKnown = rating === 1 && !isForm && item.vocab.status === VOCAB_KNOWN
            ? { lang: item.card.lang, lemma: item.card.lemma, homograph: item.card.homograph }
            : null;
          if (requeuedItem) queue = requeueReviewCard(queue, idx, 3, requeuedItem);
          idx++;
          revealed = false;
          trExpanded = false;
          editingNote = false;
          await renderCard();
          toast(`Rated ${label}`, { actionLabel: "Undo", onAction: () => void undoLastRating(entry) });
        } catch (err) {
          rateButtons.forEach((b) => { b.disabled = false; });
          toast(`Could not save review: ${err instanceof Error ? err.message : String(err)}`);
        } finally {
          busy = false;
        }
      });
    });

    applyDisplayScript(stageEl, item.card.corpusId, pack);
    if (noteInput) {
      noteInput.focus();
      noteInput.setSelectionRange(noteInput.value.length, noteInput.value.length);
    }
  };

  const onKey = (e: KeyboardEvent) => {
    if (studyShortcutBlocked(e) || busy || editingNote) return;
    if ((e.key === "z" || e.key === "Z") && !e.shiftKey && undoStack.length > 0) {
      e.preventDefault();
      void undoLastRating();
    } else if (!revealed && (e.key === " " || e.key === "Enter")) {
      const btn = stageEl.querySelector<HTMLButtonElement>("#rv-reveal");
      if (btn) {
        e.preventDefault();
        btn.click();
      }
    } else if (revealed && e.key >= "1" && e.key <= "4") {
      const btn = stageEl.querySelector<HTMLButtonElement>(`[data-rate="${e.key}"]`);
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    }
  };
  document.addEventListener("keydown", onKey);
  await loadQueue(false);
  return () => {
    unmounted = true;
    renderSeq++;
    setReviewInProgress(false);
    document.removeEventListener("keydown", onKey);
  };
}

export async function renderGlobalReview(host: ViewHost): Promise<() => void> {
  document.title = "Review · Glossa";
  appState.paletteContext = {};
  host.commit(`${renderTopbar({
    crumbs: [...libraryCrumbs(), { label: "Review" }],
    activeNav: "review",
  })}
  <main class="folio">
    <header class="folio-head">
      <h1>Review</h1>
      <p class="folio-meta">Contextual spaced-repetition cards across your installed texts</p>
    </header>
    <div id="global-review-pane"></div>
  </main>`);

  let unmounted = false;
  const unwireBar = wireTopbar({});
  const unwirePane = await renderReviewPane(document.getElementById("global-review-pane")!, { isActive: () => !unmounted });
  return () => {
    unmounted = true;
    unwirePane();
    unwireBar();
  };
}
