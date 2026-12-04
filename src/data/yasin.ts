// Surat Yasin: teks Arab, Latin (Quran NU Online) dan terjemah Kementerian Agama RI.
// Diperbarui lewat `npm run sync:tahlil` → src/data/yasin-nu.json.
import nu from "./yasin-nu.json";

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

// Teks NU memakai beberapa tanda mushaf Kemenag yang belum punya glyph di font Amiri
// (tampil sebagai kotak kosong). Diganti padanan yang tersedia tanpa mengubah bacaan:
//   U+08DD tanda saktah (ayat 52)            → U+06DC tanda saktah mushaf Utsmani (ۜ)
//   U+10EFB nun washal kecil di bawah alif (80) → U+06E8 nun kecil (ۨ), tampil di atas
//   U+08D6 tanda ruku' (ع kecil, bukan bacaan) → dibuang dari teks, ditampilkan sebagai lencana
const RUKU = "\u08D6";
const forFont = (s: string) =>
  s.replaceAll("\u08DD", "\u06DC").replaceAll("\u{10EFB}", "\u06E8").replaceAll(RUKU, "").trim();

export type Ayah = { number: number; ar: string; latin: string; terjemah: string; ruku: boolean };
export const YASIN: Ayah[] = nu.verses.map((v) => ({ ...v, ar: forFont(v.ar), ruku: v.ar.includes(RUKU) }));

export const arabicDigits = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
