// Menyalin hasil build (dist/) ke ../main — cermin dari public_html/main di hosting.
// Folder .git di main dipertahankan; berkas lama yang tidak ada di build dihapus.
import { cp, readdir, rm, stat } from "node:fs/promises";
import { join, resolve } from "node:path";

const dist = resolve(import.meta.dirname, "../dist");
const main = resolve(import.meta.dirname, "../../main");
const KEEP = new Set([".git", ".claude", ".DS_Store"]);

await stat(join(dist, "index.html")).catch(() => {
  console.error("dist/index.html tidak ada. Jalankan `npm run build` dulu.");
  process.exit(1);
});

for (const entry of await readdir(main)) {
  if (!KEEP.has(entry)) await rm(join(main, entry), { recursive: true, force: true });
}
await cp(dist, main, { recursive: true });
console.log(`✓ dist/ disalin ke ${main}\n  Unggah isi folder tersebut ke public_html/main.`);
