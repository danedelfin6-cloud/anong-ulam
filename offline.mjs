import { readdirSync, writeFileSync } from "node:fs";
const files = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./192.png",
  "./512.png",
  ...readdirSync("dist/assets").map((x) => "./assets/" + x),
];
writeFileSync(
  "dist/sw.js",
  `
const version="ulam-${Date.now()}"
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(${JSON.stringify(files)})))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("ulam-")&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true,ignoreVary:true})).then(r=>r||fetch(e.request)))}
`,
);

