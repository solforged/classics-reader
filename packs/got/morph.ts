// English labels for Gothic morphology (src/lang/proiel.ts), as scripts/core/proiel-morph.ts derives it from the PROIEL
// treebank's tags. PROIEL tags the participle of the past (gabaurans) as perfect; Gothic grammars call it past.
import { proielDescriber } from "../../src/lang/proiel";

export const describeMorph = proielDescriber("Gothic", { Tense: { Perf: "past" } });
