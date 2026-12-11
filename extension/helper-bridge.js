// 도우미 페이지 ↔ 확장 프로그램 연결
document.documentElement.dataset.jjClip='1';
window.addEventListener('message',e=>{if(e.source!==window||!e.data||!e.data.jj)return;const d=e.data;
  if(d.jj==='target')chrome.runtime.sendMessage({type:'target',gid:d.gid,name:d.name,engine:d.engine,q:d.q,go:d.go});
  if(d.jj==='done')chrome.runtime.sendMessage({type:'done'})});
chrome.runtime.onMessage.addListener(m=>{if(m.type==='img')window.postMessage({jjFromExt:'img',gid:m.gid,name:m.name,data:m.data},'*')});
