---
title: DocuCraft — PDF & Image Editor
summary: Editor dokumen di peramban untuk menyunting PDF dan gambar, lalu mengonversinya ke Word, tanpa mengunggah berkas ke server.
tagline: Menyunting dokumen langsung di peramban.
category: Web
year: 2026
status: berjalan
role: Desain produk & pengembangan front-end
stack: [Next.js 16, React 19, pdf-lib, PDF.js, docx, Tailwind CSS]
monogram: "PDF"
tone: 2
highlights:
  - Render halaman PDF dengan PDF.js dan penyuntingan dengan pdf-lib, seluruhnya di sisi klien.
  - Konversi dua arah PDF ⇄ DOCX memakai docx dan mammoth.
  - Ekspor banyak berkas sekaligus dalam satu arsip ZIP.
  - Dokumen tidak meninggalkan perangkat pengguna, cocok untuk berkas yang sensitif.
order: 20
localFolder: PDF-Editor
---

## Masalah

Menyunting PDF sederhana — menambah teks, mengganti gambar, menggabungkan halaman — sering memaksa pengguna mengunggah dokumen ke layanan pihak ketiga.

## Pendekatan

Seluruh pemrosesan berlangsung di peramban. Worker PDF.js disalin saat instalasi agar render tetap cepat, dan pustaka penyunting bekerja langsung pada berkas di memori.

## Dokumentasi

Arsitektur dan kebutuhan produk ditulis lebih dulu (PRD & ARCHITECTURE), lalu fitur dibangun bertahap mengikuti dokumen tersebut.
