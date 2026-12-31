// Network first, so updates show straight away; the saved copy is used when offline.
const CACHE = "swas-calendar";
const FIREBASE = "https://www.gstatic.com/firebasejs/"; // keep the version below the same as in cloud.js
const FILES = ["./", "styles.css", "calc.js", "app.js", "cloud.js", "vendor/astronomy.browser.min.js", "manifest.webmanifest", "icon.svg", "favicon.svg", "favicon.ico",
  ...["app", "auth", "firestore"].map((m) => `${FIREBASE}13.5.1/firebase-${m}.js`)];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener("fetch", (e) => {
  const { method, url } = e.request;
  if (method !== "GET" || !(url.startsWith(self.registration.scope) || url.startsWith(FIREBASE))) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
