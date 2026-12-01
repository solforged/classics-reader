// Repairs UDPipe 2 (german-gsd) lemmas on the 1876 and 1887 German of Rohde and Mommsen: stems it misreads in the
// older spelling (giebt, grösseren) and inflected forms it leaves as lemmas, so every token reaches its dictionary headword.

export const LEMMA_ALIASES: Readonly<Record<string, string>> = {
  Acte: "Act",
  Aemter: "Amt",
  Aender: "ändern",
  Ämter: "Amt",
  Amtsführung: "Amtführung",
  Amtsgebiets: "Amtsgebiet",
  anderr: "anderer",
  Anhange: "Anhang",
  Auspicie: "Auspicium",
  Auszugsauspicie: "Auszugsauspicien",
  Auxilium: "auxilium",
  Balk: "Balken",
  Beamter: "Beamte",
  Beckerschen: "Beckersch",
  beseeln: "beseelen",
  besonder: "besondere",
  besondern: "besondere",
  bewägen: "bewegen",
  bließen: "bloss",
  Centurion: "Centurio",
  Centurionen: "Centurio",
  Collegen: "College",
  Comitie: "Comitien",
  commandirend: "commandiren",
  Competenze: "Competenz",
  Competenzen: "Competenz",
  Consulartribunen: "Consulartribun",
  Consulats: "Consulat",
  Consuln: "Consul",
  Consuls: "Consul",
  curulischen: "curulisch",
  darselb: "dasselbe",
  darzulegen: "darlegen",
  darzustellend: "darstellen",
  dasjenig: "dasjenige",
  dasselb: "dasselbe",
  dergleiche: "dergleichen",
  derjenig: "derjenige",
  derselb: "derselbe",
  diejenig: "diejenige",
  dsrselbe: "dasselbe",
  edelst: "edel",
  entgegenbrachen: "entgegenbringen",
  Erklärenswerthe: "erklärenswerth",
  Fasce: "Fasces",
  Finanzwesens: "Finanzwesen",
  genöthigen: "nöthigen",
  gerechtfertigen: "rechtfertigen",
  Geschwornen: "Geschworne",
  gieben: "geben",
  Grundgedanken: "Grundgedanke",
  gröoß: "groß",
  hauptstädtischen: "hauptstädtisch",
  horchen: "gehorchen",
  hülfreicher: "hülfreich",
  indess: "indes",
  jenseit: "jenseits",
  jüng: "jung",
  Kriegsalterthümern: "Kriegsalterthümer",
  Kriegstribune: "Kriegstribun",
  Kurze: "kurz",
  kürz: "kurz",
  Loose: "Loos",
  Maasse: "Maass",
  Magistrate: "Magistrat",
  magistratu: "magistratus",
  maiores: "maior",
  maiorve: "maior",
  mandirt: "mandiren",
  Militärtribune: "Militärtribun",
  minores: "minor",
  mochen: "mögen",
  Municipien: "Municipium",
  nachblieben: "nachbleiben",
  Nachtrage: "Nachtragen",
  Novellendichters: "Novellendichter",
  Oberfeldherrn: "Oberfeldherr",
  patricischen: "patricisch",
  Period: "Periode",
  Priesterthümer: "Priesterthum",
  Principats: "Principat",
  Privatalterthümern: "Privatalterthümer",
  Promagistrate: "Promagistrat",
  promagistratischen: "promagistratisch",
  prorogirt: "prorogiren",
  provinciae: "provincia",
  provocatione: "provocatio",
  publicum: "publicus",
  Quästore: "Quästor",
  rechtfertigender: "rechtfertigend",
  Rechtssystems: "Rechtssystem",
  siebzehnt: "siebzehnte",
  Sortition: "sortitio",
  Specialcompetenzen: "Specialcompetenz",
  Staatsalterthümern: "Staatsalterthümer",
  Stadtpräfecte: "Stadtpräfect",
  statthafen: "statthaft",
  Thalgründe: "Thalgrund",
  Thate: "That",
  tribunicischen: "tribunicisch",
  Umblicke: "Umblick",
  Unwerthe: "Unwerth",
  Unwill: "Unwille",
  Volkstribune: "Volkstribun",
  Vorhall: "Vorhalle",
  Wahlqualificationen: "Wahlqualification",
  Waldesrande: "Waldesrand",
  Werdeprocesses: "Werdeprocess",
  wöhnen: "gewöhnen",
  Zeil: "Zeile",
  zurücurufen: "zurückrufen",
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
 * The modern spelling of a folded 1876/1887 lemma, for dictionary lookup only (the reader shows the lemma as the
 * author spells it): Ue- Oe- Ae- → Ü- Ö- Ä-, th → t, c → k or z, -iren/-irung → -ieren/-ierung, -elung → -lung,
 * Litter- → Liter-, aass → ass (Maass → Maß). Undefined when the spelling is already modern.
 */
export function modernKey(key: string): string | undefined {
  const modern = key
    .replace(/^ue/u, "ü").replace(/^oe/u, "ö").replace(/^ae/u, "ä")
    .replace(/th/gu, "t")
    .replace(/c(?![hk])(?=[eiäy])/gu, "z")
    .replace(/c(?![hk])/gu, "k")
    .replace(/kk/gu, "k")
    .replace(/ir(en|end|ung|t|te|ten|ter|tes|bar)$/u, "ier$1")
    .replace(/elung$/u, "lung")
    .replace(/niss$/u, "nis")
    .replace(/(sä|gesa)mmt/gu, "$1mt")
    .replace(/litter/gu, "liter")
    .replace(/aass/gu, "ass");
  return modern === key ? undefined : modern;
}
