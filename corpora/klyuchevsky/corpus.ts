// The Klyuchevsky reader's works, pinned data and glossary, for fetch.ts, tools/tag.ts and build.ts
// (../tkachev/lib/reader.ts).
import type { GlossaryItem, WikisourceReader } from "../tkachev/lib/reader";
import { site } from "./site";
import { CONLLU_SHA, SOURCES, WIKTIONARY_SHA } from "./sources";

/** Klyuchevsky's terms and the period words Wiktionary lacks or glosses too narrowly. */
const GLOSSARY: readonly GlossaryItem[] = [
  {
    head: "общежи́тие",
    pos: "noun",
    gloss: "(Klyuchevsky’s key term) human community: the common life of people in society, whose course is the historical process",
  },
  {
    head: "пре́емство",
    pos: "noun",
    gloss: "succession, continuity: the handing on of a generation’s material and spiritual possessions to the next, by inheritance and upbringing",
  },
  {
    head: "прее́мственно",
    pos: "adverb",
    gloss: "successively, in succession (one taking over from another)",
  },
  {
    head: "своеобра́зность",
    pos: "noun",
    gloss: "peculiarity, distinctiveness (of a people’s history or social make-up)",
  },
  {
    head: "усвоя́ть",
    pos: "verb",
    gloss: "(dated) to adopt, assimilate (modern усваивать)",
  },
  {
    head: "реципи́ровать",
    pos: "verb",
    gloss: "to receive, adopt (a foreign law or institution), as Germany “received” Roman law",
  },
  {
    head: "челяди́нец",
    pos: "noun",
    gloss: "household slave or servant in old Rus (from че́лядь, a household’s unfree dependants)",
  },
  {
    head: "домовла́дыка",
    pos: "noun",
    gloss: "master of the household, paterfamilias",
  },
  {
    head: "ари́йский",
    pos: "adjective",
    gloss: "(19th-century usage) Aryan, i.e. Indo-European",
  },
  {
    head: "алау́нский",
    pos: "adjective",
    gloss: "Alaunian: of the Alaunian (Valdai) Hills; алаунский суглинок, the clay loam of the upper Volga basin",
  },
  {
    head: "пустынножи́тельство",
    pos: "noun",
    gloss: "eremitic life, living as a hermit in the wilderness",
  },
  {
    head: "ино́чество",
    pos: "noun",
    gloss: "monasticism, the monastic state",
  },
  {
    head: "фиваи́дский",
    pos: "adjective",
    gloss: "of the Thebaid, the Egyptian desert of the first Christian hermits",
  },
  {
    head: "пече́рский",
    pos: "adjective",
    gloss: "of the Caves; Печерский монастырь, the Kiev Caves Monastery",
  },
];

/** UDPipe SynTagRus lemma → the lemma meant. */
const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  исследуть: "исследовать",
  чередующимисть: "чередоваться",
  чернозь: "чернозём",
  суглинка: "суглинок",
  неотделенный: "неотделённый",
};

export const KLYUCHEVSKY: WikisourceReader = {
  site,
  dir: import.meta.dir,
  works: [{ slug: "lecture-1", source: "lecture-1.wiki" }],
  sources: SOURCES,
  conllu: CONLLU_SHA,
  wiktionary: WIKTIONARY_SHA,
  glossary: GLOSSARY,
  lemmaAliases: LEMMA_ALIASES,
  minCoverage: 0.94,
};
