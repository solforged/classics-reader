// English labels for Middle High German morphology (src/lang/ud.ts), as packs/gmh/build/hits.ts converts the HiTS
// tags of the Nibelungenlied Reader's tagging. The shared labels fit: strong and weak adjectives, the subjunctive,
// definite and indefinite articles, modal verbs and separable verb particles.
import { udDescriber } from "../../src/lang/ud";

export const describeMorph = udDescriber("Middle High German");
