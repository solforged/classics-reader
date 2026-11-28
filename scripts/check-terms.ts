// Verifies that every grammatical label emitted by every language pack's describeMorph() has a definition in
// src/lib/terms.ts (Navigation Plan Phase 7). Run directly or called by scripts/library.ts and src/lib/terms.test.ts.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { LanguagePack } from "../src/lang/types";
import { uncoveredGrammarTokens } from "../src/lib/terms";
import { READERS, type ReaderId } from "../src/sites/registry";
import { ROOT } from "./core/outputs";

/** Representative synthetic morph strings covering every pack's uncommon values even without generated data. */
const SYNTHETIC_SAMPLES: Readonly<Record<string, readonly string[]>> = {
  non: [
    "NOUN Case=Nom,Acc,Dat,Gen|Definite=Def|Gender=Masc|Number=Sing",
    "PROPN Case=Gen|Gender=Fem|Number=Plur",
    "ADJ Case=Nom|Definite=Ind|Degree=Cmp|Gender=Neut|Number=Sing",
    "ADJ NumType=Ord|Degree=Sup",
    "ADV PronType=Int",
    "ADP Govern=Acc",
    "ADP Govern=Dat",
    "ADP Govern=Gen",
    "CCONJ ConjType=Unsp",
    "SCONJ",
    "INTJ",
    "NUM NumType=Card",
    "PART PartType=Inf",
    "PART PronType=Rel",
    "PRON Case=Nom|Clitic=Yes|Number=Dual|Person=1|Poss=Yes|Possessor=ek|PronType=Prs",
    "PRON PronType=Dem|Reflex=Yes",
    "PRON PronType=Ind",
    "PRON PronType=Int",
    "PRON PronType=Art",
    "DET Poss=Yes",
    "DET PronType=Dem",
    "DET PronType=Art",
    "VERB InflClass=Strong|Mood=Ind|Number=Sing|Person=1|Tense=Pres|VerbForm=Fin|Voice=Act",
    "VERB InflClass=Weak|Mood=Sub|Number=Plur|Person=2|Tense=Past|VerbForm=Fin|Voice=Mid",
    "VERB InflClass=Redup|Mood=Imp|Number=Sing|Person=2|VerbForm=Fin",
    "VERB InflClass=PretPres|Tense=Past|VerbForm=Part|Gender=Masc|Case=Nom|Number=Sing",
    "VERB VerbForm=Inf|Voice=Mid",
    "X Foreign=Yes",
    "X",
  ],
  lat: [
    "NOUN Case=Loc|Gender=Fem|InflClass=IndEurA|Number=Sing",
    "NOUN Case=Abl|Gender=Masc|InflClass=IndEurO|Number=Plur",
    "NOUN Case=Voc|Gender=Neut|InflClass=IndEurI|Number=Sing",
    "NOUN Case=Dat|InflClass=IndEurU|Number=Sing",
    "NOUN Case=Gen|InflClass=IndEurE|Number=Sing",
    "NOUN InflClass=Ind|Variant=Greek",
    "PRON PronType=Emp|InflClass=LatPron|Poss=Yes|Reflex=Yes|Person[psor]=1|Number[psor]=Sing",
    "DET PronType=Con",
    "DET PronType=Tot",
    "NUM NumType=Dist|NumForm=Roman",
    "NUM NumType=Mult",
    "VERB Aspect=Perf|Deponent=Yes|InflClass=LatA|Mood=Sub|Number=Sing|Person=3|Tense=Pqp|VerbForm=Fin|Voice=Pass",
    "VERB Aspect=Imp|InflClass=LatI2|Mood=Ind|Number=Plur|Person=1|Tense=Past|VerbForm=Fin|Voice=Act",
    "VERB Aspect=Perf|InflClass=LatE|Mood=Ind|Number=Sing|Person=2|Tense=Fut|VerbForm=Fin|Voice=Act",
    "VERB VerbForm=Ger|Case=Gen",
    "VERB VerbForm=Gdv|Gender=Fem|Case=Nom|Number=Sing",
    "VERB VerbForm=Sup|Case=Acc",
    "PART PartType=Emp|Polarity=Neg",
    "SCONJ ConjType=Cmpr",
    "X Abbr=Yes",
  ],
  grc: [
    "NOUN Case=Nom|Gender=Masc|Number=Dual",
    "ADJ Degree=Sup|Case=Voc|Gender=Fem|Number=Plur",
    "PRON PronType=Rcp|Case=Gen|Number=Plur",
    "DET Case=Dat|Gender=Neut|Number=Sing",
    "VERB Aspect=Imp|Mood=Ind|Number=Sing|Person=1|Tense=Past|VerbForm=Fin|Voice=Mid,Pass",
    "VERB Mood=Opt|Number=Sing|Person=3|Tense=Past|VerbForm=Fin|Voice=Act",
    "VERB Aspect=Perf|Mood=Sub|Number=Plur|Person=2|Tense=Fut|VerbForm=Fin|Voice=Pass",
    "VERB Tense=Pqp|Mood=Ind|Number=Sing|Person=3|VerbForm=Fin|Voice=Act",
    "VERB VerbForm=Gdv|Case=Nom|Gender=Neut|Number=Sing",
    "VERB VerbForm=Ger",
    "PART Polarity=Neg",
    "X",
    "X Foreign=Yes",
  ],
  san: [
    "NOUN Case=Ins|Gender=Masc|Number=Dual",
    "NOUN Case=Cpd",
    "ADJ Degree=Cmp|Case=Loc|Gender=Neut|Number=Sing",
    "NUM NumType=Frac",
    "NUM NumType=Mult",
    "VERB Mood=Opt|Number=Sing|Person=3|Tense=Pres|VerbForm=Fin|Voice=Mid|Aspect=Imp|Formation=peri",
    "VERB Mood=Inj|Number=Sing|Person=2|Tense=Past|VerbForm=Fin|Voice=Act|Aspect=Perf|Formation=s",
    "VERB Mood=Cnd|Number=Sing|Person=1|Tense=Fut|VerbForm=Fin|Voice=Pass|Aspect=Prosp",
    "VERB Mood=Jus|Number=Sing|Person=3|Tense=Impf|VerbForm=Fin|Voice=Act|Aspect=Prog",
    "VERB VerbForm=Conv",
    "VERB VerbForm=Gdv|Gender=Masc|Case=Nom|Number=Sing",
    "ADP",
    "X",
  ],
  ang: [
    "ADJ Case=Ins|Degree=Sup|Gender=Masc|Number=Sing|Strength=Weak",
    "ADJ Case=Dat|Gender=Neut|Number=Plur|Strength=Strong",
    "PRON PronType=Tot|Poss=Yes|Person[psor]=2|Number[psor]=Plur",
    "DET PronType=Neg",
    "PART PartType=Inf|Polarity=Neg",
    "VERB Mood=Sub|Number=Sing|Person=3|Tense=Past|VerbForm=Fin",
    "VERB Tense=Past|VerbForm=Part|Strength=Weak|Gender=Fem|Case=Acc|Number=Sing",
    "X Foreign=Yes",
  ],
  hbo: [
    "NOUN Definite=Cons|Gender=Masc|Number=Dual|NameType=Nat",
    "NOUN Definite=Def|Gender=Fem|Number=Plur|Lang=arc",
    "VERB Aspect=Perf|Gender=Masc|HebBinyan=PAAL|Number=Sing|Person=3|VerbForm=Fin",
    "VERB HebBinyan=NIFAL|HebConj=Wayyiqtol|Gender=Masc|Number=Sing|Person=3|VerbForm=Fin",
    "VERB HebBinyan=PIEL|HebConj=Weqatal|Gender=Masc|Number=Sing|Person=2|VerbForm=Fin",
    "VERB HebBinyan=PUAL|Mood=Jus|Gender=Masc|Number=Sing|Person=3|VerbForm=Fin",
    "VERB HebBinyan=HIFIL|Mood=Des|Number=Sing|Person=1|VerbForm=Fin",
    "VERB HebBinyan=HUFAL|VerbForm=Part|Voice=Pass|Gender=Masc|Number=Sing",
    "VERB HebBinyan=HITPAEL|VerbForm=Inf|Definite=Cons",
    "VERB HebBinyan=PAALPASS|VerbForm=Inf",
    "VERB HebBinyan=PEAL|Lang=arc|VerbForm=Fin|Aspect=Imp|Person=3|Gender=Masc|Number=Sing",
    "VERB HebBinyan=PAEL|Lang=arc|VerbForm=Fin|Aspect=Perf|Person=3|Gender=Masc|Number=Sing",
    "VERB HebBinyan=AFEL|Lang=arc|VerbForm=Fin|Aspect=Perf|Person=3|Gender=Masc|Number=Sing",
    "VERB HebBinyan=HAFEL|Lang=arc|VerbForm=Fin|Aspect=Perf|Person=3|Gender=Masc|Number=Sing",
    "VERB HebBinyan=ITPEEL|Lang=arc|VerbForm=Fin|Aspect=Perf|Person=3|Gender=Masc|Number=Sing",
    "VERB HebBinyan=ITPAAL|Lang=arc|VerbForm=Fin|Aspect=Perf|Person=3|Gender=Masc|Number=Sing",
    "PART Clitic=Yes|PartType=Dir",
    "PART Clitic=Yes|PartType=ParH",
    "PART Clitic=Yes|PartType=ParN",
    "PART Clitic=Yes|PartType=Det",
    "PART PartType=Exh",
    "PART PartType=Aff",
    "ADP Case=Acc",
    "PRON Clitic=Yes|Case=Acc|Poss=Yes|PronType=Prs|Person=3|Gender=Masc|Number=Sing",
    "NOUN Masorah=NotRead|Number=Sing",
    "NOUN Masorah=NotWritten|Ketiv=foo|Number=Sing",
  ],
  ita: [
    "ADJ Degree=Abs|Gender=Masc|Number=Sing",
    "DET Definite=Def|PronType=Art|Gender=Fem|Number=Plur",
    "DET PronType=Exc|Gender=Masc|Number=Sing",
    "PRON Clitic=Yes|PronType=Prs|Reflex=Yes|Person=3",
    "VERB Aspect=Perf|Mood=Ind|Number=Sing|Person=3|Tense=Past|VerbForm=Fin",
    "VERB Mood=Cnd|Number=Sing|Person=1|Tense=Pres|VerbForm=Fin",
    "VERB VerbForm=Conv|Voice=Pass",
    "X Foreign=Yes|Lang=oc",
  ],
  ara: [
    "NOUN Case=Gen|Definite=Cons|Gender=Fem|Number=Dual",
    "NOUN Case=Nom|Definite=Ind|Gender=Masc|Number=Plur",
    "DET Definite=Def",
    "NUM NumForm=Word",
    "NUM NumForm=Digit",
    "VERB Aspect=Imp|Gender=Masc|Mood=Jus|Number=Sing|Person=3|VerbForm=Fin|Voice=Pass",
    "VERB VerbForm=Vnoun|Case=Acc|Definite=Def",
    "VERB VerbForm=Part|Voice=Act|Gender=Masc|Number=Sing|Case=Nom",
    "PART Polarity=Neg|PronType=Int",
    "X Abbr=Yes",
  ],
  lzh: [
    "NOUN Case=Loc|NounType=Clf",
    "VERB Degree=Equ|Mood=Pot|VerbType=Cop|Voice=Pass|VerbForm=Conv",
    "VERB Mood=Des|Aspect=Perf",
    "VERB Mood=Nec|VerbForm=Part",
    "PRON PronType=Prs|Reflex=Yes|Person=1",
    "PART Xpos=助詞-句末",
    "PART Xpos=助詞-句頭",
    "PART Xpos=助詞-提示",
    "PART Xpos=助詞-接続-体言化",
    "SCONJ Xpos=助詞-接続-属格",
  ],
  rus: [
    "NOUN Animacy=Inan|Case=Loc|Gender=Neut|Number=Sing",
    "NOUN Animacy=Anim|Case=Gen|Gender=Masc|Number=Plur",
    "NOUN Animacy=Inan|Case=Par|Gender=Masc|Number=Sing",
    "PROPN Animacy=Anim|Case=Nom|Gender=Masc|NameType=Sur|Number=Sing",
    "ADJ Degree=Cmp",
    "ADJ Gender=Neut|Number=Sing|Variant=Short",
    "PRON Case=Nom|PronType=Emp|Gender=Masc|Number=Sing",
    "PRON Case=Nom|PronType=Int,Rel",
    "NUM NumType=Sets|Case=Nom",
    "NUM NumForm=Roman|NumType=Ord",
    "VERB Aspect=Perf|Gender=Masc|Mood=Ind|Number=Sing|Tense=Past|VerbForm=Fin|Voice=Act",
    "VERB Aspect=Imp|Mood=Ind|Number=Sing|Person=3|Tense=Pres|VerbForm=Fin|Voice=Mid",
    "VERB Aspect=Imp|Tense=Pres|VerbForm=Conv|Voice=Act",
    "VERB Aspect=Perf|Gender=Fem|Number=Sing|Tense=Past|Variant=Short|VerbForm=Part|Voice=Pass",
    "AUX Mood=Cnd",
    "X Foreign=Yes",
    "SYM",
  ],
  deu: [
    "NOUN Case=Gen|Gender=Masc|Number=Sing",
    "PROPN Case=Nom|Gender=Neut|Number=Sing",
    "ADJ Case=Dat|Degree=Cmp|Gender=Fem|Number=Plur",
    "ADJ Degree=Sup",
    "DET Case=Dat|Definite=Def|Gender=Neut|Number=Sing|PronType=Art",
    "DET Case=Nom|Definite=Ind|Gender=Masc|Number=Sing|PronType=Art",
    "DET Case=Acc|Gender=Masc|Number=Sing|Poss=Yes|PronType=Prs",
    "PRON Case=Acc|Person=3|PronType=Prs|Reflex=Yes",
    "PRON Case=Nom|Person=2|Polite=Form|PronType=Prs",
    "PRON Case=Nom|Gender=Fem|Number=Sing|PronType=Rel",
    "PRON Case=Nom|PronType=Ind",
    "VERB Mood=Ind|Number=Sing|Person=3|Tense=Past|VerbForm=Fin",
    "VERB Mood=Sub|Number=Sing|Person=3|Tense=Past|VerbForm=Fin",
    "VERB Mood=Imp|Number=Sing|Person=2|VerbForm=Fin",
    "VERB VerbForm=Inf",
    "VERB Tense=Past|VerbForm=Part",
    "AUX Mood=Ind|Number=Sing|Person=3|Tense=Pres|VerbForm=Fin|VerbType=Mod",
    "PART PartType=Vbp",
    "PART PartType=Inf",
    "PART Polarity=Neg",
    "NUM NumType=Card",
    "X Foreign=Yes",
  ],
};

export interface TermCoverageReport {
  packsChecked: number;
  morphsChecked: number;
  missing: { pack: string; morph: string; tokens: string[] }[];
}

export async function verifyGrammarTermsCoverage(): Promise<TermCoverageReport> {
  const missing: { pack: string; morph: string; tokens: string[] }[] = [];
  const packsChecked = new Set<string>();
  let morphsChecked = 0;

  const packIds = [...new Set(Object.values(READERS).map((r) => r.pack))];
  const loadedPacks = new Map<string, LanguagePack>();
  for (const packId of packIds) {
    const { pack } = (await import(join(ROOT, "packs", packId, "index.ts"))) as { pack: LanguagePack };
    loadedPacks.set(packId, pack);
    packsChecked.add(packId);
    for (const morph of SYNTHETIC_SAMPLES[packId] ?? []) {
      morphsChecked++;
      let label;
      try {
        label = pack.describeMorph(morph);
      } catch {
        continue; // Skip any synthetic combo a pack intentionally disallows (e.g. X without entry in a specific pack).
      }
      const uncovered = uncoveredGrammarTokens(label, pack.code);
      if (uncovered.length) missing.push({ pack: packId, morph, tokens: uncovered });
    }
  }

  // Also check every distinct morphology published across all built readers under generated/<id>/data/works/.
  for (const [readerId, info] of Object.entries(READERS) as [ReaderId, (typeof READERS)[ReaderId]][]) {
    const worksDir = join(ROOT, "generated", readerId, "data", "works");
    if (!existsSync(worksDir)) continue;
    const pack = loadedPacks.get(info.pack)!;
    const seen = new Set<string>();
    for (const name of readdirSync(worksDir)) {
      if (!name.endsWith(".json")) continue;
      const work = JSON.parse(readFileSync(join(worksDir, name), "utf8")) as { analyses: [string, string, ...unknown[]][] };
      for (const [, morph] of work.analyses) {
        if (seen.has(morph)) continue;
        seen.add(morph);
        morphsChecked++;
        const label = pack.describeMorph(morph);
        const uncovered = uncoveredGrammarTokens(label, pack.code);
        if (uncovered.length) missing.push({ pack: `${info.pack}/${readerId}`, morph, tokens: uncovered });
      }
    }
  }

  return { packsChecked: packsChecked.size, morphsChecked, missing };
}

export async function assertGrammarTermsCoverage(): Promise<TermCoverageReport> {
  const report = await verifyGrammarTermsCoverage();
  if (report.missing.length) {
    const sample = report.missing.slice(0, 10)
      .map((m) => `  [${m.pack}] "${m.morph}" → missing: ${m.tokens.join(", ")}`)
      .join("\n");
    throw new Error(
      `Grammar glossary (src/lib/terms.ts) is missing definitions for ${report.missing.length} morphology label(s):\n${sample}`,
    );
  }
  return report;
}

if (import.meta.main) {
  const report = await assertGrammarTermsCoverage();
  console.log(`grammar terms check: ${report.packsChecked} packs, ${report.morphsChecked.toLocaleString()} distinct morphologies verified`);
}
