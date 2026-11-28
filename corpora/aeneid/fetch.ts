import { cacheFor, fetchLatin } from "../../scripts/fetch-latin";

export const CACHE = cacheFor("aeneid");
if (import.meta.main) await fetchLatin("aeneid");
