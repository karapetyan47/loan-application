/// <reference lib="webworker" />

import { Envs } from './core/envs/envs';

declare const self: ServiceWorkerGlobalScope;

const CACHE_NAME = Envs.cacheName;
const API_BASE_URL = Envs.serverUrl;

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)),
        ),
      ),
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET' || !request.url.startsWith(API_BASE_URL)) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(request);

      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse.ok) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(() => {
          return cachedResponse ?? new Response('Network error', { status: 503 });
        });

      return cachedResponse ?? fetchPromise;
    }),
  );
});

export {};
