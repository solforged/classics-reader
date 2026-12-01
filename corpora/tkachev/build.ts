// Builds the Tkachev reader into generated/tkachev/ (see scripts/core/wikisource-reader.ts). Run
// `READER=tkachev bun run fetch` first.
import { buildWikisourceReader } from "../../scripts/core/wikisource-reader";
import { TKACHEV } from "./corpus";

await buildWikisourceReader(TKACHEV);
