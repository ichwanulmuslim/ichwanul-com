// Ambil susunan bacaan tahlil dari Quran NU Online (https://quran.nu.or.id/tahlil)
// lalu simpan teks Arab + Latin ke src/data/tahlil-nu.json.
//
//   npm run sync:tahlil
//
// Terjemah milik NU Online sengaja TIDAK disalin; makna ringkas ditulis sendiri
// di src/data/tahlil.ts. Jalankan ulang bila NU memperbarui susunannya, lalu
// periksa diff sebelum commit.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = "https://quran.nu.or.id/tahlil";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/data/tahlil-nu.json");

const html = await (await fetch(SOURCE, { headers: { "User-Agent": "Mozilla/5.0 (tahlil-sync)" } })).text();

// Next.js menyimpan data halaman di potongan self.__next_f.push([1,"..."]).
const parts = [];
for (const m of html.matchAll(/self\.__next_f\.push\((\[[\s\S]*?\])\)<\/script>/g)) {
  try {
    const a = JSON.parse(m[1]);
    if (typeof a[1] === "string") parts.push(a[1]);
  } catch {}
}
const s = parts.join("");

// Teks panjang disimpan terpisah sebagai referensi "$x" → "x:T<hexlen>,<teks>".
const refs = {};
for (const m of s.matchAll(/(?:^|\n|(?<=[^0-9a-zA-Z$]))([0-9a-f]+):T([0-9a-f]+),/g)) {
  const start = m.index + m[0].length;
  refs[m[1]] = Buffer.from(s.slice(start)).subarray(0, parseInt(m[2], 16)).toString("utf8");
}
const strip = (h) =>
  h.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const resolve = (v) => strip(/^\$[0-9a-f]+$/.test(v) ? (refs[v.slice(1)] ?? "") : v);

const re =
  /"tahlil-(\d+)",\{"verse":(\{"id":\d+,"number":\d+,"text":"(?:[^"\\]|\\.)*","translation_id":"(?:[^"\\]|\\.)*","transliteration":"(?:[^"\\]|\\.)*"\})/g;
const items = [];
let toggleSeen = false;
for (const m of s.matchAll(re)) {
  const v = JSON.parse(m[2]);
  const ar = resolve(v.text);
  // Penanda "Tampilkan Tahlil Lengkap" memisahkan bagian yang hanya ada di mode Lengkap.
  if (!resolve(v.transliteration) && /Lengkap/.test(ar)) {
    toggleSeen = true;
    continue;
  }
  items.push({ number: v.number, ar, latin: resolve(v.transliteration), fullOnly: false });
}
if (!items.length) throw new Error("Tidak ada bacaan yang terbaca — struktur halaman NU mungkin berubah.");
if (!toggleSeen) console.warn("Peringatan: penanda mode Lengkap tidak ditemukan.");

// Bagian khusus mode Lengkap: nomor 15–25 (Al-Baqarah 284–286 s.d. hauqalah) di sumber.
// Ditandai dari posisi penanda di sumber, bukan ditebak.
const order = [...s.matchAll(/"tahlil-(\d+)",\{"verse"/g)].map((m) => Number(m[1]));
const markerAt = order.indexOf(100);
const ringkasEnd = order.slice(markerAt + 1).findIndex((n) => n === 26);
const fullNums = new Set(order.slice(markerAt + 1, markerAt + 1 + ringkasEnd));
for (const it of items) it.fullOnly = fullNums.has(it.number);

for (const it of items) {
  if (!it.ar || /^\$/.test(it.ar)) throw new Error(`Teks Arab nomor ${it.number} kosong.`);
}

fs.writeFileSync(
  OUT,
  JSON.stringify({ source: SOURCE, fetchedAt: new Date().toISOString().slice(0, 10), items }, null, 2) + "\n",
);
console.log(`✓ ${items.length} bacaan (${fullNums.size} khusus mode Lengkap) → ${path.relative(process.cwd(), OUT)}`);
