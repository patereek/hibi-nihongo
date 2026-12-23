const root = new URL('./',self.location.href);
const key = 'hibi:'+root.pathname+':';
const cacheName = key+'v080-fixloader-20261223';
const paths=['index.html','app-v08.js','legacy-v071.data','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const link=p=>new URL(p,root).href;
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(paths.map(p=>new Request(link(p),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()) if(k.startsWith(key)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 const p=u.pathname.slice(root.pathname.length)||'index.html';
 // The separate course feed always uses the network. The app retains verified courses.
 if(!paths.includes(p))return;
 e.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   if(p==='index.html'){try{const net=await fetch(e.request,{cache:'no-store'});if(net.ok)return net;}catch{}}
   const response=await cache.match(link(p));
   return response||fetch(e.request);
 })());
});
self.addEventListener('push',event=>{
 let payload={};try{payload=event.data.json()}catch{}
 event.waitUntil(self.registration.showNotification('日々の日本語',{body:payload.body||'今天也來練日文。',tag:payload.tag||'hibi-study',icon:link('icon-192.png')}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
   const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
   const existing=list.find(c=>c.url.startsWith(root.href));
   if(existing){await existing.focus();existing.postMessage('hibi-latest');return}
   return self.clients.openWindow(link('?latest=1'));
 })());
});
