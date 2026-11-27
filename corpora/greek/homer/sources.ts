// Pinned sources of Homer in the Ancient Greek reader. Each file is checked against its SHA-256 after download.
//
// AGDT: the Ancient Greek Dependency Treebank 2.1 (Perseus Digital Library, Tufts University; Celano's 2015 release of
// the 2010–2011 annotation), Iliad and Odyssey, CC BY-SA 3.0 US (the repository's README at this commit). Only
// book 1 of each is used; the files hold the whole poems.
//
// Perseus canonical-greekLit: the Greek text (perseus-grc2: for the Iliad Monro and Allen's Oxford text, the edition
// AGDT annotated; for the Odyssey the Greek of A. T. Murray's Loeb) and A. T. Murray's English prose (perseus-eng3, Loeb
// 1924 and 1919, public domain); Perseus's encoding is CC BY-SA 4.0.
export const AGDT_COMMIT = "bf4334f0af5e13d16b04c1cccd6237e683ac6f5f";
export const PERSEUS_COMMIT = "a6eb0cc3e6f6e382934a2c8b33577d2fb4371e00";

const AGDT = `https://raw.githubusercontent.com/PerseusDL/treebank_data/${AGDT_COMMIT}/v2.1/Greek/texts`;
const PERSEUS = `https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/${PERSEUS_COMMIT}/data/tlg0012`;

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "agdt-iliad.xml": [`${AGDT}/tlg0012.tlg001.perseus-grc1.tb.xml`, "1a7cacbc9460a7acce4a6c7004007619dd8acf1f6e210b3d9f8a3d3e2518c8d9"],
  "agdt-odyssey.xml": [`${AGDT}/tlg0012.tlg002.perseus-grc1.tb.xml`, "e936cc7d0bb3fe61cd0ca83b047e745b495668d12fefe7d4e434d3818febd31d"],
  "iliad-greek.xml": [`${PERSEUS}/tlg001/tlg0012.tlg001.perseus-grc2.xml`, "ae8b617018c6e5af14cbab9ce6082438c0f103eafd0a4c67bdae4588cca5eaa4"],
  "odyssey-greek.xml": [`${PERSEUS}/tlg002/tlg0012.tlg002.perseus-grc2.xml`, "7d7ffafb6c51f8c230c0af3d6c0a6e5c7613cc0a016cc5681fb6e34972b86088"],
  "iliad-murray.xml": [`${PERSEUS}/tlg001/tlg0012.tlg001.perseus-eng3.xml`, "a7f3aa8c2e34efbd631e2c80a8c6705daa214262e07ccc9dd09ed66b59e8f0ee"],
  "odyssey-murray.xml": [`${PERSEUS}/tlg002/tlg0012.tlg002.perseus-eng3.xml`, "199ed8cda2d5928253639afbed564d6beceee2ed4bd25036a2c1730b4738393b"],
};
