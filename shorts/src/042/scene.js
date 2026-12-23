// No.042「背がのびない」 最初の鋭い痛みを運ぶ神経は秒速 約10m（約5〜30m）。100m÷10m/秒＝約10秒。100m走の世界記録 9秒58 は平均 秒速約10.4m
// 画面の約束: 冬の原っぱを1枚の世界（m）として描く。木の根もとが x=0、地面が y=0。Z: 1mのpx。人は足先から頭まで 398 単位
const GD=1215,UN=398,Z0=190,Z1=9.353,US=100/UN*Z1; // US: 100m のときの cust の大きさ
const CLK=t=>Math.min(t,TM.hit); // 雲は、ぶつけた瞬間に止まる
// 冬の木（高さ約5m）。z: 1mのpx。枝に凧が引っかかっている
function bare(x,z,t){const lw=Math.max(z*.05,1.2);at(x,GD,1,()=>{c.lineCap='round';c.lineJoin='round';const B=[[0,0,0,-3.2,.34],[0,-3.1,-.75,-4.6,.2],[0,-3.1,.5,-4.9,.2],[0,-2.4,1.15,-3.55,.18],[0,-2.1,-1.1,-3.1,.18],[-.45,-4,-1.2,-4.4,.11],[.3,-4.2,1.0,-4.75,.11],[.62,-3,1.45,-3.0,.1],[-.6,-2.65,-1.3,-2.6,.1],[-.7,-2.75,-.8,-3.6,.1]];
 for(const[e,q]of[[lw,INK],[0,'#a5683a']])for(const[a,b,d,f,w]of B){c.strokeStyle=q;c.lineWidth=w*z+e*(e?2:0);c.beginPath();c.moveTo(a*z,b*z);c.lineTo(d*z,f*z);c.stroke()}
 // 凧
 const s=Math.sin(t*3)*.05;c.save();c.translate(1.2*z,-3.45*z);c.rotate(.35+s);const k=z;c.strokeStyle=RE;c.lineWidth=k*.05;for(const e of[-1,1]){c.beginPath();c.moveTo(e*.2*k,.45*k);c.quadraticCurveTo(e*.34*k,.7*k,e*(.2+s)*k,.95*k);c.stroke()}
 c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=k*.045;c.beginPath();c.rect(-.36*k,-.46*k,.72*k,.92*k);c.fill();c.fillStyle=RE;c.fillRect(-.36*k,-.46*k,.72*k,.3*k);c.fillStyle=BL;c.fillRect(-.36*k,.16*k,.72*k,.3*k);c.stroke();c.beginPath();c.moveTo(-.36*k,-.46*k);c.lineTo(.36*k,.46*k);c.moveTo(.36*k,-.46*k);c.lineTo(-.36*k,.46*k);c.stroke();c.restore()})}
// 高さ100mのビル
function tower(x,z){const w=16*z,h=100*z,l=Math.max(.35*z,3);c.fillStyle='#a9bbdc';c.strokeStyle='#5d7199';c.lineWidth=l*1.4;c.beginPath();c.rect(x,GD-h,w,h);c.fill();c.stroke();c.fillStyle='#e6f0fb';for(let i=0;i<24;i++)for(let j=0;j<4;j++)c.fillRect(x+(1.8+j*3.4)*z,GD-h+(3+i*3.9)*z,2.3*z,2.2*z);c.fillStyle='#5d7199';c.fillRect(x+6*z,GD-5*z,4*z,5*z)}
function rock(x,z,sh=0){at(x+sh,GD,z,()=>{c.fillStyle='#8f97a6';c.strokeStyle=INK;c.lineWidth=.75;c.lineJoin='round';c.beginPath();c.moveTo(.2,.3);c.lineTo(0,-3);c.lineTo(1.4,-6.4);c.lineTo(4.6,-8);c.lineTo(8.4,-6.6);c.lineTo(10.6,-2.6);c.lineTo(11,.3);c.closePath();c.fill();c.stroke();c.fillStyle='#b4bbc8';c.beginPath();c.moveTo(1.9,-5.9);c.lineTo(4.6,-7.3);c.lineTo(7.4,-6.2);c.lineTo(4.4,-4.9);c.closePath();c.fill();c.lineWidth=.45;c.beginPath();c.moveTo(4.4,-4.8);c.lineTo(5,-2.6);c.lineTo(4.2,-1.2);c.stroke()})}
// 痛みの玉。r: 大きさ
function ouch(x,y,r,t){c.save();c.translate(x,y);const g=c.createRadialGradient(0,0,r*.3,0,0,r*2.3);g.addColorStop(0,'rgba(255,60,60,.75)');g.addColorStop(1,'rgba(255,60,60,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r*2.3,0,7);c.fill();c.rotate(Math.sin(t*23)*.18);c.fillStyle=RE;c.strokeStyle=INK;c.lineWidth=r*.17;c.lineJoin='round';c.beginPath();for(let i=0;i<20;i++){const a=i*Math.PI/10,q=i%2?r*.72:r*(1.12+.14*Math.sin(t*31+i*2));c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();c.stroke();c.fillStyle=YE;c.beginPath();c.arc(0,0,r*.36,0,7);c.fill();c.restore()}
// 玉の通り道（体の座標）: 前の足先 → ひざ → 腰 → 頭のまん中。どこも同じ速さ
const WAY=[[56,250],[30,204],[0,161],[10,-70]],WL=WAY.slice(1).map((p,i)=>Math.hypot(p[0]-WAY[i][0],p[1]-WAY[i][1])),WS=WL.reduce((a,b)=>a+b);
function way(u){let d=u*WS,i=0;while(i<WL.length-1&&d>WL[i])d-=WL[i++];const k=d/WL[i];return[mix(WAY[i][0],WAY[i+1][0],k),mix(WAY[i][1],WAY[i+1][1],k),i]}
// 見開いた目。r: 白目の大きさ、dx,dy: 見ている向き
const eyes=(r,dx,dy)=>fs=>{c.save();c.translate(fs,0);c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=6;for(const e of[-24,24]){c.beginPath();c.arc(e,-76,r,0,7);c.fill();c.stroke()}c.fillStyle=INK;for(const e of[-24,24]){c.beginPath();c.arc(e+dx*r*.45,-76+dy*r*.45,r*.36,0,7);c.fill()}c.restore()};
// 片足を上げて、両手で頭をかかえる
function hop(x,y,s,t,tk){at(x,y,s,()=>{const w=Math.sin(t*9)*3,ink=f=>{c.lineCap=c.lineJoin='round';c.lineWidth=34;c.strokeStyle=WH;f();c.lineWidth=20;c.strokeStyle=INK;f()};
 ink(()=>{c.beginPath();c.moveTo(-14,165);c.lineTo(-28,250);c.lineTo(-11,250);c.stroke();c.beginPath();c.moveTo(18,160);c.lineTo(62,178+w);c.lineTo(36,222+w);c.lineTo(54,226+w);c.stroke()});
 c.fillStyle='#ffb703';c.lineWidth=9;c.strokeStyle=INK;c.lineJoin='miter';c.beginPath();c.roundRect(-55,0,110,175,40);c.fill();c.stroke();c.fillStyle='#ffe0c2';c.beginPath();c.arc(0,-70,68,0,7);c.fill();c.stroke();
 c.lineCap='round';c.lineWidth=9;for(const e of[-1,1]){c.beginPath();c.moveTo(e*42,-92);c.lineTo(e*18,-78);c.lineTo(e*42,-66);c.stroke()}c.fillStyle=INK;c.beginPath();c.ellipse(0,-34,tk?22:19,tk?26:12,0,0,7);c.fill();
 ink(()=>{for(const e of[-1,1]){c.beginPath();c.moveTo(e*47,48);c.lineTo(e*106,2+w*e);c.lineTo(e*58,-108+w*.6);c.stroke()}})
 ouch(52,228+w,13,t)},Math.sin(t*9)*.018)}
play(t=>{const tk=talk(t,'client'),A=TM.hit,B=S[8],g=eio(pr(t,TM.grow+.1,TM.grow+2.5)),Z=Z0*Math.pow(Z1/Z0,g),Hm=1.6*Math.pow(100/1.6,g),TX=mix(346,185,g),sx=x=>TX+x*Z;
 // 人の大きさと場所。木から離れる向きにだけ太くなるので、木をふまない
 const s=Hm/UN*Z,X1=sx(mix(1.43,2.2,g)+41*Hm/UN),W0=TM.walk+.15,cyc=140*US,q=pr(t,W0,A),d=cyc*(q<.16?q*q/.32:q-.08)/.92*1.0001,walk=t>=W0,X=X1+(walk?d:0),RX=185+(2.2+41*100/UN)*Z1+cyc+76*US;
 // カメラ: 岩に当たる所へ寄る → 引く → 最後は顔へ寄って、足先まで下がる
 const FX=X+(t<B?30*US:0),HY=GD-250*US-70*US,k1=eio(pr(t,A-.5,A-.05))*(1-eio(pr(t,A+.6,A+1.05))),k2=eio(pr(t,S[10]-.05,S[10]+.3)),dn=eio(pr(t,TM.hush+1.0,TM.hush+1.8));
 let z=1,cx=CX,cy=960,ox=CX,oy=960;if(k1>0){z=mix(1,2.5,k1);cx=mix(CX,RX-30,k1);cy=mix(960,GD-60,k1);oy=mix(960,930,k1)}if(k2>0){z=mix(1,2.35,k2);cx=mix(CX,X+38*US*dn,k2);cy=mix(960,mix(HY-10,GD-25,dn),k2);oy=mix(960,mix(720,960,dn),k2)}
 const st=walk&&q>.5&&q<.62?5:0,sh=Math.max(shake(t,A,.35,22),shake(t,B-.1,.6,34),st);
 const sk=c.createLinearGradient(0,206,0,GD);sk.addColorStop(0,'#4aa8ee');sk.addColorStop(1,'#dff3ff');c.fillStyle=sk;c.fillRect(0,0,W,H);
 quake(t,sh,()=>{c.save();c.translate(ox,oy);c.scale(z,z);c.translate(-cx,-cy);
  const cw=CLK(t)*9;for(const[x,y,e]of[[140,330,.55],[760,250,.42],[1010,440,.5]])cloud((x+cw)%1400-60,y+g*230,e*mix(1,.7,g),.92);
  // 遠くの雪山と、冬がれの原っぱ
  c.fillStyle='#a9c4e2';c.beginPath();c.moveTo(-900,GD);for(const[x,y]of[[-500,150],[-300,90],[-40,170],[180,80],[420,190],[640,95],[860,160],[1100,85],[1500,180],[2000,0]])c.lineTo(x,GD-y);c.fill();c.fillStyle=WH;for(const[x,y]of[[-40,170],[420,190],[860,160]]){c.beginPath();c.moveTo(x,GD-y);c.lineTo(x-46,GD-y+34);c.lineTo(x-16,GD-y+24);c.lineTo(x+8,GD-y+40);c.lineTo(x+44,GD-y+32);c.closePath();c.fill()}
  c.fillStyle='#c9bf7e';c.fillRect(-1200,GD,4000,1600);c.fillStyle='#ab9f5c';c.fillRect(-1200,GD,4000,16);
  if(g>0){tower(sx(78),Z);for(const[x,e]of[[-10.5,1],[97,1.1],[108,1]])house(sx(x),GD,e*8/310*Z)}
  rock(sx((RX-185)/Z1),Z,t>=A&&t<A+.3?Math.sin((t-A)*70)*2*(1-pr(t,A,A+.3)):0);
  // かれ草（世界にくっついているので、引くと小さくなる）
  c.strokeStyle='#8f8448';c.lineCap='round';for(let i=0;i<34;i++){const x=sx(-1.7+i*.31+hash(i)*.2);if(x>1400||g>.9)continue;c.lineWidth=.03*Z;c.beginPath();for(const e of[-1,0,1]){c.moveTo(x,GD+Z*.06);c.lineTo(x+e*.07*Z,GD-Z*(.1+.05*hash(i+5)))}c.stroke()}
  bare(TX,Z,CLK(t));
  const Y=GD-257*s; // 足のうらが地面にのる高さ
  if(t<TM.grow+.05){let y=0,jp=0;for(const a of[S[2]+.12,S[2]+.77])if(t>=a&&t<a+.52){const u=(t-a)/.52;y=4*u*(1-u)*95;jp=1}cust(X,Y-y,s,'angry',{talk:tk,arm:t<TM.dewa?-1:null,rot:jp?-.06:0})}
  else if(t<W0)cust(X,Y,s,t<S[3]?'wow':'ok',{talk:tk,up:t<S[3]?.25*pr(t,TM.grow+.05,TM.grow+.4):t<TM.walk?.95:mix(.95,0,eio(pr(t,TM.walk,W0)))});
  else if(t<B){const h=t>=A,wk={d,dir:1,k:Math.min(1,(t-W0)/.3),st:1},u=pr(t,A,B),up=t<TM.nai?.05:t<S[5]+.1?mix(.05,1,back(pr(t,TM.nai-.05,TM.nai+.2)))-(t>TM.nai+.3?.12*(1+Math.sin(t*16))/2:0):mix(1,.02,eio(pr(t,S[6]-.1,S[6]+.35)));
   let m='ok',on;if(h){m=t<TM.nai?'flat':t<S[6]?'ok':'flat';if(t>=S[6]){const p=way(u),big=t>=TM.wait?1:0;on=eyes(mix(17,24,big*pr(t,TM.wait,TM.wait+.3)),0,p[1]>-20?1:mix(1,.0,pr(p[1],-20,-70)))}}
   cust(X,Y,s,m,{wk,talk:tk,on,...(h?{up:Math.max(.02,up)}:{})});
   if(h){const p=way(u),P=v=>[X+v[0]*s,Y+v[1]*s];c.save();c.globalAlpha=.5;c.strokeStyle=RE;c.lineWidth=9*s;c.lineCap=c.lineJoin='round';c.setLineDash([1,15*s]);c.beginPath();c.moveTo(...P(WAY[0]));for(let i=1;i<=p[2];i++)c.lineTo(...P(WAY[i]));c.lineTo(...P(p));c.stroke();c.restore();
    const[x,y]=P(p);ouch(x,y,mix(mix(6,14,back(pr(t,A,A+.25))),22,pr(t,A+.6,A+1.05))*s,t);
    if(t>=TM.wait+.1)at(x-255,Math.max(y,430),1,()=>tx('タタタタ',(Math.floor(t*12)%2)*6,0,64,YE,{f:DG}),-.06)}}
  else{hop(X,Y,s,t,tk);tears(t,X,GD-(257+66)*s,s*1.15)}
  c.restore()});
 header();pop2(t,'ぴょん',S[2]+.15,S[2]+.62,850,760,92,{col:WH});pop2(t,'ぴょん',S[2]+.8,S[2]+1.27,850,760,92,{col:WH});pop2(t,'ぐーーーん',TM.grow+.2,TM.grow+2.0,790,330,96);pop2(t,'ゴンッ！',A,A+.75,CX-40,400,190,{col:RE,rot:-.1});
 if(t<TM.grow||t>=S[3])clerkIn(t,150,1130)},()=>[[S[2],TM.dewa],[TM.grow+.1,S[3]],[TM.walk+.2,TM.hit],[TM.wait+.05,S[8]],[TM.hush+.9,S[11]]]);
