// 第7号「海の底まで取りに行きたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['シロクマ',1560,260,'a1','#cfe0fa'],['もしも',340,230,'a2','#ffe0a0'],['黒井',1330,430,'a6','#fbf7ec',-.04],['サテ',1560,190,'b13','#cfe0fa']];
const CUT={a0:'i:960:500',a3:'w:kraft',a6:'w:kraft',a8:'w:navy',a10:'w:cream',a12:'w:cream',b0:'i:960:300',b3:'w:navy',b5:'w:navy',b8:'w:navy',b10a:'w:kraft',c0:'i:960:500',c2:'w:cream',c3:'w:navy',c7:'w:navy',d0:'i:960:560',d4:'w:navy',d6:'w:navy',d16:'w:navy',e1:'i:960:560',e6:'w:navy',e8:'w:cream',e11:'w:kraft',m0:'i:960:560',m5:'w:cream',m8:'w:cream',f0:'i:960:560',f4:'w:cream',f6:'w:navy',g0:'i:960:300',g3:'w:navy',g8:'w:cream',h0:'i:960:560',h2b:'w:navy',h2c:'w:cream',h3:'w:navy',h4:'w:cream',h6:'w:navy',h12:'w:navy',j0:'i:960:560',j0c:'w:cream',j0g:'w:navy',j4:'w:kraft',j10:'w:cream',k1:'w:kraft',fin:'w:navy'};
const HB=[['#1c86bd','#2f98cd'],['#e8742a','#f0893f'],['#123c7c','#1b4b92'],['#c0504a','#d0645c'],['#2a2f3a','#3a404e'],['#46598f','#566ba4'],['#1b2450','#28346a'],['#2f6f62','#3c8475'],['#5a7fb5','#6a90c6']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['いざ 海の中へ','つぎは まるい船','光が とどかない海','おなか すいたな','海の底の けむり','つぎは がけの下','世界で いちばん 下','もう かえろう','深い海に ふる雪'][n-1],b=>{const y=900-b*18;
 if(n==1)at(1430,560-b*20,1,()=>swimD(t,0,0,1.15,{m:'wow',rot:2.4}));
 if(n==2)pod(t,1430,560-b*20,1.35);
 if(n==3){spr('jel',1300,560+b*20,280,{ay:.5});spr('turt',1580,430-b*18,430,{ay:.5})}
 if(n==4)cup(1440,600-b*26,1.7,0,sway(t,5,.08));
 if(n==5)vent(t,1440,960,1.0);
 if(n==9){snowM(t,1,50);pod(t,1440,560-b*12,.95)}
 if(n==6){coin(1440,520-b*30,210,t*3)}
 if(n==7)ebi(1440,620-b*16,1.5,{run:1});
 if(n==8){pod(t,1400,560-b*26,1.0,{d:{m:'ok',aL:2.4,aR:2.4}});fukuro(1690,640-b*26,.6,.1)}});
const go=(t,o={})=>{const d=o.dep??depth(t);sea(t,d,o);if(o.b)o.b();if(o.coin)coinF(t,...o.coin);if(o.f)o.f();if(o.m!==0)meter(t,d)};
// 船の窓。中身は v
const win=(t,v,d,o={})=>{const D=depth(t);cabin(t,q=>{sea(q,D,{v:1,n:30,...o.s});if(v)v(q)},{dk:pr(D,150,1000)*.9,q:0,...o,d});if(o.m!==0)meter(t,D)};
const podS=(t,x,y,k,o={},b,g={})=>go(t,{b,...g,f:()=>pod(t,x,y,k,{lt:depth(t)>300?1:0,...o})});
const eyD=(t,o={})=>{fill('#020308');eyes(o.x||960,o.y||470,o.k||1.4,o)};
const hosi=(t,a=1,x0=0,x1=W)=>{for(let i=0;i<46;i++){const x=mix(x0,x1,hash(i+300))+Math.sin(t*.6+i)*26,y=60+hash(i+340)*860+Math.cos(t*.5+i*2)*20,k=Math.max(0,Math.sin(t*(.7+hash(i)*.9)+i*2.1)),r=26+hash(i+9)*60,C=['120,230,255','130,255,210','150,170,255'][i%3];if(k>.05){glow(x,y,r*2,a*k*.8,C);c.fillStyle=`rgba(235,255,255,${a*k})`;c.beginPath();c.arc(x,y,3+hash(i+2)*5,0,7);c.fill()}}};
const nail=(t,f)=>{bg('cream');at(700,1180,1,()=>{paper(()=>{c.moveTo(-190,0);c.lineTo(-200,-420);c.quadraticCurveTo(-190,-690,0,-700);c.quadraticCurveTo(190,-690,200,-420);c.lineTo(190,0)},'#f4cfa9',20);c.fillStyle='#fbe3df';c.beginPath();c.moveTo(-120,-430);c.quadraticCurveTo(-130,-650,0,-656);c.quadraticCurveTo(130,-650,120,-430);c.quadraticCurveTo(0,-380,-120,-430);c.fill()});f()};
const omori=(x,y,k,s,r=0)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-150,150);c.lineTo(-110,-90);c.lineTo(110,-90);c.lineTo(150,150);c.closePath()},'#4a4f5c',16);c.strokeStyle='#4a4f5c';c.lineWidth=26;c.beginPath();c.arc(0,-116,38,0,7);c.stroke();big_(s,0,40,s.length>3?76:96,'#fff')},r);
const pearl=(x,y,r,a=1)=>fade(a,()=>{c.fillStyle='rgba(255,255,255,.5)';c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke()});
// クレーンの手と、にげるヨコエビ。p: ヨコエビの x、a: 手の先
const crane=(t,ex,a,o={})=>floorS(t,{lx:ex,f:()=>{},dk:.25,g:()=>{pod(t,740,360,.9,{arm:a,grip:o.gr||0,d:o.d});if(o.e!==0)ebi(ex,862,.95,{run:o.run,fl:o.fl});if(o.co!==0)coin(ex+(o.fl?165:-165),846,58,.8);if(o.f)o.f();meter(t,10900)}});
const ASA={q:0},YUU={q:1,sx:300};
const deckD=(t,x,k,d,o={})=>{const y=o.y??905;c.save();sh(24,-6,.4);c.fillStyle='#faf7ee';c.fillRect(-20,820,W+40,300);c.restore();c.drawImage(IM.wood,-60,832,2040,700);doll(x,y,k,d)};
const KEY={
 // ---- 先出し ----
 o1(t){eyD(t,{k:1.5*back(pr(t,.3,.55))})},
 o2(t){floorS(t,{lx:960,g:()=>{pod(t,960,430,mix(.62,.5,len('o2')),{lt:1,d:{m:'flat'}})}});kuro(t,1600,300,.55)},
 o3(t){cabin(t,q=>{sea(q,10900,{v:0});snowM(q,.3,20)},{dk:.8,d:{m:'worry',aL:.25,aR:.25}})},
 o4(t){sea(t,10900,{v:1.6,n:30});const u=eio(len('o4'));glow(960,480,700,.5,'255,236,180');coin(960,480,mix(190,250,u),Math.sin(t*1.3)*.5);kuro(t,1600,300,.5)},
 o5(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 ttl(t){const u=t-s_('ttl'),d=mix(20,10900,eio(pr(u,.1,3.4)));sea(t,d,{v:5,n:70});coinF(t,1560,640,120);[...'海の底まで'].forEach((q,i)=>at(420+i*215,280,back(pr(u,.1+i*.09,.35+i*.09)),()=>{sh(20,10,.6);tx(q,0,0,205,'#fff',{f:DG,sw:36,st:'#15131c'})},(hash(i+5)-.5)*.12));at(800,640,back(pr(u,1.15,1.35)),()=>{sh(24,12,.6);tx('とりに行く',0,0,215,YE,{f:DG,sw:44,st:'#15131c'})},-.02);meter(t,d)},
 // ---- 1. 海の上 ----
 a0(t){const u=eio(len('a0'));top_(t,{bx:mix(2100,1150,u),bk:.9,f:()=>{}});},
 a1(t){cam(1220,590,1.25,()=>top_(t,{bx:1200,bk:1}))},
 a2(t){shout(t,{aL:2.7,aR:2.9});coinS(t,'a2',2.9,110)},
 a3(t){const u=len('a3'),k=pr(u,.18,.62);top_(t,{bx:1400,bk:.95,f:()=>{}});deckD(t,430,1.25,{m:u<.2?'ok':'wow',aL:.3,aR:u<.5?2.0:1.4});const x=mix(560,1010,k),y=mix(560,820,k)-Math.sin(k*Math.PI)*330;if(k<1)coin(x,y,62,t*9);else{const q=pr(u,.62,.95);for(let i=0;i<9;i++){const a=-2.6+i*.26;c.fillStyle='#dff4ff';c.beginPath();c.arc(1010+Math.cos(a)*q*190,840+Math.sin(a)*q*210+q*q*170,13*(1-q),0,7);c.fill()}}},
 a4(t){top_(t,{bx:1400,bk:.95,bo:{r:.05}});deckD(t,430,1.25,{m:'wow',aL:.3,aR:1.4});for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);c.strokeStyle=`rgba(255,255,255,${.8*(1-q)})`;c.lineWidth=7;c.beginPath();c.ellipse(1010,800,q*190,q*36,0,0,7);c.stroke()}},
 a5(t){shout(t,{aL:2.8,aR:2.8})},
 a6(t){office2(t,{rg:ringing(t,s_('a6'),v_('a6')-.35)})},
 a7(t){shout(t,{aL:2.8,aR:2.8})},
 a8(t){sea(t,12,{v:1.2});coinF(t,820,470,190);awa(820,330,t,5);kuro(t,1600,300,.55)},
 a9(t){top_(t,{b:0});deckD(t,760,1.35,{m:'worry',aL:.3,aR:.8,lean:.10})},
 a10(t){bg('cream');clerkS(960,540,1.25)},
 a11(t){shout(t,{aL:2.6,aR:2.6})},
 a12(t){bg('cream');clerkS(540,520,1.0);cardN(1320,440,back(pr(t,v_('a12')+.6,v_('a12')+.8)),'10900m',{z:180,col:'#1d5f9a'})},
 a13(t){shout(t,{aL:2.9,aR:2.9});at(960,955,1,()=>{},0)},
 // ---- 2. もぐる ----
 b0(t){const u=t-s_('b0'),y=mix(-260,520,out(pr(u,.35,1.5)));sea(t,4,{v:.6});c.save();c.globalAlpha=.5;c.drawImage(IM.shal,-140,640,2200,800);c.restore();if(u>.3){swimD(t,900,y,1.1,{m:'wow'},1);awa(900,y-80,t,12,1.7)}},
 b1(t){go(t,{coin:[1240,640,96],f:()=>{swimD(t,660,420,1.05,{m:'wow',rot:2.3},.9);awa(560,300,t,6)}})},
 b2(t){go(t,{coin:[1300,700,96],f:()=>{const x=mix(560,760,len('b2'));swimD(t*1.5,x,430,1.05,{m:'angry',rot:2.2},.85);awa(x-90,300,t,8)}})},
 b3(t){sea(t,8,{v:.6});coinF(t,760,mix(330,600,len('b3')),130);line([[1080,250],[1080,690]],12,'#fff');for(const y of[250,690])line([[1050,y],[1110,y]],12,'#fff');cardN(1370,470,back(pr(t,v_('b3')+.5,v_('b3')+.7)),'1秒で 43cm',{z:92});kuro(t,1640,860,.42)},
 b4(t){shout(t,{aL:2.5,aR:2.5,m:'ok'})},
 b5(t){sea(t,9,{v:1});clerkS(560,500,.95);cardN(1320,440,back(pr(t,v_('b5')+.5,v_('b5')+.7)),'約7時間',{z:190,col:RE})},
 b6(t){go(t,{coin:[1350,680,96],f:()=>{swimD(t*.6,760,450,1.2,{m:'flat',rot:2.3},.6);awa(660,310,t,4)}})},
 b7(t){go(t,{f:()=>{dollU(960,860+Math.sin(t*1.5)*14,1.75,{m:'worry',aL:.7,aR:.7},mix(.55,.2,len('b7')));awa(1230,420,t,4)}})},
 b8(t){const b=t>TM.b8b-.12,u=b?pr(t,TM.b8b,E[TM.id.b8]):0;for(let i=0;i<6;i++){const d=[0,3,8,15,25,45][i],[a]=wcol(d);c.fillStyle=`rgb(${a})`;c.fillRect(0,i*180,W,182)}for(let i=0;i<9;i++){const x=560+i*110,L=[[RE,2],['#f08c2e',2.7],[YE,3.6]][i%3];const L2=pr(t,s_('b8')+.1,s_('b8')+1)*L[1]*180;line([[x,0],[x,L2]],44,L[0]);if(L2>=L[1]*179)for(let j=0;j<3;j++)line([[x-30+j*30,L2+16],[x-40+j*40,L2+46]],7,L[0])}for(let i=0;i<4;i++)line([[1600+i*70,0],[1600+i*70,pr(t,s_('b8')+.1,s_('b8')+1.6)*1100]],44,'#5fb4ff');for(let i=0;i<3;i++)uki(260,220+i*300,.95,b?[1,.5,.05][i]:1);kuro(t,1130,740,.46)},
 b9(t){sea(t,14,{v:.6});c.save();c.filter='grayscale(.8) brightness(.9)';clerkS(1230,500,1.35);c.restore();dollU(470,925,1.35,{m:'wow',aL:.3,aR:1.7},.15);meter(t)},
 b10(t){sea(t,14,{v:.6});c.save();c.filter='grayscale(.8) brightness(.9)';clerkS(960,540,1.3);c.restore();meter(t)},
 b10a(t){go(t,{coin:[1420,760,96],f:()=>{const u=len('b10a');swimD(t*1.4,mix(620,1000,u),mix(330,600,u),1.1,{m:'angry',rot:2.3},.1);awa(mix(520,900,u),260,t,9)}})},
 b11(t){go(t,{f:()=>{dollU(960,900,1.8,{m:'worry',aL:2.35,aR:2.35},.05);for(const e of[-1,1])for(let i=0;i<3;i++)line([[960+e*(250+i*42),330+i*20],[960+e*(290+i*42),350]],10,'#fff')}})},
 b12(t){shoutW(t)},
 b13(t){const u=out(pr(t,s_('b13'),s_('b13')+.9));go(t,{f:()=>{dollU(480,860,1.2,{m:'wow',aL:2.4,aR:2.4},.05);pod(t,mix(2300,1300,u),470,1.35,{d:{hide:1},lt:0});awa(1620,250,t,8)}})},
 // ---- 3. まるい船 ----
 c0(t){const u=eio(len('c0'));podS(t,mix(760,860,u),mix(300,470,u),1.15,{d:{m:'ok',aL:2.4,aR:2.4}},()=>{coinF(t,1420,790,70)})},
 c1(t){win(t,q=>{spr('mola',mix(500,1000,pr(t,s_('c1'),s_('c2'))),470,300,{ay:.5})},{m:'ok',aL:.3,aR:1.9})},
 c2(t){const b=t>TM.c2b-.12;bg('cream');const P=b?0:1;if(!b){at(960,450,1,()=>{paper(()=>c.roundRect(-190,-190,380,380,16),'#e8742a',18)});for(let i=0;i<12;i++){const a=i*P2/12,z=26*Math.abs(Math.sin(t*4)),r=390-z;arrow([960+Math.cos(a)*(r+90),450+Math.sin(a)*(r+90)*.86],[960+Math.cos(a)*(r-40),450+Math.sin(a)*(r-40)*.86],15,'#1d74b8',1,820+i)}}else{const u=eio(pr(t,TM.c2b+.2,TM.c2b+1.1)),X=540;at(X,450,1,()=>{const q=60*u;paper(()=>{c.moveTo(-190,-190);c.quadraticCurveTo(0,-190+q*2,190,-190);c.quadraticCurveTo(190-q*2,0,190,190);c.quadraticCurveTo(0,190-q*2,-190,190);c.quadraticCurveTo(-190+q*2,0,-190,-190)},'#8c93a1',18)});if(u>.9)tx('×',X,450,210,RE,{f:DG});at(1380,450,1,()=>{paper(()=>c.arc(0,0,205,0,7),'#e8742a',18)});if(u>.9){c.strokeStyle='#fff';c.lineWidth=24;c.beginPath();c.arc(1380,450,80,0,7);c.stroke()}for(const x of[X,1380])for(let i=0;i<8;i++){const a=i*P2/8+.39,r=330-22*Math.abs(Math.sin(t*4));arrow([x+Math.cos(a)*(r+60),450+Math.sin(a)*(r+60)*.9],[x+Math.cos(a)*(r-46),450+Math.sin(a)*(r-46)*.9],13,'#1d74b8',1,840+i)}}kuro(t,b?960:1620,b?800:760,.42)},
 c3(t){win(t,()=>{const u=pr(t,s_('c3'),s_('c4'));spr('turt',mix(260,1300,u),500-Math.sin(u*4)*70,560,{ay:.5,r:-.12+Math.sin(t*2)*.05})},{m:'wow',aL:2.3,aR:2.3})},
 c4(t){win(t,()=>{const u=pr(t,s_('c4'),s_('c5'));for(let i=0;i<3;i++)spr('jel',760+i*190,mix(900,260,u)+i*90+Math.sin(t*2+i)*24,[190,260,170][i],{ay:.5,r:.1,id:940+i})},{m:'wow',aL:2.5,aR:2.3})},
 c5(t){win(t,()=>{const u=pr(t,s_('c5'),s_('c6'));spr('shk',mix(1500,620,u),480+Math.sin(t*1.5)*20,820,{ay:.5,fl:0})},{m:'flat',aL:.2,aR:.2,lean:-.05})},
 c6(t){const w=v_('c6')+1.0;win(t,()=>{if(t>w-.1)coinF(t,1020,mix(120,560,eio(pr(t,w-.1,w+1))),84)},{m:t>w?'wow':'worry',aL:.4,aR:t>w?2.3:.5})},
 c7(t){podS(t,960,430,.8,{},()=>coinF(t,1330,720,60));kuro(t,1600,320,.5)},
 c8(t){const u=len('c8');sea(t,mix(200,420,u),{v:1.4});pod(t,960,mix(430,640,u),mix(.8,.55,u),{lt:1});c.save();c.setLineDash([46,30]);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=9;c.beginPath();c.moveTo(0,mix(470,260,u));c.lineTo(W,mix(470,260,u));c.stroke();c.restore();kuro(t,1600,320,.5);meter(t,200)},
 c9(t){shout(t,{aL:.3,aR:.3,m:'wow'})},
 c10(t){win(t,()=>coinF(t,1050,560,80),{m:'worry',aL:.3,aR:1.6})},
 c11(t){bg('cream');const y0=110,h=800;c.save();sh(16,8,.35);const g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#4db4dc');g.addColorStop(.12,'#134a92');g.addColorStop(1,'#050a22');c.fillStyle=g;c.fillRect(1060,y0,260,h);c.restore();const y=y0+h*200/10900;at(1190,y+6,.17,()=>pod(t,0,0,1,{sat:0}));arrow([1380,y+20],[1380,y0+h-20],18,RE,pr(t,v_('c11')-.1,v_('c11')+.9),850);clerkS(500,500,1.05);cardN(1630,520,back(pr(t,v_('c11')+.5,v_('c11')+.7)),'10700m',{z:86,col:RE})},
 c12(t){face(t,'navy',{m:'flat',aL:.2,aR:.2},{a:s_('c12'),rim:'cream'})},
 // ---- 4. くらい海 ----
 d0(t){const u=eio(len('d0'));podS(t,960,mix(180,470,u),mix(1.1,.75,u),{},()=>{spr('mola',mix(300,460,u),700-u*500,260,{ay:.5})},{v:1.8,coin:[1390,760,64]})},
 d1(t){win(t,null,{m:'worry',aL:.3,aR:.3})},
 d2(t){win(t,()=>{const u=pr(t,v_('d2')+.6,s_('d3'));if(u>0)fade(.75*u,()=>{c.save();c.filter='blur(16px)';c.translate(mix(1420,1000,u),mix(300,500,u));c.rotate(.4);c.fillStyle='#010412';c.beginPath();c.ellipse(0,0,190,62,0,0,7);c.fill();c.restore()})},{m:'worry',aL:.4,aR:.4,lean:-.05})},
 d3(t){penW(t,{m:'wow',aL:2.4,aR:2.4},1)},
 d4(t){penW(t,{m:'wow',aL:.3,aR:.3},0);kuro(t,740,270,.42)},
 d5(t){face(t,'kraft',{m:'wow',aL:.2,aR:.2},{a:s_('d5'),ray:RE,rim:'navy'})},
 d6(t){podS(t,960,mix(380,450,len('d6')),.6,{});kuro(t,1600,320,.5)},
 d7(t){const u=len('d7');sea(t,1000,{v:.3,n:20});c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient(0,0,0,620);g.addColorStop(0,`rgba(90,150,255,${.5*(1-u)})`);g.addColorStop(1,'rgba(90,150,255,0)');c.fillStyle=g;c.fillRect(0,0,W,620);c.restore();pod(t,960,480,.55,{lt:1});dark(.35*u,'1,2,8');kuro(t,1600,320,.5);meter(t)},
 d8(t){const u=t-s_('d8');podS(t,960,480,.55,{lt:u<1.0?1:0});if(u>1.0)dark(pr(u,1.0,1.2),'2,3,8');if(u>1.7)eyes(960,470,1.3*back(pr(u,1.7,1.9)))},
 d9(t){eyD(t,{dx:Math.sin(t*2)*12})},
 d10(t){eyD(t,{dx:15,dy:-3});const u=pr(t,v_('d10')+.2,v_('d10')+.7);if(u>0){glow(1480,430,150,Math.sin(t*6)*.25+.6,'120,230,255');c.fillStyle='#eaffff';c.beginPath();c.arc(1480,430,8,0,7);c.fill()}},
 d11(t){const u=pr(t,s_('d11'),s_('d11')+2.4),v=t-s_('d11');fill('#010208');hosi(t,u);if(v>1.6)lite('glo',mix(1500,1380,pr(v,1.6,5)),mix(860,700,pr(v,1.6,5)),mix(500,560,pr(v,1.6,5)),pr(v,1.6,2.6));if(v>2.4)lite('ika',mix(560,430,pr(v,2.4,5)),640,560,.8*pr(v,2.4,3.4));pod(t,960,560,.42,{lt:0,sat:0});},
 d12(t){fill('#010208');hosi(t,1);cam(960,560,1.0,()=>{});uki(960,900-270,1.2,0,()=>doll(960,900,1.5,{m:'ok',aL:.3,aR:.3,lean:.04}));mul('#8fa8e0',.55)},
 d13(t){fill('#010208');hosi(t,.6);lite('glo',960,820,mix(860,960,len('d13')),1);kuro(t,1600,320,.5)},
 d14(t){const u=t-v_('d14');fill('#010208');hosi(t,.3);const X=880,Y=560;if(u<1.1){glow(X-375,Y-351,230,.95,'150,240,255');c.fillStyle='#e6ffff';c.beginPath();c.arc(X-375,Y-351,30,0,7);c.fill();0}else anko(X,Y,1.5);const f=mix(120,420,eio(pr(u,0,1.3)));at(f,300,1,()=>{paper(()=>{c.ellipse(0,0,56,26,0,0,7);c.moveTo(-50,0);c.lineTo(-96,-30);c.lineTo(-96,30);c.closePath()},'#b9d3ea',8);c.fillStyle=INK;c.beginPath();c.arc(28,-6,6,0,7);c.fill()},Math.sin(t*8)*.08);kuro(t,1620,320,.46)},
 d15(t){face(t,'navy',{m:'flat',aL:.2,aR:.2},{a:s_('d15'),rim:'kraft'})},
 d16(t){const u=t-s_('d16');podS(t,960,470,.75,{},()=>{fade(pr(u,1.0,2.4),()=>{c.save();c.translate(1560,400);c.scale(1.9,1.9);kujira(0,250,1.0,Math.PI/2-.06);c.restore();mul('#0a1430',.75)})})},
 d17(t){win(t,()=>{c.save();c.drawImage(IM.rockA,380,-60,1100,1100);c.restore();c.save();c.globalCompositeOperation='multiply';c.fillStyle='#4c5a76';c.fillRect(300,-100,1300,1200);c.restore();c.fillStyle='rgba(255,240,200,.18)';c.beginPath();c.arc(960,470,240,0,7);c.fill()},{m:'worry',aL:.4,aR:1.7})},
 d18(t){const u=eio(pr(t,s_('d18'),s_('d18')+1.6));go(t,{v:.4,f:()=>{glow(960,520,900,.35,'140,170,230');for(const[x,y,k,r]of[[1500,560,.62,1.5],[250,600,.5,1.64]])kujira(x,y,k*mix(1.4,1,u),r,{op:1});kujira(mix(900,1010,u),mix(600,520,u),mix(1.3,.72,u),1.55,{op:1});pod(t,mix(420,620,u),620,mix(.6,.34,u),{lt:0,sat:0,d:{m:'wow'}})}})},
 d19(t){go(t,{v:.4,f:()=>{glow(960,520,900,.35,'140,170,230');kujira(760,520,.95,-.03,{op:1});}});kuro(t,1600,320,.5);cardN(1420,720,back(pr(t,v_('d19')+.3,v_('d19')+.5)),'約1時間',{z:130,col:'#1d5f9a'})},
 d20(t){const w=v_('d20')+1.3,h=t>w,u=pr(t,w,s_('d21')),pu=h?Math.min(1,back(pr(t,w,w+.25)))*(.7+.3*u):0;win(t,()=>{kujira(900,520,.75,0,{op:1})},{m:h?'flat':'angry',pu,lean:h?Math.sin(t*34)*.022*u*u:0,aL:h?mix(.9,1.5,u*u)+Math.sin(t*30)*.05*u:2.3,aR:h?mix(.9,1.5,u*u)-Math.sin(t*30)*.05*u:2.3});if(h)cardN(760,860,1,Math.min(12,Math.floor((t-w)*12/Math.max(.1,s_('d21')-w)))+'秒',{z:100})},
 d21(t){shoutW(t,{m:'wow'},'#123c7c','#6fa9e8')},
 d22(t){bg('cream');clerkS(540,520,1.0);cardN(1320,440,back(pr(t,v_('d22')-.05,v_('d22')+.15)),'12秒',{z:240,col:RE})},
 // ---- 5. カップめん ----
 e1(t){win(t,null,{m:'worry',aL:.7,aR:.7,lean:-.04})},
 e2(t){go(t,{f:()=>fieldS(960,440,1.15)})},
 e3(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 e4(t){win(t,null,{m:'wow',aL:.3,aR:.3,lean:Math.sin(t*4)*.06})},
 e5(t){podS(t,760,430,1.1,{lt:0,arm:[1380,480],d:{m:'wow'}});cup(1380,700,.95,0,Math.sin(t*2)*.05)},
 e6(t){const u=eio(len('e6'));podS(t,760,430,1.1,{lt:0,arm:[1380,480+30*u],d:{m:'wow'}},null,{v:3.4,n:70});cup(1380,mix(700,620,u),.95,u,Math.sin(t*9)*.03);for(let i=0;i<6;i++){const a=i*P2/6+.3,r=mix(330,230,u)-20*Math.abs(Math.sin(t*5));arrow([1380+Math.cos(a)*(r+80),640+Math.sin(a)*(r+80)],[1380+Math.cos(a)*(r-10),640+Math.sin(a)*(r-10)],12,'#8fd0ff',1,860+i)}},
 e7(t){win(t,null,{m:'wow',aL:.4,aR:2.4});cup(1180,480,2.0,1,Math.sin(t*3)*.05);0},
 e8(t){const b=t>TM.e8b-.1,u=b?eio(pr(t,TM.e8b,TM.e8b+1)):0;bg('cream');panel(960,440,1180,560,'#f7ecd2',()=>{const h=mix(560,190,u);c.fillStyle='#2f7fc0';c.fillRect(-590,-280,1180,560);c.fillStyle='#fdf6e6';c.fillRect(-590,-h/2,1180,h);for(let j=0;j<3;j++)for(let i=0;i<9;i++){const y=(j-1)*h*.31,x=-520+i*130+(j%2)*50;c.fillStyle='#bfe0f4';c.strokeStyle='#7fb8dc';c.lineWidth=6;c.beginPath();c.ellipse(x,y,54,Math.max(9,54*mix(1,.28,u)),0,0,7);c.fill();c.stroke()}});for(const e of[-1,1])for(let i=0;i<4;i++){const y0=440+e*(b?mix(380,250,u):400);if(b)arrow([540+i*280,440+e*380],[540+i*280,440+e*mix(300,150,u)],20,'#1d74b8',1,870+i+e*4)}cup(1690,820,.62,b?u:0);kuro(t,230,300,.44)},
 e9(t){win(t,null,{m:'worry',aL:.4,aR:1.8});cup(1180,480,1.6,1,.05)},
 e10(t){go(t,{f:()=>{pod(t,650,430,.8,{lt:1});at(1240,480,1,()=>{for(let i=0;i<9;i++){const P=wavy(-330,330,(i-4)*38+Math.sin(t*1.4+i)*20,18,120,t+i,3);line(P,20,'#faf7ee');line(P,12,'#f2cf74')}});cup(1240,820,.9,1,.3)}});kuro(t,1650,300,.42)},
 e11(t){win(t,()=>coinF(t,960,500,150),{m:'worry',aL:.3,aR:1.7})},
 e12(t){bg('cream');clerkS(1500,520,.95);at(700,460,1,()=>{c.save();sh(24,12,.4);c.fillStyle='#faf7ee';c.fillRect(-400,-110,800,220);c.restore();c.fillStyle='#c79a3a';c.fillRect(-388,-98,776,196);c.fillStyle='#e3e2dc';c.fillRect(-300,-98,600,196);for(let i=0;i<26;i++)line([[-376+i*30,-90],[-400+i*30,90]],4,'rgba(80,60,20,.16)');});at(165,460,1,()=>coin(0,0,100,0));for(const e of[-1,1])for(let i=0;i<4;i++){const z=14*Math.abs(Math.sin(t*4));arrow([400+i*200,460+e*(300+z)],[400+i*200,460+e*(140+z)],16,'#1d74b8',e>0||i!=9?1:0,880+i+e*4)}},
 e13(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 // ---- 5b. 海の底のえんとつ ----
 m0(t){const u=eio(len('m0'));sea(t,3600,{v:.3});cam(960,540,mix(1.12,1,u),()=>{seafl(t);vent(t,1300,850,1.05);vent(t+2,1660,880,.7);worms(1030,890,1.0);pod(t,mix(720,750,u),mix(150,390,u),.72,{lt:1})});meter(t)},
 m1(t){win(t,()=>{vent(t,1000,960,1.0)},{m:'wow',aL:2.4,aR:2.4})},
 m2(t){sea(t,3600,{v:.3});cam(1080,430,1.35,()=>{seafl(t);vent(t,1200,850,1.05);worms(570,900,1.0)});kuro(t,430,310,.52)},
 m3(t){sea(t,3600,{v:.3});cam(1080,430,1.35,()=>{seafl(t);vent(t,1200,850,1.05);worms(570,900,1.0)});cardN(560,470,back(pr(t,v_('m3')+.5,v_('m3')+.7)),'350度',{z:190,col:RE});kuro(t,1650,280,.42)},
 m4(t){win(t,()=>{vent(t,1000,960,1.0)},{m:'worry',aL:.3,aR:1.7})},
 m5(t){const b=t>TM.m5b-.1;bg('cream');for(const[x,D,s]of[[560,0,'地上'],[1330,1,'深い海']]){panel(x,450,600,620,D?'#0f2a5c':'#7cc4e8',()=>{if(D){for(let i=0;i<5;i++)omori(-220+i*110,-170+(i%2)*20,.42,'水')}c.fillStyle='#d8482e';for(let i=0;i<7;i++){c.beginPath();c.moveTo(-270+i*82,312);c.quadraticCurveTo(-250+i*82,240+Math.sin(t*9+i)*18,-228+i*82,200+Math.sin(t*7+i)*14);c.quadraticCurveTo(-190+i*82,250,-186+i*82,312);c.fill()}for(let i=0;i<8;i++){const u=(t*.6+i/8)%1,X=-210+i*60;if(!D)pearl(X+Math.sin(u*9)*10,190-u*420,12+u*46,1-u*u);else{pearl(X,170-(i%3)*34,mix(14,7+5*Math.abs(Math.sin(t*5+i)),b?1:.6),.9)}}});cardN(x,120,1,s,{z:60})}kuro(t,946,800,.42)},
 m6(t){face(t,'kraft',{m:'wow',aL:.2,aR:.2},{a:s_('m6'),ray:YE,rim:'navy'})},
 m7(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 m8(t){bg('cream');clerkS(960,540,1.25)},
 m9(t){go(t,{v:.4,f:()=>{seafl(t);vent(t,1420,870,.85);const u=len('m9');cup(mix(700,960,u),500+Math.sin(t*2)*20,.85,1,u*2.2);pod(t,320,560,.7,{lt:0,d:{m:'flat'}})}})},
 // ---- 6. 雪 ----
 f0(t){go(t,{v:.4,f:()=>{snowM(t,1,110);pod(t,960,mix(360,470,eio(len('f0'))),.8,{lt:1})}})},
 f1(t){win(t,()=>snowM(t,1,110),{m:'ok',aL:.3,aR:1.8})},
 f2(t){win(t,()=>snowM(t,1,110),{m:'ok',aL:.3,aR:.3});kuro(t,740,250,.42)},
 f3(t){win(t,()=>snowM(t,1,110),{m:'ok',aL:1.6,aR:1.6})},
 f4(t){bg('cream');panel(960,440,1240,620,'#0a1a40',()=>{for(let i=0;i<13;i++){const x=-540+hash(i+5)*1080,y=((hash(i+9)*700+t*40)%700)-350,r=26+hash(i)*34;at(x,y,1,()=>{paper(()=>{for(let j=0;j<7;j++){const a=j*P2/7,R=r*(.6+.5*hash(i*9+j));c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.closePath()},['#8a6a48','#b7a98a','#6f7f5a'][i%3],6)},t*.5+i)}const u=(t*.18)%1;at(mix(-480,480,.5+Math.sin(t*.8)*.4),-190,1,()=>{c.scale(Math.cos(t*.8)>0?1:-1,1);paper(()=>{c.ellipse(0,0,110,52,0,0,7);c.moveTo(-96,0);c.lineTo(-184,-56);c.lineTo(-184,56);c.closePath()},'#d98a4a',10);c.fillStyle=INK;c.beginPath();c.arc(56,-12,10,0,7);c.fill()});if(t>v_('f4')+1.8)for(let i=0;i<4;i++){const q=(t*.7+i/4)%1;c.fillStyle='#8a6a48';c.beginPath();c.arc(mix(-480,480,.5+Math.sin((t-q)*.8)*.4),-140+q*380,11,0,7);c.fill()}});kuro(t,1690,800,.42)},
 f5(t){face(t,'navy',{m:'flat',aL:.2,aR:.2},{a:s_('f5'),rim:'kraft'})},
 f6(t){const u=pr(t,s_('f6'),v_('f6')+.6);floorS(t,{y:mix(1000,700,out(u)),lx:960,dk:.3,g:()=>{snowM(t,.5,30);pod(t,960,mix(260,330,u),.75,{lt:1,d:{m:'wow'}});meter(t)}})},
 f7(t){floorS(t,{lx:1180,dk:.25,g:()=>{coin(1180,850,120,.75,.1);pod(t,650,400,.85,{lt:0,d:{m:'wow',aL:2.4,aR:2.4}});meter(t)}})},
 f8(t){floorS(t,{lx:1180,dk:.25,g:()=>{coin(1180,850,120,.75,.1);pod(t,650,400,.85,{lt:0});meter(t)}});kuro(t,1600,300,.5)},
 f9(t){win(t,null,{m:'worry',aL:.3,aR:1.6})},
 f10(t){sea(t,6000,{v:0,n:26});const u=eio(len('f10'));cam(mix(1000,1350,u),560,1.15,()=>cliff(t,{coin:[900,662]}));kuro(t,1580,330,.52)},
 f11(t){const u=t-s_('f11'),k=eio(pr(u,.35,1.1))*(1-.5*pr(u,3.2,4.4)),l=eio(pr(u,.95,1.5)),q=pr(u,1.0,2.6),f=pr(u,2.3,4.4);sea(t,6000,{v:0,n:26});
  const x=mix(900,1470,q*q*(3-2*q))+Math.sin((u-2.6)*3.2)*60*pr(u,2.6,3.0)+40*f,y=634-120*Math.sin(Math.PI*Math.min(1,q*.85))*l+f*f*760,a=l?mix(1.25,1.25+(u-.95)*4.2,l):1.25+Math.sin(u*26)*.10*k;
  cam(960,540+eio(f)*170,1.05,()=>{cliff(t,{wow:u>1.4,px:18*k});suna(u,k);coin(x,y,62,a,Math.sin(u*3.1)*.35*l);nagare(u,k)});meter(t,6000)},
 f12(t){shout(t,{aL:2.9,aR:2.9,m:'wow'})},
 // ---- 7. 海溝 ----
 g0(t){const u=len('g0');wall(t,t*.55,{f:()=>{pod(t,960,mix(260,470,eio(u)),.55,{lt:1});coinF(t,1060,860,44);meter(t)}})},
 g1(t){win(t,q=>{wall(t,t*.5,{w:560,v:1})},{m:'flat',aL:.3,aR:.3,lean:Math.sin(t)*.03})},
 g2(t){wall(t,t*.35,{w:mix(520,470,len('g2')),f:()=>{pod(t,960,480,.22,{lt:1,sat:0});meter(t)}})},
 g3(t){win(t,()=>{const u=pr(t,s_('g3'),v_('g3')+.1);kusa(mix(1500,960,out(u)),480,.85)},{m:t>v_('g3')?'wow':'flat',aL:t>v_('g3')?2.4:.3,aR:t>v_('g3')?2.4:.3})},
 g4(t){go(t,{v:.2,dep:8300,f:()=>{glow(960,480,800,.4,'255,236,190');kusa(760,470,1.45)}});kuro(t,1620,320,.48)},
 g5(t){go(t,{v:.2,dep:8300,f:()=>{glow(960,480,800,.4,'255,236,190');kusa(mix(760,730,len('g5')),470,1.5)}});kuro(t,1620,320,.48)},
 g6(t){const p=t>e_('g6')+.3;win(t,()=>{kusa(960,480,.85,{sm:1});if(p)awa(760,440,t,3,.8)},{m:'ok',aL:.3,aR:1.8})},
 g7(t){win(t,()=>{const u=eio(pr(t,v_('g7')+.6,E[TM.id.g7]));kusa(960+u*560,480,.85,{fl:1})},{m:'ok',aL:.3,aR:t>v_('g7')+.5?2.4+Math.sin(t*8)*.25:.3})},
 g8(t){kurabe(t,0,{});clerkS(1640,560,.8)},
 g9(t){const u=eio(pr(t,v_('g9')+.2,v_('g9')+2.1)),b=t>TM.g9b-.1;kurabe(t,u,{f:Y=>{if(b){const q=pr(t,TM.g9b,TM.g9b+.4);line([[700,Y(8849)],[1000,Y(8849)]],8,'#fff');arrow([960,Y(8849)+4],[960,Y(8849)+4+(Y(10900)-Y(8849)-14)*q],13,YE,1,890);if(q>=1)cardN(1180,(Y(8849)+Y(10900))/2-10,1,'あと 約2000m',{z:52})}}});note('エベレスト',770,mix(-900,330,u),62,{bg:'#fff',r:-.03,tape:0});clerkS(1640,560,.8)},
 g10(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 // ---- 8. いちばん下 ----
 h0(t){const u=t-s_('h0'),q=eio(pr(u,0,3.2)),d=pr(u,3.1,4.6);floorS(t,{y:mix(1300,740,q),lx:960,dk:.3,g:()=>{for(let i=0;i<12;i++)if(d>0&&d<1)fade((1-d)*.8,()=>glow(960+(i-5.5)*150*d*1.3,800-Math.sin(i)*20-d*50,130+d*150,.5,'150,165,205'));pod(t,960,mix(300,590,q),.7,{lt:1,d:{m:'wow'}});meter(t)}})},
 h1(t){floorS(t,{lx:960,y:740,dk:.3,g:()=>{pod(t,960,590,.7,{lt:0});meter(t)}});kuro(t,1600,320,.5)},
 h2(t){const z=mix(1.0,.8,eio(len('h2')));fill('#02030a');cam(960,mix(560,500,len('h2')),z,()=>{c.save();c.translate(-600,0);c.restore();floorS(t,{lx:960,y:740,dk:.3,g:()=>{pod(t,960,650,.42,{lt:0,sat:0,d:{m:'ok'}})}})});const g=c.createRadialGradient(960,600,200,960,560,820);g.addColorStop(0,'rgba(2,3,10,0)');g.addColorStop(1,'rgba(2,3,10,1)');c.fillStyle=g;c.fillRect(0,0,W,H)},
 h2a(t){shout(t,{aL:2.4,aR:2.4,front:1})},
 h2b(t){const u=pr(t,v_('h2b')-.2,E[TM.id.h2b]);const y0=190,y1=930;const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#4db4dc');g.addColorStop(.16,'#134a92');g.addColorStop(1,'#03061a');c.fillStyle='#bfe4f4';c.fillRect(0,0,W,H);c.fillStyle=g;c.fillRect(0,y0,W,H);line(wavy(-40,1960,y0,8,150,t),14,'#faf7ee');at(960,y0+8,.30,()=>shop(t,0,-40,1,{mute:1,pr:0}));at(960,y1-60,.36,()=>pod(t,0,0,1,{sat:0,lt:0,d:{m:'angry'}}));for(let i=0;i<4;i++){const y=mix(y1-120,y0+40,cl(u*1.12-i*.04));c.strokeStyle='rgba(255,240,150,.95)';c.lineWidth=11;c.beginPath();c.arc(960,y+120,120-i*14,-Math.PI*.78,-Math.PI*.22);c.stroke()}kuro(t,430,460,.5);cardN(1420,560,back(pr(t,v_('h2b')+1.2,v_('h2b')+1.4)),Math.max(1,Math.ceil(u*7))+'秒',{z:130})},
 h2c(t){cam(1230,600,1.45,()=>{top_(t,{q:.6,sun:0,bx:1200,bk:1,bo:{r:Math.sin(t*1.4)*.05}});c.save();c.globalCompositeOperation='multiply';c.fillStyle='#4a5a9a';c.fillRect(-900,-900,3800,2900);c.restore()})},
 h3(t){win(t,q=>{},{m:'worry',aL:.3,aR:1.8})},
 h4(t){nail(t,()=>{const u=back(pr(t,v_('h4')+.9,v_('h4')+1.15));omori(700,mix(-300,330,cl(u)),1.35,'1トン',Math.sin(t*9)*.01);clerkS(1420,540,1.05)})},
 h5(t){face(t,'kraft',{m:'flat',aL:.2,aR:.2},{a:s_('h5'),rim:'navy'})},
 h6(t){floorS(t,{y:740,lx:1180,dk:.25,g:()=>{const u=pr(t,s_('h6'),v_('h6'));coin(1180,870,mix(70,110,u),.75,.1);glow(1180,860,260,.4*(.6+.4*Math.sin(t*6)),'255,240,190');pod(t,740,430,.85,{lt:0,d:{m:'wow',aL:2.5,aR:2.5}});meter(t)}})},
 h7(t){floorS(t,{y:740,lx:1180,dk:.25,g:()=>{const x=mix(1700,1290,eio(pr(t,s_('h7'),v_('h7')-.05)));coin(1180,870,110,.75,.1);ebi(x,850,1.15,{run:t<v_('h7')});pod(t,740,430,.8,{lt:0,d:{m:'worry'}});meter(t)}})},
 h8(t){floorS(t,{y:740,lx:960,dk:.15,g:()=>{glow(960,560,700,.35,'255,236,190');ebi(980,560,2.7);coin(560,650,150,.6,.2)}});kuro(t,1640,300,.46)},
 h9(t){shout(t,{aL:2.8,aR:2.8})},
 h9a(t){const u=eio(len('h9a'));crane(t,1300,[mix(640,1080,u),mix(470,640,u)])},
 h10(t){const u=t-s_('h10'),g=eio(pr(u,.5,1.5)),f=eio(pr(u,1.7,2.3));crane(t,1300+f*300,[mix(1080,1300,g),mix(640,770,eio(pr(u,1.1,1.8)))],{gr:pr(u,1.7,1.9),run:u>1.6,d:{m:u>1.8?'wow':'ok'}})},
 h10a(t){const w=v_('h10a'),z=e_('h10a')-.35,u=pr(t,w,z),p=pr(t,z,z+.35),f=eio(pr(t,z+.1,z+.6));crane(t,1600-f*560,[mix(1200,1580,eio(u)),mix(600,790,p)],{gr:p,run:f>0,fl:f>0?0:0,d:{m:p>0?'wow':'flat'}})},
 h10b(t){win(t,null,{m:'wow',aL:2.4,aR:2.4})},
 h10c(t){shout(t,{aL:2.7,aR:2.7})},
 h10d(t){const u=t-s_('h10d'),D=E[TM.id.h10d]-s_('h10d'),n=Math.min(2,Math.floor(u/D*3)),w=(u/D*3)%1,E0=[1040,1500,900][n],E1=[1500,900,1380][n];const p=eio(pr(w,.1,.5)),g=pr(w,.5,.62),f=eio(pr(w,.58,.85));crane(t,mix(E0,E1,f),[mix(E1*.5+E0*.5,E0,p),mix(600,790,g)-160*eio(pr(w,.75,1))],{gr:g,run:f>0&&f<1,fl:E1>E0?0:0,d:{m:f>0?'wow':'angry'}})},
 h10e(t){const u=len('h10e'),g=pr(u,.72,.8),l=eio(pr(u,.86,1)),x=1380,y=mix(560,780,eio(pr(u,.1,.7)))-l*130;floorS(t,{y:740,lx:x,dk:.25,g:()=>{ebi(x+160+l*40,862,.95,{run:l>0});coin(x,l>0?y+100:846,58,.8);pod(t,740,360,.9,{arm:[x,y],grip:g,d:{m:'flat'}});meter(t,10900)}})},
 h11(t){shout(t,{aL:.4,aR:2.7,m:'wow'});coinS(t,'h11',2.7,130)},
 h12(t){floorS(t,{y:740,lx:1240,dk:.25,g:()=>{fukuro(1240,780,.85,.5);pod(t,740,430,.85,{lt:0,d:{m:'worry'}});meter(t)}})},
 h13(t){floorS(t,{y:740,lx:960,dk:.15,g:()=>{glow(960,520,700,.3,'255,236,190');fukuro(900,520,1.9,.12)}});kuro(t,1600,320,.5)},
 h14(t){win(t,()=>fukuro(960,480,1.2,.1),{m:'worry',aL:.3,aR:.3})},
 h15(t){fill('#050817');glow(960,430,620,.35,'255,226,180');clerkS(960,540,1.2)},
 h16(t){const u=eio(len('h16'));floorS(t,{y:740,lx:1240,dk:.25,g:()=>{fukuro(1240,mix(800,640,u),.85,mix(.5,0,u));pod(t,740,430,.85,{lt:0,arm:[1240,mix(560,400,u)],grip:1,d:{m:'flat'}});meter(t)}})},
 // ---- 9. うかぶ ----
 j0(t){const u=t-s_('j0'),r=eio(pr(u,1.4,4));floorS(t,{y:740+r*330,lx:960,dk:.3,g:()=>{const y=570;if(u>1.0)for(const e of[-1,1])omori(960+e*mix(110,190,pr(u,1,1.8)),mix(760,870,pr(u,1,1.5)**2)+r*330,.42,'重り');else for(const e of[-1,1])omori(960+e*110,760,.42,'重り');pod(t,960,mix(y,430,r),.75,{lt:0,d:{m:'ok'}});fukuro(1250,mix(y,430,r)+40,.42,.1);line([[1130,mix(y,430,r)],[1250,mix(y,430,r)-30]],12,'#8c93a1');meter(t,10900)}})},
 j0a(t){shout(t,{aL:2.7,aR:2.7})},
 j0b(t){sea(t,10800,{v:-1.6,n:50});fieldS(960,440,1.15)},
 j0c(t){keisan(t,1)},j0d(t){keisan(t,2)},j0e(t){keisan(t,3)},
 j0f(t){face(t,'kraft',{m:'flat',aL:.2,aR:.2},{a:s_('j0f'),rim:'navy'})},
 j0g(t){const u=t-s_('j0g'),y=(a,d=1.5)=>mix(-300,1350,pr(u,a,a+d));go(t,{v:-3.2,n:70,f:()=>{if(u>.1&&u<1.9)kusa(420,y(.1),.7,{fl:0});if(u>1.2&&u<3.2)cup(1560,y(1.2),.8,1,t*1.6);if(u>2.0&&u<4)snowM(-t*2,1,80);if(u>3.4&&u<5)anko(470,y(3.4),.8);if(u>4.2&&u<6.1)kujira(1520,y(4.2,1.8),.62,1.55,{op:1});if(u>5.4)spr('mola',430,y(5.4,1.6),330,{ay:.5});pod(t,960,460,.8,{lt:0,d:{m:'ok',aL:.3,aR:.3}});fukuro(1235,500,.42,.1);line([[1140,460],[1235,430]],12,'#8c93a1')}})},
 j1(t){win(t,null,{m:'ok',aL:.3,aR:.3},{s:{v:-1.4}})},
 j2(t){const u=len('j2');go(t,{v:-2,f:()=>{spr('turt',mix(-200,1500,u),mix(760,340,u),420,{ay:.5,r:-.15});for(let i=0;i<2;i++)spr('jel',1500+i*180,300+u*700+i*160,[200,150][i],{ay:.5,id:940+i});pod(t,960,mix(560,470,u),.85,{lt:0,d:{m:'ok',aL:2.4,aR:2.4}});fukuro(1255,mix(560,470,u)+50,.45,.1);line([[1150,mix(560,470,u)],[1255,mix(560,470,u)-26]],12,'#8c93a1')}})},
 j3(t){const q=eio(pr(t,s_('j3'),v_('j3')+1.2));const D=mix(30,3,q);cabin(t,()=>{sea(t,D,{v:-1});c.save();c.globalCompositeOperation='screen';c.fillStyle=`rgba(255,150,80,${.4*q})`;c.fillRect(0,0,W,H);c.restore()},{q,lamp:1,d:{m:'wow',aL:2.5,aR:2.5}});rayR(420,790,q);meter(t,D)},
 j4(t){const u=back(pr(t,s_('j4'),s_('j4')+.7));top_(t,{...YUU,bx:1420,bk:.8,f:()=>{pod(t,560,mix(1200,560,cl(u)),.95,{d:{m:'ok',aL:2.4,aR:2.4},sat:1});const y=mix(1200,560,cl(u))+Math.sin(t*1.6)*7;fukuro(880,y+56,.5,.1);line([[772,y],[880,y-29]],13,'#8c93a1')}})},
 j5(t){shout(t,{aL:.4,aR:2.8,m:'ok'});coinS(t,'j5',2.8,125)},
 j6(t){pier(t,{d:{m:'wow',aL:.3,aR:1.9},co:1,pr:'500円',near:0})},
 j7(t){cam(1130,590,1.35,()=>top_(t,{...YUU,bx:1200,bk:1,pr:'510円',bo:{hap:1}}))},
 j8(t){face(t,'#e79a5c',{m:'wow',aL:.2,aR:.2},{a:s_('j8'),rim:'navy'})},
 j9(t){cam(1020,640,1.7,()=>top_(t,{...YUU,bx:1200,bk:1,pr:'510円',bo:{}}))},
 j10(t){ticket2(t,s_('j10'),[['500円玉を',-210,84,INK],['返して ほしい',-90,84,INK]],'10円不足',TM.stampT||e_('j10')+.3)},
 j11(t){shout(t,{aL:2.9,aR:2.9})},
 // ---- 10. はんぶんこ ----
 k1(t){pier(t,{d:{m:'worry',aL:.2,aR:.2},pr:'510円',near:1,ic:0,co:1})},
 k2(t){face(t,'#e79a5c',{m:'worry',aL:.2,aR:.2},{a:s_('k2'),rim:'kraft'})},
 k3(t){const u=pr(t,s_('k3'),E[TM.id.k3]);pier(t,{d:{m:'ok',aL:.2,aR:1.7},near:1,pr:0,ic:.2+.35*u,co:0,hap:1})},
 k4(t){pier(t,{d:{m:'ok',aL:.2,aR:1.75},near:1,pr:0,co:2,dx:mix(0,120,eio(pr(t,s_('k4')+.1,E[TM.id.k4]-.2)))})},
 k5(t){const w=v_('k5')+1.5,u=pr(t,w,w+.55);pier(t,{d:{m:u>0?'wow':'ok',aL:.2,aR:.3},near:1,pr:0,co:3,fall:u,op:u>0,dx:120})},
 fin(t){const u=t-s_('fin');if(u<3.6){const d=mix(4,140,pr(u,0,3.6));sea(t,d,{v:1.4});coinF(t,960,mix(-100,520,out(pr(u,0,1.4))),mix(130,60,pr(u,1.4,3.6)));awa(960,mix(-150,420,out(pr(u,0,1.4))),t,5);meter(t,d)}else{const v=u-3.6;top_(t,{q:1,sx:960,b:0,f:()=>{}});deckD(t,-900,1,{});doll(700,905,1.25,{back:v<2.0||v>3.6,m:'flat',aL:.2,aR:.2});bearBack(t,1180,905,v);if(v>2.0&&v<3.6){}}if(u>9.3)dark(pr(u,9.3,10.5),'5,7,20')}
};
function bearBack(t,x,y,v){const w=560;at(x,y,1,()=>bearX(0,0,w,{mute:1,back:v<2.0||v>3.6,r:v>1.6&&v<2.4?-.05:Math.sin(t2*1.7)*.01}))}
function shoutW(t,d={},a='#1c86bd',l='#bfe9ff'){fill(a);for(let i=0;i<24;i++){const q=i*.2618+jit(i,.02);pen([[CX+Math.cos(q)*620,520+Math.sin(q)*420],[CX+Math.cos(q)*1150,520+Math.sin(q)*820]],14,l,1,90+i)}doll(960,1220,2.4*(1+.03*Math.sin(t*34)*(talk('client')?1:0)),{aL:2.6,aR:2.6,front:1,m:'angry',...d});awa(620,520,t,8,1.6,3);awa(1330,560,t,8,1.6,9);rim('navy',912)}
function penW(t,d,mv){const u=pr(t,s_('d3'),E[TM.id.d4]);cabin(t,()=>{sea(t,560,{});c.save();c.filter='brightness(1.15) contrast(1.1)';const x=mix(520,330,u);c.drawImage(IM.penw,x,30,1400,890);c.restore();const g=c.createRadialGradient(960,470,200,960,470,420);g.addColorStop(0,'rgba(5,14,50,0)');g.addColorStop(1,'rgba(5,14,50,.95)');c.fillStyle=g;c.fillRect(0,0,W,H)},{dk:.45,d:mv?d:{...d}});meter(t,560)}
function seafl(t){c.save();sh(26,-10,.5);c.fillStyle='#d9d6cc';c.beginPath();c.moveTo(-300,850);for(let i=0;i<=46;i++)c.lineTo(-300+i*56,830+hash(i+70)*40);c.lineTo(2300,1300);c.lineTo(-300,1300);c.closePath();c.fill();c.clip();c.shadowColor='transparent';c.drawImage(IM.rockA,-300,840,2600,900);c.restore()}
function cliff(t,o={}){const P=[[-400,640],[300,652],[800,640],[1230,650],[1290,700],[1300,900],[1340,1100],[1330,1700],[-400,1700]];paper(()=>poly(P),'#8f97b4',18);c.save();c.beginPath();poly(P);c.clip();c.drawImage(IM.botm,-400,600,1800,1000);const g=c.createLinearGradient(0,680,0,1080);g.addColorStop(0,'rgba(6,10,30,0)');g.addColorStop(1,'rgba(6,10,30,.7)');c.fillStyle=g;c.fillRect(-400,600,1800,1100);c.globalAlpha=.3;c.globalCompositeOperation='multiply';c.fillStyle='#3c4a80';c.fillRect(-400,600,1800,1100);c.restore();if(o.coin)coin(o.coin[0],o.coin[1]-28,62,1.25);pod(t,700+(o.px||0),330,.62,{lt:0,r:(o.px||0)*.004,d:{m:o.wow?'wow':'ok'}})}
// 底の流れ：右へ走る白い筋と、まき上がってがけから落ちる砂。k: 強さ
function nagare(u,k){if(k<=0)return;for(let i=0;i<13;i++){const v=560+hash(i+3)*420,x=((hash(i+60)*2600+u*v)%2600)-500,y=170+hash(i+80)*450,L=150+hash(i+9)*210,P=[];for(let j=0;j<=12;j++)P.push([x+j/12*L,y+Math.sin(j/12*4+u*2+i)*13+Math.max(0,x+j/12*L-1230)*.32]);line(P,5,`rgba(214,228,250,${(.16+.22*hash(i+5))*k})`)}}
function suna(u,k){if(k<=0)return;for(let i=0;i<90;i++){const s=(u*(.34+.3*hash(i+2))+hash(i+31))%1,x=mix(560+hash(i+7)*700,1290+hash(i+11)*330,s),o=Math.max(0,x-1250),y=640-Math.sin(Math.PI*Math.min(1,s*1.15))*(12+70*hash(i+13))+o*o*.0034;fade(k*(1-s*s)*.85,()=>{c.fillStyle=i%3?'#c9cde0':'#8f97b4';c.beginPath();c.arc(x,y,3+6*hash(i+17),0,7);c.fill()})}}
function keisan(t,n){bg('cream');clerkS(430,540,.95);const L=[['行き','約7時間','j0c'],['帰り','約7時間','j0d'],['500円 ÷ 14時間','＝ 約36円','j0e']];L.slice(0,n).forEach(([a,b,k],i)=>{const u=back(pr(t,v_(k)+.1,v_(k)+.35));at(1290,[210,400,660][i],u,()=>card(0,0,i==2?1000:900,i==2?270:150,'#fffdf4',(i-1)*.01,{f:()=>{if(i<2){tx(a,-400,4,72,INK,{al:'left',f:DG});tx(b,400,4,84,'#1d5f9a',{al:'right',f:DG})}else{big_(a,0,-62,76,INK);big_(b,0,58,118,RE)}}}))})}
const rayR=(x,y,q)=>{if(q>.6)for(let i=0;i<10;i++){const a=i*P2/10+t2*.3;line([[x+Math.cos(a)*250,y+Math.sin(a)*120],[x+Math.cos(a)*(300+20*q),y+Math.sin(a)*150]],11,'#ffd0c0')}};
// 夕方の船の上。シロクマともしも
function pier(t,o){top_(t,{q:1,sx:1660,b:0});if(o.near){deckD(t,-900,1,{});fukuro(330,850,.55,.05);const bx=1200,dx=660+(o.dx||0);bearX(bx,905,620,{hap:o.hap,op:o.op,...(o.ic===0?{aL:.7}:o.ic?{aL:1.2}:{})});doll(dx,905,1.35,{...o.d});if(o.ic!==undefined&&o.ic!==0)ice(925,600,.8,o.ic,.04);else if(o.ic===0){ice(1030,660,.8,0,-.08)}if(o.co==1){const h=handR(dx,905,1.35,.2);coin(dx-(h[0]-dx),h[1]+18,46,.3);hand(dx-(h[0]-dx),h[1]-6,20)};if(o.co==2){const[X,Y]=handR(dx,905,1.35,1.75);coin(X+36,Y-46,58,.25);hand(X,Y,27)}if(o.co==3){const u=o.fall;coin(1090+u*30,560+u*u*640,58,.25+u*8)}if(o.pr)line([[1690,400],[1690,905]],30,'#faf7ee'),line([[1690,400],[1690,905]],18,'#b98a52'),card(1690,330,300,190,'#fffdf4',.05,{f:()=>big_(o.pr,0,6,88,RE)})}else{deckD(t,-900,1,{});fukuro(230,850,.55,.05);shopM(t,o);doll(520,905,1.35,o.d);const[X,Y]=handR(520,905,1.35,1.9);coin(X+20,Y-30,56,.25)}}
function shopM(t,o){bearX(1220,905,620,{});line([[1690,400],[1690,905]],30,'#faf7ee');line([[1690,400],[1690,905]],18,'#b98a52');card(1690,330,300,190,'#fffdf4',.05,{f:()=>big_(o.pr,0,6,88,RE)});card(1220,850,760,130,'#fffdf4',-.02,{f:()=>big_('ソフトクリーム',0,4,84,RE)})}
