import { describe, expect, test } from "bun:test";
import { hasManuscript, manuscriptModeLabel, manuscriptModeToast, manuscriptUnitLabel } from "./manuscript";
import { renderHistoricalFigureHtml } from "./manuscript/helpers";
import type { HistoricalFigureSpec } from "./manuscript/types";
import { escInlineHtml } from "./render";

describe("manuscript edition registry metadata", () => {
  test("recognizes all seven styled editions with distinct labels and units", () => {
    for (const id of ["dante", "machiavelli", "edda", "muqaddimah", "rigveda", "gita", "upanishads"]) {
      expect(hasManuscript(id)).toBe(true);
    }
    expect(hasManuscript("latin")).toBe(false);
    expect(hasManuscript(undefined)).toBe(false);

    expect(manuscriptModeLabel("dante")).toBe("Manuscript");
    expect(manuscriptModeLabel("edda")).toBe("Manuscript");
    expect(manuscriptModeLabel("muqaddimah")).toBe("Manuscript");
    expect(manuscriptModeLabel("machiavelli")).toBe("Period Press");
    expect(manuscriptModeToast("machiavelli")).toBe("Period press edition");

    expect(manuscriptUnitLabel("dante")).toBe("canto");
    expect(manuscriptUnitLabel("machiavelli")).toBe("work");
    expect(manuscriptUnitLabel("edda")).toBe("text");
    expect(manuscriptUnitLabel("muqaddimah")).toBe("section");
    expect(manuscriptUnitLabel("latin")).toBe("work");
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
    expect(danteEdition.resolveSection("inferno", "inferno-1")).toBe("inferno");
    expect(danteEdition.resolveSection("inferno", "inferno-34")).toBe("cocytus");
    expect(danteEdition.resolveSection("purgatorio", "purgatorio-5")).toBe("purgatorio");
    expect(danteEdition.resolveSection("purgatorio", "purgatorio-30")).toBe("eden");
    expect(danteEdition.resolveSection("paradiso", "paradiso-10")).toBe("paradiso");
    expect(danteEdition.resolveSection("paradiso", "paradiso-33")).toBe("empyrean");

    // Distinct plates across all 13 narrative zones
    const seen = new Set(
      [
        "inferno-1", "inferno-5", "inferno-10", "inferno-26", "inferno-34",
        "purgatorio-1", "purgatorio-9", "purgatorio-27", "purgatorio-30",
        "paradiso-1", "paradiso-18", "paradiso-21", "paradiso-33",
      ].map((slug) => danteEdition.plateForWork(slug.split("-")[0], slug)?.rubric),
    );
    expect(seen.size).toBe(13);

    const figs11 = danteEdition.figuresForWork?.("inferno-11") ?? [];
    expect(figs11).toHaveLength(1);
    expect(figs11[0]?.cite).toBe("11.16");
    expect(figs11[0]?.kind).toBe("color");
  });

  test("Machiavelli resolves civic realms, five Cinquecento plates, and five Arte diagrams", async () => {
    const { machiavelliEdition } = await import("./manuscript/machiavelli");
    expect(machiavelliEdition.resolveSection("machiavelli", "principe")).toBe("principe");
    expect(machiavelliEdition.resolveSection("machiavelli", "arte-della-guerra")).toBe("arte");
    expect(machiavelliEdition.resolveSection("discorsi", "discorsi-2")).toBe("discorsi");

    const plates = new Set(
      ["principe", "arte-della-guerra", "discorsi-1", "discorsi-2", "discorsi-3"]
        .map((slug) => machiavelliEdition.plateForWork(undefined, slug)?.rubric),
    );
    expect(plates.size).toBe(5);

    const figs = machiavelliEdition.figuresForWork?.("arte-della-guerra") ?? [];
    expect(figs.map((f) => f.cite)).toEqual(["2.19", "2.21", "3.8", "5.1", "6.3"]);
    expect(figs.every((f) => f.inColophon && f.kind === "monochrome")).toBe(true);

    const groups = machiavelliEdition.groupsForCollection?.("machiavelli") ?? [];
    expect(groups.map((g) => g.id)).toEqual(["principe", "arte"]);
    expect(groups[1]?.plate?.rubric).toContain("Orti Oricellari");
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
    expect(muqaddimahEdition.plateForCollection("muqaddimah")?.frame).toBe("medallion");

    const muqGroups = muqaddimahEdition.groupsForCollection?.("muqaddimah") ?? [];
    expect(muqGroups.map((g) => g.id)).toEqual(["preface-intro", "book-one"]);

    const figs = muqaddimahEdition.figuresForWork?.("discussion-2") ?? [];
    expect(figs).toHaveLength(1);
    expect(figs[0]?.cite).toBe("19");
    expect(figs[0]?.kind).toBe("color");
    expect(figs[0]?.rotatable?.initialLabel).toContain("North-Up");
  });

  test("escInlineHtml preserves inline italics while escaping unsafe tags", () => {
    expect(escInlineHtml('Ibn Khaldūn’s <i>Muqaddima</i> & <script>x</script>')).toBe(
      "Ibn Khaldūn’s <i>Muqaddima</i> &amp; &lt;script&gt;x&lt;/script&gt;",
    );
  });
});
