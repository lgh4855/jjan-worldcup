// img/ 폴더의 사진 목록을 img/index.json으로 만들어요. 사이트는 이 목록을 보고 사진을 찾아서, 사진마다 확인 요청을 보내지 않아요.
// 사용법: node tools/build-photo-index.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','img'),out={};
for(const g of fs.readdirSync(root)){const d=path.join(root,g);if(!fs.statSync(d).isDirectory())continue;
 const m={};for(const f of fs.readdirSync(d)){const e=path.extname(f);if(!/^\.(jpe?g|png|webp)$/i.test(e))continue;m[f.normalize('NFC').slice(0,-e.length)]=e.slice(1)}
 if(Object.keys(m).length)out[g]=m}
fs.writeFileSync(path.join(root,'index.json'),JSON.stringify(out));
console.log('사진 목록:',Object.keys(out).length,'개 월드컵,',Object.values(out).reduce((a,m)=>a+Object.keys(m).length,0),'장');
