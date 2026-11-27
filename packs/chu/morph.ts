// English labels for Old Church Slavonic morphology (src/lang/proiel.ts), as scripts/core/proiel-morph.ts derives it
// from the PROIEL treebank's tags. PROIEL's weak and strong adjectives are Old Church Slavonic's long (definite,
// добрꙑи) and short (добръ) forms; its subjunctive is the conditional (би, бисте). Tense=Res is the resultative
// participle in -лъ, which forms the perfect with бꙑти.
import { proielDescriber } from "../../src/lang/proiel";

export const describeMorph = proielDescriber("Old Church Slavonic", {
  Strength: { Weak: "long", Strong: "short" },
  Mood: { Sub: "conditional" },
});
