// 全回を10コマ/秒で描き、cust の位置と歩きを記録する。 node tools/audit.mjs 001 002 …
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';
const {chromium}=createRequire(import.meta.url)('playwright'),J=f=>JSON.parse(readFileSync(f)),b=await chromium.launch();
await Promise.all(process.argv.slice(2).map(async n=>{const p=await b.newPage({viewport:{width:200,height:200}});p.on('pageerror',e=>console.log('ERR',n,e.message));
await p.goto(new URL('../src/video.html',import.meta.url).href+'#'+n);await p.evaluate(([s,t])=>setup(s,t),[J(`src/${n}/script.json`),J(`build/${n}/timing.json`)]);
const r=await p.evaluate(()=>{const out=[];let lg=[];if(typeof cust!='function')return out;const o0=cust;cust=function(x,y,s,m,o={}){const M=c.getTransform();lg.push([M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f,s*Math.hypot(M.a,M.b),o.wk?[o.wk.d/s,o.wk.dir,!!o.wk.run,o.wk.st||1]:null,o.rot||0]);return o0(x,y,s,m,o)};
 let pv=null;for(let t=0;t<T-.05;t+=1/15){lg=[];render(t);if(pv&&pv.length==lg.length)lg.forEach((a,i)=>{const q=pv[i],dx=(a[0]-q[0])*15,dy=(a[1]-q[1])*15;if(a[3]||Math.abs(dx)>60&&Math.abs(dy)<40)out.push([+t.toFixed(2),i,Math.round(dx),a[3]?[a[3][1],a[3][2]?'run':'walk',q[3]?+((a[3][0]-q[3][0])*15/((a[3][2]?104/.38:84/.6)*a[3][3])).toFixed(2):null]:'--'])});pv=lg}return out});
// まとめる
const g={};for(const[t,i,dx,w]of r){const k=i+(w=='--'?' 足なし移動':' '+w[1]+' 向き'+w[0]);const L=g[k]??=[];const l=L.at(-1);if(l&&t-l.b<.2){l.b=t;l.dx.push(dx);if(w[2]!=null)l.c.push(w[2])}else L.push({a:t,b:t,dx:[dx],c:w[2]!=null&&w!='--'?[w[2]]:[]})}
let s='## '+n;for(const k in g)for(const l of g[k])if(l.b-l.a>.12)s+=`\n ${k} ${l.a}〜${l.b}秒 速さ${Math.min(...l.dx)}〜${Math.max(...l.dx)}px/s`+(l.c.length?` 足 平均${(l.c.reduce((a,b)=>a+b)/l.c.length).toFixed(1)} 最大${Math.max(...l.c)}回転/s`:'');console.log(s);await p.close()}));await b.close();
