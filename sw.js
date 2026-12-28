// Serves saved files when there is no internet. Files are kept in one store, filled by offline.js.
const DATA='fiqh-data';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const late=(p,ms)=>new Promise((y,n)=>{setTimeout(n,ms);p.then(y,n)});
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/offline-files.json')||(q.cache==='no-cache'&&q.mode!=='navigate'))return;
 e.respondWith((async()=>{
  const c=await caches.open(DATA);
  if(q.mode==='navigate'){
   const old=await c.match('./');if(!old)return fetch(q);
   try{const r=await late(fetch(q),4000);return r.ok?r:old}catch(x){return old}
  }
  const hit=await c.match(q);
  if(hit&&(u.search||!/\/(app|lex|offline|visitors)\.js$|\.css$/.test(u.pathname)))return hit;
  try{return await fetch(q)}catch(x){const o=await c.match(q,{ignoreSearch:true});if(o)return o;throw x}
 })());
});
