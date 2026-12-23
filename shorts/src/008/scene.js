// No.008「床がすべらない」
// 摩擦ゼロでは床をけれない。靴300gを秒速10mで投げると、運動量保存で 0.3×10÷59.7 ≒ 秒速5cm（体重60kg）
const FL=1190,PM=270,FT=255*1.1,X0=520; // FL: 床の高さ、PM: 1mあたりのpx、FT: 客の中心から足元まで
const easeIO=u=>u*u*(3-2*u),easeIn=u=>u*u;
const xAt=t=>t<TM.thr?X0:X0+(t-TM.thr)*.05*PM; // 投げたあとは、ずっと同じ速さ
function dial(t){const all=t>=TM.all,g=all?mix(100,0,easeIO(pr(t,TM.all+.15,TM.all+.65))):mix(100,0,easeIO(pr(t,TM.off+.2,TM.off+.7))),k=g/100;box(110,246,860,150,36,INK,'#6f83c4',5);tx(all?'家の摩擦':'床の摩擦',145,324,50,'#b8c7e6',{sw:0,al:'left'});box(370,298,340,46,23,'#33456e',INK,0);if(k>.01)box(370,298,Math.max(46,340*k),46,23,g>50?RE:YE,INK,0);
 c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.arc(393+294*k,321,35,0,7);c.fill();c.stroke();tx(Math.round(g)+'%',940,324,72,WH,{sw:0,al:'right'})}
function shoe(x,y,r=0,s=1){at(x,y,s,()=>{c.fillStyle=RE;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(-22,-24);c.lineTo(4,-24);c.quadraticCurveTo(10,-4,38,0);c.quadraticCurveTo(46,16,36,18);c.lineTo(-22,18);c.closePath();c.fill();c.stroke();c.fillStyle=WH;c.fillRect(-20,10,56,7)},r)}
// 足が動く客。ph: 足の位相（null なら直立）、n: はいている靴の数
function guy(x,y,mood,up,ph,n,rot=0){at(x,y,1.1,()=>{const g=ph==null?null:gait({d:ph,dir:1,run:1,st:.8},1),f=g?g.F.map(q=>[q.x-6,q.y-18]):[-1,1].map(e=>[e*26,236]);
  c.lineCap=c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=20;for(const[i,e]of[[0,-1],[1,1]]){c.beginPath();if(g){const[a,b]=f[i],dx=a-e*8,dy=b-160,q=Math.hypot(dx,dy)||1,h=Math.sqrt(Math.max(0,46*46-q*q/4));c.moveTo(e*8,160);c.lineTo(e*8+dx/2+h*dy/q,160+dy/2-h*dx/q);c.lineTo(a,b)}else{c.moveTo(e*24,165);c.lineTo(f[i][0],f[i][1])}c.stroke()}
  f.forEach((p,i)=>{if(i>=2-n)shoe(p[0]+(ph==null&&!i?-6:0),p[1],0,ph==null&&!i?1:1)});
  c.beginPath();for(const e of[-1,1]){c.moveTo(e*45,45);c.lineTo(e*(70+up*45),110-up*170)}c.stroke();
  c.fillStyle='#ffb703';c.lineWidth=9;c.beginPath();c.roundRect(-55,0,110,175,40);c.fill();c.stroke();c.fillStyle='#ffe0c2';c.beginPath();c.arc(0,-70,68,0,7);c.fill();c.stroke();
  c.fillStyle=INK;for(const e of[-22,22]){c.beginPath();c.arc(e,-72,mood=='wow'?11:8,0,7);c.fill()}c.lineWidth=7;c.beginPath();
  if(mood=='ok')c.arc(0,-52,16,.15*Math.PI,.85*Math.PI);else if(mood=='flat'){c.moveTo(-14,-38);c.lineTo(14,-38)}else{c.ellipse(0,-36,17,22,0,0,7);c.fill();if(mood=='angry'){c.beginPath();c.moveTo(-40,-104);c.lineTo(-12,-92);c.moveTo(40,-104);c.lineTo(12,-92)}}c.stroke()},rot)}
// 家の部品。d: くずれ始めてからの秒数（0以下なら元どおり）
function drop_(d,x,y,yb,dx,r,f){const q=Math.max(0,d),T=Math.sqrt((yb-y)/1500),u=Math.min(q,T),s=Math.max(0,q-T);c.save();c.translate(x+dx*u+Math.sign(dx)*s*150,y+1500*u*u);c.rotate(r*Math.min(1,q/T));f();c.restore()}
function room(t){const d=t-TM.crash,o={sw:0};sky(200);cloud(230,560,.7);cloud(850,700,.6);city(FL-40);
 const A=[.6,.96,.78,1.14]; // 壁4枚が順に外へ倒れる
 A.forEach((a,i)=>{const u=easeIn(pr(d,a-.42,a));if(u>=1)return;c.save();c.translate(0,FL);c.scale(1,1-u);c.translate(0,-FL);const x=i*270;c.fillStyle=u?'#e4c79a':'#f4dcb4';c.fillRect(x,206,270,FL-206);c.fillStyle='rgba(200,140,80,.28)';for(let k=0;k<3;k++)c.fillRect(x+30+k*90,206,34,FL-206);c.fillStyle='#b98550';c.fillRect(x,FL-54,270,54);c.fillStyle=INK;c.fillRect(x,FL-58,270,7);if(i)c.fillRect(x-4,206,8,FL-206);
  c.fillStyle=INK;for(const y of[470,1080])for(const e of[22,248]){c.beginPath();c.arc(x+e,y,9,0,7);c.fill()}c.restore()});
 // 床: つるつるの光
 c.fillStyle='#c98b4a';c.fillRect(0,FL,W,H-FL);c.fillStyle='rgba(20,33,61,.18)';for(let i=1;i<6;i++)c.fillRect(0,FL+i*i*26,W,6);c.fillStyle=INK;c.fillRect(0,FL-4,W,9);
 const g=pr(t,TM.off+.5,TM.off+.9);if(g>0)fade(g*.75,()=>{c.fillStyle='#bfe9ff';c.fillRect(0,FL+5,W,H-FL);c.globalAlpha*=.8;c.fillStyle=WH;for(let i=0;i<5;i++){const x=(i*290+t*26)%1450-200;c.beginPath();c.moveTo(x,FL+8);c.lineTo(x+70,FL+8);c.lineTo(x-130,H);c.lineTo(x-260,H);c.fill()}})}
function props(t){const d=t-TM.crash,ln=()=>{c.strokeStyle=INK;c.lineWidth=8;c.lineJoin='round'};
 drop_(d-.0,250,600,FL-70,-70,-.5,()=>{ln();c.fillStyle=WH;c.fillRect(-85,-70,170,140);c.strokeRect(-85,-70,170,140);c.fillStyle='#58c46a';c.beginPath();c.moveTo(-70,54);c.lineTo(-20,-24);c.lineTo(16,24);c.lineTo(38,-4);c.lineTo(70,54);c.fill();c.fillStyle=YE;c.beginPath();c.arc(44,-34,14,0,7);c.fill()});
 drop_(d-.12,425,560,FL-64,60,2.4,()=>{ln();c.fillStyle=WH;c.beginPath();c.arc(0,0,62,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(0,0);c.lineTo(0,-40);c.moveTo(0,0);c.lineTo(26,14);c.stroke()});
 const bk=[RE,BL,YE,'#58c46a','#a56bd6'];bk.forEach((q,i)=>drop_(d-.02-i*.07,760+i*44,665-(i%2)*8,FL-40-i%2*20,(i-1.5)*70,(i%2?1.6:-1.5),()=>{ln();c.fillStyle=q;c.fillRect(-19,-60,38,120);c.strokeRect(-19,-60,38,120)}));
 drop_(d-.3,850,742,FL-18,20,.12,()=>{ln();c.fillStyle='#b98550';c.fillRect(-150,-14,300,28);c.strokeRect(-150,-14,300,28)});
 // ネジが回りながら抜けてくる
 const k=t-TM.neji-.4;if(k>0&&d<1.6)for(let i=0;i<9;i++){const q=k-(i%5)*.3-.1;if(q<0)continue;const x=[22,248,292,518,562,788,832,1058,500][i],y=[470,1080][i%2],fall=Math.max(0,q-.7);at(x+(hash(i)-.5)*160*fall,y+1300*fall*fall,1.15*Math.min(1,.4+q),()=>{ln();c.lineWidth=6;c.fillStyle='#c9d2cf';c.fillRect(-9,0,18,52);c.strokeRect(-9,0,18,52);c.beginPath();for(let a=0;a<4;a++){const yy=8+((a*12+q*60)%46);c.moveTo(-9,yy);c.lineTo(9,yy-7)}c.stroke();c.fillRect(-24,-16,48,18);c.strokeRect(-24,-16,48,18)},fall*5)}}
function puff(d){if(d<.5||d>1.9)return;const u=pr(d,.5,1.9);c.save();c.globalAlpha=1-u*u;c.fillStyle='#e9dcc0';c.strokeStyle=INK;c.lineWidth=5;for(let i=0;i<22;i++){const x=hash(i+5)*W,y=FL-10-(60+170*hash(i+15))*out(u);c.beginPath();c.arc(x,y,(34+52*hash(i+25))*(1-u*.4),0,7);c.fill();c.stroke()}c.restore()}
window.render=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(t<S[2])intro(t);
 else if(t<S[14]){const d=t-TM.crash,k=d>0&&d<1.35?13:0;c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k);room(t);props(t);
  const run=t>=TM.run&&t<S[4]-.35,x=xAt(t),y=FL-FT+(run?-Math.abs(Math.sin(t*19))*7:0),thrown=t>=TM.thr,wind=t>=S[7]&&!thrown;
  const mood=t<TM.off+.2?'angry':t<TM.beat2+.7?'ok':t<TM.nee?'flat':t<S[4]?'angry':t<S[5]?'flat':t<S[6]?'angry':t<S[7]?'flat':t<TM.cm5+.3?'ok':t<S[9]?'flat':t<S[10]?'angry':t<S[11]?'flat':t<S[12]?'angry':t<TM.neji+.6?'ok':'wow';
  const up=run&&t<TM.nee?.75+.2*Math.sin(t*16):t>=S[5]&&t<S[6]?.6:wind?1:thrown&&t<TM.cm5?.6:t>=S[11]&&t<S[12]?.7+.3*Math.sin(t*18):d>0&&t>=S[13]&&t<TM.hush?.9:0;
  if(d<.6)puff(d);guy(x,y,mood,up,run?t*820:null,thrown||wind?1:2,wind?-.12*pr(t,S[7],TM.thr):0);
  if(wind)shoe(x-128,y-88,-.5,1.1);
  if(thrown){const q=t-TM.thr;if(q<1.2)shoe(x-128-1500*q,y-88-240*q+700*q*q,-.5-q*12,1.1)}
  if(run)for(const e of[-1,1]){c.strokeStyle=WH;c.lineWidth=9;c.lineCap='round';c.beginPath();for(let i=0;i<3;i++){const z=((t*4+i/3)%1);c.moveTo(x+e*(105+z*70),FL-24-i*26);c.lineTo(x+e*(135+z*90),FL-24-i*26)}c.stroke()}
  puff(d);c.restore();header();dial(t);
  if(t>=TM.off+.6&&t<S[3])at(CX,700,back(pr(t,TM.off+.6,TM.off+.8)),()=>tx('ツルン',0,0,150,YE,{f:DG}),-.06);
  if(t>=TM.beat2+.75&&t<TM.nee||t>=TM.beat3+.15&&t<S[7])at(x+190,y-110,back(pr(t,t<S[4]?TM.beat2+.75:TM.beat3+.15,t<S[4]?TM.beat2+.95:TM.beat3+.35)),()=>tx('……',0,0,100,WH,{f:DG}));
  if(t>=TM.cm5+.7&&t<S[12]){const a=back(pr(t,TM.cm5+.7,TM.cm5+.95));at(735,490,a,()=>{box(-245,-58,490,116,30,WH,INK,7);tx('秒速',-215,3,44,INK,{sw:0,al:'left'});tx('5cm',215,3,76,RE,{sw:0,al:'right'})});c.strokeStyle=RE;c.fillStyle=RE;c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(x+95,y+90);c.lineTo(x+145,y+90);c.stroke();c.beginPath();c.moveTo(x+175,y+90);c.lineTo(x+143,y+68);c.lineTo(x+143,y+112);c.fill()}
  if(d>=1.14&&t<S[13]-.1)at(CX,700,back(pr(d,1.14,1.34)),()=>tx('全壊',0,0,210,YE,{f:DG}),-.06);
  if(t>=S[8]&&t<S[9])tx('※300gの靴を秒速10mで投げた場合（体重60kg）',CX,1560,38,WH,{sw:9});
  if(d<0&&(t<S[3]||L.some((l,i)=>l.speaker=='clerk'&&t>=S[i]&&t<E[i])))cl0(t,150,1130,.42,true);
 }else outro(t);
 if(!(t>=TM.beat2+.5&&t<TM.nee||t>=TM.slow+.5&&t<S[9]||t>=TM.crash+.3&&t<S[13]))sub(t)};
