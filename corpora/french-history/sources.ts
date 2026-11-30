// Pin the HTML, not the regenerated ebook or its plain-text counterpart: its page anchors and note calls are part of the citation.
// Each tome of the 1876 Lacroix edition is a separate Project Gutenberg ebook.
export const ID = "french-history";

export const TOMES = {
  1: { ebook: "47969", sha: "b0321f2c354518eb8633d99dee0c801311756f7411155adb992251c30550483f", mirror: "4/7/9/6/47969" },
  2: { ebook: "43321", sha: "259470b99e526b8f8e99fd2c1c3c3f9c264ec93b0c33987f4a1d9a149ae19716", mirror: "4/3/3/2/43321" },
  3: { ebook: "20415", sha: "ae75e7f66dfc48792f8a38f5f72923fd01c2c37dcfd25947074095c535998604", mirror: "2/0/4/1/20415" },
  4: { ebook: "22552", sha: "9e385475a66c9d54a8cc4a3bc273f45bd08dc52b4cd382f4800da47c95eeff3f", mirror: "2/2/5/5/22552" },
} as const;
export type Tome = keyof typeof TOMES;
export const tomeNumbers = Object.keys(TOMES).map(Number) as Tome[];
export const htmlFile = (tome: Tome) => `${TOMES[tome].ebook}-h.htm`;

const entries = tomeNumbers.map(tome => [htmlFile(tome), TOMES[tome]] as const);
export const PIN = {
  reader: ID,
  sources: Object.fromEntries(entries.map(([file, { ebook, sha }]) =>
    [file, [`https://www.gutenberg.org/files/${ebook}/${ebook}-h/${file}`, sha]] as const)),
  mirrors: Object.fromEntries(entries.map(([file, { ebook, mirror }]) =>
    [file, [`https://mirrors.xmission.com/gutenberg/${mirror}/${ebook}-h/${file}`]] as const)),
};
