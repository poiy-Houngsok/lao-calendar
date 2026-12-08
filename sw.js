const CACHE='laocal-v6.3.0';
const SHELL=["./", "index.html", "manifest.webmanifest", "icons/app-192.png", "icons/app-512.png", "icons/app-180.png", "icons/app-maskable-512.png", "icons3/ai.webp", "icons3/bell.webp", "icons3/calendar.webp", "icons3/gear.webp", "icons3/globe.webp", "icons3/house.webp", "icons3/lantern.webp", "icons3/logo.webp", "icons3/moon.webp", "icons3/speaker.webp", "icons3/star.webp", "icons3/tasks.webp", "icons3/zodiac.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  if(r.mode==='navigate'){ // network first for the page, fall back to cache when offline
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  if(url.origin===location.origin||url.host.includes('fonts.g')){ // cache first (fonts cached at runtime)
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));
  }
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}return self.clients.openWindow('./')}))});
