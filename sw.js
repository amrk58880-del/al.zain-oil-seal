/* AL ZAIN - Service Worker
   مكانه: نفس فولدر index.html (الجذر) عشان يغطي الموقع كله
   غيّر رقم VERSION مع كل نشر كبير */
const VERSION = "alzain-v5";
const STATIC = VERSION + "-static";

const CORE = [
  "/",
  "/index.html",
  "/style.css",
  "/extras.css",
  "/hero-banner.css",
  "/smart-quote.css",
  "/sizes.js",
  "/script.js",
  "/orings.js",
  "/viton-catalog.js",
  "/smart-quote.js",
  "/assistant-widget.js",
  "/pwa.js",
  "/lang.js",
  "/manifest.webmanifest"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(STATIC)
      /* allSettled: لو ملف مش موجود (404) ما يوقفش التثبيت */
      .then(c => Promise.allSettled(CORE.map(u => c.add(new Request(u, { cache: "reload" })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);

  /* ما نلمسش: غير GET، أو الـ API، أو مواقع تانية، أو الفيديو */
  if (req.method !== "GET") return;
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  if (/\.(mp4|webm)$/i.test(url.pathname) || req.headers.has("range")) return;

  /* الصفحات: الرئيسية فقط. باقي الصفحات (زي admin.html) تعدي عادي */
  if (req.mode === "navigate") {
    const isHome = url.pathname === "/" || url.pathname === "/index.html";
    if (!isHome) return;

    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(STATIC).then(c => c.put("/index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("/index.html"))
    );
    return;
  }

  /* الكود (JS/CSS/manifest): الشبكة أولًا علشان التعديلات تظهر فورًا */
  if (/\.(js|css|webmanifest)$/i.test(url.pathname)) {
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(STATIC).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  /* الصور والخطوط: نعرض المحفوظ فورًا ونحدّثه في الخلفية */
  e.respondWith(
    caches.match(req).then(cached => {
      const fresh = fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(STATIC).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fresh;
    })
  );
});
