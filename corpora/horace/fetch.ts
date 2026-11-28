import { cacheFor, fetchLatin } from "../../scripts/fetch-latin";

export const CACHE = cacheFor("horace");
if (import.meta.main) await fetchLatin("horace");
