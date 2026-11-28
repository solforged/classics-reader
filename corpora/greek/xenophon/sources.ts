// Pinned sources of Xenophon's Anabasis in the Ancient Greek reader. Each file is checked against its SHA-256 after
// download.
//
// Perseus canonical-greekLit (CC BY-SA 4.0): the Greek of E. C. Marchant's Oxford text, Opera omnia vol. 3 (1904;
// public domain), perseus-grc2, and Carleton L. Brownson's English, Loeb Classical Library (1921–1922; public domain),
// perseus-eng2.
//
// GLAUx v2.1 (Alek Keersmaekers, KU Leuven; Zenodo 10.5281/zenodo.17295426, CC BY-SA 4.0): lemma, part-of-speech tag
// and syntax for every word of the same Perseus text, all of it by its tagger (no sentence is marked "manual").
export const PERSEUS_COMMIT = "6d5136fa5a7b50578a054e2217be0cab6badc935";
export const GLAUX_COMMIT = "be838c1ac152a0a8380ffbb0844504d7d253c1d6"; // tag v2.1

const WORK = `https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/${PERSEUS_COMMIT}/data/tlg0032/tlg006/tlg0032.tlg006`;

export const FILES = { greek: "greek.xml", english: "brownson.xml", glaux: "glaux.xml" } as const;

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  [FILES.greek]: [`${WORK}.perseus-grc2.xml`, "5bf59352cab3dec763ecff9f4061385b8307146d2501432a5f5b178d6f31a4c2"],
  [FILES.english]: [`${WORK}.perseus-eng2.xml`, "f4c88203196a4f2ed315d47642d10f9515c568374139ba1e25e7934312586ea7"],
  [FILES.glaux]: [
    `https://raw.githubusercontent.com/alekkeersmaekers/glaux/${GLAUX_COMMIT}/xml/0032-006.xml`,
    "19588704269e06a28c9ef353266a4886266cf14578a8adee1ef1ebfc0fba3244",
  ],
};
