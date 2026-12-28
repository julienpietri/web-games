// keeps a copy of the game on the device, so it works without internet
const NAME='windowseat-2c6850a108',FILES=["app.webmanifest", "fonts/dm-sans.woff2", "fonts/fraunces-bold.woff2", "fonts/fraunces-italic.woff2", "icon-192.png", "icon-512.png", "icon-mask.png", "icon.png", "img/cards.png", "img/day.webp", "img/friend.png", "img/gold.webp", "img/home.webp", "img/partner.png", "img/train.png", "img/trip-a.webp", "img/trip-b.webp", "img/trip-c.webp", "img/trip-d.webp", "index.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(['./',...FILES].map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('windowseat-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const kept=()=>caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true}));
  if(e.request.mode==='navigate'){        // the page: the newest one, or the kept one if the internet is slow or gone
    e.respondWith(Promise.race([fetch(e.request).then(r=>r.ok?r:Promise.reject()),new Promise((_,x)=>setTimeout(x,3000))]).catch(()=>kept().then(r=>r||caches.match('./')).then(r=>r||fetch(e.request))));return}
  e.respondWith(kept().then(r=>r||fetch(e.request)));
});
