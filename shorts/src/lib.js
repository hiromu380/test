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
 for(const[k,l,o]of[['n',0,0],['o',0,1],['ln',34,0],['lo',34,1]]){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1200" viewBox="-350 -250 700 600">${clerk(l,!!o)}</svg>`);await i.decode();IM[k]=i}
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
function stampC(x,y,k,s,r=-.14){at(x,y,k,()=>{c.globalAlpha*=.95;box(-330,-105,660,210,24,P,R,20);c.lineWidth=5;c.strokeStyle=R;c.beginPath();c.roundRect(-306,-81,612,162,10);c.stroke();tx(s,0,6,126,R,{sw:0,f:DG})},r)}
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
function heads(t){tx(M.q[0],CX,340,215,K,{sw:0,f:DG});tx(M.q[1],CX,570,t>=S[1]&&t<TM.beat1?225+8*Math.sin(t*22):215,R,{sw:0,f:DG})}
// 冒頭: 着信 → 苦情 → 「……」（t < S[2]）
function intro(t){paper();heads(t);cl0(t,CX+(t<.65?Math.sin(t*140)*9:0),955,.95+.05*pr(t,TM.beat1,S[2]),false);
 if(t<.75){tx('プルルル',220,745,72,K,{f:DG,st:P});tx('プルルル',860,745,72,K,{f:DG,st:P})}
 if(t>=TM.beat1+.15)at(CX,725,back(pr(t,TM.beat1+.15,TM.beat1+.4)),()=>tx('……',0,0,110,K,{f:DG,st:P}));
 if(t>=S[1]&&t<TM.beat1+.1){const s=back(pr(t,S[1],S[1]+.2));at(215,775,s,()=>tx('怒',0,0,100,R,{f:DG,st:P}),-.2);at(880,770,s,()=>tx('怒',0,0,100,R,{f:DG,st:P}),.2)}}
// 締め: ハンコ → 次の着信。最後の2行（決めゼリフ・無音）に合わせる
function outro(t){const n=S.length-1,h=S[n-1]+.1,k=t>=h&&t<h+.35?18*(1-pr(t,h,h+.35)):0,nx=t>=S[n];c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k);paper();
  heads(0);cl0(t,CX+(nx&&(t-S[n]-.15)%.8<.55?Math.sin(t*140)*9:0),955,.95,false);
  if(t>=h-.12)stampC(CX,1165,mix(2.6,1.25,pr(t,h-.12,h)),M.stamp);
  if(nx){const u=back(pr(t,S[n]+.1,S[n]+.4));at(CX,1480,u,()=>{box(-440,-120,880,240,30,G,K,10);tx('着信中… 次の苦情 No.'+M.next[0],0,-58,50,P,{sw:0,f:SM});tx('「'+M.next[1]+'」',0,40,78,YE,{sw:0,f:DG})})}
  tx(CR,CX,1660,38,K,{sw:0});c.restore()}
function night(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1238');g.addColorStop(1,'#26326e');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<70;i++){c.globalAlpha=.4+.6*hash(i+40);c.beginPath();c.arc(hash(i)*W,hash(i+9)*H,2+3*hash(i+70),0,7);c.fill()}c.globalAlpha=1}
function tag(s,x,y,k,col=WH){at(x,y,k,()=>{c.font=`800 50px ${F}`;const w=c.measureText(s).width+56;box(-w/2,-42,w,84,42,col);tx(s,0,2,50,INK,{sw:0})})}
