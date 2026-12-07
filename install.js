// 홈 화면에 앱처럼 저장하기: 서비스 워커 등록 + 기기별 안내 배너
(function(){
  if('serviceWorker' in navigator) addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
  const ua=navigator.userAgent;
  const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const android=/Android/.test(ua);
  const kakao=/KAKAOTALK/i.test(ua);
  const inapp=kakao||/Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|everytimeApp|DaumApps|band\//i.test(ua);
  const samsung=/SamsungBrowser/.test(ua);
  const iosOther=ios&&/CriOS|FxiOS|EdgiOS|Whale/.test(ua);
  let deferred=null;
  const J=window.JJ_INSTALL={standalone,ios,android,inapp,kakao,samsung,iosOther,
    get canPrompt(){return !!deferred},
    async prompt(){if(!deferred)return false;deferred.prompt();const r=await deferred.userChoice;deferred=null;hide();return r.outcome==='accepted'},
    openExternal(){const url=location.href.split('#')[0].replace(/[?&]app=1/,'');
      if(kakao){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(url);return}
      if(android){location.href='intent://'+url.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end';return}
      navigator.clipboard?.writeText(url).then(()=>alert('주소를 복사했어요. Safari를 열고 주소창에 붙여 넣어 주세요.'),()=>{})}};
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;render();document.dispatchEvent(new Event('jj-install'))});
  addEventListener('appinstalled',()=>{deferred=null;hide();try{localStorage.setItem('jj-installed','1')}catch(_){}});
  if(standalone)return;
  const KEY='jj-install-hide';
  let el=null;
  function dismissed(){try{return Date.now()-(+localStorage.getItem(KEY)||0)<3*864e5}catch(_){return false}}
  function hide(){el?.remove();el=null}
  function render(){
    if(dismissed()||!(ios||android))return;
    if(!/(^|\/)(index\.html)?$/.test(location.pathname))return; // 배너는 첫 화면에서만
    let msg,btn='';
    if(inapp){msg=`<b>앱처럼 쓰려면</b> ${ios?'Safari':'Chrome'}에서 열어야 해요`;btn=`<button data-x="ext">${ios&&!kakao?'주소 복사':'열기'}</button>`}
    else if(deferred){msg='<b>홈 화면에 앱으로 설치</b>하고 바로 열어요';btn='<button data-x="inst">설치</button>'}
    else if(ios){msg=`<b>홈 화면에 추가:</b> ${iosOther?'주소창의':'아래쪽'} <span class="shr">공유</span> → "홈 화면에 추가"`;btn='<a href="install.html">방법</a>'}
    else{msg=`<b>홈 화면에 추가:</b> 오른쪽 위 ⋮ 메뉴 → "${samsung?'현재 페이지 추가 → 홈 화면':'홈 화면에 추가'}"`;btn='<a href="install.html">방법</a>'}
    hide();el=document.createElement('div');el.id='inst';
    el.innerHTML=`<img src="icons/icon-192.png" alt=""><p>${msg}</p>${btn}<button class="x" data-x="close" aria-label="닫기">✕</button>`;
    el.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
      if(x==='close'){try{localStorage.setItem(KEY,Date.now())}catch(_){}hide()}
      else if(x==='inst')J.prompt();else if(x==='ext')J.openExternal()};
    document.body.appendChild(el)}
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',()=>setTimeout(render,1200));else setTimeout(render,1200);
})();
