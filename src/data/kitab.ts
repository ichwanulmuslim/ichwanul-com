// Indeks kitab gabungan untuk /kitab/: katalog terjemahkitab.com + rekap alkhoirot.org.
// Data mentah: kitab-index.json (npm run sync:kitab). Kurasi: kitab-kurasi.ts.
import raw from "./kitab-index.json";
import { forFont } from "./arabic";
import { AR_TITLES, EXCLUDE, FIXES, JUZ_AR, ORTHO, normTitle } from "./kitab-kurasi";

export type BidangId = "aqidah" | "tafsir" | "hadits" | "fiqih" | "bahasa" | "sirah" | "dzikir" | "tasawuf" | "lain";
type Tone = "lapis" | "emerald" | "saffron" | "rubric" | "violet" | "teal" | "night" | "gold" | "rose";

export const BIDANG: { id: BidangId; name: string; icon: string; tone: Tone }[] = [
  { id: "aqidah", name: "Aqidah & Filsafat", icon: "star8", tone: "violet" },
  { id: "tafsir", name: "Tafsir & Ulumul Qur’an", icon: "quran", tone: "emerald" },
  { id: "hadits", name: "Hadits & Ulumul Hadits", icon: "scroll", tone: "gold" },
  { id: "fiqih", name: "Fiqih & Ushul Fiqih", icon: "mosque", tone: "lapis" },
  { id: "bahasa", name: "Nahwu, Sharaf & Balaghah", icon: "cap", tone: "teal" },
  { id: "sirah", name: "Tarikh, Sirah & Maulid", icon: "lantern", tone: "rubric" },
  { id: "dzikir", name: "Dzikir & Shalawat", icon: "beads", tone: "saffron" },
  { id: "tasawuf", name: "Tasawuf & Akhlak", icon: "heart", tone: "rose" },
  { id: "lain", name: "Ragam", icon: "spark", tone: "night" },
];

export type KitabSource = {
  site: "tk" | "ak";
  url: string;
  label?: string;
  pdf?: boolean;
  arabic?: boolean;
};
export type Kitab = {
  id: string;
  name: string;
  ar?: string;
  arSrc?: "sumber" | "koreksi" | "kurasi";
  author?: string;
  bidang: BidangId;
  juz: number;
  sources: KitabSource[];
};
export type Koreksi = { name: string; url: string; before?: string; after?: string; note: string };

type TkPart = { label: string; url: string; status: number; pdf: boolean; arabic: boolean };
type TkBook = { title: string; bidang: string; parts: TkPart[] };
type AkPost = {
  name: string;
  title: string;
  ar: string;
  arOk: boolean;
  note?: string;
  author?: string;
  bidang?: string;
  labels: string[];
  url: string;
  status?: number;
  published: string;
};
const data = raw as unknown as {
  synced: string;
  sources: Record<"terjemahkitab" | "alkhoirot", { name: string; url: string; publisher?: string }>;
  report: { terjemahkitabPages: number; terjemahkitabBroken: unknown[] };
  terjemahkitab: TkBook[];
  alkhoirot: AkPost[];
};

export const KITAB_SOURCES = data.sources;
export const KITAB_SYNCED = data.synced;

// ---------- Bantu ----------
const TK_BIDANG: Record<string, BidangId> = {
  "Aqidah & Filsafat": "aqidah",
  Tafsir: "tafsir",
  "Ulumul Quran": "tafsir",
  "Ulumul Hadist": "hadits",
  Hadits: "hadits",
  "Ushul Fiqih & Kaidah Fiqiyah": "fiqih",
  Fiqih: "fiqih",
  "Nahwu Shorof": "bahasa",
  Balaghoh: "bahasa",
  Lughoh: "bahasa",
  Tarikh: "sirah",
  "Siroh & Syama'il": "sirah",
  Adzkar: "dzikir",
  "Tasawwuf & Akhlak": "tasawuf",
  "Anwa'": "lain",
};
function akBidang(p: AkPost): BidangId {
  const n = p.name;
  if (/maulid|burdah|barzanji|simtud|diba/i.test(n)) return "sirah";
  if (/ratib|hizib|shalawat|sholawat|wirid|dzikir/i.test(n)) return "dzikir";
  if (/\bhadi(t)?s\b|sunan|musnad|shahih|sahih|bukhari|muslim/i.test(n) && !/tafsir/i.test(n)) return "hadits";
  const L = new Set(p.labels);
  if (L.has("Tafsir") || L.has("Quran") || L.has("Tajwid") || L.has("Al-Baqarah")) return "tafsir";
  if (L.has("Hadits")) return "hadits";
  if (L.has("Aqidah") || L.has("Tauhid") || L.has("Filsafat")) return "aqidah";
  if (L.has("Nahwu") || L.has("Sharaf") || L.has("Bahasa Arab")) return "bahasa";
  if (L.has("Fiqih") || L.has("Fatwa")) return "fiqih";
  if (L.has("Sejarah")) return "sirah";
  if (L.has("Tasawuf") || L.has("Akhlak")) return "tasawuf";
  return "lain";
}
// Bandingkan judul Arab tanpa harakat & variasi alif/ya/ta marbuthah.
const arKey = (s: string) =>
  s
    .replace(/[ً-ٰٟۖ-ۭ]/g, "") // harakat & tanda mushaf
    .replace(/^(متن|كتاب|منظومة|المقدمة(?= الجزرية))\s+/, "") // sebelum ة → ه
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
const isArabic = (s: string) => /^[؀-ۿ\s،]+$/.test(s) && (s.match(/[ء-ي]/g) || []).length >= 2;
const juzOf = (s: string) => Number(s.match(/\b(?:juz|jilid)\s*(\d+)/i)?.[1] ?? 0);
const stripJuz = (s: string) => s.replace(/\s*\b(?:juz|jilid)\s*\d+\s*$/i, "").trim();
const slug = (s: string) => normTitle(s).replace(/\s+/g, "-").slice(0, 60);
const lookup = (title: string) => AR_TITLES.get(normTitle(title)) ?? AR_TITLES.get(normTitle(stripJuz(title)));

export const KOREKSI: Koreksi[] = [];

// ---------- terjemahkitab.com ----------
const byId = new Map<string, Kitab>();
for (const b of data.terjemahkitab) {
  const ar = lookup(b.title);
  const k: Kitab = {
    id: slug(b.title),
    name: b.title.replace(/^Terjemah\s+/i, ""),
    ar,
    arSrc: ar ? "kurasi" : undefined,
    bidang: TK_BIDANG[b.bidang] ?? "lain",
    juz: b.parts.filter((p) => p.label).length,
    sources: b.parts
      .filter((p) => p.status === 200)
      .map((p) => ({ site: "tk" as const, url: p.url, label: p.label || undefined, pdf: p.pdf, arabic: p.arabic })),
  };
  let id = k.id;
  for (let i = 2; byId.has(id); i++) id = `${k.id}-${i}`;
  k.id = id;
  byId.set(id, k);
}
const tkByName = new Map<string, Kitab>();
const tkByAr = new Map<string, Kitab[]>();
for (const k of byId.values()) {
  tkByName.set(normTitle(k.name), k);
  if (k.ar) tkByAr.set(arKey(k.ar), [...(tkByAr.get(arKey(k.ar)) ?? []), k]);
}

// ---------- alkhoirot.org ----------
const akByName = new Map<string, Kitab>();
for (const p of data.alkhoirot) {
  if (p.status && p.status !== 200) continue;
  if (EXCLUDE.some((re) => re.test(p.name) || re.test(p.title))) continue;
  // Artikel bab-bab Al-Mustashfa ("Kutub Kedua: …") digabung ke kitab induknya.
  // Nama yang terpotong jadi satu kata ("Sunan", "Fiqih") diganti judul artikelnya.
  const named = p.name.trim().split(/\s+/).length > 1 ? p.name : p.title.replace(/^Terje?mah(an)?\s+(Kitab\s+)?/i, "");
  const name = /^kutub\s/i.test(p.name)
    ? "Al-Mustashfa"
    : named
        .replace(/^Terjamah\s+(Kitab\s+)?/i, "")
        .replace(/\s+karya\s+.*$/i, "")
        .replace(/\s+(min Ilm al-Ushul)$/i, "")
        .trim();
  const fix = Object.entries(FIXES).find(([k]) => p.url.includes(k))?.[1];

  // Judul Arab: sumber (bila lolos validasi) → koreksi ejaan/juz → kurasi.
  let ar: string | undefined;
  let arSrc: Kitab["arSrc"];
  if (fix?.ar) {
    ar = fix.ar;
    arSrc = "koreksi";
    KOREKSI.push({ name, url: p.url, before: p.ar || undefined, after: fix.ar, note: fix.note });
  } else if (p.ar && p.arOk && isArabic(p.ar)) {
    let fixed = p.ar;
    for (const [re, to] of ORTHO) fixed = fixed.replace(re, to);
    const n = juzOf(name);
    const m = fixed.match(/الجزء\s+(\S+)/);
    if (n && m && JUZ_AR[n] && m[1] !== JUZ_AR[n]) fixed = fixed.replace(m[0], `الجزء ${JUZ_AR[n]}`);
    ar = fixed;
    arSrc = fixed === p.ar ? "sumber" : "koreksi";
    if (fixed !== p.ar)
      KOREKSI.push({
        name,
        url: p.url,
        before: p.ar,
        after: fixed,
        note: m && n && m[1] !== JUZ_AR[n] ? `Nomor juz di judul Arab tidak sesuai (Juz ${n}).` : "Ejaan Arab dibakukan.",
      });
  } else {
    ar = lookup(name);
    arSrc = ar ? "kurasi" : undefined;
  }
  if (fix?.author) KOREKSI.push({ name, url: p.url, note: fix.note, after: fix.author });
  const author = fix?.author ?? p.author?.replace(/\s*-\s*\[.*$/, "").replace(/\)+$/, "").trim();

  const juz = juzOf(name);
  const src: KitabSource = { site: "ak", url: p.url, label: juz ? `Juz ${juz}` : undefined };

  // Cocokkan ke kitab terjemahkitab: nama sama, atau judul Arab sama dan unik.
  const base = stripJuz(name);
  // judul Arab sama, atau salah satunya awalan dari yang lain (≥ 2 kata), dan hanya satu kandidat
  const ak = ar ? arKey(ar.replace(/\s*الجزء\s+\S+.*$/, "")) : "";
  const hits = ak
    ? (tkByAr.get(ak) ??
      [...tkByAr.entries()]
        .filter(([t]) => {
          const [short, long] = t.length < ak.length ? [t, ak] : [ak, t];
          return short.includes(" ") && long.startsWith(short + " ");
        })
        .flatMap(([, v]) => v))
    : undefined;
  const tk = tkByName.get(normTitle(base)) ?? (hits?.length === 1 ? hits[0] : undefined);
  if (tk) {
    tk.sources.push(src);
    if (!tk.author && author) tk.author = author;
    // judul Arab dari sumber/koreksi lebih diutamakan daripada kurasi (kecuali judul per juz)
    if (ar && !juz && (tk.arSrc === "kurasi" || !tk.ar) && arSrc !== "kurasi") {
      tk.ar = ar;
      tk.arSrc = arSrc;
    }
    continue;
  }
  const key = normTitle(base);
  const same = akByName.get(key);
  if (same) {
    if (!same.sources.some((s) => s.url === src.url)) same.sources.push(src);
    if (juz) same.juz = Math.max(same.juz, juz);
    continue;
  }
  const k: Kitab = {
    id: `ak-${slug(base)}`,
    name: base,
    ar: ar && juz ? ar.replace(/\s*الجزء\s+\S+.*$/, "") : ar,
    arSrc,
    author,
    bidang: akBidang(p),
    juz,
    sources: [src],
  };
  akByName.set(key, k);
}

const collator = new Intl.Collator("id", { sensitivity: "base" });
const sortName = (s: string) => s.replace(/^(al|an|ar|as|at|ad|adz|asy|az|ats)[-\s]/i, "");
export const KITAB: Kitab[] = [...byId.values(), ...akByName.values()]
  .map((k) => ({
    ...k,
    ar: k.ar ? forFont(k.ar) : undefined,
    sources: k.sources.sort((a, b) => (a.site === b.site ? juzOf(a.label ?? "") - juzOf(b.label ?? "") : a.site === "tk" ? -1 : 1)),
  }))
  .sort((a, b) => collator.compare(sortName(a.name), sortName(b.name)));

export const KITAB_STATS = (() => {
  const tk = KITAB.filter((k) => k.sources.some((s) => s.site === "tk"));
  const ak = KITAB.filter((k) => k.sources.some((s) => s.site === "ak"));
  return {
    total: KITAB.length,
    tk: tk.length,
    ak: ak.length,
    both: KITAB.filter((k) => k.sources.some((s) => s.site === "tk") && k.sources.some((s) => s.site === "ak")).length,
    akPosts: data.alkhoirot.length,
    tkPages: data.report.terjemahkitabPages,
    tkBroken: data.report.terjemahkitabBroken.length,
    pdf: KITAB.filter((k) => k.sources.some((s) => s.pdf)).length,
    withAr: KITAB.filter((k) => k.ar).length,
    arSumber: KITAB.filter((k) => k.arSrc === "sumber").length,
    arKoreksi: KITAB.filter((k) => k.arSrc === "koreksi").length,
    arKurasi: KITAB.filter((k) => k.arSrc === "kurasi").length,
    perBidang: BIDANG.map((b) => ({
      ...b,
      total: KITAB.filter((k) => k.bidang === b.id).length,
      tk: tk.filter((k) => k.bidang === b.id).length,
      ak: ak.filter((k) => k.bidang === b.id).length,
    })),
  };
})();
