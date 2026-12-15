// 짠! 월드컵 사진 집게 — 도우미 탭과 검색 탭 사이를 이어 줘요.
const HELPER=/^(https:\/\/lgh4855\.github\.io\/jjan-worldcup\/helper\.html|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/helper\.html)/;
const search=(engine,q)=>`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}`;
const get=k=>chrome.storage.session.get(k).then(o=>o[k]);
const set=o=>chrome.storage.session.set(o);

async function toData(urls){
  for(const u of urls){if(!u)continue;
    try{if(u.startsWith('data:image/'))return u;
      const r=await fetch(u,{credentials:'omit'});if(!r.ok)continue;const b=await r.blob();if(!b.type.startsWith('image/')||b.size<2000)continue;
      const buf=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<buf.length;i+=0x8000)s+=String.fromCharCode.apply(null,buf.subarray(i,i+0x8000));
      return `data:${b.type};base64,${btoa(s)}`}catch(e){}}
  return null}
// 도우미가 연 검색인지 확인해요: 구글 검색어가 도우미가 찾는 후보 이름과 같아야 해요.
// 평소에 다른 걸 구글로 검색할 때는 안내가 뜨지 않아요.
const norm=s=>String(s||'').normalize('NFC').replace(/\s+/g,' ').trim();
function mine(tg,sender){if(!tg||!sender||!sender.tab)return false;
  try{const u=new URL(sender.url||sender.tab.url);return norm(u.searchParams.get('q'))===norm(tg.q||tg.name)}catch(e){return false}}
async function helperTabs(){return (await chrome.tabs.query({})).filter(t=>t.url&&HELPER.test(t.url))}

chrome.runtime.onMessage.addListener((m,sender,reply)=>{(async()=>{
  if(m.type==='target'){ // 도우미가 지금 사진이 필요한 후보를 알려 줘요
    await set({target:{gid:m.gid,name:m.name,q:m.q||m.name,engine:'google',t:Date.now()},helperTab:sender.tab&&sender.tab.id});
    const st=await get('searchTab');
    if(m.go&&st){try{await chrome.tabs.update(st,{url:search(m.engine||'google',m.q||m.name)});return reply({ok:true,moved:true})}catch(e){}}
    return reply({ok:true})}
  if(m.type==='done'){const st=await get('searchTab');await set({target:null});if(st)try{chrome.tabs.sendMessage(st,{type:'alldone'})}catch(e){}return reply({ok:true})}
  if(m.type==='hello'){ // 검색 탭이 열리면 물어봐요: 지금 누구 사진이에요?
    const tg=await get('target');if(!mine(tg,sender))return reply({target:null}); // 도우미가 연 검색이 아니면 조용히
    await set({searchTab:sender.tab.id});return reply({target:tg})}
  if(m.type==='pick'){ // 검색 탭에서 사진을 눌렀어요
    const tg=await get('target');if(!mine(tg,sender))return reply({ok:false,why:'notarget'});
    const data=await toData(m.urls);if(!data)return reply({ok:false,why:'blocked'});
    const hs=await helperTabs();if(!hs.length)return reply({ok:false,why:'nohelper'});
    for(const h of hs)try{await chrome.tabs.sendMessage(h.id,{type:'img',gid:tg.gid,name:tg.name,data})}catch(e){}
    return reply({ok:true,name:tg.name})}
})();return true});
