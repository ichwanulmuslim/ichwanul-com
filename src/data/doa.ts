// Kumpulan doa dari Quran NU Online (src/data/doa-nu.json, `npm run sync:nu`).
// Disimpan: teks Arab, Latin, rujukan kitab, dan kredit penyalin/penerjemah NU Online.
// Terjemah hanya disertakan bila bersumber dari Al-Qur'an Kemenag RI; selebihnya
// pembaca diarahkan ke halaman doa di NU Online.
import nu from "./doa-nu.json";
import { forFont } from "./arabic";

export const DOA_SOURCE = { name: "Quran NU Online", url: nu.source, fetchedAt: nu.fetchedAt };

// Ikon & ringkasan kategori ditulis sendiri.
const CATEGORY_META: Record<string, { icon: string; tone: string; blurb: string }> = {
  "doa-keseharian": { icon: "sun", tone: "saffron", blurb: "Masuk–keluar rumah, makan, tidur, masjid, hujan, hingga pakaian baru." },
  "doa-shalat": { icon: "mosque", tone: "lapis", blurb: "Iftitah hingga tahiyat, qunut, sujud sahwi, dan doa usai shalat fardhu & sunnah." },
  "doa-wudhu": { icon: "drop", tone: "teal", blurb: "Niat, doa di setiap basuhan, dan doa sesudah wudhu." },
  "doa-ilmu": { icon: "cap", tone: "violet", blurb: "Berangkat belajar, mudah hafal, menjawab ujian, mendoakan guru." },
  "doa-baca-al-quran": { icon: "quran", tone: "emerald", blurb: "Khataman, usai Ayat Kursi, Yasin, Al-Kahfi, Al-Waqi‘ah, Al-Mulk." },
  "doa-rezeki": { icon: "wheat", tone: "gold", blurb: "Berangkat kerja, rezeki mudah, terhindar dari utang dan harta haram." },
  "doa-kesehatan": { icon: "heart", tone: "rubric", blurb: "Kesembuhan, menjenguk orang sakit, terhindar dari wabah dan ‘ain." },
  "doa-perjalanan": { icon: "compass", tone: "lapis", blurb: "Naik kendaraan, berlayar, singgah di jalan, mengantar yang bepergian." },
  "doa-pernikahan-rumah-tangga": { icon: "rings", tone: "rose", blurb: "Jodoh, khutbah & ijab qabul, pengantin baru, rumah tangga berkah." },
  "doa-hamil-dan-persalinan": { icon: "baby", tone: "rose", blurb: "Mohon keturunan, usia kandungan 4 & 7 bulan, persalinan, bayi lahir." },
  "doa-kematian": { icon: "lantern", tone: "night", blurb: "Takziah, ziarah kubur, talqin, dan doa untuk jenazah." },
  "doa-tolak-bala": { icon: "shield", tone: "emerald", blurb: "Musibah, bencana, gempa, petir, banjir, galau, dan kezaliman." },
  "doa-waktu-tertentu": { icon: "moon", tone: "violet", blurb: "Akhir & awal tahun, Asyura, Rajab, Nisfu Sya‘ban, Ramadhan, hari raya." },
  "doa-kualitas-diri": { icon: "spark", tone: "saffron", blurb: "Akhlak mulia, istiqamah, meredam marah & malas, husnul khatimah." },
  "doa-para-nabi-di-al-quran": { icon: "scroll", tone: "gold", blurb: "Doa Nabi Adam hingga Nabi Muhammad dari ayat Al-Qur’an." },
  "doa-haji-umrah": { icon: "kaaba", tone: "night", blurb: "Berangkat, ihram, talbiyah, tawaf, sa‘i, wukuf, hingga pulang haji." },
};

export type DoaPart = { heading?: string; ar?: string; latin?: string; terjemah?: string };
export type Doa = { slug: string; name: string; citation: string; credits: string[]; parts: DoaPart[]; nuUrl: string };
export type DoaCategory = {
  slug: string;
  name: string;
  icon: string;
  tone: string;
  blurb: string;
  doa: Doa[];
};

export const DOA_CATEGORIES: DoaCategory[] = nu.categories.map((c) => {
  const meta = CATEGORY_META[c.slug] ?? { icon: "hands", tone: "emerald", blurb: "" };
  return {
    slug: c.slug,
    name: c.name.replace(/^Doa para Nabi/, "Doa Para Nabi").replace("Al-Quran", "Al-Qur’an"),
    ...meta,
    doa: c.doa.map((d) => ({
      ...d,
      name: d.name.replace(/\s+/g, " ").trim(),
      nuUrl: `${nu.source}/${c.slug}/${d.slug}`,
      parts: d.parts.map((p: DoaPart) => (p.ar ? { ...p, ar: forFont(p.ar) } : p)),
    })),
  };
});

export const DOA_TOTAL = DOA_CATEGORIES.reduce((n, c) => n + c.doa.length, 0);
export const doaUrl = (c: { slug: string }, d?: { slug: string }) => `/doa/${c.slug}/${d ? `#${d.slug}` : ""}`;
