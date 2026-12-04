// Surat Yasin: teks Arab, Latin (Quran NU Online) dan terjemah Kementerian Agama RI.
// Diperbarui lewat `npm run sync:tahlil` → src/data/yasin-nu.json.
import nu from "./yasin-nu.json";
import { RUKU, forFont } from "./arabic";
export { arabicDigits } from "./arabic";

export const YASIN_SOURCE = { name: "Quran NU Online", url: nu.source, translation: nu.translation };

export const YASIN_INFO = {
  number: 36,
  name: "Yāsīn",
  arabic: "يٰسۤ",
  place: "Makkiyah",
  verses: nu.verses.length,
  // Juz 23 dimulai dari ayat 28 (وَمَآ اَنْزَلْنَا عَلٰى قَوْمِهٖ).
  juzStarts: { 1: 22, 28: 23 } as Record<number, number>,
};

export const BASMALAH = "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ";
export const BASMALAH_LATIN = "Bismillâhir-raḫmânir-raḫîm";

export type Ayah = { number: number; ar: string; latin: string; terjemah: string; ruku: boolean };
export const YASIN: Ayah[] = nu.verses.map((v) => ({ ...v, ar: forFont(v.ar), ruku: v.ar.includes(RUKU) }));

