// Repairs UDPipe 2 (german-gsd) lemmas on Mommsen's 1887 German: stems it misreads in the older spelling (giebt,
// grösseren) and inflected forms it leaves as lemmas, so every token reaches its dictionary headword.

export const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  Acte: "Act",
  Aemter: "Amt",
  Ämter: "Amt",
  Amtsführung: "Amtführung",
  Amtsgebiets: "Amtsgebiet",
  Auspicie: "Auspicium",
  Auszugsauspicie: "Auszugsauspicien",
  Auxilium: "auxilium",
  Balk: "Balken",
  Beamter: "Beamte",
  Beckerschen: "Beckersch",
  besonder: "besondere",
  bewägen: "bewegen",
  bließen: "bloss",
  Centurion: "Centurio",
  Centurionen: "Centurio",
  Collegen: "College",
  Comitie: "Comitien",
  commandirend: "commandiren",
  Competenze: "Competenz",
  Consulartribunen: "Consulartribun",
  Consuln: "Consul",
  Consuls: "Consul",
  curulischen: "curulisch",
  darzulegen: "darlegen",
  darzustellend: "darstellen",
  dasjenig: "dasjenige",
  dasselb: "dasselbe",
  dergleiche: "dergleichen",
  derjenig: "derjenige",
  derselb: "derselbe",
  diejenig: "diejenige",
  Fasce: "Fasces",
  Finanzwesens: "Finanzwesen",
  gerechtfertigen: "rechtfertigen",
  Geschwornen: "Geschworne",
  gieben: "geben",
  Grundgedanken: "Grundgedanke",
  gröoß: "groß",
  hauptstädtischen: "hauptstädtisch",
  horchen: "gehorchen",
  indess: "indes",
  jenseit: "jenseits",
  Kriegstribune: "Kriegstribun",
  Kurze: "kurz",
  kürz: "kurz",
  Loose: "Loos",
  Magistrate: "Magistrat",
  magistratu: "magistratus",
  maiores: "maior",
  maiorve: "maior",
  mandirt: "mandiren",
  Militärtribune: "Militärtribun",
  minores: "minor",
  Municipien: "Municipium",
  Nachtrage: "Nachtragen",
  Oberfeldherrn: "Oberfeldherr",
  patricischen: "patricisch",
  Priesterthümer: "Priesterthum",
  Principats: "Principat",
  Promagistrate: "Promagistrat",
  promagistratischen: "promagistratisch",
  prorogirt: "prorogiren",
  provinciae: "provincia",
  provocatione: "provocatio",
  publicum: "publicus",
  Quästore: "Quästor",
  Rechtssystems: "Rechtssystem",
  Sortition: "sortitio",
  Specialcompetenzen: "Specialcompetenz",
  Staatsalterthümern: "Staatsalterthümer",
  Stadtpräfecte: "Stadtpräfect",
  tribunicischen: "tribunicisch",
  Volkstribune: "Volkstribun",
  Wahlqualificationen: "Wahlqualification",
  Zwischenkönige: "Zwischenkönig",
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
