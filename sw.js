const CACHE_NAME = "mhr-savings-v1";
const ASSETS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icon.png"
];

// Install the Service Worker
self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// Fetch assets (Serve from cache if available)
self.addEventListener("fetch", (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});