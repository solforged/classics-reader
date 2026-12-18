// Builds French Scholarship on Antiquity (Fustel de Coulanges and Georges Sorel) into generated/french-scholarship/.
// Run `READER=french-scholarship bun run fetch` first.
import { FRENCH } from "../../packs/fra/build/reader";
import { buildUdpipeReader } from "../../scripts/core/udpipe-reader";
import { GLOSSARY as FUSTEL_GLOSSARY } from "./fustel/lib/glossary";
import { modernKey as fustelModernKey, repairWord as fustelRepair } from "./fustel/lib/lemmas";
import { fustelWorks } from "./fustel/lib/works";
import { GLOSSARY as SOREL_GLOSSARY } from "./sorel/lib/glossary";
import { modernKey as sorelModernKey, repairWord as sorelRepair } from "./sorel/lib/lemmas";
import { sorelWorks } from "./sorel/lib/works";
import { site } from "./site";

await buildUdpipeReader({
  site,
  language: FRENCH,
  glossary: [...FUSTEL_GLOSSARY, ...SOREL_GLOSSARY],
  minCoverage: 0.99,
  // Prefer modern 1864-era headwords first, then the exact folded key, then Sorel's initial e -> é fallback.
  lookupKeys: (key) => [fustelModernKey(key), key, sorelModernKey(key)].filter((k): k is string => k !== undefined),
  works: async (words) => {
    const works = [
      ...await fustelWorks(words.repairing(fustelRepair)),
      ...await sorelWorks(words.repairing(sorelRepair)),
    ];
    if (site.works.map((w) => w.slug).join() !== works.map((w) => w.slug).join()) {
      throw new Error("The site lists other works than those built");
    }
    return works;
  },
});
