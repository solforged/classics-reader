// Builds the Tkachev reader into generated/tkachev/ (see lib/reader.ts). Run `READER=tkachev bun run fetch` first.
import { buildReader } from "./lib/reader";
import { TKACHEV } from "./corpus";

await buildReader(TKACHEV);
