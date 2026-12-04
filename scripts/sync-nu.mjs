// Ambil teks dari Quran NU Online lalu simpan ke src/data/:
//   - https://quran.nu.or.id/tahlil → tahlil-nu.json (Arab + Latin)
//   - https://quran.nu.or.id/yasin  → yasin-nu.json  (Arab + Latin + terjemah Kemenag RI)
//   - https://quran.nu.or.id/doa    → doa-nu.json    (Arab + Latin + kredit; terjemah hanya bila dari Kemenag RI)
//
//   npm run sync:nu
//
// Terjemah bacaan tahlil milik NU Online sengaja TIDAK disalin; makna ringkasnya
// ditulis sendiri di src/data/tahlil.ts. Terjemah Yasin adalah terjemah resmi
// Kementerian Agama RI. Jalankan ulang bila NU memperbarui teksnya, lalu periksa
// diff sebelum commit.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/data");
const today = new Date().toISOString().slice(0, 10);

async function load(url) {
  const html = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (tahlil-sync)" } })).text();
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
  const resolve = (v) => strip(/^\$[0-9a-f]+$/.test(v) ? (refs[v.slice(1)] ?? "") : v);
  return { s, resolve };
}
const strip = (h) =>
  h.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const write = (file, data) => fs.writeFileSync(path.join(DATA, file), JSON.stringify(data, null, 2) + "\n");

// ---------------------------------------------------------------- Tahlil
{
  const SOURCE = "https://quran.nu.or.id/tahlil";
  const { s, resolve } = await load(SOURCE);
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
  if (!items.length) throw new Error("Tahlil: tidak ada bacaan yang terbaca — struktur halaman NU mungkin berubah.");
  if (!toggleSeen) console.warn("Peringatan: penanda mode Lengkap tidak ditemukan.");

  // Bagian khusus mode Lengkap: bacaan di antara penanda dan nomor 26 (istighfar) di sumber.
  const order = [...s.matchAll(/"tahlil-(\d+)",\{"verse"/g)].map((m) => Number(m[1]));
  const markerAt = order.indexOf(100);
  const ringkasEnd = order.slice(markerAt + 1).findIndex((n) => n === 26);
  const fullNums = new Set(order.slice(markerAt + 1, markerAt + 1 + ringkasEnd));
  for (const it of items) it.fullOnly = fullNums.has(it.number);
  for (const it of items) if (!it.ar) throw new Error(`Tahlil: teks Arab nomor ${it.number} kosong.`);

  write("tahlil-nu.json", { source: SOURCE, fetchedAt: today, items });
  console.log(`✓ Tahlil: ${items.length} bacaan (${fullNums.size} khusus mode Lengkap)`);
}

// ---------------------------------------------------------------- Yasin
{
  const SOURCE = "https://quran.nu.or.id/yasin";
  const { s, resolve } = await load(SOURCE);
  const at = s.indexOf('"verses":[');
  if (at < 0) throw new Error("Yasin: daftar ayat tidak ditemukan — struktur halaman NU mungkin berubah.");
  // Ambil larik JSON "verses" dengan menghitung kurung.
  let depth = 0, end = at + 9;
  for (let i = end; i < s.length; i++) {
    if (s[i] === '"') {
      for (i++; s[i] !== '"'; i++) if (s[i] === "\\") i++;
      continue;
    }
    if (s[i] === "[") depth++;
    else if (s[i] === "]" && --depth === 0) {
      end = i + 1;
      break;
    }
  }
  const verses = JSON.parse(s.slice(at + 9, end)).map((v) => ({
    number: v.number,
    ar: resolve(v.text),
    latin: resolve(v.transliteration),
    terjemah: resolve(v.translation_id),
  }));
  if (verses.length !== 83 || verses.some((v, i) => v.number !== i + 1 || !v.ar))
    throw new Error(`Yasin: diharapkan 83 ayat berurutan, didapat ${verses.length}.`);
  write("yasin-nu.json", { source: SOURCE, translation: "Kementerian Agama RI", fetchedAt: today, verses });
  console.log(`✓ Yasin: ${verses.length} ayat`);
}

// ---------------------------------------------------------------- Doa
{
  const BASE = "https://quran.nu.or.id/doa";
  const index = await load(BASE);
  const cats = [...new Set([...index.s.matchAll(/"\/doa\/([a-z0-9-]+)"/g)].map((m) => m[1]))];
  if (cats.length < 10) throw new Error(`Doa: hanya ${cats.length} kategori — struktur halaman NU mungkin berubah.`);

  const credits = (desc) => (desc.split(/\n-{3,}\n/)[1] || "").trim();
  const citation = (desc) => {
    const head = desc.split(/\n-{3,}\n/)[0].trim();
    // Hanya kalimat rujukan singkat ("Teks doa ini merujuk pada kitab …"), bukan uraian.
    const m = head.match(/^Teks doa ini[^\n]*?\.(?=\s|$)/);
    return m ? m[0] : "";
  };

  const categories = [];
  for (const slug of cats) {
    const { s, resolve } = await load(`${BASE}/${slug}`);
    const items = [];
    let from = 0;
    for (;;) {
      const i = s.indexOf(`"parent_slug":"${slug}"`, from);
      if (i < 0) break;
      const st = s.lastIndexOf('{"id":', s.lastIndexOf('"parent_id"', i));
      let depth = 0, end = st;
      for (let k = st; k < s.length; k++) {
        if (s[k] === '"') {
          for (k++; s[k] !== '"'; k++) if (s[k] === "\\") k++;
          continue;
        }
        if (s[k] === "{") depth++;
        else if (s[k] === "}" && --depth === 0) {
          end = k + 1;
          break;
        }
      }
      items.push(JSON.parse(s.slice(st, end)));
      from = end;
    }
    if (!items.length) throw new Error(`Doa: kategori ${slug} kosong.`);
    const doa = items
      .sort((a, b) => a.order - b.order)
      .map((it) => {
        const rawDesc = it.description ?? "";
        const cr = credits(rawDesc);
        const kemenag = /Terjemah: Al-Qur'an Kemenag RI/i.test(cr);
        return {
          slug: it.slug,
          name: it.name,
          citation: citation(rawDesc),
          credits: cr.split("\n").map((l) => l.trim()).filter(Boolean),
          parts: (it.content ?? [])
            .sort((a, b) => a.order - b.order)
            .map((c) =>
              c.type === 2
                ? { heading: resolve(c.arabic ?? "") }
                : {
                    ar: resolve(c.arabic ?? ""),
                    latin: resolve(c.transliteration ?? ""),
                    ...(kemenag && c.translate ? { terjemah: resolve(c.translate) } : {}),
                  },
            )
            .filter((p) => p.heading || p.ar),
        };
      });
    categories.push({ slug, name: items[0].parent_name, doa });
  }
  const total = categories.reduce((n, c) => n + c.doa.length, 0);
  write("doa-nu.json", { source: BASE, fetchedAt: today, categories });
  console.log(`✓ Doa: ${categories.length} kategori, ${total} doa`);
}
