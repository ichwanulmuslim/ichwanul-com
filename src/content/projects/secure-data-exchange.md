---
title: Secure Data Exchange API
summary: Pola pertukaran data antarsistem dengan enkripsi hibrida RSA + AES saat transit dan AES-256 deterministik saat tersimpan.
tagline: Data tetap terenkripsi dari pengirim sampai basis data.
category: Keamanan Data
year: 2025
status: prototipe
role: Arsitektur integrasi & implementasi API
stack: [PHP, RSA, AES-256-CBC, MySQL, PostgreSQL, Docker]
monogram: "API"
tone: 3
highlights:
  - Dua layanan terpisah — Provider dan Consumer — dengan kontrak payload terenkripsi.
  - Hybrid encryption RSA + AES untuk data in-transit.
  - Enkripsi deterministik AES-256-CBC at-rest, sehingga kolom terenkripsi tetap bisa dicari.
  - Unggah CSV baris demi baris dengan validasi, diuji pada MySQL dan PostgreSQL lewat Docker Compose.
order: 30
localFolder: Project-Secure-Data
---

## Konteks

Integrasi antarinstansi sering memindahkan data pribadi. Proyek ini menguji pola agar data **tidak pernah terbaca dalam bentuk polos** di jalur transmisi maupun di penyimpanan.

## Arsitektur

1. **Consumer** menerima permintaan, mengenkripsi payload dengan kunci AES acak, lalu membungkus kuncinya memakai RSA publik milik Provider.
2. **Provider** membuka kunci dengan RSA privat, memvalidasi, lalu menyimpan nilai dengan AES-256 deterministik.
3. Respons kembali melalui jalur yang sama, sehingga klien cukup berbicara dengan Consumer.

## Pelajaran

Enkripsi deterministik memudahkan pencarian, tetapi membuka pola frekuensi. Karena itu kolom yang memakainya dipilih dengan hati-hati.
