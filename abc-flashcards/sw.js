/* ABC Facile — fonctionne hors ligne : l'appli est gardée au premier lancement,
   les illustrations au fur et à mesure (et toutes en arrière-plan). */
const V='abc-facile-v1';
const CORE=['./','index.html','data.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  /* pages et données : réseau d'abord pour recevoir les mises à jour, cache si hors ligne */
  if(url.origin===location.origin&&(r.mode==='navigate'||/\.(html|js|webmanifest)$/.test(url.pathname))){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  /* images et polices : cache d'abord */
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
