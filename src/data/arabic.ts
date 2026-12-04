// Teks NU Online memakai beberapa tanda mushaf Kemenag yang belum punya glyph di font
// Amiri (tampil sebagai kotak kosong). Diganti padanan yang tersedia tanpa mengubah bacaan.
// Cakupan glyph diperiksa terhadap cmap Amiri; lihat README bila menambah sumber baru.
export const RUKU = "ࣖ"; // tanda ruku' (ع kecil) — bukan bacaan, ditampilkan terpisah

export const forFont = (s: string) =>
  s
    .replaceAll("ࣝ", "ۜ") // tanda saktah → saktah mushaf Utsmani (ۜ)
    .replaceAll("\u{10EFB}", "ۨ") // nun washal kecil di bawah alif → nun kecil (ۨ)
    .replaceAll("ࣙ", "ۨ") // nun washal kecil berkasrah → nun kecil (ۨ)
    .replaceAll(RUKU, "")
    .trim();

export const arabicDigits = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
