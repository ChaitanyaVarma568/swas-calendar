// Network first, so updates show straight away; the saved copy is used when offline.
const CACHE = "swas-calendar";
const FILES = ["./", "styles.css", "calc.js", "app.js", "vendor/astronomy.browser.min.js", "manifest.webmanifest", "icon.svg", "favicon.svg", "favicon.ico"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
