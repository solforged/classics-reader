import { cacheFor, fetchLatin } from "../../scripts/fetch-latin";

export const CACHE = cacheFor("cicero");
if (import.meta.main) await fetchLatin("cicero");
