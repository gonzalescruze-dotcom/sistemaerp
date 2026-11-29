const CACHE_VERSION = 'amec-pwa-v1.0.0';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const OFFLINE_URL = '/offline.html';

const PRECACHE_ASSETS = [
    OFFLINE_URL,
    '/manifest.json',
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png'
];

// Instalación y precarga de vista sin conexión
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE_ASSETS))
    );
    self.skipWaiting();
});

// Limpieza automática de versiones antiguas al actualizar la tienda
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((key) => key !== STATIC_CACHE).map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

// Estrategia híbrida segura para E-commerce y Pasarela Culqi
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // 1. Excluir peticiones POST, Livewire, Panel Admin, Carrito y APIs de Culqi
    if (
        request.method !== 'GET' ||
        url.pathname.startsWith('/admin') ||
        url.pathname.startsWith('/livewire') ||
        url.pathname.startsWith('/checkout') ||
        url.pathname.startsWith('/carrito') ||
        url.pathname.startsWith('/webhooks') ||
        url.hostname.includes('culqi.com')
    ) {
        return;
    }

    // 2. Navegación HTML: Network-First (precios y lotes siempre al día) con respaldo Offline
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).catch(() => caches.match(OFFLINE_URL))
        );
        return;
    }

    // 3. Assets estáticos compilados (CSS, JS, Fuentes, WebP): Stale-While-Revalidate
    if (['style', 'script', 'image', 'font'].includes(request.destination)) {
        event.respondWith(
            caches.open(STATIC_CACHE).then((cache) =>
                cache.match(request).then((cachedResponse) => {
                    const networkFetch = fetch(request).then((networkResponse) => {
                        if (networkResponse.ok) {
                            cache.put(request, networkResponse.clone());
                        }
                        return networkResponse;
                    });
                    return cachedResponse || networkFetch;
                })
            )
        );
    }
});