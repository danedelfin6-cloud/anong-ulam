
const version="ulam-1797600439429"
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./192.png","./512.png","./assets/bowl-CPpYdZ-l.svg","./assets/index-BWI1Vol0.css","./assets/index-CcsPvk8M.js"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("ulam-")&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true,ignoreVary:true})).then(r=>r||fetch(e.request)))}
