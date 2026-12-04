// @ts-check
import { defineConfig } from "astro/config";

// Situs statis untuk ichwanul.com.
// Hasil build (dist/) disalin ke ../main oleh `npm run sync:main`,
// lalu folder main diunggah ke public_html/main di hosting.
export default defineConfig({
  site: "https://ichwanul.com",
  trailingSlash: "always",
  build: { format: "directory", assets: "_astro" },
  compressHTML: true,
  devToolbar: { enabled: false },
});
