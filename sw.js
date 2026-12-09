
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
self.addEventListener('push',event=>{
 event.waitUntil((async()=>{
  let data={};try{data=event.data?event.data.json():{};}catch{}
  const title=typeof data.title==='string'?data.title.slice(0,120):'Lembrete do Elo';
  const body=typeof data.body==='string'?data.body.slice(0,700):'Abra o Elo para conferir os lembretes de vocês.';
  let url=new URL(BASE+'?view=reminders',self.location.origin);
  try{const candidate=new URL(data.url);if(candidate.origin===self.location.origin&&candidate.pathname===BASE&&!candidate.hash)url=candidate;}catch{}
  await self.registration.showNotification(title,{body,tag:typeof data.tag==='string'?data.tag.slice(0,250):'elo-reminder',icon:BASE+'icons/elo-192.png',badge:BASE+'icons/elo-192.png',data:{url:url.href},renotify:false});
 })());
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  let url=new URL(BASE+'?view=reminders',self.location.origin);
  try{const candidate=new URL(event.notification.data.url);if(candidate.origin===self.location.origin&&candidate.pathname===BASE&&!candidate.hash)url=candidate;}catch{}
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const client of windows){if(new URL(client.url).origin===url.origin&&new URL(client.url).pathname===BASE){await client.navigate(url.href);await client.focus();return;}}
  await self.clients.openWindow(url.href);
 })());
});
