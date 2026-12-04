# ichwanul.com — sumber Astro

Folder ini adalah **kode sumber**. Hasil build disalin ke `../main`, yang merupakan cermin `public_html/main` di hosting.

```
ichwanul.com/
├── main-src/   ← edit di sini (Astro)
└── main/       ← hasil build, unggah isinya ke public_html/main
```

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm install` | Pasang dependensi (sekali) |
| `npm run dev` | Server pengembangan di http://localhost:4321 |
| `npm run release` | Build + salin ke `../main` (siap unggah) |
| `npm run deploy` | Build + salin + unggah ke server (alias SSH `cpanel-kitab`) |
| `npm run new:project -- "Nama Proyek"` | Buat file proyek baru (draf) |
| `npm run sync:nu` | Ambil ulang teks tahlil, Yasin, dan doa dari Quran NU Online |
| `npm run sync:kitab` | Sisir ulang katalog kitab (terjemahkitab.com + alkhoirot.org) dan periksa tautannya |
| `npm run icons` | Buat ulang ikon PWA dari `public/favicon.svg` |

## Menambah / mengubah proyek

Setiap proyek = satu file Markdown di `src/content/projects/`.

1. `npm run new:project -- "Nama Proyek"`
2. Isi frontmatter (judul, ringkasan, kategori, status, stack, tautan, sorotan) dan tulis isi studi kasus di bawahnya.
3. Ubah `draft: true` → `draft: false` agar tampil.
4. `npm run release`, lalu unggah folder `main`.

Bidang penting:
- `order` — urutan di fihris (kecil = lebih atas).
- `featured` — disiapkan untuk sorotan beranda.
- `localFolder` — catatan lokasi folder di komputer Anda; **tidak pernah ditampilkan**.
- `customPage: true` — halaman dibuat manual di `src/pages/projects/<slug>.astro` (dipakai Kitab Kuning Digital).

Draf saat ini: `dashboard-splp.md`, `mui.md` — lengkapi lalu terbitkan.

## Data lain yang sering diubah
- `src/data/site.ts` — navigasi, WhatsApp, topik konsultasi, panduan ibadah, aplikasi KKD.
- `src/data/cities.ts` — daftar kota jadwal salat.
- `src/data/services.ts` — katalog layanan di bagian atas Home (judul, ikon, warna, grup). Ikon tersedia di `src/components/AppIcon.astro`; warna `tone-*` di `src/styles/additions.css`.

## Fitur
- **SEO:** Open Graph & Twitter card, gambar OG per proyek (dibuat otomatis saat build), JSON-LD (Person, WebSite, CreativeWork, Breadcrumb), sitemap otomatis.
- **Jadwal salat:** 42 kota (WIB/WITA/WIT), "Lokasi saya" (koordinat dibulatkan ±1 km), hitung mundur per detik, garis waktu hari, Subuh esok hari setelah Isya, cache luring.
- **PWA:** manifest, ikon, service worker (`public/sw.js`, naikkan `VERSION` bila perlu memaksa pembaruan), halaman `/offline/`.
- **Hosting:** `public/.htaccess` — HTTPS, kompresi, cache aset, header keamanan (CSP), halaman 404.

Pedoman desain: `.interface-design/system.md`.

## Alur kerja & deploy

```
edit di main-src → git commit → git push (GitHub)
                                   └─ GitHub Actions: build → rsync ke public_html/main
```

Sebelum GitHub tersambung, deploy manual dengan `npm run deploy`.
Workflow ada di `.github/workflows/deploy.yml`; isi secret yang disebut di bagian atas file itu.

## Maskot & ikon
- `src/components/Kibo.astro` — maskot Kibo, `mood`: `wave` | `happy` | `think` | `sleep`.
- `src/components/BrandIcon.astro` + `public/favicon.svg` — ikon merek. Setelah mengubah favicon, jalankan `npm run icons`.

## Tahlilan (`/tahlilan/`)

Sub-aplikasi bacaan tahlil: `/tahlilan/` (bacaan + mode majelis), `/tahlilan/yasin/`, `/tahlilan/tasbih/`, `/tahlilan/peringatan/`.

- Teks Arab & Latin: `src/data/tahlil-nu.json`, diambil dari https://quran.nu.or.id/tahlil dengan `npm run sync:nu`. Periksa diff sebelum commit.
- Surat Yasin: `src/data/yasin-nu.json` (Arab, Latin, terjemah Kemenag RI) dari https://quran.nu.or.id/yasin lewat perintah yang sama. Tanda mushaf yang belum ada di font Amiri dipetakan di `src/data/arabic.ts` (dipakai juga oleh doa).
- Mode majelis dipakai bersama: `src/components/Majelis.astro`.
- Judul, bagian, jumlah ulangan, dan makna ringkas: `src/data/tahlil.ts` (ditulis sendiri, bukan salinan terjemah NU). Bila NU menambah bacaan, skrip/bangun akan gagal sampai nomornya diberi metadata di sini.
- Gaya: `src/styles/tahlil.css`; tata letak bersama: `src/layouts/Tahlil.astro`.
- Nama almarhum, pengaturan, hitungan tasbih, dan tanggal wafat hanya disimpan di `localStorage` perangkat pengguna.

## Kumpulan Doa (`/doa/`)

- Teks Arab & Latin: `src/data/doa-nu.json` (16 kategori, 180 doa) dari https://quran.nu.or.id/doa lewat `npm run sync:nu`.
- Terjemah hanya disimpan untuk doa yang bersumber dari ayat Al-Qur’an (terjemah Kemenag RI). Arti doa lainnya milik NU Online dan ditautkan, tidak disalin.
- Ikon, warna, dan deskripsi kategori: `CATEGORY_META` di `src/data/doa.ts` (kategori baru dari NU perlu ditambahkan di sini).
- Halaman: `src/pages/doa/index.astro` (cari + kategori) dan `src/pages/doa/[kategori].astro`; tata letak `src/layouts/Layanan.astro`; gaya `src/styles/layanan.css`.

## Kitab Kuning Digital (`/kitab/`)

- Data: `src/data/kitab-index.json`, hasil `npm run sync:kitab` (± 1,5 menit; `KITAB_FAST=1` untuk memakai ulang hasil cek terjemahkitab.com). Skrip membuka setiap halaman terjemahkitab.com (status, ada PDF, ada teks Arab) dan membaca kepala setiap artikel berlabel "Kitab" di alkhoirot.org (nama, judul Arab, pengarang, bidang).
- Hanya metadata katalog yang disimpan; isi terjemah dan PDF tetap di situs penerbitnya dan ditautkan.
- Kurasi manual di `src/data/kitab-kurasi.ts`: judul Arab untuk kitab yang sumbernya tanpa huruf Arab (`RAW`), perbaikan ejaan (`ORTHO`), koreksi per artikel (`FIXES`), dan artikel yang bukan kitab (`EXCLUDE`). Kitab yang judul aslinya meragukan sengaja dibiarkan tanpa judul Arab.
- Penggabungan dua sumber, bidang, dan statistik: `src/data/kitab.ts`. Halaman: `src/pages/kitab/index.astro`, gaya di `src/styles/layanan.css` (kelas `k-*`).

