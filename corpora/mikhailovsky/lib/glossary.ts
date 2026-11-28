// Corpus-specific socio-psychological and 19th-century historical glossary for Mikhailovsky's «Герои и толпа»:
// covers key analytical terms, 19th-century Russian realia, and literary/historical expressions.
import type { Article } from "../../../src/lib/dict";

interface GlossaryItem {
  head: string;
  pos: string;
  gloss: string;
}

const ITEMS: readonly GlossaryItem[] = [
  {
    head: "геро́й",
    pos: "noun",
    gloss: "hero: in Mikhailovsky’s deliberately amoral socio-psychological definition, anyone who first “breaks the ice” and sweeps a crowd along by example—whether toward a noble, vile, or senseless deed",
  },
  {
    head: "толпа́",
    pos: "noun",
    gloss: "crowd: in Mikhailovsky’s usage, a mass capable of being swept along by an example (noble, base, or morally indifferent) through unconscious imitation",
  },
  {
    head: "подража́ние",
    pos: "noun",
    gloss: "imitation: the central socio-psychological mechanism in Mikhailovsky’s crowd theory, whereby a keyed-up mass involuntarily reproduces a leader’s striking action",
  },
  {
    head: "архиере́й",
    pos: "noun",
    gloss: "hierarch, bishop/archbishop (in Section I, Archbishop Amvrosy of Moscow, killed during the 1771 Plague Riot)",
  },
  {
    head: "подья́чий",
    pos: "noun",
    gloss: "scrivener, chancery clerk (in pre-modern and 18th-century Russian administration)",
  },
  {
    head: "дворо́вый",
    pos: "adjective",
    gloss: "household/manor serf (attached to a nobleman’s urban or estate household rather than working a peasant allotment)",
  },
  {
    head: "нало́й",
    pos: "noun",
    gloss: "analogion, Orthodox church lectern on which icons and liturgical books are placed (modern spelling анало́й)",
  },
  {
    head: "моле́бен",
    pos: "noun",
    gloss: "moleben: an Orthodox intercessory prayer service chanted before an icon",
  },
  {
    head: "наба́т",
    pos: "noun",
    gloss: "tocsin, alarm bell rung rapidly to summon a crowd or warn of fire, siege, or riot",
  },
  {
    head: "пораде́ть",
    pos: "verb",
    gloss: "to exert oneself zealously on behalf of someone, give generously out of devotion",
  },
  {
    head: "всеми́рный",
    pos: "adjective",
    gloss: "worldwide, universal; in Russian folk usage (всемирная свеча), funded in common by the whole community (мир)",
  },
  {
    head: "пала́ш",
    pos: "noun",
    gloss: "broadsword, heavy straight cavalry saber carried by dragoons and cuirassiers",
  },
  {
    head: "тулу́пчик",
    pos: "noun",
    gloss: "short sheepskin or fur-lined coat (diminutive of тулу́п)",
  },
  {
    head: "изме́нщик",
    pos: "noun",
    gloss: "traitor, betrayer (folk/archaic variant of изме́нник, used by the Moscow crowd in Tolstoy’s War and Peace)",
  },
  {
    head: "подзадо́ривание",
    pos: "noun",
    gloss: "goading, egging on, taunting into action",
  },
  {
    head: "аристократи́зм",
    pos: "noun",
    gloss: "aristocratism: Mikhailovsky’s term for traditional historiography’s elitist bias toward great individuals while treating mass movements condescendingly and in passing",
  },
  {
    head: "катале́псия",
    pos: "noun",
    gloss: "catalepsy: muscular rigidity and trance-like suggestibility induced in 19th-century clinical hypnosis (Charcot’s Salpêtrière studies)",
  },
  {
    head: "гипноти́зм",
    pos: "noun",
    gloss: "hypnotism: 19th-century medical term for induced trance and heightened suggestibility, central to Mikhailovsky’s explanation of crowd imitation",
  },
  {
    head: "смоко́вница",
    pos: "noun",
    gloss: "fig tree (Church Slavonic/biblical; “под смоковницей своей специальности” ironically echoes 1 Kings 4:25 / Micah 4:4)",
  },
  {
    head: "уразуме́ние",
    pos: "noun",
    gloss: "comprehension, thorough grasp (elevated 19th-century scholarly Russian)",
  },
  {
    head: "полоу́мный",
    pos: "adjective",
    gloss: "half-witted, feeble-minded; (as noun) a madman or half-wit",
  },
  {
    head: "капи́тул",
    pos: "noun",
    gloss: "chapter: the collegiate body of canons governing a cathedral (here the Chapter of Notre-Dame de Paris)",
  },
  {
    head: "кано́ник",
    pos: "noun",
    gloss: "canon: a clergyman belonging to a cathedral chapter",
  },
  {
    head: "высокоблагоро́дный",
    pos: "adjective",
    gloss: "lofty and noble, high-minded",
  },
  {
    head: "превозвы́сить",
    pos: "verb",
    gloss: "to exalt, elevate above measure (archaic/bookish)",
  },
  {
    head: "руководи́ться",
    pos: "verb",
    gloss: "to be guided by, follow as a rule or principle (19th-century variant of руково́дствоваться)",
  },
  {
    head: "паду́чий",
    pos: "adjective",
    gloss: "falling (especially паду́чая звезда́, shooting star)",
  },
  {
    head: "романи́ческий",
    pos: "adjective",
    gloss: "novelistic, belonging to the conventions of a novel or romance",
  },
  {
    head: "трети́ровать",
    pos: "verb",
    gloss: "to treat condescendingly, dismissively, or cavalierly (from French traiter)",
  },
  {
    head: "подело́м",
    pos: "adverb",
    gloss: "deservedly, serves one right (proverbially: поделом вору мука, “the thief gets his due”)",
  },
  {
    head: "напру́житься",
    pos: "verb",
    gloss: "to swell taut, stiffen, strain (of a vein or muscle)",
  },
  {
    head: "заслони́ться",
    pos: "verb",
    gloss: "to shield oneself, put up one’s hands for protection",
  },
  {
    head: "неприя́тельский",
    pos: "adjective",
    gloss: "enemy, hostile (military usage)",
  },
  {
    head: "хрипе́ние",
    pos: "noun",
    gloss: "wheezing, rattling breath, death rattle",
  },
  {
    head: "наказу́емость",
    pos: "noun",
    gloss: "punishability (legal term)",
  },
  {
    head: "несочу́вствие",
    pos: "noun",
    gloss: "lack of sympathy, disapproval, distaste",
  },
  {
    head: "незатро́нутый",
    pos: "adjective",
    gloss: "untouched, unbroached",
  },
  {
    head: "разро́зненно",
    pos: "adverb",
    gloss: "piecemeal, separately, in scattered fashion",
  },
  {
    head: "эмпири́чески",
    pos: "adverb",
    gloss: "empirically, from practical observation without scientific theory",
  },
  {
    head: "тре́петно",
    pos: "adverb",
    gloss: "tensely, tremulously, with breathless anticipation",
  },
  {
    head: "металли́чески",
    pos: "adverb",
    gloss: "metallically, with a hard metallic ring",
  },
  {
    head: "запи́сывание",
    pos: "noun",
    gloss: "recording, setting down in writing",
  },
  {
    head: "специализи́ровать",
    pos: "verb",
    gloss: "to specialize, narrow down to a single specialty",
  },
  {
    head: "эмиграцио́нный",
    pos: "adjective",
    gloss: "emigration, relating to emigration movements",
  },
];

export function buildGlossary(fold: (s: string) => string): Map<string, { article: Article; gloss: string }> {
  const map = new Map<string, { article: Article; gloss: string }>();
  for (const item of ITEMS) {
    map.set(fold(item.head), {
      article: {
        head: item.head,
        sections: [{ label: `<i>${item.pos}</i> `, senses: [{ gloss: item.gloss }] }],
      },
      gloss: item.gloss,
    });
  }
  return map;
}
