/* Service worker ichwanul.com
 * - Halaman: network-first, jatuh ke cache lalu /offline/.
 * - Aset /_astro/ (nama ber-hash): cache-first.
 * - API AlAdhan: network-first dengan cache (jadwal tetap tampil saat luring).
 * Naikkan VERSION untuk memaksa pembaruan cache.
 */
const VERSION = "v9";
const STATIC = `static-${VERSION}`;
const PAGES = `pages-${VERSION}`;
const API = `api-${VERSION}`;
const PRECACHE = ["/", "/projects/", "/offline/", "/tahlilan/", "/tahlilan/yasin/", "/tahlilan/tasbih/", "/tahlilan/peringatan/", "/doa/", "/kitab/", "/favicon.svg", "/manifest.webmanifest", "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(PAGES).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC, PAGES, API].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(request, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch {
    const hit = await cache.match(request, { ignoreSearch: cacheName === PAGES });
    if (hit) return hit;
    if (fallbackUrl) return (await caches.match(fallbackUrl)) || Response.error();
    return Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.hostname === "api.aladhan.com") {
    event.respondWith(networkFirst(request, API));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, PAGES, "/offline/"));
    return;
  }
  if (url.pathname.startsWith("/_astro/") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/og/")) {
    event.respondWith(cacheFirst(request));
  }
});
