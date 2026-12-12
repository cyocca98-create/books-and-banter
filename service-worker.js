// Network-only: never cache private club data or stale app pages.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate' && new URL(event.request.url).origin === self.location.origin) {
    event.respondWith(fetch(event.request).catch(() => new Response('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><title>Books &amp; Banter</title><body style="background:#180b19;color:#f5e5c5;font:20px Georgia;padding:30px"><h1>Books &amp; Banter</h1><p>You are offline. Reconnect to the internet and reopen the app.</p></body>', {headers:{'Content-Type':'text/html; charset=utf-8'},status:503})));
  }
});
