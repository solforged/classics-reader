// Tags Tkachev's works with UDPipe 2 and writes data/conllu/<slug>.conllu; pin the printed SHA-256 in sources.ts.
// Usage: bun corpora/tkachev/tools/tag.ts [slug...]
import { tagReader } from "../lib/reader";
import { TKACHEV } from "../corpus";

await tagReader(TKACHEV, process.argv.slice(2));
