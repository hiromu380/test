// No.002「裏側まで落ちたい」
// 密度一様の地球を貫く穴の単振動: 位置 = 6371cos(π m/42.2) km、最高 約28,400km/h（m は経過分）
const RK=12742,HALF=42.2,DK=m=>6371*(1-Math.cos(Math.PI*m/HALF)),VK=m=>28400*Math.abs(Math.sin(Math.PI*m/HALF));
const PXK=1.1,PY=760;
function mins(t){const k=[[S[5],1.5],[TM.ctr,21.1],[E[5],22],[E[6],24.5],[TM.arr,HALF],[TM.back,HALF],[E[8],52]];if(t<=k[0][0])return 1.5;
 for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],pr(t,k[i-1][0],k[i][0]));return 52}
const LAY=[[40,2890,'#e0743b','マントル'],[2890,5150,'#f59b3a','外核'],[5150,7592,'#ffd95a','内核'],[7592,9852,'#f59b3a','外核'],[9852,RK-40,'#e0743b','マントル']];
function night(){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1238');g.addColorStop(1,'#26326e');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';for(let i=0;i<70;i++){c.globalAlpha=.4+.6*hash(i+40);c.beginPath();c.arc(hash(i)*W,hash(i+9)*H,2+3*hash(i+70),0,7);c.fill()}c.globalAlpha=1}
const NOTE='※地球の密度は一様、空気抵抗と熱はなしで計算';
function note(){tx(NOTE,CX,1560,36,WH,{sw:9})}
// 穴の中をカメラが追いかける
function tunnel(t){const m=mins(t),d=DK(m),v=VK(m),k=v/28400,dir=m>HALF?-1:1,yy=q=>PY+(q-d)*PXK,top=yy(0),bot=yy(RK)+170;
 night();if(top>0){c.fillStyle='#7cc4f5';c.fillRect(0,0,W,top)}
 c.fillStyle='#7a5a3e';c.fillRect(0,Math.max(0,top),W,Math.min(H,bot)-Math.max(0,top));
 for(const[a,b,col]of LAY){const y0=Math.max(0,yy(a)),y1=Math.min(H,b>RK-100?bot-60:yy(b));if(y1>y0){c.fillStyle=col;c.fillRect(0,y0,W,y1-y0);if(y0>0){c.fillStyle='rgba(20,33,61,.35)';c.fillRect(0,y0-5,W,10)}}}
 const n0=Math.floor((d-PY/PXK)/70);for(let i=n0;i<n0+Math.ceil(H/PXK/70)+2;i++){const y=yy(i*70);if(y<top+60||y>bot-80)continue;c.fillStyle='rgba(20,33,61,.13)';const x=hash(i)<.5?hash(i+5)*270:800+hash(i+5)*260;c.beginPath();c.ellipse(x,y,24+34*hash(i+3),(18+20*hash(i+8))*(1+k*1.6),0,0,7);c.fill()}
 if(top>0){c.fillStyle='#48a957';c.fillRect(0,top-24,W,34)}if(bot<H){c.fillStyle='#48a957';c.fillRect(0,bot-12,W,34)}
 const a=Math.max(-20,top-30),b=Math.min(H+20,bot+24);c.fillStyle='#241a33';c.fillRect(290,a,500,b-a);c.fillStyle=INK;c.fillRect(280,a,12,b-a);c.fillRect(788,a,12,b-a);
 c.save();c.beginPath();c.rect(292,a,496,b-a);c.clip();c.strokeStyle='#fff';c.lineCap='round';for(let i=0;i<16;i++){const x=310+hash(i+3)*460,y=((hash(i+80)*H-dir*t*(2200+hash(i)*1800))%(H+400)+H+400)%(H+400)-200;c.globalAlpha=.5*k;c.lineWidth=4+hash(i+7)*5;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+60+300*k);c.stroke()}c.restore();
 return{m,d,v,k,dir}}
// 速度と経過時間、現在地の小さな地球
function hud(s){box(110,246,860,150,36,INK,INK,0);tx('時速',160,324,46,'#b8c7e6',{sw:0,al:'left'});tx((Math.round(s.v/100)*100).toLocaleString('en-US'),625,324,92,YE,{sw:0,al:'right'});tx('km',640,340,54,WH,{sw:0,al:'left'});tx(Math.round(s.m)+'分',930,324,64,WH,{sw:0,al:'right'});
 const x=930,y=560,r=105;for(const[q,col]of[[r,BL],[r-7,'#e0743b'],[r*.55,'#f59b3a'],[r*.19,'#ffd95a']]){c.fillStyle=col;c.beginPath();c.arc(x,y,q,0,7);c.fill()}c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.fillStyle='#241a33';c.fillRect(x-9,y-r,18,r*2);
 c.fillStyle=YE;c.lineWidth=6;c.beginPath();c.arc(x,y-r+s.d/RK*r*2,17,0,7);c.fill();c.stroke();
 const l=LAY.find(q=>s.d>=q[0]&&s.d<q[1]);if(l)tx(l[3],140,460,52,WH);}
// 地球の断面図。h: 穴の深さ 0〜1、w: 海水の高さ 0〜1
const EX=CX,EY=760,ER=370;
function earthX(t,h,w){night();for(const[r,col]of[[ER,BL],[ER-22,'#e0743b'],[ER*.55,'#f59b3a'],[ER*.19,'#ffd95a']]){c.fillStyle=col;c.beginPath();c.arc(EX,EY,r,0,7);c.fill();c.lineWidth=4;c.strokeStyle='rgba(20,33,61,.35)';c.stroke()}
 c.strokeStyle='#58c46a';c.lineWidth=22;for(const[a,b]of[[-1.75,-1.2],[-.6,.1],[2.5,3.2],[3.7,4.1]]){c.beginPath();c.arc(EX,EY,ER-11,a,b);c.stroke()}c.lineWidth=9;c.strokeStyle=INK;c.beginPath();c.arc(EX,EY,ER,0,7);c.stroke();
 const y0=EY-ER-8,l=(2*ER+16)*h;if(h>0){c.fillStyle='#241a33';c.fillRect(EX-36,y0,72,l);c.fillStyle=INK;c.fillRect(EX-42,y0,7,l);c.fillRect(EX+35,y0,7,l)}
 if(w>0){const y=mix(EY+ER+8,EY-ER*.1,w);c.fillStyle='#39a0ff';c.beginPath();c.moveTo(EX-35,EY+ER+8);for(let i=0;i<=8;i++)c.lineTo(EX-35+i*8.75,y+Math.sin(t*14+i)*6);c.lineTo(EX+35,EY+ER+8);c.fill()}
 return y0+l}
function tag(s,x,y,k,col=WH){at(x,y,k,()=>{c.font=`800 50px ${F}`;const w=c.measureText(s).width+56;box(-w/2,-42,w,84,42,col);tx(s,0,2,50,INK,{sw:0})})}
// 地上。客は落とし穴の上に立っている
function yard(t){sky(300);cloud(190,520,.7,.8);cloud(860,640,.6,.8);city(1200);const f=TM.fall,o=out(pr(t,f-.05,f+.08));
 if(o>0){c.fillStyle='#241a33';c.fillRect(CX-170,1200,340,H);c.fillStyle=INK;c.fillRect(CX-178,1200,10,H);c.fillRect(CX+168,1200,10,H)}
 for(const e of[-1,1]){c.save();c.translate(CX+e*170,1206);c.rotate(-e*o*1.5);c.fillStyle='#c98b4a';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.rect(e<0?0:-170,-10,170,28);c.fill();c.stroke();c.restore()}
 const d=Math.max(0,t-f-.35),y=1200-255*1.1+2600*d*d;if(y<H+400)client(CX,y,1.1,t<S[4]?'ok':'wow',t<f?0:.6+.4*Math.sin(t*40));
 if(t>=f&&t<f+.45)at(CX+190,770,back(pr(t,f,f+.15)),()=>tx('！',0,0,150,YE,{f:DG}));
 cl0(t,190,1010,.55,true);header();
 const g=(s,x,a)=>at(x,360,back(pr(t,a,a+.3)),()=>{box(-210,-80,420,160,34,'#c9d2cf',K,10);tx(s,-70,4,64,K,{sw:0,f:DG});box(40,-44,140,88,44,'#777',K,8);tx('OFF',110,3,44,WH,{sw:0})});
 g('空気',300,S[3]+.15);g('熱',780,S[3]+.55)}
window.render=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(t<S[2])intro(t);
 else if(t<S[3]){ // 掘削
  const h=pr(t,TM.sw,TM.sw+.85),k=h>0&&h<1?9:0;c.save();c.translate(Math.sin(t*120)*k,Math.cos(t*97)*k);const y=earthX(t,h,0);
  if(h<1)at(EX,y,1,()=>{c.fillStyle='#c9d2cf';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(-54,-70);c.lineTo(54,-70);c.lineTo(0,50);c.closePath();c.fill();c.stroke();c.beginPath();for(let i=0;i<3;i++){const q=((t*9+i)%3)*30-60;c.moveTo(-44+(q+60)*.35,q);c.lineTo(44-(q+60)*.35,q-14)}c.stroke()});
  c.restore();header();tag('東京',EX-170,EY-ER-20,back(pr(t,S[2]+.35,S[2]+.6)));
  if(h>=1)at(CX,EY,back(pr(t,TM.sw+.85,TM.sw+1.1)),()=>tx('開通',0,0,190,YE,{f:DG}),-.06);cl0(t,170,1130,.43,true);
 }else if(t<S[5])yard(t);
 else if(t<S[9]){ // 穴の中
  const s=tunnel(t),up=t>=TM.back?1:.75,j=3+8*s.k,sp=t>=TM.arr&&t<TM.back;
  client(CX+(sp?0:Math.sin(t*47)*j),PY+(sp?-Math.abs(Math.sin(t*(t<TM.beat2?9:0)))*30:Math.cos(t*41)*j),1.1,t>=TM.arr&&t<TM.huh?'ok':'wow',sp&&t>=TM.beat2?0:up,sp?0:Math.sin(t*3)*.12);
  header();hud(s);
  if(t>=TM.ctr&&t<S[6]+.1)at(500,535,back(pr(t,TM.ctr,TM.ctr+.25)),()=>tx('中心 通過！',0,0,100,YE),-.05);
  if(t>=S[6]&&t<S[7])fade(1-pr(t,E[6]-.2,E[6]),()=>at(CX,1110,back(pr(t,S[6]+.1,S[6]+.4)),()=>{box(-440,-130,880,260,40,WH,INK,9);tx('ジェット機',-400,-62,46,INK,{sw:0,al:'left'});box(-130,-82,17,40,6,BL,INK,0);tx('時速900km',-90,-61,40,BL,{sw:0,al:'left'});tx('お客様',-400,58,46,INK,{sw:0,al:'left'});const g=out(pr(t,S[6]+.4,TM.x30+.1));box(-130,38,17+513*g,40,10,RE,INK,0);
   at(300,-55,back(pr(t,TM.x30,TM.x30+.25)),()=>tx('約30倍',0,0,76,YE),-.06)}));
  if(t>=S[7]+.5&&t<TM.arr-.1){tx('↑',210,PY-40,150,RE,{st:WH});tx('重力',210,PY+70,62,RE,{st:WH})}
  if(t>=TM.arr&&t<TM.beat2+.1)at(500,535,back(pr(t,TM.arr,TM.arr+.3)),()=>tx('裏側 到着！',0,0,100,YE),-.04);
  if(t>=TM.beat2+.3&&t<TM.huh)at(CX,540,back(pr(t,TM.beat2+.3,TM.beat2+.5)),()=>tx('……',0,0,120,WH,{f:DG}));
  note();if(t<S[8]&&(t<S[6]||t>=S[7]))cl0(t,150,1130,.4,true);
 }else if(t<S[11]){ // 往復 → 海
  const w=out(pr(t,TM.sea,TM.sea+1.1)),a=t-S[9],ph=a*2.6+Math.max(0,t-TM.ever)*3;earthX(t,1,t>=TM.sea?w:0);
  let y=EY-ER*Math.cos(ph)*.98;if(t>=TM.sea)y=mix(Math.min(y,mix(EY+ER,EY-ER*.1,w)-20),mix(EY+ER,EY-ER*.1,w)-20,pr(t,TM.sea,TM.sea+.5));
  client(EX,y,.26,'wow',1,Math.sin(t*20)*.2);header();tag('東京',EX-170,EY-ER-20,1);
  if(t<S[10]){if(t<TM.ever){const g=[[EX-200,'↓'],[EX+200,'↑']];for(const[x,s]of g)tx(s,x,EY-20,150,WH);tx('42分',EX-200,EY+100,60,WH);tx('42分',EX+200,EY+100,60,WH)}
   if(t>=TM.ever)at(CX,EY,back(pr(t,TM.ever,TM.ever+.3)),()=>tx('∞',0,0,330,YE),-.04);note()}
  else{tag(t<TM.sea?'裏側：？？？':'裏側：南大西洋',CX,EY+ER+58,back(pr(t,S[10]+.3,S[10]+.55)),t<TM.sea?WH:'#8fe0ff')}
  cl0(t,150,1130,.4,true);
 }else if(t<S[12]){ // 海の上
  const y=1010+Math.sin(t*5)*16,w=(o,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=30)c.lineTo(x,y+o+Math.sin(x*.012+t*4+o)*22);c.lineTo(W,H);c.fill()};
  night();c.fillStyle='#ffe08a';c.beginPath();c.arc(860,420,95,0,7);c.fill();c.fillStyle='#e6bd57';c.beginPath();c.arc(825,390,18,0,7);c.arc(895,455,24,0,7);c.fill();w(-40,'#2b78d6');
  client(CX,y-140,1.5,t<TM.hush?'angry':'angry',1,Math.sin(t*5)*.06);w(60,'#1f62b8');w(170,'#174f9a');header();
  for(const[x,yy,r]of[[200,560,-.2],[880,660,.2]])at(x,yy,back(pr(t,S[11],S[11]+.2)),()=>tx('怒',0,0,120,R,{f:DG,st:P}),r);
 }else outro(t);
 sub(t)};
