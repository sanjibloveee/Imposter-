const files=['offline.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open('imp1').then(c=>c.addAll(files))));
self.addEventListener('fetch',e=>{
  if(!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('imp1').then(c=>c.put(e.request,x));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
