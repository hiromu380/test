// 第6号「日曜日を止めたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['シロクマ',1500,300,'a2','#cfe0fa'],['もしも',560,260,'a3','#ffe0a0'],['黒井',1330,430,'a5','#fbf7ec',-.04],['サテ',1560,200,'a10','#cfe0fa']];
const CUT={a0:'i:960:500',a5:'w:kraft',a7:'w:cream',a10:'w:navy',a14:'w:cream',b8:'w:navy',c0:'i:960:560',c3p:'w:kraft',c7:'w:kraft',c11:'w:cream',d1:'i:960:560',d7:'w:kraft',d13:'w:cream',n1:'i:960:540',n2:'w:navy',n6:'w:kraft',n7:'w:navy',n13:'w:navy',n15:'w:navy',n19:'w:navy',n23:'w:navy',e0:'i:960:560',e4:'w:cream',e7a:'w:kraft',e7p:'w:cream',e8:'w:kraft',f0:'i:960:560',f8:'w:navy',f10:'w:kraft',f15:'w:navy',g1:'i:960:560',g13:'w:cream',g18:'w:cream',h0:'i:960:560',h1:'w:kraft',fin:'w:navy'};
const HB=[['#3b4a86','#4a5a99'],['#b8762f','#cb8a40'],['#c0504a','#d0645c'],['#1c2450','#28316a'],['#2f6f62','#3c8475'],['#8a4a78','#9d5b8b'],['#b5422f','#c65640'],['#7a4f9c','#8b60ad']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['つぎは わたし以外','つぎは 止まった町','あそびほうだい','夜を さがしに','200日目の日曜日','365日目の日曜日','つぎは 月曜日','つぎの日'][n-1],b=>{const y=900-b*18;
 if(n==1){still(()=>bearX(1500,900,560,{sn:1}));doll(1080,900-b*24,.9,{m:'angry',aL:2.4,aR:2.4})}
 if(n==2){still(()=>{spr('ballY',1560,420,230,{ay:.5});catB(1500,900,420)});walkD(t,1130,900,.95)}
 if(n==3){spr('pud',1450,900-b*22,560,{r:sway(t,6,.05)});doll(1010,900-b*10,.85,{m:'wow',aL:2.4,aR:2.4})}
 if(n==4){gN(1440,620,250,.2+b*.05,{k:.5,d:{m:'ok',wk:Math.sin(t*9)*.4}})}
 if(n==5){doll(1200,y,1.0,{hair:86,m:'flat',aL:.3,aR:.3});for(let i=0;i<9;i++)manga(1560+hash(i)*24,880-i*50,300,i,(hash(i+3)-.5)*.06)}
 if(n==6){cakeB(1480,900,1.25);doll(1060,y,.95,{hair:150,m:'worry'})}
 if(n==7){calen(1420,530+b*20,2.4,'月','#2f5fb0',sway(t,4,.05))}
 if(n==8){bar(1420,900,1.5,0,{m:'ok',hair:0},{sup:1})}});
const D5=(t,o={})=>{fill('#e6cfa4');for(let i=0;i<20;i++){c.fillStyle='#d9bd8c';c.fillRect(-20+i*160,0,70,1100)}dialC(960,480,360,o.h??17,o);mul('#ffdcae',.3)};
const flakes=(t,n=14)=>{for(let i=0;i<n;i++){const u=(t*.12+hash(i))%1;lf(i,hash(i+9)*2000-100+Math.sin(t*1.5+i)*60,-120+u*1300,70+hash(i+5)*50,Math.sin(t*2+i)*.6)}};
// 部屋に、止まったシロクマ
const rmB=(t,o={},f)=>rm(o.live?t:0,{...o,f:()=>{shd(1380,884,620);if(o.live)bearX(1380,890,620);else still(()=>bearX(1380,890,620,{sn:1}));if(f)f()}});
const cake=(t,o={})=>rm(t,{...o,f:()=>{table(1180,900,860,(x,y)=>{cakeB(x,y,1.15,{fl:o.fl});if(o.fr)o.fr(x,y)});if(o.f)o.f()}});
const boomR=(x,y,u)=>{for(let i=0;i<4;i++){const q=cl(u*1.3-i*.12);if(q>0&&q<1){c.strokeStyle=`rgba(255,250,235,${.85*(1-q)})`;c.lineWidth=26*(1-q)+4;c.beginPath();c.ellipse(x,y,q*1500,q*760,0,0,7);c.stroke()}}};
const KEY={
 // ---- 先出し ----
 o1(t){cake(0,{z:1.0,x:-60,f:()=>doll(600,905,1.35,{m:t<v_('o1')?'flat':'worry',aL:.25,aR:.25,lean:.03})})},
 o2(t){D5(t);kuro(t,1600,300,.55)},
 o3(t){shout(t,{aL:2.6,aR:2.7})},
 o4(t){const u=eio(pr(t,s_('o4')+.2,E[TM.id.o4]));fill('#2b2440');for(let i=0;i<26;i++){const q=(u*3.2+hash(i))%1;calen(200+hash(i+3)*1540,mix(1250,-250,q),.55+.5*hash(i+7),'日',RE,(hash(i)-.5)*1.4+q*3)}dialC(960,470,300,17-u*48);kuro(t,1600,300,.5)},
 ttl(t){const u=t-s_('ttl');high(t,120);sunD(1420,640,150,1);for(let i=0;i<7;i++){const k=u<1.3?u:1.3;spr(i%2?'birdA':'birdB',300+i*230+k*60,300+hash(i)*320-k*20,150+hash(i+2)*90,{ay:.5,id:950})}[...'日曜日を'].forEach((q,i)=>at(430+i*215,300,back(pr(u,.1+i*.09,.35+i*.09)),()=>{sh(20,10,.6);tx(q,0,0,205,'#fff',{f:DG,sw:36,st:'#15131c'})},(hash(i+5)-.5)*.12));at(960,650,back(pr(u,1.15,1.35)),()=>{sh(24,12,.6);tx('止めたい',0,0,300,RE,{f:DG,sw:52,st:'#fff'})},-.02)},
 // ---- 1. 日曜日の夕方 ----
 a0(t){const u=len('a0');high(t,mix(260,60,eio(u)));sunD(1180,mix(560,640,u),110,1);for(let i=0;i<5;i++)spr('birdA',mix(-200,900,u)+i*170,420+hash(i)*200-Math.sin(t*2+i)*14,130+hash(i+2)*50,{ay:.5,id:950+i})},
 a1(t){rm(t,{z:1.04,x:-20*len('a1'),f:()=>{table(1010,900,620,(x,y)=>{spr('mug',x+170,y+8,120)});doll(640,905,1.2,{m:'worry',aL:.3,aR:.3,lean:-.06})}})},
 a2(t){rm(t,{z:1.12,x:240,y:20,f:()=>{shd(1380,884,700);bearX(1380,890,700);doll(820,905,1.1,{m:'worry'})}})},
 a3(t){shout(t,{aL:2.6,aR:2.6})},
 a4(t){const g=IM.wood;c.drawImage(g,-60,-40,2040,1160);card(980,470,900,640,'#fffdf4',-.04,{f:()=>{c.fillStyle='#c94f45';c.fillRect(-450,-320,900,90);big_('さんすう',-250,-272,60,'#fff');for(let i=0;i<6;i++){tx(['3＋4＝','6＋8＝','12－5＝','7×2＝','9＋9＝','20－6＝'][i],-250+(i%2)*430,-130+(i/2|0)*160,66,INK,{f:HW});pen([[-120+(i%2)*430,-100+(i/2|0)*160],[0+(i%2)*430,-100+(i/2|0)*160]],4,'#b9ae92',1,31+i)}}});doll(330,1240,1.9,{m:'worry',aL:.5,aR:.9,lean:.05});rim('kraft',915);mul('#ffdcae',.35)},
 a5(t){office2(t,{rg:ringing(t,s_('a5'),v_('a5')-.35)})},
 a6(t){shout(t,{aL:2.8,aR:2.8})},
 a7(t){bg('cream');clerkS(960,540,1.25)},
 a8(t){shout(t,{aL:1.6,aR:1.6})},
 a9(t){bg('cream');for(let i=0;i<12;i++)calen(150+i*150,150+(i%2)*70,.62,'日',RE,(hash(i)-.5)*.3);clerkS(960,620,1.05)},
 a10(t){swi(t,0)},
 a11(t){rm(t,{z:1.35,x:380,y:-60,f:()=>{shd(1380,884,700);const u=pr(t,v_('a11'),E[TM.id.a11]);bearX(1380,890,700,{sn:1,r:-.05-.10*Math.abs(Math.sin(u*Math.PI*1.8))})}})},
 a12(t){swi(t,eio(pr(t,(TM.p1||v_('a12')+.7)-.02,(TM.p1||v_('a12')+.7)+.14)))},
 a13(t){still(()=>swi(0,1,1))},
 a14(t){bg('cream');clerkS(960,540,1.2)},
 a15(t){face(t,'kraft',{m:'wow',aL:.2,aR:.2},{a:s_('a15')})},
 a16(t){bg('cream');clerkS(560,520,1.0);cardN(1330,470,back(pr(t,v_('a16')+.4,v_('a16')+.62)),'100年',{z:230,col:RE})},
 a17(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 a18(t){rm(0,{z:1.02,f:()=>still(()=>{bearX(1380,890,620,{sn:1});doll(760,905,1.2,{m:'flat',aL:.3,aR:2.4})})});kuro(t,1000,300,.5)},
 a19(t){shout(t,{aL:2.7,aR:1.0})},
 // ---- 2. わたし以外 ----
 b0(t){fill('#050409')},
 b1(t){eyB(t)},
 b2(t){eyB(t,{dx:Math.sin(t*2.4)*13})},
 b3(t){eyB(t,{k:1.1,dy:6})},
 b4(t){const b=t>TM.b4b-.15;fill('#12101c');fade(.5,()=>{c.globalCompositeOperation='overlay';c.drawImage(IM.kraft,0,0,W,H)});const A=()=>{sunD(330,430,110,1);still(()=>arrow([470,430],[1050,430],16,YE,1,41));doll(1480,900,1.25,{m:'flat',aL:.3,aR:.3});cardN(760,250,back(pr(t,v_('b4')+.3,v_('b4')+.5)),'光 とちゅう',{z:88})},B=()=>{still(()=>{bearX(360,820,460,{sn:1});for(let i=0;i<4;i++){c.strokeStyle='#8fc7ee';c.lineWidth=15;c.beginPath();c.arc(520,430,120+i*95,-.7,.7);c.stroke()}});doll(1480,900,1.25,{m:'worry',aL:2.2,aR:2.2,front:1});cardN(1000,190,back(pr(t,TM.b4b+.3,TM.b4b+.5)),'音 とちゅう',{z:88})};b?B():A();kuro(t,960,790,.42)},
 b5(t){eyB(t,{dx:14,dy:-8})},
 b6(t){fill('#050409');glow(960,480,560,.35,'255,226,170');clerkS(960,500,1.0)},
 b7(t){fill('#050409');for(let i=0;i<24;i++){const a=i*.2618+jit(i,.02);pen([[CX+Math.cos(a)*560,470+Math.sin(a)*380],[CX+Math.cos(a)*1100,470+Math.sin(a)*800]],12,'#5b5470',1,90+i)}eyes(960,440+Math.sin(t*34)*6,2.1,{});c.fillStyle='#a5322b';c.strokeStyle='#fff6dc';c.lineWidth=8;c.beginPath();c.ellipse(960,640,70,talk('client')?74:30,0,0,7);c.fill();c.stroke()},
 b8(t){fill('#050409');glow(960,440,700,.75,'255,236,180');fieldS(960,440,1.2)},
 b9(t){const u=t-s_('b9'),R=1300*eio(pr(u,.5,2.0))+60*pr(u,.1,.3);still(()=>rmB(0,{z:1.02},()=>{doll(700,905,1.2,{m:u<.9?'flat':'ok',aL:.35,aR:.35})}));if(R<1300){c.fillStyle='#050409';c.beginPath();c.rect(0,0,W,H);c.arc(700,560,Math.max(1,R),0,P2,true);c.fill()}},
 b10(t){shout(t,{aL:.3,aR:.3,m:'wow'})},
 b11(t){still(()=>rmB(0,{z:1.25,x:-200,y:40},()=>{}));cam(960+-200*.6,580,1.25,()=>doll(700,905,1.2,{m:'flat',aL:.35,aR:.35}))},
 b12(t){still(()=>rm(0,{z:1.02}));const q=Math.sin(t*60)*5;doll(960+q,915,1.4,{m:'angry',aL:.35,aR:.35});for(const e of[-1,1])for(let i=0;i<3;i++)pen([[960+e*(230+i*20),420+i*110],[960+e*(290+i*20),400+i*110]],10,RE,1,51+i)},
 b13(t){const b=t>TM.b13b-.15;if(!b){still(()=>rm(0,{z:1.02}));dust(90,.9);doll(960,905,1.3,{m:'flat',aL:.35,aR:.35})}else{fill('#e9dfc8');still(()=>airB(0,62,(x,y)=>Math.hypot((x-960)/250,(y-500)/370)>1));doll(960,870,1.45,{m:'worry',aL:.35,aR:.35})}kuro(t,b?1600:1500,260,.5)},
 b14(t){fill('#cdbf9d');rim('soil',880);still(()=>{card(960,600,760,590,'#a7a9ab',.01,{f:()=>{for(let i=0;i<120;i++){c.fillStyle=i%2?'rgba(70,72,78,.35)':'rgba(255,255,255,.3)';c.beginPath();c.arc(-370+hash(i)*740,-285+hash(i+200)*570,2+hash(i+3)*7,0,7);c.fill()}}})});at(960,340,1,()=>{c.save();c.beginPath();c.rect(-300,-330,600,390);c.clip();doll(0,330,1.35,{m:t2%2<1?'flat':'worry'});c.restore()});kuro(t,1620,280,.52)},
 b15(t){shout(t,{aL:.3,aR:.3})},
 b16(t){still(()=>rm(0,{z:1.02}));const u=pr(t,e_('b16')-.3,e_('b16')+.15);if(u>0)bub(820,620,360*back(u));doll(820,905,1.3,{m:u>0?'wow':'flat',aL:.35,aR:.35});fieldS(1420,430,.95)},
 b17(t){still(()=>rm(0,{z:1.02}));const j=Math.abs(Math.sin((t-s_('b17'))*6))*90;bub(960,600-j,370);doll(960,900-j,1.35,{m:'ok',aL:2.6+Math.sin(t*14)*.3,aR:2.6-Math.sin(t*14)*.3,wk:Math.sin(t*13)*.4})},
 // ---- 3. 止まった町 ----
 c0(t){const u=len('c0'),x=mix(300,960,eio(cl(u*1.1))),z=1.05;rmB(0,{z,x:mix(-60,90,u)},()=>{bub(x,640,320);u<.88?walkD(t,x,905,1.2):doll(x,905,1.2,{m:'flat'})})},
 c1(t){rmB(0,{z:1.35,x:270,y:0},()=>{bub(960,640,310);doll(960,905,1.2,{m:'flat',aL:.3,aR:1.5+Math.sin(t*6)*.12})})},
 c2(t){rm(0,{z:1.02,f:()=>still(()=>bearX(960,1290,1300,{sn:1,r:-.04}))});doll(330,1010,1.1,{m:'flat',aL:.3,aR:1.7})},
 c3(t){rmB(0,{z:1.3,x:250,y:0},()=>{bub(960,640,310);doll(960,905,1.2,{m:'ok'})});kuro(t,420,280,.52)},
 c3p(t){town(t,'evR',{s:()=>{catB(1290,900,520);lf(1,360,300,120,.5);lf(2,1640,240,110,-.4)},f:()=>{bub(790,640,320);doll(790,905,1.25,{m:'flat',aL:.3,aR:.5})}})},
 c3q(t){const u=back(pr(t,v_('c3q')-.12,v_('c3q')+.08));town(t,'evR',{z:1.15,x:120,y:-10,s:()=>{catB(1290,900,520);lf(1,360,300,120,.5);lf(2,1640,240,110,-.4)},f:()=>{doll(925,905,1.25,{m:'ok',aL:.3,aR:mix(.5,2.35,u),front:1});if(t<v_('c3q')+.35)for(let i=0;i<7;i++){const a=i*.9;pen([[1105+Math.cos(a)*70,440+Math.sin(a)*70],[1105+Math.cos(a)*115,440+Math.sin(a)*115]],10,YE,1,61+i)}}})},
 c4(t){park(t,()=>{bub(620,640,320);doll(620,905,1.25,{m:'ok',aL:.3,aR:1.9})})},
 c5(t){const a=v_('c5'),k=t<a+.42,h=t>a+.62;park(t,()=>{bub(960,640,330);if(!h){const q=eio(pr(t,a-.1,a+.5));doll(mix(800,930,q),905-190*Math.sin(cl(q*1.05)*Math.PI*.6),1.25,{m:'angry',lean:-.22*q,wk:k?.2:-.6,aL:1.2,aR:1.2})}else{const j=Math.abs(Math.sin(t*9))*40;doll(880,905-j,1.25,{m:'wow',aL:.9,aR:.9,wk:.35,lean:-.1});for(let i=0;i<6;i++){const q=-1.4+i*.5;pen([[1075+Math.cos(q)*60,650+Math.sin(q)*60],[1075+Math.cos(q)*105,650+Math.sin(q)*105]],10,RE,1,61+i)}}},{})},
 c6(t){const b=t>TM.c6b-.1,q=Math.sin(t*50)*3;park(t,()=>{if(!b)doll(960,905,1.25,{m:'flat',aL:.3,aR:1.5});else{doll(885+q,905,1.25,{m:'angry',aL:1.0,aR:1.6,lean:.16,front:1})}},{});kuro(t,430,280,.52)},
 c7(t){face(t,'kraft',{m:'flat',aL:.2,aR:2.1,front:1},{f0:()=>still(()=>{pic('evP',0,-60);dust(40)}),a:s_('c7')})},
 c8(t){const u=pr(t,s_('c8')+.3,s_('c8')+3.0),P=[[520,905],[840,700],[1190,470]],[x,y]=hop(P,u*2,110);town(t,'evP',{s:()=>{lf(1,840,740,210,.1);spr('ballY',1190,590,240,{ay:.5});lf(1,330,290,120,.5);lf(2,1660,520,130,-.4)},f:()=>{bub(x,y-250,300);doll(x,y,1.1,{m:'flat',aL:1.4+Math.sin(t*9)*.2,aR:1.4-Math.sin(t*9)*.2})}})},
 c9(t){const j=Math.abs(Math.sin(t*7))*14;town(t,'evP',{z:1.15,x:230,y:-150,s:()=>{lf(1,840,740,210,.1);spr('ballY',1190,590,240,{ay:.5});lf(2,1660,520,130,-.4)},f:()=>doll(1190,476-j,1.1,{m:'wow',aL:2.6,aR:2.6})})},
 c10(t){const P=[[420,860],[700,700],[980,540],[1260,380],[1540,220]],u=pr(t,s_('c10')+.1,E[TM.id.c10]),[x,y]=hop(P,u*4,70);town(t,'evS',{s:()=>P.forEach(([a,b],i)=>lf(i,a,b+44,250,(hash(i)-.5)*.3)),f:()=>{bub(x,y-230,280);doll(x,y,1.0,{m:'ok',aL:1.6+Math.sin(t*9)*.3,aR:1.6-Math.sin(t*9)*.3})}})},
 c11(t){const P=[...Array(9).keys()].map(i=>[380+i*150+(i%2)*40,840-i*190]),u=pr(t,s_('c11')+.2,E[TM.id.c11]-1.0),[x,y]=hop(P,u*8,80),k=eio(u);high(t,mix(40,620,k));const cy=mix(560,-650,u);cam(mix(860,1240,u),cy,1.0,()=>{still(()=>{P.forEach(([a,b],i)=>i==4?spr('crow',a,b+70,400,{ay:.5}):i==8?spr('birdB',a,b+66,560,{ay:.5}):lf(i,a,b+44,240,(hash(i)-.5)*.3));[[1500,500],[1700,-300],[420,-420],[250,-900],[1900,-900]].forEach(([a,b],i)=>spr(i%2?'birdA':'birdB',a,b,300,{ay:.5}))});bub(x,y-230,270);doll(x,y,1.0,{m:'ok',aL:1.6+Math.sin(t*9)*.3,aR:1.6-Math.sin(t*9)*.3})})},
 c12(t){sunb(t,1,'ok')},
 c13(t){sunb(t,1.22,'ok')},
 c14(t){shoutS(t,()=>{high(t,120);sunD(960,480,300,1)},{aL:2.7,aR:2.7,m:'wow'})},
 // ---- 4. あそびほうだい ----
 d1(t){snack(t,0,()=>doll(420,905,1.3,{m:'ok',aL:2.2+Math.sin(t*10)*.3,aR:2.2-Math.sin(t*10)*.3}))},
 d2(t){snack(t,0,()=>{doll(560,905,1.3,{m:'wow',aL:.4,aR:1.62,front:1});const X=handR(560,905,1.3,1.62);line([[X[0]-6,X[1]+10],[X[0]+70,X[1]+84]],14,'#aab0bd');for(let i=0;i<6;i++){const q=i*1.05;pen([[X[0]+74+Math.cos(q)*50,X[1]+88+Math.sin(q)*50],[X[0]+74+Math.cos(q)*90,X[1]+88+Math.sin(q)*90]],9,RE,1,61+i)}},{z:1.25,x:-130,y:40})},
 d3(t){bg('cream');still(()=>spr('pud',760,870,900));kuro(t,1500,430,.85)},
 d4(t){shout(t,{aL:1.2,aR:2.6})},
 d5(t){snack(t,0,()=>{doll(420,905,1.3,{m:'ok'})});fieldS(1560,250,.8)},
 d6(t){const u=t-s_('d6'),n=Math.min(3,Math.floor(u/.85));snack(t,n,()=>{const j=Math.abs(Math.sin(t*11))*16;doll(480,905-j,1.3,{m:n>2?'ok':'wow',aL:.6+Math.sin(t*14)*.4,aR:1.7+Math.sin(t*14)*.4,front:1});const v=(u%.85)/.85;if(n<3&&v>.25)spr(['don','pud','cake'][n],mix([1470,1130,820][n],600,eio(pr(v,.25,1))),mix(660,560,eio(pr(v,.25,1))),mix(230,40,eio(pr(v,.25,1))),{ay:.5})},{sk:u%.85>.25?n:-1})},
 d7(t){tvR(t,1,()=>{doll(660,1000,1.3,{back:1,aL:.2,aR:1.3+.3*Math.sin(t*6)*(t>v_('d7')?1:0)})})},
 d8(t){tvR(t,1.75)},
 d9(t){still(()=>{fill('#2b3352');panel(1000,470,1180,680,'#7fb0c4',()=>{c.fillStyle='#e6cfa4';c.fillRect(-600,170,1200,200);card(-300,-170,420,130,'#fffdf4',-.03,{f:()=>big_('ニュース',0,4,80,RE)});spr('dog',150,180,330,{});c.save();sh(14,8,.4);c.fillStyle='#c94f45';c.fillRect(-130,70,560,200);c.restore()});at(420,560,1,()=>{for(const e of[-1,0,1])line([[0,60],[e*120,400]],20,'#3a3f4c');c.save();sh(18,10,.5);c.fillStyle='#4a4f5c';c.beginPath();c.roundRect(-150,-110,260,180,24);c.fill();c.fillStyle='#2b2f3a';c.fillRect(110,-70,90,100);c.beginPath();c.arc(-80,-150,62,0,7);c.arc(60,-150,62,0,7);c.fill();c.restore();c.fillStyle='#777d8a';c.beginPath();c.arc(-80,-150,22,0,7);c.arc(60,-150,22,0,7);c.fill()})});kuro(t,1600,300,.5)},
 d10(t){tvR(t,1,()=>{const u=len('d10');bub(960,660,340);c.fillStyle=`rgba(90,96,110,${.15+.35*u})`;c.beginPath();c.arc(960,660,340,0,7);c.fill();doll(960,935,1.3,{m:'worry',aL:1.0,aR:1.0,front:1,lean:sway(t,3,.05)})},{y:60})},
 d11(t){const b=t>TM.d11b-.2,u=b?eio(pr(t,TM.d11b-.1,TM.d11b+1.1)):0,x=mix(620,1290,u);fill('#8fc7ee');still(()=>airB(0,44,(X,Y)=>Math.hypot(X-620,Y-520)>330&&(!b||Math.hypot(X-1290,Y-520)>330)));for(const[X,q]of[[620,1]]){c.fillStyle='#a3a7ae';c.beginPath();c.arc(X,520,322,0,7);c.fill()}if(b){c.fillStyle='#e8f4fb';c.beginPath();c.arc(1290,520,322,0,7);c.fill()}b&&u<1?walkD(t,x,790,1.05,{m:'worry'}):doll(x,790,1.05,{m:b?'ok':'worry'});kuro(t,1700,230,.45)},
 d12(t){town(t,'evS',{s:()=>{lf(1,360,300,130,.5);lf(2,1500,260,120,-.4)},f:()=>{const u=back(pr(t,v_('d12')-.1,v_('d12')+.15));bub(960,640,330);doll(960,905,1.3,{m:'wow',aL:mix(.3,1.9,u),aR:mix(.3,1.9,u)})}})},
 d13(t){room7(t,()=>nemu(t,'flat'))},
 d14(t){room7(t,()=>nemu(t,'worry'),{z:1.35,x:-90,y:60,sun:.6})},
 d15(t){D5(t);kuro(t,1600,300,.55)},
 d16(t){shout(t,{aL:1.4,aR:2.7})},
 d17(t){D5(t);c.save();for(let i=0;i<6;i++)dialC(210+(i%3)*(i>2?1:1)*0+[0,0,0,1500,1500,1500][i],190+(i%3)*300,112,17);c.restore();kuro(t,960,800,.5)},
 // ---- 5. 夜をさがしに ----
 n1(t){shout(t,{aL:1.6,aR:1.6})},
 n2(t){space6();gN(960,620,270,0,{k:.5,arc:[.1,.52],u:pr(t,v_('n2')+.1,v_('n2')+.7),d:{m:'flat',aL:1.5,aR:.3}});cardN(520,330,back(pr(t,v_('n2')+.6,v_('n2')+.8)),'夜',{z:130,bg:'#1b1a3a',col:'#fff'});cardN(1440,330,1,'夕方',{z:100,bg:'#ffb35a'});kuro(t,1600,720,.42)},
 n3(t){face(t,'kraft',{m:'flat',aL:.3,aR:2.0},{a:s_('n3')})},
 n4(t){const b=t>TM.n4b+.45;bg('kraft');still(()=>{const g=c.createLinearGradient(200,0,1720,0);g.addColorStop(0,'#ffb35a');g.addColorStop(.55,'#8a4a78');g.addColorStop(1,'#141a44');card(960,470,1560,560,'#ffb35a',0,{f:()=>{const q=c.createLinearGradient(-780,0,780,0);q.addColorStop(0,'#ffb35a');q.addColorStop(.55,'#8a4a78');q.addColorStop(1,'#141a44');c.fillStyle=q;c.fillRect(-780,-280,1560,560);for(let i=0;i<26;i++){c.fillStyle='#fff';c.beginPath();c.arc(420+hash(i)*340,-260+hash(i+4)*300,2+hash(i+8)*4,0,7);c.fill()}}})});pen([[330,640],[1590,640]],12,'#fff6dc',pr(t,v_('n4'),v_('n4')+1),71);const u=b?pr(t,TM.n4b,E[TM.id.n4]):0;walkD(b?t:0,mix(360,1540,u*.8),665,.62);cardN(960,235,back(pr(t,v_('n4')+.35,v_('n4')+.55)),b?'約3か月':'約2700km',{z:130});kuro(t,1700,830,.36)},
 n5(t){shout(t,{aL:2.7,aR:.4})},
 n6(t){const u=t-s_('n6'),a=Math.min(2,Math.floor(u/1.2)),v=(u%1.2)/1.2;if(a==2){fill('#e2a45e');still(()=>{c.drawImage(IM.skye,-140,-200,2200,1180);strip('hillE',-100-v*160,560,1.05)});rim('lawn',860);walkD(t,mix(700,1180,v),905,.95)}else town(t,a?'evP':'evR',{z:1.02,x:mix(-60,60,v),s:()=>{if(a==0)spr('dog',1480,900,330);else{spr('crow',1500,300,330,{ay:.5})}},f:()=>{const x=mix(500,1300,v);bub(x,650,320);walkD(t,x,905,1.25)}})},
 n7(t){seaS(t,0,0,{y:-40,f:()=>{beach();doll(760,905,1.3,{back:0,m:'worry',aL:.3,aR:.3})}})},
 n8(t){still(()=>{c.drawImage(IM.wavephoto,-160,-60,3200,1169);mul('#f0a070',.75);dust(30)});kuro(t,1560,270,.55)},
 n9(t){seaS(t,.05,0,{y:-40,f:()=>{const j=Math.abs(Math.sin(t*6.5))*30;bub(960,600-j,320);doll(960,860-j,1.3,{m:'wow',aL:2.6,aR:2.6})}})},
 n10(t){const u=len('n10');seaS(t,mix(.05,.3,u),u*1500,{mid:(ox,y)=>{still(()=>{spr('birdA',900+ox*1.2+500,360,240,{ay:.5});spr('birdB',1700+ox*1.2+500,260,280,{ay:.5})})},f:()=>{const x=mix(420,1100,eio(u)),y=850+Math.sin(u*22)*16;bub(x,y-260,310);walkD(t,x,y,1.2)}})},
 n11(t){whale(t,0)},
 n12(t){whale(t,1)},
 n13(t){const u=len('n13');seaS(t,mix(.34,.8,u),1500+u*1100,{f:()=>{const x=mix(700,1050,u),y=850+Math.sin(u*16)*14;bub(x,y-260,310);walkD(t,x,y,1.2)}})},
 n14(t){seaS(t,.44,2600,{f:()=>{bub(960,600,310);doll(960,860,1.25,{m:'flat',aL:.3,aR:.3,lean:-.06})}})},
 n15(t){const b=t>TM.n15b-.1;space6();gN(960,620,270,b?mix(0,.52,eio(pr(t,TM.n15b,TM.n15b+1.8))):0,{k:.5,d:b?{m:'ok',wk:Math.sin(t*9)*.4}:{m:'flat'}});kuro(t,1600,300,.5)},
 n16(t){seaS(t,1,2700,{y:90});doll(960,1240,1.9,{back:1,aL:.2,aR:.2});rim('navy',915)},
 n17(t){seaS(t,1,2700,{f:()=>{bub(960,620,300);doll(960,870,1.2,{m:t<v_('n17')+1.3?'worry':'ok'})}})},
 n18(t){seaS(t,1,2700,{f:()=>lie(t,960,860,1.15)})},
 n19(t){const u=eio(len('n19'));cam(960,mix(640,500,u),mix(1.25,1,u),()=>{seaS(t,1,2700,{y:60,f:()=>{lie(t,960,830,mix(.8,.6,u));zzz(1090,740,t)}});fade(.55,()=>{c.save();c.globalCompositeOperation='screen';c.drawImage(IM.mway,-240,-420,2400,1100);c.restore()})})},
 n20(t){seaS(t,1,2700,{f:()=>{const u=back(pr(t,v_('n20'),v_('n20')+.5));bub(960,600,320);doll(960,860,1.3,{m:'ok',aL:mix(.4,2.8,u),aR:mix(.4,2.8,u)})}})},
 n21(t){face(t,'navy',{m:'flat',aL:.2,aR:.2,lean:-.04},{f0:()=>seaS(t,1,2700),a:s_('n21'),rim:'navy'})},
 n22(t){seaS(t,1,2700,{f:()=>{bub(860,600,310);doll(860,860,1.25,{m:'worry',aL:.3,aR:2.1})}})},
 n23(t){const b=t>TM.n23b-.15;space6();gN(960,600,265,.52,{k:.5,arc:[.7,3.38],u:pr(t,v_('n23')+.1,b?t:TM.n23b),d:{m:'worry'}});cardN(500,250,1,'夜',{z:110,bg:'#1b1a3a',col:'#fff'});cardN(1330,850,back(pr(t,v_('n23')+.7,v_('n23')+.9)),'朝',{z:110,bg:YE});if(b)cardN(1500,560,back(pr(t,TM.n23b+.5,TM.n23b+.7)),'約1年半',{z:110,col:RE});kuro(t,1600,230,.42)},
 n24(t){shout(t,{aL:.6,aR:2.7})},
 // ---- 6. 200日目 ----
 e0(t){const u=len('e0'),x=mix(-150,760,eio(cl(u*1.15)));rmB(0,{z:1.03},()=>{bub(x,640,320);u<.86?walkD(t,x,905,1.2,{m:'flat'}):doll(x,905,1.2,{m:'flat'})})},
 e1(t){rmB(0,{z:1.35,x:-120,y:10},()=>{bub(760,640,320);doll(760,905,1.2,{m:'flat',aL:2.3,aR:.3,front:1})})},
 e2(t){bg('cream');clerkS(560,520,1.0);cardN(1330,470,back(pr(t,v_('e2')-.05,v_('e2')+.2)),'200日',{z:230,col:RE})},
 e3(t){shout(t,{aL:2.4,aR:2.4})},
 e4(t){fill('#f0e4c8');still(()=>{panel(520,430,700,560,'#e2a45e',()=>{c.drawImage(IM.eveT,-520,-320,1200,644);bearX(0,300,360,{sn:1})})});panel(1400,430,700,560,'#8fb8c8',()=>{const h=t<TM.e4b?0:86*eio(pr(t,TM.e4b,TM.e4b+1.0));doll(0,420,1.5,{hair:h,m:'flat'})});cardN(520,770,back(pr(t,v_('e4')+.3,v_('e4')+.5)),'0秒',{z:110});if(t>TM.e4b)cardN(1400,770,back(pr(t,TM.e4b+.3,TM.e4b+.5)),'200日',{z:110,col:RE});kuro(t,960,330,.45)},
 e5(t){face(t,'kraft',{m:'worry',aL:.2,aR:.2},{a:s_('e5')})},
 e6(t){still(()=>rm(0,{z:1.02,f:()=>bearX(1420,890,560,{sn:1})}));granny(800,905,1.25);kuro(t,330,300,.45)},
 e7(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 e7a(t){books(t,()=>{doll(830,905,1.25,{m:'flat',aL:.9,aR:.9,front:1});manga(830,690,230,2)})},
 e7b(t){books(t,()=>{doll(830,905,1.25,{m:'ok',aL:.3,aR:2.4})},{z:1.2,x:-120})},
 e7c(t){bg('cream');clerkS(560,520,1.0);[['日',RE],['月','#2f5fb0'],['火','#2f5fb0'],['水','#2f5fb0']].forEach(([s,q],i)=>calen(1130+i*190,360,.95,s,q,(hash(i)-.5)*.1));pen(oval(1130,365,130,150),12,RE,1,77);arrow([1230,600],[1720,600],14,INK,pr(t,v_('e7c'),v_('e7c')+.6),78);cardN(1420,730,back(pr(t,v_('e7c')+.4,v_('e7c')+.6)),'来週',{z:100})},
 e7d(t){face(t,'kraft',{m:'flat',aL:.2,aR:.2},{a:s_('e7d'),z:1.05})},
 e7e(t){shout(t,{aL:2.6,aR:2.6})},
 e7p(t){park2(t,()=>{bub(620,640,320);doll(620,905,1.25,{m:'angry',aL:1.0,aR:1.0})})},
 e7q(t){const u=t-s_('e7q'),D=[203,231,264,290][Math.min(3,Math.floor(u/1.25))],v=(u%1.25)/1.25,a=D==290?cl(v*1.1):.30*Math.sin(cl(v*1.5)*Math.PI);park2(t,null,{z:1.04,x:40,y:0,f:()=>saka(1180,900,1.36,a)});cardN(400,250,1,D+'日目',{z:100,r:-.04})},
 e7r(t){park2(t,null,{z:1.04,x:40,y:0,f:()=>bar(1180,900,1.36,Math.sin(t*9)*.05,{m:'wow',aL:.05,aR:.05},{sup:1})});for(let i=0;i<12;i++){const a=i*P2/12+jit(i,.03);pen([[1100+Math.cos(a)*440,330+Math.sin(a)*300],[1100+Math.cos(a)*560,330+Math.sin(a)*390]],13,YE,1,91+i)}},
 e7s(t){park2(t,()=>{},{f:()=>{bar(1180,900,1.36,0,{m:'ok',aL:.05,aR:t2%.4<.2?2.4:2.1},{sup:1});still(()=>{})}})},
 e7t(t){const z=mix(1.0,1.06,eio(len('e7t')));park2(t,()=>{},{z,f:()=>{bar(1180,900,1.36,0,{m:'worry',aL:.05,aR:.05},{sup:1});still(()=>{})}})},
 e8(t){sideB(t,1.15,'flat')},
 e9(t){sideB(t,mix(1.15,1.05,eio(len('e9'))),'worry')},
 e10(t){sideB(t,mix(1.05,.95,eio(len('e10'))),'worry')},
 // ---- 7. 365日目 ----
 f0(t){cake(0,{z:mix(1.35,1.0,eio(cl(len('f0')*1.2))),x:180*(1-eio(cl(len('f0')*1.2)))-60*eio(cl(len('f0')*1.2)),y:120*(1-eio(cl(len('f0')*1.2))),f:()=>doll(600,905,1.35,{m:'flat'})})},
 f1(t){cake(0,{x:-60,f:()=>doll(600,905,1.35,{m:'worry',aL:.6+Math.abs(Math.sin(t*3.2))*.3,aR:.6+Math.abs(Math.sin(t*3.2))*.3,front:1})})},
 f2(t){cake(0,{z:1.25,x:30,y:-20,f:()=>{doll(700,905,1.35,{m:'wow',lean:.16,aL:.4,aR:.4});for(let i=0;i<3;i++){const u=(t*1.6+i/3)%1;pen([[840+u*160,560+i*26],[900+u*170,556+i*26]],9,`rgba(255,255,255,${.9*(1-u)})`,1,81+i)}}})},
 f3(t){candC(t);},
 f4(t){candC(t);kuro(t,1560,300,.55)},
 f5(t){cake(0,{x:-60,f:()=>doll(600,905,1.35,{m:t<v_('f5')?'flat':'worry',aL:.25,aR:.25,lean:.03})})},
 f6(t){D5(t);kuro(t,1600,300,.55)},
 f7(t){face(t,'kraft',{m:'worry',aL:.2,aR:2.0},{f0:()=>rm(0,{cal:0}),a:s_('f7')})},
 f8(t){D5(t);cardN(960,820,back(pr(t,v_('f8')+.4,v_('f8')+.6)),'1000分の1',{z:110,col:RE});kuro(t,1600,300,.55)},
 f9(t){swi(t,.72*eio(pr(t,e_('f9')-.5,e_('f9')+.2)),0,1)},
 f10(t){const u=t-s_('f10'),a=Math.min(2,Math.floor(u/2)),v=(u%2)/2;if(a==0)candC(t,1+.5*Math.sin(u*3));if(a==1)park(t,()=>{},{z:1.5,x:300,y:-110,bx:1180+v*26,by:470+v*22,bw:240,lv:v});if(a==2)rm(0,{z:1.02,f:()=>{bearX(960,1290,1300,{sn:1,r:mix(-.04,.0,v)});for(let i=0;i<16;i++){const q=hash(i)*1.2-.1;c.fillStyle='rgba(190,225,245,.9)';c.beginPath();c.arc(1130+Math.cos(q)*(60+v*220)*(.5+hash(i+5)),380+Math.sin(q)*(60+v*220)*(.5+hash(i+5)),6+hash(i+3)*8,0,7);c.fill()}}})},
 f11(t){face(t,'kraft',{m:'wow',aL:.2,aR:.2},{f0:()=>rm(0,{cal:0}),a:s_('f11')})},
 f12(t){town(t,'evR',{s:()=>{catB(1590,900,330);lf(1,360,300,120,.5)},f:()=>runD(t,mix(200,1300,len('f12')),905,1.25,{m:'wow',aL:2.4,aR:2.4})})},
 f13(t){const u=t-s_('f13'),k=pr(u,.12,.9);const sk=u<1.3?Math.sin(t*70)*16*(1-u/1.3):0;c.save();c.translate(sk,sk*.6);lay(.6,0,0,1.06,()=>pic('evR',0,-60));spr('catJ',1500+out(k)*260,900-Math.sin(k*Math.PI)*160,330,{r:k*.5});for(let i=0;i<16;i++){const a=hash(i)*P2;lf(i,960+Math.cos(a)*(120+out(k)*900)*(.4+hash(i+2)),560+Math.sin(a)*(80+out(k)*460)*(.4+hash(i+2)),90+hash(i)*60,a+u*4)}doll(960,905,1.25,{m:'wow',aL:2.0,aR:2.0,lean:-.1});c.restore();boomR(960,600,k);flash(t,s_('f13')+.05)},
 f14(t){shout(t,{aL:1.2,aR:1.2,m:'wow'})},
 f15(t){const b=t>TM.f15b-.15;if(!b){fill('#f0e4c8');still(()=>panel(520,430,700,560,'#e2a45e',()=>{c.drawImage(IM.eveT,-520,-320,1200,644);bearX(0,300,360,{sn:1})}));panel(1400,430,700,560,'#8fb8c8',()=>runD(t*1.6,0,250,1.1,{m:'angry'}));cardN(1400,770,back(pr(t,v_('f15')+1.0,v_('f15')+1.2)),'1000倍 速い',{z:92,col:RE});kuro(t,960,330,.45)}else{const u=pr(t,TM.f15b,E[TM.id.f15]);fill('#e2a45e');c.drawImage(IM.skye,-140-u*160,-60,2200,1180);for(let i=0;i<14;i++){const X=((hash(i)*2200-t*2600)%2300+2300)%2300-200;line([[X,120+hash(i+3)*760],[X+260,120+hash(i+3)*760]],8,'rgba(255,255,255,.6)')}for(let i=0;i<5;i++){c.strokeStyle=`rgba(255,255,255,${.8-i*.14})`;c.lineWidth=16;c.beginPath();c.moveTo(1180-i*150,560);c.lineTo(620-i*150,250);c.moveTo(1180-i*150,560);c.lineTo(620-i*150,870);c.stroke()}runD(t*2,1080,840,1.2,{m:'wow',lean:.25});cardN(430,300,back(pr(t,TM.f15b+.4,TM.f15b+.6)),'音の 10倍',{z:104,col:RE});kuro(t,1620,280,.48)}},
 f16(t){shout(t,{aL:1.6,aR:1.6})},
 f17(t){const u=t>e_('f17')+.2;if(!u){bg('cream');clerkS(960,540,1.2)}else rmB(0,{z:1.02},()=>doll(720,905,1.25,{m:'flat',aL:.12,aR:.12}))},
 f18(t){shout(t,{aL:2.6,aR:.5,m:'wow'})},
 // ---- 8. 動かす ----
 g1(t){sideB(t,1.1,'worry')},
 g2(t){sideB(t,1.1,'flat');kuro(t,960,280,.52)},
 g3(t){face(t,'kraft',{m:'ok',aL:.2,aR:.2},{f0:()=>rm(0,{cal:0}),a:s_('g3'),z:1.04})},
 g4(t){const p=TM.p2||v_('g4')+.8;swi(t,1-eio(pr(t,p-.02,p+.14)))},
 g5(t){const u=pr(t,v_('g5')+.35,e_('g5')),q=Math.sin(t*60)*8*(u>0&&u<1?1:0);rm(t,{z:1.02,x:q,f:()=>{bearX(1180,1120,1150,{as:1,r:mix(-.10,.07,back(pr(t,v_('g5')+.25,v_('g5')+.45)))+q*.001});if(u>0&&u<1)for(let i=0;i<22;i++){const a=2.4+hash(i)*1.4,r=((t*2.2+hash(i+4))%1)*900;line([[1300+Math.cos(a)*(r+90),330+Math.sin(a)*(r+90)*.6],[1300+Math.cos(a)*(r+170),330+Math.sin(a)*(r+170)*.6]],10,'rgba(255,255,255,.85)')}doll(330,905,1.1,{m:'wow',lean:-.25*cl(u*6)*(u<1?1:0),aL:1.8,aR:1.8})}})},
 g6(t){rm(t,{z:1.2,x:270,y:-10,f:()=>{shd(1380,884,700);bearX(1380,890,700,{hap:!talk('bear')});}})},
 g7(t){face(t,'kraft',{m:'worry',aL:.2,aR:.2},{f0:()=>rm(t,{cal:0}),a:s_('g7')})},
 g8(t){rm(t,{z:1.1,x:100,y:0,f:()=>{shd(1380,884,700);bearX(1380,890,700);doll(860,905,1.25,{m:'worry',aL:.3,aR:.3})}})},
 g9(t){const u=eio(pr(t,v_('g9')-.15,v_('g9')+.15));rm(t,{z:1.1,x:140,y:0,f:()=>{shd(1380,884,760);bearX(1380,890,760,{hap:1});doll(mix(860,1130,u),905,1.25,{m:'wow',aL:1.2,aR:1.75,front:1,lean:.12*u})}})},
 g10(t){rm(t,{z:1.25,x:220,y:-20,f:()=>{shd(1380,884,760);bearX(1380,890,760);doll(1130,905,1.25,{m:'ok',aL:1.2,aR:1.75,front:1,lean:.12})}})},
 g11(t){rm(t,{z:1.04,f:()=>{table(960,905,700,(x,y)=>flat('plate',x,y-6,250,.22));shd(1480,884,560);bearX(1480,890,600);doll(430,905,1.2,{m:t<v_('g11')+.8?'ok':'flat'})}})},
 g12(t){face(t,'kraft',{m:'flat',aL:.2,aR:.2,lean:t>v_('g12')?-.06:0},{f0:()=>rm(t,{cal:0}),a:s_('g12')});c.fillStyle='#8a4a1c';for(const[x,y,r]of[[906,560,12],[1020,572,9],[1008,600,7]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}},
 g13(t){const u=t-s_('g13'),a=Math.min(2,Math.floor(u/1.85)),v=(u%1.85)/1.85;if(a==0){lay(.6,0,0,1,()=>pic('evP',0,-60));flakes(t,8);const y=v<.42?mix(420,850,(v/.42)**2):850-Math.abs(Math.sin((v-.42)*9))*240*(1-v);spr('ballY',mix(1100,1500,v),y,210,{ay:.5,r:v*7})}if(a==1){lay(.6,v*60,0,1.02,()=>pic('evR',0,-60));flakes(t,8);catB(560,900,380,{r:Math.sin(t*8)*.05});spr('dogR',mix(1900,900,v),905-Math.abs(Math.sin(t*12))*26,420,{fl:1,r:Math.sin(t*12)*.05})}if(a==2){high(t,120);sunD(1180,mix(600,690,v),120,1);for(let i=0;i<6;i++)spr(i%2?'birdA':'birdB',mix(100,1100,v)+i*170,240+hash(i)*300-Math.sin(t*5+i)*22,170+hash(i+2)*80,{ay:.5,id:960+i,r:Math.sin(t*5+i)*.08})}},
 g14(t){const u=len('g14');high(t,120);sunD(960,mix(560,760,u),190,1);c.save();c.beginPath();c.rect(0,740,W,400);c.clip();c.restore();rim('roofG',800);doll(820,900,1.05,{back:1,aL:.2,aR:.2});at(1100,900,1,()=>{spr('bear',0,0,430,{id:900})})},
 g15(t){shoutS(t,()=>{high(t,120);sunD(960,700,190,1)},{aL:.5,aR:2.8,m:'ok'})},
 g16(t){high(t,120);sunD(960,770,190,1);rim('roofG',800);doll(820,900,1.05,{m:t>e_('g16')+.3?'flat':'ok',aL:.3,aR:t<v_('g16')?2.7:.3});bearX(1130,900,430);kuro(t,1560,280,.55)},
 g17(t){face(t,'kraft',{m:'flat',aL:.2,aR:.2},{f0:()=>high(t,120),a:s_('g17')})},
 g18(t){ticket2(t,s_('g18'),[['日曜日を 止めて',-200,76,INK],['あしたは 月曜日……',-85,58,INK]],'振替休日',TM.stampT||v_('g18')+1.4)},
 g19(t){shout(t,{aL:2.7,aR:2.7})},
 // ---- 9. つぎの日 ----
 h0(t){day6(t,()=>{doll(560,905,1.2,{m:'ok',aL:.3,aR:.3});bearX(1500,900,520);bar(1010,900,1.35,0,{},{no:1})},1.02)},
 h0p(t){day6(t,()=>{bearX(1530,900,500);bar(1010,900,1.35,0,{m:'ok'})},1.12)},
 h0q(t){day6(t,()=>{bearX(1530,900,500);saka(1010,900,1.35,cl((t-s_('h0q')-.2)/1.5))},1.12)},
 h0r(t){day6(t,()=>{bearX(1480,900-Math.abs(Math.sin(t*9))*20,640);bar(860,900,1.35,0,{m:'ok'},{sup:1})},1.12)},
 h0s(t){day6(t,()=>{bearX(1480,900,640);bar(860,900,1.35,0,{m:'ok'},{sup:1})},1.25,60)},
 h0t(t){face(t,'kraft',{m:'ok',aL:t<v_('h0t')?.2:2.5,aR:.2},{f0:()=>pic('dayP',0,-60),a:s_('h0t')})},
 h1(t){benchS(t)},h2(t){benchS(t);kuro(t,960,260,.5)},
 h3(t){face(t,'kraft',{m:t<v_('h3')?'flat':'ok',aL:.2,aR:.2},{f0:()=>{high(t,120);sunD(1400,620,130,1)},a:s_('h3')})},
 h4(t){benchS(t,1)},h5(t){benchS(t,0,1.15)},
 h6(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 fin(t){const u=t-s_('fin'),q=eio(pr(u,.4,6.5));high(t,120);sunD(1240,mix(620,1150,q),130,1);if(q>.3){fade(pr(q,.45,1),()=>{c.drawImage(IM.starN,-140,-160,2200,1180);for(let i=0;i<60;i++){c.fillStyle=`rgba(255,250,235,${.5+.4*hash(i+3)+.12*Math.sin(t2*3+i)})`;c.beginPath();c.arc(hash(i*3+1)*W,hash(i*3+2)*620,1.4+hash(i*3)**3*5,0,7);c.fill()}})}
  c.save();sh(20,-6,.4);c.fillStyle=`rgb(${mix(23,52,q)},${mix(20,48,q)},${mix(42,92,q)})`;c.beginPath();c.moveTo(-60,1200);for(let i=0;i<24;i++){const h=70+hash(i*5)*190;c.lineTo(-60+i*88,820-h);c.lineTo(-60+i*88+80,820-h);c.lineTo(-60+i*88+80,830)}c.lineTo(2100,1200);c.closePath();c.fill();c.restore();for(let i=0;i<24;i++){const h=70+hash(i*5)*190;for(let a=0;a<2;a++)for(let b=0;b*46+40<h;b++)if(hash(i*31+a*7+b*3)<q*1.1-.15){c.fillStyle=['#ffd98a','#ffe9b8','#ffc766'][i%3];c.fillRect(-46+i*88+a*30,820-h+18+b*46,18,20)}}
  night(.35*q);rim('roofG',850);const run=u<1.6,x=run?mix(900,980,u/1.6):mix(980,1560,pr(u,1.6,8.5));walkD(t,x,905,.72,{m:'ok'});at(x-250,905-Math.abs(Math.sin(t*5))*6,1,()=>spr('bear',0,0,300,{id:900,r:Math.sin(t*5)*.03}));if(u>9.2)dark(pr(u,9.2,10.4),'5,7,20')}
};
// 時間のスイッチの部屋。u: 0 動 → 1 止、sm: そーっと
function swi(t,u,fz,sm){fill('#20304a');fade(.45,()=>{c.globalCompositeOperation='overlay';c.drawImage(IM.kraft,0,0,W,H)});const v=fz?0:t*(1-u)*1.6;for(const[x,y,r,q]of[[1520,260,170,1],[1740,520,130,-1.3],[1450,640,120,-1.4]])at(x,y,1,()=>{c.save();sh(14,8,.4);c.fillStyle='#8c93a1';c.beginPath();for(let i=0;i<48;i++){const a=i*P2/48,R=r*((i>>1)%2?1:.86);c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.fill();c.restore();c.fillStyle='#5a6172';c.beginPath();c.arc(0,0,r*.5,0,7);c.fill();c.fillStyle='#c9a13a';c.beginPath();c.arc(0,0,r*.16,0,7);c.fill()},v*q);dialC(1500,430,0,17);lever(960,480,1.25,u);if(!fz)fieldS(sm?600:440,sm?360:430,.85);else{at(440,430,.85,()=>{sh(20,11);c.drawImage(IM.fd0,-368,-218)})}}
function sunb(t,z,m){lay(1,0,0,1,()=>{high(t,120);sunD(960,560,230,1)});still(()=>{spr('birdA',360,300,240,{ay:.5});spr('birdA',1620,240,200,{ay:.5})});cam(960,mix(540,600,z-1),z,()=>{still(()=>spr('birdB',960,850,760,{ay:.5}));doll(960,800,1.1,{back:1,aL:.2,aR:.2})});}
function park(t,f,o={}){town(t,'evP',{z:o.z||1,x:o.x||0,y:o.y||0,s:()=>{lf(1,330+(o.lv||0)*6,290+(o.lv||0)*10,120,.5);lf(2,1660-(o.lv||0)*8,520+(o.lv||0)*12,130,-.4);lf(1,840,740,210,.1);spr('ballY',1190,590,240,{ay:.5})},f})}
function park2(t,f,o={}){town(t,'evP',{z:o.z||1,x:o.x||0,y:o.y||0,s:()=>{lf(1,330,290,120,.5);lf(2,1700,420,130,-.4);spr('ballY',400,905,220);if(f&&!o.f)bar(1180,900,1.36,0,{},{no:1})},f:()=>{if(f)f();if(o.f)o.f()}})}
function snack(t,n,f,o={}){still(()=>{lay(.6,o.x||0,o.y||0,o.z||1,()=>pic('kitchen',0,-60));mul('#ffb070',.62)});lay(1,o.x||0,o.y||0,o.z||1,()=>{still(()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-540,830,3000,800);c.restore();table(1180,930,1080,(x,y)=>{const sk=o.sk??-1;[['cakeP2',1150,230],['pud',820,300],['don',1470,240]].forEach(([k,X,w],i)=>{const g=2-i<n||2-i===sk;flat('plate',X,y-4,w*1.05,.2);if(!g)spr(k=='cakeP2'?'cake':k,X,y+4,k=='pud'?w*.86:w*.8)})})});if(f)f()})}
function tvR(t,z,f,o={}){still(()=>rm(0,{z,x:z>1.5?300:0,y:o.y||(z>1.5?-60:0),clk:z>1.5?0:1,cal:0,f:()=>{shd(1360,884,620);spr('tvO',1360,890,620);const i=IM.tvO,h=620*i.height/i.width;c.save();c.beginPath();c.roundRect(1360-255,890-h+46,500,h*.70,20);c.clip();c.fillStyle='#8fc7ee';c.fillRect(1080,300,600,700);c.fillStyle='#7fae5a';c.fillRect(1080,770,600,200);spr('dogF',1330,890-h*.24,250);c.restore()}}));if(f)f()}
function room7(t,f,o={}){rm(0,{z:o.z||1.05,x:o.x||0,y:o.y||0,f:()=>{c.save();sh(18,10,.35);c.translate(960,860);c.fillStyle='#faf7ee';c.fillRect(-560,-70,1120,150);c.drawImage(IM.futon,120,330,1300,300,-548,-60,1096,130);c.restore();if(o.sun)fade(o.sun,()=>glow(620,760,420,.9,'255,200,110'));f()}})}
const nemu=(t,m)=>{card(560,800,210,90,'#f3ead2',-.03);at(560,800,1,()=>doll(0,0+330,1.15,{m,aL:m=='worry'?2.6:.2,aR:m=='worry'?2.6:.2,front:1}),Math.PI/2*.0+1.57-3.14);card(1110,815,760,196,'#6fa3c8',.01,{f:()=>{for(let i=0;i<7;i++){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-350+i*110,-98,34,196)}c.fillStyle='#f3ead2';c.fillRect(-380,-98,70,196)}})};
const lie=(t,x,y,k)=>{at(x,y,1,()=>doll(0,0+285*k*.5,k,{m:'flat',aL:.3,aR:.3}),-1.5);};
function whale(t,m){const u=m?eio(pr(t,v_('n12')-.05,v_('n12')+1.5)):0,P=[[1290,400],[900,440],[640,660],[330,850]],q=u*3,i=Math.min(2,Math.floor(q)),f=q-i,x=mix(P[i][0],P[i+1][0],f),y=mix(P[i][1],P[i+1][1],f);seaS(t,.32,1500,{mid:()=>{},f:()=>{still(()=>spr('tail',980,790,1000));c.save();sh(16,-5,.3);still(()=>{c.drawImage(IM.sea2,-200,775,2300,506);fade(.75,()=>c.drawImage(IM.seaE2,-200,775,2300,506))});c.restore();if(!m)doll(420,880,1.2,{m:'wow',aL:.4,aR:2.0});else if(u<1)at(x,y,1,()=>doll(0,30,1.0,{m:'wow',aL:2.6,aR:2.6}),u<.05?0:-.5);else doll(330,880,1.1,{m:'ok',aL:2.6,aR:2.6})}})}
const space6=()=>{fill('#0a0c1e');c.drawImage(IM.starN,-140,-60,2200,1180)};
const beach=()=>rim('kraft',830);
function books(t,f,o={}){rm(0,{z:o.z||1.04,x:o.x||0,f:()=>{still(()=>{for(let s=0;s<4;s++)for(let i=0;i<[7,11,9,5][s];i++)manga([300,1220,1500,1720][s]+hash(i+s*9)*26,880-i*48,260,i+s,(hash(i+s*5)-.5)*.06)});f()}})}
function sideB(t,z,m){rm(0,{z,x:120*(z-1)*6,y:0,f:()=>{shd(1290,884,620);still(()=>bearX(1290,890,620,{sn:1}));bub(860,650,300);doll(860,905,1.2,{m,aL:.2,aR:.2,lean:.05})}})}
function candC(t,w=0){still(()=>{fill('#7a3f1e');glow(960,430,1100,.55,'255,170,80');cakeB(960,1210,3.4,{fl:0})});const q=t2;if(!w)t2=0;flameS(960+(w?Math.sin(t*2)*10:0),1210-300*3.4,3.4);t2=q}
function day6(t,f,z=1,x=0){lay(.6,x,0,z,()=>pic('dayP',0,-60));lay(1,x,0,z,f)}
function benchS(t,p,z=1){high(t,120);sunD(1400,620,130,1);rim('roofG',800);cam(960,540+(z-1)*300,z,()=>{doll(800,900,1.15,{m:'ok',aL:.25,aR:p?1.5+Math.sin(t*8)*.2:.25});bearX(1150,900,520)})}
function shoutS(t,b,d){b();for(let i=0;i<24;i++){const a=i*.2618+jit(i,.02);pen([[CX+Math.cos(a)*640,500+Math.sin(a)*430],[CX+Math.cos(a)*1180,500+Math.sin(a)*840]],13,YE,1,90+i)}doll(960,1240,2.35*(1+.03*Math.sin(t*34)*(talk('client')?1:0)),{front:1,m:'angry',...d});rim('navy',915)}
