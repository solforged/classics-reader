// Tags the German source TSVs of the scholarship texts (corpora/altertum/data/de/<work>.tsv) with UDPipe 2
// (packs/deu/build/udpipe.ts) into data/conllu/<work>.conllu. Usage: bun corpora/altertum/tools/tag.ts [work...]
import { join } from "node:path";
import { UDPIPE } from "../../../packs/deu/build/udpipe";
import { tagSourceTsvs } from "../../../scripts/core/udpipe";
import { WORK_SLUGS } from "../sources";

const requested = process.argv.slice(2);
await tagSourceTsvs(join(import.meta.dir, "..", "data"), requested.length ? requested : WORK_SLUGS, UDPIPE);
