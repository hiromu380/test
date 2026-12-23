// 全話共通: 描画の道具・チャンネルの型（受付・字幕・ハンコ）
const W=1080,H=1920,CX=540,F='"M PLUS Rounded 1c",sans-serif';
const INK='#14213d',WH='#fff',YE='#ffd60a',RE='#ff4d5e',BL='#1f8fff',GY='#5b6b8c';
const c=document.getElementById('c').getContext('2d');
let M,CR,L,S,E,T,IMP,TM,IM={};
const DG='"Dela Gothic One"',SM='"Shippori Mincho"';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pr=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,u)=>a+(b-a)*u;
const out=u=>1-(1-u)**3,back=u=>u<=0?0:1+2.7*(u-1)**3+1.7*(u-1)**2;
const hash=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
window.setup=async(script,tm,src='')=>{M=script;L=script.lines;CR=Object.values(script.cast).map(v=>'VOICEVOX:'+v.name).join(' / ');({S,E,impact:IMP}=tm);T=tm.total;TM=tm;
 for(const[k,l,o]of[['n',0,0],['o',0,1],['ln',34,0],['lo',34,1]]){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1200" viewBox="-350 -250 700 600">${(window.CLERK||clerk)(l,!!o)}</svg>`);await i.decode();IM[k]=i}
 const all=src+JSON.stringify(script); // src: 画面に出る文字を含むソース（必要な字のフォントを読むため）
 await document.fonts.load('800 40px '+F,[...new Set(all)].join(''));const ch=[...new Set(all)].join('');await document.fonts.load('40px '+DG,ch);await document.fonts.load('800 40px '+SM,ch);await document.fonts.ready};
function tx(s,x,y,z,col=WH,o={}){c.save();c.font=`${o.f==DG?400:800} ${z}px ${o.f||F}`;c.textAlign=o.al||'center';c.textBaseline='middle';c.lineJoin='round';
 const sw=o.sw??z*.24;if(sw){c.lineWidth=sw;c.strokeStyle=o.st||INK;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y);c.restore()}
function box(x,y,w,h,r,fill,st=INK,lw=7){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}}
function at(x,y,s,f,rot=0){if(s<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);f();c.restore()}
function fade(a,f){if(a<=0)return;c.save();c.globalAlpha*=a;f();c.restore()}
function rich(l,y,z){const p=l.split(/(\[[^\]]*\])/).filter(Boolean).map(s=>s[0]=='['?[s.slice(1,-1),YE]:[s,WH]);
 c.font=`800 ${z}px ${F}`;const w=p.map(q=>c.measureText(q[0]).width),tot=w.reduce((a,b)=>a+b,0);
 for(const pass of[0,1]){let x=-tot/2;p.forEach((q,i)=>{c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
  if(!pass){c.lineWidth=z*.3;c.strokeStyle=INK;c.strokeText(q[0],x,y)}else{c.fillStyle=q[1];c.fillText(q[0],x,y)}x+=w[i]})}}
function cloud(x,y,s,a=1){fade(a,()=>{c.fillStyle='#fff';c.beginPath();for(const[dx,dy,r]of[[-150,10,70],[-70,-40,95],[40,-55,110],[140,0,80],[0,30,90]]){c.moveTo(x+dx*s+r*s,y+dy*s);c.arc(x+dx*s,y+dy*s,r*s,0,7)}c.fill()})}
function sky(alt){const u=alt/2000,g=c.createLinearGradient(0,0,0,H);
 g.addColorStop(0,`rgb(${mix(70,30,u)},${mix(170,105,u)},${mix(245,215,u)})`);g.addColorStop(1,`rgb(${mix(190,95,u)},${mix(235,185,u)},255)`);c.fillStyle=g;c.fillRect(0,0,W,H)}
function streaks(t,k){c.save();c.strokeStyle='#fff';c.lineCap='round';for(let i=0;i<26;i++){const x=hash(i+3)*W,y=((hash(i+80)*H-t*(2500+hash(i)*1800))%(H+400)+H+400)%(H+400)-200;
 c.globalAlpha=.55*k;c.lineWidth=4+hash(i+7)*5;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+90+330*k);c.stroke()}c.restore()}
function header(){c.fillStyle=G;c.fillRect(0,0,W,206);c.fillStyle=P;c.fillRect(0,206,W,8);tx('No.'+M.no,60,150,58,P,{sw:0,al:'left',f:SM});tx('「'+M.title+'」',1020,150,66,P,{sw:0,al:'right',f:DG})}
// 係の者。k は大きさ、who は今しゃべっている人
function cl0(t,x,y,k,look){const i=S.findIndex((s,n)=>t>=s&&t<E[n]),me=i>=0&&L[i].speaker=='clerk',o=me&&TM.mouth[Math.floor(t*30)]>.045;at(x,y+(o?-6:0),k,()=>c.drawImage(IM[(look?'l':'')+(o?'o':'n')],-350,-250,700,600))}
function paper(){c.fillStyle=P;c.fillRect(0,0,W,H);c.fillStyle='rgba(47,111,98,.16)';for(let y=64;y<H;y+=64)c.fillRect(0,y,W,3);c.strokeStyle=G;c.lineWidth=10;c.strokeRect(36,36,1008,1848);c.fillStyle=G;c.fillRect(36,36,1008,170);tx('お問い合わせ票',80,124,64,P,{sw:0,al:'left',f:SM});tx('No.'+M.no,1000,124,64,P,{sw:0,al:'right',f:SM})}
function stampC(x,y,k,s,r=-.14){at(x,y,k,()=>{c.globalAlpha*=.95;box(-330,-105,660,210,24,P,R,20);c.lineWidth=5;c.strokeStyle=R;c.beginPath();c.roundRect(-306,-81,612,162,10);c.stroke();tx(s,0,6,Math.min(126,560/s.length),R,{sw:0,f:DG})},r)}
function sub(t){const i=S.findIndex((s,k)=>t>=s&&t<E[k]);if(i<0||!L[i].sub.length)return;let ls=L[i].sub,s0=S[i];for(const[m,x]of L[i].then||[])if(t>=TM[m]){ls=x;s0=TM[m]}const u=i==0?1:pr(t,s0,s0+.14);
 at(CX,1390,mix(.88,1,out(u)),()=>ls.forEach((l,k)=>rich(l,(k-.5)*102,l.length>16?66:74)))}
function city(base){for(let i=0;i<9;i++){const h=250+hash(i+9)*420,x=i*130-30;c.fillStyle=['#7f9cc9','#93aed6','#6d8abb'][i%3];c.fillRect(x,base-h,118,h);
   c.fillStyle='rgba(255,255,255,.55)';for(let a=0;a<3;a++)for(let b=0;b<h/70-1;b++)if(hash(i*31+a*7+b)>.3)c.fillRect(x+16+a*32,base-h+24+b*70,20,32)}
  c.fillStyle='#5cc26a';c.fillRect(0,base,W,H*4);c.fillStyle='#48a957';c.fillRect(0,base,W,22)}
// 苦情客。mood: ok / wow / angry、up: 両手を上げる
function client(x,y,s,mood,up=0,rot=0){at(x,y,s,()=>{c.lineCap='round';c.strokeStyle=INK;c.lineWidth=20;c.beginPath();
 for(const e of[-1,1]){c.moveTo(e*24,170);c.lineTo(e*(24+up*22),250);c.moveTo(e*45,45);c.lineTo(e*(70+up*45),110-up*170)}c.lineWidth=34;c.strokeStyle=WH;c.stroke();c.lineWidth=20;c.strokeStyle=INK;c.stroke();
 c.fillStyle='#ffb703';c.lineWidth=9;c.beginPath();c.roundRect(-55,0,110,175,40);c.fill();c.stroke();c.fillStyle='#ffe0c2';c.beginPath();c.arc(0,-70,68,0,7);c.fill();c.stroke();
 c.fillStyle=INK;for(const e of[-22,22]){c.beginPath();c.arc(e,-72,mood=='wow'?11:8,0,7);c.fill()}c.lineWidth=7;c.beginPath();
 if(mood=='ok')c.arc(0,-52,16,.15*Math.PI,.85*Math.PI);else{c.ellipse(0,-36,17,22,0,0,7);c.fill();if(mood=='angry'){c.beginPath();c.moveTo(-40,-104);c.lineTo(-12,-92);c.moveTo(40,-104);c.lineTo(12,-92)}}c.stroke()},rot)}
function heads(t){const z=s=>Math.min(215,940/s.length);tx(M.q[0],CX,340,z(M.q[0]),K,{sw:0,f:DG});tx(M.q[1],CX,570,z(M.q[1])*(t>=S[1]&&t<TM.beat1?1.047+.037*Math.sin(t*22):1),R,{sw:0,f:DG})}
// 冒頭: 着信 → 苦情 → 「……」（t < S[2]）
function intro(t){paper();heads(t);cl0(t,CX+(t<.65?Math.sin(t*140)*9:0),955,.95+.05*pr(t,TM.beat1,S[2]),false);
 if(t<.75){tx('プルルル',220,745,72,K,{f:DG,st:P});tx('プルルル',860,745,72,K,{f:DG,st:P})}
 if(t>=TM.beat1+.15)at(CX,725,back(pr(t,TM.beat1+.15,TM.beat1+.4)),()=>tx('……',0,0,110,K,{f:DG,st:P}));
 if(t>=S[1]&&t<TM.beat1+.1){const s=back(pr(t,S[1],S[1]+.2));at(215,775,s,()=>tx('怒',0,0,100,R,{f:DG,st:P}),-.2);at(880,770,s,()=>tx('怒',0,0,100,R,{f:DG,st:P}),.2)}}
// 締め: ハンコ → 次の着信。最後の2行（決めゼリフ・無音）に合わせる
function outro(t){const n=S.length-1,h=TM.stamp??S[n-1]+.1,k=t>=h&&t<h+.35?18*(1-pr(t,h,h+.35)):0,nx=t>=S[n];c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k);paper();
  heads(0);cl0(t,CX+(nx&&!M.greet&&(t-S[n]-.15)%.8<.55?Math.sin(t*140)*9:0),955,.95,false);
  if(t>=h-.12)stampC(CX,1165,mix(2.6,1.25,pr(t,h-.12,h)),M.stamp);
  if(nx){const u=back(pr(t,S[n]+.1,S[n]+.4));at(CX,1480,u,()=>{box(-440,-120,880,240,30,G,K,10);const g=M.greet||['着信中… 次の苦情 No.'+M.next[0],'「'+M.next[1]+'」'];tx(g[0],0,-58,50,P,{sw:0,f:SM});tx(g[1],0,40,Math.min(78,M.greet?800/g[1].length:78),YE,{sw:0,f:DG})})}
  tx(CR,CX,1660,38,K,{sw:0});c.restore()}
function night(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1238');g.addColorStop(1,'#26326e');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<70;i++){c.globalAlpha=.4+.6*hash(i+40);c.beginPath();c.arc(hash(i)*W,hash(i+9)*H,2+3*hash(i+70),0,7);c.fill()}c.globalAlpha=1}
function tag(s,x,y,k,col=WH){at(x,y,k,()=>{c.font=`800 50px ${F}`;const w=c.measureText(s).width+56;box(-w/2,-42,w,84,42,col);tx(s,0,2,50,INK,{sw:0})})}

// ---- No.005 以降の部品 ----
const FLR=1200;
function eio(u){return u*u*(3-2*u)}
const on=(t,i)=>t>=S[i]&&t<S[i+1],talk=(t,who)=>{const i=S.findIndex((s,n)=>t>=s&&t<E[n]);return i>=0&&L[i].speaker==who&&TM.mouth[Math.floor(t*30)]>.045};
// 客。mood: ok/flat/angry/wow。o: up 両手, wk 歩き（gait の o）, rot, face 顔色, talk 口パク, arm 片手だけ上げる
function cust(x,y,s,mood,o={}){at(x,y,s,()=>{const up=o.up||0,g=o.wk&&gait(o.wk,s),fs=g?g.dir*13:0,hand=e=>{const u=o.arm===e?1:up;c.moveTo(e*45,45);c.lineTo(e*(70+u*45),110-u*170)};
 const ink=(f,w=20)=>{c.lineCap=c.lineJoin='round';c.lineWidth=w+14;c.strokeStyle=WH;f();c.lineWidth=w;c.strokeStyle=INK;f()};
 // 奥の手足 → 体 → 手前の手足
 if(g){const free=e=>!up&&o.arm!==e,n=-g.dir;ink(()=>g.leg(1));ink(()=>g.leg(0));c.save();g.lean();ink(()=>{if(free(-n))g.arm(1);else{c.beginPath();hand(-n);c.stroke()}if(!free(n)){c.beginPath();hand(n);c.stroke()}else g.arm(0)})}
 else ink(()=>{c.beginPath();for(const e of[-1,1]){c.moveTo(e*24,165);c.lineTo(e*(24+up*14),250);hand(e)}c.stroke()});
 const bw=g?48:55;c.lineJoin='miter';c.fillStyle=o.shirt||'#ffb703';c.lineWidth=9;c.strokeStyle=INK;c.beginPath();c.roundRect(-bw,0,bw*2,175,40);c.fill();c.stroke();if(g&&!up&&o.arm!==-g.dir){c.lineJoin='round';c.lineWidth=20;g.arm(0);c.lineWidth=9}
 c.fillStyle=o.face||'#ffe0c2';c.beginPath();c.arc(0,-70,68,0,7);c.fill();c.stroke();c.save();c.translate(fs,0);
 c.fillStyle=INK;for(const e of[-22,22]){c.beginPath();c.arc(e,-72,mood=='wow'?11:8,0,7);c.fill()}c.lineWidth=7;
 if(mood=='angry'){c.beginPath();c.moveTo(-40,-104);c.lineTo(-12,-92);c.moveTo(40,-104);c.lineTo(12,-92);c.stroke()}
 c.beginPath();if(o.talk||mood=='wow'&&o.talk!==false){c.ellipse(0,-36,17,22,0,0,7);c.fill()}else if(mood=='ok')c.arc(0,-52,16,.15*Math.PI,.85*Math.PI);else{c.moveTo(-14,-38);c.lineTo(14,-38)}c.stroke();c.restore();if(o.on)o.on(fs);if(g)c.restore()},o.rot||0)}
// 歩き・走り。足は「地面を進んだ距離」から決めるので、足がすべらない。
// o.d: 進んだ距離(px)、o.dir: 1 右へ／-1 左へ、o.run: 走る、o.st: 歩幅の倍率、o.k: 動きの大きさ 0〜1（歩き始めと止まるとき）、o.sl: 地面の坂（ラジアン。右上がりが正）
const HIP=160,FOOT=250,LEG=48.5; // 腰の高さ、足もと、ももとすねの長さ（体の座標）
function gait(o,s){const run=o.run,dir=o.dir||1,k=o.k??1,A=(run?52:42)*(o.st||1),D=run?.38:.6,cyc=2*A/D,p=o.d/s/cyc,md=x=>x-Math.floor(x),tn=Math.tan(o.sl||0),LG=mix(45.5,LEG,k);
 const foot=i=>{const u=md(p+i*.5);let x,h=0,r=0;if(u<D){x=A*(1-2*u/D);r=u>D*.75?(u/D-.75)*1.6:0}else{const w=(u-D)/(1-D),q=w*w*(3-2*w);x=mix(-A,A,q);h=(run?50:24)*Math.sin(Math.PI*Math.pow(w,run?.72:.85));r=(run?1.15:.55)*Math.sin(Math.PI*Math.pow(w,.6))*(1-w)+(w>.7?-(w-.7)*.7:0)}
  return{x:x*k*dir,y:FOOT-h*k-x*k*dir*tn,r:r*k,st:u<D}};
 const F=[foot(0),foot(1)];let hy=HIP+(run?7:1)*k-(run?8*(1+Math.cos(4*Math.PI*(p-(D+.5)/2)))*k:0);for(const f of F)if(f.st)hy=Math.max(hy,f.y-Math.sqrt(Math.max(0,4*LG*LG-f.x*f.x))+.5);
 const bend=(ax,ay,bx,by,l,e)=>{const dx=bx-ax,dy=by-ay,q=Math.min(2*l-.1,Math.hypot(dx,dy))||1,h=Math.sqrt(l*l-q*q/4),n=Math.hypot(dx,dy)||1;return[(ax+bx)/2+e*h*dy/n,(ay+by)/2-e*h*dx/n]};
 const lean=(run?.15:.045)*k*dir;
 return{dir,p,F,leg(i){const f=F[i],[a,b]=bend(0,hy,f.x,f.y,LG,dir);c.beginPath();c.moveTo(0,hy);c.lineTo(a,b);c.lineTo(f.x,f.y);c.lineTo(f.x+dir*17*Math.cos(f.r),f.y+17*Math.sin(f.r)-dir*17*tn*(f.st?1:0));c.stroke()},
  // 上半身は腰を中心に前へかたむける
  lean(){c.translate(0,hy);c.rotate(lean);c.translate(0,-HIP)},
  arm(i){const w=-Math.cos(2*Math.PI*(p+i*.5-(run?.02:0)))*k,a=(run?.95:.6)*w,e=(run?1.75:.35+.25*Math.max(0,w)),x0=dir*(i?6:-4),y0=52,x1=x0+dir*Math.sin(a)*40,y1=y0+Math.cos(a)*40;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineTo(x1+dir*Math.sin(a+e)*38,y1+Math.cos(a+e)*38);c.stroke()}}}
// 歩いて移動する。時刻 a〜b で x0 → x1。最初と最後だけゆっくり。{x, wk} を返す（動いていないとき wk は null）
const trap=(u,k=.14)=>{const v=1/(1-k);return u<k?v*u*u/2/k:u>1-k?1-v*(1-u)*(1-u)/2/k:v*(u-k/2)};
function trav(t,a,b,x0,x1,o={}){const x=mix(x0,x1,trap(pr(t,a,b)));return{x,wk:t>a&&t<b&&x0!=x1?{d:Math.abs(x-x0),dir:Math.sign(x1-x0),k:Math.min(1,(t-a)/.1,(b-t)/.14),...o}:null}}
// 図の横に出る小さな客（話しているときだけ）
function side(t,mood,o={}){const i=S.findIndex((s,n)=>t>=s&&t<E[n]);if(i>=0&&L[i].speaker=='client')cust(900,1080,.72*back(pr(t,S[i],S[i]+.2)),mood,{talk:talk(t,'client'),...o})}
function clerkIn(t,x=150,y=1130){const i=S.findIndex((s,n)=>t>=s&&t<E[n]);if(i>=0&&L[i].speaker=='clerk')cl0(t,x,y,.42,true)}
// 上のダイヤル。k: 0〜1
function meter(label,k,val){box(110,246,860,150,36,INK,'#6f83c4',5);c.font=`800 48px ${F}`;const w=c.measureText(label).width,x=170+w,l=690-x;tx(label,145,324,48,'#b8c7e6',{sw:0,al:'left'});box(x,298,l,46,23,'#33456e',INK,0);if(k>.01)box(x,298,Math.max(46,l*k),46,23,k>.6?RE:YE,INK,0);
 c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.arc(x+23+(l-46)*k,321,35,0,7);c.fill();c.stroke();tx(val,945,324,68,WH,{sw:0,al:'right'})}
function card(label,val,x=765,y=488,w=410,col=RE){box(x-w/2,y-58,w,116,30,WH,INK,7);c.font=`800 62px ${F}`;const vw=c.measureText(val).width;c.font=`800 42px ${F}`;const lw=c.measureText(label).width;tx(label,x-w/2+28,y+3,Math.min(42,42*(w-74-vw)/lw),INK,{sw:0,al:'left'});tx(val,x+w/2-26,y+3,62,col,{sw:0,al:'right'})}
function pop2(t,s,a,b,x,y,z,o={}){if(t>=a&&t<b)at(x,y,back(pr(t,a,a+.22)),()=>tx(s,0,0,z,o.col||YE,{f:DG}),o.rot??-.05)}
function dots(t,a,b,x,y){pop2(t,'……',a,b,x,y,110,{col:WH,rot:0})}
function foot(s){tx(s,CX,1560,38,WH,{sw:9})}
function grass(y=FLR){c.fillStyle='#5cc26a';c.fillRect(0,y,W,H);c.fillStyle='#48a957';c.fillRect(0,y,W,22)}
function shake(t,a,d,k){return t>=a&&t<a+d?k*(1-pr(t,a,a+d)):0}
function sunF(x,y,r,mood,t=0,col='#ffcf33'){c.save();c.translate(x,y);c.strokeStyle=INK;c.lineWidth=8;c.fillStyle=col=='#ffcf33'?'#ff9f1c':col;c.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12+t*.25,q=i%2?r*1.38:r*1.08;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();c.stroke();c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke();
 c.fillStyle=INK;c.lineCap='round';c.lineWidth=r*.07;for(const e of[-1,1]){c.beginPath();if(mood=='zz'){c.moveTo(e*r*.42,-r*.05);c.lineTo(e*r*.18,-r*.05);c.stroke()}else{c.arc(e*r*.3,-r*.08,r*.09,0,7);c.fill()}}c.beginPath();if(mood=='wow'){c.ellipse(0,r*.34,r*.2,r*.26,0,0,7);c.fill()}else{c.arc(0,r*.1,r*.26,.15*Math.PI,.85*Math.PI);c.stroke()}c.restore()}
// 地球。rot: 大陸の回り具合、tilt: 地軸の傾き（ラジアン）
function globeF(x,y,r,rot,tilt=0,axis=false){c.save();c.translate(x,y);c.rotate(tilt);if(axis){c.strokeStyle=RE;c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(0,-r*1.35);c.lineTo(0,r*1.35);c.stroke()}
 c.fillStyle=BL;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.save();c.clip();c.fillStyle='#58c46a';for(const[lo,la,p,q]of[[0,-.42,.5,.3],[.75,.2,.36,.46],[1.9,-.3,.62,.36],[2.7,.5,.3,.22],[3.7,-.15,.42,.42],[4.9,.25,.4,.5],[5.5,-.55,.4,.2]]){const a=lo+rot,z=Math.cos(a);if(z<=-.1)continue;c.beginPath();c.ellipse(Math.sin(a)*r*.95,la*r,p*r*Math.max(.12,z)*.8,q*r*.75,0,0,7);c.fill()}c.restore();c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.restore()}
function snow(t,k){if(k<=0)return;c.save();c.fillStyle=WH;c.globalAlpha=k;for(let i=0;i<60;i++){const x=(hash(i)*W+Math.sin(t*1.3+i)*30+W)%W,y=(hash(i+50)*FLR+t*(90+90*hash(i+9)))%FLR;if(y<214)continue;c.beginPath();c.arc(x,y,5+7*hash(i+3),0,7);c.fill()}c.restore()}
// 1話分の進行。scene: 本編を描く関数、quiet: 字幕を消す区間 [[開始,終了]]
// M.hook: 新しい出だし（No.043〜）。最初の1行のあいだ、本編のその時刻（例 'S8+.1'）の絵を先に見せる
function when(e){const[,k,d]=/^([A-Za-z]\w*?)([+-][\d.]+)?$/.exec(e),i=/^([SE])(\d+)$/.exec(k);return(i?TM[i[1]][i[2]]:TM[k])+Number(d||0)}
function play(scene,quiet=()=>[]){window.render=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const n=S.length-1;if(M.hook&&t<S[1])scene(when(M.hook)+t);else if(t<S[2])intro(t);else if(t<S[n-1])scene(t);else outro(t);if(!quiet().some(([a,b])=>t>=a&&t<b))sub(t)}}

// ---- No.012 の動物（No.020 でも使う） ----
function hen(x,y,s,t,run){at(x,y+(run?-Math.abs(Math.sin(t*18))*14:0),s,()=>{c.strokeStyle=INK;c.lineWidth=8;c.lineCap='round';c.lineJoin='round';const w=run?Math.sin(t*26)*22:0;c.strokeStyle='#e08a1e';c.lineWidth=11;c.beginPath();c.moveTo(-14,-52);c.lineTo(-18+w,0);c.lineTo(-38+w,0);c.moveTo(22,-52);c.lineTo(24-w,0);c.lineTo(4-w,0);c.stroke();c.strokeStyle=INK;c.lineWidth=8;
 c.fillStyle=WH;c.beginPath();c.moveTo(-62,-190);c.quadraticCurveTo(-20,-120,40,-130);c.lineTo(104,-186);c.quadraticCurveTo(110,-60,30,-46);c.quadraticCurveTo(-60,-36,-84,-130);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(-62,-186,40,0,7);c.fill();c.stroke();
 c.fillStyle=RE;c.beginPath();for(const[a,b]of[[-84,-226],[-62,-236],[-40,-226]]){c.moveTo(a+14,b);c.arc(a,b,14,0,7)}c.fill();c.fillStyle='#ffb020';c.beginPath();c.moveTo(-98,-196);c.lineTo(-136,-182);c.lineTo(-98,-170);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(-72,-192,7,0,7);c.fill();c.beginPath();c.arc(30,-104,26,.2,2.8);c.stroke()})}
// ティラノサウルス。左向き、足もとが (x,y)。j: 口の開き 0〜1
function rexD(x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=INK;c.lineWidth=13;c.lineJoin='round';c.lineCap='round';const g='#6bbf59',d='#4f9e42',ph=o.ph,L=(q,cl,e)=>{const w=ph==null?0:Math.cos(ph+e)*80,h=ph==null?0:Math.max(0,Math.sin(ph+e))*70;c.fillStyle=cl;c.beginPath();c.moveTo(q-60,-250);c.lineTo(q+80,-250);c.lineTo(q+42+w,-110-h);c.lineTo(q+38+w,-h);c.lineTo(q-78+w,-h);c.lineTo(q-66+w,-32-h);c.lineTo(q-22+w,-46-h);c.closePath();c.fill();c.stroke()};
 L(120,d,Math.PI);c.fillStyle=g;c.beginPath();c.moveTo(-120,-560);c.quadraticCurveTo(60,-520,190,-400);c.quadraticCurveTo(330,-330,470,-390);c.quadraticCurveTo(360,-200,170,-190);c.quadraticCurveTo(-40,-170,-110,-300);c.quadraticCurveTo(-150,-400,-190,-440);c.closePath();c.fill();c.stroke();
 c.fillStyle='#d9efb8';c.beginPath();c.moveTo(-140,-400);c.quadraticCurveTo(-90,-220,60,-196);c.quadraticCurveTo(-30,-290,-60,-400);c.closePath();c.fill();L(20,g,0);
 c.lineWidth=22;c.strokeStyle=INK;c.beginPath();c.moveTo(-100,-350);c.lineTo(-150,-330);c.lineTo(-168,-352);c.moveTo(-150,-330);c.lineTo(-172,-322);c.stroke();c.lineWidth=13;
 c.save();c.translate(-120,-560);const j=o.j||0;c.save();c.rotate(-j*.42);c.fillStyle=g;c.beginPath();c.moveTo(40,34);c.lineTo(-230,54);c.lineTo(-222,92);c.lineTo(20,108);c.closePath();c.fill();c.stroke();c.fillStyle=WH;c.lineWidth=6;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-210+i*38,52);c.lineTo(-191+i*38,28);c.lineTo(-172+i*38,50);c.closePath();c.fill();c.stroke()}c.restore();
 c.lineWidth=13;c.fillStyle=g;c.beginPath();c.moveTo(60,60);c.lineTo(-252,36);c.quadraticCurveTo(-276,-50,-190,-74);c.lineTo(-90,-120);c.quadraticCurveTo(50,-130,76,-20);c.closePath();c.fill();c.stroke();c.fillStyle=WH;c.lineWidth=6;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-234+i*40,38+i*3);c.lineTo(-214+i*40,68+i*3);c.lineTo(-196+i*40,41+i*3);c.closePath();c.fill();c.stroke()}
 c.beginPath();c.arc(-70,-62,26,0,7);c.fill();c.lineWidth=8;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(-70+(o.look??-8),-58,11,0,7);c.fill();c.lineWidth=12;c.beginPath();c.moveTo(-108,-100);c.lineTo(-40,-84);c.stroke();c.fillStyle=INK;c.beginPath();c.arc(-226,-28,8,0,7);c.fill();c.restore();c.restore()}
// ---- No.011 のアリ（No.020 でも使う） ----
// アリ。L: 体の長さ(px)、足もとが (x,y)、左向き。f: つぶれ具合 0〜1、ph: 歩く足
function ant(x,y,L,o={}){const f=o.f||0,s=L/400;c.save();c.translate(x,y);c.scale(s,s);const by=mix(-150,-62,f);c.strokeStyle=INK;c.fillStyle='#5b3428';c.lineCap='round';c.lineJoin='round';c.lineWidth=17;
 [-70,0,70].forEach((q,i)=>{for(const e of[0,1]){const w=o.ph!=null?Math.sin(o.ph+i*2+e*3)*22:0,fx=q*1.5+(e?26:-26)+w+(q||(e?40:-40))*f*1.6;c.beginPath();c.moveTo(q*.4,by+10);c.lineTo(q*1.1+(e?22:-22)+q*f,by-mix(26,-10,f));c.lineTo(fx,-6);c.stroke()}});
 c.lineWidth=10;c.beginPath();c.ellipse(125,by-14+14*f,92,66,.15,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(0,by,56,40,0,0,7);c.fill();c.stroke();const hy=by-24+44*f;
 c.lineWidth=12;c.beginPath();c.moveTo(-140,hy-44);c.lineTo(-172,hy-104+70*f);c.lineTo(-226,hy-92+80*f);c.moveTo(-108,hy-48);c.lineTo(-112,hy-116+70*f);c.lineTo(-160,hy-140+90*f);c.stroke();
 c.lineWidth=10;c.beginPath();c.arc(-118,hy,60,0,7);c.fill();c.stroke();c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=6;
 for(const e of[-152,-104]){c.beginPath();c.arc(e,hy-10,19,0,7);c.fill();c.stroke();if(f>.6){c.beginPath();c.moveTo(e-9,hy-19);c.lineTo(e+9,hy-1);c.moveTo(e+9,hy-19);c.lineTo(e-9,hy-1);c.stroke()}else{c.save();c.fillStyle=INK;c.beginPath();c.arc(e-4,hy-9,9,0,7);c.fill();c.restore()}}
 c.lineWidth=6;c.strokeStyle=WH;c.beginPath();if(f>.6)c.arc(-128,hy+38,13,Math.PI*1.1,Math.PI*1.9);else c.arc(-128,hy+20,15,.15*Math.PI,.85*Math.PI);c.stroke();c.restore()}
// ---- No.013 以降の部品 ----
// 画面ゆれ。k: 強さ
function quake(t,k,f){c.save();if(k){c.translate(CX+Math.sin(t*95)*k,960+Math.cos(t*80)*k);c.scale(1.05,1.05);c.translate(-CX,-960)}f();c.restore()}
function arrow(x0,y0,x1,y1,col=YE,w=12){const a=Math.atan2(y1-y0,x1-x0),h=w*2.6;c.save();c.strokeStyle=c.fillStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1-Math.cos(a)*h,y1-Math.sin(a)*h);c.stroke();c.translate(x1,y1);c.rotate(a);c.beginPath();c.moveTo(0,0);c.lineTo(-h*1.5,-h*.8);c.lineTo(-h*1.5,h*.8);c.closePath();c.fill();c.restore()}
function cloudG(x,y,s,col){c.fillStyle=col;c.beginPath();for(const[dx,dy,r]of[[-150,10,70],[-70,-40,95],[40,-55,110],[140,0,80],[0,30,90]]){c.moveTo(x+dx*s+r*s,y+dy*s);c.arc(x+dx*s,y+dy*s,r*s,0,7)}c.fill()}
function house(x,y,s){at(x,y,s,()=>{box(-130,-190,260,190,6,'#fff3dc',INK,9);c.fillStyle='#d9534f';c.strokeStyle=INK;c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-170,-180);c.lineTo(0,-310);c.lineTo(170,-180);c.closePath();c.fill();c.stroke();box(-100,-150,80,70,6,'#9fd6ff',INK,8);box(30,-130,70,130,6,'#a5683a',INK,8)})}
// ---- No.021 以降の部品（cust の o.shirt: 服の色、o.on: 体の座標で上に描き足す関数） ----
const SHIRT=['#5aa9e6','#7bc67e','#ef8fa8','#b79ced','#f28f6b','#8fd3c8'];
const OLD=(fs=0)=>{c.fillStyle='#f1f1f1';c.strokeStyle=INK;c.lineWidth=7;for(const e of[-1,1]){c.beginPath();for(const[x,y,r]of[[62,-92,24],[70,-62,22],[46,-124,20]]){c.moveTo(e*x+r,y);c.arc(e*x,y,r,0,7)}c.stroke();c.fill()}c.save();c.translate(fs,0);c.lineWidth=6;c.beginPath();for(const e of[-1,1]){c.moveTo(e*22+20,-72);c.arc(e*22,-72,20,0,7)}c.moveTo(-3,-72);c.lineTo(3,-72);c.stroke();c.fillStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(-30,-48);c.quadraticCurveTo(0,-62,30,-48);c.quadraticCurveTo(0,-38,-30,-48);c.fill();c.stroke();c.restore()};
function fishF(x,y,s,rot=0,flip=1,col='#ff8a3c',mood='ok'){at(x,y,s,()=>{c.scale(flip,1);c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(62,0);c.lineTo(118,-44);c.lineTo(118,44);c.closePath();c.fill();c.stroke();c.beginPath();c.ellipse(0,0,84,48,0,0,7);c.fill();c.stroke();c.fillStyle=WH;c.beginPath();c.arc(-42,-10,17,0,7);c.fill();c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(-45,-9,mood=='ok'?8:5,0,7);c.fill();c.lineWidth=7;c.beginPath();if(mood=='ok')c.arc(-66,12,12,.1,1.6);else c.ellipse(-68,16,7,10,0,0,7);c.stroke()},rot)}
function bubble(x,y,s=1){c.fillStyle='rgba(190,230,255,.22)';c.strokeStyle='#cfeaff';c.lineWidth=9*s;c.beginPath();c.arc(x,y,108*s,0,7);c.fill();c.stroke()}
function clip(x,y,w,h,f){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();f();c.restore()}
// 夜空の背景に、柱などの下の端を溶かす
function melt(x,w,y0=1130,y1=1370){c.save();const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1238');g.addColorStop(1,'#26326e');c.fillStyle=g;for(let y=y0;y<y1;y+=8){c.globalAlpha=Math.min(1,(y-y0)/(y1-y0-40));c.fillRect(x,y,w,8)}c.restore()}
// ---- No.033 以降の部品 ----
// 車。足もと（タイヤの下）の中央が (x,y)、右向き。o: d 進んだ距離(px)、mood/talk/up 運転する客（null なら無人）、rot
function carF(x,y,s,col='#1f8fff',o={}){at(x,y,s,()=>{c.strokeStyle=INK;c.lineWidth=11;c.lineJoin='round';c.fillStyle='#d5efff';c.beginPath();c.moveTo(-150,-150);c.lineTo(-105,-275);c.lineTo(85,-275);c.lineTo(150,-150);c.closePath();c.fill();if(o.mood){c.save();c.clip();cust(10,-155,.72,o.mood,{talk:o.talk,up:o.up||0});c.restore()}c.beginPath();c.moveTo(-150,-150);c.lineTo(-105,-275);c.lineTo(85,-275);c.lineTo(150,-150);c.closePath();c.stroke();
 c.fillStyle=col;c.beginPath();c.roundRect(-240,-160,480,120,[30,46,24,24]);c.fill();c.stroke();box(196,-136,40,34,10,'#ffe98a',INK,8);box(-238,-136,26,34,8,RE,INK,8);
 for(const e of[-135,135]){c.fillStyle='#2b3350';c.beginPath();c.arc(e,-42,46,0,7);c.fill();c.stroke();c.fillStyle='#cfd6e2';c.beginPath();c.arc(e,-42,20,0,7);c.fill();c.save();c.translate(e,-42);c.rotate((o.d||0)/46/s);c.lineWidth=7;c.beginPath();c.moveTo(-18,0);c.lineTo(18,0);c.moveTo(0,-18);c.lineTo(0,18);c.stroke();c.restore();c.lineWidth=11}},o.rot||0)}
function room(){c.fillStyle='#ffeccc';c.fillRect(-60,206,W+120,H);c.fillStyle='#ffe0b0';for(let i=-1;i<9;i++)c.fillRect(i*150-20,206,75,H);c.fillStyle='#c08a55';c.fillRect(-60,FLR,W+120,H);c.fillStyle='#9a6c40';c.fillRect(-60,FLR,W+120,20)}
function tears(t,x,y,s=1){for(const e of[-1,1])for(let i=0;i<4;i++){const u=(t*1.1+i/4+(e>0?.12:0))%1;fade(1-u*.6,()=>{c.fillStyle='#6cc3ff';c.beginPath();c.arc(x+e*(30+u*62)*s,y+(u*u*210-u*50)*s,(9-u*2)*s,0,7);c.fill()})}}
function treeF(x,y,s){at(x,y,s,()=>{box(-16,-170,32,170,6,'#a5683a',INK,8);c.fillStyle='#4fae5c';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(0,-220,85,0,7);c.fill();c.stroke()})}
