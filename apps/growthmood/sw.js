/* GrowthMood offline shell — network-first with versioned assets. */
const CACHE_NAME = "growthmood-shell-20261130-learning-v6";
const VERSION = "20261130-learning-v6";
const STATIC = ["/app.js","/icons.js","/styles.css","/design-refresh.css","/app-icon.svg","/pwa.js","/pwa.css","/favicon.svg","/manifest.webmanifest","/icon-192.png","/icon-512.png"];
const APP_FILE_PATHS = new Set(["/","/index.html",...STATIC]);
const APP_FILES = ["/index.html", ...STATIC.map(path => path+"?v="+VERSION)];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES.map(path => new Request(path,{cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("growthmood-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  const navigation = request.mode === "navigate";
  if (!navigation && !APP_FILE_PATHS.has(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const key = navigation ? "/index.html" : request;
    try {
      const response = await fetch(request,{cache:"no-cache"});
      if (response.ok) { try { await cache.put(key,response.clone()); } catch {} return response; }
      return (await cache.match(key)) || response;
    } catch {
      return (await cache.match(key)) || (!navigation && !url.search ? await cache.match(url.pathname+"?v="+VERSION) : undefined) || Response.error();
    }
  })());
});
self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data ? event.data.text() : "" }; }
  const relativePath = typeof data.url === "string" && data.url.startsWith("/") && !data.url.startsWith("//") ? data.url : "/";
  event.waitUntil(self.registration.showNotification(data.title || "growthmood", {
    body: data.body || "لديك إشعار جديد",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    dir: "rtl",
    lang: "ar",
    data: { url: relativePath }
  }));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const path = event.notification.data?.url || "/";
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(clients => {
    const client = clients.find(item => new URL(item.url).origin === self.location.origin);
    return client ? client.navigate(path).then(() => client.focus()) : self.clients.openWindow(path);
  }));
});
