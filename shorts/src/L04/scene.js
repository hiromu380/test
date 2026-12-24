// 第4号「電気をぜんぶ止めて」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',430,400,'a1','#ffe0a0'],['黒井',1330,430,'a3','#fbf7ec',-.04],['サテ',1560,220,'a20','#cfe0fa']];
const CUT={a1:'w:navy',a3:'w:kraft',c14:'w:cream',c22:'w:navy',d5:'w:cream',e14:'w:lawn',g8:'w:navy',h4:'w:cream',h5:'w:navy',f0:'i:960:560'};
const HB=[['#3b4a86','#4a5a99'],['#b5622f','#c67340'],['#2f7f86','#409099'],['#b88a1f','#cc9c30'],['#1c2450','#28316a'],['#c2452f','#d3573f']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['停電から 30分','停電から 1時間','停電から 1日','停電から 3日','停電から 1週間',''][n-1],b=>{if(n==1){spr('flashl',1390,900-b*10,520,{id:4600});doll(960,900,.6,{m:'ok',aL:.4,aR:1.6})}if(n==2){spr('iceB',1290,900-b*14,250,{id:4601});spr('iceC',1500,900-b*6,230,{id:4602});spr('iceD',1690,900-b*14,220,{id:4603});doll(980,900,.75,{m:'flat',aL:.7,aR:.7})}if(n==3){fieldS(1420,520,1.2);cup(1130,690,1.1,.5);thread([1080,720],[60,900],60,talk('field')?16:2,t);doll(960,900,.6,{m:'ok',aL:2.0,aR:.3})}if(n==4){wheel(1380,560,300,-t*7,y=>runner(t,1380,y,.92));}if(n==5){star(1500,300,16);star(1250,520,9);star(1690,560,8);doll(1330,900,.95,{back:1,aL:2.3,aR:.3})}if(n==6){lever(1420,500,1.0,mix(1,0,back(pr(u,.6,.9))))}},{bp:[104,112,120,140,84,126][n-1]});
const ICE=['iceA','iceB','iceC','iceD'],nearD=(t,o)=>doll(700,905,1.05,{m:'flat',aL:.2,aR:.2,...o});
const bot=(k,a,d)=>pr(t2x,a,a+d);
const KEY={
 o1(t){black();eyes(960,500,1.6,{dx:Math.sin(t*1.4)*16})},
 o2(t){black();eyes(690,520,1.2,{dx:14});if(t>v_('o2')-.1)clerkS(1330,470,.9);glow(1330,470,420,.14,'255,180,90')},
 o3(t){black();eyes(960,500,1.6,{dx:0})},
 o4(t){const u=eio(pr(t,v_('o4')+.8,E[TM.id.o4]));city(-120,-60,2160,1200,u,'near');dark(.15);at(960,470,1,()=>dialC(0,0,250,-t*2.2),0)},
 ttl(t){const u=t-s_('ttl');city(-200-u*10,-120,2300,1260,1);dark(.32,'10,8,30');const off=u>1.9;if(off)dark(.9,'5,7,18');[...'電気を'].forEach((q,i)=>at(500+i*150,360,back(pr(u,.1+i*.09,.35+i*.09)),()=>{sh(20,10,.6);tx(q,0,0,150,off?'#6d6f86':'#fff',{f:DG,sw:30,st:'#15131c'})},(hash(i+5)-.5)*.12));at(1160,360,back(pr(u,.45,.7)),()=>{sh(20,10,.6);tx('ぜんぶ',180,0,190,off?'#7d774f':YE,{f:DG,sw:34,st:'#15131c'})},-.03);at(960,650,back(pr(u,.8,1.05)),()=>{sh(24,12,.6);tx('止めて',0,0,300,off?'#7a4a48':RE,{f:DG,sw:50,st:off?'#1c1a26':'#fff'})},.02);if(!off)clerkS(1690,800,.5);else{eyes(1690,800,.7);if(u>2.0&&u<2.12)dark(.0)}},
 // ---- 1 ----
 a1(t){ver(t,{z:1.02,f:()=>{doll(760,905,1.1,{back:1,aL:.3,aR:.3,lean:-.03+sway(t,1,.02)})},sky:()=>{}})},
 a2(t){const u=t-v_('a2');ver(t,{z:1.05,y:-30,sky:()=>{STARS.forEach((q,i)=>{const k=pr(u,.3+i*.32,.45+i*.32);if(k>0)pen(oval(q[0],q[1],62,56),9,YE,k,4700+i)})},f:()=>doll(1080,905,1.05,{m:t>v_('a2')+.8?'angry':'worry',aL:.3,aR:t>v_('a2')?2.2:.3})});hs3(u)},
 a3(t){office2(t,{rg:ringing(t,s_('a3'),v_('a3')-.15)})},
 a4(t){const b=t>=TM.a4b;ver(t,{z:b?1.5:1.25,x:b?160:-120,y:b?106:80,f:()=>{doll(b?1080:800,905,1.1,{m:'angry',aL:b?2.5:1.5,aR:2.35});if(!b)phoneS(935,560,.9,-.2)}})},
 a5(t){skyN(.95,0);for(const q of STARS)star(...q);clerkS(960,480,1.0);rim('kraft',905)},
 a6(t){face(t,'#f2b51f',{m:'wow',aL:.6,aR:.6},{a:s_('a6')})},
 a7(t){const n=t>=TM.a7b,u=n?eio(pr(t,TM.a7b+.1,TM.a7b+1.2)):0;c.save();skyN(1-u,u);if(u>0)dots(Math.floor(900*u),820);c.restore();if(!n){dots(260,600,3);const g=eio(pr(t,v_('a7')+.2,v_('a7')+1.6));const gr=c.createLinearGradient(0,640,0,0);gr.addColorStop(0,`rgba(255,214,140,${.95*g})`);gr.addColorStop(.35,`rgba(226,150,88,${.92*g})`);gr.addColorStop(1,`rgba(120,82,78,${.86*g})`);c.fillStyle=gr;c.fillRect(0,0,W,H);for(const q of STARS)star(...q)}city(-240,600,2400,1180,1-u,'one');rim('navy',905);if(n)note('約3000個',960,420,150,{k:pv('a7',.25,TM.a7b-v_('a7')+.9),f:DG,r:-.03});hei(t,'a7')},
 a8(t){if(t<TM.a8b-.05)face(t,'navy',{m:'wow',aL:.4,aR:.4},{a:s_('a8'),f0:()=>dots(200,900)});else ver(t,{z:1.55,x:0,y:130,f:()=>doll(960,905,1.1,{m:'angry',aL:2.6,aR:2.6,lean:sway(t,30,.02)})})},
 a9(t){bg('cream');clerkS(960,480,1.15);rim('kraft',905)},
 a10(t){const fz=t>=TM.frz,q=t2;if(fz)t2=TM.frz;shout(t<TM.frz?t:TM.frz,{m:'wow',aL:2.7,aR:2.7});t2=q;if(fz){c.save();c.globalCompositeOperation='saturation';c.fillStyle='#888';c.fillRect(0,0,W,H);c.restore();mul('#aab4d8',.8)}},
 a11(t){KEY.a10(TM.frz+.01);const q=t;clerkS(330,250-(1-back(pr(q,v_('a11')-.1,v_('a11')+.15)))*420,.5)},
 a12(t){if(t<e_('a12')){KEY.a10(TM.frz+.01);fieldS(1590,mix(-200,330,back(pr(t,s_('a12'),s_('a12')+.3))),.85)}else shout(t,{m:'wow',aL:2.7,aR:2.7})},
 a13(t){face(t,'cream',{m:'wow',aL:.9,aR:.9},{a:s_('a13'),ray:'#e8b23a'})},
 a14(t){const u=(t*1.4)%1;bg('kraft');doll(960,905,1.55,{m:'ok',aL:.2,aR:1.7+.35*Math.sin(t*8)});const P=[[1010,310],[1090,380],[1086,470],[1050,519],handR(960,905,1.55,1.7+.35*Math.sin(t*8))];line(P,16,'rgba(40,30,20,.35)');const i=Math.min(3,Math.floor(u*4)),k=u*4-i,x=mix(P[i][0],P[i+1][0],k),y=mix(P[i][1],P[i+1][1],k);glow(x,y,130,1,'255,240,120');bolt(x,y,.8);note('動け！',620,320,96,{k:pv('a14',.25,.3),f:DG,r:-.06});clerkS(1500,330,.55);rim('cream',905)},
 a15(t){shout(t,{m:'angry',aL:1.0,aR:1.0,front:1})},
 a16(t){bg('cream');at(960,520,1.1,()=>{c.save();sh(22,12,.4);c.fillStyle='#fbf7ec';c.fillRect(-330,-240,660,480);c.restore();c.fillStyle=RE;c.fillRect(-34,-200,68,190);c.fillRect(-95,-139,190,68);for(let i=0;i<10;i++){const x=-280+(i%5)*130,y=40+(i/5|0)*100;c.fillStyle='#ffd86a';c.fillRect(x,y,70,62);glow(x+35,y+31,90,.4,'255,220,130')}});note('そのまま',1500,300,110,{k:pv('a16',.25,.8),f:DG,r:.05,col:'#1d8a4e'});clerkS(320,420,.6);rim('kraft',905)},
 a17(t){roof(t,{mw:0,lit:1,win:()=>wins(.9),f:()=>{who('capyA',330,850,330,{hop:talk('field')?14:0});who('pengA',760,850,190,{hop:10});who('bear',1190,860,330,{hop:8});who('hen',1610,850,230,{hop:14})}});for(const[x,y,s]of[[430,480,'いいよー'],[850,395,'いいよー'],[1300,430,'いいよー']])note(s,x,y,74,{k:pv('a17',.25,.6+x/2500),r:(hash(x)-.5)*.16,tape:0});fieldS(1650,210,.6)},
 a18(t){ver(t,{z:1.35,x:-190,y:70,f:()=>{doll(760,905,1.1,{m:'ok',aL:.2,aR:.2});clerkS(1150,450,.72)}})},
 a19(t){face(t,'#c9788f',{m:'flat',aL:.2,aR:2.55},{a:s_('a19'),r:.03})},
 a20(t){const u=back(pr(t,s_('a20')+.1,s_('a20')+.5));ver(t,{z:1.02,f:()=>{doll(420,905,1.0,{m:'wow',aL:.6,aR:.6})}});at(0,mix(-700,0,u),1,()=>{ropeL([[1240,-40],[1240,250]],20);lever(1240,500,1.0,0);fieldS(1640,470,.85)})},
 a21(t){const u=eio(pr(t,e_('a21')-.16,e_('a21')+.1));bg('kraft');lever(960,480,1.45*(1+.03*Math.sin(t*40)*(t<e_('a21')?1:0)),u);fieldS(1530,mix(330,620,u),.95,{r:.2*(1-u)});rim('navy',905)},
 // ---- 2 ----
 b0(t){const u=t-s_('b0');const l=1-pr(u,.35,3.3);city(-160-u*6,-80,2300,1240,Math.round(l*9)/9,'near');const g=c.createLinearGradient(0,-10,0,260);g.addColorStop(0,`rgba(150,96,70,${.8*l})`);g.addColorStop(1,'rgba(150,96,70,0)');c.fillStyle=g;c.fillRect(0,0,W,260)},
 b1(t){ver(t,{lit:0,st:.12,n:6,f:()=>doll(960,905,.9,{m:'wow',aL:.2,aR:.2})})},
 b2(t){room(t,'kitchen',{dk:.86,z:1.2,on:()=>spr('fridgeC',1180,900,430,{id:4610}),f:()=>{}});const u=1-pr(t,v_('b2'),v_('b2')+.6);if(u>0)for(let i=0;i<3;i++)fade(u*.8,()=>pen(wavy(1390+i*20,1680,430+i*110,13,60,t,20),9,'#cfd6ff',1,4620+i));hei(t,'b2')},
 b3(t){const u=eio(pr(t,e_('b3')-.1,e_('b3')+.8));ver(t,{lit:0,st:.12,n:9,z:1.15,y:40,f:()=>doll(960,905,1.0,{m:u<.4?'wow':'flat',back:u>.4,aL:u<.4?2.4:.3,aR:u<.4?2.4:.3})})},
 b4(t){skyN(0,.12);dots(9,700);at(960,0,1,()=>{});rim('roofG',905);dark(.35);doll(960,905+0,.85,{m:'worry',aL:.2,aR:.2});night(.35)},
 b5(t){const u=eio(pr(t,v_('b5')+.5,e_('b5')));eyeBig(u);dark(.10+.18*u);dialC(1640,260,150,u*.5,{arc:u*.5});note('30分',1640,500,88,{k:pv('b5',.25,1.9),f:DG,r:.04});clerkS(250,250,.42)},
 b6(t){face(t,'navy',{m:'wow',aL:.8,aR:.8},{a:s_('b6'),rim:'navy'})},
 b7(t){const u=pr(t,s_('b7')+.2,E[TM.id.b7]);ver(t,{lit:0,st:.12+.1*u,n:9+u*30,f:()=>doll(700,905,.9,{m:'flat',aL:.2,aR:.2,lean:sway(t,5,.05)})});dialC(1330,440,190,u*.33,{arc:u*.33})},
 b8(t){face(t,'navy',{m:'worry',aL:-.5,aR:-.5,front:1,lean:sway(t,24,.02)},{a:s_('b8'),rim:'navy'});night(.4)},
 b9(t){corrS(t,{f:()=>doll(960,905,.85,{back:1,aL:.2,aR:.2}),dk:.28})},
 b10(t){corrS(t,{f:()=>doll(700,905,1.0,{m:'worry',aL:.1,aR:.1}),dk:.28});if(t>v_('b10')-.1)clerkS(1330,400,.7)},
 b11(t){shout(t,{m:'angry',aL:.9,aR:2.5})},
 b12(t){if(t<TM.b12b-.05){corrS(t,{f:()=>doll(700,905,1.0,{m:'worry',aL:.3,aR:.3}),dk:.12});for(let i=0;i<26;i++){const q=(t*.55+hash(i))%1,a=hash(i+7)*6.28,r=mix(760,70,q*q);line([[1330+Math.cos(a+q)*r,430+Math.sin(a+q)*r*.8],[1330+Math.cos(a+q+.1)*(r+60*(1-q)+14),430+Math.sin(a+q+.1)*(r+60*(1-q)+14)*.8]],5,`rgba(255,214,120,${.75*Math.sin(q*3.14)})`)}clerkS(1330,430,.8);return}
  const u=eio(pr(t,TM.b12b+.2,e_('b12')+.4)),x=mix(1330,980,u);corrS(t,{f:()=>doll(700,905,1.0,{m:u>.5?'wow':'worry',aL:.3,aR:.3}),dk:mix(.12,.28,u)});const g=c.createRadialGradient(x,440,80,x,440,1500);g.addColorStop(0,`rgba(2,2,8,${u})`);g.addColorStop(1,`rgba(2,2,8,${u*.985})`);c.fillStyle=g;c.fillRect(0,0,W,H);clerkS(x,430,.8);if(u>.8)eyes(700,620,.62,{dx:8})},
 b13(t){shout(t,{m:'wow',aL:2.6,aR:2.6});night(.35)},
 b14(t){const on=t>e_('b14')-.5;corrS(t,{f:()=>{doll(600,905,1.0,{m:on?'ok':'worry',aL:.3,aR:on?1.5:.3});fieldS(1330,430,1.1);if(!on)spr('flashl',1100,720,260,{id:4630})},dk:on?0:.2});if(on){spr('flashl',760,770,200,{id:4631,fl:1,r:-.5});torch(960,560,760,.9)}},
 b15(t){corrS(t,{z:1.15,f:()=>{doll(960,905,1.15,{m:J('b15')?'worry':'ok',aL:.3,aR:1.35})},dk:0});spr('flashl',1165,700,230,{id:4631,fl:1,r:-.5});torch(960,520,720,.92);hei(t,'b16');const g=t-e_('b16');if(J('b16')&&g>.2){const u=out(pr(g,.2,1.3));}},
 // ---- 3 ----
 c0(t){const u=pr(t,s_('c0'),E[TM.id.c0]);ver(t,{lit:0,st:.25+.75*u,n:20+260*u*u,y:-60,z:1.05,f:()=>doll(960,905,.9,{back:1,aL:.3,aR:.3})});if(u<.45)dialC(1560,330,130,1*pr(u,0,.4),{arc:pr(u,0,.4)})},
 c1(t){ver(t,{lit:0,st:1,n:280,z:1.35,y:76,dk:.2,f:()=>doll(960,905,1.1,{m:'wow',aL:2.6,aR:2.6,lean:sway(t,12,.05)})})},
 c2(t){face(t,'navy',{m:'flat',aL:-1.9,aR:-1.9,front:1},{a:s_('c2'),rim:'navy',f0:()=>dots(260,900)})},
 c3(t){const u=eio(pr(t,s_('c3'),E[TM.id.c3]+.4));ver(t,{lit:0,st:1-.7*u,n:Math.floor(280*(1-.8*u)),z:1.05,y:-20,dk:.3*(1-u),sky:()=>{glow(1330,mix(640,430,u),900,.9*u,'255,240,200');moonD(1330,mix(700,430,u),130,undefined,20)},f:()=>doll(620,905,.95,{back:1,aL:.3,aR:.3})})},
 c4(t){face(t,'#f3e7bd',{m:'flat',aL:2.0,aR:2.0,front:1},{a:s_('c4'),ray:'#fff'});},
 c5(t){moonV(t,{z:1.3,y:64,f:()=>doll(700,905,1.05,{m:'angry',aL:.6,aR:2.0})})},
 c6(t){skyN(0,.4);glow(960,470,900,.6,'255,240,200');moonD(960,470,330,undefined,20);rim('navy',905);hei(t,'c6')},
 c7(t){shout(t,{m:'angry'})},
 c8(t){const u=pr(t,v_('c8')+.4,e_('c8')-.6);fill('#0b1030');dots(130,900,4);sunD(300,330,150,0,{ray:1});moonD(1500,300,150,undefined,20);doll(1130,905,.75,{m:'ok',aL:.2,aR:.2});if(u>0)arrow([470,325],[1320,300],18,YE,pr(u,0,.55),4650);if(u>.55)arrow([1450,460],[1210,650],18,YE,pr(u,.55,1),4651);rim('navy',905);kuro(t,640,700,.5)},
 c9(t){shout(t,{m:'angry'})},
 c10(t){fill('#f3a43a');sunD(960,470,300,0,{ray:1});rim('kraft',905);hei(t,'c10')},
 c11(t){moonV(t,{z:1.15,f:()=>doll(560,905,1.0,{m:'worry',aL:.2,aR:.2})})},
 c12(t){const n=t>=TM.c12b,d=n?7:Math.min(3,Math.floor(pr(t,v_('c12')+.9,e_('c12')-1.7)*4));skyN(0,.5);c.fillStyle='#04060f';c.fillRect(0,770,W,400);
   const T0=[20,20.83,21.67,22.5][Math.min(3,d)];if(!n){for(let i=0;i<=d;i++){const x=1580-i*330,y=450+i*0;fade(i==d?1:.45,()=>{glow(x,y,240,.4,'255,240,200');moonD(x,y,88,undefined,20+i)});note([i+1+'日目',['夜 8:00','夜 8:50','夜 9:40','夜 10:30'][i]],x,650,54,{r:(i%2?.03:-.03),k:1,tape:0})}}
   else{const u=eio(pr(t,TM.c12b+.3,e_('c12')));dots(200,650,9);dialC(560,450,210,mix(20,24.6,u)%12,{});note('7日目',560,730,70,{tape:0});glow(1400,mix(900,840,u),420,.5*pr(u,.8,1),'255,240,200');moonD(1400,mix(890,762,pr(u,.7,1)),105,.75,20);c.fillStyle='#04060f';c.fillRect(900,770,1100,300)}rim('navy',905);kuro(t,n?1000:960,190,.42)},
 c13(t){face(t,'navy',{m:'angry',aL:.3,aR:2.4},{a:s_('c13'),rim:'navy',f0:()=>dots(150,900)})},
 c14(t){ver(t,{lit:0,st:.6,n:90,z:1.35,x:260,y:40,dk:.22,f:()=>{spr('pengA',1290,905-(talkT()?20:0)*Math.abs(Math.sin(t*12)),300,{id:4660,r:sway(t,14,.05)});spr('iceC',1475,800,130,{id:4661,r:.2});for(let i=0;i<3;i++){const q=(t*1.4+i/3)%1;c.fillStyle='#fdf3f0';c.beginPath();c.ellipse(1455+i*18,810+q*90,7,11,0,0,7);c.fill()}doll(520,905,.95,{m:'worry',aL:.2,aR:.2})}})},
 c15(t){if(t<e_('c15')+.2)shout(t,{m:'wow',aL:2.6,aR:2.6});else{const u=pr(t,e_('c15')+.2,E[TM.id.c15]);room(t,'living',{dk:.7,f:()=>{const x=mix(300,1700,u);doll(x,905,.95,{m:'wow',wk:Math.sin(t*24)*.6,aL:1.2,aR:1.2,lean:.12})}})}},
 c16(t){fridge(t,1)},c17(t){fridge(t,0);hei(t,'c17')},
 c18(t){fridge(t,t>v_('c18')-.1&&t<e_('c18')+.35?1:0,1)},c19(t){fridge(t,t>v_('c19')-.1&&t<e_('c19')+.4?1:0,1)},
 c20(t){fridge(t,1,1,1);hei(t,'c20')},
 c21(t){shout(t,{m:'angry'},()=>{spr('iceA',330,900,250,{id:4670,r:-.2});spr('iceD',1600,900,250,{id:4671,r:.2})})},
 c22(t){party(t,{z:1.02+.02*pu('c22',3),m:'ok'})},
 c23(t){party(t,{z:1.6,x:-430,y:110})},
 c24(t){party(t,{z:1.6,x:430,y:110,g:1})},
 c25(t){party(t,{z:1.4,x:0,y:90,m:t<e_('c25')?'wow':'ok',got:t>e_('c25')})},
 c26(t){face(t,'#e06a7e',{m:'wow',aL:2.5,aR:2.5},{a:s_('c26'),ray:'#ffd9a0',f:()=>{spr('iceB',430,860,250,{id:4680,r:-.25});spr('iceC',1500,860,240,{id:4681,r:.25})}})},
 c27(t){party(t,{z:1.5,x:0,y:100,m:'worry',ill:1,cones:12})},
 c28(t){bg('cream');c.drawImage(IM.wood,-60,720,2060,700);const u=pr(t,v_('c28')-.1,v_('c28')+.8);for(let i=0;i<12;i++)if(u*12>i)cone(330+(i%6)*250,(i>5?870:640),.9,i);note('12個',960,250,150,{k:pv('c28',.25,.4),f:DG,r:-.03});hei(t,'c28')},
 // ---- 4 ----
 d0(t){const u=eio(pr(t,s_('d0'),E[TM.id.d0]));lay(.2,0,0,1.03+.03*u,()=>{c.drawImage(IM.skyd,0,0,W,H);sunD(420,mix(620,330,u),120,.3*(1-u),{ray:1})});c.save();c.drawImage(IM.aptP,-140,-60,2200,1180);c.globalCompositeOperation='multiply';c.fillStyle='#ffe6bd';c.fillRect(0,0,W,H);c.restore();note('つぎの日の 朝',960,860,90,{k:back(pr(t,s_('d0')+.5,s_('d0')+.8)),r:-.02})},
 d1(t){tapS(t);doll(420,1130,1.35,{m:t>v_('d1')?'wow':'flat',aL:.2,aR:1.6})},
 d2(t){const u=pr(t,v_('d2')+1.0,e_('d2'));c.drawImage(IM.aptP,-140,-60,2200,1180);dark(.18);const P=[[1420,960],[1420,230]];line(P,46,'#faf7ee');line(P,32,'#9aa3b5');const h=mix(930,300,u);line([[1420,930],[1420,h]],22,'#3f9be0');at(1420,850,1,()=>{c.save();sh(16,9,.4);c.fillStyle='#faf7ee';c.beginPath();c.roundRect(-150,-96,300,192,30);c.fill();c.restore();c.fillStyle='#e8742a';c.beginPath();c.roundRect(-138,-84,276,168,24);c.fill();big_('ポンプ',0,4,72,'#fff')});at(1290,760,1,()=>bolt(0,0,1.3));for(let i=0;i<3;i++){const q=(u*2+i/3)%1;if(u>0&&u<1)arrow([1540,mix(760,340,q)+70],[1540,mix(760,340,q)],12,'#3f9be0',1,4690+i)}hei(t,'d2')},
 d3(t){tapS(t,.5);face2(t,{m:'worry'})},
 d4(t){const u=eio(pr(t,v_('d4')-.1,v_('d4')+.9));c.drawImage(IM.aptP,-140,-60,2200,1180);const x=742,Y=i=>942-i*108;for(let i=0;i<8;i++){const on=u*8>i;if(on)note((i+1)+'階',1500,Y(i)+10,62,{tape:0,r:(i%2?.02:-.02),bg:i==7?YE:WH})}if(u>=1){arrow([1690,Y(7)+10],[1590,Y(7)+10],16,RE,1,4700);doll(1790,Y(7)+190,.5,{m:'worry',aL:.2,aR:.2})}hei(t,'d4')},
 d5(t){const p=pr(t,s_('d5'),E[TM.id.d5])*14;stairs(t,p,{sign:SGN,w:(X,Y)=>climb(t,X,Y,p,.75,0)})},
 d6(t){const p=16+(t-s_('d6'))*1.2;stairs(t,p,{z:1.25,sign:SGN,w:(X,Y)=>climb(t,X,Y,p,.75,1)})},
 d7(t){const p=40+(t-s_('d7'))*.55;stairs(t,p,{z:1.5,sign:SGN,w:(X,Y)=>climb(t,X,Y,p,.75,2)})},
 d8(t){topS(t,0)},d9(t){const u=t-e_('d9');if(u<.35)topS(t,1);else{const p=56-Math.max(0,u-.35)*17;stairs(t,p,{z:.95,sign:SGN,w:(X,Y)=>{const h=Math.abs(Math.sin(p*Math.PI))*90;bucket(X+20,Y-h-70,.62,-p*2.1,0);for(let i=0;i<9;i++){const q=(u*2.2+hash(i))%1;c.fillStyle='#7cc4f2';c.beginPath();c.ellipse(X+40+(hash(i+3)-.2)*260,Y-120-Math.sin(q*3)*150+q*120,9,14,0,0,7);c.fill()}}})}},
 d10(t){stairs(t,0,{z:1.05,sign:SGN,w:()=>{c.fillStyle='rgba(110,190,240,.75)';c.beginPath();c.ellipse(-330,14,270,22,0,0,7);c.fill();bucket(-300,-30,.8,1.35,0)}});hei(t,'d10')},
 d11(t){shout(t,{m:'angry'})},
 d12(t){if(t<TM.cutc){fill('#2f6f62');rim('kraft',905);clerkS(960,470,1.0)}else{black();glow(960,540,300,.04)}},
 d13(t){room(t,'living',{dk:0,z:1.25,y:60,f:()=>{doll(960,905,1.1,{m:'worry',aL:.2,aR:2.35});phoneS(1082,530,.85,.25)}})},
 d14(t){room(t,'living',{dk:0,z:1.5,y:90,f:()=>{doll(960,905,1.1,{m:'worry',aL:.2,aR:1.7});phoneS(1130,650,.9,.1);}});},
 d15(t){c.drawImage(IM.skyd,0,0,W,H);at(620,905,1,()=>{for(const e of[-1,1])line([[e*150,0],[e*26,-640]],18,'#c8463a');for(let i=0;i<6;i++)line([[-140+i*20,-i*105],[140-i*20,-i*105-60]],9,'#e9e2d2');for(const e of[-1,1])card(e*62,-650,54,190,'#f3ecdb',0)});for(let i=0;i<3;i++)fade(.8*(1-pr(t,v_('d15')+.8,v_('d15')+1.5)),()=>pen([...Array(9).keys()].map(k=>{const a=-.7+k*.175;return[620+Math.cos(a)*(190+i*70),260+Math.sin(a)*(190+i*70)]}),11,'#2f6fb0',1,4710+i));const u=pv('d15',.3,1.4);if(u>0)at(1180,650,u,()=>{c.save();sh(16,9,.4);c.fillStyle='#faf7ee';c.beginPath();c.roundRect(-190,-100,390,200,24);c.fill();c.restore();c.fillStyle='#4a4f5c';c.beginPath();c.roundRect(-178,-88,350,176,18);c.fill();c.fillRect(176,-36,24,72);c.fillStyle=RE;c.fillRect(-160,-70,34,140);big_('0%',40,6,110,'#fff')});fieldS(1500,300,.8);rim('soilD',905)},
 d16(t){const u=back(pr(t,s_('d16'),s_('d16')+.4));room(t,'living',{dk:0,z:1.1,f:()=>{doll(560,905,1.05,{m:'ok',aL:.2,aR:.4});fieldS(1330,mix(-300,420,u),1.0);cup(1080,mix(-100,610,u),1.2,.1);thread([1130,mix(-40,680,u)],[2060,300],60,3,t)}})},
 d17(t){const u=eio(pr(t,s_('d17')+.2,E[TM.id.d17]-.1)),k=u*3;c.save();c.translate(0,0);// 糸を空へ追う
   const Y=u*2700;c.save();c.translate(0,Y);c.drawImage(IM.skyd,-60,-540,2040,1620);c.fillStyle='#0a1030';c.fillRect(-60,-3200,2040,2662);{const g=c.createLinearGradient(0,-540,0,560);g.addColorStop(0,'#0a1030');g.addColorStop(1,'rgba(10,16,48,0)');c.fillStyle=g;c.fillRect(-60,-541,2040,1101)}for(let i=0;i<170;i++){c.fillStyle=`rgba(255,250,235,${.4+.6*hash(i)})`;c.beginPath();c.arc(hash(i+7)*W,-3100+hash(i+99)*1900,1.5+hash(i+5)*3,0,7);c.fill()}for(let i=0;i<6;i++)puff(hash(i*3)*W,-260-hash(i*3+1)*500,110,i);
   const X=y=>1060+Math.sin(y/330)*330*pr(y,700,300);const P=[];for(let i=0;i<14;i++){const v=i/14,a=1-v,b=(p,q,r,s)=>a*a*a*p+3*a*a*v*q+3*a*v*v*r+v*v*v*s;P.push([b(892,900,1060,1060),b(812,960,940,700)])}for(let y=700;y>=-2150;y-=30){const w=eio(pr(-y,1500,2120));P.push([mix(X(y),X(-2240),w),y])}line(P,10,'#1b1a22');line(P,6,'#fff6dc');doll(740,1000,.9,{m:'wow',aL:.2,aR:1.9});cup(905,760,.9,.25);clerkS(X(-2240)+0,-2420,.9);cup(X(-2240),-2200,1.0,0);c.restore();c.restore()},
 d18(t){fill('#0a1030');dots(170,1000,5);clerkS(860,430,1.25);cup(1250,640,1.5,-1.3);thread([1338,664],[2050,900],70,talk('clerk')?14:2,t);rim('navy',905)},
 d19(t){face(t,'cream',{m:'wow',aL:.3,aR:2.35},{a:s_('d19'),f:()=>{cup(1330,560,1.7,-1.3);thread([1420,560],[2000,250],40,talk('client')?14:2,t)}})},
 d20(t){const n=t>=TM.d20b,u=n?eio(pr(t,TM.d20b+.3,e_('d20')+.2)):0;bg('kraft');doll(330,905,.95,{m:'ok',noA:1});ude(330,905,.95,-1,262,790);clerkS(1590,480,.72);cup(490,600,1.1,-1.45);cup(1372,560,1.1,1.45);ude(330,905,.95,1,486,648);thread([556,592],[1306,552],mix(170,0,u),n?(u<1?6*(1-u):t<e_('d20')+.8?7*Math.sin(t*60):0):0+(talk('clerk')?26:4),t);if(!n){for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;const x=mix(1240,610,q);glow(x,560+Math.sin(q*Math.PI)*mix(170,0,u),70,.5,'255,240,150')}}if(u>=1)note('ピンッ',930,400,100,{f:DG,r:-.05,k:back(pr(t,e_('d20')+.2,e_('d20')+.45))});rim('cream',905)},
 // ---- 5 ----
 e0(t){const u=pr(t,s_('e0'),E[TM.id.e0]);field5(t,{x:mix(-160,60,eio(u)),z:1.05,f:()=>{doll(560,905,.8,{m:'ok',aL:.3,aR:.3,wk:u<.9?Math.sin(t*9)*.35:0})}});note('3日後',960,240,120,{k:back(pr(t,s_('e0')+.4,s_('e0')+.7)),r:-.03,f:DG})},
 e1(t){lay(.3,0,0,1.2,()=>pic('past',0,-60));const k=talkT()?1+.05*Math.sin(t*22):1;spr('cowF',960,1330,1080*k,{id:4720});rim('lawn',912)},
 e2(t){field5(t,{z:1.2,x:-60,y:50,f:()=>{cow(1390,905,820);doll(560,905,1.0,{m:'wow',aL:1.2,aR:1.2,lean:-.12})}})},
 e3(t){const n=t>=TM.e3b;field5(t,{z:1.0,f:()=>{cow(1130,905,900)}});if(n){const u=pv('e3',.3,TM.e3b-v_('e3'));at(980,840,u,()=>{for(let i=0;i<4;i++)line([[-30+i*24,-40],[-30+i*24,40]],12,'#5c6270');line([[-60,50],[-360,30]],14,'#8a8f9c')});at(420,790,u,()=>{card(0,0,300,220,'#c9ced8');big_('しぼる機械',0,-60,46,INK);c.fillStyle='#777d8a';c.beginPath();c.arc(0,40,40,0,7);c.fill();line([[-18,22],[18,58]],10,RE);line([[18,22],[-18,58]],10,RE)})}else for(const[i,s]of[[0,'朝'],[1,'夕方']])note(s,470,430+i*150,90,{k:pv('e3',.25,.5+i*.4),r:i?.04:-.04,bg:i?'#ffb87a':'#ffe9a8'});hei(t,'e3')},
 e4(t){face(t,'#7cae5e',{m:'flat',aL:.2,aR:2.2},{a:s_('e4'),rim:'lawn'})},
 e5(t){const q=Math.sin(t*9);lay(.3,0,0,1.3,()=>pic('past',0,-60));spr('cowS',1080,1330,2400,{id:4730});at(436,905,1,()=>{bucket(0,0,1.0,0,0);c.fillStyle='#fffdf6';c.beginPath();c.ellipse(0,-94,74,14,0,0,7);c.fill()});for(const e of[0,1])if((e?q:-q)>.2)line([[424+e*26,700],[426+e*22,812]],8,'#fffdf6');doll(650,905,1.2,{m:'flat',aL:1.3+.10*q,aR:.5,lean:-.03,front:1});rim('lawn',905)},
 e6(t){face(t,'#f2b51f',{m:'wow',aL:2.6,aR:2.6},{a:s_('e6'),rim:'lawn',ray:'#fff6d8'})},
 e7(t){field5(t,{z:1.0,f:()=>{}});const u=pr(t,v_('e7')+.9,e_('e7')-.2);for(let i=0;i<25;i++)if(u*25>=i)spr('jar',760+(i%9)*118+((i/9|0)*40),620+(i/9|0)*140,96,{id:4740+i,b:8,sy:4});cow(330,905,640);if(u>=1)note('25リットル',1450,250,120,{f:DG,r:.03,k:back(pr(t,e_('e7')-.2,e_('e7')+.05))});hei(t,'e7')},
 e8(t){face(t,'#e4576a',{m:'wow',aL:.8,aR:.8},{a:s_('e8'),rim:'lawn'})},
 e9(t){lay(1,0,0,1,()=>pic('past',0,-60));spr('barn',560,900,980,{id:4750});spr('fridgeC',1390,905,380,{id:4751});for(let i=0;i<3;i++)fade(.8,()=>pen(wavy(1290+i*90,1290+i*90+1,0,0,1),1,'#fff',0));sunD(1650,250,100,0,{ray:1});for(let i=0;i<4;i++)spr('jar',1000+i*70,905-(i%2)*14,86,{id:4760+i,b:8});rim('lawn',905);hei(t,'e9')},
 e10(t){const dr=t>e_('e10')+.3,n=dr?Math.min(5,Math.floor((t-e_('e10')-.3)/.5)):0;field5(t,{z:1.3,y:70,f:()=>{doll(960,905,1.1,{m:dr?'flat':'angry',aL:.3,aR:1.4,noA:dr,lean:0});dr?(spr('jar',1112,512,104,{id:4770,ay:.5,r:-1.95+.05*Math.sin(t*20)}),ude(960,905,1.1,-1,884,770),ude(960,905,1.1,1,1128,540)):at(1130,640,1,()=>spr('jar',0,70,120,{id:4770,r:.1}));for(let i=0;i<n;i++)spr('jar',1330+i*86,905,86,{id:4771+i,b:8,r:i%2?0:0})}})},
 e11(t){field5(t,{z:1.45,y:90,f:()=>{doll(960,905,1.1,{m:'worry',aL:-.4,aR:-.4,front:1,lean:sway(t,5,.06)});for(let i=0;i<5;i++)spr('jar',1230+i*80,905,80,{id:4771+i,b:8});for(const e of[-1,1])for(const q of[0,1]){const X=960+e*(118+q*30+6*Math.sin(t*10)),h=34+q*12;line([[X,770-h],[X+e*13,770-h/2],[X+e*17,770],[X+e*13,770+h/2],[X,770+h]],8,'#fffdf6')}}})},
 e12(t){const u=eio(pr(t,e_('e12')-.1,E[TM.id.e12]-.5));field5(t,{z:mix(1.25,.92,u),x:mix(-120,260,u),y:mix(60,-10,u),f:()=>{for(let i=7;i>=0;i--)cow(1230+i*330,905-i*16,mix(720,520,i/7),{id:4790+i});doll(480,905,.95,{m:u>.3?'wow':'worry',aL:.3,aR:.3})}});hei(t,'e12')},
 e13(t){lay(.3,0,0,1.2,()=>pic('past',0,-60));for(const[x,w,i]of[[330,620,0],[1590,620,1],[960,860,2]])spr(i==1?'cowR':'cowF',x,1230,w*(talkT()?1+.05*Math.sin(t*22+i):1),{id:4800+i});rim('lawn',912)},
 e14(t){shout(t,{m:'angry'})},
 e15(t){const u=back(pr(t,s_('e15')+.1,s_('e15')+.6));park(t,{f:()=>{at(1230,mix(-600,560,u),1,()=>wheel(0,0,300,0));doll(430,905,.95,{m:'wow',aL:.4,aR:.4});fieldS(1650,300,.8)}})},
 e16(t){const u=t-s_('e16'),a=cl((u-.7)/1.6);run5(t,a)},
 e17(t){run5(t,1,{m:'wow',z:1.15,x:40})},
 e18(t){const u=t-s_('e18');run5(t,Math.max(0,1-u*2.2),{stop:u>.12,m:'worry',z:1.15,x:40})},
 e19(t){run5(t,0,{stop:1,m:'worry'});hei(t,'e19')},
 e20(t){park(t,{z:1.4,x:0,y:80,f:()=>{doll(960,905+Math.sin(t*9)*5,1.05,{m:'worry',aL:.4,aR:.4,lean:.05});c.fillStyle='#4a4f5c';c.fillRect(1335,838,110,62);lamp(1390,848,170,0)}})},
 e20a(t){const n=t>=TM.e20b;if(!n){run5(t,1,{m:'worry',z:1.05,x:0});note('約100ワット',960,230,120,{k:pv('e20a',.25,1.7),f:DG,r:-.03})}else{fill('#2b2440');lamp(960,800,360,.95);note('電球 1個ぶん',960,230,120,{k:back(pr(t,TM.e20b+.1,TM.e20b+.35)),f:DG,r:.03});rim('kraft',905)}hei(t,'e20a')},
 e20c(t){face(t,'#e4576a',{m:'wow',aL:.9,aR:.9},{a:s_('e20c'),rim:'soilD'})},
 e21(t){const u=pr(t,v_('e21')+1.7,e_('e21')),d=u*4.5,h=(d*24)%24,nt=h>12;c.drawImage(IM[nt?'navy':'skyd'],0,0,W,H);if(nt){dots(60,600,2);moonD(960+Math.cos(Math.PI*(1-(h-12)/12))*760,560-Math.sin(Math.PI*(h-12)/12)*400,60,undefined,30)}else sunD(960-Math.cos(Math.PI*h/12)*760,560-Math.sin(Math.PI*h/12)*400,70,0,{ray:1});wheel(960,560,300,-t*7*(u>0?1:.3),y=>runner(t,960,y,.9));note(u<=0?'1日目':(Math.min(5,Math.floor(d)+1))+'日目',1500,560,110,{f:DG,r:.04});spr('house',330,905,430,{id:4810});{const q=cl(d/4.5);at(330,410,1,()=>{c.save();sh(14,8,.4);c.fillStyle='#faf7ee';c.beginPath();c.roundRect(-170,-44,340,88,16);c.fill();c.restore();c.fillStyle='#3a3550';c.fillRect(-154,-28,308,56);c.fillStyle='#ffd23c';c.fillRect(-154,-28,308*q,56)});note('家の 1日ぶん',330,325,46)}rim('lawn',905);clerkS(1560,230-(1-back(pr(t,v_('e21')-.1,v_('e21')+.12)))*420,.42)},
 e22(t){face(t,'#3b7fb8',{m:'wow',aL:1.6,aR:1.6},{a:s_('e22'),rim:'lawn'})},
 e23(t){fill('#8a5fa8');wheel(1230,520,270,-t*2,y=>runner(t,1230,y,.8,{m:'flat'}));clerkS(480,470,.95);rim('lawn',905)},
 e24(t){park(t,{z:1.3,y:70,f:()=>{doll(820,905,1.05,{m:'worry',aL:-.35,aR:-.35,front:1});cooker(1300,905,330)}})},
 e25(t){bg('cream');const u=pr(t,v_('e25')+1.0,e_('e25'));wheel(520,540,250,-t*7,y=>runner(t,520,y,.78));tx('→',905,560,150,INK,{f:DG});cooker(1310,860,440);dialC(1630,330,150,2*u,{arc:2*u});note('2時間',1630,560,84,{f:DG,k:pv('e25',.25,1.7),r:.03});rim('kraft',905);if(t<v_('e25'))return;clerkS(960,230-(1-back(pr(t,v_('e25')-.1,v_('e25')+.12)))*420,.42)},
 e26(t){const u=pr(t,s_('e26'),E[TM.id.e26]-.5),dn=u>=1;park(t,{f:()=>{wheel(700,590,280,-t*8,y=>runner(t,700,y,.86,{m:u>.5?'worry':'ok'}));cooker(1430,905,360);steam(1430,540,.3+.7*u,t);line([[985,850],[1130,880],[1260,860]],10,'#3a3f4c')}});dialC(1430,280,150,u*2,{arc:0});if(dn)note('ピー',1700,560,110,{f:DG,k:back(pr(t,E[TM.id.e26]-.5,E[TM.id.e26]-.25)),r:.1})},
 e27(t){const et=t>e_('e27')+.5,n=cl((t-e_('e27')-.5)/1.6);park(t,{z:1.25,y:60,f:()=>{doll(740,905,1.05,{m:et?(Math.sin(t*26)>0?'wow':'flat'):'wow',aL:et?1.6:2.5,aR:et?1.6:2.5,lean:et?.1:sway(t,10,.05)});if(n<1){c.save();spr('rice',1080,905,300,{id:4820});c.restore();steam(1080,690,.8*(1-n),t)}else flat('plate',1080,880,300,.2);cooker(1430,905,300)}})},
 e28(t){face(t,'#6a7a4a',{m:'worry',aL:-.3,aR:-.3,front:1},{a:s_('e28'),rim:'lawn'})},
 e29(t){park(t,{z:1.05,f:()=>{wheel(1330,590,280,0);doll(460,905,.95,{m:'worry',aL:.1,aR:.1})}});if(t>v_('e29')-.1)clerkS(960,380,.75);arrow([1090,560],[1200,590],16,RE,pr(t,v_('e29')+.4,v_('e29')+.7),4830)},
 e30(t){if(t<e_('e30')+.15)shout(t,{m:'angry'});else park(t,{nt:1,f:()=>{lie(1130,840,.8,{m:'flat'});wheel(1560,640,230,0)}})},
 // ---- 6 ----
 f0(t){roof(t,{mw:0,up:0,f:()=>{doll(960,840,.8,{m:'flat',aL:.2,aR:.2})},sky:()=>dark(.75)});dark(mix(.96,.72,pr(t,s_('f0')+.4,E[TM.id.f0])),'3,4,14');note('1週間後',960,300,120,{k:back(pr(t,s_('f0')+.6,s_('f0')+.9))*(1-pr(t,E[TM.id.f0]-.3,E[TM.id.f0])),r:-.03,f:DG,bg:'#b8bdd0'})},
 f1(t){black();eyes(960,500,1.6,{dx:Math.sin(t*1.4)*16})},f2(t){o2b(t,'f2')},f3(t){black();eyes(960,500,1.6)},
 f4(t){black();const u=t>v_('f4');eyes(690,520,1.2,{dx:u?0:14,dy:u?-12:0});if(t>v_('f4')-.1)clerkS(1330,470,.9)},
 f5(t){const u=eio(pr(t,s_('f5')+.2,s_('f5')+4.6)),v=pr(t,s_('f5'),s_('f5')+1.8);roof(t,{up:u,z:1.0,f:()=>{doll(700,840,.8,{back:1,aL:.3,aR:.3});who('pengA',1090,850,150,{r:0});who('capyA',1330,850,250,{r:0});who('bear',1640,858,270,{r:0})}});dots(240,1080,8);dark(.9*(1-v),'3,4,14')},
 f6(t){face(t,'navy',{m:'wow',aL:.3,aR:.3},{a:s_('f6'),rim:'navy',f0:()=>{c.drawImage(IM.mway,-240,-160,2400,1400);dots(120,900,8)}});night(.42)},
 f7(t){roof(t,{up:.10,z:1.08,sky:()=>dots(200,1080,8),f:()=>{doll(560,840,.95,{back:1,aL:.3,aR:2.5})}});night(.12)},
 f8(t){const n=t>=TM.f8b,z=1+1.5*eio(pr(t,TM.f8b-.3,e_('f8')+1.4));lay(1,mix(0,90,(z-1)/1.5),-60*(z-1),z,()=>{skyN(0,1,1);dots(260,1080,8)});if(!n)hei(t,'f8');else clerkS(300,250,.42)},
 f8a(t){face(t,'navy',{m:'worry',aL:.4,aR:.4},{a:s_('f8a'),rim:'navy',f0:()=>{c.drawImage(IM.mway,-240,-160,2400,1400);dots(120,900,8)}});night(.3)},
 f8c(t){const n=t>=TM.f8d;if(!n){skyN(0,1);const u=pr(t,v_('f8c')+.2,TM.f8d-.4);for(let i=0;i<60;i++){const x=120+hash(i*5+2)*1680,y=90+hash(i*5+4)*700;star(x,y,4+hash(i)*5,.9);if(u*60>i){c.strokeStyle='rgba(255,210,60,.9)';c.lineWidth=4;c.beginPath();c.arc(x,y,24,0,7);c.stroke()}}note('約3000個',960,420,140,{k:pv('f8c',.25,1.5),f:DG,r:-.03})}else{skyN(0,1,1);const k=eio(pr(t,TM.f8d+.5,TM.f8d+1.2));if(k>0){c.save();c.beginPath();c.arc(1010,450,20+320*k,0,7);c.save();sh(24,12,.5);c.fillStyle='#070a1c';c.fill();c.restore();c.clip();c.fillStyle='#10142e';c.fillRect(600,60,800,800);for(let i=0;i<900;i++){const x=690+hash(i*7+1)*640,y=130+hash(i*7+4)*640,r=1.2+hash(i*7+6)**2*4;c.fillStyle=`rgba(${200+hash(i)*55|0},${210+hash(i+4)*40|0},255,${.5+.5*hash(i+2)})`;c.beginPath();c.arc(x,y,r,0,7);c.fill()}c.restore();c.strokeStyle='#faf7ee';c.lineWidth=16;c.beginPath();c.arc(1010,450,20+320*k,0,7);c.stroke();line([[1010+240*k,450+240*k],[1010+430*k,450+400*k]],34*k,'#faf7ee')}note('遠い 星が いっぱい',1010,140,70,{k:back(pr(t,TM.f8d+1.2,TM.f8d+1.45)),r:-.02})}rim('navy',905);hei(t,'f8c')},
 f9(t){sit(t,{z:1.15,y:48,m:'ok'})},
 f10(t){const u=eio(pr(t,e_('f10'),E[TM.id.f10]));sit(t,{z:mix(1.0,.92,u),up:mix(.12,.5,u),cl:1})},
 f11(t){roof(t,{up:.10,sky:()=>{dots(200,1080,8);meteor(t,s_('f11')+.05,[1500,120],[760,520],.5,10)},f:()=>doll(520,840,.85,{back:1,aL:.3,aR:.3})})},
 f12(t){face(t,'navy',{m:'wow',aL:.4,aR:2.6},{a:s_('f12'),rim:'navy',f0:()=>dots(240,900)})},
 f13(t){sit(t,{z:1.25,cl:1,m:'ok'})},
 f14(t){shout(t,{m:'wow',aL:2.4,aR:2.4})},
 f15(t){skyN(0,1,1);dots(200,1080,8);const k=(t-v_('f15')-.5)%1.3;meteor(v_('f15')+k,v_('f15'),[1650,170],[560,600],.55,14);const g=cl(k/.75);dialC(400,640,120,0);line([[400,640],[400+Math.sin(g*P2*.75/1)*90,640-Math.cos(g*P2*.75)*90]],9,RE);note('1秒',400,810,66,{f:DG,tape:0});rim('navy',905);hei(t,'f15')},
 f16(t){face(t,'#e4576a',{m:'wow',aL:.9,aR:.9},{a:s_('f16'),rim:'navy'})},
 f17(t){face(t,'#2f7f86',{m:'angry',aL:.5,aR:.5,lean:sway(t,30,.02)},{a:s_('f17'),rim:'navy'});['おねがい','おねがい','おねがい'].forEach((s,i)=>note(s,[330,1590,1590][i],[330,330,640][i],84,{k:pv('f17',.15,.1+i*.45),r:[-.08,.08,-.05][i],bg:WH}))},
 f18(t){sit(t,{z:1.2,y:72,cl:1,m:'flat'})},
 f18a(t){sit(t,{z:1.2,y:72,cl:1,m:'worry'})},
 f19(t){const e=t>e_('f19');sit(t,{z:e?.95:1.1,y:e?0:32,cl:!e,m:'flat',up:.12,all:1})},
 f20(t){face(t,'navy',{m:'flat',aL:.1,aR:.1},{a:s_('f20'),rim:'navy',f0:()=>{c.drawImage(IM.mway,-240,-160,2400,1400)}});night(.5)},
 f21(t){sit(t,{z:1.3,cl:1,m:'flat'})},
 f22(t){sit(t,{z:1.55,m:'worry',cl:1,hug:1})},
 f23(t){fill('#05060f');dots(60,1000,5);clerkS(960,480,1.2);rim('navy',905)},
 f24(t){sit(t,{z:1.55,m:'ok',cl:1})},
 f25(t){const u=t-s_('f25');if(u<.55)roof(t,{up:.5,sky:()=>{dots(200,1080,8);meteor(t,s_('f25')+.1,[260,90],[1700,560],.8,16)},f:()=>doll(960,840,.9,{back:1,aL:.3,aR:.3})});else if(t<e_('f25')+.25)shout(t,{m:'wow',aL:-2.0,aR:-2.0,front:1},()=>{meteor(t,s_('f25')+.55,[1500,60],[300,420],.9,14)});else sit(t,{z:.95,cl:1,m:'wow',up:.12,all:1})},
 f26(t){sit(t,{z:1.35,y:113,cl:1,m:'flat'})},f27(t){face(t,'navy',{m:'ok',aL:.2,aR:2.2},{a:s_('f27'),rim:'navy',f0:()=>dots(200,900)})},
 // ---- 7 ----
 g1(t){const n=t>e_('g1')+.25?Math.min(3,Math.floor((t-e_('g1')-.25)/.55)+1):0,k=n&&((t-e_('g1')-.25)%.55<.2)?1:0;fill('#20284e');dots(60,700,3);lever(900,480,1.35,t<e_('g1')?1:k?0:1);fieldS(1480,470,1.05);rim('navy',905);if(n)for(let i=0;i<n;i++)note('カチッ',[330,420,300][i],[260,480,700][i],80,{r:[-.1,.06,-.04][i],tape:0})},
 g2(t){black(1);eyes(700,520,1.1,{dx:18});at(1200,520,1,()=>fieldS(0,0,1.0));dark(.55,'3,4,14')},
 g3(t){shout(t,{m:'angry'});night(.3)},
 g4(t){loop4(t,pr(t,v_('g4')+.2,e_('g4')))},
 g5(t){face(t,'cream',{m:'flat',aL:.2,aR:.2},{a:s_('g5')})},
 g6(t){loop4(t,1,1)},
 g7(t){shout(t,{m:'angry'})},
 g8(t){const n=t>=TM.g8b;c.drawImage(IM.dam,-140,-60,2200,1180);night(.72);if(n){at(960,470,back(pr(t,TM.g8b,TM.g8b+.3)),()=>{lamp(-160,170,150,.9);tx('→',30,40,130,'#fff',{f:DG});c.save();sh(14,8,.4);c.fillStyle='#8fd0ff';c.beginPath();c.arc(260,20,110,0,7);c.fill();c.restore();for(let i=0;i<6;i++){const a=t*4+i*P2/6;line([[260,20],[260+Math.cos(a)*98,20+Math.sin(a)*98]],20,'#2f6f9f')}})}else note('水の 力',960,470,150,{k:pv('g8',.25,.4),f:DG,r:-.03});rim('navy',905);hei(t,'g8')},
 g9(t){const a=t>e_('g9')-.25;if(!a)face(t,'#2f5a8a',{m:'worry',aL:.2,aR:1.9},{a:s_('g9'),rim:'navy'});else park(t,{nt:1,z:1.2,f:()=>{wheel(1200,590,280,0);doll(520,905,1.0,{m:'wow',aL:.3,aR:1.7})}})},
 g10(t){const u=t-s_('g10'),a=cl(u/2.2),fl=pr(t,s_('g10')+2.6,s_('g10')+3.6);if(fl<=0){park(t,{nt:1,z:1.1+.1*a,x:40,f:()=>{wheel(860,590,290,-t*(8+a*10),y=>runner(t*1.4,860,y,.9,{m:'angry'}));c.fillStyle='#4a4f5c';c.fillRect(1408,838,144,64);lamp(1480,848,220,a)}})}else{c.save();const q=jit(77,fl<1?18:4);c.translate(q,-q);c.drawImage(IM.dam,-140,-60,2200,1180);night(.62*(1-fl));c.restore();for(let i=0;i<30;i++){const v=(t*1.3+hash(i))%1;puffW(mix(860,1560,hash(i+4)),mix(420,900,v),20+v*70,.5*fl)}c.fillStyle='rgba(0,0,0,0)';rim('navy',905)}},
 g11(t){chain(t,pr(t,s_('g11'),v_('g11')+.3)*1.0)},g12(t){chain(t,1+pr(t,v_('g12'),e_('g12')))},g13(t){chain(t,2+2*pr(t,v_('g13'),e_('g13')+.6))},
 g14(t){const u=t-e_('g14');if(u<.15)shout(t,{m:'wow',aL:2.6,aR:2.6});else{const on=u>.3&&u<1.3;city(-160,-80,2300,1240,on?1:0);if(on){glow(960,500,1300,.35,'255,220,140')}}},
 g15(t){black();if(t>v_('g15')-.1)clerkS(960,470,1.0);rim('navy',905);dark(.35)},
 g16(t){shout(t,{m:'angry'})},
 g17(t){const n=t>=TM.g17b,u=n?1-eio(pr(t,TM.g17b,TM.g17b+.6)):eio(pr(t,v_('g17')+.5,v_('g17')+1.5));bg('cream');const r=.24*u;at(960,560,1,()=>{c.fillStyle='#8a5a34';c.beginPath();c.moveTo(0,-20);c.lineTo(70,240);c.lineTo(-70,240);c.fill();c.save();c.rotate(r);line([[-560,-20],[560,-20]],34,'#faf7ee');line([[-560,-20],[560,-20]],24,'#c98a4a');at(-400,-40,1,()=>{lamp(0,0,150,.8)});for(let i=0;i<(n?1:1+Math.floor(u*8));i++)spr('house',330+(i%3)*110,-34-(i/3|0)*92,120,{id:4850+i,b:8});c.restore()});note('作る',480,760,96,{f:DG,tape:0});note('使う',1440,760,96,{f:DG,tape:0,bg:u>.6?'#ffb0a0':WH});rim('kraft',905);hei(t,'g17')},
 g18(t){roof(t,{mw:1,z:1.35,y:40,sky:()=>dots(160,900,8),f:()=>doll(960,840,1.05,{m:'wow',aL:2.0,aR:2.0,lean:sway(t,18,.03)})})},
 g19(t){roof(t,{mw:1,z:1.05,sky:()=>dots(160,900,8),f:()=>{who('pengA',430,850,200,{hop:20});who('capyA',860,850,330,{hop:14});who('bear',1330,860,340,{hop:12});who('hen',1700,850,220,{hop:22})}})},
 g20(t){const u=t-s_('g20'),n=[.25,1.0,1.7,2.3,2.8,3.2].filter(q=>u>=q).length;const l=n/1248*1.2+.42*pr(u,3.2,6.2)**2;c.save();city(-300,-200,2520,1360,0);c.restore();litCells(n,cl(u/6)**3*.42);const g=c.createLinearGradient(0,0,0,220);g.addColorStop(0,'rgba(6,8,22,1)');g.addColorStop(1,'rgba(6,8,22,0)');c.fillStyle=g;c.fillRect(0,0,W,220);dots(70,170,8)},
 g21(t){const u=pr(t,s_('g21'),E[TM.id.g21]);litSky(t,.42+.25*u,1-.3*u,{f:()=>doll(760,905,.95,{back:1,aL:.3,aR:.3})})},
 g22(t){const u=eio(pr(t,s_('g22')+.2,E[TM.id.g22]));litSky(t,.67+.33*u,.7*(1-u),{z:1.12,y:16,f:()=>doll(760,905,.95,{m:'worry',aL:.2,aR:.2})})},
 g23(t){const n=t>=TM.g23b;const u=n?.55*Math.sin(Math.PI*pr(t,TM.g23b-.1,e_('g23')+.8)):0;skyN(1-u,u,u);dots(Math.floor(200*u),850,8);for(const q of STARS)star(...q);city(-240,620,2400,1180,1);rim('roofG',905);hei(t,'g23')},
 g24(t){ver(t,{z:1.2,y:30,f:()=>{doll(860,905,1.05,{m:'ok',aL:.2,aR:.2,lean:-.04});clerkS(1290,460,.62)}})},
 // ---- 8 ----
 h1(t){bed(t,{lt:1});if(t>v_('h1')-.1)clerkS(860,360,.62)},h2(t){bed(t,{lt:1,z:1.35,x:-40,y:140,d:{aL:.15}})},
 h3(t){bed(t,{lt:1,z:1.5,x:-60,y:150,m:'ok'})},
 h4(t){ticket2(t,s_('h4'),[['電気 つけたまま',-190,96,INK],['寝ても いい？',-50,112,INK]],'節電中',TM.stampT)},
 h5(t){const u=t>s_('h5')+.35;bed(t,{lt:u?0:1,z:1.15,x:0,y:60,m:t<e_('h5')+.3?'worry':'flat'})},
 h6(t){bed(t,{lt:0,z:1.2,x:0,y:0,win:.3+.7*pr(t,s_('h6')-.4,s_('h6')+.6),m:'wow'})},
 h7(t){const u=eio(pr(t,s_('h7'),e_('h7')+.6));bed(t,{lt:0,z:mix(1.4,2.5,u),x:mix(250,345,u),y:mix(-140,-260,u),win:1})},
 fin(t){const u=pr(t,s_('fin'),s_('fin')+5);bed(t,{lt:0,z:mix(1.2,1.0,eio(u)),win:1,m:'flat',d:{m:'flat'}});for(let i=0;i<3;i++){const q=((t*.35+i/3)%1);fade(Math.sin(q*Math.PI)*.9,()=>tx('ｚ',640-q*90+i*10,600-q*220,50+q*60,'#dfe6ff',{f:HW}))}}
};
const o2b=(t,k)=>{black();eyes(690,520,1.2,{dx:14});if(t>v_(k)-.1)clerkS(1330,470,.9)};
const SGN=[[0,'1階'],[8,'2階'],[16,'3階'],[24,'4階'],[32,'5階'],[40,'6階'],[48,'7階'],[56,'8階']];
function hs3(u){if(u>1.35)note('3こ',330,470,120,{k:back(pr(u,1.35,1.6)),f:DG,r:-.06})}
function bolt(x,y,k){at(x,y,k,()=>{c.save();sh(8,4,.4);c.beginPath();c.moveTo(12,-52);c.lineTo(-30,8);c.lineTo(-4,8);c.lineTo(-14,52);c.lineTo(32,-12);c.lineTo(4,-12);c.closePath();c.lineWidth=10;c.lineJoin='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#ffc21f';c.fill();c.restore()})}
function corrS(t,o){const z=o.z||1.05;lay(.4,0,0,z,()=>c.drawImage(IM.corr,-140,-60,2200,1180));lay(1,0,0,z,()=>o.f&&o.f());if(o.dk)night(.8,'#4a568a'),dark(o.dk,'3,4,14')}
function moonV(t,o){ver(t,{lit:0,st:.3,n:56,dk:.12,...o,sky:()=>{glow(1330,430,900,.75,'255,240,200');moonD(1330,430,130,undefined,20)}})}
function fridge(t,open,me=0,cold=0){room(t,'kitchen',{dk:0,z:1.05,on:()=>{},f:()=>{}});night(.72);const X=1180;if(open){c.save();sh(24,12,.5);c.fillStyle='#faf7ee';c.fillRect(X-430,110,860,800);c.restore();c.save();c.beginPath();c.rect(X-414,126,828,768);c.clip();c.drawImage(IM.fridgeO,X-520,126,1050,826);c.restore();ICE.forEach((n,i)=>spr(n,X-190+i*135,640,120,{id:4860+i,b:8}));for(let i=0;i<9;i++){const q=(t*(cold?.55:.3)+hash(i))%1;fade((1-q)*(cold?.8:.45),()=>puff(X-360+hash(i+3)*720,mix(600,960,q),cold?74:48,4870+i))}}else spr('fridgeC',X,905,540,{id:4610});doll(520,905,1.05,{m:open?'wow':me?'flat':'ok',aL:.2,aR:open?1.7:me?1.4:.3,lean:me?.06:0});if(cold){const h=pr(t,v_('c20'),e_('c20'));}rim('floorW',905);night(.28)}
function cone(x,y,k,i){at(x,y,k,()=>{c.save();sh(10,6,.35);c.beginPath();c.moveTo(-46,-150);c.lineTo(46,-150);c.lineTo(0,10);c.closePath();c.lineWidth=14;c.lineJoin='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#d9a45a';c.fill();c.restore();for(let q=-1;q<2;q++){line([[-36+q*24,-146],[4+q*14,-36]],3,'#a8702c');line([[36-q*24,-146],[-4-q*14,-36]],3,'#a8702c')}},(hash(i+4)-.5)*.3)}
function party(t,o){lay(.2,o.x||0,o.y||0,o.z,()=>{skyN(0,.7);dots(90,520,6)});lay(.5,o.x||0,o.y||0,o.z,()=>{c.fillStyle='#070a18';for(let i=0;i<12;i++){const h=160+hash(i*3)*260;c.fillRect(-260+i*210,860-h,190,h+200)}});lay(1,o.x||0,o.y||0,o.z,()=>{glow(960,840,1100,.5,'255,160,70');rim2('roofG',860,.45);
 who('pengA',500,905,200,{hop:J('c23')?22:4});who('capyA',300,890,280,{hop:4,fl:0});who('bear',1430,912,330,{hop:J('c24')?16:4});who('owl',1700,890,170,{hop:4});
 spr('iceC',620,800,84,{id:4880,r:.15});if(!o.got&&!o.cones)spr('iceB',J('c24')?1230:1270,800,96,{id:4881,r:-.15});spr('iceA',1610,810,84,{id:4882});
 if(o.cones)for(let i=0;i<o.cones;i++)cone(720+(i%6)*88,930-(i>5?26:0),.46,i);
 doll(960,900,.85,{m:o.m||'ok',aL:o.ill?-.4:.4,aR:o.ill?-.4:o.got?1.6:.4,front:o.ill,lean:o.ill?sway(t,4,.06):0});if(o.got)spr('iceB',1070,700,96,{id:4881,r:.1});
 for(const[x,w,i]of[[760,120,0],[1170,130,1],[140,120,2],[1580,110,3]])candle(x,935,w,i)});night(.16,'#5a4a7a')}
function tapS(t,b=0){c.save();if(b)c.filter='blur(7px)';c.drawImage(IM.tap,-300,-60,2500,1341);c.restore();if(!b){const q=(t*.7)%1.4;if(q<.6){c.fillStyle='#bfe3fb';c.beginPath();c.ellipse(1010,360+q*q*1300,9,14,0,0,7);c.fill()}}rim('cream',905)}
const face2=(t,d)=>doll(960,1533,3,{aL:.2,aR:.2,...d})||rim('cream',908);
function climb(t,X,Y,p,k,tired){const h=Math.abs(Math.sin(p*Math.PI))*(tired?20:34);doll(X,Y-h+4,k,{m:tired?'worry':'ok',wk:Math.sin(p*Math.PI)*.45,aL:.25,aR:1.05,lean:tired==2?.2:.1});bucket(X+118,Y-h-30,.62,sway(t,7,.06))}
function topS(t,fall){const u=fall?pr(t,v_('d9'),e_('d9')+.3):0;stairs(t,56,{z:1.35,sign:[[56,'8階']],w:(X,Y)=>{doll(X+40,Y+4,.8,{m:'wow',aL:fall?1.2:2.5,aR:fall?1.2:2.5,lean:fall?0:sway(t,12,.05)});bucket(X-60-u*50,Y-2+u*u*30,.62,-u*1.1)}})}
function field5(t,o){const{x=0,y=0,z=1}=o;lay(.15,x,y,z,()=>pic('past',0,-60));lay(1,x,y,z,()=>{rim2('lawn',880);if(o.f)o.f()})}
function park(t,o={}){const{x=0,y=0,z=1}=o;lay(.15,x,y,z,()=>pic('garden',0,-140));if(o.nt)night(.85,'#1c2550');lay(1,x,y,z,()=>{rim2('soilD',890,o.nt?.4:0);if(o.f)o.f()})}
function run5(t,a,o={}){park(t,{z:o.z||1.05,x:o.x||0,f:()=>{wheel(760,590,290,o.stop?-3:-t*7,y=>o.stop?doll(760,y,.9,{m:o.m,aL:.3,aR:.3}):runner(t,760,y,.9,{m:o.m||'ok'}));line([[1040,850],[1200,885],[1400,870]],10,'#3a3f4c');c.fillStyle='#4a4f5c';c.fillRect(1360,840,150,65);lamp(1435,850,230,a)}})}
function sit(t,o){roof(t,{up:o.up??.12,z:o.z,y:o.y??40*(o.z-1),sky:()=>dots(200,1080,8),f:()=>{doll(720,840,.95,{m:o.m||'ok',aL:o.hug?-.6:.25,aR:o.hug?-.6:.25,front:o.hug,back:o.back,lean:o.hug?.04:0});if(o.cl)clerkS(1180,560,.6);if(o.all){who('pengA',250,850,150,{r:0});who('capyA',1480,850,250,{r:0});who('bear',1770,858,260,{r:0})}}})}
function loop4(t,u,x){bg('cream');for(const[a,b,k]of[[[620,330],[1300,330],0],[[1300,690],[620,690],1]])arrow(a,b,20,x?RE:'#e8742a',pr(u,k*.5,k*.5+.45),4890+k*3);at(430,510,1,()=>{panel(0,0,440,330,'#888',()=>c.drawImage(IM.plantP,-330,-180,680,365),-.02)});note('発電所',430,760,80,{tape:0,r:-.02});at(1490,510,1,()=>{c.save();sh(20,10,.4);c.fillStyle='#faf7ee';c.beginPath();c.arc(0,0,180,0,7);c.fill();c.restore();bolt(0,0,2.6)});note('電気',1490,760,80,{tape:0,r:.02});tx('作る',960,270,80,INK,{f:HW});tx('動かす',960,760,80,INK,{f:HW});if(x)at(960,510,back(pr(t,v_('g6')+.3,v_('g6')+.6)),()=>{line([[-80,-80],[80,80]],34,RE);line([[80,-80],[-80,80]],34,RE)});rim('kraft',905);clerkS(960,120,.32)}
const puffW=(x,y,r,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
// 1けんずつ、あかりがつく。n: はじめの数、g: そのあとの割合
const LC=[[960,560],[610,700],[1330,640],[800,420],[1510,820],[420,480]];
function litCells(n,g){c.save();c.beginPath();for(let i=0;i<n;i++){c.moveTo(LC[i][0]+34,LC[i][1]);c.arc(LC[i][0],LC[i][1],34,0,7)}const m=Math.floor(g*2200);for(let i=0;i<m;i++){const x=hash(i*3+1)*W,y=170+hash(i*3+2)*900,r=16+hash(i*3)*34;c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.clip();c.drawImage(IM.cityN,-300,-200,2520,1360);c.restore();for(let i=0;i<n;i++)glow(LC[i][0],LC[i][1],120,.75,'255,215,120')}
function litSky(t,l,s,o){const{z=1,x=0,y=0}=o;lay(.1,x,y,z,()=>{skyN(l>.67?(l-.67)*3:0,s,s);dots(Math.floor(200*s),620,8);for(const q of STARS)star(...q)});lay(.3,x,y,z,()=>{c.save();c.beginPath();c.rect(-300,520,2600,900);c.clip();city(-240,470,2400,1180,l,'one');c.restore();const g=c.createLinearGradient(0,470,0,640);g.addColorStop(0,`rgba(${mix(8,150,cl((l-.6)*2.5))},${mix(11,96,cl((l-.6)*2.5))},${mix(28,70,cl((l-.6)*2.5))},1)`);g.addColorStop(1,'rgba(8,11,28,0)');c.save();c.beginPath();c.rect(-300,519,2600,160);c.clip();c.fillStyle=g;c.fillRect(-300,519,2600,160);c.restore()});lay(1,x,y,z,()=>{c.save();sh(10,6,.5);c.fillStyle='#8f8a90';c.fillRect(-400,640,2800,30);for(let i=0;i<32;i++)c.fillRect(-380+i*88,660,13,290);c.restore();rim2('roofG',905,.3*(1-l));if(o.f)o.f()})}
