// Repairs UDPipe 2 (german-gsd) lemmas on Mommsen's 1887 German: stems it misreads in the older spelling (giebt,
// grösseren) and inflected forms it leaves as lemmas, so every token reaches its dictionary headword.

export const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  Auspicie: "Auspicium",
  Balk: "Balken",
  besonder: "besondere",
  bewägen: "bewegen",
  darzustellend: "darstellen",
  Finanzwesens: "Finanzwesen",
  bließen: "bloss",
  darzulegen: "darlegen",
  dasjenig: "dasjenige",
  dasselb: "dasselbe",
  Grundgedanken: "Grundgedanke",
  indess: "indes",
  maiorve: "maior",
  publicum: "publicus",
  Rechtssystems: "Rechtssystem",
  Staatsalterthümern: "Staatsalterthümer",
  tribunicischen: "tribunicisch",
  Wahlqualificationen: "Wahlqualification",
  gerechtfertigen: "rechtfertigen",
  gieben: "geben",
  gröoß: "groß",
  horchen: "gehorchen",
  kürz: "kurz",
  Kurze: "kurz",
  Nachtrage: "Nachtragen",
  übl: "übel",
};

/** Lemmas UDPipe gets wrong only for one written form, keyed "form lemma". */
const FORM_ALIASES: Readonly<Record<string, string>> = {
  "theils Theil": "theils",
  "gerecht rechen": "gerecht",
  "meinen mein": "meinen",
  "eignen eigen": "eignen",
};

export const normalizeLemma = (lemma: string, form?: string): string =>
  (form !== undefined ? FORM_ALIASES[`${form} ${lemma}`] : undefined) ?? LEMMA_ALIASES[lemma] ?? lemma;

/**
 * The modern spelling of a folded 1887 lemma, for dictionary lookup only (the reader shows the lemma as Mommsen
 * spells it): Ue- Oe- Ae- → Ü- Ö- Ä-, th → t, c → k or z, -iren/-irung → -ieren/-ierung, -elung → -lung.
 * Undefined when the spelling is already modern.
 */
export function modernKey(key: string): string | undefined {
  const modern = key
    .replace(/^ue/u, "ü").replace(/^oe/u, "ö").replace(/^ae/u, "ä")
    .replace(/th/gu, "t")
    .replace(/c(?![hk])(?=[eiäy])/gu, "z")
    .replace(/c(?![hk])/gu, "k")
    .replace(/kk/gu, "k")
    .replace(/ir(en|end|ung|t|te|ten|ter|tes|bar)$/u, "ier$1")
    .replace(/elung$/u, "lung");
  return modern === key ? undefined : modern;
}
