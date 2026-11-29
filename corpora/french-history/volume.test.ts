import { expect, test } from "bun:test";
import { load } from "cheerio";
import { extractVolume, layouts } from "./volume";

const page = (n: number | string) => `<span class="pagenum"><a id="page${n}"></a>(p. ${n})</span>`;
const opening = Array.from({ length: 8 }, (_, i) => `<p>Préface, alinéa ${i + 2}.</p>`).join("\n");
const fixture = `
<div>*** START OF THE PROJECT GUTENBERG EBOOK 47969 ***</div>
<p>DIVISION DE L'OUVRAGE</p>
<ul class="advert"><li>Tomes I et II.</li><li>Tomes III et IV.</li></ul>
<h1>HISTOIRE<br />DE FRANCE</h1>
<div class="figcenter"><img src="images/img001.jpg" alt="Décoration" /></div>
<p>LIBRAIRIE INTERNATIONALE<br />A. LACROIX &amp; C<sup>ie</sup>, ÉDITEURS</p>
<h2>${page("i")} PRÉFACE DE 1869</h2>
<p>Une grande ${page("ii")} lumière.</p>
${opening}
<p>Dans le brillant matin de Juillet.</p>
<p>Paris, 1870.</p>
<p>${page("xlv")} TABLE DE LA PRÉFACE DE 1869</p>
<ul class="toc_pref none"><li>&nbsp; <span class="ralign">Pages.</span></li>
<li>L'Histoire <span class="ralign"><a href="#pageii">II</a></span></li></ul>
<p>${page(1)} HISTOIRE DE FRANCE</p>
<h2>LIVRE PREMIER<br />CELTES.&mdash;IBÈRES.&mdash;ROMAINS</h2>
<h3>CHAPITRE PREMIER<br />CELTES ET IBÈRES</h3>
<p>Strabon décrit les Gaulois.</p>
<p>Galls<a id="footnotetag5"></a><a href="#footnote5"><span>[5]</span></a>.</p>
<p>Leurs banquets <em>se terminaient ${page(3)} mal</em>.</p>
<p>Une autre race.</p>
<h4><a id="eclair1_1"></a>${page(33)} ÉCLAIRCISSEMENTS<br />SUR LES IBÈRES OU BASQUES. (<i>Voy.</i> page <a href="#page1">1</a>.)</h4>
<p>Des Ibères.</p>
<h3>${page(43)} CHAPITRE II<br />ÉTAT DE LA GAULE DANS LE SIÈCLE QUI PRÉCÈDE LA
CONQUÊTE&mdash;DRUIDISME&mdash;CONQUÊTE DE CÉSAR</h3>
<hr /><p>58-51 avant Jésus-Christ</p><hr /><p>Les druides.</p>
<h4><a id="eclair1_2"></a>ÉCLAIRCISSEMENTS<br />SUR LES TRADITIONS RELIGIEUSES.</h4>
<p>En Irlande.</p><h5>§ 1<sup>er</sup>.</h5><p>Une tradition.</p>
<h3>${page(77)} CHAPITRE III<br />LA GAULE SOUS L'EMPIRE.&mdash;DÉCADENCE DE L'EMPIRE.&mdash;GAULE CHRÉTIENNE.</h3>
<p>Sous l'Empire.</p>
<h4><a id="eclair1_3"></a>ÉCLAIRCISSEMENTS<br />SUR LA LÉGENDE DE SAINT MARTIN.</h4>
<p>Une légende.</p>
<h3>${page(136)} CHAPITRE IV<br />RÉCAPITULATION&mdash;SYSTÈMES DIVERS&mdash;INFLUENCE DES RACES INDIGÈNES,
DES RACES ÉTRANGÈRES&mdash;SOURCES CELTIQUES ET LATINES DE LA LANGUE
FRANÇAISE&mdash;DESTINÉE DE LA RACE CELTIQUE</h3>
<p>La cornemuse:</p>
<div class="center_poem"><p class="poem">
<span>«Cha till, cha till, cha till, sin tuile:»</span><br />
Nous ne reviendrons,
  reviendrons, reviendrons<br /><span>Jamais.</span></p></div>
<h4><a id="eclair1_4"></a>ÉCLAIRCISSEMENTS<br />EXTRAIT DE L'OUVRAGE DE M. PRICE.</h4>
<p>M. Price.</p>
<h2>${page(179)} LIVRE II<br />LES ALLEMANDS</h2>
<h3>CHAPITRE PREMIER<br />MONDE GERMANIQUE&mdash;INVASION&mdash;MÉROVINGIENS</h3>
<p>Derrière la vieille Europe.</p>
<h4><a id="eclair2_1"></a>ÉCLAIRCISSEMENTS<br />TRIADES DE L'ÎLE DE BRETAGNE.</h4>
<p class="resume">Qui sont les triades.</p>
<h3>${page(303)} CHAPITRE II<br />CARLOVINGIENS&mdash;VIII<sup>e</sup>, IX<sup>e</sup> ET X<sup>e</sup> SIÈCLES</h3>
<p>700-900 ap. J.-C.</p><p>FIN DU PREMIER VOLUME.</p>
<h2>${page(367)} TABLE DES MATIÈRES</h2>
<ul class="toc none">
<li>Préface <a href="#pagei">I</a></li>
<li>Celtes et Ibères. <a href="#page1">1</a>
  <ul class="none subsect"><li>${page(368)} Race gauloise. <a href="#page2">2</a></li></ul>
</li>
<li><ul class="none subsect"><li>Race ibérienne. <a href="#page3">3</a></li></ul></li>
</ul>
<p>Paris.&mdash;Imp. Moderne (Barthier, d<sup>r</sup>), rue J.-J.-Rousseau, 61.</p>
<h2>Notes</h2>
<div class="footnote"><p><a id="footnote5"></a>5: Un texte exclu.</p><table><tr><td>Une note.</td></tr></table></div>
<div>*** END OF THE PROJECT GUTENBERG EBOOK 47969 ***</div>`;

const extract = (html = fixture) => extractVolume(load(html), 1);
const french = (slug: string) => extract().find(section => section.slug === `michelet-t1-${slug}`)!.rows.map(row => row.fr);

test("separates the fifteen print divisions in order and keeps the pilot paragraph IDs", () => {
  const volume = extract();
  expect(volume.map(section => section.slug)).toEqual([
    "front", "preface-1869", "preface-contents", "l1-c1", "l1-c1-supplement", "l1-c2", "l1-c2-supplement", "l1-c3", "l1-c3-supplement",
    "l1-c4", "l1-c4-supplement", "l2-c1", "l2-c1-supplement", "l2-c2", "contents",
  ].map(suffix => `michelet-t1-${suffix}`));
  for (const { rows } of volume) expect(rows.map(row => row.id)).toEqual(rows.map((_, i) => i + 1));
  expect(volume[1]!.rows.slice(0, 10)).toEqual([
    { id: 1, fr: "Une grande lumière." },
    ...Array.from({ length: 8 }, (_, i) => ({ id: i + 2, fr: `Préface, alinéa ${i + 2}.` })),
    { id: 10, fr: "Dans le brillant matin de Juillet." },
  ]);
  expect(volume[1]!.rows.at(-1)).toEqual({ id: 11, fr: "Paris, 1870." });
  expect(volume[3]!.rows).toEqual([
    { id: 1, fr: "Strabon décrit les Gaulois." }, { id: 2, fr: "Galls[5]." },
    { id: 3, fr: "Leurs banquets se terminaient mal." }, { id: 4, fr: "Une autre race." },
  ]);
  expect(layouts[1].headings["michelet-t1-l1-c1"]).toEqual([
    "HISTOIRE DE FRANCE", "LIVRE PREMIER\nCELTES.—IBÈRES.—ROMAINS", "CHAPITRE PREMIER\nCELTES ET IBÈRES",
  ]);
  expect(layouts[1].headings["michelet-t1-l2-c1"]?.[0]).toBe("LIVRE II\nLES ALLEMANDS");
});

test("keeps title-page words, lineated verse, and supplement subheadings and prose", () => {
  expect(french("front")).toEqual([
    "DIVISION DE L'OUVRAGE", "Tomes I et II.", "Tomes III et IV.", "HISTOIRE\nDE FRANCE", "LIBRAIRIE INTERNATIONALE\nA. LACROIX & Cie, ÉDITEURS",
  ]);
  expect(french("l1-c4")).toEqual(["La cornemuse:", "«Cha till, cha till, cha till, sin tuile:»\nNous ne reviendrons, reviendrons, reviendrons\nJamais."]);
  expect(french("l1-c1-supplement")[0]).toBe("ÉCLAIRCISSEMENTS\nSUR LES IBÈRES OU BASQUES. (Voy. page 1.)");
  expect(french("l1-c2")).toEqual(["58-51 avant Jésus-Christ", "Les druides."]);
  expect(french("l1-c2-supplement")).toEqual(["ÉCLAIRCISSEMENTS\nSUR LES TRADITIONS RELIGIEUSES.", "En Irlande.", "§ 1er.", "Une tradition."]);
  expect(french("l2-c1-supplement")).toEqual(["ÉCLAIRCISSEMENTS\nTRIADES DE L'ÎLE DE BRETAGNE.", "Qui sont les triades."]);
});

test("keeps independent nested TOC entries, printed page references and colophon, but not endnotes", () => {
  expect(french("preface-contents")).toEqual(["TABLE DE LA PRÉFACE DE 1869", "Pages.", "L'Histoire II"]);
  expect(french("contents")).toEqual([
    "TABLE DES MATIÈRES", "Préface I", "Celtes et Ibères. 1", "Race gauloise. 2", "Race ibérienne. 3",
    "Paris.—Imp. Moderne (Barthier, dr), rue J.-J.-Rousseau, 61.",
  ]);
  expect(french("l2-c2").at(-1)).toBe("FIN DU PREMIER VOLUME.");
});

test("rejects unaccounted-for text, markup, and section boundaries instead of dropping them", () => {
  expect(() => extract(fixture.replace("<p>Une autre race.", "Texte entre deux blocs.<p>Une autre race."))).toThrow("michelet-t1-l1-c1: unexpected text");
  expect(() => extract(fixture.replace("<p>Une autre race.</p>", "<blockquote>Une autre race.</blockquote>"))).toThrow("unexpected <blockquote>");
  expect(() => extract(fixture.replace("C<sup>ie</sup>", "C<abbr>ie</abbr>"))).toThrow("unexpected <abbr>");
  expect(() => extract(fixture.replace("(p. ii)", "A printed sentence."))).toThrow("unexpected page marker");
  expect(() => extract(fixture.replace("CELTES ET IBÈRES</h3>", "UN AUTRE TITRE</h3>"))).toThrow("expected metadata heading");
  expect(() => extract(fixture.replace('id="eclair1_1"', 'id="other"'))).toThrow("unexpected <h4>");
  expect(() => extract(fixture.replace("alt=\"Décoration\" /></div>", "alt=\"Décoration\" />Une légende.</div>"))).toThrow("unexpected ornament content");
  expect(() => extract(fixture.replace("<div>*** END", "<p>Un épilogue.</p><div>*** END"))).toThrow("expected the terminal Notes block");
});

const laterChapters = [226, 272, 310, 353].map((n, i) =>
  `<h3>${page(n)} ${layouts[2].headings[`michelet-t2-l4-c${i + 2}`]![0]!.replaceAll("\n", "<br>")}</h3><p>Page ${n}.</p>`);
const tomeII = `
<div>*** START OF THE PROJECT GUTENBERG EBOOK 43321 ***</div>
<p class="p4 center">HISTOIRE DE FRANCE</p>
<p class="p2 center">TOME DEUXIÈME</p>
<h1>${page(1)} HISTOIRE DE FRANCE</h1>
<h3>CHAPITRE III<br><span class="smaller">Suite du chapitre II<br>DISSOLUTION DE L'EMPIRE CARLOVINGIEN</span></h3>
<p>C'est sous Louis le Débonnaire.</p>
<h2>${page(79)} LIVRE III<br><span class="smaller">TABLEAU DE LA FRANCE</span></h2>
<p>L'histoire de France commence avec la langue française.</p>
<a id="eclaircissements" name="eclaircissements"></a>
<h3>${page(194)} ÉCLAIRCISSEMENTS<br><span class="smaller">SUR LES COLLIBERTS</span></h3>
<p class="poem10">Un vers,<br>un autre.</p>
<h2>${page(199)} LIVRE IV</h2>
<a id="l4c1" name="l4c1"></a>
<h3>CHAPITRE PREMIER<br><span class="smaller">L'AN 1000. LE ROI DE FRANGE ET LE PAPE FRANÇAIS. ROBERT ET
GERBERT.&mdash;FRANCE FÉODALE<br>1000-1031</span></h3>
<p>Cette vaste révélation.</p>
${laterChapters.join("\n")}
<h2>${page(429)} TABLE DES MATIÈRES</h2>
<div class="index">
<ul class="none"><li>&nbsp;<span class="ralign">Pages</span></li></ul>
<p class="center">CHAPITRE III</p>
<ul class="none"><li><span class="smcap index-4">Dissolution de l'empire Carlovingien</span>
<span class="ralign"><a href="#page1">1</a></span></li></ul>
</div>
<p class="p2 center smaller">Paris.&mdash;Imprimerie Moderne.</p>
<h2>Notes</h2>
<div class="footnote"><p><a id="footnote1"></a>1: Une note.</p></div>
<div>*** END OF THE PROJECT GUTENBERG EBOOK 43321 ***</div>`;

test("splits tome II at its own rubrics, skipping navigation anchors and keeping the index", () => {
  const volume = extractVolume(load(tomeII), 2);
  expect(volume.map(section => [section.slug, section.rows.map(row => row.fr)])).toEqual([
    ["michelet-t2-front", ["HISTOIRE DE FRANCE", "TOME DEUXIÈME"]],
    ["michelet-t2-l2-c3", ["C'est sous Louis le Débonnaire."]],
    ["michelet-t2-l3", ["L'histoire de France commence avec la langue française."]],
    ["michelet-t2-l3-supplement", ["ÉCLAIRCISSEMENTS\nSUR LES COLLIBERTS", "Un vers,\nun autre."]],
    ["michelet-t2-l4-c1", ["Cette vaste révélation."]],
    ...[226, 272, 310, 353].map((n, i) => [`michelet-t2-l4-c${i + 2}`, [`Page ${n}.`]]),
    ["michelet-t2-contents", [
      "TABLE DES MATIÈRES", "Pages", "CHAPITRE III", "Dissolution de l'empire Carlovingien 1", "Paris.—Imprimerie Moderne.",
    ]],
  ]);
  expect(() => extractVolume(load(tomeII.replace('<a id="l4c1" name="l4c1"></a>', '<a id="l4c1">Texte</a>')), 2))
    .toThrow("expected metadata heading");
  expect(() => extractVolume(load(tomeII), 1)).toThrow("PG 47969: unexpected Gutenberg wrapper");
});
