// Increment the version when changing pre-cached assets.
const scope = new URL(self.registration.scope);
const prefix = `lexiquest:${scope.pathname}:`;
const cacheName = `${prefix}1`;
const index = new URL("index.html",scope).href;
const shell = ["index.html","styles.css","vocabulary.js","app.js","manifest.webmanifest",
  "lexiquest-icon.svg","lexiquest-192.png","lexiquest-512.png"].map(path => new URL(path,scope).href);

self.addEventListener("install",event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});

self.addEventListener("activate",event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch",event => {
  const {request} = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const isAppPage = request.mode === "navigate" &&
    (url.pathname === scope.pathname || url.pathname === new URL(index).pathname);
  if (isAppPage) {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(index)) || fetch(request)));
  } else if (shell.includes(url.href)) {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
