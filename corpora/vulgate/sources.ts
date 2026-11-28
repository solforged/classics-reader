// Pinned sources for the Vulgate Reader. Each file is checked against its SHA-256 after download.
//
// PROIEL's Vulgate New Testament (Dag Haug and others; PROIEL XML, CC BY-NC-SA 4.0 by the file's own <license-url>):
// the Bible Foundation and On-Line Book Initiative's electronic Vulgate as Perseus published it, without punctuation,
// with every sentence's annotation reviewed. PROIEL's Greek New Testament is read for the lemmas of the Greek tokens
// the Latin tokens are aligned with. Both as Syntacticus republishes them, at the Old Church Slavonic Reader's commit;
// Dodson's lexicon is that reader's file and pin.
//
// eBible.org's Douay-Rheims (the American edition of 1899 of Challoner's revision, public domain) and Clementine
// Vulgate (public domain), a verse to a line. eBible regenerates its zip archives, so the hash pins the text file in
// each (scripts/core/fetch.ts), and the build stops if eBible changes the text.
//
// Wiktionary's Latin entries (CC BY-SA 4.0), as extracted by kaikki.org: the build reads an extract kept in
// data/wiktionary.jsonl, pinned here; `bun corpora/vulgate/fetch.ts --kaikki` rewrites it from the current dump.
//
// The Clementine verses the treebank lacks are tagged once by UDPipe (tools/tag.ts, model below), whose output the
// service marks CC BY-NC-SA, and kept in data/clementine/, pinned here.
import { PROIEL_COMMIT, SOURCES as SLAVONIC } from "../slavonic/sources";

export { PROIEL_COMMIT };
const PROIEL = `https://raw.githubusercontent.com/syntacticus/syntacticus-treebank-data/${PROIEL_COMMIT}/proiel`;

export const DOUAY = "douay-rheims.txt";
export const CLEMENTINE = "clementine.txt";
export const MODEL = "latin-proiel-ud-2.17-251125";

export const KAIKKI_URL = "https://kaikki.org/dictionary/Latin/kaikki.org-dictionary-Latin.jsonl";
/** SHA-256 of data/wiktionary.jsonl. */
export const WIKTIONARY_SHA = "176ec8d0a6bf493d20eaa40dba2058388dd9a30a4f30e2a0548e773a2afe5917";
/** SHA-256 of the files of data/clementine/ joined in the order of their names. */
export const CLEMENTINE_SHA = "6228beae5dbe27b508413e8aa67de8a6fd101b9e207d32cf57dc30b84db0dfd1";

/** Cache path → [URL, SHA-256] or [zip URL, SHA-256 of the member, member]. */
export const SOURCES: Readonly<Record<string, readonly [url: string, sha: string, member?: string]>> = {
  "proiel/latin-nt.xml": [`${PROIEL}/latin-nt.xml`, "8622b5af6c6e0effc86e64a43a859b959437c305b40fcab32fc93576e5ebe07d"],
  "proiel/greek-nt.xml": SLAVONIC["proiel/greek-nt.xml"]!,
  "dodson.xml": SLAVONIC["dodson.xml"]!,
  [DOUAY]: [
    "https://ebible.org/Scriptures/engDRA_vpl.zip", "f2d88fa8f8c5bf4939f6eba25ff406b6c196e8e3b8e9c0f029e57b2082300dc0",
    "engDRA_vpl.txt",
  ],
  [CLEMENTINE]: [
    "https://ebible.org/Scriptures/latVUC_vpl.zip", "41de172765e2209386d273d352695df54dc2ac85a8ce522fd807f52f6e3fc398",
    "latVUC_vpl.txt",
  ],
};
