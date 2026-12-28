/* Orwin Technology Limited — service worker (rivug.store)
 *
 * Strategy (no stale-HTML trap):
 *  - HTML navigations: network-first, fall back to the cached page,
 *    then to /offline.html. Fresh HTML always wins when online.
 *  - /assets/* (fonts, images, icons): cache-first.
 *  - Root CSS/JS: stale-while-revalidate (instant, then refreshed).
 *  - Downloads (/assets/downloads/* and /assets/brand-pack/files/*):
 *    network only — never cached (large files, and a regenerated
 *    brand pack must never be stale). Thumbnails may cache.
 * Bump CACHE_VERSION whenever the precache list changes; old caches
 * are deleted on activate.
 */
"use strict";

var CACHE_VERSION = "v2-20261228";
var SHELL_CACHE = "orwin-shell-" + CACHE_VERSION;
var ASSET_CACHE = "orwin-assets-" + CACHE_VERSION;

var SHELL_URLS = [
  "/",
  "/index.html",
  "/offline.html",
  "/styles.css",
  "/app.js",
  "/site.webmanifest",
  "/favicon.ico",
  "/assets/favicon.svg",
  "/assets/logo.svg",
  "/assets/icon-192.png",
  "/assets/icon-512.png",
  "/assets/apple-touch-icon.png",
  "/assets/fonts/archivo-var.woff2",
  "/assets/fonts/plexmono-400.woff2",
  "/assets/fonts/plexmono-600.woff2"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      // Add one by one so a single missing file cannot fail the install.
      return Promise.all(
        SHELL_URLS.map(function (url) {
          return cache.add(url).catch(function () { /* optional shell file */ });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== SHELL_CACHE && key !== ASSET_CACHE) {
            return caches.delete(key);
          }
          return undefined;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isDownload(pathname) {
  return pathname.indexOf("/assets/downloads/") === 0 ||
    pathname.indexOf("/assets/brand-pack/files/") === 0 ||
    pathname.indexOf("/assets/cooperative-brand-pack/files/") === 0;
}

function networkFirstNavigation(event) {
  return fetch(event.request)
    .then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) {
          cache.put(event.request, copy);
        });
      }
      return response;
    })
    .catch(function () {
      return caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
        return cached || caches.match("/offline.html");
      });
    });
}

function cacheFirstAsset(event) {
  return caches.match(event.request).then(function (cached) {
    if (cached) return cached;
    return fetch(event.request).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(ASSET_CACHE).then(function (cache) {
          cache.put(event.request, copy);
        });
      }
      return response;
    });
  });
}

function staleWhileRevalidate(event) {
  return caches.open(SHELL_CACHE).then(function (cache) {
    return cache.match(event.request).then(function (cached) {
      var network = fetch(event.request)
        .then(function (response) {
          if (response && response.ok) cache.put(event.request, response.clone());
          return response;
        })
        .catch(function () { return cached; });
      return cached || network;
    });
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // e.g. WhatsApp links
  if (isDownload(url.pathname)) return; // network only

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(event));
    return;
  }

  if (url.pathname.indexOf("/assets/") === 0) {
    event.respondWith(cacheFirstAsset(event));
    return;
  }

  if (/\.(?:css|js)$/.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event));
  }
  // Everything else: default network behaviour.
});
