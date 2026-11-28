import { fetchPinned } from "../../scripts/core/fetch";
import { PIN } from "./sources";

await fetchPinned(PIN, process.argv.includes("--force"));
