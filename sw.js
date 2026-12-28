// Offline-Speicher für das Geo-Quiz. Bei jeder Änderung an den Dateien VERSION erhöhen.
const VERSION = "geo-quiz-v16";
const FILES = [
  "./", "index.html", "style.css", "app.js", "facts.js", "data.js", "flags.js", "stateflags.js", "world.js", "dach.js", "kfz.js", "nature.js", "vendor/qrcode.js", "manifest.webmanifest",
  "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-700-normal.woff2",
  "fonts/archivo-latin-600-normal.woff2", "fonts/archivo-latin-800-normal.woff2",
  "icons/favicon-32.png", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match("index.html"))));
});
