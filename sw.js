// Keeps the app available offline. Network first, so updates arrive; cache is the fallback.
var CACHE = "livemaxing-v1";
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(["./","index.html","manifest.webmanifest","icon-192.png"]);
  }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function(r){
      if(new URL(e.request.url).origin === location.origin){
        var copy = r.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      }
      return r;
    }).catch(function(){ return caches.match(e.request); })
  );
});
