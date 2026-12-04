// Data situs yang sering diubah. Edit di sini, bukan di komponen.

export const SITE = {
  name: "ichwanul",
  url: "https://ichwanul.com",
  title: "ichwanul — Software, systems & meaningful work",
  description:
    "Portofolio pengembangan software, arsitektur sistem, integrasi API, dan aplikasi Android Kitab Kuning Digital.",
  locale: "id_ID",
  author: "Ichwanul",
  themeLight: "#fbf6ea",
  themeDark: "#0f1226",
  instagram: "https://www.instagram.com/ichwanul/",
  blog: "https://blog.ichwanul.com",
};

const WA_NUMBER = "6287878697644";
export const wa = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA_GENERAL = wa(
  "Halo Ichwanul, saya datang dari ichwanul.com dan ingin berkonsultasi. Boleh saya ceritakan kebutuhan saya?",
);

export const NAV = [
  { href: "/#work", label: "Proyek" },
  { href: "/projects/", label: "Semua proyek" },
  { href: "/#daily", label: "Jadwal salat" },
  { href: "https://quran.nu.or.id/", label: "Baca Al-Qur’an", external: true },
  { href: "/#ibadah", label: "Panduan ibadah" },
  { href: "/doa/", label: "Kumpulan doa" },
  { href: "/tahlilan/", label: "Tahlilan" },
  { href: SITE.blog, label: "Tulisan", external: true },
  { href: "/#konsultasi", label: "Konsultasi" },
];

export const KKD_APPS = [
  {
    title: "Ihya’ Ulumudin",
    monogram: "إحياء",
    href: "https://play.google.com/store/apps/details?id=id.kitabkuning.ihya.ulumiddin",
  },
  {
    title: "Riyadhus Sholihin",
    monogram: "رياض",
    href: "https://play.google.com/store/apps/details?id=id.kitabkuning.riyadhus.sholihin",
  },
  {
    title: "RawinDroid",
    monogram: "مولد",
    href: "https://play.google.com/store/apps/details?id=id.kitabkuning.rawiandroid",
  },
];
export const KKD_CATALOG =
  "https://play.google.com/store/apps/dev?id=9023573855525788514&hl=id";

export const FOCUS = [
  {
    title: "Software Engineering",
    text: "Kode yang terstruktur, pengujian yang terarah, dan fondasi aplikasi yang mudah dikembangkan.",
    tags: ["Maintainability", "Quality"],
  },
  {
    title: "System Architecture",
    text: "Batas sistem yang jelas, keputusan desain yang terdokumentasi, dan ruang untuk evolusi.",
    tags: ["System design", "Scalability"],
  },
  {
    title: "API Integration",
    text: "Kontrak antarmuka, aliran data, dan penanganan kegagalan sebagai bagian dari desain integrasi.",
    tags: ["API contracts", "Reliability"],
  },
  {
    title: "Interoperability",
    text: "Pertukaran data lintas sistem dengan perhatian pada standar, konsistensi, dan konteks.",
    tags: ["Data exchange", "Standards"],
  },
];

export const GUIDES = [
  {
    category: "Bersuci",
    title: "Memahami Tata Cara Berwudhu",
    text: "Pelajari urutan dan ketentuan berwudhu.",
    href: "https://islam.nu.or.id/thaharah/memahami-tata-cara-berwudhu-bpMEl",
  },
  {
    category: "Salat",
    title: "Panduan Shalat: Syarat Wajib, Syarat Sah, dan Rukunnya",
    text: "Kenali syarat dan rukun dalam pelaksanaan salat.",
    href: "https://islam.nu.or.id/shalat/panduan-shalat-syarat-wajib-syarat-sah-%20dan-rukunnya-zRWzc",
  },
  {
    category: "Puasa",
    title: "Panduan Lengkap Puasa Ramadhan: Dalil, Tata Cara, dan Ketentuannya",
    text: "Baca panduan dasar untuk menjalankan puasa Ramadhan.",
    href: "https://islam.nu.or.id/ramadhan/panduan-lengkap-puasa-ramadhan-dalil-tata-cara-dan-ketentuannya-y9BJv",
  },
  {
    category: "Zakat",
    title: "Tuntunan Praktis Zakat Fitrah",
    text: "Pahami ketentuan dan pelaksanaan zakat fitrah.",
    href: "https://islam.nu.or.id/zakat/tuntunan-praktis-zakat-fitrah-jWpVw",
  },
  {
    category: "Zikir & doa",
    title: "Susunan Bacaan Wirid Sesudah Shalat Lima Waktu",
    text: "Temukan rangkaian bacaan wirid setelah salat.",
    href: "https://islam.nu.or.id/shalat/susunan-bacaan-wirid-sesudah-shalat-lima-waktu-aLgk4",
  },
];

export const CONSULTATIONS = [
  {
    category: "SOFTWARE ENGINEERING",
    title: "Website & aplikasi",
    text: "Ceritakan ide produk, kebutuhan fitur, atau aplikasi yang ingin dikembangkan.",
    message:
      "Halo Ichwanul, saya datang dari ichwanul.com dan ingin berdiskusi tentang pengembangan website atau aplikasi.\n\nGambaran proyek:\nFitur yang dibutuhkan:\nTarget waktu:\n\nApakah kita bisa mendiskusikan kebutuhan ini?",
  },
  {
    category: "SYSTEM ARCHITECTURE",
    title: "Arsitektur sistem",
    text: "Diskusikan struktur aplikasi, hubungan antarlayanan, dan arah pengembangan sistem.",
    message:
      "Halo Ichwanul, saya ingin berkonsultasi tentang arsitektur sistem melalui ichwanul.com.\n\nSistem yang sedang digunakan atau direncanakan:\nTantangan utama:\nTujuan pengembangan:\n\nSaya ingin mendiskusikan pendekatan yang sesuai.",
  },
  {
    category: "INTEGRATION & INTEROPERABILITY",
    title: "Integrasi API & data",
    text: "Mulai percakapan tentang menghubungkan layanan dan pertukaran data antarsistem.",
    message:
      "Halo Ichwanul, saya menemukan ichwanul.com dan ingin berdiskusi mengenai integrasi API serta pertukaran data.\n\nSistem yang ingin dihubungkan:\nAlur data yang dibutuhkan:\nKendala saat ini:\n\nApakah kebutuhan ini bisa kita diskusikan?",
  },
  {
    category: "MOBILE DEVELOPMENT",
    title: "Pengembangan Android",
    text: "Bahas ide aplikasi Android, alur pengguna, dan kebutuhan pengembangannya.",
    message:
      "Halo Ichwanul, saya ingin berdiskusi tentang pengembangan aplikasi Android. Saya menghubungi melalui ichwanul.com.\n\nIde atau aplikasi yang sudah ada:\nPengguna yang dituju:\nFitur utama:\n\nSaya ingin membahas kemungkinan pengembangannya.",
  },
  {
    category: "DIGITAL PUBLISHING",
    title: "Digitalisasi kitab & konten",
    text: "Bicarakan ide menghadirkan kitab atau materi pembelajaran dalam bentuk digital.",
    message:
      "Assalamu’alaikum Ichwanul, saya melihat portofolio Kitab Kuning Digital di ichwanul.com dan ingin berdiskusi tentang digitalisasi kitab atau konten pembelajaran.\n\nMateri yang ingin didigitalisasi:\nBentuk digital yang diharapkan:\nStatus izin penggunaan materi:\n\nApakah kita bisa berdiskusi lebih lanjut?",
  },
  {
    category: "LET’S CONNECT",
    title: "Kolaborasi & diskusi lainnya",
    text: "Punya topik berbeda atau ide kerja sama? Mulai dengan perkenalan singkat.",
    message:
      "Halo Ichwanul, saya menghubungi melalui ichwanul.com untuk membicarakan peluang kolaborasi.\n\nPerkenalan singkat:\nIde atau topik yang ingin dibahas:\nBentuk kolaborasi yang diharapkan:\n\nSenang jika kita dapat bertukar perspektif.",
  },
];

export const STATUS_LABEL: Record<string, string> = {
  live: "Aktif",
  berjalan: "Sedang berjalan",
  prototipe: "Prototipe",
  arsip: "Arsip",
};
