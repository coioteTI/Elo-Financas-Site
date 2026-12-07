
const BASE="/Elo-Financas-Site/";
const PREFIX="elo-pages-shell-%2FElo-Financas-Site%2F-";
const CACHE=PREFIX+'v1';
const ASSETS=["/Elo-Financas-Site/offline.html","/Elo-Financas-Site/icons/elo-192.png","/Elo-Financas-Site/icons/elo-512.png","/Elo-Financas-Site/icons/elo-maskable-512.png"];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 const path=new URL(request.url).pathname;
 if(!path.startsWith(BASE)||path.startsWith(BASE+'api/')||path===BASE+'manifest.webmanifest')return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>caches.match(BASE+'offline.html').then(response=>response||Response.error())));
 }else if(ASSETS.includes(path)){
  event.respondWith(caches.match(path).then(response=>response||fetch(request)));
 }
});
