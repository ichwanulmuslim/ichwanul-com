---
title: Kitab Intelligence Agent (KIA)
summary: Kerangka pengembangan berbasis agen AI untuk mengolah dan menelusuri isi kitab, dibangun bertahap per sprint dengan pengujian di setiap langkah.
tagline: Menelusuri kitab dengan bantuan agen.
category: AI & Otomasi
year: 2026
status: berjalan
role: Perancang sistem & pengembang
stack: [PHP, Docker, Agentic workflow, Unit testing]
monogram: "فهم"
monogramLang: ar
tone: 0
highlights:
  - Rencana kerja per sprint; setiap sprint ditinjau sebelum dilanjutkan.
  - Validator dan unit test sejak Sprint 0.
  - Lingkungan Docker agar mudah dijalankan ulang.
order: 40
localFolder: KIA/kitab-intelligence-agent
---

## Tujuan

Membantu pengajar dan peneliti menelusuri isi kitab — mencari bab, membandingkan syarah, dan menyusun ringkasan — dengan agen AI yang tetap bisa diaudit.

## Cara kerja

Pengembangan memakai *agentic workflow* yang terkendali: agen menyusun rencana, manusia meninjau, lalu agen mengerjakan satu sprint dan melaporkan hasil uji. Tidak ada sprint yang berjalan otomatis tanpa persetujuan.

## Status

Saat ini di tahap fondasi (Sprint 0): struktur aplikasi, basis data, dan pengujian awal.
