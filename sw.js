var CACHE_NAME = 'yahya-web-v49';
var PRECACHE = [
  './',
  './index.html',
  './social.html',
  './styles.css',
  './social.css',
  './app.js',
  './social.js',
  './data/social-config.js',
  './vendor/mp4-muxer.js',
  './vendor/supabase.js',
  './manifest.webmanifest',
  './assets/logo.png',
  './assets/icon-1024.png',
  './assets/ayah-2-183.mp3',
  './data/hadiths.json',
  './data/hadith_extras.json',
  './data/duas.json',
  './data/sponsors.json',
  './data/azkar.json'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_NAME; })
          .map(function (key) { return caches.delete(key); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    var isSocial = url.pathname.indexOf('social') !== -1;
    var fallback = isSocial ? './social.html' : './index.html';
    event.respondWith(
      fetch(request, { cache: 'no-store' }).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(fallback, copy);
        });
        return response;
      }).catch(function () {
        return caches.match(fallback).then(function (cached) {
          return cached || caches.match('./');
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(request, { cache: 'no-store' }).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    }).catch(function () {
      return caches.match(request);
    })
  );
});
