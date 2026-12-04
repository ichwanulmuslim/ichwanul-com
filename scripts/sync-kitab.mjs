// Sisir katalog kitab dari dua situs lalu simpan ke src/data/kitab-index.json:
//   - https://terjemahkitab.com/  (katalog per bidang di beranda; tiap kitab = satu halaman)
//   - https://www.alkhoirot.org/  (label "Kitab" via feed Blogger; ringkasan berisi
//     nama kitab, judul asal berhuruf Arab, pengarang, dan bidang)
//
//   npm run sync:kitab            (± 1,5 menit; membuka setiap halaman terjemahkitab.com)
//   KITAB_FAST=1 npm run sync:kitab
//
// Yang disimpan HANYA metadata katalog (judul, judul Arab, pengarang, bidang, tautan)
// dan hasil pemeriksaan tautan. Isi terjemah kedua situs adalah karya penerbit/penulisnya
// dan tidak disalin; pembaca diarahkan ke situs aslinya.
//
// Validasi yang dijalankan:
//   - tiap halaman terjemahkitab.com dibuka: status HTTP, ada tautan unduh PDF atau tidak,
//     dan apakah halamannya memuat teks Arab (bukan hanya terjemah);
//   - judul Arab alkhoirot dinormalisasi (bentuk presentasi → huruf dasar, tatwil, spasi);
//     nama orang yang tersasar ke kolom judul ditandai "perlu ditinjau".
//   Koreksi ejaan, nomor juz, dan judul Arab tambahan (kurasi manual) ada di
//   src/data/kitab-kurasi.ts dan diterapkan saat build.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/data/kitab-index.json");
const UA = { "User-Agent": "Mozilla/5.0 (ichwanul-kitab-index)" };
const today = new Date().toISOString().slice(0, 10);

const decode = (s) =>
  s
    .replace(/&#0?38;|&amp;/g, "&")
    .replace(/&#8217;|&#039;|&#39;|&rsquo;/g, "’")
    .replace(/&#8216;|&lsquo;/g, "‘")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
const clean = (s) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

async function get(url, tries = 3) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { headers: UA, redirect: "follow" });
      return { status: r.status, url: r.url, text: r.ok ? await r.text() : "" };
    } catch (e) {
      if (i + 1 >= tries) return { status: 0, url, text: "", error: String(e) };
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
}
async function pool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i], i);
      }
    }),
  );
  return out;
}

// ---------- terjemahkitab.com ----------
async function terjemahkitab() {
  const home = await get("https://terjemahkitab.com/");
  if (home.status !== 200) throw new Error(`terjemahkitab.com: HTTP ${home.status}`);
  // mulai dari tag <h2> bidang pertama (jangan memotong di tengah tag)
  const html = home.text.slice(home.text.lastIndexOf("<h2", home.text.indexOf("elementor-heading-title")));
  const tokens = [
    ...html.matchAll(
      /<h2 class="elementor-heading-title[^"]*">([\s\S]*?)<\/h2>|<a href="(https?:\/\/(?:www\.)?terjemahkitab\.com\/[^"]+)"[^>]*>[\s\S]*?elementor-icon-list-text">([\s\S]*?)<\/span>/g,
    ),
  ];
  let bidang = "";
  const rows = [];
  const seen = new Set();
  for (const t of tokens) {
    if (t[1]) {
      bidang = clean(t[1]);
      continue;
    }
    const url = t[2].replace(/^http:\/\//, "https://").replace("://www.", "://"); // sebagian tautan katalog masih http://
    if (!bidang || seen.has(url) || /\/(beli|profil|katalog)\/$/.test(url)) continue;
    seen.add(url);
    rows.push({ bidang, title: clean(t[3]).replace(/\s+-\s+/g, " — "), url });
  }
  console.log(`terjemahkitab.com: ${rows.length} judul dalam ${new Set(rows.map((r) => r.bidang)).size} bidang, memeriksa halaman…`);

  let done = 0;
  const checked = await pool(rows, 6, async (r) => {
    const res = await get(r.url);
    const main = res.text.match(/<article[\s\S]*?<\/article>/)?.[0] ?? res.text;
    const body = main.replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
    const arabic = (clean(body).match(/[ء-ي]/g) || []).length;
    const pdf = /href="https:\/\/terjemahkitab\.com\/download\/[^"]+"/.test(body);
    if (++done % 50 === 0) console.log(`  ${done}/${rows.length}`);
    return {
      ...r,
      status: res.status,
      moved: res.url !== r.url ? res.url : undefined,
      pdf,
      arabic: arabic >= 200, // memuat teks Arab yang berarti, bukan sekadar satu-dua kata
    };
  });

  // Gabungkan "X Juz 1…N" menjadi satu kitab berjilid.
  const books = new Map();
  for (const r of checked) {
    const m = r.title.match(/^(.*?)\s*(?:juz|jilid)\s*(\d+)\s*$/i);
    const base = (m ? m[1] : r.title).replace(/\s+/g, " ").trim();
    const id = `${r.bidang}|${base.toLowerCase()}`;
    const b = books.get(id) ?? { title: base, bidang: r.bidang, parts: [] };
    b.parts.push({ label: m ? `Juz ${m[2]}` : "", url: r.moved ?? r.url, status: r.status, pdf: r.pdf, arabic: r.arabic });
    books.set(id, b);
  }
  return { pages: checked.length, books: [...books.values()] };
}

// ---------- alkhoirot.org ----------
// Label kepala artikel alkhoirot beragam ("Judul asli kitab", "Pengarang kitab", "Genre"…).
const LABEL_RE =
  /\s*((?:Nama|Judul|Pengarang|Penulis|Penyusun|Penerjemah|Bidang|Lahir|Wafat|Etnis|Asal|Genre|Bahasa|Model|Jumlah|Jilid|Tempat)(?: [A-Za-z]+){0,4}(?: \/ [A-Za-z]+)?)\s*:/g;
function parseSummary(raw) {
  // Pisahkan setiap "Label:" ke barisnya sendiri; ringkasan Blogger sering menempelkannya.
  const t = decode(raw.replace(/<br\s*\/?>|<\/(p|div|li|h\d)>/gi, "\n").replace(/<[^>]+>/g, " "))
    // judul Arab yang terpotong baris (di dalam kurung) disambung kembali
    .replace(/([\u0600-\u06FF])[ \t]*\n\s*(?=[\u0600-\u06FF])/g, "$1 ")
    .replace(LABEL_RE, "\n$1:")
    .replace(/(Daftar [Ii]si|Biografi)(?![^\n]*:)/g, "\n$1")
    .replace(/[ \t]+/g, " ");
  const lines = t.split("\n").map((l) => l.trim()).filter(Boolean);
  const field = (re) => {
    const l = lines.find((x) => re.test(x));
    return l ? l.replace(re, "").trim().replace(/[,;]\s*$/, "") : undefined;
  };
  return {
    name: field(/^Nama kitab\s*:/i),
    asal: field(/^(?:Judul(?! lengkap)[^:]{0,30}|Nama (?:kitab )?(?:asal|asli)[^:]{0,20})\s*:/i) || field(/^Judul lengkap\s*:/i),
    author: field(/^(?:Pengarang|Penulis|Penyusun|Nama pengarang|Nama penulis|Nama penafsir)[^:]{0,20}:/i),
    bidang: field(/^(?:Bidang studi|Genre)\s*:/i),
  };
}
function arabicTitle(asal, name) {
  // Judul Arab diambil dari kolom "judul asal" atau, bila tak ada, dari kurung di nama kitab.
  const src = asal || name?.match(/\(([^)]*[\u0600-\u06FF][^)]*)\)/)?.[1] || (/[\u0600-\u06FF]/.test(name ?? "") ? name : "");
  if (!src) return { ar: "", note: "tanpa judul Arab" };
  const raw = src.normalize("NFKC"); // bentuk presentasi (ﻟﻠﺒﻨﻴﻦ) → huruf dasar
  const runs = raw.match(/[\u0600-\u06FF][\u0600-\u06FF\s\u200c\u200d،]*[\u0600-\u06FF]/g);
  if (!runs) return { ar: "", note: "tanpa judul Arab" };
  const ar = runs
    .sort((a, b) => b.length - a.length)[0]
    .replace(/[\u200c\u200d\u0640]/g, "") // ZWNJ/ZWJ/tatwil
    .replace(/\s+/g, " ")
    .trim();
  return { ar, note: raw !== src ? "bentuk huruf dinormalisasi" : "" };
}
// Nama orang (أبو … بن …) yang tersasar ke kolom judul.
const looksLikePerson = (ar) => (ar.match(/(^|\s)(بن|ابن|أبو|أبي|بنت)(\s|$)/g) || []).length >= 2;
async function alkhoirot() {
  const base = "https://www.alkhoirot.org/feeds/posts/summary/-/Kitab?alt=json";
  const entries = [];
  let total = Infinity;
  for (let start = 1; start <= total; ) {
    const r = await get(`${base}&max-results=150&start-index=${start}`);
    const feed = JSON.parse(r.text).feed;
    total = +feed["openSearch$totalResults"].$t;
    const page = feed.entry ?? [];
    if (!page.length) break;
    entries.push(...page);
    start += page.length;
  }
  console.log(`alkhoirot.org: ${entries.length} artikel berlabel Kitab, membaca kepala artikel…`);
  // Ringkasan feed terpotong ± 400 karakter: ambil kepala artikel lengkap dari halamannya.
  await pool(entries, 6, async (e) => {
    const url = e.link.find((l) => l.rel === "alternate")?.href;
    const r = url ? await get(url) : { text: "" };
    const i = r.text.search(/id=['"]konten['"]/);
    e.status = r.status;
    e.body = i >= 0 ? r.text.slice(i, i + 8000) : "";
  });
  return entries.map((e) => {
    const url = e.link.find((l) => l.rel === "alternate")?.href;
    const title = clean(e.title.$t);
    const s = parseSummary(e.body || e.summary?.$t || "");
    const name = (s.name || title).replace(/\s*\(.*$/, "").replace(/,.*$/, "").replace(/^Terjemah(an)?\s+(Kitab\s+)?/i, "").replace(/\s+/g, " ").trim();
    let { ar, note } = arabicTitle(s.asal, s.name);
    let arOk = Boolean(ar);
    if (ar && looksLikePerson(ar)) {
      arOk = false;
      note = "perlu ditinjau (tampak seperti nama orang)";
    }
    return {
      name,
      title,
      ar,
      arOk,
      note: note || undefined,
      author: s.author?.replace(/\s*\(.*$/, "").replace(/[,.;]\s*$/, "").replace(/^Imam Nawawi\..*/, "Imam Nawawi") || undefined,
      bidang: s.bidang,
      labels: (e.category ?? []).map((c) => c.term).filter((c) => !["Kitab", "Buku", "English", "Informasi"].includes(c)),
      url,
      status: e.status,
      published: e.published.$t.slice(0, 10),
    };
  });
}

// ---------- Jalankan ----------
// KITAB_FAST=1 memakai ulang hasil pemeriksaan terjemahkitab.com terakhir (hanya alkhoirot yang diambil ulang).
const prev = process.env.KITAB_FAST && fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : null;
const tk = prev ? { pages: prev.report.terjemahkitabPages, books: prev.terjemahkitab } : await terjemahkitab();
const ak = await alkhoirot();

// Pencocokan lintas situs dan kurasi judul Arab dilakukan saat build di src/data/kitab.ts.
const broken = tk.books.flatMap((b) => b.parts.filter((p) => p.status !== 200).map((p) => ({ title: b.title, ...p })));
const review = ak.filter((a) => a.ar && !a.arOk).map((a) => ({ name: a.name, ar: a.ar, note: a.note, url: a.url }));
const out = {
  synced: today,
  sources: {
    terjemahkitab: { name: "TerjemahKitab.com", url: "https://terjemahkitab.com/", publisher: "PT Pustaka Tarjamah Turats Arabi" },
    alkhoirot: { name: "Alkhoirot.org", url: "https://www.alkhoirot.org/" },
  },
  report: {
    terjemahkitabPages: tk.pages,
    terjemahkitabBooks: tk.books.length,
    terjemahkitabBroken: broken,
    terjemahkitabWithArabic: tk.books.filter((b) => b.parts.some((p) => p.arabic)).length,
    terjemahkitabWithPdf: tk.books.filter((b) => b.parts.some((p) => p.pdf)).length,
    alkhoirotPosts: ak.length,
    alkhoirotArabicOk: ak.filter((a) => a.arOk).length,
    alkhoirotArabicReview: review,
    alkhoirotNoArabic: ak.filter((a) => !a.ar).map((a) => a.name),
  },
  terjemahkitab: tk.books,
  alkhoirot: ak,
};
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
console.log(
  `✓ ${path.relative(process.cwd(), OUT)}: ${tk.books.length} kitab (${tk.pages} halaman) dari terjemahkitab.com, ${ak.length} dari alkhoirot.org`,
);
console.log(
  `  tautan rusak: ${broken.length} · judul Arab valid: ${out.report.alkhoirotArabicOk} · perlu ditinjau: ${review.length} · tanpa Arab: ${out.report.alkhoirotNoArabic.length}`,
);
