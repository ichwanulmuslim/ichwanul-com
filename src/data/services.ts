// Katalog layanan di bagian atas Home. Urutan = urutan tampil.
// Tambahkan layanan baru di sini; ikon dari src/components/AppIcon.astro.
import { DOA_CATEGORIES, DOA_TOTAL } from "./doa";
import { TAHLIL } from "./tahlil";
import { YASIN } from "./yasin";
import { KITAB_STATS } from "./kitab";

export type Service = {
  id: string;
  title: string;
  arabic?: string;
  text: string;
  href: string;
  icon: string;
  tone: "lapis" | "emerald" | "saffron" | "rubric" | "violet" | "teal" | "night" | "gold" | "rose";
  group: "harian" | "majelis" | "belajar";
  meta: string;
  badge?: string;
  external?: boolean;
};

export const SERVICE_GROUPS = [
  { id: "harian", label: "Ibadah harian" },
  { id: "majelis", label: "Majelis & doa bersama" },
  { id: "belajar", label: "Baca & pelajari" },
] as const;

export const SERVICES: Service[] = [
  {
    id: "jadwal",
    title: "Jadwal Salat",
    arabic: "مواقيت الصلاة",
    text: "Waktu salat 42 kota atau lokasi Anda, dengan hitung mundur ke waktu berikutnya.",
    href: "/#daily",
    icon: "mosque",
    tone: "lapis",
    group: "harian",
    meta: "Kemenag RI · luring",
  },
  {
    id: "doa",
    title: "Kumpulan Doa",
    arabic: "الأدعية",
    text: "Doa harian, shalat, perjalanan, rezeki, hingga haji — Arab dan Latin.",
    href: "/doa/",
    icon: "hands",
    tone: "saffron",
    group: "harian",
    meta: `${DOA_TOTAL} doa · ${DOA_CATEGORIES.length} kategori`,
  },
  {
    id: "tasbih",
    title: "Tasbih Digital",
    arabic: "السبحة",
    text: "Hitung dzikir dengan getar di setiap 33 dan rekap harian.",
    href: "/tahlilan/tasbih/",
    icon: "beads",
    tone: "teal",
    group: "harian",
    meta: "8 dzikir · tanpa internet",
  },
  {
    id: "yasin",
    title: "Surat Yasin",
    arabic: "يٰسۤ",
    text: "83 ayat dengan Latin dan terjemah Kemenag, lanjutkan dari ayat terakhir.",
    href: "/tahlilan/yasin/",
    icon: "yasin",
    tone: "violet",
    group: "majelis",
    meta: `${YASIN.length} ayat · mode majelis`,
  },
  {
    id: "tahlil",
    title: "Bacaan Tahlil",
    arabic: "التهليل",
    text: "Susunan NU lengkap dan ringkas, dengan nama almarhum dan penghitung bacaan.",
    href: "/tahlilan/",
    icon: "star8",
    tone: "emerald",
    group: "majelis",
    meta: `${TAHLIL.length} bacaan · mode majelis`,
  },
  {
    id: "peringatan",
    title: "Hari Peringatan",
    arabic: "الذكرى",
    text: "Hari ke-3, 7, 40, 100, 1000, dan haul — Hijriah dan pasaran Jawa.",
    href: "/tahlilan/peringatan/",
    icon: "calendar",
    tone: "rubric",
    group: "majelis",
    meta: "Simpan ke kalender",
  },
  {
    id: "quran",
    title: "Baca Al-Qur’an",
    arabic: "القرآن",
    text: "Mushaf, terjemah, dan tafsir lengkap di Quran NU Online.",
    href: "https://quran.nu.or.id/",
    icon: "quran",
    tone: "night",
    group: "belajar",
    meta: "quran.nu.or.id",
    external: true,
  },
  {
    id: "kitab",
    title: "Kitab Kuning Digital",
    arabic: "المكتبة",
    text: "Indeks kitab tafsir, hadits, fiqih, hingga tasawuf, dengan judul Arab dan tautan terjemahnya.",
    href: "/kitab/",
    icon: "book",
    tone: "saffron",
    group: "belajar",
    meta: `${KITAB_STATS.total} kitab · 2 sumber`,
    badge: "Baru",
  },
  {
    id: "panduan",
    title: "Panduan Ibadah",
    arabic: "الإرشاد",
    text: "Wudhu, salat, puasa, zakat, dan wirid dari artikel NU Online.",
    href: "/#ibadah",
    icon: "guide",
    tone: "gold",
    group: "belajar",
    meta: "5 panduan pilihan",
  },
];
