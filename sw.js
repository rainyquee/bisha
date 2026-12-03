const V='saku-v1',
LIB='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
FONTS='https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Fredoka:wght@400;500;600&family=Playfair+Display:ital,wght@1,600&family=Caveat:wght@700&display=swap';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
  const c=await caches.open(V);
  await Promise.allSettled(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>c.add(u)));
  await Promise.allSettled([c.add(LIB)]);
  try{const r=await fetch(FONTS),t=await r.clone().text();await c.put(FONTS,r);
    await Promise.allSettled([...new Set(t.match(/https:\/\/fonts\.gstatic\.com[^)'"\s]+/g)||[])].map(u=>c.add(u)))}catch(_){}
})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==V)await caches.delete(k);
  await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(V),hit=await c.match(r,{ignoreVary:true,ignoreSearch:r.mode==='navigate'});
    const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit}
    const x=await net;
    return x||(r.mode==='navigate'?(await c.match('index.html'))||Response.error():Response.error())})())});
