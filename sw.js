const CACHE_NAME = 'warsh-v5-text'; // Bump version to clear old cache
const APP_SHELL = [
    './',
    './index.html',
    './engine.js',
    './tajweed-config.json',
    './manifest.json'
];
// Generate list of all 114 Surah data files
const DATA_FILES = [];
for (let i = 1; i <= 114; i++) {
    DATA_FILES.push(`./data/${i}.json`);
}
const ALL_ASSETS = [...APP_SHELL, ...DATA_FILES];
// The Quran font, so the text is shown correctly offline from the first visit. Not fatal if it fails.
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap';
async function saveFonts(cache) {
    try {
        const css = await fetch(FONT_CSS);
        if (!css.ok) return;
        await cache.put(FONT_CSS, css.clone());
        const files = [...new Set((await css.text()).match(/https:\/\/[^)'"]+\.woff2/g) || [])];
        await cache.addAll(files);
    } catch (err) { console.warn('[Service Worker] Font not saved:', err); }
}
// 1. INSTALL: Download Text & App Shell immediately
self.addEventListener('install', e => {
    console.log('[Service Worker] Caching App Shell & Text...');
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ALL_ASSETS).then(() => saveFonts(cache));
        })
    );
    self.skipWaiting();
});
// 2. ACTIVATE: Clean up old text caches
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keyList => {
            return Promise.all(keyList.map(key => {
                if (key.startsWith('warsh-') && key !== CACHE_NAME) {
                    return caches.delete(key);
                }
            }));
        })
    );
    return self.clients.claim();
});
// 3. FETCH: Handle Text and Audio differently
self.addEventListener('fetch', e => {
    
    // A. Audio is saved by the page itself (see SAVED AUDIO in index.html), in the folder the user chose
    if (e.request.method !== 'GET' || !/^https?:/.test(e.request.url) || e.request.url.endsWith('.mp3')) return;
    // B. For everything else -> Network First (always get fresh, fall back to cache if offline)
    e.respondWith(
        fetch(e.request).then(networkResponse => {
            if (networkResponse.status === 200 || networkResponse.type === 'opaque') {
                const clone = networkResponse.clone();
                e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone)).catch(() => {}));
            }
            return networkResponse;
        }).catch(() => {
            return caches.match(e.request, { ignoreSearch: new URL(e.request.url).origin === self.location.origin }).then(r => r || Response.error());
        })
    );
});
