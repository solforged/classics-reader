import { describe, expect, test } from "bun:test";
import { ensureManuscriptCss, hasCollectionEditions, hasManuscript, manuscriptGroupsForCollection, manuscriptOfflineAssets, manuscriptSectionAttr, manuscriptUnitLabel } from "./manuscript";
import { site as sanskritSite } from "../../corpora/sanskrit/site";
import { memoizeCssLoader, renderHistoricalFigureHtml } from "./manuscript/helpers";
import type { HistoricalFigureSpec } from "./manuscript/types";
import { escInlineHtml } from "./render";

describe("manuscript edition registry metadata", () => {
  test("recognizes all fourteen styled editions with their units", () => {
    for (const id of [
      "edda", "greek", "latin",
      "vulgate", "tanakh",
      "greek-bible", "gothic", "slavonic",
    ]) {
      expect(hasManuscript(id)).toBe(true);
      expect(hasCollectionEditions(id)).toBe(false);
    }
    expect(hasManuscript("italian", "dante")).toBe(true);
    expect(hasManuscript("italian", "machiavelli")).toBe(true);
    expect(hasManuscript("arabic", "muqaddimah")).toBe(true);
    expect(hasCollectionEditions("arabic")).toBe(true);
    expect(hasManuscript("french-history")).toBe(false);
    // An edition without a look still names its units.
    expect(hasManuscript("altertum")).toBe(false);
    expect(ensureManuscriptCss("altertum")).toBeNull();
    expect(manuscriptUnitLabel("altertum")).toBe("section");
    expect(hasManuscript(undefined)).toBe(false);
    expect(manuscriptUnitLabel("italian", "dante")).toBe("canto");
    expect(manuscriptUnitLabel("italian", "machiavelli")).toBe("work");
    expect(manuscriptUnitLabel("edda")).toBe("text");
    expect(manuscriptUnitLabel("arabic", "muqaddimah")).toBe("section");
    expect(manuscriptUnitLabel("arabic")).toBe("work");
    expect(manuscriptUnitLabel("greek")).toBe("work");
    expect(manuscriptUnitLabel("latin")).toBe("work");
    expect(manuscriptUnitLabel("vulgate")).toBe("book");
    expect(manuscriptUnitLabel("tanakh")).toBe("book");
    expect(manuscriptUnitLabel("greek-bible")).toBe("book");
    expect(manuscriptUnitLabel("gothic")).toBe("book");
    expect(manuscriptUnitLabel("slavonic")).toBe("gospel");
    expect(manuscriptUnitLabel("french-history")).toBe("work");
  });
});

describe("a reader whose collections wear different editions", () => {
  test("Italian resolves each collection's edition, none on its own page, and gives its collections pages", async () => {
    expect(hasCollectionEditions("italian")).toBe(true);
    expect(hasManuscript("italian")).toBe(false);
    expect(hasManuscript("italian", "index")).toBe(false);
    expect(hasManuscript("italian", "inferno")).toBe(false);
    expect(manuscriptUnitLabel("italian")).toBe("work");
    expect(ensureManuscriptCss("italian")).toBeNull();
    expect(ensureManuscriptCss("italian", "index")).toBeNull();

    await ensureManuscriptCss("italian", "dante");
    await ensureManuscriptCss("italian", "machiavelli");
    // Each collection reads its own edition, loaded once, and the reader's page none.
    expect(manuscriptSectionAttr("italian", "dante")).toBe(' data-cantica="index"');
    expect(manuscriptSectionAttr("italian", "machiavelli")).toBe(' data-realm="index"');
    expect(manuscriptSectionAttr("italian", "dante", "inferno")).toBe(' data-cantica="inferno"');
    expect(manuscriptSectionAttr("italian", "machiavelli", "arte")).toBe(' data-realm="arte"');
    expect(manuscriptSectionAttr("italian", "index")).toBe("");
    expect(manuscriptGroupsForCollection("italian", "dante")?.map((g) => g.id)).toEqual(["inferno", "purgatorio", "paradiso"]);
    expect(manuscriptGroupsForCollection("italian", "machiavelli")?.map((g) => g.id)).toEqual(["principe", "arte", "discorsi"]);
    expect(manuscriptGroupsForCollection("italian", "index")).toBeUndefined();
  });
});

describe("the Sanskrit reader's collections", () => {
  test("the Ṛgveda, the Upaniṣads and the Bhagavadgītā wear editions of their own, the classical collections none", async () => {
    expect(hasCollectionEditions("sanskrit")).toBe(true);
    expect(hasManuscript("sanskrit")).toBe(false);
    expect(sanskritSite.collections.filter((c) => hasManuscript("sanskrit", c.id)).map((c) => c.id)).toEqual(["rigveda", "upanishads", "gita"]);
    expect(manuscriptUnitLabel("sanskrit", "rigveda")).toBe("book");
    expect(manuscriptUnitLabel("sanskrit", "upanishads")).toBe("text");
    expect(manuscriptUnitLabel("sanskrit", "gita")).toBe("chapter");
    expect(manuscriptUnitLabel("sanskrit", "vyasa")).toBe("work");

    await Promise.all(["rigveda", "upanishads", "gita"].map((id) => ensureManuscriptCss("sanskrit", id)));
    // A collection's page is neutral; each work, and each group of the Ṛgveda's and Upaniṣads' pages, has its own realm.
    const { sanskritEditions } = await import("./manuscript/sanskrit");
    expect(manuscriptSectionAttr("sanskrit", "gita")).toBe(' data-realm="index"');
    expect(manuscriptSectionAttr("sanskrit", "rigveda")).toBe(' data-realm="index"');
    expect(sanskritEditions.gita.resolveSection("gita", "bhagavad-gita-9")).toBe("vishvarupa");
    expect(sanskritEditions.rigveda.resolveSection("rigveda", "mandala-8")).toBe("agni");
    expect(sanskritEditions.rigveda.resolveSection("rigveda", "mandala-10")).toBe("dawn");
    expect(sanskritEditions.upanishads.resolveSection("upanishads", "mundaka")).toBe("dawn");
    expect(sanskritEditions.upanishads.resolveSection("upanishads", "chandogya-3")).toBe("soma");
    expect(manuscriptSectionAttr("sanskrit", "vyasa")).toBe("");

    const rigveda = manuscriptGroupsForCollection("sanskrit", "rigveda") ?? [];
    expect(rigveda.map((g) => [g.id, g.section, g.plate?.rubric.split(" · ")[1]])).toEqual([
      ["mandala-1", "agni", "Agni & the Sacred Fire"], ["family-books", "indra", "The Family Books (Maṇḍalas II–VII)"],
      ["mandala-8", "agni", undefined], ["mandala-9", "soma", "Maṇḍala IX"], ["mandala-10", "dawn", "Maṇḍala X"],
    ]);
    const works = sanskritSite.works.filter((w) => w.collection === "rigveda").map((w) => w.slug);
    expect(rigveda.map((g) => works.filter(g.match).join())).toEqual(
      ["mandala-1", "mandala-2,mandala-3,mandala-4,mandala-5,mandala-6,mandala-7", "mandala-8", "mandala-9", "mandala-10"]);
    // The Family Books' plate speaks of all six.
    expect(rigveda[1]?.plate?.blurb).toContain("six priestly lineages");

    const upanishads = manuscriptGroupsForCollection("sanskrit", "upanishads") ?? [];
    expect(upanishads.map((g) => [g.id, g.section])).toEqual([["verse-upanishads", "agni"], ["chandogya", "soma"]]);
    expect(["kena", "katha", "mundaka", "chandogya-1", "chandogya-8"].map((slug) => upanishads.find((g) => g.match(slug))?.id))
      .toEqual(["verse-upanishads", "verse-upanishads", "verse-upanishads", "chandogya", "chandogya"]);

    // The Gītā's page has the one banner, and its chapters the groups its works name.
    expect(manuscriptGroupsForCollection("sanskrit", "gita")).toBeUndefined();
    expect(sanskritEditions.gita.plateForCollection("gita")?.rubric).toBe("Mahābhārata · Bhīṣmaparvan");
    expect(sanskritEditions.gita.plateForWork("gita", "bhagavad-gita-13")?.rubric).toBe("Chapters 13–18 · Field, Qualities & Renunciation");
    expect(manuscriptGroupsForCollection("sanskrit", "vyasa")).toBeUndefined();
  });
});

describe("expandable historical figure renderer", () => {
  const sampleColor: HistoricalFigureSpec = {
    id: "muq-idrisi-world-map",
    workSlug: "discussion-2",
    cite: "19",
    inColophon: true,
    title: "Al-Idrīsī’s Circular World Map",
    summary: "Al-Idrīsī’s circular world map (MS. Pococke 375)",
    caption: "South sits at the top.",
    credit: "Bodleian Library · Public domain.",
    src: "/assets/idrisi.webp",
    alt: "Circular map",
    kind: "color",
    rotatable: { initialLabel: "Rotate North-Up", rotatedLabel: "Restore South-Up" },
  };

  const sampleMono: HistoricalFigureSpec = {
    id: "mach-arte-camp",
    workSlug: "arte-della-guerra",
    cite: "6.3",
    title: "Plan of the Encampment",
    summary: "Book VI engraving: fortified camp",
    caption: "Square Roman camp.",
    credit: "After 1521 Giunta.",
    src: "/assets/camp.webp",
    alt: "Camp plan",
    kind: "monochrome",
  };

  test("renders color rotatable figure without monochrome inversion class", () => {
    const html = renderHistoricalFigureHtml(sampleColor, true);
    expect(html).toContain('class="hist-figure hist-figure-inline"');
    expect(html).toContain('class="hist-fig-img"');
    expect(html).not.toContain("is-mono");
    expect(html).toContain('data-fig-rotate="muq-idrisi-world-map"');
    expect(html).toContain("Rotate North-Up");
    expect(html).toContain('data-zoom-kind="color"');
  });

  test("renders monochrome figure with is-mono class and without rotate control", () => {
    const html = renderHistoricalFigureHtml(sampleMono, false);
    expect(html).toContain('class="hist-figure"');
    expect(html).not.toContain("hist-figure-inline");
    expect(html).toContain('class="hist-fig-img is-mono"');
    expect(html).not.toContain("data-fig-rotate");
    expect(html).toContain('data-zoom-kind="monochrome"');
  });
});

describe("edition section, plate, and historical figure resolvers", () => {
  test("Dante resolves 13 narrative woodcuts, sub-cantica realms, and Botticelli Map of Hell", async () => {
    const { danteEdition } = await import("./manuscript/dante");
    expect(danteEdition.resolveSection("dante", "inferno-1")).toBe("inferno");
    expect(danteEdition.resolveSection("dante", "inferno-34")).toBe("cocytus");
    expect(danteEdition.resolveSection("dante", "purgatorio-5")).toBe("purgatorio");
    expect(danteEdition.resolveSection("dante", "purgatorio-30")).toBe("eden");
    expect(danteEdition.resolveSection("dante", "paradiso-10")).toBe("paradiso");
    expect(danteEdition.resolveSection("dante", "paradiso-33")).toBe("empyrean");

    // Distinct plates across all 13 narrative zones
    const seen = new Set(
      [
        "inferno-1", "inferno-5", "inferno-10", "inferno-26", "inferno-34",
        "purgatorio-1", "purgatorio-9", "purgatorio-27", "purgatorio-30",
        "paradiso-1", "paradiso-18", "paradiso-21", "paradiso-33",
      ].map((slug) => danteEdition.plateForWork("dante", slug)?.rubric),
    );
    expect(seen.size).toBe(13);

    const figs11 = danteEdition.figuresForWork?.("inferno-11") ?? [];
    expect(figs11).toHaveLength(1);
    expect(figs11[0]?.cite).toBe("11.16");
    expect(figs11[0]?.kind).toBe("color");

    const cantiche = danteEdition.groupsForCollection?.("dante") ?? [];
    expect(cantiche.map((g) => [g.id, g.section, g.title])).toEqual([
      ["inferno", "inferno", "Inferno"], ["purgatorio", "purgatorio", "Purgatorio"], ["paradiso", "paradiso", "Paradiso"],
    ]);
    expect(cantiche.map((g) => g.match("purgatorio-12"))).toEqual([false, true, false]);
    expect(cantiche[2]?.plate?.rubric).toBe("Cantica Terza · Paradiso");
  });

  test("Machiavelli resolves civic realms, five Cinquecento plates, and five Arte diagrams", async () => {
    const { machiavelliEdition } = await import("./manuscript/machiavelli");
    expect(machiavelliEdition.resolveSection("machiavelli", "principe")).toBe("principe");
    expect(machiavelliEdition.resolveSection("machiavelli", "arte-della-guerra")).toBe("arte");
    expect(machiavelliEdition.resolveSection("machiavelli", "discorsi-2")).toBe("discorsi");

    const plates = new Set(
      ["principe", "arte-della-guerra", "discorsi-1", "discorsi-2", "discorsi-3"]
        .map((slug) => machiavelliEdition.plateForWork(undefined, slug)?.rubric),
    );
    expect(plates.size).toBe(5);

    const figs = machiavelliEdition.figuresForWork?.("arte-della-guerra") ?? [];
    expect(figs.map((f) => f.cite)).toEqual(["2.19", "2.21", "3.8", "5.1", "6.3"]);
    expect(figs.every((f) => f.inColophon && f.kind === "monochrome")).toBe(true);

    const groups = machiavelliEdition.groupsForCollection?.("machiavelli") ?? [];
    expect(groups.map((g) => g.id)).toEqual(["principe", "arte", "discorsi"]);
    expect(groups[1]?.plate?.rubric).toContain("Orti Oricellari");
    expect(groups[2]?.plate?.blurb).toContain("<i>Discorsi sopra la prima deca di Tito Livio</i>");
    expect(["principe", "arte-della-guerra", "discorsi-dedication", "discorsi-1", "discorsi-3"]
      .map((slug) => groups.find((g) => g.match(slug))?.id)).toEqual(["principe", "arte", "discorsi", "discorsi", "discorsi"]);
  });

  test("Eddas resolve Nordic realms, seven woodcut clusters, and Ramsund + SÁM 66 figures", async () => {
    const { eddaEdition } = await import("./manuscript/edda");
    expect(eddaEdition.resolveSection("poetic-edda", "voluspa")).toBe("myth");
    expect(eddaEdition.resolveSection("poetic-edda", "fafnismal")).toBe("hero");
    expect(eddaEdition.resolveSection("prose-edda", "gylfaginning")).toBe("snorri");

    const plates = new Set(
      ["voluspa", "havamal", "hymiskvida", "fafnismal", "atlakvida", "gylfaginning", "skaldskaparmal"]
        .map((slug) => eddaEdition.plateForWork(undefined, slug)?.rubric),
    );
    expect(plates.size).toBe(7);

    const eddaGroups = eddaEdition.groupsForCollection?.("poetic-edda") ?? [];
    expect(eddaGroups.map((g) => g.section)).toEqual(["myth", "hero"]);
    expect(eddaGroups[0]?.match("voluspa")).toBe(true);
    expect(eddaGroups[1]?.match("fafnismal")).toBe(true);

    expect(eddaEdition.figuresForWork?.("fafnismal")[0]?.cite).toBe("intro");
    expect(eddaEdition.figuresForWork?.("fafnismal")[0]?.inColophon).toBe(false);
    expect(eddaEdition.figuresForWork?.("reginsmal")[0]?.inColophon).toBe(true);
    expect(eddaEdition.figuresForWork?.("gylfaginning")[0]?.cite).toBe("2");
    expect(eddaEdition.figuresForWork?.("gylfaginning")[0]?.kind).toBe("color");
  });

  test("Ibn Khaldūn resolves tadhhīb realms, five aniconic plates, and rotatable al-Idrīsī map at Muq. 1.2.19", async () => {
    const { muqaddimahEdition } = await import("./manuscript/muqaddimah");
    expect(muqaddimahEdition.resolveSection("muqaddimah", "preface")).toBe("history");
    expect(muqaddimahEdition.resolveSection("muqaddimah", "discussion-2")).toBe("climes");
    expect(muqaddimahEdition.resolveSection("muqaddimah", "discussion-6")).toBe("spirit");

    const plates = new Set(
      ["preface", "book-one", "discussion-2", "discussion-4", "discussion-6"]
        .map((slug) => muqaddimahEdition.plateForWork("muqaddimah", slug)?.rubric),
    );
    expect(plates.size).toBe(5);

    const muqGroups = muqaddimahEdition.groupsForCollection?.("muqaddimah") ?? [];
    expect(muqGroups.map((g) => g.id)).toEqual(["preface-intro", "book-one"]);

    const figs = muqaddimahEdition.figuresForWork?.("discussion-2") ?? [];
    expect(figs).toHaveLength(1);
    expect(figs[0]?.cite).toBe("19");
    expect(figs[0]?.kind).toBe("color");
    expect(figs[0]?.rotatable?.initialLabel).toContain("North-Up");
  });

  test("Ancient Greek resolves 4 historical realms, 11 author/epic plates, and 3 historical figures", async () => {
    const { greekEdition } = await import("./manuscript/greek");
    expect(greekEdition.resolveSection("homer", "iliad-1")).toBe("archaic");
    expect(greekEdition.resolveSection("thucydides", "thucydides-1")).toBe("history");
    expect(greekEdition.resolveSection("diodorus", "library-1")).toBe("history");
    expect(greekEdition.resolveSection("strabo", "geography-17-1")).toBe("history");
    expect(greekEdition.resolveSection("philo", "against-flaccus")).toBe("history");
    expect(greekEdition.resolveSection("josephus", "against-apion-1")).toBe("history");
    expect(greekEdition.resolveSection(undefined, "against-apion-1")).toBe("history");
    expect(greekEdition.resolveSection("aristotle", "politics-1")).toBe("stoa");
    expect(greekEdition.resolveSection("aristotle", "metaphysics-1")).toBe("stoa");
    expect(greekEdition.resolveSection("aristotle", "poetics")).toBe("stoa");
    expect(greekEdition.resolveSection("marcus", "meditations-1")).toBe("stoa");
    expect(greekEdition.resolveSection("anna", "alexiad-prologue")).toBe("byzantine");

    const plates = new Set(
      [
        ["homer", "iliad-1"],
        ["homer", "odyssey-1"],
        ["hesiod", "theogony"],
        ["pindar", "olympian-1"],
        ["herodotus", "herodotus-1"],
        ["thucydides", "thucydides-1"],
        ["xenophon", "anabasis-1"],
        ["plutarch", "plutarch-theseus"],
        ["epictetus", "enchiridion"],
        ["marcus", "meditations-1"],
        ["anna", "alexiad-1"],
      ].map(([col, slug]) => greekEdition.plateForWork(col, slug)?.rubric),
    );
    expect(plates.size).toBe(11);
    expect(greekEdition.plateForWork("homer", "odyssey-2")?.rubric).toBe(greekEdition.plateForWork("homer", "odyssey-1")?.rubric);
    expect(greekEdition.plateForWork("homer", "odyssey-24")?.rubric).toBe(greekEdition.plateForWork("homer", "odyssey-1")?.rubric);

    const homerGroups = greekEdition.groupsForCollection?.("homer") ?? [];
    expect(homerGroups.map((g) => g.id)).toEqual(["iliad", "odyssey"]);

    expect(greekEdition.figuresForWork?.("iliad-1")[0]?.id).toBe("grc-townley-iliad");
    expect(greekEdition.figuresForWork?.("thucydides-1")[0]?.id).toBe("grc-thucydides-mosaic");
    expect(greekEdition.figuresForWork?.("alexiad-prologue")[0]?.id).toBe("grc-alexios-komnenos");
  });

  test("Latin resolves 4 historical realms, 8 plates, Vergil/Aquinas groups, and 4 historical figures", async () => {
    const { latinEdition } = await import("./manuscript/latin");
    expect(latinEdition.resolveSection("vergil", "aeneid-1")).toBe("augustan");
    expect(latinEdition.resolveSection("cicero", "in-catilinam-1")).toBe("republic");
    expect(latinEdition.resolveSection("boethius", "consolation-2")).toBe("ravenna");
    expect(latinEdition.resolveSection("aquinas", "summa-theologiae-i")).toBe("scholastic");

    const plates = new Set(
      [
        ["vergil", "aeneid-1"],
        ["vergil", "aeneid-7"],
        ["horace", "odes-1-1"],
        ["cicero", "in-catilinam-1"],
        ["seneca", "epistula-1"],
        ["boethius", "consolation-2"],
        ["aquinas", "summa-theologiae-i"],
        ["aquinas", "summa-contra-gentiles-1"],
      ].map(([col, slug]) => latinEdition.plateForWork(col, slug)?.rubric),
    );
    expect(plates.size).toBe(8);

    expect(latinEdition.groupsForCollection?.("vergil")?.map((g) => g.id)).toEqual(["eclogues", "georgics", "voyage", "latium"]);
    expect(latinEdition.groupsForCollection?.("aquinas")?.map((g) => g.id)).toEqual(["summa-theologiae", "scg-opuscula"]);

    expect(latinEdition.figuresForWork?.("aeneid-1")[0]?.cite).toBe("1.418");
    expect(latinEdition.figuresForWork?.("aeneid-4")[0]?.cite).toBe("4.659");
    expect(latinEdition.figuresForWork?.("consolation-2")[0]?.cite).toBe("2.p2.3");
    expect(latinEdition.figuresForWork?.("summa-theologiae-i")[0]?.inColophon).toBe(true);
  });

  test("Vulgate resolves 5 canonical realms, 7 Gothic plates, OT/NT groups, and 4 historical figures", async () => {
    const { vulgateEdition } = await import("./manuscript/vulgate");
    expect(vulgateEdition.resolveSection("old-testament", "genesis")).toBe("law");
    expect(vulgateEdition.resolveSection("old-testament", "psalms")).toBe("wisdom");
    expect(vulgateEdition.resolveSection("old-testament", "isaiah")).toBe("prophets");
    expect(vulgateEdition.resolveSection("new-testament", "john")).toBe("gospels");
    expect(vulgateEdition.resolveSection("new-testament", "apocalypse")).toBe("apocalypse");

    const plates = new Set(
      [
        ["old-testament", "genesis"],
        ["old-testament", "1-maccabees"],
        ["old-testament", "psalms"],
        ["old-testament", "isaiah"],
        ["new-testament", "john"],
        ["new-testament", "romans"],
        ["new-testament", "apocalypse"],
      ].map(([col, slug]) => vulgateEdition.plateForWork(col, slug)?.rubric),
    );
    expect(plates.size).toBe(7);

    expect(vulgateEdition.groupsForCollection?.("old-testament")?.map((g) => g.id)).toEqual([
      "pentateuch", "histories", "wisdom", "prophets",
    ]);
    expect(vulgateEdition.groupsForCollection?.("new-testament")?.map((g) => g.id)).toEqual([
      "gospels", "epistles", "apocalypse",
    ]);

    expect(vulgateEdition.figuresForWork?.("genesis")[0]?.inColophon).toBe(true);
    expect(vulgateEdition.figuresForWork?.("ezra")[0]?.inColophon).toBe(true);
    expect(vulgateEdition.figuresForWork?.("matthew")[0]?.cite).toBe("1.18");
    expect(vulgateEdition.figuresForWork?.("apocalypse")[0]?.cite).toBe("1.12");
    expect(vulgateEdition.figuresForWork?.("apocalypse")[0]?.kind).toBe("monochrome");
  });

  test("Tanakh resolves 3 Masoretic realms, 3 aniconic plates, canonical groups, and 3 historical figures", async () => {
    const { tanakhEdition } = await import("./manuscript/tanakh");
    expect(tanakhEdition.resolveSection("torah", "genesis")).toBe("torah");
    expect(tanakhEdition.resolveSection("neviim", "isaiah")).toBe("neviim");
    expect(tanakhEdition.resolveSection("ketuvim", "psalms")).toBe("ketuvim");

    const plates = new Set(
      [
        ["torah", "genesis"],
        ["neviim", "joshua"],
        ["ketuvim", "psalms"],
      ].map(([col, slug]) => tanakhEdition.plateForWork(col, slug)?.rubric),
    );
    expect(plates.size).toBe(3);
    expect(tanakhEdition.plateForCollection("torah")?.blurb).toContain("vocalized");
    expect(tanakhEdition.plateForCollection("torah")?.blurb).not.toContain("accented");

    expect(tanakhEdition.groupsForCollection?.("torah")).toBeUndefined();
    expect(tanakhEdition.groupsForCollection?.("neviim")?.map((g) => g.id)).toEqual([
      "former-prophets", "latter-prophets", "twelve-prophets",
    ]);
    expect(tanakhEdition.groupsForCollection?.("ketuvim")?.map((g) => g.id)).toEqual([
      "sifrei-emet", "five-scrolls", "late-writings",
    ]);

    expect(tanakhEdition.figuresForWork?.("genesis")[0]?.inColophon).toBe(true);
    expect(tanakhEdition.figuresForWork?.("deuteronomy")[0]?.cite).toBe("5.6");
    expect(tanakhEdition.figuresForWork?.("isaiah")[0]?.inColophon).toBe(true);
  });

  test("Greek Bible resolves 7 realms, 7 plates, both Testaments' groups, and 5 manuscript figures", async () => {
    const { greekBibleEdition } = await import("./manuscript/greek-bible");
    expect(greekBibleEdition.theme).toBe("greek-bible");
    const realm = (collection: string, slug: string) => greekBibleEdition.resolveSection(collection, slug);
    expect(realm("septuagint", "genesis")).toBe("law");
    expect(realm("septuagint", "joshua-alexandrinus")).toBe("histories");
    expect(realm("septuagint", "odes")).toBe("wisdom");
    expect(realm("septuagint", "daniel-theodotion")).toBe("prophets");
    expect(realm("new-testament", "john")).toBe("gospels");
    expect(realm("new-testament", "romans")).toBe("epistles");
    expect(realm("new-testament", "revelation")).toBe("revelation");
    // A book's realm follows from its slug alone; a collection's page from its id; the contents page is the Law's.
    expect(realm("", "jude")).toBe("epistles");
    expect(realm("septuagint", "septuagint")).toBe("law");
    expect(realm("new-testament", "new-testament")).toBe("gospels");
    expect(greekBibleEdition.resolveSection("index")).toBe("law");
    expect(greekBibleEdition.resolveSection()).toBe("law");

    const plates = new Set(
      ["genesis", "1-maccabees", "psalms", "isaiah", "matthew", "romans", "revelation"]
        .map((slug) => greekBibleEdition.plateForWork("", slug)?.rubric),
    );
    expect(plates.size).toBe(7);
    expect(greekBibleEdition.plateForCollection("septuagint")?.rubric).toBe(greekBibleEdition.plateForWork("septuagint", "genesis")?.rubric);
    expect(greekBibleEdition.plateForCollection("new-testament")?.rubric).toBe(greekBibleEdition.plateForWork("new-testament", "matthew")?.rubric);
    expect(greekBibleEdition.groupsForCollection?.("septuagint")?.map((g) => g.id)).toEqual([
      "law", "histories", "wisdom", "prophets",
    ]);
    expect(greekBibleEdition.groupsForCollection?.("new-testament")?.map((g) => g.id)).toEqual([
      "gospels-acts", "paul", "general", "revelation",
    ]);
    expect(greekBibleEdition.groupsForCollection?.("vulgate")).toBeUndefined();

    expect(greekBibleEdition.figuresForWork?.("genesis")[0]?.cite).toBe("24.15");
    expect(greekBibleEdition.figuresForWork?.("joshua")[0]?.inColophon).toBe(true);
    expect(greekBibleEdition.figuresForWork?.("matthew")[0]?.cite).toBe("6.9");
    expect(greekBibleEdition.figuresForWork?.("luke")[0]?.inColophon).toBe(true);
    expect(greekBibleEdition.figuresForWork?.("1-john")[0]?.inColophon).toBe(true);
  });

  test("editions omit dividers and close with a section mark and native label", async () => {
    const { greekBibleEdition } = await import("./manuscript/greek-bible");
    const { muqaddimahEdition } = await import("./manuscript/muqaddimah");
    expect(greekBibleEdition.renderDivider("law")).toBe("");
    expect(greekBibleEdition.renderDivider("gospels")).toBe("");
    const tail = greekBibleEdition.renderTailpiece("Genesis", "law");
    expect(tail).toContain("ΤΕΛΟΣ · Genesis");
    expect(tail).toContain("ms-mark-diamond");
    expect(tail).toContain("<svg");
    expect(greekBibleEdition.renderTailpiece("Matthew", "gospels")).toContain("ms-mark-cross");
    const arabic = muqaddimahEdition.renderTailpiece("المقدمة", "history");
    expect(arabic).toContain("ms-mark-rosette");
    expect(arabic).toContain('lang="ar" dir="rtl">المقدمة</span>');
  });

  test("Gothic Bible resolves Codex Argenteus & Ambrosian Palimpsest realms, Ravenna plates, and 2 Uppsala folios", async () => {
    const { gothicEdition } = await import("./manuscript/gothic");
    expect(gothicEdition.resolveSection("gospels", "mark")).toBe("argenteus");
    expect(gothicEdition.resolveSection("epistles", "romans")).toBe("palimpsest");
    expect(gothicEdition.plateForCollection("gospels")?.rubric).toContain("Argenteus");
    expect(gothicEdition.plateForCollection("epistles")?.rubric).toContain("Ambrosiani");
    expect(gothicEdition.figuresForWork?.("mark")[0]?.cite).toBe("3.26");
    expect(gothicEdition.figuresForWork?.("john")[0]?.cite).toBe("12.37");
  });

  test("Codex Marianus resolves synoptic/johannine realms, 2 pletenka plates, and Marianus + Ostromir figures", async () => {
    const { slavonicEdition } = await import("./manuscript/slavonic");
    expect(slavonicEdition.resolveSection("codex-marianus", "mark")).toBe("synoptic");
    expect(slavonicEdition.resolveSection("codex-marianus", "luke")).toBe("johannine");
    const plates = new Set(
      ["matthew", "luke"].map((slug) => slavonicEdition.plateForWork("codex-marianus", slug)?.rubric),
    );
    expect(plates.size).toBe(2);
    expect(slavonicEdition.figuresForWork?.("mark")[0]?.inColophon).toBe(true);
    expect(slavonicEdition.figuresForWork?.("luke")[0]?.inColophon).toBe(true);
  });

  test("escInlineHtml preserves inline italics while escaping unsafe tags", () => {
    expect(escInlineHtml('Ibn Khaldūn’s <i>Muqaddima</i> & <script>x</script>')).toBe(
      "Ibn Khaldūn’s <i>Muqaddima</i> &amp; &lt;script&gt;x&lt;/script&gt;",
    );
  });

  test("edition links preserve reader and collection routes but not arbitrary URLs or attributes", () => {
    expect(escInlineHtml('Read the <a href="#/persian/house-of-wisdom">Persian selections</a>.')).toBe(
      'Read the <a href="#/persian/house-of-wisdom">Persian selections</a>.',
    );
    expect(escInlineHtml('<a href="#/arabic"><img src=x> & Arabic</a>')).toBe(
      '<a href="#/arabic">&lt;img src=x&gt; &amp; Arabic</a>',
    );
    expect(escInlineHtml('<a href="https://example.org/">external</a>')).not.toContain("<a ");
    expect(escInlineHtml('<a href="#/latin" onclick="x()">Latin</a>')).not.toContain("<a ");
  });

  test("memoizeCssLoader evicts rejected promises and caches in-flight and resolved loads", async () => {
    let calls = 0;
    let resolveLoad!: (value: string) => void;
    const loadCss = memoizeCssLoader(() => {
      calls++;
      if (calls === 1) return Promise.reject(new Error("offline"));
      return new Promise<string>((resolve) => { resolveLoad = resolve; });
    });

    await expect(loadCss()).rejects.toThrow("offline");

    const first = loadCss();
    const second = loadCss();
    expect(second).toBe(first);
    expect(calls).toBe(2);

    resolveLoad("loaded");
    expect(await first).toBe("loaded");
    expect(await loadCss()).toBe("loaded");
    expect(calls).toBe(2);
  });

  test("manuscriptOfflineAssets collects plate and figure URLs without loading edition CSS", async () => {
    const dante = await manuscriptOfflineAssets("italian", [{ collectionId: "dante", slugs: ["inferno-1", "inferno-11", "paradiso-33"] }]);
    // Includes cantica group plates, work plates, and Botticelli's Map of Hell figure.
    expect(dante.length).toBeGreaterThanOrEqual(5);

    const muq = await manuscriptOfflineAssets("arabic", [{ collectionId: "muqaddimah", slugs: ["preface", "discussion-2"] }]);
    expect(muq.length).toBeGreaterThanOrEqual(3);
    // Does not inject edition stylesheets or mark the edition CSS loaded.
    expect(manuscriptSectionAttr("arabic", "muqaddimah")).toBe("");

    const plain = await manuscriptOfflineAssets("french-history", [{ slugs: ["michelet-t1-l1-c1"] }]);
    expect(plain).toEqual([]);
  });
});
