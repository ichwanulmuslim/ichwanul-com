// Membuat ikon PNG (PWA, apple-touch, favicon) dari public/favicon.svg.
// Jalankan: npm run icons
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const svg = await readFile(new URL("../public/favicon.svg", import.meta.url));
const out = (f) => new URL(`../public/icons/${f}`, import.meta.url).pathname;

for (const [size, name] of [[192, "icon-192.png"], [512, "icon-512.png"], [180, "apple-touch-icon.png"], [32, "favicon-32.png"]]) {
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(out(name));
}
// Maskable: ikon di dalam area aman 80% dengan latar aksen penuh.
const inner = await sharp(svg, { density: 384 }).resize(400, 400).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#3656d5" } })
  .composite([{ input: inner, gravity: "center" }])
  .png()
  .toFile(out("maskable-512.png"));
console.log("Ikon dibuat di public/icons/");
