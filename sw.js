const CACHE = "7kaih-v1";
const CDN = ["cdn.tailwindcss.com", "unpkg.com", "cdnjs.cloudflare.com", "fonts.googleapis.com", "fonts.gstatic.com"];
const CORS = ["https://unpkg.com/react@18/umd/react.production.min.js",
  "https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"];
const BIASA = ["https://cdn.tailwindcss.com/",
  "https://unpkg.com/@babel/standalone/babel.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.29/jspdf.plugin.autotable.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(async c => {
  await c.addAll(["./", "index.html"]);
  const ambil = async (url, mode) => c.put(url, await fetch(url, { mode }));
  await Promise.all([...CORS.map(u => ambil(u, "cors")), ...BIASA.map(u => ambil(u, "no-cors"))]);
})));

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  const simpan = res => {
    const salinan = res.clone();
    caches.open(CACHE).then(c => c.put(req, salinan));
    return res;
  };
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(simpan).catch(() => caches.match(req)));
  } else if (CDN.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(ada => ada || fetch(req).then(simpan)));
  }
});
