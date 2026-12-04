---
title: Platform Kitab Daarul Hijrah
summary: Platform pembelajaran kitab berbahasa Arab beserta terjemahannya untuk santri, dengan akses berlapis melalui Google Sign-In dan verifikasi dua langkah.
tagline: Modul kitab yang terstruktur, akses yang terjaga.
category: Platform
year: 2025
status: live
role: Perancangan & pengembangan full-stack
stack: [PHP, REST API, Google OAuth, TOTP 2FA, Bootstrap]
monogram: "كتاب"
monogramLang: ar
tone: 1
highlights:
  - Modul teks kitab Arab dan terjemahan yang tersusun per bab.
  - Masuk dengan Google OAuth 2.0 dan verifikasi dua langkah (TOTP / Google Authenticator).
  - Data kitab dibaca dari layanan REST terpisah, sehingga tampilan dan sumber data bisa berkembang sendiri-sendiri.
  - Huruf Arab memakai font standar Kemenag agar nyaman dibaca.
order: 10
localFolder: ichwanul.com/kitab
---

## Latar

Santri membutuhkan satu tempat untuk membuka modul kitab, membaca teks Arab berdampingan dengan terjemahan, dan melanjutkan bacaan dari perangkat mana pun.

## Pendekatan

Aplikasi web ringan berbasis PHP memisahkan **lapisan tampilan** dari **layanan data**. Seluruh konten dibaca melalui API, sementara autentikasi memakai Google Sign-In dengan opsi TOTP agar akun pengajar dan santri tetap aman.

## Catatan teknis

- Sesi login dengan pengecekan terpusat di setiap halaman.
- Pengaturan TOTP mandiri: pindai kode QR, verifikasi, lalu aktif.
- Konfigurasi rahasia dipisahkan dari kode (`config.php` tidak ikut repositori).
