// Tags the Classical Scholarship Reader's German source TSVs (corpora/altertum/data/de/<work>.tsv) with UDPipe 2 into
// data/conllu/<work>.conllu, using the Conservative Revolution Reader's tagger. Usage: bun corpora/altertum/tools/tag.ts [work...]
import { join } from "node:path";
import { tagWorks } from "../../gcr/tools/tag";
import { WORK_SLUGS } from "../sources";

const requested = process.argv.slice(2);
await tagWorks(join(import.meta.dir, "..", "data"), requested.length ? requested : WORK_SLUGS);
