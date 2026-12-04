// Membuat file proyek baru: npm run new:project -- "Nama Proyek"
import { writeFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Pakai: npm run new:project -- "Nama Proyek"');
  process.exit(1);
}
const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[^\w\s-]/g, "")
  .trim()
  .replace(/[\s_]+/g, "-");
const file = resolve(import.meta.dirname, `../src/content/projects/${slug}.md`);
try {
  await access(file);
  console.error(`Sudah ada: ${file}`);
  process.exit(1);
} catch {}

const year = new Date().getFullYear();
await writeFile(
  file,
  `---
title: ${title}
summary: Ringkasan 1–2 kalimat tentang proyek ini.
tagline: Kalimat pendek yang mudah diingat.
# Android | Web | Platform | API & Integrasi | Keamanan Data | AI & Otomasi | Konten Digital
category: Web
year: ${year}
# live | berjalan | prototipe | arsip
status: berjalan
role: Peran Anda di proyek ini
stack: [Teknologi 1, Teknologi 2]
monogram: "${title.slice(0, 3).toUpperCase()}"
monogramLang: id
tone: 0
links: []
#  - { label: "Website", href: "https://contoh.com/" }
highlights:
  - Poin penting pertama.
order: 100
featured: false
draft: true
localFolder: ""
---

## Latar

Tulis masalah yang ingin diselesaikan.

## Pendekatan

Tulis bagaimana Anda menyelesaikannya.
`,
);
console.log(`✓ Dibuat: src/content/projects/${slug}.md (draft: true — ubah ke false agar tampil)`);
