// 第20号「酸素を 2倍に」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1500,660,'a1','#ffe0a0'],['黒井',560,820,'a5','#fbf7ec',.04],['サテ',560,800,'a12','#cfe0fa']];
const HB=[['#2a7fa0','#3a8fb0'],['#c8622c','#d6763e'],['#5a8a3c','#69994a'],['#2c3a78','#36468a'],['#4a4a86','#575796'],['#c8862c','#d6983e']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['酸素を たしています','火は お休みです','10万年 おまちください','カブトは いそがしい','勝負は まだ つづく','ごはんの じかんです'][n-1],b=>{const y=b*22;
 if(n==1)bonbe(1420,560-y,1.35,Math.sin(u*4)*.1);
 if(n==2)sitirin(1420,790-y*.4,1.35,u,{hi:0});
 if(n==3){kab(1420,640-y,mix(150,560,(u%1.5)/1.5),{})}
 if(n==4)kab(1420,640-y,520,{r:Math.sin(u*4)*.12});
 if(n==5){kiri(1420,600,520);kab(1310,606,250,{r:Math.sin(u*8)*.04});kab(1530,606,290,{B:1,fl:1,r:Math.sin(u*8)*.04})}
 if(n==6)spr('youT',1420,740-y,460,{id:71,r:Math.sin(u*3)*.08})},{bp:[120,96,138,112,128,104][n-1]});
const bub=(x,y,w,h,n,u,o={})=>{for(let i=0;i<n;i++){const a=hash(i+(o.s||0))*w,b=hash(i+50+(o.s||0))*h,v=.4+hash(i+90)*.6;tubu(x+a+Math.sin(u*v*2+i)*18,y+b+Math.cos(u*v*1.7+i)*16,o.r||11,o.col)}};
// すもう。wa, wb: 2ひきの 大きさ。win: 'a' わたし 'b' シロクマ。T0: ぶつかる T: きまる
function siai(t,u,o){const{wa,wb,win='b',T=4.6,T0=1.1}=o;const ap=eio(pr(u,.1,T0)),q=pr(u,T,T+1.25),pu_=pr(u,T0,T),sh_=u>T0&&u<T?1:0,hit=u>T0&&u<T0+.3?Math.sin((u-T0)*60)*8:0;
 const X=960+(win=='b'?-1:1)*(Math.max(0,pu_-.35)*150)+sh_*(Math.sin(u*2.6)*46+Math.sin(u*13)*7),y=700;
 dohyo(t,()=>{const fly=e=>({x:e*760*out(q),y:-300*Math.sin(Math.PI*Math.min(1,q*1.05))+430*q*q,r:e*4.0*q});const A=win=='a'?{x:110*pr(u,T,T+.35),y:0,r:-.10*Math.sin(pr(u,T,T+.6)*Math.PI)}:fly(-1),B=win=='b'?{x:-110*pr(u,T,T+.35),y:0,r:.10*Math.sin(pr(u,T,T+.6)*Math.PI)}:fly(1);
  const up_=sh_*Math.sin(u*5)*.05;
  const D=(who,w,e,P)=>{const x=X+e*w*.40+e*(1-ap)*620+P.x,h=w*.476;at(x,y+hit+P.y-h/2,1,()=>kab(0,h/2,w,{B:who=='b',fl:who=='b',r:(who=='b'?-1:1)*(up_-.03*sh_)+(who=='b'?-P.r:P.r)*1,ay:.5+.0}),0)};
  if(win=='b'){D('b',wb,1,B);D('a',wa,-1,A)}else{D('a',wa,-1,A);D('b',wb,1,B)}
  if(u>T0&&u<T0+.35)for(let i=0;i<9;i++){const a=i*.698,r=70+(u-T0)*420;pen([[960+Math.cos(a)*r,560+Math.sin(a)*r*.8],[960+Math.cos(a)*(r+60),560+Math.sin(a)*(r+60)*.8]],12,YE,1,40+i)}
  if(u>T&&u<T+.5)for(let i=0;i<7;i++){const a=i*.9;puff(X+Math.cos(a)*(80+(u-T)*300),690+Math.sin(a)*40,34*(1-(u-T)*1.4),i+300)}
  if(o.f)o.f()},o)}
// 庭に そろった ようす
function atu(t,o={}){niwa(t,()=>{kiri(960,842,430);if(o.g)o.g();if(o.kuma!==0)kuma_(1430,912,400,{r:o.kr||0});fig(480,908,1.15,{m:'ok',...o.d})},{sc:0,...o.n})}
const ryou=(x,y,k,d,f)=>{fig(x,y,k,{aL:1.75,aR:1.75,...d});};
const nedo=(t,f)=>heya(t,f,{yo:1});
const KEY={
 // ---- 先出し ----
 o0(t){const u=Z('o0'),q=pr(u,.5,3.4);mori(t,()=>{const x=mix(-500,1240,eio(q)),y=440+Math.sin(u*3)*20;fade(.22,()=>{c.fillStyle='#142010';c.beginPath();c.ellipse(mix(-300,1200,eio(q)),900,300,30,0,0,7);c.fill()});fig(520,908,1.1,{m:u<1.3?'ok':'wow',aL:u<1.3?.2:2.2,aR:u<1.3?.2:2.2});tonbo(x+60,y-120,600,1.2+Math.sin(u*2)*.06,u)},{sc:u*20})},
 o1(t){sk(t,'o1',{m:'wow'})},
 o2(t){ck(t,'cream',()=>{const q=pr(t,v_('o2'),v_('o2')+.5);bonbe(1420,560,1.5*back(q),.06);bub(1130,260,620,560,Math.round(16*q),t)},640,500,1.1)},
 ttl(t){const u=Z('ttl');uchu(t);tikyu(960,1050,560,eio(pr(u,.4,2)));[...'酸素を'].forEach((q,i)=>at(500+i*250,230,back(pr(u,.1+i*.1,.34+i*.1)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*8,230,'#fff',{f:DG,sw:46,st:'#15131c'})},(hash(i+5)-.5)*.1));at(960,540,back(pr(u,.8,1.05)),()=>{sh(24,12,.5);tx('2倍に',0,0,290,YE,{f:DG,sw:46,st:'#15131c'})},-.03);tonbo(1560,330,520,.5+Math.sin(u*2)*.08,u);bub(120,260,420,560,12,t,{r:15})},
 // ---- 1. すもう ----
 a0(t){const u=Z('a0');if(u<1.8){const v=u;atu(t,{g:()=>{kab(850,850,150);kab(1060,850,205,{B:1,fl:1})},d:{aL:.9+Math.sin(v*9)*.3,aR:.9-Math.sin(v*9)*.3}})}else{siai(t,u-1.8,{wa:420,wb:640,T:3.2,win:'b'});}wipe(t,s_('a0')+1.8,'kraft',.4)},
 a1(t){sk(t,'a1',{m:'angry'})},
 a2(t){const u=Z('a2'),dn=eio(pr(u,.6,1.0))*(1-eio(pr(u,1.7,2.3)));atu(t,{kr:Math.sin(u*5)*.03,g:()=>{kab(1010,850,205,{B:1,fl:1})},d:{m:'worry',lean:.0,aL:.3,aR:1.15}});const[a,b]=handR(480,908,1.15,1.15);const w=pr(u,.5,2.3);if(w<.5)kab(690,900,150,{r:Math.PI+Math.sin(u*12)*.06,ay:.5});else kab(mix(690,a+30,eio((w-.5)*2)),mix(900,b-6,eio((w-.5)*2)),150,{r:Math.PI*(1-eio((w-.5)*2)),ay:.5});},
 a3(t){up(t,'a3','kraft',{m:'flat'})},
 a4(t){sk(t,'a4',{m:'wow',aL:.3,aR:2.4},()=>{const[a,b]=handR(960,1300,2.7,2.4);kab(a+30,b+10+Math.sin(t*20)*5,330)})},
 a5(t){ck(t,'cream',()=>kab(1440,640,420),640,500,1.1)},
 a6(t){bg('cream');clerkS(330,330,.62);const w=1040,x=1230,y=760,h=w*358/752,x0=x-w/2,y0=y-h*.96;kab(x,y,w,{st:1});const q=pr(t,v_('a6')+1.2,v_('a6')+2.4);for(let i=0;i<5;i++)if(q>i/5){const X=x0+w*(.155+i*.062),Y=y0+h*(.735+[.0,.012,.012,.006,-.008][i]);paper(()=>c.arc(X,Y,11,0,7),'#1b0f0a',6);const f=(t*1.1+i*.23)%1;tubu(X-10+Math.sin(i)*20,mix(Y+150,Y+22,f),8)}cardN(1210,200,back(q),'小さい 穴',{z:84,col:RE})},
 a6a(t){bg('navy');clerkS(330,330,.62);const k='a6a',a=eio(pr(t,v_(k)+.1,v_(k)+.6)),b=eio(pr(t,v_(k)+1.4,v_(k)+2.2)),Y=800;line([[640,Y],[1820,Y]],12,'#faf7ee');for(const[x,h,q,s,col]of[[930,330,a,'今','#6bb8e6'],[1450,495,b,'3億年前','#f2b51f']]){if(q>0){paper(()=>c.rect(x-130,Y-h*q,260,h*q),col,12);c.save();c.beginPath();c.rect(x-130,Y-h*q,260,h*q);c.clip();bub(x-110,Y-h+20,220,h-30,s=='今'?8:12,t,{s:x,r:12,col:'#fff'});c.restore()}cardN(x,880,q,s,{z:62})}cardN(1190,250,back(pr(t,v_(k)+2.9,v_(k)+3.15)),'約1.5倍',{z:104,col:RE})},
 a7(t){const u=Z('a7'),k='a7';bg('kraft');clerkS(330,330,.62);const q=back(pr(t,v_(k)-.1,v_(k)+.2));c.save();tonbo(1240,480,900*q,0,u);c.restore();const Y=870;line([[790,Y],[1690,Y]],10,INK);for(const X of[790,1690])line([[X,Y-26],[X,Y+26]],10,INK);cardN(1240,Y,back(pr(t,v_(k)+.4,v_(k)+.65)),'70cm',{z:110,col:RE})},
 a8(t){sk(t,'a8',{m:'wow',aL:1.75,aR:1.75})},
 a8a(t){const u=Z('a8a'),k='a8a';bg('navy');clerkS(330,330,.62);const q=eio(pr(t,v_(k)+.3,v_(k)+3.2));at(1240,520,1,()=>{fade(.95,()=>tonbo(0,0,1050,0,u*.2));});
  for(let i=0;i<30;i++){const e=i%2?1:-1,f=(t*.45+hash(i))%1,yy=300+hash(i+9)*420,x0=1240+e*430,x1=1240+e*mix(300,6,q);if(f<.96)tubu(mix(x0,x1,f),yy+Math.sin(f*6+i)*16,11)}
  cardN(1240,860,back(pr(t,e_(k)-1.5,e_(k)-1.25)),'と いわれて きました',{z:70})},
 a9(t){sk(t,'a9',{m:'ok',aL:2.6,aR:2.6},()=>{at(330,360,1.5*back(pr(t,v_('a9')+.3,v_('a9')+.55)),()=>{tubu(-70,0,44);tubu(110,60,44)})})},
 a10(t){ck(t,'kraft')},
 a11(t){const u=Z('a11');uchu(t);const q=eio(pr(u,1.6,6.2));tikyu(1130,560,350,q);const a=Math.sin(u*2.4)*.05;fieldS(360,560,.62);bonbe(630,600,.9,1.25+a);if(u>1.2)for(let i=0;i<34;i++){const f=(u*.55+i/34)%1;if(u-1.2<f*1.8)continue;const an=(hash(i)-.5)*1.5,x1=1130+Math.cos(Math.PI+an)*mix(400,360,hash(i+5)),y1=560+Math.sin(Math.PI+an)*400;tubu(mix(790,x1,f),mix(545,y1,f)-Math.sin(f*Math.PI)*70,mix(9,15,f))}if(q>.1)for(let i=0;i<40*q;i++){const an=i*2.4+u*.12;tubu(1130+Math.cos(an)*(378+hash(i)*34),560+Math.sin(an)*(378+hash(i)*34),9)}},
 a12(t){uchu(t);tikyu(1420,560,300,1);for(let i=0;i<40;i++){const an=i*2.4+t*.12;tubu(1420+Math.cos(an)*(325+hash(i)*30),560+Math.sin(an)*(325+hash(i)*30),8)}fieldS(560,480,1.05)},
 a13(t){bg('cream');clerkS(330,330,.62);const k='a13',q=pr(t,v_(k)+3.1,v_(k)+4.0),n=21+Math.round(14*q),X=650,Y=130;c.save();sh(18,9,.35);c.fillStyle='#fdfbf4';c.fillRect(X-30,Y-30,760,760);c.restore();for(let i=0;i<100;i++){const x=X+35+(i%10)*70,y=Y+35+Math.floor(i/10)*70,on=i<n,new_=i>=21&&on;c.fillStyle=on?'#4aa8e8':'#e2dccb';c.beginPath();c.arc(x,y,on?26:20,0,7);c.fill();if(new_){c.strokeStyle='#1f6fb0';c.lineWidth=5;c.stroke()}}cardN(1610,340,back(pr(t,v_(k)+.6,v_(k)+.85)),'21%',{z:92});cardN(1610,560,back(q),'35%',{z:120,col:RE})},
 a14(t){up(t,'a14','kraft',{m:'ok'},()=>0)},
 a15(t){const u=Z('a15');cam(960,mix(560,700,eio(pr(u,.4,1.6))),mix(1,1.55,eio(pr(u,.4,1.6))),()=>niwa(t,()=>{kiri(960,842,430);kab(960,850,150);fig(620,908,1.1,{m:u<2.2?'ok':'flat',lean:.10*eio(pr(u,.6,1.4)),aL:.2,aR:.2})}))},
 a16(t){bg('cream');clerkS(520,480,1.05);kab(1390,640,440);line([[1170,720],[1610,720]],10,INK);for(const X of[1170,1610])line([[X,696],[X,744]],10,INK);cardN(1390,800,back(pr(t,v_('a16'),v_('a16')+.25)),'8cm',{z:92,col:RE})},
 // ---- 2. げんき ----
 b0(t){const u=Z('b0');niwa(t,()=>{const x=mix(300,1250,eio(pr(u,0,4.8)));kuma_(mix(-420,-520,0)+u*120,912,360,{r:Math.sin(u*9)*.05,wk:Math.sin(u*9),aL:.42+Math.sin(u*9)*.4,aR:.42-Math.sin(u*9)*.4});for(let i=0;i<3;i++)line([[x-150-i*40,560+i*90],[x-300-i*30,560+i*90]],10,'rgba(255,255,255,.8)');fig(x,908+hop(u,13)*2.6,1.2,{m:'ok',...wk(u,13),lean:.13,aL:.9+Math.sin(u*13)*.8,aR:.9-Math.sin(u*13)*.8})},{sc:u*620})},
 b1(t){sk(t,'b1',{m:'ok'})},
 b2(t){bg('cream');clerkS(330,330,.62);const k='b2',f=(t*.55)%1;for(const[x,n,s,q]of[[900,8,'いつも',1],[1500,16,'今',1]]){fig(x,1010,1.45,{m:'ok',aL:.2,aR:.2});for(let i=0;i<n;i++){const w=(f+hash(i+x))%1,a=(hash(i*3+x)-.5)*1.7+(i%2?Math.PI:0),r=mix(330,50,w);fade(Math.min(1,(1-w)*4),()=>tubu(x+Math.cos(a)*r*.86,556+Math.sin(a)*r*.8,11))}}rim('kraft',925);cardN(900,250,1,'いつも',{z:66});cardN(1500,250,back(pr(t,v_(k)+1.0,v_(k)+1.25)),'約2倍',{z:104,col:RE})},
 b3(t){const u=Z('b3'),p=eio(pr(u,.1,6.6));const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,lerpC('#5fa8dc','#1f4f96',p));g.addColorStop(1,lerpC('#cfe8f6','#9cc8ea',p));c.fillStyle=g;c.fillRect(0,0,W,H);const sc=u*760;for(const[v,col,A]of[[.15,'#a9bdd6',150],[.4,'#8ea6c2',110]])paper(()=>{c.moveTo(-80,1150);for(let i=0;i<=24;i++){const x=-80+i*90,w=x+sc*v;c.lineTo(x,(v<.3?560:690)-A*Math.abs(Math.sin(w*.0031))-A*.5*Math.abs(Math.sin(w*.0083+1))+p*160)}c.lineTo(2100,1150);c.closePath()},col,10);for(let i=0;i<6;i++){const x=((i*420-sc*.6)%2520+2520)%2520-300;puff(x,mix(180,760,p)+hash(i)*160,100+hash(i+3)*40,20+i)}
  const G=x=>870-(x-960)*.30;paper(()=>{c.moveTo(-60,1300);c.lineTo(-60,G(-60)+8);for(let i=0;i<=30;i++){const x=-60+i*70;c.lineTo(x,G(x)+hash(i+Math.floor(sc/70))*16+8)}c.lineTo(2060,1300);c.closePath()},lerpC('#7fa05e','#f7fbff',pr(p,.35,.6)),14);for(let i=0;i<8;i++){const x=((i*310-sc)%2480+2480)%2480-260;if(p<.40)at(x,G(x)+8,1,()=>{line([[0,0],[0,-90]],20,'#faf7ee');line([[0,0],[0,-90]],11,'#8a6642');disc(0,-130,58,'#6fa45c',9)});else iwa_(x,G(x)+22,90+hash(i)*60,i)}
  const x=880;fig(x,G(x)+16+hop(u,13)*2.4,1.15,{m:'ok',...wk(u,13),lean:.02,aL:1.0+Math.sin(u*13)*.8,aR:1.0-Math.sin(u*13)*.8});for(let i=0;i<3;i++)line([[x-170-i*30,640+i*80],[x-320-i*30,685+i*80]],10,'rgba(255,255,255,.8)')},
 b4(t){yama(t,()=>fig(860,900,1.3,{m:'ok',aL:.3,aR:.3}))},
 b5(t){yama(t,()=>{fig(960,900,1.15,{m:'flat',aL:.2,aR:.2})});clerkS(430,460,.95);},
 b6(t){sk(t,'b6',{m:'ok',aL:2.0,aR:2.0},()=>{bub(120,160,420,560,8,t,{r:18});bub(1380,160,420,560,8,t,{r:18,s:9})})},
 b7(t){bg('cream');clerkS(330,330,.62);const k='b7',Y=830,q=back(pr(t,v_(k)+1.3,v_(k)+1.6));const yk=(x,w,h,s)=>{paper(()=>{c.moveTo(x-w/2,Y);c.lineTo(x-w*.16,Y-h*.72);c.lineTo(x,Y-h);c.lineTo(x+w*.18,Y-h*.66);c.lineTo(x+w/2,Y);c.closePath()},'#7f94b2',12);c.fillStyle='#fff';c.beginPath();c.moveTo(x-w*.16,Y-h*.72);c.lineTo(x,Y-h);c.lineTo(x+w*.18,Y-h*.66);c.lineTo(x+w*.08,Y-h*.60);c.lineTo(x+w*.01,Y-h*.70);c.lineTo(x-w*.08,Y-h*.60);c.closePath();c.fill()};yk(960,620,560);at(960,Y-548,.36,()=>fig(0,0,1,{m:'ok'}));const f=IM.fuji,fw=640*q,fh=fw*f.height/f.width;if(q>0){spr('fuji',1540,Y,fw,{id:92,s:0});at(1540,Y-fh+16,.36,()=>fig(0,0,1,{m:'ok'}))}line([[640,Y],[1880,Y]],10,INK);cardN(960,Y+62,1,'酸素2倍の エベレスト',{z:48});cardN(1540,Y+62,q,'今の 富士山',{z:48});tx('=',1250,620,150,RE,{f:DG});},
 b8(t){yama(t,()=>{const j=Math.sin(t*50)*5;fig(860+j,900,1.3,{m:'worry',aL:-.35,aR:-.35});shiver(860,900,1.3)});for(let i=0;i<20;i++){const w=(t*.8+hash(i+60))%1;c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(w*2100-80,hash(i+44)*900+w*90,7+hash(i+8)*6,0,7);c.fill()}},
 b9(t){bg('navy');clerkS(560,480,1.05);at(1290,520,1.5,()=>{thermoM(0,0,1,mix(.65,.14,eio(pr(t,v_('b9')-.1,v_('b9')+.7))))});cardN(1610,700,back(pr(t,v_('b9')+.5,v_('b9')+.75)),'約−20度',{z:104,col:'#2f6fb8'})},
 b10(t){const u=Z('b10'),f=pr(u,.9,4.5),x=mix(560,1590,f),y=600-190*Math.sin(Math.min(1,f*1.25)*Math.PI*.62)+290*f*f+Math.sin(u*4)*10;niwa(t,()=>{line([[1480,905],[1480,780]],12,'#faf7ee');line([[1480,905],[1480,780]],7,'#8a6642');paper(()=>{c.moveTo(1484,782);c.lineTo(1570,805);c.lineTo(1484,832);c.closePath()},'#9aa4ae',7);fig(400,908,1.2,{m:u<4?'ok':'wow',aL:.3,aR:u<.9?mix(1.9,2.6,pr(u,.2,.7)):1.4});if(u<.9){const[a,b]=handR(400,908,1.2,mix(1.9,2.6,pr(u,.2,.7)));kamiH(a+20,b-10,1,-.2)}else kamiH(x,y,1,mix(-.35,.16,f)+Math.sin(u*4)*.05)})},
 b11(t){up(t,'b11','kraft',{m:'ok'})},
 b12(t){bg('cream');clerkS(330,330,.62);const k='b12',a=eio(pr(t,v_(k)+.2,v_(k)+1.2)),b=eio(pr(t,v_(k)+1.6,v_(k)+3.0));for(const[y,L,q,s,col]of[[470,800,a,'いつも','#9aa4ae'],[720,880,b,'今','#4aa8e8']]){cardN(760,y-112,1,s,{z:52});c.save();c.setLineDash([26,18]);line([[700,y],[700+L*q,y]],10,col);c.restore();kamiH(700+L*q,y,.95)}line([[1500,400],[1500,790]],6,INK);cardN(1690,570,back(pr(t,v_(k)+2.6,v_(k)+2.85)),'+1割',{z:84,col:RE})},
 b13(t){up(t,'b13','kraft',{m:'flat'})},
 b14(t){const u=Z('b14');heya(t,()=>{tuk(1140,690,900,215);bati(1140,694,1.35,u,h=>{if(!h)return;for(let i=0;i<2;i++){const a=u*(4.2+i)+i*3,x=Math.cos(a)*105,y=-110+Math.sin(a*2)*34;at(x,y,1,()=>{c.scale(-Math.sin(a)>0?1:-1,1);c.rotate(.35);const m=IM.kingyo;c.drawImage(m,-52,-48,104,104*m.height/m.width)})}for(let i=0;i<10;i++){const w=(u*.6+hash(i))%1;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.beginPath();c.arc(-120+hash(i+4)*240,-w*180,5+hash(i)*5,0,7);c.stroke()}});if(Math.sin(u*3.1)>.86)for(let i=0;i<5;i++)disc(1090+i*24,330-hash(i)*50,8,'#7cc4e4',4);fig(420,908,1.3,{m:'ok',aL:.2,aR:.2,lean:.05})})},
 b15(t){sk(t,'b15',{m:'ok'})},
 b16(t){bg('cream');clerkS(330,330,.62);const k='b16',q=back(pr(t,v_(k)+1.5,v_(k)+1.75));for(const[x,n,s,z,col,w]of[[900,8,'いつも',60,INK,1],[1500,16,'約2倍',84,RE,q]]){at(x,790,1,()=>bati(0,0,1.25,t,h=>{if(h)for(let i=0;i<n;i++)tubu(-170+(i%4)*112+(Math.floor(i/4)%2)*20,-160+Math.floor(i/4)*(n>8?40:80)+Math.sin(t*2+i)*6,11,'#fff')}));cardN(x,330,w,s,{z,col})}},
 b17(t){const u=Z('b17');niwa(t,()=>{const J=(i,v=6)=>-Math.abs(Math.sin(u*v+i))*44;spr('inuS',300,905+J(1),200,{id:3});spr('nekoT',560,905+J(2),200,{id:4});kuma_(1520,908+J(3,5),400);spr('pengK',1240,905+J(4),190,{id:6});kiri(1790,842,250);kab(1790,850,110);fig(900,908+J(0),1.2,{m:'ok',aL:2.2,aR:2.2})})},
 // ---- 3. ひ ----
 c0(t){const u=Z('c0'),b=pr(u,2.5,3.6);niwa(t,()=>{const H_=u<2.3?.45+.1*Math.sin(u*9):mix(.5,1.35,out(pr(u,2.3,3.0)))*(u>4.2?1:1);sitirin(1060,905,1.25,u,{hi:H_,m:b<.2?'morokA':b<.6?'morokB':'morokC',col:u>2.3});kuma_(1600,912,380);fig(mix(660,560,eio(pr(u,2.4,2.8))),908,1.2,{m:u<2.4?'ok':'wow',aL:.3,aR:u<2.4?1.0+Math.sin(u*10)*.25:1.7});if(u<2.4){const[a,d]=handR(660,908,1.2,1.0+Math.sin(u*10)*.25);utiwa(a+16,d-10,.8,.4+Math.sin(u*10)*.4)}else utiwa(730,880,.8,1.4);if(b>.3)for(let i=0;i<7;i++){const w=(u*.5+i/7)%1;moku(1060+Math.sin(w*6+i)*40,300-w*300,50+w*70,'#5a5458',(1-w)*.7)}})},
 c1(t){sk(t,'c1',{m:'wow',aL:.4,aR:2.3},()=>{const[a,b]=handR(960,1300,2.7,2.3);if(shout.m[TM.id.c1]==1)0;morok(1430,300+Math.sin(t*22)*5,'morokC',360,-.5);for(let i=0;i<5;i++){const w=(t*.5+i/5)%1;moku(1450+Math.sin(w*6+i)*30,230-w*200,30+w*40,'#5a5458',(1-w)*.7)}})},
 c2(t){bg('navy');clerkS(330,330,.62);const k='c2',q=back(pr(t,v_(k)+1.1,v_(k)+1.4));glow(1500,600,560*q,.5,'255,150,60');for(const[x,h,s,o,z]of[[930,.75,'いつも',0,60],[1500,1.75*q,'酸素が 多い',1,60]]){if(h>0)hi(x,800,h,o?t*1.6:t,o);line([[x-150,806],[x+150,806]],34,'#faf7ee');line([[x-150,806],[x+150,806]],22,'#7a5233');cardN(x,895,o?q:1,s,{z})}},
 c3(t){const u=Z('c3'),h=u<2.8?1.2+.12*Math.sin(u*8):1.2*(1-pr(u,2.8,3.05)),L_=eio(pr(u,2.1,2.9));niwa(t,()=>{sitirin(960,905,1.25,u,{hi:h,m:'morokC',col:1,off:u>2.8});if(u>1.6)at(mix(1500,960,L_),mix(520,560,L_)-Math.sin(L_*Math.PI)*150,1,()=>futa(0,90,1.25));if(u>2.9)for(let i=0;i<8;i++){const w=pr(u,2.9+i*.05,4.6);if(w>0&&w<1)moku(960+(i-3.5)*50*(1+w),600-w*330-hash(i)*60,46+w*60,'#8a8488',(1-w)*.8)}kuma_(1640,912,380);fig(430,908,1.2,{m:u<2.8?'wow':'ok',aL:u<2.8?1.6:.3,aR:u<2.8?1.6:.3})},{});if(u>1.5&&u<4.8)clerkS(mix(2300,1640,out(pr(u,1.4,2.0))),290,.58)},
 c3a(t){up(t,'c3a','kraft',{m:'flat'})},
 c4(t){ck(t,'cream',()=>{hi(1400,680,1.25,t);const q=back(pr(t,v_('c4')+.5,v_('c4')+.75));if(q>0)at(1400,530,q,()=>{for(const[w,col]of[[60,'#faf7ee'],[38,RE]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.arc(0,0,250,0,7);c.stroke();line([[-172,-172],[172,172]],w,col)}})},600,500,1.1)},
 c5(t){sk(t,'c5',{m:'wow',aL:2.0,aR:2.0},()=>at(1480,250,1,()=>{note_(0,0);morok(0,0,'morokB',270,-.15);steam(-10,-60,.7,t,2)}))},
 c6(t){ck(t,'cream',()=>{spr('plate',1420,830,520,{id:12});morok(1420,570,'morokA',430,-.12)},620,500,1.1)},
 c7(t){const u=Z('c7');cam(960,560,1.12,()=>niwa(t,()=>{kuma_(1420,912,400);const b=1-Math.abs(Math.sin(pr(u,.7,1.5)*Math.PI)),eat=eio(pr(u,.4,.9))*(1-eio(pr(u,1.9,2.4)));const Y=mix(770,552,eat)+(eat>.9?Math.sin(u*9)*5:0);kutimoro(760,Y,'morokA',u,u<2.3?'ok':'flat')}))},
 c8(t){up(t,'c8','kraft',{m:'flat'},()=>0)},
 c9(t){const u=Z('c9'),q=pr(u,.9,3.4);niwa(t,()=>{spr('house',1520,850,520,{id:77});chari(960,908,1.15,q);if(u<3.7)for(let i=0;i<16;i++){const w=(u*.6+hash(i))%1;tubu(960+(hash(i+3)-.5)*mix(900,360,w),mix(420,760,w)+hash(i+7)*60,11)}fig(430,908,1.2,{m:u<2.4?'ok':'worry',aL:.2,aR:.2})})},
 c10(t){sk(t,'c10',{m:'wow',aL:2.0,aR:2.0})},
 c11(t){bg('cream');clerkS(330,330,.62);const k='c11',q=eio(pr(t,v_(k)+.4,v_(k)+2.8));paper(()=>c.roundRect(780,560,900,200,26),'#aab4bd',14);c.save();c.beginPath();c.roundRect(780,560,900,200,26);c.clip();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(780,580,900,24);for(let i=0;i<70;i++){const w=cl(q*1.6-hash(i)*.7);if(w>0){c.fillStyle=['#a8562a','#c07038','#8a4520'][i%3];c.beginPath();c.ellipse(800+hash(i+5)*860,565+hash(i+9)*190,mix(0,64,w),mix(0,34,w),0,0,7);c.fill()}}c.restore();for(let i=0;i<14;i++){const w=(t*.55+hash(i))%1;tubu(830+hash(i+3)*800,mix(180,556,w),17)}cardN(1230,850,1,'鉄',{z:76})},
 c12(t){const u=Z('c12');bg('kraft');const q=mix(.6,1,eio(pr(u,.1,.9)));at(1240,520,1,()=>{spr('ringoH',0,300,640,{id:31});fade(q,()=>spr('ringoB',0,300,640,{id:31,s:0}))});fig(470,1090,1.75,{m:'flat',aL:.2,aR:.2});rim('navy',925)},
 c13(t){ck(t,'cream',()=>{spr('ringoB',1420,740,430,{id:31});for(let i=0;i<9;i++){const a=i*.7+t*.8;tubu(1420+Math.cos(a)*300,560+Math.sin(a)*250,17)}},640,500,1.1)},
 c14(t){up(t,'c14','kraft',{m:'flat'},()=>{for(let i=0;i<8;i++){const x=180+(i%4)*110+(i>3?1130:0),y=300+Math.floor(i%4/2)*200+Math.abs(Math.sin(t*9+i))*-26;hatara(x,y,1.05,t,i)}})},
 // ---- 4. カブトは？ ----
 d0(t){const u=Z('d0');heya(t,()=>{tuk(1120,690,860,215);kago(1120,692,1.25,()=>kab(mix(-40,40,.5+.5*Math.sin(u*.9)),-32,112));fig(520,908,1.3,{m:'flat',aL:.2,aR:.2,lean:.10});at(1660,250,1,()=>{disc(0,0,110,'#fff',14);line([[0,0],[Math.sin(u*5)*74,-Math.cos(u*5)*74]],9,INK);line([[0,0],[Math.sin(u*.42)*50,-Math.cos(u*.42)*50]],13,INK)})})},
 d1(t){up(t,'d1','kraft',{m:'worry'})},
 d2(t){ck(t,'cream',()=>{kab(1400,640,400);line([[1200,720],[1600,720]],10,INK);for(const X of[1200,1600])line([[X,696],[X,744]],10,INK);const w=(t*1.1)%1;for(const e of[-1,1])at(1400+e*300,720,1,()=>{line([[-26,-26],[26,26]],14,RE);line([[26,-26],[-26,26]],14,RE)})},600,500,1.08)},
 d3(t){sk(t,'d3',{m:'wow',aL:1.0,aR:1.0})},
 d4(t){up(t,'d4','kraft',{m:'ok'},()=>0)},
 d5(t){bg('cream');clerkS(330,300,.56);const k='d5',q=t-v_(k);for(let i=0;i<5;i++){const x=500+i*300-Math.max(0,q-2.6)*150,p=back(pr(t,v_(k)+.05+i*.42,v_(k)+.3+i*.42));kab(x+60,560,190*p,{fl:0});if(p>0){spr('youT',x+60,820,130*p,{id:30+i});arrow([x+60,590],[x+60,690],12,'#8a8272',p,200+i);if(i<9)arrow([x+130,740],[x+290,570],12,RE,pr(t,v_(k)+.3+i*.42,v_(k)+.45+i*.42),220+i)}}},
 d6(t){up(t,'d6','kraft',{m:'flat'})},
 d7(t){ck(t,'cream')},
 d8(t){sk(t,'d8',{m:'angry'})},
 d9(t){bg('navy');fieldS(640,480,1.1);const w=Math.floor(t*6)%3;for(let i=0;i<3;i++)fade(i<=w?1:.35,()=>at(1250+i*190,540,1.15,()=>paper(()=>{c.moveTo(-70,-90);c.lineTo(80,0);c.lineTo(-70,90);c.closePath()},YE,12)))},
 d10(t){haya(t,Z('d10'))},
 f13(t){bg('navy');fieldS(640,480,1.1);const w=Math.floor(t*6)%3;for(let i=0;i<3;i++)fade(i<=w?1:.35,()=>at(1630-i*190,540,1.15,()=>paper(()=>{c.moveTo(70,-90);c.lineTo(-80,0);c.lineTo(70,90);c.closePath()},YE,12)))},
 f14(t){haya(t,mix(9,.6,pr(Z('f14'),.1,3.3)))},
 // ---- 5. 10万年後 ----
 e0(t){const u=Z('e0');mori(t,()=>{const x=mix(420,860,eio(pr(u,.3,5)));kuma_(x-330+30,914,360,{r:Math.sin(u*4)*.03,...(u<5?{wk:Math.sin(u*8)}:{})});fig(x+90,908+(u<5?hop(u):0),1.15,{m:'ok',...(u<5?wk(u):{})});for(const[X,Y,k]of[[1500,820,.8],[1720,900,1.1]])sida(X,Y+60,k*1.6,X)},{sc:u*34})},
 e1(t){up(t,'e1','kraft',{m:'worry'},()=>{for(let i=0;i<6;i++){const w=(t*.6+i/6)%1;c.fillStyle='#7cc4e4';c.beginPath();c.ellipse(960+(i%2?1:-1)*(230+hash(i)*60),470+w*260,13,18,0,0,7);c.fill()}})},
 e2(t){mori(t,()=>0);clerkS(620,480,1.05);cardN(1370,480,back(pr(t,v_('e2'),v_('e2')+.25)),'10万年後',{z:120,col:RE})},
 e3(t){const u=Z('e3'),q=eio(pr(u,.7,3.2));mori(t,()=>{fig(700,908,1.15,{m:u<1.2?'ok':'wow',aL:.3,aR:.3});kuma_(360,914,360);fade(.28,()=>{c.fillStyle='#101808';c.beginPath();c.ellipse(mix(2300,980,q),905,300,34,0,0,7);c.fill()});tonbo(mix(2400,1130,q),mix(180,380,q)+Math.sin(u*4)*16,760,-1.15,u)},{sc:190})},
 e4(t){sk(t,'e4',{m:'wow'},()=>0)},
 e5(t){bg('cream');clerkS(300,300,.56);const k='e5',Y=905,K=1.75;fig(660,Y,K,{m:'wow',aL:.3,aR:.3});tonbo(1290,480,505,0,t);line([[1037,740],[1543,740]],10,INK);for(const X of[1037,1543])line([[X,714],[X,766]],10,INK);cardN(1290,850,back(pr(t,v_(k)+1.6,v_(k)+1.85)),'約70cm',{z:104,col:RE})},
 e5a(t){const u=Z('e5a'),on=u>.7,j=on?Math.sin(u*70)*5:0;mori(t,()=>{line([[1420,1000],[1400,-60]],210,'#faf7ee');line([[1420,1000],[1400,-60]],184,'#6a4e38');for(let j_=0;j_<10;j_++)line([[1330,j_*105],[1480,j_*105-40]],9,'rgba(30,18,8,.3)');at(1330+j,400,1,()=>{c.rotate(-1.15);spr('semi',0,170,640,{id:50})});if(on)for(let i=0;i<5;i++){const r=(u*1.6+i/5)%1;c.strokeStyle=`rgba(255,240,170,${.9*(1-r)})`;c.lineWidth=16;c.beginPath();c.arc(1260,430,220+r*1000,2.2,4.1);c.stroke()}fig(560,908,1.2,{m:on?'wow':'ok',aL:on?2.35:.2,aR:on?2.35:.2})},{sc:300})},
 e5b(t){sk(t,'e5b',{m:'angry',aL:2.35,aR:2.35},()=>0)},
 e5c(t){ck(t,'cream',()=>{spr('semi',1400,700,720,{id:50})},560,500,1.05)},
 e6(t){const u=Z('e6'),q=eio(pr(u,.8,3.7));mori(t,()=>{mul('#4a5a70',.55);fig(1180,908,1.2,{m:u<1.6?'ok':'worry',aL:.2,aR:.2});fade(.9,()=>at(mix(-300,520,q),mix(300,420,q)+Math.sin(u*9)*10,1,()=>{c.save();c.filter='brightness(.18)';const m=IM.kaA;c.drawImage(m,-300,-220,600,600*m.height/m.width);c.restore()}));for(let i=0;i<3;i++){const X=mix(-40,790,q)+i*46;c.strokeStyle='rgba(255,245,190,.75)';c.lineWidth=10;c.beginPath();c.arc(X-40,400,60+i*36,-.6,.6);c.stroke()}},{sc:380})},
 e7(t){up(t,'e7','navy',{m:'worry'})},
 e8(t){bg('cream');clerkS(300,300,.56);const k='e8';for(const[y,A,L,v,w,s]of[[330,34,56,26,250,'小さい 羽'],[690,86,300,9,520,'大きい 羽']]){at(700,y,1,()=>{c.save();c.translate(w*.42,0);c.rotate(.1+(w<300?Math.sin(t*60)*.3:-.06+Math.sin(t*7)*.14));sh(8,6,.25);const m=IM.haneA;c.drawImage(m,-w*.95,-w*.2,w,w*m.height/m.width);c.restore()});line(wavy(1040,1820,y,A,L,t,v),14,w<300?'#4a78c8':RE);cardN(700,y+(w<300?130:190),1,s,{z:50})}},
 e9(t){up(t,'e9','navy',{m:'ok'})},
 e10(t){ck(t,'navy',()=>{const q=back(pr(t,v_('e10')+.05,v_('e10')+.3));glow(1420,520,560,.4,'255,240,200');spr('kaA',1420,820,680*q,{id:51})},560,500,1.05)},
 e11(t){sk(t,'e11',{m:'wow'})},
 e12(t){const u=Z('e12');mori(t,()=>{const x=1230+Math.sin(u*2)*40;at(520+Math.sin(u*3)*70,470+Math.sin(u*7)*34,1,()=>{c.save();sh(18,10,.4);const m=IM.kaA;c.rotate(.12);c.drawImage(m,-300,-220,600,600*m.height/m.width);c.restore();for(const e of[0,1])fade(.45,()=>{c.save();c.translate(20,-150);c.rotate(-.5-e*.5+Math.sin(u*40)*.5);const h=IM.haneA;c.drawImage(h,-330,-40,340,340*h.height/h.width);c.restore()})});for(let i=0;i<3;i++)line([[x-170-i*30,600+i*90],[x-300-i*30,600+i*90]],10,'rgba(255,255,255,.8)');fig(x,908+hop(u,15)*2.4,1.2,{m:'wow',...wk(u,15),lean:.14,aL:2.4+Math.sin(u*15)*.2,aR:2.4-Math.sin(u*15)*.2})},{sc:u*700})},
 e13(t){const u=Z('e13');mori(t,()=>{mul('#5a6a80',.5);goki(1440,640,1.5,u);fig(560,908,1.3,{m:'worry',aL:.2,aR:.9})},{sc:120})},
 e14(t){mori(t,()=>{mul('#5a6a80',.5);goki(1470,640,1.5,t)},{sc:120});clerkS(560,480,1.0)},
 e15(t){sk(t,'e15',{m:'angry',aL:2.0,aR:2.0})},
 e16(t){const u=Z('e16'),q=eio(pr(u,2.4,5.6)),s=u>1&&u<5.6?Math.sin(u*9)*Math.max(0,Math.sin(u*4.5))*9:0;at(0,s,1,()=>mori(t,()=>{const w=pr(u,1,2.4);kab(mix(2250,1290,q),906+Math.sin(u*8)*3*(q<1?1:0),330,{fl:1});for(const[X,k,i]of[[1720,1.7,1],[1880,2.0,2],[1560,1.3,3]])at(X,1010,1,()=>{c.rotate(Math.sin(u*14+i)*.07*w*(1-pr(u,5.2,5.8)));sida(0,0,k*1.3,i)});fig(500,908,1.3,{m:u<1.2?'ok':'wow',aL:.3,aR:.3})},{sc:260}));glow(1290,700,620*pr(u,5.2,5.8),.5,'255,235,160')},
 e17(t){sk(t,'e17',{m:'wow'})},
 e18(t){bg('cream');clerkS(300,300,.56);const k='e18',q=back(pr(t,v_(k)+.05,v_(k)+.35));kab(620,760,150);kab(1330,760,600*q);const L=(x,w,s,p)=>{line([[x-w/2,800],[x+w/2,800]],9,INK);for(const e of[-1,1])line([[x+e*w/2,780],[x+e*w/2,820]],9,INK);cardN(x,866,p,s,{z:58})};L(620,150,'8cm',1);L(1330,600*q,'約30cm',q);cardN(1330,250,back(pr(t,v_(k)+3.6,v_(k)+3.85)),'重さ 約60倍',{z:104,col:RE})},
 e19(t){const u=Z('e19'),q=eio(pr(u,.7,1.7)),dn=Math.sin(pr(u,.1,.8)*Math.PI),sh_=u>.7&&u<1.9?Math.sin(u*40)*3:0;mori(t,()=>{const x=960,y=mix(908,760,q)+sh_;fig(x,908,1.45,{m:u<1.9?'angry':'ok',aL:-.05,aR:-.05,noA:1});kab(x,y+4,310);for(const e of[-1,1])ude(x,908,1.45,e,x+e*110,y-14,.2)},{sc:260})},
 e20(t){up(t,'e20','kraft',{m:'ok'})},
 e21(t){const u=Z('e21'),q=eio(pr(u,.3,2.4)),b=eio(pr(u,1.2,3.8));mori(t,()=>{const P=[];for(let i=0;i<=14;i++){const s=i/14;P.push([1080+b*520*s*s,905-720*s*(1-.34*b*s)])}line(P,46,'#faf7ee');line(P,30,'#7a5a3a');for(let i=6;i<=14;i+=2){const[p,r]=P[i];for(const e of[-1,1]){at(p,r,1,()=>{c.rotate(e*(1.0)+b*.8);paper(()=>c.ellipse(0,-58,24,58,0,0,7),'#5f9450',7)})}}const i=Math.min(13,q*11.5),n=Math.floor(i),f=i-n,A=P[n],B=P[n+1],x=mix(A[0],B[0],f),y=mix(A[1],B[1],f),r=Math.atan2(B[1]-A[1],B[0]-A[0]);at(x,y,1,()=>{c.rotate(r);kab(0,6,330)});fig(520,908,1.3,{m:u<2?'ok':'wow',aL:.3,aR:.3})},{sc:330})},
 e22(t){sk(t,'e22',{m:'wow',aL:2.0,aR:2.0})},
 e23(t){ck(t,'cream',()=>{kab(1400,720,560)},560,500,1.05)},
 // ---- 6. しょうぶ ----
 f0a(t){const u=Z('f0a');mori(t,()=>{spr('baketu',1250,912,330,{id:66});c.fillStyle='#faf7ee';c.beginPath();c.ellipse(1240,634,122,26,0,0,7);c.fill();c.fillStyle='#c65bb0';c.beginPath();c.ellipse(1240,634,112,20+Math.sin(u*9)*1.5,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(1205,628,34,6,0,0,7);c.fill();at(1040,905,1,()=>{c.rotate(-.78+Math.sin(u*7)*.035);kab(40,-10,300)});fig(430,908,1.3,{m:'ok',aL:.2,aR:.2})},{sc:330})},
 f0b(t){up(t,'f0b','kraft',{m:'flat'})},
 f0c(t){bg('cream');clerkS(300,300,.56);const k='f0c';kab(640,640,150);jeri(640,840,.8);kab(1230,430,430);const n=Math.round(20*pr(t,v_(k)+1.2,v_(k)+2.8));for(let i=0;i<n;i++)jeri(960+(i%7)*122,630+Math.floor(i/7)*110,.72);cardN(640,250+0,0,'',{});cardN(1670,300,back(pr(t,v_(k)+2.7,v_(k)+2.95)),'約20倍',{z:88,col:RE})},
 f0d(t){sk(t,'f0d',{m:'wow',aL:2.4,aR:2.4},()=>0)},
 f0(t){const u=Z('f0');mori(t,()=>{kiri(1220,850,520);kuma_(1650,914,430);const x=mix(140,480,eio(pr(u,.2,3.4)));kab(x+260,906+Math.sin(u*9)*3,310);fig(x,908+(u<3.4?hop(u):0),1.25,{m:'ok',...(u<3.4?wk(u):{}),aL:.3,aR:.9})},{sc:90})},
 f1(t){sk(t,'f1',{m:'angry',aL:.3,aR:1.9})},
 f2(t){const u=Z('f2'),q=eio(pr(u,2.2,4.6));mori(t,()=>{kab(mix(1720,1250,q),912+Math.sin(u*9)*3*(q<1&&q>0?1:0),480,{B:1,fl:1});kuma_(1650,914,430,{r:Math.sin(u*2.4)*.02});kiri(790,860,400);kab(505,906,280);fig(230,908,1.25,{m:u<3?'angry':'wow',aL:.3,aR:.3})},{sc:90});if(u>2.2&&u<4.8)glow(1250,700,600,.35*Math.sin(pr(u,2.2,4.8)*Math.PI),'255,235,160')},
 f3(t){sk(t,'f3',{m:'wow'})},
 f4(t){ck(t,'navy',()=>{kab(1330,520,330);kab(1560,800,620,{B:1,fl:1});bub(1000,140,820,700,18,t)},520,490,1.02)},
 f5(t){const u=Z('f5');siai(t,u,{wa:640,wb:960,mo:1,T:4.7,win:'b',f:()=>0})},
 f6(t){up(t,'f6','navy',{m:'worry'})},
 f7(t){const u=Z('f7'),r=eio(pr(u,1.6,2.5));mori(t,()=>{kab(1060,820,430,{r:Math.PI*(1-r)+(r<.05?Math.sin(u*9)*.05:0),ay:.5});const a=.95+Math.sin(u*7)*.12*pr(u,3,3.3);fig(700,908,1.3,{m:u<2.6?'worry':'ok',aL:.2,aR:u<1.3?.2:u<2.6?1.2:a});},{sc:90});mul('#ffb37a',.38)},
 f8(t){up(t,'f8','navy',{m:'worry'},()=>0)},
 f9(t){ck(t,'cream',()=>{const a=Math.sin(t*2.4);at(1400,700,1,()=>{c.scale(1,1+a*.02);kab(0,0,620,{st:1})});for(let i=0;i<4;i++){const w=(t*.5+i/4)%1;tubu(1180+i*95,mix(860,716,w),12)}},540,490,1.02)},
 f10(t){up(t,'f10','navy',{m:'flat'},()=>0)},
 f11(t){const u=Z('f11'),q=pr(u,.4,5.4);mori(t,()=>{kab(mix(900,1720,eio(q)),906+Math.sin(u*8)*3,mix(310,250,q));for(const[X,k,i]of[[1700,1.7,1],[1880,2.0,2]])sida(X,1010,k*1.3,i);fig(500,908,1.3,{back:1,aL:.2,aR:2.3+Math.sin(u*7)*.3});kuma_(180,914,330)},{sc:90});mul('#ff9d62',.55)},
 f12(t){up(t,'f12','navy',{m:'ok',aL:.2,aR:.2},()=>0)},
 // ---- 7. もどる ----
 g0(t){const u=Z('g0'),x=mix(-150,760,eio(pr(u,.4,3)));heya(t,()=>{tuk(1330,690,640,215);kago(1330,692,1.15,()=>0);kuma_(x-420,914,380,{r:u<3?Math.sin(u*8)*.03:0,...(u<3?{wk:Math.sin(u*8)}:{})});fig(x,908+(u<3?hop(u):0),1.3,{m:'flat',...(u<3?wk(u):{})})},{yo:'#ffc890'})},
 g1(t){up(t,'g1','kraft',{m:'flat'})},
 g2(t){ck(t,'navy')},
 g3(t){bg('cream');clerkS(300,300,.56);tonbo(840,600,620,0,t);const q=back(pr(t,v_('g3')+2.4,v_('g3')+2.7));at(1580,560,1,()=>{tubu(-40,0,40);tubu(60,70,40);tubu(70,-60,40)});line([[1190,560],[1470,560]],10,INK);if(q>0)at(1330,530,q,()=>{disc(0,30,84,'#fff',12);big_('？',0,34,130,RE)});cardN(1330,850,q,'まだ わかりません',{z:72})},
 g4(t){up(t,'g4','kraft',{m:'wow'})},
 g5(t){bg('navy');clerkS(300,300,.56);const k='g5',q=back(pr(t,v_(k)+.2,v_(k)+.5));at(1220,520,q,()=>{for(const[r,x,y]of[[.05,14,12],[-.02,0,0]]){c.save();c.rotate(r);sh(20,10,.4);c.fillStyle='#fdfbf4';c.fillRect(-330+x,-400+y,660,800);c.restore()}c.save();c.rotate(-.02);tx('2026年の 研究',0,-330,62,INK,{f:DG});c.fillStyle='#e8eef4';c.fillRect(-280,-270,560,330);tonbo(0,-100,470,0,.2);for(let i=0;i<4;i++){c.fillStyle='#cfc8b8';c.fillRect(-280,100+i*42,i==3?330:560,16)}c.restore()});const w=back(pr(t,v_(k)+1.7,v_(k)+1.95));at(1220,850,w,()=>cardN(0,0,1,'ちがうかも',{z:112,col:RE}))},
 g6(t){sk(t,'g6',{m:'angry'},()=>cardN(330,220,back(pr(t,v_('g6'),v_('g6')+.25)),'10万年',{z:100,col:RE,r:-.08}))},
 g7(t){const u=Z('g7'),f=eio(pr(u,.35,.9));heya(t,()=>{tuk(1330,690,640,215);kago(1330,692,1.15,()=>0);kuma_(1080,914,360);at(mix(620,850,f),mix(908,870,f),1,()=>{c.rotate(-1.5*f);fig(0,f*30,1.3,{m:'flat',aL:mix(.3,1.4,f),aR:mix(.3,1.4,f)})})},{yo:'#ffc890'})},
 g8(t){up(t,'g8','kraft',{m:'worry'},()=>0)},
 g9(t){ck(t,'cream',()=>{const q=back(pr(t,v_('g9')-.05,v_('g9')+.2));c.save();c.beginPath();c.rect(1060,560,760,330);c.clip();c.fillStyle='#5b4030';c.beginPath();c.roundRect(1070,640,700,250,40);c.fill();for(let i=0;i<60;i++){c.fillStyle=i%2?'#7a5a42':'#3f2b20';c.beginPath();c.ellipse(1080+hash(i)*680,650+hash(i+7)*230,15,7,hash(i)*3,0,7);c.fill()}c.restore();spr('youT',1420,770,420*q,{id:30,r:Math.sin(t*4)*.05})},560,480,1.02)},
 g10(t){sk(t,'g10',{m:'wow',aL:1.75,aR:1.75})},
 g11(t){const u=Z('g11');heya(t,()=>{at(1050,345,.8,()=>{c.rotate(-2.0+Math.sin(u*6)*.05);hukuro()});kuma_(1350,900,760,{r:-.02+Math.sin(u*6)*.008,front:1,aL:2.4+Math.sin(u*6)*.05});tuk(900,690,760,215);kago(1020,692,1.35,()=>{for(let i=0;i<9;i++){const w=(u*1.1+i/9)%1;if(u>.8&&u<4.2){c.fillStyle=i%2?'#7a5a42':'#4a3224';c.beginPath();c.arc(-78+hash(i)*36,mix(-215,-90,w),7,0,7);c.fill()}}spr('youT',50,-34+0,170,{id:30,r:Math.sin(u*5)*.05,s:0})},{tuti:mix(70,118,pr(u,.8,4.2)),futa:0})});},
 g12(t){up(t,'g12','kraft',{m:'flat'})},
 g13(t){uchu(t);const u=Z('g13');tikyu(1440,560,300,1-eio(pr(u,.4,1.9)));for(let i=0;i<22;i++){const w=(u*.8+hash(i))%1,a=Math.PI+(hash(i+3)-.5)*1.6;tubu(mix(1440+Math.cos(a)*330,860,w),mix(560+Math.sin(a)*330,640,w),mix(13,6,w))}fieldS(540,470,1.0);bonbe(830,690,.8,1.3)},
 g14(t){const u=Z('g14');niwa(t,()=>{const h=.5+.06*Math.sin(u*9);if(u<2.6){sitirin(1000,905,1.25,u,{hi:h,m:u<1.2?'morokA':'morokB'});steam(1000,600,.7,t,1)}else{sitirin(1000,905,1.25,u,{hi:.3,m:'morokB'})}kuma_(1560,914,400);if(u>=2.8){const e=eio(pr(u,2.9,3.4)),Y=mix(770,552,e)+(u>3.5?Math.sin(u*9)*5:0);kutimoro(480,Y,'morokB',u)}else fig(480,908,1.2,{m:'ok',aL:.2,aR:.2})},{})},
 g15(t){up(t,'g15','kraft',{m:'ok',aL:.2,aR:.2},()=>{})},
 // ---- 8. つぎの 夏 ----
 h0(t){const u=Z('h0');heya(t,()=>{tuk(1000,690,760,215);kago(960,692,1.2,()=>{spr('youT',-20+Math.sin(u*2)*20,-30,170,{id:30,r:Math.sin(u*5)*.06,s:0})},{tuti:mix(60,116,pr(u,.8,4.4)),futa:0});paper(()=>c.rect(450,812,220,96),'#a8703c',10);const a=2.72+Math.sin(u*6)*.05;fig(560,814,1.35,{m:'ok',aL:.2,aR:a});const[x,y]=handR(560,814,1.35,a);at(x+66,y-8,1,()=>{c.rotate(.12+Math.sin(u*6)*.1);sukopu()});hand(x,y+4,24);for(let i=0;i<8;i++){const w=(u*1.2+i/8)%1;if(u>.8&&u<4.4){c.fillStyle=i%2?'#7a5a42':'#4a3224';c.beginPath();c.arc(x+176+hash(i)*30,mix(y+20,590,w*w),8,0,7);c.fill()}}})},
 h1(t){bg('kraft');fill('#5b4030');for(let i=0;i<150;i++){c.fillStyle=['#7a5a42','#3f2b20','#6b4a34'][i%3];c.beginPath();c.ellipse(hash(i)*W,hash(i+77)*H,34,15,hash(i)*3,0,7);c.fill()}spr('youT',960+Math.sin(t*3)*16,860,1000,{id:30,r:Math.sin(t*7)*.03});for(let i=0;i<5;i++){const w=(t*1.6+i/5)%1;c.fillStyle='#2f1f16';c.beginPath();c.ellipse(mix(300,520,w),mix(620+i*40,740,w),20*(1-w),10*(1-w),0,0,7);c.fill()}},
 h1a(t){bg('cream');clerkS(300,300,.56);const k='h1a',q=back(pr(t,v_(k)+1.0,v_(k)+1.3));for(const[y,a,b,s,z]of[[410,150,230,'すこし',1],[760,250,430,'たくさん',1]]){meshi(640,y,a>200?7:2);spr('youT',1080,y+a*.32,a,{id:30+a});arrow([800,y],[930,y],10,RE,1,210+a);arrow([1230,y],[1340,y],10,RE,q>0?1:0,211+a);kab(1560,y+b*.22,b*q)}},
 h1b(t){ck(t,'cream')},
 h1c(t){up(t,'h1c','kraft',{m:'flat'})},
 h2(t){const u=Z('h2'),p=Math.min(3.999,Math.max(0,(u-.3)/1.35)),n=Math.floor(p);const C_=[['#f0c890','leafO'],['#cfe0f2',0],['#f7d6e2',1],['#a8d8f0',2]][n];heya(t,()=>{paper(()=>c.rect(1390,110,400,360),C_[0],18);c.save();c.beginPath();c.rect(1390,110,400,360);c.clip();if(n==0)for(let i=0;i<9;i++){const w=(u*.5+hash(i))%1;spr('leafO',1390+hash(i+2)*400+Math.sin(u*3+i)*20,120+w*430,64,{id:i,r:u*2+i})}if(n==1)for(let i=0;i<40;i++){const w=(u*.45+hash(i))%1;c.fillStyle='#fff';c.beginPath();c.arc(1390+hash(i+2)*400,110+w*370,7,0,7);c.fill()}if(n==2)c.drawImage(IM.sakR,1300,60,800,473);if(n==3){c.drawImage(IM.skyd,1300,60,900,450);sunD(1680,190,46,0)}c.restore();line([[1590,110],[1590,470]],12,'#faf7ee');line([[1390,290],[1790,290]],12,'#faf7ee');
  tuk(900,690,900,215);const e=pr(u,5.7,6.7);kago(900,692,1.7,()=>{if(n<2)spr('youT',-10,-26,mix(150,190,pr(u,0,3)),{id:30,s:0,r:Math.sin(u*2)*.04});if(e>0)c.save(),c.beginPath(),c.rect(-190,-260,380,154),c.clip(),kab(0,mix(40,-104,out(e)),245,{s:0}),c.restore()},{tuti:110,futa:e>0?0:1});fig(330,908,1.3,{m:u<5.7?'flat':'wow',aL:.2,aR:.2,lean:.05})},{yo:n==1?'#dfe8ff':0})},
 h3(t){sk(t,'h3',{m:'wow',noA:1},()=>{at(960,900,1,()=>kab(0,20,500));for(const e of[-1,1])ude(960,1190,2.25,e,960+e*190,862,.2)})},
 h3a(t){sk(t,'h3a',{m:'angry',aL:.3,aR:1.9})},
 h4(t){const u=Z('h4');if(u<1.5)atu(t,{g:()=>{kab(860,848,165);kab(1060,848,155,{B:1,fl:1})},d:{m:'angry',aL:.6,aR:.6}});else siai(t,u-1.5,{wa:680,wb:640,T:4.7,win:'a'});wipe(t,s_('h4')+1.5,'navy',.4)},
 h5(t){sk(t,'h5',{m:'wow'},()=>{for(let i=0;i<40;i++){const w=(t*.5+hash(i))%1;at(hash(i+3)*W,w*1100-40,1,()=>{c.fillStyle=[RE,YE,'#4aa8e8','#6fbf6a'][i%4];c.fillRect(-12,-8,24,16)},t*3+i)}})},
 h5a(t){const u=Z('h5a');atu(t,{g:()=>{jeri(960,846,.75);kab(850,848,165,{r:Math.sin(u*6)*.02});kab(1070,848,155,{B:1,fl:1,r:Math.sin(u*6+1)*.02})},d:{m:'ok'}})},
 h6(t){up(t,'h6','kraft',{m:'flat'})},
 h7(t){ticket2(t,s_('h7'),[['酸素を',-190,130,INK],['2倍に して',-60,110,INK]],'ごはんで 育ちます',TM.stampT||e_('h7')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0'),e=pr(u,1.4,4.4),b=Math.abs(Math.sin(u*5))*(u>1.2&&u<4.4?1:0);heya(t,()=>{const tx_=mix(990,966,b),ty_=mix(578,480,b);fig(960,908,1.4,{m:'ok',noA:1});tuk(960,700,1000,205);kago(1370,702,.8,()=>kab(0,-30,190),{futa:1});tyawan(960,700,1.1,e);ude(960,908,1.4,-1,856,640,.12);hasi(tx_,ty_,u>1.2&&u<4.4&&b>.25)},{yo:'#ffc890'})},
 m1(t){sk(t,'m1',{m:'wow',aL:2.6,aR:2.6})},
 m2(t){ck(t,'cream',()=>{spr('cooker',1430,830,460,{id:15});steam(1430,430,.8,t,1)},600,490,1.08)},
 m3(t){up(t,'m3','kraft',{m:'flat',aL:.2,aR:.2})},
 fin(t){fini(t)}};
const CUT={};{const c_=['cream','kraft','navy'],skp='ttl o1 a0 b0 c0 d0 e0 f0a g0 h0 m0 fin'.split(' ');let i=0;for(const k in KEY){if(k=='o0'||k=='o1')continue;CUT[k]=skp.includes(k)?(k=='ttl'?'w:navy':'i:960:560'):'w:'+c_[i++%3]}}
// ---- 小さい 部品 ----
const iwa_=(x,y,w,i)=>at(x,y,w/100,()=>paper(()=>{c.moveTo(-60,10);c.lineTo(-50,-36);c.lineTo(-14,-66);c.lineTo(30,-56);c.lineTo(56,-20);c.lineTo(62,10);c.closePath()},['#8f9bb0','#a5b0c2','#7f8ca4'][i%3],9));
const thermoM=(x,y,k,q)=>at(x,y,k,()=>{c.save();sh(16,9,.35);c.fillStyle='#fdfbf4';c.beginPath();c.roundRect(-62,-250,124,500,62);c.fill();c.restore();c.fillStyle='#e4dccb';c.beginPath();c.roundRect(-16,-214,32,380,16);c.fill();c.fillStyle='#2f6fb8';c.beginPath();c.arc(0,190,40,0,7);c.fill();c.fillRect(-14,170-360*q,28,360*q+10);for(let i=0;i<=6;i++)line([[24,170-i*55],[42,170-i*55]],5,'#8a8272');line([[-46,60],[-22,60]],6,RE)});
const utiwa=(x,y,k,r)=>at(x,y,k,()=>{line([[0,0],[0,70]],14,'#faf7ee');line([[0,0],[0,70]],8,'#b98a58');paper(()=>c.ellipse(0,-50,66,60,0,0,7),'#e8564a',9);for(let i=-2;i<3;i++)line([[0,0],[i*22,-86]],3,'rgba(255,255,255,.6)')},r);
const morok=(x,y,n,w,r=0)=>at(x,y,1,()=>{c.save();sh(12,7,.4);const m=IM[n],h=w*m.height/m.width;if(n=='morokA'){for(const e of[-1,1]){c.save();c.translate(-w*.40,0);c.rotate(e*.32);paper(()=>c.ellipse(-w*.02,0,w*.20,w*.05,0,0,7),'#7fae5a',6);c.restore()}}c.drawImage(m,-w/2,-h/2,w,h);c.restore()},r);
const futa=(x,y,k)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-200,40);c.quadraticCurveTo(-190,-110,0,-120);c.quadraticCurveTo(190,-110,200,40);c.closePath()},'#6b7480',12);disc(0,-134,22,'#33363c',8);line([[-140,-20],[-90,-74]],10,'rgba(255,255,255,.35)')});
const note_=(x,y)=>{puff(x,y,230,700);for(const[a,b,r]of[[-190,190,30],[-260,260,16]])disc(x+a,y+b,r,'#fdfbf4',4)};
// はたらく 酸素。ヘルメットつき
const hatara=(x,y,k,t,i)=>at(x,y,k,()=>{tubu(0,0,34);for(const e of[-1,1]){c.fillStyle=INK;c.beginPath();c.arc(e*20-6,-4,4,0,7);c.arc(e*20+7,-4,4,0,7);c.fill();paper(()=>{c.arc(e*20,-16,26,Math.PI,0);c.closePath()},YE,5)}line([[50,4],[78,-34+Math.sin(t*9+i)*22]],10,'#8a6642');at(80,-38+Math.sin(t*9+i)*22,1,()=>{c.fillStyle='#6b6f78';c.fillRect(-20,-13,40,24)},.5)});
// 見えない ふりの かげ
const goki=(x,y,k,u)=>at(x,y,k,()=>{c.save();c.filter='blur(2px)';c.fillStyle='rgba(14,16,20,.92)';c.beginPath();c.ellipse(0,0,190,84,-.12,0,7);c.fill();c.beginPath();c.ellipse(-170,24,60,46,0,0,7);c.fill();for(const e of[0,1])line([[-205,10],[-260,-70-e*40+Math.sin(u*9+e)*14],[-310,-130-e*50+Math.sin(u*9+e)*24]],7,'rgba(14,16,20,.92)');for(let i=0;i<3;i++)line([[-80+i*90,50],[-110+i*100,120],[-130+i*120,176]],13,'rgba(14,16,20,.92)');c.restore()});
const jeri=(x,y,k)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-54,-64);c.lineTo(54,-64);c.lineTo(38,0);c.lineTo(-38,0);c.closePath()},'#d77bc4',8);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(-34,-54,14,44);paper(()=>c.roundRect(-62,-76,124,16,7),'#f7e3f2',6)});
const hukuro=()=>{paper(()=>{c.moveTo(-90,-150);c.lineTo(90,-150);c.lineTo(104,130);c.lineTo(-104,130);c.closePath()},'#d8b98a',12);c.save();c.rotate(Math.PI);big_('ごはん',0,20,58,'#5b4030');c.restore();c.fillStyle='#5b4030';c.fillRect(-84,-150,168,22)};
const sukopu=()=>{line([[-60,0],[30,0]],22,'#faf7ee');line([[-60,0],[30,0]],13,RE);paper(()=>{c.moveTo(30,-26);c.lineTo(110,-20);c.quadraticCurveTo(130,0,110,20);c.lineTo(30,26);c.closePath()},'#b9c2ca',8);c.fillStyle='#5b4030';c.beginPath();c.ellipse(76,-14,38,16,0,0,7);c.fill()};
const meshi=(x,y,n)=>{for(let i=0;i<n;i++){const a=[[0,0],[-60,0],[60,0],[-30,-44],[30,-44],[0,-86],[90,-40]][i];at(x+a[0],y+40+a[1],1,()=>{paper(()=>c.ellipse(0,0,38,26,0,0,7),'#5b4030',7);c.fillStyle='#7a5a42';for(let j=0;j<5;j++){c.beginPath();c.arc((hash(j+i)-.5)*50,(hash(j+i+4)-.5)*30,4,0,7);c.fill()}})}};
// とうもろこしを 両手で 口へ
function kutimoro(x,Y,n,u,m='ok'){fig(x,908,1.2,{m,noA:1});morok(x,Y,n,210,0);for(const e of[-1,1])ude(x,908,1.2,e,x+e*96,Y+6,.32)}
const tyawan=(x,y,k,e)=>at(x,y,k,()=>{const h=70*(1-e);if(h>4){c.fillStyle='#fff';c.strokeStyle='#e8e2d2';c.lineWidth=3;c.beginPath();c.ellipse(0,-92,92,h,0,Math.PI,0);c.fill();c.stroke();for(let i=0;i<14;i++){c.beginPath();c.ellipse(-70+hash(i)*140,-96-hash(i+5)*h*.6,7,4,hash(i)*3,0,7);c.stroke()}}paper(()=>{c.moveTo(-108,-96);c.quadraticCurveTo(-90,-6,-40,0);c.lineTo(40,0);c.quadraticCurveTo(90,-6,108,-96);c.closePath()},'#4a78c8',11)});
const hasi=(x,y,g)=>{for(const e of[-1,1]){line([[x,y+e*5],[x+128,y+74+e*8]],13,'#faf7ee');line([[x,y+e*5],[x+128,y+74+e*8]],7,'#a5322b')}if(g)disc(x+2,y,12,'#fff',3);ude(960,908,1.4,1,x+92,y+54,.30)};
const ude=(x,y,k,e,X,Y,b=.3)=>{const S=[x+e*58*k,y-249*k],D=Math.hypot(X-S[0],Y-S[1]),P=[S,[(S[0]+X)/2+e*D*b,(S[1]+Y)/2+D*b*.6],[X,Y]];line(P,(32+11)*k,'#faf7ee');line(P,32*k,'#e9930f');c.fillStyle='#c9a13a';c.beginPath();c.arc(...S,8*k,0,7);c.fill();hand(X,Y,20*k)};
// さいごの 夜
function fini(t){const u=Z('fin');heya(t,()=>{paper(()=>c.rect(1480,110,320,330),'#1d2650',16);c.save();c.beginPath();c.rect(1480,110,320,330);c.clip();moonD(1640,230,56);for(const[x,y]of[[1530,160],[1750,180],[1540,380],[1730,390]])star4(x,y,7,'#fffaeb');const w=pr(u,9,12.5);if(w>0&&w<1){tonbo(mix(1430,1860,w),330+Math.sin(u*5)*16,90,1.4,u)}c.restore();line([[1640,110],[1640,440]],10,'#faf7ee');line([[1480,275],[1800,275]],10,'#faf7ee');
 tuk(1190,690,900,215);const q=u<4?0:u<7?eio(pr(u,4,6.5)):u<14?1:1-eio(pr(u,14,17));kago(1130,692,1.6,()=>{jeri(110,-34,.5);kab(mix(-90,30,q),-32,165,{fl:u>=14&&u<17.5,r:u>7&&u<14?.05+Math.sin(u*6)*.03:0})});
 const d=eio(pr(u,2,4)),n=.10*Math.sin(u*1.3);futon(u,d);tyawan(1530,692,.55,1);tyawan(1530,650,.55,1);if(u>5)for(let i=0;i<3;i++){const f=(u*.32+i/3)%1;fade(Math.sin(f*Math.PI),()=>tx('z',215+f*90+i*8,640-f*150,mix(34,70,f),'#fff',{f:DG}))}
 },{yo:1,x:mix(960,932,eio(pr(u,0,20))),z:mix(1,1.06,eio(pr(u,0,20)))});c.fillStyle=`rgba(10,10,24,${.95*pr(u,22.4,24)})`;c.fillRect(0,0,W,H)}

function futon(u,d){futonS(425,912,.6,{m:u<3?'ok':'flat'})}
const nuri=(f,fill,im,o={})=>{const p=()=>{c.beginPath();f()};c.save();sh(o.b||18,o.sy||9,.32);p();c.lineWidth=14;c.lineJoin='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle=fill;c.fill();c.restore();if(im){c.save();p();c.clip();c.globalAlpha=o.a??.55;c.drawImage(IM[im],-900,-700,1800,1000);c.restore()}p();c.lineWidth=5;c.strokeStyle=o.st||'rgba(150,120,80,.45)';c.stroke()};
function futonS(x,y,k,o={}){at(x,y,k,()=>{const b=Math.sin(t2*1.6)*6;nuri(()=>c.roundRect(-640,-92,1280,92,38),'#f7f3e8',0);c.lineWidth=5;c.strokeStyle='rgba(150,130,110,.4)';for(const X of[-420,-140,140,420]){c.beginPath();c.moveTo(X,-84);c.quadraticCurveTo(X+8,-46,X,-8);c.stroke()}
  nuri(()=>c.roundRect(-600,-168,270,92,44),'#bcd6ee',0);at(-28,-196,1,()=>doll(0,0,1.25,{m:o.m||'ok',...o.d,noA:1}),-Math.PI/2+.07);
  const f=()=>{c.moveTo(-350,-34);c.quadraticCurveTo(-392,-190,-330,-300-b);c.quadraticCurveTo(-290,-352-b,-170,-352-b);c.quadraticCurveTo(140,-352-b,380,-300-b*.5);c.quadraticCurveTo(600,-250,628,-120);c.quadraticCurveTo(640,-60,610,-28);c.quadraticCurveTo(140,-2,-350,-34);c.closePath()};nuri(f,'#5b86c4',0,{b:24});
  c.save();c.beginPath();f();c.clip();for(let i=0;i<24;i++)star2(-190+(i%8)*104+((i/8|0)%2)*52,-285+(i/8|0)*100-b*.4);c.fillStyle='#fffaf0';c.beginPath();c.moveTo(-420,-400);c.lineTo(-250,-400);c.quadraticCurveTo(-296,-200,-240,0);c.lineTo(-420,0);c.fill();c.lineWidth=6;c.strokeStyle='rgba(20,40,90,.3)';for(const X of[40,330]){c.beginPath();c.moveTo(X,-370);c.quadraticCurveTo(X+46,-190,X+14,0);c.stroke()}c.restore()})}
const star2=(x,y)=>{c.fillStyle='rgba(255,255,255,.5)';c.beginPath();for(let i=0;i<10;i++){const r=i%2?6:14;c.lineTo(x+Math.cos(i*P2/10-1.57)*r,y+Math.sin(i*P2/10-1.57)*r)}c.fill()};

function haya(t,u){const p=pr(u,.6,9.0),yr=Math.round(100000*Math.pow(p,3)/100)*100,wd=cl((p-.25)/.55),sp=u*(u<1?3:9);c.save();niwa(t,0,{ki:0});c.restore();const day=.5+.5*Math.sin(sp);
  spr('house',1530,850,520*(1-.35*wd),{id:77,r:wd*.35});if(wd>.05)fade(cl(wd*1.4),()=>mori(t,()=>0,{sc:0}));mul('#2a3878',.62*(1-day)*(p<.97?1:0));for(let i=0;i<5;i++){const w=(u*(1.1+i*.1)+i/5)%1;c.save();c.globalAlpha=.55;puff(w*2400-240,130+i*50,70,i+60);c.restore()}
  kiri(960,842,430);const g=Math.floor(sp/1.4),W_=mix(120,190,cl(p*1.1));if(p<.93)kab(960+Math.sin(g*2.1)*70,850,W_*(.9+.1*Math.abs(Math.sin(sp*2.2))),{fl:g%2});
  spr('bear',1440,912,380,{id:73});fig(500,908,1.15,{m:u<1?'ok':'flat',aL:.2,aR:.2});at(960,150,1,()=>{c.save();sh(16,9,.4);c.fillStyle='#fdfbf4';c.beginPath();c.roundRect(-330,-76,660,152,24);c.fill();c.restore();tx(yr<1?'今':(yr>=100000?'10万':yr.toLocaleString('en-US'))+'年後',0,6,yr>=10000&&yr<100000?88:104,RE,{f:DG})})}
