// The Tkachev reader's works, pinned data and glossary, for fetch.ts, tools/tag.ts and build.ts (lib/reader.ts).
import type { GlossaryItem, WikisourceReader } from "./lib/reader";
import { site } from "./site";
import { CONLLU_SHA, SOURCES, WIKTIONARY_SHA } from "./sources";

const esc = (s: string): string => s.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

/** Tkachev's own terms and the period words Wiktionary lacks or glosses too narrowly. */
const GLOSSARY: readonly GlossaryItem[] = [
  {
    head: "наба́т",
    pos: "noun",
    gloss: "tocsin, alarm bell rung to summon people to a fire or a rising; the title of Tkachev’s Geneva journal (1875–1881)",
  },
  {
    head: "кула́чество",
    pos: "noun",
    gloss: "the kulaks as a class: rich peasants and village usurers who prospered by exploiting their neighbours",
  },
  {
    head: "мирое́дство",
    pos: "noun",
    gloss: "“commune-eating”: the exploitation of the peasant commune (мир) by its own rich members and usurers",
  },
  {
    head: "охрани́тель",
    pos: "noun",
    gloss: "guardian of the existing order; a conservative, a defender of autocracy",
  },
  {
    head: "вертогра́д",
    pos: "noun",
    gloss: "(Church Slavonic, poetic) vineyard, garden; ironically, the “vineyard” of peaceful progress",
  },
  {
    head: "возде́лыватель",
    pos: "noun",
    gloss: "cultivator, tiller",
  },
  {
    head: "санкти́ровать",
    pos: "verb",
    gloss: "(dated) to sanction, ratify",
  },
  {
    head: "многонача́лие",
    pos: "noun",
    gloss: "divided command, a plurality of authorities (the opposite of единоначалие)",
  },
  {
    head: "удобоприменя́емость",
    pos: "noun",
    gloss: "practicability, ease of application",
  },
  {
    head: "устрои́тельный",
    pos: "adjective",
    gloss: "constructive, organizing (революционно-устроительная деятельность, the revolutionary state’s constructive work)",
  },
  {
    head: "предержа́щий",
    pos: "participle",
    gloss: "(Church Slavonic) ruling, holding sway; власть предержащая, власти предержащие, “the powers that be” (Romans 13:1)",
  },
  {
    head: "подготовле́ние",
    pos: "noun",
    gloss: "(dated) preparation; for Tkachev, the propagandists’ endless “preparing” of the people instead of making the revolution",
  },
  {
    head: "резонёр",
    pos: "noun",
    gloss: "moralizing reasoner, armchair arguer (one who reasons instead of acting)",
  },
  {
    head: "своекоры́стный",
    pos: "adjective",
    gloss: "self-seeking, mercenary",
  },
  {
    head: "хи́щнический",
    pos: "adjective",
    gloss: "predatory, rapacious",
  },
  {
    head: "антиреволюцио́нный",
    pos: "adjective",
    gloss: "antirevolutionary",
  },
  {
    head: "централизацио́нный",
    pos: "adjective",
    gloss: "centralizing, centralist",
  },
];

/** UDPipe SynTagRus lemma → the lemma meant. */
const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  предержаща: "предержащий",
  уничтожьть: "уничтожить",
  борющтя: "бороться",
  возвышеннейший: "возвышенный",
  благороднейший: "благородный",
};

export const TKACHEV: WikisourceReader = {
  site,
  dir: import.meta.dir,
  works: [
    {
      slug: "nabat-programme",
      source: "nabat.wiki",
      fixes: [
        ["может снасти свое", "может спасти свое"],
        ["коснулся коронных основ", "коснулся коренных основ"],
        ["фразы;«Нет", "фразы: «Нет"],
        ["войска-<sup>Ми</sup>", "войсками"],
        ["глупость наши врагов", "глупость наших врагов"],
        ["Такие минуть! не часты", "Такие минуты не часты"],
        ["подрывают <его в корне", "подрывают его в корне"],
        ["отвечающую се наклонностям", "отвечающую ее наклонностям"],
        ["франко-русской войной", "франко-прусской войной"],
      ],
    },
  ],
  sources: SOURCES,
  conllu: CONLLU_SHA,
  wiktionary: WIKTIONARY_SHA,
  glossary: GLOSSARY,
  lemmaAliases: LEMMA_ALIASES,
  minCoverage: 0.94,
  noteHtml: (en, kind) => kind === "author" ? `<p>${esc(en)}</p>` : `<p>${esc(en)} <i>(Translator’s note.)</i></p>`,
};
