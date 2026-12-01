// Pinned sources of Aristotle in the Ancient Greek reader: the Politics, the Constitution of the Athenians, the
// Nicomachean Ethics and the Eudemian Ethics. Each file is checked against its SHA-256 after download.
//
// Perseus canonical-greekLit (CC BY-SA 4.0):
// - Politics (tlg0086.tlg035): Greek (perseus-grc2, Ross OCT) and Harris Rackham's Loeb English (perseus-eng2, 1932/1944).
// - Constitution of the Athenians (tlg0086.tlg003): Greek of Frederic G. Kenyon's Oxford text (1920; public domain), perseus-grc2.
// - Nicomachean Ethics (tlg0086.tlg010): Greek of Ingram Bywater's Oxford text (1894; public domain), perseus-grc2,
//   and Harris Rackham's Loeb English (1926; public domain), perseus-eng2.
// - Eudemian Ethics (tlg0086.tlg009): Greek of Franz Susemihl's Teubner text (1884; public domain), perseus-grc2,
//   and Harris Rackham's Loeb English (perseus-eng2, 1935).
//
// English Wikisource (CC BY-SA 4.0): Frederic G. Kenyon's English of the Athenian Constitution (Oxford, 1921; public
// domain), revised for his 1920 Oxford Greek text, read through the MediaWiki API at the pinned revision below.
//
// GLAUx v2.1 (Alek Keersmaekers, KU Leuven; Zenodo 10.5281/zenodo.17295426, CC BY-SA 4.0): lemma, part-of-speech tag
// and syntax for every word of the same Perseus texts. About a quarter of the Politics (872 of 3,169 sentences) is
// annotated by hand (GLAUx marks them "manual"); the rest and the other three works are tagged automatically.
import { GLAUX_COMMIT, PERSEUS_COMMIT } from "../epictetus/sources";

export { GLAUX_COMMIT, PERSEUS_COMMIT };

const PERSEUS = `https://raw.githubusercontent.com/PerseusDL/canonical-greekLit/${PERSEUS_COMMIT}/data/tlg0086`;
const GLAUX = `https://raw.githubusercontent.com/alekkeersmaekers/glaux/${GLAUX_COMMIT}/xml`;

/** Pinned English Wikisource revision of Kenyon's 1921 translation of the Athenian Constitution. */
export const KENYON_REVISION = 15710661;

/** Cache files for each Perseus-English treatise ("politics", "nicomachean-ethics", "eudemian-ethics"). */
export const rackhamFiles = (work: string) =>
  ({ greek: `${work}/greek.xml`, english: `${work}/rackham.xml`, glaux: `${work}/glaux.xml` }) as const;

/** Cache files for the Constitution of the Athenians (Perseus Greek + Wikisource Kenyon English). */
export const ATH_POL_FILES = {
  greek: "athenian-constitution/greek.xml",
  english: "athenian-constitution/kenyon.json",
  glaux: "athenian-constitution/glaux.xml",
} as const;

const RACKHAM_WORKS: Readonly<Record<string, readonly [tlg: string, greekSha: string, englishSha: string, glauxSha: string]>> = {
  politics: [
    "035",
    "8f75cf5319d89f9330c4b65ebb3ed8f2e0f2e36873fcea3d5237c674cd5ff878",
    "bc208045921e0d91ffbd183e6ddc5f38135f7119daaa9e571b66b56c65d76567",
    "16d937c4bee8cda90082c0d41c8af90fdd9b167629833a3e5d9a8b5ac18c5403",
  ],
  "nicomachean-ethics": [
    "010",
    "a203a8d2e793b06884b135c23a5726ce36fc4796a6651589becb7cdf86ee42ae",
    "48b644fdab785b6e3624339946b3b2bccb328950e948460d94510d7352429edf",
    "fd97a280d7b4919a6fcb4d786e6c255e689956c752b06472d0b170fd33a94515",
  ],
  "eudemian-ethics": [
    "009",
    "13af0a98be83b7f4aaf93f98a500c5bd3871b64d54fc71cb5dfadc27410c106d",
    "4786d6b8e62ce36e74a08174efae0ff5e4daf77ac2e8438eaea8ff999cc0d98b",
    "498a2e5224f51d3a80c5857e845d3bbacb39f5bdc84cd6a3052b1749d80e0881",
  ],
};

/** Cache path → [URL, SHA-256]. */
export const SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  ...Object.fromEntries(
    Object.entries(RACKHAM_WORKS).flatMap(([work, [tlg, greekSha, englishSha, glauxSha]]) => {
      const files = rackhamFiles(work);
      const perseus = `${PERSEUS}/tlg${tlg}/tlg0086.tlg${tlg}`;
      return [
        [files.greek, [`${perseus}.perseus-grc2.xml`, greekSha]],
        [files.english, [`${perseus}.perseus-eng2.xml`, englishSha]],
        [files.glaux, [`${GLAUX}/0086-${tlg}.xml`, glauxSha]],
      ];
    }),
  ),
  [ATH_POL_FILES.greek]: [
    `${PERSEUS}/tlg003/tlg0086.tlg003.perseus-grc2.xml`,
    "6e0c298a511e05d9e287860f1c98344f4c409ed5f6f18e8c9ef0cb6974ae8e1a",
  ],
  [ATH_POL_FILES.english]: [
    "https://en.wikisource.org/w/api.php?action=query&format=json&formatversion=2&prop=revisions&rvprop=content" +
      `&rvslots=main&revids=${KENYON_REVISION}`,
    "a87601b08cafb47a4d6c806c6f700b5b2f2729b9d64c0b573ff7f79d1a871536",
  ],
  [ATH_POL_FILES.glaux]: [
    `${GLAUX}/0086-003.xml`,
    "0151cf13c5594cc73179a570fca3d8cda7bf59bbe53ce6f87b5321fb24202d20",
  ],
};
