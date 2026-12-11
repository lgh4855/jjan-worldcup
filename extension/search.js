// 구글·네이버 이미지 검색에서 사진을 한 번 누르면 도우미로 보내요.
(async()=>{
  const r=await chrome.runtime.sendMessage({type:'hello'}).catch(()=>null);
  if(!r||!r.target)return; // 도우미에서 연 검색이 아니면 아무것도 안 해요
  let tg=r.target,busy=false;
  const bar=document.createElement('div');
  bar.style.cssText='position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#ff5a1f;color:#fff;padding:12px 20px;border-radius:99px;font:700 15px/1.3 sans-serif;box-shadow:0 6px 20px #0006;pointer-events:none;max-width:90vw;text-align:center';
  const say=(t,c)=>{bar.textContent=t;bar.style.background=c||'#ff5a1f'};
  say(`📸 「${tg.name}」 사진을 한 번 눌러 주세요`);document.documentElement.appendChild(bar);
  const isNaver=location.host.includes('naver');
  const naverOrig=u=>{try{const x=new URL(u);const s=x.searchParams.get('src');return s?decodeURIComponent(s):null}catch(e){return null}};
  const big=im=>{const w=im.naturalWidth||0;return w};
  function waitBigger(before,minW){ // 구글: 미리보기 창에 큰 원본 사진이 뜰 때까지 잠깐 기다려요
    return new Promise(res=>{const t0=Date.now();const iv=setInterval(()=>{
      const c=[...document.images].filter(i=>i.complete&&i.naturalWidth>=minW&&/^https?:/.test(i.currentSrc||i.src)&&!/gstatic\.com|google\.com\/(logos|images\/branding)/.test(i.currentSrc||i.src)&&!before.has(i.currentSrc||i.src)&&i.getBoundingClientRect().width>120);
      if(c.length){clearInterval(iv);c.sort((a,b)=>b.naturalWidth-a.naturalWidth);res(c[0].currentSrc||c[0].src)}
      else if(Date.now()-t0>3500){clearInterval(iv);res(null)}},150)})}
  document.addEventListener('click',async e=>{
    const im=e.composedPath().find(x=>x&&x.tagName==='IMG')||[...document.elementsFromPoint(e.clientX,e.clientY)].find(x=>x.tagName==='IMG');
    if(!im||busy||big(im)<60)return;
    busy=true;const thumb=im.currentSrc||im.src;let urls=[];
    if(isNaver){e.preventDefault();e.stopPropagation();urls=[naverOrig(thumb),thumb]}
    else{ // 구글은 클릭이 미리보기를 열게 두고, 큰 사진이 뜨면 그걸 가져가요
      if(big(im)>=500){e.preventDefault();e.stopPropagation();urls=[thumb]}
      else{say('⏳ 큰 사진 불러오는 중…');const before=new Set([...document.images].map(i=>i.currentSrc||i.src));const u=await waitBigger(before,400);urls=[u,thumb]}}
    say('⏳ 도우미로 보내는 중…');
    const res=await chrome.runtime.sendMessage({type:'pick',urls}).catch(()=>null);
    if(res&&res.ok){say(`✅ 「${res.name}」 완료! 다음 후보로 넘어가요`,'#0f7a4a')}
    else{busy=false;say(res&&res.why==='nohelper'?'도우미 탭이 닫혀 있어요. 도우미를 다시 열어 주세요':res&&res.why==='blocked'?'이 사진은 사이트가 막아 뒀어요. 다른 사진을 눌러 주세요':'다시 한 번 눌러 주세요','#b0302a')}
  },true);
  chrome.runtime.onMessage.addListener(m=>{if(m.type==='alldone'){say('🎉 이 월드컵은 사진이 다 찼어요! 도우미에서 묶어서 받기를 눌러 주세요','#0f7a4a')}});
})();
