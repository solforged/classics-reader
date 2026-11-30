// Builds the Klyuchevsky reader into generated/klyuchevsky/ (see ../tkachev/lib/reader.ts). Run
// `READER=klyuchevsky bun run fetch` first.
import { buildReader } from "../tkachev/lib/reader";
import { KLYUCHEVSKY } from "./corpus";

await buildReader(KLYUCHEVSKY);
