// 4koZinta service worker: solo guarda en caché archivos de este mismo sitio para funcionar sin conexión.
// Nunca ve ni guarda tus grabaciones (viven en IndexedDB, dentro del móvil).
const C='4kozinta-v17';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./lame.min.js','./i18n.js',
'./archivo-latin-400-normal.woff2','./archivo-latin-600-normal.woff2','./archivo-latin-800-normal.woff2',
'./jetbrains-mono-latin-500-normal.woff2','./jetbrains-mono-latin-700-normal.woff2'];
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&r.type==='basic'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
