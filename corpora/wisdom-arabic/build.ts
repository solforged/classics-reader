import { pack } from "../../packs/ara";
import { build, loadEditions } from "../wisdom/build";
import { site } from "./site";
import { PINS } from "./sources";

await build(site, pack, await loadEditions(import.meta.dir, PINS));
