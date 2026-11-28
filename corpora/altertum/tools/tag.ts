// Tags the German source TSVs for Mommsen’s Staatsrecht (corpora/altertum/data/de/<work>.tsv) with UDPipe 2 into
// data/conllu/<work>.conllu, using the Conservative Revolution edition's tagger. Usage: bun corpora/altertum/tools/tag.ts [work...]
import { join } from "node:path";
import { tagWorks } from "../../gcr/tools/tag";
import { WORK_SLUGS } from "../sources";

const requested = process.argv.slice(2);
await tagWorks(join(import.meta.dir, "..", "data"), requested.length ? requested : WORK_SLUGS);
