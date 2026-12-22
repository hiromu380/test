// 特別編 No.1224「サンタに会えない」 世界の子ども約20億人 ÷ 1軒2.5人 ≒ 8億軒。時差を使うと夜は約31時間＝11万1600秒 → 1軒 約0.00014秒。まばたき0.1秒で約717軒、1分で約43万軒（すべての家を回るとした場合）
window.CLERK=(l,o)=>clerk(l,o)+HAT;
function santa(x,y,s,o={}){at(x,y,s,()=>{c.lineCap='round';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=9;
 c.fillStyle='#c98f4e';c.beginPath();c.ellipse(-108,100,86,98,.15,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(-86,8);c.lineTo(-54,-22);c.lineTo(-40,16);c.closePath();c.fill();c.stroke();
 for(const e of[-1,1])box(e*40-34,200,68,50,18,INK,INK,0);
 c.lineWidth=52;c.strokeStyle=INK;const a=o.bow?.2:0;for(const e of[-1,1]){c.beginPath();c.moveTo(e*74,40);c.lineTo(e*104,116);c.stroke()}c.lineWidth=34;c.strokeStyle='#e0322f';for(const e of[-1,1]){c.beginPath();c.moveTo(e*74,40);c.lineTo(e*104,116);c.stroke()}
 c.strokeStyle=INK;c.lineWidth=9;c.fillStyle=WH;for(const e of[-1,1]){c.beginPath();c.arc(e*106,126,23,0,7);c.fill();c.stroke()}
 c.fillStyle='#e0322f';c.beginPath();c.moveTo(-62,-6);c.quadraticCurveTo(-120,110,-96,214);c.lineTo(96,214);c.quadraticCurveTo(120,110,62,-6);c.closePath();c.fill();c.stroke();box(-102,184,204,38,19,WH,INK,8);box(-103,112,206,30,4,INK,INK,0);box(-22,106,44,42,6,YE,INK,7);
 c.save();c.translate(0,o.bow?16:0);c.rotate(o.bow?.16:0);c.fillStyle='#ffe0c2';c.beginPath();c.arc(0,-70,68,0,7);c.fill();c.stroke();
 c.fillStyle=WH;c.beginPath();c.moveTo(-68,-66);c.quadraticCurveTo(-34,-52,0,-58);c.quadraticCurveTo(34,-52,68,-66);c.quadraticCurveTo(76,24,0,52);c.quadraticCurveTo(-76,24,-68,-66);c.closePath();c.fill();c.stroke();c.fillStyle='#ff9d8a';c.beginPath();c.arc(0,-60,13,0,7);c.fill();c.lineWidth=6;c.stroke();
 c.fillStyle=INK;for(const e of[-24,24]){c.beginPath();c.arc(e,-84,8,0,7);c.fill()}c.lineWidth=7;c.beginPath();c.moveTo(-14,-32);c.lineTo(14,-32);c.stroke();
 c.lineWidth=9;c.fillStyle='#e0322f';c.beginPath();c.moveTo(-68,-108);c.quadraticCurveTo(-30,-226,54,-196);c.quadraticCurveTo(108,-176,112,-120);c.quadraticCurveTo(82,-150,68,-108);c.closePath();c.fill();c.stroke();c.fillStyle=WH;c.beginPath();c.arc(113,-112,20,0,7);c.fill();c.stroke();box(-80,-128,160,34,17,WH,INK,8);c.restore()})}
function gift(x,y,s){at(x,y,s,()=>{box(-70,-110,140,110,8,'#35a35a',INK,9);box(-82,-138,164,44,8,'#35a35a',INK,9);box(-14,-138,28,138,0,YE,INK,6);c.fillStyle=YE;c.strokeStyle=INK;c.lineWidth=8;for(const e of[-1,1]){c.beginPath();c.ellipse(e*32,-158,34,20,e*.5,0,7);c.fill();c.stroke()}})}
function tree(x,y,t){c.strokeStyle=INK;c.lineWidth=9;c.lineJoin='round';box(x-26,y-70,52,70,4,'#8a5a3a',INK,8);for(const[w,a,b]of[[165,-60,-270],[130,-190,-390],[92,-320,-500]]){c.fillStyle='#2f9a57';c.beginPath();c.moveTo(x-w,y+a);c.lineTo(x,y+b);c.lineTo(x+w,y+a);c.closePath();c.fill();c.stroke()}
 [[-90,-90],[20,-110],[95,-85],[-50,-215],[55,-230],[-10,-300],[-30,-370],[35,-380]].forEach(([a,b],i)=>{c.fillStyle=(Math.floor(t*1.5)+i)%3?[RE,YE,'#6fd3ff'][i%3]:'#fff6c8';c.lineWidth=6;c.beginPath();c.arc(x+a,y+b,15,0,7);c.fill();c.stroke()});
 c.fillStyle=YE;c.lineWidth=8;c.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,r=i%2?18:44;c.lineTo(x+Math.cos(q)*r,y-510+Math.sin(q)*r)}c.closePath();c.fill();c.stroke()}
const WX=520,WY=590,WW=500,WHH=330;
function room(t){c.fillStyle='#f6d9b0';c.fillRect(-60,0,W+120,H);c.fillStyle='rgba(200,120,60,.16)';for(let i=-1;i<15;i++)c.fillRect(i*80,0,36,FLR);
 const x0=WX-WW/2,y0=WY-WHH/2;c.save();c.beginPath();c.roundRect(x0,y0,WW,WHH,10);c.clip();c.fillStyle='#18235a';c.fillRect(x0,y0,WW,WHH);c.fillStyle=WH;for(let i=0;i<40;i++){c.beginPath();c.arc(x0+(hash(i)*WW+Math.sin(t+i)*20+WW)%WW,y0+(hash(i+50)*WHH+t*(40+40*hash(i+9)))%WHH,4+4*hash(i+3),0,7);c.fill()}
 // 待っている家の人たち
 if(t>=TM.mob&&t<TM.go+.5)for(let i=0;i<9;i++){const u=back(pr(t,TM.mob+.05+i*.1,TM.mob+.3+i*.1)),r=i<4?0:1,x=x0+(r?50:105)+(r?i-4:i)*(r?100:97),y=y0+WHH+(r?-34:-128)+(1-u)*220+Math.sin(t*12+i*2)*6;cust(x,y+10,.62,'angry',{face:['#ffe0c2','#c98d62','#f3c69a','#8a5a3c','#ffd2ad'][i%5],talk:Math.floor(t*7+i*1.7)%2==0,up:0})}
 c.restore();c.strokeStyle=INK;c.lineWidth=26;c.beginPath();c.roundRect(x0,y0,WW,WHH,10);c.stroke();c.strokeStyle=WH;c.lineWidth=12;c.stroke();
 at(150,545,1,()=>{c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.arc(0,0,76,0,7);c.fill();c.stroke();c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(-14,-34);c.stroke();const s=Math.floor(t)*Math.PI/30;c.lineWidth=8;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(-.2)*56,-Math.cos(.2)*56);c.stroke();c.strokeStyle=RE;c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(s)*60,-Math.cos(s)*60);c.stroke()});
 c.fillStyle='#b5713c';c.fillRect(-60,FLR,W+120,H);c.fillStyle='#8f5528';c.fillRect(-60,FLR,W+120,20);tree(900,FLR+24,t)}
function zip(x0,y0,x1,y1,k){fade(1-k,()=>{for(const[d,w,col]of[[-34,26,'#e0322f'],[0,60,'#ff6a55'],[34,20,WH]]){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0+d);c.lineTo(x1,y1+d);c.stroke()}})}
const CXX=590;
play(t=>{if(t<S[5]||t>=S[9]){const come=TM.come+.12,bk=TM.hush+.45,ld=TM.come+.32;
  quake(t,Math.max(shake(t,ld,.35,22),shake(t,TM.go+.06,.3,14),shake(t,bk,.3,14)),()=>{room(t);
   const z=TM.wait+1.05;if(t>=z&&t<z+.16)zip(-80,900,1160,760,pr(t,z+.07,z+.16));
   const here=t>=come&&t<TM.go+.05;
   let m='flat',up=0,x=t>=S[9]?650:CXX,bow=0,arm=0;if(t<TM.wait)m='angry';else if(t<S[3])m='flat';else if(t<S[5])m=t>=S[4]?'wow':'flat';
   else if(t<TM.come){m='angry';up=.7+.2*Math.sin(t*14)}else if(t<S[11])m=t<ld?'flat':t<ld+.6?'wow':'flat';else if(t<S[12])m=t>=TM.mob?'wow':'flat';else if(t<TM.go){m='wow';up=.75+.25*Math.sin(t*20)}else if(t<TM.pre)m='flat';else if(t<bk){m='angry';up=.75+.2*Math.sin(t*16)}else m=t<bk+.75?'wow':'ok';
   cust(x+(on(t,4)?Math.sin(t*16)*26:0),FLR-250,1,m,{up,talk:talk(t,'client')});
   if(here){const u=pr(t,come,ld),y=mix(-200,FLR-250,u*u);santa(300,y,1.04,{bow:t>=TM.come+1.25&&t<TM.come+1.75||on(t,10)&&t>=E[10]-.65})}
   if(t>=TM.go+.03&&t<TM.go+.26)zip(300,1050,-120,460,pr(t,TM.go+.1,TM.go+.26));if(t>=bk+.05)gift(330,FLR+50,1.35*back(pr(t,bk+.05,bk+.3)));if(t>=bk&&t<bk+.24)zip(-120,460,330,1080,pr(t,bk+.08,bk+.24))});
  header();
  if(t>=ld+.25&&t<TM.go)card('滞在時間','残り '+Math.max(0,60-Math.floor((t-ld)*1))+'秒',CX,318,600);
  pop2(t,'シュッ',z0(),z0()+.75,300,760,120,{col:RE});pop2(t,'ドサッ',ld,ld+.8,300,800,110,{col:YE});pop2(t,'おそーい！',TM.mob+.35,S[12],CX,470,120,{col:RE});pop2(t,'シュッ',TM.go+.06,TM.go+.7,300,800,130,{col:RE});pop2(t,'シュッ',bk+.02,bk+.7,300,800,130,{col:RE});
  dots(t,TM.wait+1.25+.55,S[3],CXX,800);dots(t,TM.come+1.2,S[10],WX,600)}
 else{night();const eye=t>=S[8];
  if(!eye){globeF(CX,790,245,t*.9);const sp=5.2;for(let i=0;i<22;i++){const a=t*sp*2-i*.09,y=790+Math.sin(a*1.31+1)*150,x=CX+Math.cos(a)*300;fade((1-i/22)*.9,()=>{c.fillStyle=i?'#ff6a55':'#e0322f';c.beginPath();c.arc(x,y,i?15-i*.5:22,0,7);c.fill()})}
   for(let i=0;i<26;i++){const q=hash(i+3)*6.28,r=230*Math.sqrt(hash(i+31));if(Math.floor(t*9+i*3)%4==0){c.fillStyle=YE;c.beginPath();c.arc(CX+Math.cos(q)*r,790+Math.sin(q)*r,9,0,7);c.fill()}}
   if(t<S[6]){card('子どもがいる家','約8億軒',CX,340,680);if(t>=TM.h31)card('サンタの夜','31時間',CX,475,680)}
   if(t>=TM.sec)at(CX,800,back(pr(t,TM.sec,TM.sec+.25)),()=>{box(-430,-120,860,240,34,WH,INK,10);tx('1軒あたり',0,-62,54,INK,{sw:0});tx('0.00014秒',0,34,116,RE,{f:DG,sw:0})});
   if(on(t,7))cust(900,1000,.8,'wow',{up:.6,talk:talk(t,'client')})}
  else{const u=pr(t,S[8]+.45,S[8]+1.75),k=Math.sin(Math.PI*cl(u)),n=Math.round(717*u);
   c.fillStyle='#ffe0c2';c.fillRect(0,214,W,H);at(CX,800,1,()=>{c.save();c.beginPath();c.moveTo(-400,0);c.quadraticCurveTo(0,-420,400,0);c.quadraticCurveTo(0,420,-400,0);c.clip();c.fillStyle=WH;c.fillRect(-420,-420,840,840);c.fillStyle='#7a4b2a';c.beginPath();c.arc(0,0,150,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(0,0,80,0,7);c.fill();c.fillStyle=WH;c.beginPath();c.arc(46,-50,30,0,7);c.fill();
     c.fillStyle='#f6c79f';c.beginPath();c.moveTo(-430,-430);c.lineTo(430,-430);c.lineTo(430,0);c.quadraticCurveTo(0,mix(-430,420,k),-430,0);c.closePath();c.fill();c.lineWidth=16;c.strokeStyle=INK;c.stroke();c.restore();c.strokeStyle=INK;c.lineWidth=16;c.beginPath();c.moveTo(-400,0);c.quadraticCurveTo(0,-420,400,0);c.quadraticCurveTo(0,420,-400,0);c.stroke()});
   card('まわった家',u>=1?'約700軒':n+'軒',CX,340,680);tag('スロー再生',CX,1120,back(pr(t,S[8]+.3,S[8]+.5)),YE)}
  header()}
 clerkIn(t,142,1130);if(t>=S[5]&&t<TM.sec)foot('※世界の子ども約20億人、1軒に2〜3人として計算');if(on(t,8))foot('※まばたきを0.1秒として計算')},()=>[[TM.wait+.75,S[3]],[TM.come+.35,S[10]],[TM.mob+.3,S[12]],[TM.go+.1,S[13]],[TM.hush+.3,S[14]]]);
function z0(){return TM.wait+1.08}
