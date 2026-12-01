/* App IMEDCO: permite instalarla como aplicación. No guarda datos: todo se pide siempre en línea. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sin caché: siempre en línea */ });
