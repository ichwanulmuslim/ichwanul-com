# Sistem desain ichwanul.com — "Iluminasi"

Disusun dengan skill **ui-ux-design-pro** (github.com/saifyxpro/ui-ux-design-pro-skill).

## Intent
- **Siapa:** calon klien, lembaga/pesantren, rekan teknis; sebagian datang setiap hari untuk jadwal salat.
- **Tugas:** menilai karya → membuka detail → memulai percakapan WhatsApp.
- **Rasa:** hangat dan hidup seperti halaman kitab yang diiluminasi — berwarna, tapi setiap warna punya arti.

## Domain
kitab kuning · iluminasi mushaf Nusantara · bintang khatam 8 sudut · tinta rubrik · fihris · langit waktu salat

## Warna
| Token | Terang | Gelap | Arti |
|---|---|---|---|
| `--bg` | #fbf6ea | #0f1226 | kertas / malam indigo |
| `--text` | #1b1a2e | #f6f1e3 | tinta |
| `--accent` | #3346e0 | #9aa5ff | lapis lazuli — aksi utama |
| `--saffron` | #e9a514 | #f6c454 | kunyit kitab kuning — sorotan |
| `--rubric` | #d93d22 | #ff8466 | tinta rubrik — nomor bab, eyebrow |
| `--malachite` | #0d8a74 | #48d1ae | status aktif, ruang ibadah |
| `--gold` | #c08a1e | #e3b357 | bingkai |
Setiap warna punya versi `-soft` untuk latar chip/tile.

## Tipografi
- **Fraunces** (serif optis) — judul h1/h2, judul kartu.
- **Plus Jakarta Sans** (rancangan Indonesia) — isi & UI.
- **JetBrains Mono** — eyebrow, angka waktu (`tabular-nums`).
- **Amiri** — teks Arab.
- `em` pada judul = gradien lapis → rubrik → saffron.

## Kedalaman
Garis 1px + bayangan bertinta lapis (`--shadow-ink`) hanya saat hover/kartu unggulan. Radius: chip 999px, kartu 16–24px, panel 28px.

## Signature
1. **Panel langit** — kalender jadwal salat berganti gradien mengikuti waktu (fajar, pagi, siang, sore, senja, malam).
2. **Rel 24 jam** berwarna spektrum langit dengan titik "sekarang".
3. **Ornamen khatam** (public/patterns/khatam.svg) di hero, ilustrasi, jurnal, kartu Al-Qur'an, penanda eyebrow.
4. **Pita penanda buku** — strip warna di footer & sisi kartu fihris saat disorot.
5. **Fihris** — proyek sebagai daftar isi kitab bernomor rubrik.

## Gerak
Muncul bertahap saat digulir (80ms/elemen, maks 6), orbit & bintang berputar pelan; semua mati pada `prefers-reduced-motion`.
