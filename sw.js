const C="amr-v31",A=["./","index.html","manifest.json","html2canvas.min.js","jspdf.umd.min.js","icon-192.png","icon-512.png","cairo-ar-400.woff2","cairo-ar-700.woff2","cairo-lat-400.woff2","cairo-lat-700.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));