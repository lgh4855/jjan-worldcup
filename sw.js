// 짠! 월드컵 서비스 워커: 페이지·코드는 새 버전 우선(네트워크 먼저), 사진은 저장해 두고 빠르게.
const V='jjan-v11';
const CORE=['./','index.html','together.html','install.html','style.css','data.js','online.js','install.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const same=u.origin===location.origin;
  const isIdx=same&&/\/img\/index\.json$/.test(u.pathname);
  const isImg=same&&!isIdx&&/\/img\//.test(u.pathname);
  const isLib=/fonts\.(googleapis|gstatic)\.com|unpkg\.com|cdnjs\.cloudflare\.com/.test(u.host);
  if(!same&&!isLib)return;
  if(isIdx){ // 사진 목록: 늘 새로 받고, 안 될 때만 저장본 (주소의 ?t= 는 빼고 한 벌만 저장)
    const key=u.origin+u.pathname;
    e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(key,cl))}return res})
      .catch(()=>caches.match(key).then(h=>h||Response.error())));
    return}
  if(isImg||isLib){ // 사진·폰트·라이브러리: 저장본 먼저
    e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r);if(hit)return hit;
      try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}catch(_){return hit||Response.error()}}));
    return}
  // 페이지·코드: 새 버전 먼저, 안 되면 저장본
  e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
