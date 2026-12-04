import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Koleksi proyek portofolio.
 * Satu file Markdown = satu proyek di src/content/projects/.
 * Buat baru dengan: npm run new:project -- "Nama Proyek"
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    /** Ringkasan 1–2 kalimat untuk kartu & meta description. */
    summary: z.string(),
    /** Kalimat pendek di bawah judul halaman proyek. */
    tagline: z.string().optional(),
    category: z.enum([
      "Android",
      "Web",
      "Platform",
      "API & Integrasi",
      "Keamanan Data",
      "AI & Otomasi",
      "Konten Digital",
    ]),
    year: z.number().int(),
    status: z.enum(["live", "berjalan", "prototipe", "arsip"]).default("live"),
    role: z.string(),
    stack: z.array(z.string()).default([]),
    /** Teks pendek (boleh Arab) untuk monogram kartu. */
    monogram: z.string().default("✳"),
    monogramLang: z.enum(["ar", "id"]).default("id"),
    tone: z.number().int().min(0).max(3).default(0),
    links: z
      .array(z.object({ label: z.string(), href: z.string().url() }))
      .default([]),
    highlights: z.array(z.string()).default([]),
    /** Tampil di bagian "Karya pilihan" beranda. */
    featured: z.boolean().default(false),
    /** Urutan tampil (kecil = lebih awal). */
    order: z.number().default(100),
    /** true = disembunyikan dari situs (tetap tersimpan sebagai draf). */
    draft: z.boolean().default(false),
    /** true = halaman proyek dibuat manual di src/pages/projects/<slug>.astro. */
    customPage: z.boolean().default(false),
    /** Catatan internal: lokasi folder lokal. Tidak pernah ditampilkan. */
    localFolder: z.string().optional(),
  }),
});

export const collections = { projects };
