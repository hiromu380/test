// node src/long/kasanari.mjs L04 → 字幕が 顔・足・なかま・札の文字に 重なっている行を出す（絵は書き出さない）
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..'),EP=process.argv[2],tm=JSON.parse(readFileSync(path.join(root,'build',EP,'timing.json')));
const src=['long/lib.js','long/kit.js','long/kit2.js',EP+'/scene2.js',EP+'/scene.js'].map(f=>readFileSync(path.join(root,'src',f),'utf8')).join('');
const br=await chromium.launch({args:['--allow-file-access-from-files']}),p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});await p.goto(pathToFileURL(path.join(root,'src/long/long.html')).href+'#'+EP);await p.evaluate(([t,s])=>setup(t,s),[tm,src]);
console.log(EP+'\n'+await p.evaluate(()=>{let L=[],on=0;const M0=()=>{const m=c.getTransform();return(x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]};let B;const Y0=968,Y1=1032;
 // 線分・点が 字幕の箱に入るか
 const hit=(P,r)=>P.some(([x,y])=>x>B[0]-r&&x<B[1]+r&&y>Y0-r&&y<Y1+r);
 const od=doll;doll=function(x,y,k,o={}){if(on&&c.globalAlpha>.3){const f=M0(),s=f(1,0)[0]-f(0,0)[0],q=k,g=(lx,ly)=>f(x+lx*q,y-285*q+ly*q),z=Math.abs(s*q);if(z<2.3){const leg=[];for(const e of[-36,36])for(let i=0;i<=6;i++)leg.push(g(e,175+i*18));if(hit(leg,8))L.push('足')}if(z>.35&&z<2.3){const b=[];for(const e of[-60,0,60])for(let i=0;i<=6;i++)b.push(g(e,20+i*24));if(hit(b,6))L.push('体')}if(z>.35&&hit([g(0,-66),g(-50,-66),g(50,-66),g(0,-10),g(0,-130)],20*z))L.push('顔')}return od(x,y,k,o)};
 for(const[n,j,h]of[['clerkS','黒井',200],['fieldS','サテ',150]]){const o0=window[n];window[n]=function(x,y,k,o){if(on&&k>0){const f=M0(),P=[];for(let i=-2;i<=6;i++)P.push(f(x,y+i*h*k/5));if(hit(P,4))L.push(j)}return o0(x,y,k,o)}}
 // 後から 前の紙（rim）を かぶせた時は、足は見えていない
 const orm=rim;rim=function(n,y=905,...a){if(on&&M0()(0,y)[1]<975)L=L.filter(q=>q!='足'&&q!='体');return orm(n,y,...a)};
 const ot=tx;tx=function(s,x,y,z,col,o={}){if(on&&c.globalAlpha>.3){const f=M0(),k=Math.hypot(f(0,1)[1]-f(0,0)[1],f(0,1)[0]-f(0,0)[0]),[X,Y]=f(x,y),h=z*k*.42;if(Y+h>Y0&&Y-h<Y1&&X>B[0]&&X<B[1]&&Y<1080)L.push('札「'+s+'」')}return ot(s,x,y,z,col,o)};
 const R=[],id=Object.fromEntries(Object.entries(TM.id).map(([k,v])=>[v,k]));
 for(let i=0;i<S.length;i++){const a=LN[i][1];if(!a.length)continue;const v=TM['v'+i],e=TM['e'+i],s=new Set;for(const u of[.1,.5,.95,9]){const t=Math.min(u==9?e+.5:v+(e-v)*u,E[i]-.05);let l=a[0];if(a[1]&&t>=TM[SUB2[i]])l=a[1];c.save();c.font=`800 64px ${F}`;const w=c.measureText(l.replace(/[\[\]]/g,'')).width;c.restore();B=[960-w/2,960+w/2];L=[];on=1;try{render(t)}catch(_){}on=0;L.forEach(q=>s.add(q))}if(s.size)R.push(id[i]+'\t'+[...s].join(' ')+'\t'+a.join('／'))}
 return R.length?R.join('\n'):'重なりなし'}));await br.close();
