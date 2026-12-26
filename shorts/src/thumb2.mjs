// ショートのサムネイル（2026/12/26 新しい型）。動画の一番の場面を大きく写し、短い言葉を2行のせる。
// 使い方：NODE_PATH=$(npm root -g) node src/thumb2.mjs 012 011 … → channel/thumb2-012.jpg（1080×1920、2MB未満）
// src/thumb2.json：{"012":{"t":秒,"z":拡大,"x":中心のx,"y":中心のy,"q":["1行目","2行目"]}}
import {createRequire} from 'node:module';import path from 'node:path';import {readFileSync,existsSync} from 'node:fs';import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),R=f=>readFileSync(path.join(root,f),'utf8');
const D=JSON.parse(R('src/thumb2.json')),br=await chromium.launch();
await Promise.all((process.argv[2]?process.argv.slice(2):Object.keys(D)).map(async no=>{const d=D[no];if(!d)throw Error('thumb2.json にない: '+no);
 const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(no,e);process.exitCode=1});await p.goto(pathToFileURL(path.join(root,'src/video.html')).href+'#'+no);
 const src=['src/lib.js',...(no[0]=='E'?['src/est.js']:[]),`src/${no}/scene.js`].map(R).join('')+d.q.join('');
 await p.evaluate(([s,t,x])=>setup(s,t,x),[JSON.parse(R(`src/${no}/script.json`)),JSON.parse(R(`build/${no}/timing.json`)),src]);
 await p.evaluate(d=>{const no=()=>{},keep={},txt=['header','card','pop2','clerkIn','cl0','foot','dots','meter','sub','tag','tx','box'].filter(k=>!(d.keep||[]).includes(k));for(const k of txt){keep[k]=window[k];window[k]=no} // 画面の札と字幕は消す
  const st=c.setTransform.bind(c),z=d.z||1,cp=(v,a)=>Math.min(0,Math.max(a,v)),dx=cp(540-d.x*z,1080*(1-z)),dy=cp(1250-d.y*z,1920*(1-z));c.setTransform=()=>st(z,0,0,z,dx,dy);render(d.t);c.setTransform=st;st(1,0,0,1,0,0);Object.assign(window,keep);
  const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(8,12,40,.72)');g.addColorStop(.7,'rgba(8,12,40,.35)');g.addColorStop(1,'rgba(8,12,40,0)');c.fillStyle=g;c.fillRect(0,0,1080,900);
  d.q.forEach((s,i)=>{const z=Math.min(285,980/[...s].length);c.save();c.translate(540,i?545:255);c.rotate(-.045);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;c.shadowOffsetY=14;tx(s,0,0,z,i?YE:WH,{f:DG,sw:z*.3,st:'#0b1030'});c.shadowColor='transparent';tx(s,0,0,z,i?YE:WH,{f:DG,sw:0});c.restore()})},d);
 await p.locator('#c').screenshot({path:path.join(root,`channel/thumb2-${no}.jpg`),type:'jpeg',quality:92})}));
await br.close();
