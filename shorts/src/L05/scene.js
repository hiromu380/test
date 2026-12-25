// 第5号「宇宙のはてまで行きたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['シロクマ',560,330,'a1','#cfe0fa'],['もしも',560,260,'a4','#ffe0a0'],['黒井',1330,430,'a7','#fbf7ec',-.04],['サテ',1560,200,'a13','#cfe0fa']];
const CUT={a1:'i:960:470',a7:'w:kraft',a13:'w:cream',a17:'w:cream',b0:'w:navy',b6:'w:navy',b8:'w:navy',b15:'w:navy',c0:'i:960:560',c5:'w:kraft',c9:'w:kraft',j0:'w:navy',j7:'w:kraft',j12:'w:navy',d0:'i:960:540',d12:'w:navy',d16:'i:1100:560',e0:'i:960:540',e8:'w:navy',e11:'i:960:540',k0:'i:960:540',k4:'w:navy',f0:'i:960:540',f9:'w:navy',f12:'w:navy',g0:'w:navy',g14:'w:navy',h0:'w:cream',h5:'w:cream',h6:'w:cream',fin:'w:navy'};
const HB=[['#3b4a86','#4a5a99'],['#b5422f','#c65640'],['#b8762f','#cb8a40'],['#2f58a8','#3f6cbf'],['#1c2450','#28316a'],['#15131f','#221f30'],['#4a2f78','#5b3d8e'],['#2f6f62','#3c8475']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['つぎは 火星','つぎは 木星','つぎは 海王星','もっと 遠く','もっと くらい 所','銀河の 外','宇宙の はて',''][n-1],b=>{const y=900-b*18;
 if(n==1){boxR(1390,y-60,.95,{r:sway(t,5,.06),d:{m:'ok',aL:2.4,aR:2.4}});fieldS(1000,820,.42)}
 if(n==2){rover(1420,900-b*10,1.05,{v:4,h:sway(t,4,.14),dx:Math.sin(t*4)*10});doll(980,900,.7,{m:'worry',aL:2.2,aR:2.2,front:1})}
 if(n==3){at(1400,500,1,()=>boxR(0,140,.95,{d:{m:'wow',aL:2.6,aR:2.6}}),t*2.2)}
 if(n==4){bearX(1420,900,640,{zz:1});zzz(1570,330,t)}
 if(n==5){probe(1400,540+b*16,.95,-.2);doll(960,900,.62,{m:'ok',aL:2.5+Math.sin(t*9)*.3,aR:.3})}
 if(n==6){itoko(1400,520+b*14,.82);hand2(930,900,.6,{m:'ok'})}
 if(n==7){spr('trex',1390,900-b*16,860,{r:sway(t,8,.02)});doll(930,900,.5,{m:'worry',aL:2.4,aR:2.4,wk:Math.sin(t*20)*.4})}
 if(n==8){boxR(1400,y-40,1.0,{fl:1,d:{m:'angry',aL:1.2,aR:1.2}})}});
const wall=(t)=>{fill('#e6d5b2');c.fillStyle='#d9c59b';for(let i=0;i<18;i++)c.fillRect(-300+i*160,-200,70,1100);c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore()};
const pillar=(x)=>{c.save();sh(18,4,.4);c.fillStyle='#8a5a34';c.fillRect(x-60,-20,120,850);c.restore();pat('wood',x-52,-20,104,846)};
const KEY={
 // ---- 先出し ----
 o1(t){const u=pr(t,0,s_('o3'));deep(t);const z=mix(1.25,.72,eio(u));at(960,560,z,()=>{if(t>v_('o1'))rings(0,-80,t,5,1500);doll(0,250,1.0,{m:t>v_('o1')&&t<e_('o1')?'angry':'worry',aL:2.5,aR:2.5,front:1})},sway(t,.8,.05));kuro(t)},
 o3(t){face(t,'navy',{m:'wow'},{f0:()=>deep(t),a:s_('o3'),z:1.05})},
 o4(t){const u=pr(t,s_('o4'),E[TM.id.o4]);deep(t,{z:mix(1,.2,eio(cl(u*2.4)))});if(u>.2)gal('galM',960,520,mix(4200,60,eio(pr(u,.2,.62))),.1);if(u>.5)earth(960,520,mix(3,430,eio(pr(u,.5,1))),{dot:1});kuro(t)},
 ttl(t){const u=t-s_('ttl');space(t,{mw:.8,v:40});gal('galA',1500,300,620,.1,.9);boxR(mix(-400,2500,pr(u,.2,3.4)),mix(1000,250,pr(u,.2,3.4)),.62,{r:1.1,fl:1,d:{m:'ok',aL:2.5,aR:2.5}});[...'宇宙の'].forEach((q,i)=>at(420+i*170,300,back(pr(u,.1+i*.09,.35+i*.09)),()=>{sh(20,10,.6);tx(q,0,0,165,'#fff',{f:DG,sw:30,st:'#15131c'})},(hash(i+5)-.5)*.12));at(1190,290,back(pr(u,.45,.7)),()=>{sh(20,10,.6);tx('はて',150,0,250,YE,{f:DG,sw:38,st:'#15131c'})},-.03);at(960,660,back(pr(u,.8,1.05)),()=>{sh(24,12,.6);tx('まで行きたい',0,0,230,RE,{f:DG,sw:46,st:'#fff'})},.02)},
 // ---- 1. 家 ----
 a1(t){lay(.5,0,0,1.05,()=>pic('living',0,-60));lay(1,len('a1')*20,0,1.04,()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore();shd(1000,880,700);bearX(1000,890,720,{hide:1})})},
 a2(t){room5(t,{op:.32,in:()=>doll(634,820,.92,{m:t>v_('a2')-.1?'ok':'flat',aL:.2,aR:.2}),z:1+.18*eio(pr(t,s_('a2')+.3,E[TM.id.a2])),x:-30,y:90})},
 a3(t){const u=eio(pr(t,v_('a3')-.35,v_('a3')+.05));room5(t,{op:mix(.32,1,u),in:()=>{doll(mix(634,770,u),820,.92,{m:u>.2?'wow':'flat',aL:.4,aR:.4})}});blurD(3,()=>spr('bear',1590,1130+(1-u)*500,800,{fl:1}))},
 a4(t){shout(t,{aL:2.7,aR:2.7})},
 a5(t){const m=t<TM.a5b-.35?0:t<TM.a5c-.35?1:2,a=[s_('a5'),TM.a5b-.35,TM.a5c-.35][m],q=back(pr(t,a+.32,a+.5)),yuka=()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,820,2600,800);c.restore()};wall(t);if(m==0){lay(.6,0,0,1,()=>pic('hall',0,-90));yuka();doll(790+(1-q)*Math.sin(t*40)*3,930,1.0,{m:'flat',aL:.1,aR:.1});c.save();sh(10,8,.4);c.strokeStyle='#8a5a33';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(440,96);c.lineTo(1140,96);c.stroke();c.fillStyle='#8a5a33';for(const X of[432,1148]){c.beginPath();c.arc(X,96,22,0,7);c.fill()}c.restore();
   for(let i=0;i<9;i++){const X=470+i*72,d=Math.exp(-(((X+36-790)/150)**2))*22,w=Math.sin(t2*3+i)*5;c.save();sh(12,0,.3);c.fillStyle=i%2?'#c65640':'#d8735c';c.beginPath();c.moveTo(X,104);c.lineTo(X+80,104);c.quadraticCurveTo(X+84+w,520,X+80,852+d*.4);c.quadraticCurveTo(X+40,866+d*.4,X-4,852+d*.4);c.quadraticCurveTo(X+w,520,X,104);c.fill();c.restore();c.save();c.strokeStyle='#e9dcc0';c.lineWidth=7;c.beginPath();c.arc(X+38,98,17,0,7);c.stroke();c.restore()}}
  if(m==1){lay(.6,0,0,1,()=>pic('living',0,-60));yuka();futonH(610,940,.8)}
  if(m==2){lay(.6,0,0,1,()=>pic('kitchen',0,-60));yuka();doll(860,925,1.0,{m:'wow',aL:.4,aR:.4});at(860,575,1,()=>{card(0,0,330,250,'#c79a63');c.fillStyle='rgba(240,226,190,.75)';c.fillRect(-26,-122,52,244);c.strokeStyle='rgba(90,55,20,.5)';c.lineWidth=5;c.beginPath();c.moveTo(-160,-78);c.lineTo(160,-78);c.stroke();tx('はこ',0,24,80,INK,{f:HW})},-.05+jit(5,.02))}
  bearX(1590+(1-q)*600,1070,660,{r:-.05})},
 a6(t){wall(t);doll(820,900,1.25,{m:'flat',aL:.15,aR:.15,lean:.05});at(1330,420,pv('a6',.25,.9),()=>{card(0,0,420,250,WH,.03);big_('10秒',0,8,130,RE)})},
 a7(t){office2(t,{rg:ringing(t,s_('a7'),v_('a7')-.25)})},
 a8(t){shout(t,{aL:2.2,aR:2.2})},
 a9(t){office2(t,{cx:1080})},
 a10(t){shout(t,{aL:2.8,aR:.6})},
 a11(t){office2(t,{cx:1080})},
 a12(t){shout(t,{aL:2.8,aR:2.8})},
 a13(t){const u=back(pr(t,s_('a13')+.1,s_('a13')+.7));lay(.5,0,0,1,()=>pic('garden',0,-100));lay(1,0,0,1,()=>{rim('lawn',780);shd(1000,890,560);boxR(1000,mix(-200,890,u),1.05,{lid:0});fieldS(1500,mix(-200,420,u),.72);doll(480,905,1.0,{m:'wow',aL:.3,aR:.3})})},
 a14(t){lay(.5,60,0,1.25,()=>pic('garden',0,-100));lay(1,60,20,1.25,()=>{rim('lawn',780);shd(1100,890,560);boxR(1100,890,1.05,{lid:0});doll(640,905,1.0,{m:'flat',aL:.2,aR:1.5+Math.sin(t*6)*.12})})},
 a15(t){lay(.5,0,0,1,()=>pic('garden',0,-100));lay(1,0,0,1,()=>{rim('lawn',780);shd(1000,890,560);const u=pr(t,s_('a15')+.1,s_('a15')+.45);boxR(1000,890,1.05,{lid:u,d:u>.6?{m:'ok',aL:1.9,aR:1.9}:0,dy:mix(150,-95,back(pr(u,.6,1)))});fieldS(1530,400,.72)})},
 a16(t){const b=t>TM.a16b-.2,u=b?pr(t,TM.a16b,e_('a16')+.3):0;fill('#23305f');fade(.35,()=>c.drawImage(IM.starN,0,0,W,H));const x=mix(520,1400,u);moonD(330,430,150);earth(1590,430,150,{dot:1});pen([[520,430],[1400,430]],8,'#fff6dc',1,811);if(b)fuda(x,420,.95);else{fuda(960,420,1.25)}kuro(t,960,800,.42)},
 a17(t){lay(.5,0,0,1.05,()=>pic('living',0,-60));lay(1,0,0,1.05,()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore();pillar(1090);shd(960,880,700);bearX(960,890,720,{hide:1,r:sway(t,3,.03)})})},
 a18(t){const u=pr(t,TM.p1,E[TM.id.a18]);lay(.5,0,-u*300,1,()=>pic('garden',0,-100));lay(1,0,-u*500,1,()=>{rim('lawn',780);const q=u*u;if(u>0)for(let i=0;i<8;i++)puff(700+i*90,890+hash(i)*30,60+u*90,i);boxR(1000+Math.sin(t*50)*(u<.25?8:2),890-q*1700,1.05,{fl:cl(u*4),d:{m:u>0?'wow':'ok',aL:2.5,aR:2.5}});if(u<.6)fieldS(1530,400-q*400,.72)})},
 // ---- 2. 月 ----
 b0(t){const u=out(pr(t,s_('b0')+.2,s_('b0')+2.0));moonL(t,{y:(1-u)*-260,back:()=>earth(1380,250,150,{dot:1}),f:()=>{const y=mix(-200,850,u);boxR(700,y,.9,{fl:1-pr(u,.8,.98),r:(1-u)*.3,d:{m:'ok',aL:2.3,aR:2.3}});if(u>.9)for(let i=0;i<6;i++)puff(480+i*90,860,30+40*Math.sin(cl((t-s_('b0')-1.6)/1.6)*3.14),i)}})},
 b1(t){moonL(t,{z:1.15,x:120,back:()=>earth(1330,300,210,{dot:1}),f:()=>{doll(760,905-Math.abs(Math.sin(t*4))*50,1.0,{back:1,aL:2.4,aR:2.4});boxR(260,900,.6)}})},
 b2(t){moonL(t,{back:()=>{earth(1480,230,120,{dot:1});if(t>v_('b2'))rings(820,500,t,4,900)},f:()=>doll(820,905,1.15,{m:'angry',aL:2.6,aR:2.6,front:1})})},
 b3(t){const u=pr(t,s_('b3')+.15,s_('b3')+1.45);trip(t,u,(x,y)=>moonD(x,y,130),(u*1.3).toFixed(1)+'秒',{a:s_('b3')-.3,z:110})},
 b4(t){lay(.4,0,0,1,()=>{fill('#1c2450');c.drawImage(IM.starN,-100,-60,2200,1180);moonD(1450,240,150);});lay(1,0,0,1,()=>{rim('lawn',800);spr('tele',1190,900,330,{fl:1});bearX(720,905,700)});const q=pv('b4',.25,.05);if(q>0)for(let i=0;i<3;i++)pen([[1450+Math.cos(i-2.4)*200,240+Math.sin(i-2.4)*200],[1450+Math.cos(i-2.4)*260,240+Math.sin(i-2.4)*260]],14,YE,q,860+i)},
 b5(t){shout(t,{aL:.7,aR:.7})},
 b6(t){const b=t>TM.b6b-.15;space(t,{mw:.15});moonD(380,330,140);earth(1500,560,190,{});at(1500,390,1,()=>spr('dishA',0,20,220,{fl:1,r:-.1}),0);const u=(t*.55)%1;fuda(mix(560,1300,u),mix(360,370,u),.6);if(b){const k=eio(pr(t,TM.b6b-.1,TM.b6b+.5));arrow([1340,300],[mix(1340,580,k),mix(300,250,k)],20,RE,1,866);pen(oval(380,330,190,185),12,RE,k,868)}kuro(t,960,820,.42)},
 b7(t){moonL(t,{z:1.1,back:()=>earth(1480,230,120,{dot:1}),f:()=>{doll(840,905,1.15,{m:'angry',aL:.3,aR:2.0,front:1});boxR(330,900,.7)}})},
 b8(t){const u=eio(pr(t,s_('b8')+.3,s_('b8')+2.6)),a=mix(-.1,-Math.PI,u);space(t,{mw:.2});earth(1640,540,130,{dot:1});const p=()=>boxR(760+Math.cos(a)*400,520+Math.sin(a)*330+70,.36,{r:a+Math.PI/2,fl:1-pr(u,.9,1),d:{m:'ok',aL:2.4,aR:2.4}});moonD(760,520,280);p();if(u>.85)at(300,240,back(pr(u,.85,1)),()=>note('うらがわ',0,0,84,{r:-.05}))},
 b9(t){land(t,'moonG',{hy:700,sky:()=>space(t,{mw:.55}),back:()=>{if(t>v_('b9')&&t<s_('b10'))rings(960,470,t,4,900)},f:()=>{crater(380,900,200);crater(1500,860,130);doll(960,905,1.0,{m:t<e_('b9')+.2?'angry':'ok',aL:t<e_('b9')+.2?2.6:.3,aR:t<e_('b9')+.2?2.6:.3,front:1})}});dark(.18)},
 b10(t){lay(.5,0,0,1.05,()=>pic('living',0,-60));lay(1,0,0,1.05,()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore();pillar(1090);shd(960,880,700);bearX(960,890,720,{hide:t<v_('b10')-.1,r:sway(t,2,.02)})})},
 b11(t){space(t,{mw:.15});earth(1640,460,130,{dot:1});c.save();c.beginPath();c.rect(0,0,760,H);c.clip();rings(420,460,t,5,500);c.restore();moonD(760,460,270);doll(400,600,.62,{m:'angry',aL:2.5,aR:2.5,front:1});const q=pv('b11',.3,1.1);if(q>0)at(1200,460,q,()=>{for(const e of[-1,1])line([[-60,-60*e],[60,60*e]],26,'#faf7ee');for(const e of[-1,1])line([[-60,-60*e],[60,60*e]],16,RE)});kuro(t,1200,820,.42)},
 b12(t){shout(t,{aL:2.7+Math.sin(t*14)*.3,aR:2.7-Math.sin(t*14)*.3,m:'ok'})},
 b13(t){bg('cream');glow(960,420,900,.35,'255,230,170');bearX(560,905,600,{hide:1});clerkS(1400,480,.95)},
 b14(t){shout(t,{aL:.9,aR:.9})},
 b15(t){space(t,{mw:.2});moonD(620,560,230);earth(1640,560,140,{dot:1});doll(250,760,.6,{m:'wow',aL:2.0,aR:.3,front:1});const P=[[330,520],[960,190],[1560,480]],u=((t-s_('b15'))*.75)%1.25,q=u<.5?u*2:(u-.5)*2;pen(P,7,'rgba(255,255,255,.7)',1,870);fieldS(960,190,.75);const[a,b]=u<.5?[P[0],P[1]]:[P[1],P[2]];if(u<1)fuda(mix(a[0],b[0],q),mix(a[1],b[1],q)+40,.55)},
 b16(t){lay(.4,40,0,1.15,()=>{fill('#1c2450');c.drawImage(IM.starN,-100,-60,2200,1180);moonD(1450,260,150)});lay(1,40,0,1.15,()=>{rim('lawn',800);spr('tele',1190,900,330,{fl:1});bearX(720,905,700)});const q=eio(pr(t,v_('b16')+.1,v_('b16')+.6));if(q>0)arrow([1230,430],[mix(1230,1640,q),mix(430,170,q)],16,YE,1,872)},
 b17(t){shout(t,{aL:.5,aR:2.7})},
 // ---- 3. 火星 ----
 c0(t){const u=eio(pr(t,s_('c0'),E[TM.id.c0]));space(t,{mw:.3});marsP(960+u*60,560+u*160,mix(170,1100,u*u));boxR(mix(300,900,u),mix(250,460,u),mix(.75,.25,u),{r:.6,fl:1,d:{m:'ok',aL:2.4,aR:2.4}})},
 c1(t){land(t,'marsG',{z:mix(1.2,1,eio(pr(t,s_('c1'),s_('c1')+1))),sky:()=>marsSky(0),f:()=>{doll(960,905-Math.abs(Math.sin(t*5))*60,1.05,{m:'wow',aL:2.6,aR:2.6});boxR(420,890,.72)}})},
 c2(t){land(t,'marsG',{x:60,z:1.12,sky:()=>marsSky(0),back:()=>{if(t>v_('c2'))rings(1000,480,t,4,900,'255,246,220')},f:()=>{doll(1000,905,1.15,{m:'angry',aL:2.6,aR:2.6,front:1});boxR(420,890,.72)}})},
 c3(t){trip(t,.02+.30*pr(t,s_('c3'),E[TM.id.c3]),(x,y)=>marsP(x,y,120),'約12分',{a:v_('c3')+.7,z:110});kuro(t,960,230,.4)},
 c4(t){shout(t,{aL:.6,aR:.6})},
 c5(t){const u=pr(t,s_('c5'),E[TM.id.c5]);land(t,'marsG',{sky:()=>{marsSky(u);blueSun(1200,mix(120,470,u),u)},f:()=>{boxR(420,890,.72,{});doll(860,905,1.0,{m:'flat',aL:.2,aR:.2,lean:sway(t,1.5,.05)})}});at(400,220,1,()=>dialC(0,0,130,u*.2,{f:u*.2}));mul('#7a6a90',.4*u)},
 c6(t){land(t,'marsG',{z:1.12,y:16,sky:()=>{marsSky(1);blueSun(1200,480,1)},f:()=>{boxR(420,890,.72,{});doll(860,905,1.0,{back:1,aL:.2,aR:.2})}});mul('#7a6a90',.35)},
 c7(t){const b=t>TM.c7b-.2;if(!b){KEY.c6(t);kuro(t,420,280,.45);return}fill('#3a2c3c');c.save();c.beginPath();c.rect(560,0,800,820);c.clip();fill('#6b4a48');for(let i=0;i<70;i++){const x=560+((hash(i)*800+t2*14)%800),y=hash(i+50)*820;c.fillStyle=['#d08a5c','#b8683c','#e2a878'][i%3];c.save();sh(5,2,.3);c.beginPath();for(let q=0;q<7;q++)c.lineTo(x+Math.cos(q)*(9+hash(i+q)*9),y+Math.sin(q)*(9+hash(i*q+3)*9));c.fill();c.restore()}c.restore();const u=pr(t,TM.c7b,TM.c7b+1.6);glow(250,400,320,.8,'255,250,230');c.fillStyle='#fffbe8';c.beginPath();c.arc(250,400,80,0,7);c.fill();for(let i=0;i<3;i++){const y=330+i*70;line([[340,y],[mix(340,1640,u),y]],20,'#5fb0ff')}for(let i=0;i<8;i++){const y=300+i*28,x=620+hash(i)*600,a=(hash(i+9)-.5)*3.6;line([[340,y],[mix(340,x,cl(u*1.6)),y]],9,'#ff8a5c');if(u>.5)line([[x,y],[x+Math.cos(a)*300*pr(u,.5,1),y+Math.sin(a)*300*pr(u,.5,1)]],9,'#ff8a5c')}doll(1690,760,.95,{m:'wow',aL:.3,aR:.3});if(u>.8)glow(1660,420,300,.7,'90,160,255')},
 c8(t){const u=len('c8');land(t,'marsG',{z:mix(1.12,1,eio(u)),y:16,sky:()=>{marsSky(1);blueSun(1200,490+u*30,1)},f:()=>{boxR(420,890,.72,{});doll(860,905,1.0,{back:1,aL:.2,aR:.2,lean:.05})}});mul('#7a6a90',.35)},
 c9(t){const u=pr(t,s_('c9')+.2,s_('c9')+2.6),st=u>=1;land(t,'marsG',{sky:()=>{marsSky(1);blueSun(1200,520,1)},f:()=>{boxR(420,890,.72,{});doll(860,905,1.0,{back:1,aL:.2,aR:.2});rover(mix(2300,1480,out(u)),925,1.05,{v:st?0:-7,h:-.12,dx:-10})}});mul('#7a6a90',.3)},
 c10(t){land(t,'marsG',{x:60,z:1.1,sky:()=>{marsSky(1);blueSun(1200,520,1)},f:()=>{boxR(420,890,.72,{});doll(860,905,1.0,{m:'wow',aL:.3,aR:.3,lean:.06});rover(1480,925,1.05,{h:-.12+Math.sin(t*3)*.06,dx:-10})}});mul('#7a6a90',.3);kuro(t,420,260,.45)},
 c12(t){const fl=t<s_('c12')+.18;land(t,'marsG',{x:-60,z:1.25,sky:()=>{marsSky(1);blueSun(1500,520,1)},f:()=>doll(960,1080,1.6,{m:t<v_('c12')+.9?'ok':'worry',aL:t<v_('c12')+.9?2.2:.4,aR:.4})});rim('marsG',915);at(960,480,1,()=>{for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])pen([[a*760,b*300],[a*760,b*400],[a*640,b*400]],12,'#fff',1,880+a+b*3)});c.fillStyle=RE;c.beginPath();c.arc(270,130,18,0,7);if(t2%1<.6)c.fill()},
 c13(t){const u=pr(t,v_('c13'),E[TM.id.c13]);space(t,{mw:.12});marsP(330,470,130);earth(1620,470,105,{dot:1});pen([[520,470],[1490,470]],6,'rgba(255,255,255,.45)',1,801);polaroid(mix(600,1420,eio(u)),450,.08+sway(t,5,.05),.7,'',()=>{marsSky(.8);c.drawImage(IM.marsG,-260,40,600,200);doll(0,170,.62,{m:'ok',aL:2.2,aR:.4})});kuro(t,960,800,.42)},
 c14(t){lay(.5,0,0,1.05,()=>pic('living',0,-60));lay(1,0,0,1.05,()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore();bearX(620,900,720);polaroid(1330,480,.06,1.35*back(pr(t,s_('c14')+.1,s_('c14')+.4)),'火星',()=>{marsSky(.8);c.drawImage(IM.marsG,-260,40,600,200);doll(0,170,.62,{m:'ok',aL:2.2,aR:.4})})})},
 c15(t){shout(t,{aL:1.0,aR:1.0,m:'angry'})},
 // ---- 4. 木星 ----
 j0(t){const u=eio(len('j0'));space(t,{mw:.25});jup(mix(1500,1180,u),mix(640,560,u),mix(330,560,u));boxR(mix(200,430,u),mix(760,470,u),.42,{r:.5,fl:1,d:{m:'wow',aL:.4,aR:.4}})},
 j1(t){space(t,{mw:.2});jup(1500,900,980);doll(500,860,1.15,{m:'wow',aL:2.6,aR:2.6})},
 j2(t){space(t,{mw:.1});jup(960,470,430);const n=pr(t,v_('j2')+1.2,v_('j2')+2.6)*11;for(let i=0;i<11;i++)if(i<n)at(960-430+39+i*78.2,470,back(cl(n-i)),()=>{c.save();sh(6,3,.4);c.drawImage(IM.earth,-38,-38,76,76);c.restore()});kuro(t,1650,240,.5)},
 j3(t){const u=len('j3');lay(.3,0,u*200,1,()=>{c.drawImage(IM.cldJ,-140,-60-u*200,2200,1500)});boxR(960,mix(-250,640,out(cl(u*1.6)))+Math.sin(t*3)*10,.9,{d:{m:'ok',aL:2.5,aR:2.5}});for(let i=0;i<7;i++)puff(i*330-60+Math.sin(t+i)*20,900+hash(i)*60,180,i)},
 j4(t){c.drawImage(IM.cldJ,-140,-260,2200,1500);boxR(420,560+Math.sin(t*2)*12,.72);for(let i=0;i<8;i++)puff(i*290-60,1060+hash(i)*40,150,i);doll(1000,800,1.15,{m:t<v_('j4')-.1?'ok':'worry',aL:.4,aR:.4,lean:t>v_('j4')?.09:0});kuro(t,1580,300,.5)},
 j6(t){shout(t,{aL:2.0,aR:2.0,m:'wow'})},
 j7(t){fill('#2c2036');const b=t>TM.j7b-.2,u=b?t-TM.j7b:0;at(960,1500,1,()=>{for(const[R,q]of[[1330,'#ead7b7'],[1130,'#dcb588'],[900,'#c08a5c'],[640,'#96603e'],[360,'#6a4230']]){c.save();sh(24,-6,.35);c.fillStyle='#faf7ee';c.beginPath();c.arc(0,0,R+8,0,7);c.fill();c.fillStyle=q;c.beginPath();c.arc(0,0,R,0,7);c.fill();c.restore()}});if(!b)for(let i=0;i<9;i++)tx('ガス',300+hash(i)*1320,330+hash(i+4)*440,60+hash(i+2)*50,'rgba(90,50,24,.75)',{f:HW,r:hash(i)-.5});const y=b?mix(200,760,pr(u,0,2.0)):170;line([[960,60],[960,y-140]],8,'rgba(255,255,255,.6)');at(960,y,1,()=>doll(0,90,.42,{m:'wow',aL:2.6,aR:2.6}),sway(t,7,.3));kuro(t,1600,260,.5)},
 j8(t){fallJ(t,()=>doll(960,860,1.5,{m:'angry',aL:2.7+Math.sin(t*18)*.2,aR:2.7-Math.sin(t*18)*.2,front:1,wk:Math.sin(t*12)*.3}))},
 j9(t){trip(t,.02+.22*len('j9'),(x,y)=>jup(x,y,165),'約40分',{a:v_('j9')+.7,z:110,r0:230});kuro(t,960,230,.4)},
 j10(t){fallJ(t,()=>at(960,500,1,()=>doll(0,330,1.3,{m:'wow',aL:2.6,aR:2.6,wk:Math.sin(t*12)*.3}),Math.sin(t*2.4)*.5))},
 j11(t){const u=pr(t,e_('j11'),E[TM.id.j11]);fallJ(t,()=>{const y=mix(0,-900,u*u);fieldS(960+Math.sin(t*3)*16,186+y,.85);line([[930,250+y],[930,420+y]],10,'#fff6dc');line([[990,250+y],[990,420+y]],10,'#fff6dc');doll(960,930+y,1.25,{m:'worry',aL:2.95,aR:2.95,wk:Math.sin(t*9)*.25})},1-u)},
 j12(t){if(t<v_('j12')-.1||t>e_('j12')+9){scope(t,()=>{fill('#120c14');jup(960,900,640);at(960,300+Math.sin(t*9)*8,1,()=>doll(0,60,.36,{m:'wow',aL:2.7,aR:2.7}),t*3)});return}lay(.4,0,0,1,()=>{fill('#1c2450');c.drawImage(IM.starN,-100,-60,2200,1180);star5(1560,190,26)});lay(1,0,0,1,()=>{rim('lawn',800);spr('tele',1190,900,330,{fl:1});bearX(720,905,700)})},
 // ---- 5. 海王星 ----
 d0(t){const u=eio(len('d0'));space(t,{mw:.35});nep(mix(1500,1240,u),mix(420,560,u),mix(120,430,u));boxR(mix(160,480,u),mix(800,560,u),.5,{r:.5,fl:1-pr(u,.8,1),d:{m:'ok',aL:.4,aR:.4}})},
 d1(t){shoutS(t,()=>{space(t,{mw:.3});nep(1560,980,620)},{aL:2.6,aR:2.6,m:'ok'})},
 d2(t){space(t,{mw:.35,x:len('d2')*60});nep(1240,560,430);boxR(480,570,.62,{d:{m:'ok',aL:.4,aR:.4}});kuro(t,1600,260,.5)},
 d3(t){space(t,{mw:.45,x:Math.sin(t*.9)*120});nep(960,1700,900);boxR(960,800,.8,{d:{m:'worry',aL:.3,aR:2.2+Math.sin(t*4)*.15}});dark(.12);sunS(1330,250)},
 d4(t){KEY.d3(t);const u=eio(pr(t,v_('d4'),v_('d4')+.5));if(u>0){pen(oval(1330,250,90,86),11,RE,u,885);arrow([1640,480],[mix(1640,1440,u),mix(480,330,u)],14,RE,1,887)}kuro(t,1640,620,.45)},
 d5(t){space(t,{mw:.4});sunS(960,330,1.4);doll(640,1220,2.1,{m:'flat',aL:.3,aR:1.85});rim('navy',915)},
 d6(t){space(t,{mw:.35});nep(960,1720,940);if(t>v_('d6'))rings(960,470,t,4,950);doll(960,850,1.15,{m:'angry',aL:2.6,aR:2.6,front:1})},
 d7(t){trip(t,.02+.07*len('d7'),(x,y)=>nep(x,y,125),'約4時間',{a:v_('d7')+.7,z:104});kuro(t,960,230,.4)},
 d8(t){shout(t,{aL:.6,aR:.6})},
 d9(t){space(t,{mw:.4});nep(960,1720,940);spr('tele',1170,860,380,{fl:1});doll(830,860,1.05,{m:'flat',aL:.4,aR:1.35});earth(480,190,16)},
 d10(t){scope(t,()=>{const u=pr(t,s_('d10'),s_('d10')+1.1);if(u<1){space(t);earth(960,480,mix(30,900,u**3))}else{pic('living',0,-60);c.drawImage(IM.floorW,-140,780,2300,700);pillar(1090);bearX(960,860,640,{hide:1,r:sway(t,3,.03)})}})},
 d11(t){face(t,'navy',{m:'ok',aL:.3,aR:2.2},{f0:()=>space(t),a:s_('d11')})},
 d12(t){const u=pr(t,s_('d12')+.2,E[TM.id.d12]-.3);space(t,{mw:.12});earth(300,470,150,{dot:1});nep(1640,470,130);pen([[470,470],[1500,470]],6,'rgba(255,255,255,.45)',1,801);polaroid(mix(560,1360,eio(u)),440,sway(t,4,.05),.85,'4時間 前',()=>{c.drawImage(IM.living,-260,-190,560,340);at(-40,180,1,()=>bearX(0,0,280,{hide:1}))});kuro(t,960,810,.42)},
 d13(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 d14(t){fill('#171b36');fade(.5,()=>c.drawImage(IM.starN,0,0,W,H));earth(180,520,120,{dot:1});const L=[['月','1.3秒 前',(x,y)=>moonD(x,y,80)],['火星','12分 前',(x,y)=>marsP(x,y,80)],['木星','40分 前',(x,y)=>jup(x,y,130)],['海王星','4時間 前',(x,y)=>nep(x,y,95)]];L.forEach(([n,s,f],i)=>{const x=510+i*390,a=v_('d14')+.1+i*.6,k=back(pr(t,a,a+.25));at(x,0,1,()=>{at(0,400,k,()=>{f(0,0)});at(0,650,k,()=>{note(s,0,0,62,{bg:i==3?YE:WH});tx(n,0,-92,54,'#fff',{sw:10,st:INK})})})});kuro(t,1700,170,.34)},
 d15(t){face(t,'navy',{m:'worry',aL:.3,aR:.3},{f0:()=>space(t),a:s_('d15'),z:1.06})},
 d16(t){const u=len('d16');lay(.5,40,0,1.05+u*.06,()=>pic('living',0,-60));lay(1,40,0,1.05+u*.06,()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore();pillar(1200);shd(960,880,800);bearX(960,900,760,{zz:1,r:.05+Math.sin(t*1.6)*.035});zzz(1140,300,t)});note('いま',330,190,96,{k:back(pr(t,s_('d16')+.3,s_('d16')+.55)),r:-.06,bg:YE})},
 d17(t){shout(t,{aL:2.8,aR:2.8})},
 d18(t){trip(t,.02+.05*len('d18'),(x,y)=>nep(x,y,125),'約4時間',{a:v_('d18')+.7,z:104,w:'起きて'});kuro(t,960,230,.4)},
 // ---- 6. いちばん遠い機械 ----
 e0(t){const u=len('e0');space(t,{mw:.5,x:u*-60});boxR(mix(860,960,u),mix(640,560,u),mix(.55,.3,eio(u)),{r:sway(t,.8,.12),d:{m:'flat',aL:.3,aR:.3}})},
 e1(t){space(t,{mw:.5});boxR(960,790,1.05,{r:sway(t,.8,.05),d:{m:'worry',aL:.3,aR:.3,lean:sway(t,1,.08)}})},
 e2(t){const u=eio(len('e2'));space(t,{mw:.5});probe(mix(1760,1240,u),mix(120,380,u),mix(.05,.85,u*u),-.25);boxR(480,860,.8,{r:sway(t,.8,.05),d:{back:1,aL:.3,aR:.3}})},
 e3(t){space(t,{mw:.5});probe(1300,380,.9,-.25);boxR(520,900,1.0,{r:-.05,d:{m:'wow',aL:.4,aR:2.0}})},
 e4(t){const b=t>TM.e4b-.2;if(!b){space(t,{mw:.4});probe(960,430,1.25,-.12+len('e4')*.05);note('ボイジャー1号',960,790,84,{k:back(pr(t,v_('e4')+.15,v_('e4')+.4)),r:-.02});kuro(t,1640,250,.48);return}space(t,{mw:.15});const u=eio(pr(t,TM.e4b-.1,TM.e4b+1.8));earth(260,720,90,{dot:1});const P=[];for(let i=0;i<=30;i++){const v=i/30*u;P.push([mix(330,1500,v),mix(690,260,v)-Math.sin(v*3)*60])}line(P,8,'#fff6dc');const q=P[30];probe(q[0],q[1],.45,-.35);at(640,790,back(pr(u,.02,.2)),()=>{card(0,0,430,150,WH,-.02);big_('1977年',0,6,100,RE)});kuro(t,1640,760,.42)},
 e4q(t){space(t,{mw:.5});probe(1300,380,.9,-.25);boxR(520,900,1.0,{r:-.05,d:{m:'wow',aL:.4,aR:2.3}})},
 e4r(t){const b=t>TM.e4rb-.15,u=pr(t,v_('e4r')+.2,b?TM.e4rb:TM.e4rb-.3);space(t,{mw:.15});const Y=430,x0=330,x1=1560;pen([[x0+120,Y],[x1-190,Y]],6,'rgba(255,255,255,.4)',1,811);earth(x0,Y,100,{dot:1});probe(x1,Y+10,.5,-.2);const X=mix(x0+130,x1-200,u);line([[x0+120,Y],[X,Y]],14,'#ffe88a');glow(X,Y,90,.9,'255,235,150');c.fillStyle='#fffbe0';c.beginPath();c.arc(X,Y,17,0,7);c.fill();if(!b)at(960,700,back(pr(t,v_('e4r')+.5,v_('e4r')+.75)),()=>{card(0,0,560,170,WH,-.02);big_('光で 1日',0,6,112,INK)});else at(960,700,back(pr(t,TM.e4rb+.9,TM.e4rb+1.15)),()=>{card(0,0,560,190,YE,.02);big_('1光日',0,6,140,RE)});kuro(t,960,190,.4)},
 e5(t){shout(t,{aL:2.4,aR:2.4,m:'wow'})},
 e5c(t){space(t,{mw:.4});probe(860,470,1.1,-.12+len('e5c')*.05);at(860,820,back(pr(t,v_('e5c')+1.0,v_('e5c')+1.25)),()=>{card(0,0,720,150,WH,-.015);big_('いちばん 遠く',0,6,92,RE)});kuro(t,1640,300,.48)},
 e5d(t){space(t,{mw:.5});probe(1330,360,.8,-.25);boxR(600,900,1.05,{r:-.04,d:{m:'wow',aL:2.4,aR:2.4}})},
 e5e(t){trip(t,.02+.04*len('e5e'),(x,y)=>probe(x,y,.42,-.2),'約1日',{a:v_('e5e')+.7,z:112});kuro(t,960,230,.4)},
 e5f(t){shoutS(t,()=>{space(t,{mw:.4});probe(1560,230,.4,-.25)},{aL:2.4,aR:2.4,m:'wow'})},
 e6(t){fill('#1c1b30');fade(.4,()=>c.drawImage(IM.starN,0,0,W,H));at(960,450,1,()=>gold(0,0,270),t2*.5);[['こんにちは',-560,-200],['Hello',560,-230],['Bonjour',-600,60],['你好',590,40],['Hola',-420,280],['안녕하세요',450,280]].forEach(([s,x,y],i)=>note(s,960+x,450+y,72,{k:back(pr(t,v_('e6')+.5+i*.28,v_('e6')+.75+i*.28)),r:(hash(i+3)-.5)*.2,bg:[WH,'#cfe0fa','#ffe0a0','#f6c9c0','#d7ecd0','#e6d8f4'][i]}));kuro(t,960,850,.34)},
 e7(t){const u=pr(t,e_('e7')+.3,E[TM.id.e7]);space(t,{mw:.5});probe(1300,380-u*30,.9+u*.03,-.25);boxR(520,900,1.0,{r:-.05,d:{m:'ok',aL:.4,aR:2.5+Math.sin(t*9)*.25*(1-pr(u,.6,.8))}})},
 e7a(t){space(t,{mw:.5});probe(1300,350,.93,-.25);boxR(520,900,1.0,{r:-.05,d:{m:'worry',aL:.4,aR:.9,lean:.08}})},
 e7b(t){const b=t>TM.e7bb-.2,Y=430;space(t,{mw:.15});earth(1560,Y,120,{dot:1});probe(380,Y,.62,.1);const a=b?TM.e7bb:v_('e7b')-.4;for(let i=0;i<8;i++){const u=(t-a)*.55-i*.16;if(u<0||u>1)continue;if(!b&&(t-a)-u/.55>1.0)continue;const X=mix(600,1390,b?u:u*.62),o=b?1:1-pr(u,.6,1);c.strokeStyle=b?`rgba(160,235,170,${o})`:`rgba(255,226,120,${o})`;c.lineWidth=12;c.lineCap='round';c.beginPath();c.arc(X-60,Y,70,-.7,.7);c.stroke()}if(!b){const k=back(pr(t,v_('e7b')+1.0,v_('e7b')+1.25));if(k>0)at(1090,Y,k,()=>{line([[-55,-55],[55,55]],26,RE);line([[55,-55],[-55,55]],26,RE)})}at(960,720,back(pr(t,b?TM.e7bb:v_('e7b'),(b?TM.e7bb:v_('e7b'))+.25)),()=>{card(0,0,360,170,b?YE:WH,b?.02:-.02);big_(b?'12月':'11月',0,6,120,b?'#2f6f62':INK)});kuro(t,960,190,.4)},
 e7c(t){shoutS(t,()=>{space(t,{mw:.4});probe(1540,230,.45,-.25)},{aL:2.6,aR:2.6,m:'ok'})},
 e7p(t){fill('#060610');for(let i=0;i<4;i++){c.save();c.translate(300+i*380,0);c.rotate(.16);const g=c.createLinearGradient(-90,0,90,0);g.addColorStop(0,'rgba(255,220,170,0)');g.addColorStop(.5,`rgba(255,${200+i*10},150,.13)`);g.addColorStop(1,'rgba(255,220,170,0)');c.fillStyle=g;c.fillRect(-90,-300,180,1700);c.restore()}const X=1130,Y=470;glow(X,Y,40,.8,'150,200,255');c.fillStyle='#d5e8ff';c.beginPath();c.arc(X,Y,5,0,7);c.fill();const u=eio(pr(t,v_('e7p')+1.1,v_('e7p')+1.7));if(u>0)pen(oval(X,Y,58,56),8,'#fff',u,890);if(t>=s_('e7r'))polaroid(520,440,-.05,1.15*back(pr(t,v_('e7r'),v_('e7r')+.25)),'シロクマ',()=>{c.drawImage(IM.living,-260,-190,560,340);at(-20,190,1,()=>bearX(0,0,300,{zz:1}))});kuro(t,1600,790,.42);if(t>=s_('e7q')&&t<s_('e7r')){doll(480,1180,1.7,{m:'flat',aL:.3,aR:.3});rim('navy',915)}},
 e8(t){space(t,{mw:.5});boxR(700,900,1.05,{r:-.04,d:{m:'ok',aL:.3,aR:1.9}});star5(1500,280,20,'255,190,150')},
 e9(t){const u=len('e9');space(t,{mw:.15});probe(330,420,.45,-.1);star5(1640,420,30,'255,170,130');pen([[520,420],[1540,420]],8,'#fff6dc',1,892);for(let i=1;i<7;i++)line([[520+i*146,400],[520+i*146,440]],7,'#fff6dc');at(960,610,pv('e9',.25,1.1),()=>{card(0,0,620,200,WH,-.02);big_('約7万年',0,6,140,RE)});kuro(t,1660,760,.42)},
 e10(t){const a=e_('e10')+.1,u=pr(t,a,E[TM.id.e10]);if(u>0){space(t,{mw:.4});for(let i=0;i<60;i++){const q=hash(i)*P2,r=150+((hash(i+4)*900+t*2400)%1100);line([[CX+Math.cos(q)*r,500+Math.sin(q)*r],[CX+Math.cos(q)*(r+160),500+Math.sin(q)*(r+160)]],5,'rgba(220,235,255,.8)')}boxR(960,640,mix(1,.3,u),{fl:1,d:{back:1,aL:2.5,aR:2.5}})}else shoutS(t,()=>space(t,{mw:.4}),{aL:2.6,aR:.5})},
 e11(t){const b=t>TM.e11_b-.2;if(!b){const u=eio(pr(t,s_('e11'),v_('e11')+1.4));space(t,{mw:.4});redS(mix(1300,1240,u),420,mix(60,290,u));boxR(440,mix(900,820,u),.7,{d:{back:1,aL:.4,aR:.4}});note('プロキシマ・ケンタウリ',1240,800,72,{k:back(pr(t,v_('e11')+1.1,v_('e11')+1.35)),r:-.015});kuro(t,440,220,.42);return}space(t,{mw:.15});const u=eio(pr(t,TM.e11_b,TM.e11_b+1.5));sunD(330,440,120);note('太陽',330,660,64,{r:-.02});earth(560,440,34);note('地球',560,560,48,{r:.02});pen([[620,440],[1480,440]],8,'#fff6dc',u,812);redS(1600,440,46);note('プロキシマ',1560,600,64,{k:back(pr(u,.8,1)),r:.015});at(1040,300,back(pr(u,.6,.9)),()=>{card(0,0,430,120,WH,-.015);big_('4.2光年',0,5,84,INK)});kuro(t,960,790,.42)},
 e11a(t){space(t,{mw:.4});redS(1420,400,330);doll(620,935,1.25,{m:'ok',aL:.3,aR:2.2})},
 e11b(t){const b=t>TM.e11bb-.15,k=back(pr(t,v_('e11b')+.5,v_('e11b')+.75));space(t,{mw:.12});sunD(560,440,280);redS(1380,440,40);note('太陽',560,800,72,{r:-.02});note('プロキシマ',1380,800,72,{r:.015});if(!b){at(560,440,1,()=>note('5500度',0,0,84,{k,r:-.02}));note('2700度',1380,570,84,{k:back(pr(t,v_('e11b')+1.0,v_('e11b')+1.25)),r:.015,bg:'#cfe0fa'})}else{pen(oval(1380,440,92,88),10,YE,eio(pr(t,TM.e11bb+.1,TM.e11bb+.6)),813);at(1380,620,back(pr(t,TM.e11bb+1.0,TM.e11bb+1.25)),()=>{card(0,0,420,130,WH,-.015);big_('7分の1',0,5,92,RE)})}kuro(t,1700,190,.36)},
 e11c(t){space(t,{mw:.4});redS(1130,500,80);doll(780,935,1.25,{m:'ok',aL:.3,aR:1.9})},
 e11p(t){sky3(t);doll(620,900,1.15,{m:'wow',aL:2.4,aR:2.4});boxR(280,900,.55)},
 e11q(t){sky3(t);doll(620,900,1.15,{m:'flat',aL:.3,aR:.3});boxR(280,900,.55);const b=t>TM.e11qb-.1;if(!b){const u=eio(pr(t,v_('e11q')+.1,v_('e11q')+.6));pen(oval(1180,470,215,205),13,YE,u,894)}else{const u=eio(pr(t,TM.e11qb,TM.e11qb+.6));pen(oval(1585,190,130,86),13,YE,u,896)}kuro(t,960,190,.4)},
 e12(t){sky3(t);doll(620,900,1.15,{m:'ok',aL:.3,aR:2.0});boxR(280,900,.55)},
 e13(t){trip(t,.01+.02*len('e13'),(x,y)=>redS(x,y,110),'約4年',{a:v_('e13')+.7,z:112});kuro(t,960,230,.4)},
 e14(t){const u=out(pr(t,s_('e14')+.1,s_('e14')+1));lay(.3,0,0,1,()=>{c.drawImage(IM.skyn,-140,-60,2200,1180)});lay(1,0,0,1,()=>{bearX(1180,980,mix(420,1050,u));at(440,900,1,()=>{c.save();sh(18,8,.4);c.fillStyle='#faf7ee';c.fillRect(-190,-250,380,250);c.fillStyle='#b5422f';c.beginPath();c.moveTo(-230,-240);c.lineTo(0,-400);c.lineTo(230,-240);c.fill();c.restore();c.fillStyle='#8a5a34';c.fillRect(-40,-130,80,130);c.fillStyle='#8fc7ee';c.fillRect(-150,-190,80,70);c.fillRect(70,-190,80,70)});rim('lawn',880)})},
 // ---- 7. 黒い穴 ----
 k0(t){const u=eio(len('k0'));space(t,{mw:.5});itoko(mix(1500,1200,u),mix(300,440,u),mix(.12,.95,u*u));boxR(mix(160,430,u),860,.7,{r:.1,fl:1-u,d:{back:1,aL:.3,aR:.3}})},
 k1(t){space(t,{mw:.5});itoko(1200,440,.95);doll(480,880,1.15,{m:'wow',aL:2.3,aR:2.3})},
 k2(t){const y=(1-back(pr(t,v_('k2')-.15,v_('k2')+.15)))*-700;space(t,{mw:.3});if(t<TM.k2b-.15){itoko(560,460,.85);clerkS(1390,460+y,.95);return}const u=pr(t,TM.k2b+.1,TM.k2b+1.5),r=mix(330,4,u*u*u);if(u<1){glow(560,460,r*2.6,.7,'150,190,255');ball(560,460,r,()=>{c.fillStyle='#8fb8f4';c.fillRect(-r,-r,r*2,r*2);texo('cldT',r,.45)});for(let i=0;i<10;i++){const a=i*P2/10+.2,R=r+150-60*((t*2.4)%1);line([[560+Math.cos(a)*(R+60),460+Math.sin(a)*(R+60)],[560+Math.cos(a)*R,460+Math.sin(a)*R]],12,'#fff6dc')}}else itoko(560,460,.85*back(pr(t,TM.k2b+1.5,TM.k2b+1.8)));clerkS(1390,460,.95)},
 k2a(t){space(t,{mw:.3});itoko(560,460,.85);clerkS(1390,460,.95)},
 k3(t){space(t,{mw:.3});itoko(500,430,.72);clerkS(1420,430,.8);doll(960,935,1.05,{m:'flat',aL:.3,aR:.3,lean:Math.sin(t*3.4)*.12})},
 k4(t){const b=t>TM.k4b-.2;fill('#0b0a14');fade(.4,()=>c.drawImage(IM.starN,0,0,W,H));for(let i=0;i<9;i++){c.strokeStyle=`rgba(255,${150+i*10},90,${.12+i*.05})`;c.lineWidth=9;c.beginPath();c.ellipse(960,460,820-i*78,430-i*41,0,0,7);c.stroke()}c.save();sh(40,0,.9);c.fillStyle='#000';c.beginPath();c.arc(960,460,130,0,7);c.fill();c.restore();c.strokeStyle='#ffd9a0';c.lineWidth=8;c.beginPath();c.arc(960,460,134,0,7);c.stroke();const u=((b?t-TM.k4b:t-s_('k4'))*.42),a=u*8+2,r=mix(760,60,u**.8);if(!b&&u<1)fade(1-pr(u,.86,.98),()=>at(960+Math.cos(a)*r,460+Math.sin(a)*r*.53,mix(1,.15,u),()=>doll(0,120,.5,{m:'wow',aL:2.4,aR:2.4}),a));else {for(let j=0;j<5;j++){const T=(t-TM.k4b+.2)*.75+j/5,v=T%1,a0=j*P2/5-1.2;if(T<j/5)continue;for(let i=9;i>=0;i--){const w=v-i*.022;if(w<0)continue;const R=112*Math.sin(w*Math.PI),q=a0+w*1.1;c.fillStyle=`rgba(255,226,90,${1-i*.1})`;c.beginPath();c.arc(960+Math.cos(q)*R,460+Math.sin(q)*R,14-i,0,7);c.fill()}}const q=back(pr(t,TM.k4b,TM.k4b+.25));if(q>0){line([[1210,650],[1050,520]],8,YE);at(1270,690,q,()=>{card(0,0,170,140,WH,.03);big_('光',0,6,96,RE)})}}kuro(t,1640,240,.48)},
 k5(t){shoutS(t,()=>{space(t,{mw:.4});itoko(1500,250,.6)},{aL:2.7,aR:2.7,m:'ok'})},
 k6(t){const u=out(pr(t,s_('k6')-1.3,s_('k6')-.2));space(t,{mw:.4});itoko(1430,440,.95);at(mix(0,760,u),900,1,()=>doll(0,0,1.15,{m:'worry',aL:.6,aR:.6,lean:-.1+Math.sin(t*7)*.02}))},
 k7(t){space(t,{mw:.4});itoko(1430,440,.95);doll(760,900,1.15,{m:t>e_('k7')?'worry':'flat',aL:.4,aR:.4});kuro(t,420,280,.55)},
 k8(t){const u=eio(pr(t,s_('k8')+.1,s_('k8')+1.2));space(t,{mw:.4});itoko(1430,440,.95);doll(mix(760,430,u),900,1.15,{m:'flat',aL:.3,aR:.3,wk:Math.sin(t*14)*.35*(u<1?1:0)})},
 k9(t){space(t,{mw:.4});itoko(1330,470,1.05,{sad:1,r:Math.sin(t*1.5)*.09-.06});at(1330,470,1.05,()=>{for(const e of[-1,1]){c.fillStyle='#8fd0ff';const v=(t2*.7+(e>0?.5:0))%1;c.beginPath();c.ellipse(e*74,24+v*110,13,20,0,0,7);c.fill()}});kuro(t,440,330,.6)},
 k10(t){const u=pr(t,s_('k10')+.2,E[TM.id.k10]);space(t,{mw:.4,x:u*200});itoko(1330+u*120,430,mix(.95,.6,u),{r:Math.sin(t*6)*.12});boxR(560-u*160,860,.85,{fl:u,r:-.1,d:{m:'ok',aL:2.5+Math.sin(t*10)*.3,aR:.4}})},
 // ---- 8. 銀河の外 ----
 f0(t){const u=len('f0'),q=eio(pr(u,.05,.92)),w=Math.exp(mix(Math.log(26000),Math.log(1500),q));fill('#05060f');fade(1-pr(u,.25,.6),()=>space(t,{mw:.6*(1-u)}));if(u>.4)fade(pr(u,.4,.8),()=>deepF());gal('galM',960+w*.16*(1-q)*0,mix(560,460,q),w,.08*q,pr(u,.12,.4));boxR(960,mix(700,930,pr(u,.1,.9)),.5,{fl:1-pr(u,.9,1),d:{back:1,aL:.4,aR:.4}})},
 f1(t){deepF();gal('galM',960,430,1500,.08+(t-s_('f0'))*.006);doll(960,935,1.0,{back:1,aL:.25,aR:.25})},
 f2(t){deepF();gal('galM',960,430,mix(1500,1650,len('f2')),.08+(t-s_('f0'))*.006);if(t>TM.f2b-.1)for(let i=0;i<26;i++){const k=pr(t,TM.f2b+i*.05,TM.f2b+.3+i*.05);if(k>0){const a=hash(i)*P2,r=hash(i+8)**.6;star5(960+Math.cos(a)*r*560,430+Math.sin(a)*r*190,8+k*8*(1+Math.sin(t2*8+i)*.4))}}doll(480,935,.95,{back:1,aL:.25,aR:.25});kuro(t,1620,260,.48)},
 f3(t){deepF();gal('galM',960,430,1650,.08+(t-s_('f0'))*.006);doll(480,935,.95,{m:'worry',aL:.4,aR:2.0+Math.sin(t*5)*.2})},
 f4(t){deepF();gal('galM',960,430,1650,.08+(t-s_('f0'))*.006);const u=eio(pr(t,v_('f4'),v_('f4')+.6));if(u>0){pen(oval(1190,560,92,54),11,RE,u,898);arrow([1560,800],[mix(1560,1290,u),mix(800,620,u)],15,RE,1,899)}kuro(t,1660,250,.46);doll(480,935,.95,{back:1,aL:.25,aR:.25})},
 f5(t){const z=mix(1,3.2,eio(pr(t,s_('f5'),s_('f5')+1.0)));fill('#05060f');cam(mix(960,1190,pr(z,1,3.2)),mix(500,560,pr(z,1,3.2)),z,()=>{gal('galM',960,430,1650,.08+(t-s_('f0'))*.006);pen(oval(1190,560,92,54),8,RE,1,898)});doll(1500,1230,1.9,{m:'flat',aL:.3,aR:.3});rim('navy',915)},
 f6(t){deepF();gal('galM',960,430,1500,.08+(t-s_('f0'))*.006);at(1300,520,1,()=>{for(let i=0;i<3;i++)card(-40+i*30,-60+i*34,340,230,'#fffdf6',(hash(i)-.5)*.3);card(20,8,300,190,'#d9d6cc',.03);tx('写真 なし',20,10,58,'#77757f',{f:HW})});doll(560,935,1.05,{back:1,aL:.25,aR:.25});kuro(t,1620,230,.46)},
 f7(t){deepF();gal('galM',960,430,1500,.08+(t-s_('f0'))*.006);doll(800,935,1.2,{m:'ok',aL:.4,aR:2.4,front:1});const[x,y]=handR(800,935,1.2,2.4);line([[x,y+120],[x,y-330]],14,'#8a5a34');at(x,y-330,1,()=>{c.save();sh(12,6,.4);c.fillStyle=YE;c.beginPath();c.moveTo(4,0);c.quadraticCurveTo(150,Math.sin(t2*7)*30-10,300,10);c.lineTo(300,170);c.quadraticCurveTo(150,160+Math.sin(t2*7)*30,4,160);c.fill();c.restore();big_('1ばん',150,84,82,RE)})},
 f8(t){const a=e_('f8')+.15,u=pr(t,a,E[TM.id.f8]);deep(t,{u:u*1.1});if(u<=0)gal('galM',960,430,1500,.1);boxR(700,900,mix(.95,.7,u),{fl:cl(u*5),d:{m:'ok',aL:2.4,aR:2.4}});if(u<.05)fieldS(1360,420,.85)},
 f9(t){deep(t);spr('tele',1170,900,400,{fl:1});doll(830,900,1.1,{m:'flat',aL:.4,aR:1.35})},
 f10(t){const u=len('f10');scope(t,()=>{if(u<.3){deepF();gal('galM',960,480,mix(200,3000,(u/.3)**2))}else if(u<.5){space(t);earth(960,480,mix(20,1200,((u-.3)/.2)**3))}else{const q=pr(u,.5,1);pic('fern',0,-20);spr('trex',mix(1650,1010,out(pr(q,.15,.7))),900-Math.abs(Math.sin(t*5))*14*(q<.7?1:0),1000,{fl:1});c.save();c.globalAlpha=1;c.beginPath();c.moveTo(300,1200);for(let i=0;i<=60;i++)c.lineTo(400+i*20,775+Math.sin(i*.55)*24+(i%2)*46*hash(i+3)+hash(i)*26);c.lineTo(1700,1200);c.closePath();c.save();sh(14,-4,.5);c.fillStyle='#1e2a12';c.fill();c.restore();c.clip();c.drawImage(IM.fern2,0,520,2200,420,-140,740,2200,420);c.restore()}})},
 f11(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 f12(t){const u=pr(t,s_('f12')+.2,E[TM.id.f12]-.3);deepF();gal('galM',330,430,520,.1);boxR(1610,640,.62,{d:{m:'wow',aL:.4,aR:.4}});pen([[600,480],[1430,480]],6,'rgba(255,255,255,.5)',1,801);polaroid(mix(640,1330,eio(u)),440,sway(t,4,.05),.95,'6600万年 前',()=>{c.drawImage(IM.fern,-260,-190,560,340);spr('trex',0,130,330,{fl:1})});kuro(t,960,820,.42)},
 f13(t){face(t,'#c2452f',{m:'wow',aL:2.3,aR:2.3},{ray:YE,a:s_('f13')})},
 f14(t){pic('fern',0,-60);c.save();c.globalAlpha=.25;fill('#0b1a10');c.restore();spr('trex',620,930,900,{r:sway(t,1.4,.012)});kuro(t,1480,420,.8)},
 f15(t){const u=len('f15');pic('fern',0,-60);if(u<.45)spr('trex',760+u*200,960,1200,{r:sway(t,3,.015)});else{const q=back(pr(u,.45,.6));spr('trexF',960,1200+Math.sin(t*16)*8,mix(300,980,q)*(1+.05*Math.sin(t*20)*(u>.6?1:0)),{})}},
 f16(t){shout(t,{aL:2.6,aR:2.6,wk:Math.sin(t*22)*.4})},
 f17(t){pic('fern',0,-60);spr('trex',1000,930,950,{r:sway(t,1.4,.012),fl:1});for(let i=0;i<1;i++)tx('？',560,300,190,YE,{f:DG,sw:30,st:INK});kuro(t,1560,330,.6)},
 // ---- 9. はて ----
 g0(t){deep(t);boxR(700,900,.95,{d:{m:'ok',aL:2.4,aR:2.4}});fieldS(1360,440,.9)},
 g1(t){const u=len('g1');deep(t,{u:Math.min(.999,eio(u)*3%1)});boxR(960,860,.7,{fl:1-pr(u,.85,1),d:{back:1,aL:2.4,aR:2.4}})},
 g2(t){const u=eio(pr(t,e_('g2'),E[TM.id.g2]));deep(t,{x:Math.sin(t*.7)*60});at(960,560,mix(1.2,.8,u),()=>doll(0,280,1.1,{m:'ok',aL:2.7,aR:2.7}),sway(t,.9,.05))},
 g3(t){deep(t,{x:Math.sin((t-s_('g3'))*1.2)*160});doll(960,935,1.2,{m:'flat',aL:.3,aR:.3,lean:Math.sin((t-s_('g3'))*1.2)*.1})},
 g4(t){deep(t,{x:80});doll(820,935,1.2,{m:'worry',aL:.3,aR:1.55+Math.max(0,Math.sin(t*9))*.4,lean:.05});kuro(t,1500,330,.6)},
 g6(t){shout(t,{aL:1.3,aR:1.3})},
 g7(t){const b=t>TM.g7b-.15,u=eio(pr(t,s_('g7')+.2,v_('g7')+1.8));hate(t,()=>{},{u,L:'earth',R:b?'doll':0,b:b?pr(t,TM.g7b,TM.g7b+.3):0});kuro(t,240,230,.44)},
 g8(t){deep(t);cam(CX,520,1,()=>doll(960,1240,2.0,{m:'flat',aL:.3,aR:2.0}));rim('navy',915)},
 g9(t){const u=eio(pr(t,s_('g9')+.05,v_('g9')+.7));hate(t,()=>{},{u,L:'doll',R:'earth',b:pr(t,v_('g9')+.7,v_('g9')+1.0)});kuro(t,240,230,.44)},
 g10(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 g11(t){const u=eio(pr(t,s_('g11')+.1,s_('g11')+1.4));deepF();for(const[x,q,f]of[[650,'#8fc7ee',0],[1270,YE,1]]){c.save();c.fillStyle=f?'rgba(255,216,74,.12)':'rgba(143,199,238,.14)';c.beginPath();c.arc(x,460,400*u,0,7);c.fill();c.restore();pen([...Array(41).keys()].map(i=>[x+Math.cos(i/40*P2)*400*u,460+Math.sin(i/40*P2)*400*u]),10,q,1,900+f)}earth(650,460,60,{dot:1});doll(1270,570,.5,{m:'ok',aL:2.3,aR:2.3});kuro(t,960,830,.42)},
 g12(t){face(t,'navy',{m:'ok',aL:.3,aR:.3},{f0:()=>deep(t),a:s_('g12')})},
 g13(t){const u=pr(t,s_('g13'),E[TM.id.g13]);deep(t);at(960,560,mix(1.25,.72,eio(u)),()=>{if(t>v_('g13'))rings(0,-80,t,5,1500);doll(0,250,1.0,{m:t<e_('g13')?'angry':'ok',aL:2.5,aR:2.5,front:1})},sway(t,.8,.05))},
 g14(t){const b=t>TM.g14b-.2,u=b?pr(t,TM.g14b,E[TM.id.g14]):0,x1=mix(1180,1760,u);deepF();const x0=330;doll(x0,600,.6,{m:'worry',aL:.4,aR:2.0});const n=10;for(let i=0;i<=n;i++){const x=mix(470,x1-70,i/n);line([[x,400],[x,540]],6,'rgba(143,199,238,.75)')}line([[470,470],[x1-70,470]],6,'rgba(143,199,238,.75)');earth(x1,470,mix(95,60,u),{dot:1});fuda(mix(640,860,b?.5+.5*u:pr(t,s_('g14'),TM.g14b)*.5),462,.72);kuro(t,960,820,.42)},
 g15(t){deep(t);doll(960,1240,2.0,{m:'worry',aL:.3,aR:.3});rim('navy',915);kuro(t,1560,330,.55)},
 g17(t){const u=eio(len('g17'));deep(t);at(960,560,mix(.7,.38,u),()=>doll(0,250,1.0,{m:'worry',aL:.2,aR:.2}),sway(t,.6,.06))},
 g18(t){deep(t);at(960,560,mix(.38,.24,eio(len('g18'))),()=>doll(0,250,1.0,{m:'worry',aL:.2,aR:.2}),sway(t,.6,.06));kuro(t,1560,300,.5)},
 g19(t){face(t,'navy',{m:'flat',aL:.15,aR:.15},{f0:()=>deep(t),a:s_('g19'),z:1.03})},
 g20(t){shout(t,{aL:2.7,aR:2.7})},
 // ---- 10. 家 ----
 h0(t){const u=t-s_('h0'),sh_=eio(pr(u,1.5,2.0)),op=1-.68*sh_;room5(t,{op,in:()=>doll(mix(770,634,sh_),mix(-200,820,out(pr(u,.1,.7))),.92,{m:'ok',aL:u<.8?2.6:.4,aR:u<.8?2.6:.4})})},
 h1(t){lay(.5,0,0,1.05,()=>pic('living',0,-60));lay(1,0,0,1.05,()=>{c.save();sh(26,-6,.3);c.drawImage(IM.floorW,-340,800,2600,800);c.restore();pillar(1200);shd(960,880,800);bearX(960,900,740,{zz:t<v_('h1')+.6,hide:t>v_('h1')+1.0})})},
 h2(t){room5(t,{op:.32,in:()=>doll(634,820,.92,{m:'ok',aL:.2,aR:.2}),z:1.12,x:-20,y:60})},
 h3(t){const u=eio(pr(t,v_('h3')-.3,v_('h3')+.1));room5(t,{op:mix(.32,1,u),in:()=>doll(mix(634,770,u),820,.92,{m:'ok',aL:.4,aR:.4})});blurD(3,()=>spr('bear',1590,1130+(1-u)*500,800,{fl:1}))},
 h4(t){room5(t,{op:1,z:1+.5*eio(len('h4')),x:-150*eio(len('h4')),y:60*eio(len('h4')),in:()=>doll(770,820,.92,{m:'ok',aL:.35+Math.sin(t*5)*.1,aR:.35-Math.sin(t*5)*.1,lean:sway(t,5,.05)})})},
 h5(t){ticket2(t,s_('h5'),[['ぜったい 見つからない 場所',-240,60,INK],['→ 宇宙の はて',-120,72,INK]],'圏外',TM.stampT||v_('h5')+1.6)},
 h6(t){wall(t);bearX(1420,900,560);doll(700,905,1.2,{m:'ok',aL:.4,aR:2.6})},
 h7(t){wall(t);pillar(1010);doll(960,905,1.25,{m:'ok',noA:1});at(960,0,1,()=>{for(const e of[-1,1]){const X=e*74,Y=598,hx=e*33,hy=470;for(const[w,q]of[[56,'#faf7ee'],[40,'#e9930f']]){c.strokeStyle=q;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(X,Y);c.lineTo(hx,hy+14);c.stroke()}c.fillStyle='#c9a13a';c.beginPath();c.arc(X,Y,10,0,7);c.fill();hand(hx,hy,31)}})},
 h8(t){wall(t);pillar(1010);doll(960,905,1.25,{m:t<e_('h8')-.2?'ok':'flat',aL:.3,aR:.3,lean:t>e_('h8')?.08:0});if(t<e_('h8'))for(let i=0;i<3;i++){const u=(t*1.4+i/3)%1;c.strokeStyle=`rgba(226,59,50,${.7*(1-u)})`;c.lineWidth=12;c.beginPath();c.arc(1920,120,120+u*420,1.8,3.4);c.stroke()}},
 h9(t){shout(t,{aL:.5,aR:2.8,m:'wow'})},
 fin(t){const u=t-s_('fin'),p=eio(pr(u,2.6,7));lay(.15,0,0,1,()=>{c.fillStyle='#0c1230';c.fillRect(-300,-1200,2600,3000);for(const y of[-900,-60])c.drawImage(IM.starN,-140,y-p*-200,2200,1180);at(1180,mix(300,430,p),1,()=>{moonD(0,0,mix(170,235,p));at(20,-mix(170,235,p)+16,mix(.8,1.1,p),()=>{at(0,0,1,()=>bearX(0,0,150,{r:Math.sin(t2*5)*.1}));boxR(-120,4,.16)})})});lay(1,0,-p*110,1,()=>{rim('lawn',800);doll(760,905,1.0,{back:1,aL:.3,aR:u<7?2.5+Math.sin(t*8)*.3:.3,m:'ok'})});if(u>9.4)dark(pr(u,9.4,10.8),'5,7,20')}
};
const star5=(x,y,r,col='255,240,200')=>{glow(x,y,r*5,.8,col);c.fillStyle=`rgb(${col})`;c.beginPath();for(let i=0;i<8;i++){const q=i%2?.34:1.25;c.lineTo(x+Math.cos(i*P2/8)*r*q,y+Math.sin(i*P2/8)*r*q)}c.fill()};
const sunS=(x,y,k=1)=>star5(x,y,20*k,'255,246,214');
const deepF=()=>{fill('#04050c');for(let i=0;i<110;i++){c.fillStyle=`rgba(${['255,240,215','215,225,255','255,215,190'][i%3]},${.25+.4*hash(i)})`;c.beginPath();c.ellipse(hash(i+300)*W,hash(i+500)*H,2+hash(i+9)*5,1.5+hash(i+19)*2,hash(i)*3,0,7);c.fill()}};
const redS=(x,y,R)=>{glow(x,y,R*2.6,.6,'255,110,70');ball(x,y,R,()=>{c.fillStyle='#d9482c';c.fillRect(-R,-R,R*2,R*2);texo('cldT',R,.55);})};
// 太陽が3つある空（となりの星の、惑星から見た想像）
function sky3(t){land(t,'marsR',{hy:760,sky:()=>{const g=c.createLinearGradient(0,0,0,760);g.addColorStop(0,'#1a1026');g.addColorStop(1,'#7a2f2c');c.fillStyle=g;c.fillRect(-400,-300,2800,1500);redS(1180,470,150);star5(1550,190,24,'255,246,214');star5(1620,186,18,'255,226,170')}});mul('#e8a088',.35)}
// 木星の中を落ちる。sp: 速さ
function fallJ(t,f,sp=1){fill('#c89a66');for(let i=-1;i<2;i++){const y=((-t*900*sp)%3000+3000)%3000-1500+i*1500;c.save();c.translate(-140,y);if(i&1){c.translate(0,1500);c.scale(1,-1)}c.drawImage(IM.cldJ,0,0,2200,1504);c.restore()}for(let i=0;i<10;i++){const y=((hash(i)*1500-t*1700*sp)%1500+1500)%1500-200;line([[hash(i+3)*W,y],[hash(i+3)*W,y+200]],7,'rgba(255,255,255,.5)')}f();for(let i=0;i<3;i++){const y=((i*700-t*2300)%2100+2100)%2100-400;puff(i%2?1750:170,y,150,i)}}
// 絵の上でさけぶ
function shoutS(t,b,d){b();for(let i=0;i<24;i++){const a=i*.2618+jit(i,.02);pen([[CX+Math.cos(a)*640,500+Math.sin(a)*430],[CX+Math.cos(a)*1180,500+Math.sin(a)*840]],13,YE,1,90+i)}doll(960,1240,2.35*(1+.03*Math.sin(t*34)*(talk('client')?1:0)),{front:1,m:'angry',...d});rim('navy',915)}
// 見えるはて: 左の人を中心にした円
function hate(t,f,o){deepF();const R=640*o.u,x=960,y=470;c.fillStyle='rgba(143,199,238,.13)';c.beginPath();c.ellipse(x,y,R,R*.62,0,0,7);c.fill();pen([...Array(49).keys()].map(i=>[x+Math.cos(i/48*P2)*R,y+Math.sin(i/48*P2)*R*.62]),10,'#8fc7ee',1,905);const w=(n,X,k)=>{if(n=='earth')earth(X,y,72*k,{dot:1});else if(n)at(X,y+110,k,()=>doll(0,0,.55,{m:'ok',aL:2.3,aR:2.3}))};w(o.L,x,1);if(o.R&&o.b>0){w(o.R,x+640,back(o.b));at(x+640,y-265,back(o.b),()=>note('はて',0,0,80,{bg:YE,r:.05}))}}
