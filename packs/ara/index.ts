import type { LanguagePack } from "../../src/lang/types";
import { DICTIONARIES } from "./dictionaries";
import { describeMorph } from "./morph";
import { joinVocalizedArabic, vocalizedArabicToLatin } from "./script";
import { fold, searchKey } from "./spelling";

export const pack: LanguagePack = {
  code: "ar",
  name: "Classical Arabic",
  dir: "rtl",
  fold,
  searchKey,
  describeMorph,
  dictionaries: DICTIONARIES,
  readingAid: {
    label: "Reading",
    modes: [
      { id: "off", label: "Plain" },
      { id: "vowels", label: "Vowels", note: "Shown where vocalized" },
      { id: "translit", label: "Translit", note: "Shown where vocalized" },
    ],
    vocalize: joinVocalizedArabic,
    transliterate: vocalizedArabicToLatin,
  },
};
