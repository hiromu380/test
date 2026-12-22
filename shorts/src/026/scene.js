// No.026「水中で息できない」 酸素: 空気1Lに約0.28g、20℃の水1Lに約0.009g（約30分の1）。安静時に使う酸素は毎分約0.33gなので、全部取り出せても毎分約40L＝お風呂200Lを約5分。20℃の水40Lが毎分体温近くまで温まるぶんの熱 ≒ 約48kW（1kWのストーブ約50台）。お湯(40℃)の酸素は水よりさらに約3割少ない
const WT=560;
function heater(x,y,s,t){at(x,y,s,()=>{box(-62,-80,124,150,18,'#e9edf3',INK,9);box(-46,-62,92,96,10,'#5b1f14',INK,7);c.lineCap='round';c.strokeStyle='#ff7a2c';c.lineWidth=15;for(const q of[-38,-14,10]){c.beginPath();c.moveTo(-30,q);c.lineTo(30,q);c.stroke()}box(-70,70,140,16,6,'#8b95a8',INK,6)})}
function gills(k,open){c.fillStyle='#ff6b8b';c.strokeStyle=INK;c.lineWidth=5;c.lineCap='round';for(const e of[-1,1])for(let i=0;i<3;i++){c.save();c.translate(e*(60+i*2),-52+i*22);c.scale(k,k);c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(e*(34+open*16),-16,e*(46+open*14),6);c.quadraticCurveTo(e*20,8+open*8,0,8);c.closePath();c.fill();c.stroke();c.restore()}}
play(t=>{const tk=talk(t,'client'),gk=back(pr(t,TM.gill+.15,TM.gill+.5)),hot=eio(pr(t,TM.hot+.1,TM.hot+1)),cold=eio(pr(t,TM.samu-.4,TM.samu+.2))*(1-hot),fast=t>=TM.suck-.6&&t<TM.samu-.2;
 c.fillStyle='#dff1f3';c.fillRect(-60,206,W+120,H);c.strokeStyle='#bcdde2';c.lineWidth=5;for(let x=0;x<W;x+=135){c.beginPath();c.moveTo(x,206);c.lineTo(x,H);c.stroke()}for(let y=250;y<H;y+=135){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
 // 湯船
 box(30,WT-70,1020,FLR-WT+150,70,WH,INK,12);const w0=[90,180,235],w1=[255,196,150],cc=w0.map((v,i)=>mix(v,w1[i],hot*.92)|0);
 clip(62,WT-20,956,FLR-WT+70,()=>{c.fillStyle=`rgb(${cc})`;c.beginPath();c.moveTo(62,FLR+60);for(let x=62;x<=1042;x+=20)c.lineTo(x,WT+Math.sin(x*.02+t*3)*8);c.lineTo(1042,FLR+60);c.fill();c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<5;i++){c.beginPath();c.ellipse(160+i*200+Math.sin(t+i)*20,WT+90+i%2*220,70,12,0,0,7);c.fill()}
  // 吸いこむ水
  if(t>=TM.suu&&t<TM.samu-.2){const v=fast?2.6:1.1;for(let i=0;i<44;i++){const u=(t*v+hash(i))%1,a=hash(i+30)*6.28,r=(1-u)*(430+hash(i+7)*120);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=7;c.lineCap='round';const X=540+Math.cos(a)*r,Y=FLR-300+Math.sin(a)*r*.75;c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.cos(a)*36,Y+Math.sin(a)*27);c.stroke()}}
  // 体から逃げる熱
  if(on(t,6))for(let i=0;i<10;i++){const u=(t*.8+i*.1)%1,a=i*.63;fade(1-u,()=>arrow(540+Math.cos(a)*(110+u*160),FLR-190+Math.sin(a)*(130+u*170),540+Math.cos(a)*(170+u*160),FLR-190+Math.sin(a)*(190+u*170),'#ff7a2c',12))}
 });
 // アヒル
 at(850,WT-8+Math.sin(t*3)*8,1,()=>{c.fillStyle='#ffd60a';c.strokeStyle=INK;c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-70,-40);c.quadraticCurveTo(-60,20,10,20);c.quadraticCurveTo(80,20,92,-50);c.quadraticCurveTo(50,-30,20,-40);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(-26,-72,40,0,7);c.fill();c.stroke();c.fillStyle='#ff8a1f';c.beginPath();c.moveTo(-62,-78);c.lineTo(-100,-66);c.lineTo(-62,-56);c.closePath();c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(-36,-82,6,0,7);c.fill()},Math.sin(t*2)*.05);
 if(hot>.3)for(let i=0;i<4;i++){const u=(t*.4+i*.25)%1;fade((1-u)*.7*hot,()=>{c.strokeStyle='#fff';c.lineWidth=18;c.lineCap='round';c.beginPath();for(let q=0;q<9;q++)c.lineTo(180+i*230+Math.sin(q*.9+t*2)*18,WT-40-u*120-q*16);c.stroke()})}
 const gs=t>=TM.gasp-.2,m=t<TM.gill+.4?(t<TM.gill?'angry':'wow'):t<S[4]?'ok':t<TM.suck-.6?'flat':t<TM.samu-.3?'wow':t<S[7]?'flat':t<S[8]?'angry':t<TM.hot+.3?'flat':t<TM.gasp?'ok':'wow',sh=(cold>.4||gs)?Math.sin(t*60)*(cold>.4?6:4):0;
 const y=FLR-262-(t>=TM.gill&&t<S[5]?0:0)+Math.sin(t*1.6)*8,op=fast?.5+.5*Math.sin(t*26):gs?.5+.5*Math.sin(t*18):.5+.5*Math.sin(t*4);
 cust(540+sh,y,1.0,m,{up:on(t,3)?.9:gs?.7+.25*Math.sin(t*15):on(t,7)?.8:.15,talk:tk||fast&&Math.sin(t*26)>0,face:gs?'#c9a2f0':cold>.3?'#a9d4f7':hot>.6?'#ffcbb0':t<TM.gill?'#cfe0ff':null,on:gk>0?()=>gills(gk,op):null});
 if(t<TM.gill+.2||gs)for(let i=0;i<7;i++){const u=(t*.9+i/7)%1;fade(1-u*.6,()=>{c.strokeStyle='#fff';c.fillStyle='rgba(255,255,255,.35)';c.lineWidth=6;c.beginPath();c.arc(575+Math.sin(u*9+i)*24,FLR-310-u*300,10+hash(i)*14,0,7);c.fill();c.stroke()})}
 if(on(t,6)&&t>=TM.st50){fade(pr(t,TM.st50,TM.st50+.2),()=>{c.fillStyle='rgba(12,18,56,.82)';c.fillRect(0,214,W,H)});for(let i=0;i<50;i++){const k=back(pr(t,TM.st50+i*.013,TM.st50+.2+i*.013));if(k>0)heater(105+(i%10)*97,430+Math.floor(i/10)*165,.62*k,t)}}
 header();if(on(t,4)||on(t,5)&&t<TM.samu)card(t<TM.suu?'水の中の酸素':'お風呂 1杯を',t<TM.suu?'約30分の1':'5分で',CX,330,780);if(on(t,9)||on(t,10))card('お湯の酸素',t<S[10]+.4?'？':'もっと少ない',CX,330,780);
 pop2(t,'スーハー！',TM.suck+.05,S[5]+.7,340,470,110,{col:WH});pop2(t,'ブルブル',TM.samu,S[6],300,470,100,{col:'#bfe2ff'});pop2(t,'パカッ',TM.gill+.15,S[3],250,700,110,{col:WH});pop2(t,'ぶくぶく',TM.gasp+.1,S[12-1],300,470,100,{col:WH});
 clerkIn(t,150,1130)},()=>[[TM.gill+.3,S[3]],[TM.suck+.2,S[5]],[TM.gasp+.4,S[11]]]);
