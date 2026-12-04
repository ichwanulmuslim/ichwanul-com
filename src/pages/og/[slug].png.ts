// Gambar Open Graph 1200×630 yang dibuat saat build (SVG → PNG via sharp).
import type { APIRoute, GetStaticPaths } from "astro";
import sharp from "sharp";
import { getProjects } from "../../lib/projects";

type Card = { eyebrow: string; title: string; subtitle: string };

export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getProjects();
  return [
    {
      params: { slug: "default" },
      props: {
        eyebrow: "SOFTWARE · SYSTEMS · CONNECTIONS",
        title: "Merangkai kode. Menghubungkan pengetahuan.",
        subtitle: "Software engineering, arsitektur sistem, integrasi API.",
      },
    },
    {
      params: { slug: "tahlilan" },
      props: {
        eyebrow: "TAHLILAN · TASBIH · HARI PERINGATAN",
        title: "Bacaan tahlil, dibaca bersama.",
        subtitle: "Arab, Latin & makna — susunan NU Online.",
      },
    },
    {
      params: { slug: "yasin" },
      props: {
        eyebrow: "SURAT KE-36 · 83 AYAT · JUZ 22–23",
        title: "Surat Yasin, dibaca bersama.",
        subtitle: "Arab, Latin & terjemah Kemenag — mode majelis.",
      },
    },
    {
      params: { slug: "kitab" },
      props: {
        eyebrow: "KITAB KUNING DIGITAL · INDEKS KITAB",
        title: "Khazanah kitab kuning, dalam satu indeks.",
        subtitle: "TerjemahKitab.com & Alkhoirot.org — judul Arab diperiksa ulang.",
      },
    },
    {
      params: { slug: "doa" },
      props: {
        eyebrow: "KUMPULAN DOA · ARAB & LATIN",
        title: "Doa untuk setiap langkah.",
        subtitle: "180 doa dalam 16 kategori — teks NU Online.",
      },
    },
    ...projects.map((p) => ({
      params: { slug: p.id },
      props: {
        eyebrow: `PROJECT NOTES / ${p.data.category.toUpperCase()} / ${p.data.year}`,
        title: p.data.title,
        subtitle: p.data.tagline ?? p.data.role,
      },
    })),
  ];
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text: string, max: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

export const GET: APIRoute = async ({ props }) => {
  const { eyebrow, title, subtitle } = props as Card;
  const lines = wrap(title, 19);
  const size = lines.length > 2 ? 58 : 68;
  const titleSvg = lines
    .map((l, i) => `<text x="80" y="${250 + i * (size + 8)}" font-size="${size}" letter-spacing="-3">${esc(l)}</text>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M28 0H0V28" fill="none" stroke="#ffffff" stroke-opacity=".08"/>
    </pattern>
  </defs>
  <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a37c9"/><stop offset="1" stop-color="#1a1f63"/></linearGradient><radialGradient id="sun" cx=".8" cy=".15" r=".6"><stop offset="0" stop-color="#f6c454" stop-opacity=".7"/><stop offset="1" stop-color="#f6c454" stop-opacity="0"/></radialGradient>
  <rect width="1200" height="630" fill="#fbf6ea"/>
  <rect x="860" y="0" width="340" height="630" fill="url(#sky)"/><rect x="860" y="0" width="340" height="630" fill="url(#sun)"/>
  <rect x="860" y="0" width="340" height="630" fill="url(#g)"/>
  <circle cx="1030" cy="315" r="150" fill="none" stroke="#f6c454" stroke-opacity=".6" stroke-dasharray="3 9"/>
  <rect x="955" y="200" width="150" height="210" rx="6" fill="#d93d22" transform="rotate(-6 1030 305)"/>
  <rect x="967" y="212" width="126" height="186" rx="3" fill="none" stroke="#f6c454" stroke-opacity=".7" transform="rotate(-6 1030 305)"/>
  <g font-family="Arial, Helvetica, sans-serif" fill="#1b1a2e">
    <rect x="80" y="70" width="40" height="40" rx="11" fill="#3346e0"/>
    <text x="90" y="99" font-size="26" font-weight="700" fill="#ffffff">i.</text>
    <text x="134" y="100" font-size="28" font-weight="700" letter-spacing="-1">ichwanul</text>
    <text x="80" y="170" font-family="Menlo, monospace" font-size="16" letter-spacing="3" fill="#d93d22">${esc(eyebrow)}</text>
    ${titleSvg}
    <text x="80" y="540" font-family="Georgia, serif" font-style="italic" font-size="28" fill="#666960">${esc(subtitle)}</text>
    <text x="80" y="590" font-family="Menlo, monospace" font-size="15" letter-spacing="2" fill="#666960">ICHWANUL.COM</text>
  </g>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
