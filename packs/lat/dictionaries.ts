import type { Dictionary } from "../../src/lang/types";

export const DICTIONARIES: readonly Dictionary[] = [{
  id: "frieze",
  title: "Frieze–Dennison",
  fullTitle: "Frieze’s Aeneid vocabulary (Frieze and Dennison 1902, Dickinson College Commentaries)",
  style: "article",
}, {
  id: "lewis-short",
  title: "Lewis & Short",
  fullTitle: "Lewis and Short, A Latin Dictionary (1879; Perseus Digital Library)",
  style: "article",
  collapsed: true,
}, {
  // The Vulgate Reader's dictionaries (corpora/vulgate/).
  id: "wikt",
  title: "Wiktionary",
  fullTitle: "Wiktionary, Latin entries (via kaikki.org)",
  style: "article",
  collapsed: true,
}, {
  id: "greek",
  title: "Greek",
  fullTitle: "The Greek it translates: PROIEL’s alignment of the Vulgate with the Greek New Testament, glossed from Dodson’s lexicon",
  style: "article",
}];
