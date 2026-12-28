// Cache for the division app only. Page: network first (2.5s), then cache. Fonts: cache first.
const CACHE='division-v1';
const FILES=['/division.html', '/fonts/division/vazirmatn-arabic-400-normal.woff2', '/fonts/division/vazirmatn-arabic-600-normal.woff2', '/fonts/division/vazirmatn-arabic-800-normal.woff2', '/fonts/division/vazirmatn-latin-400-normal.woff2', '/fonts/division/vazirmatn-latin-600-normal.woff2', '/fonts/division/vazirmatn-latin-800-normal.woff2', '/fonts/division/lalezar-arabic-400-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!FILES.includes(u.pathname))return;
  const net=()=>fetch(u.pathname,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(u.pathname,copy))}return r});
  const old=()=>caches.match(u.pathname);
  if(u.pathname!=='/division.html'){e.respondWith(old().then(r=>r||net()));return}
  const fresh=net();
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(Promise.race([fresh,new Promise((_,no)=>setTimeout(no,2500))]).catch(()=>old().then(r=>r||fresh)));
});
