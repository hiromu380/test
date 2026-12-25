// 第12号「80億人で じゃんけん」の時間割。KEY は行の名前 → 絵
const NAMES=[['サテ',1240,250,'a1','#cfe0fa'],['もしも',560,250,'a4','#ffe0a0'],['黒井',1010,200,'a9','#fbf7ec',.04],['ふたご',960,170,'e1','#ffd9e2',-.03]];
const CUT={a0:'i:960:560',a4:'w:kraft',a9:'w:cream',a11:'w:navy',a15:'w:kraft',b1:'w:cream',b2:'w:navy',b3:'w:cream',b5:'w:kraft',b6:'w:cream',b8:'w:navy',c1:'w:cream',c3:'w:kraft',c6:'w:navy',c8:'w:cream',c10:'w:kraft',c19:'w:navy',c20:'w:cream',d1:'w:kraft',d4:'w:cream',d9:'w:navy',e1:'i:960:560',e4:'w:cream',e8:'w:kraft',e9:'w:navy',f1:'i:960:560',f3:'w:kraft',f5:'w:cream',f7:'w:navy',f9:'w:cream',g0:'i:960:560',g3:'w:cream',g4:'w:kraft',g6:'w:navy',g10:'w:cream',g13:'w:kraft',h1:'i:960:560',h2:'w:navy',h4:'w:cream',h9:'i:960:560',h13:'w:cream',h16:'w:kraft',h19:'w:cream',j1:'i:960:560',j9a:'w:cream',j10:'w:navy',j16:'w:kraft',k0:'i:960:560',k4:'w:cream',k8:'w:cream',m0:'w:kraft',m9:'w:navy',fin:'w:kraft'};
const HB=[['#2f7f86','#3a9099'],['#c65c7c','#d6718f'],['#46598f','#566ba4'],['#b58a3a','#c79c4b'],['#1c2450','#28316a'],['#b8452f','#c9583f']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['よびだし中','あいこで しょ','のこり 100万人','となりは 2km','あいては どこ？','いよいよ 決勝'][n-1],b=>{const y=b*22,g=1+Math.floor(u*2.1)%3;
 if(n==1)for(let i=0;i<7;i++)hitoL(1010+i*140,(i%2?700:900)-Math.abs(Math.sin(u*4+i))*26,1.0,i*5+2,{h:1+(i+g)%3,m:'wow'});
 if(n==2)futago(u,1430,850-y,1.5,{h:g});
 if(n==3)ate(1430,900-y,1.6,3,{m:'ok',aL:2.5});
 if(n==4){hitoL(1130,820,.5,3,{h:4});ate(1660,900-y,1.25,1,{m:'worry'});line([[1210,860],[1480,860]],10,'#fff6d8')}
 if(n==5)doll(1430,900-y,1.45,{m:'worry',aL:1.4+b*.5,aR:1.9-b*.5});
 if(n==6)for(const[s,x,r]of[[1,1130,-.3],[2,1430,0],[3,1730,.3]])TE(x,640-(g==s?70:0)-y,2.0,s,r)},{bp:[120,150,132,96,84,160][n-1]});
// 人の海の前の もしも。n: 勝った回数（のこりの割合にひびく）
const mori=(t,d={},o={})=>{hira(t,{s:o.s,hy:o.hy});mure(t,{hy:o.hy,...o.m});if(o.b)o.b();const D=o.D||doll;if(d)D(o.x??960,o.y??905,o.k??1.15,...(o.D?[o.te,d]:[d]));if(o.f)o.f();if(o.nk!==undefined)noko(t,o.nk)};
const wave=(a,v=.9)=>(id,x)=>t2x>a+Math.abs(x-960)/2200+hash(id)*v&&hash(id*1.7)>.5;
const kao=(t,k,d,f)=>shout(t,d,f);
// あいてと 1対1。me・you: 手
const TB=[['#2f7f86','#d9782e'],['#46598f','#c94f3a'],['#8a9a2c','#7a4f8f'],['#c65c7c','#2f7f86'],['#d9782e','#46598f']];
const tai=(t,i,me,you,u,o={})=>{const[a,b]=TB[i%5];fill(a);c.save();sh(30,0,.5);c.fillStyle=b;c.beginPath();c.moveTo(1040,-20);c.lineTo(W+40,-20);c.lineTo(W+40,H+20);c.lineTo(880,H+20);c.closePath();c.fill();c.restore();c.save();c.globalAlpha=.12;c.fillStyle='#fff';for(let j=0;j<16;j++){c.save();c.translate(960,520);c.rotate(j*P2/16+.1);c.beginPath();c.moveTo(0,0);c.lineTo(1600,-120);c.lineTo(1600,120);c.fill();c.restore()}c.restore();
 const q=back(pr(u,0,.16)),won=u>(o.w??.42);doll(mix(-200,420,q),930,1.55,{m:won?'ok':'angry',aL:won?2.6:.3,aR:.3});if(o.f)o.f(mix(2100,1500,q),won);else if(o.id)hitoL(mix(2100,1500,q),930,1.5,o.id,{m:won?'sad':'ok'});else aite(i,mix(2100,1500,q),930,1.5,{m:won?'sad':'ok',sit:0});
 const z=back(pr(u,.12,.28));if(z>0){TE(800,560,1.55*z,me,.18);TE(1130,560,1.55*z,you,-.18,{fl:1,sk:o.sk})}if(won&&o.k!==0)katya(960,160,back(pr(u,o.w??.42,(o.w??.42)+.14)))};
const kmC=(x,y,k,s)=>cardN(x,y,k,s,{z:120,col:'#1d5f9a'});
const pola=(t,x,y,k,r,cap,num,f)=>at(x,y,k,()=>{c.save();sh(20,12,.45);c.fillStyle='#fffdf6';c.fillRect(-270,-300,540,620);c.restore();c.save();c.beginPath();c.rect(-245,-275,490,410);c.clip();f();c.restore();{let z=74;c.font=`400 ${z}px ${DG}`;z=Math.min(z,z*470/c.measureText(num).width);tx(num,0,264,z,RE,{f:DG})}tx(cap,0,184,64,INK,{f:DG})},r);
const KEY={
 // ---- 先出し ----
 o1(t){const u=len('o1');cam(960,560,mix(1,1.12,eio(u)),()=>mori(t,{m:'ok',aL:.3,aR:2.6},{m:{up:()=>4,v:2},D:ate,te:1}))},
 o2(t){const g=(id)=>1+Math.floor(hash(id*5)*3);cam(960,560,1.16+.02*Math.sin(t*40),()=>mori(t,{m:'wow',aL:2.4,aR:2.8},{m:{up:g,v:9,b:16},D:ate,te:3}));cardN(430,200,back(pr(t,v_('o2'),v_('o2')+.12)),'ぽん！！',{z:170,col:RE,r:-.04})},
 o3(t){const a=s_('o3');mori(t,{m:'wow',aL:.4,aR:2.8},{m:{up:id=>1+Math.floor(hash(id*5)*3),sit:wave(a,.7)},D:ate,te:3})},
 o4(t){kao(t,'o4',{aL:2.6,aR:2.6})},
 o5(t){mori(t,{m:'worry',aL:.3,aR:.3},{m:{sit:id=>hash(id*1.7)>.5}});kuro(t,1500,260,.62);cardN(480,270,back(pr(t,v_('o5')+.35,v_('o5')+.55)),'あと 32回',{z:140,col:RE})},
 ttl(t){const u=Z('ttl');fill('#2f7f86');for(let i=0;i<16;i++){c.save();c.translate(960,560);c.rotate(i*P2/16+t2*.08);c.fillStyle='#378b93';c.beginPath();c.moveTo(0,0);c.lineTo(1700,-150);c.lineTo(1700,150);c.fill();c.restore()}for(let r=0;r<3;r++)for(let i=0;i<13-r*2;i++){const k=.62+r*.24,x=960+(i-(12-r*2)/2)*(170+r*46);hitoS(x,760+r*135-Math.abs(Math.sin(t2*5+i*1.3+r))*20,k,i*5+r*11,{h:1+(i+r+Math.floor(u*1.6))%3,m:'wow'})}[...'80億人で'].forEach((q,i)=>at(430+i*268,190,back(pr(u,.1+i*.09,.3+i*.09)),()=>{c.save();sh(18,10,.45);c.fillStyle=WH;c.fillRect(-124,-120,248,240);c.restore();big_(q,0,8,q=='0'||q=='8'?210:190,i<3?RE:INK)},jit(i+40,.05)));{const k=back(pr(u,.95,1.15));cardN(960,440,k,'じゃんけん',{z:170,bg:YE,r:-.02})}},
 // ---- 1. ドーナツ ----
 a0(t){const u=out(len('a0'));cam(960,mix(640,560,u),mix(1.55,1.12,u),()=>tukue(t,0,{f:()=>{hako(960,800,1.15,()=>dona(0,-112,.62,{r:Math.sin(t*1.2)*.02}))}}));sparkleS(t,960,520)},
 a1(t){tukue(t,()=>fieldS(1440,560,.95),{f:()=>hako(900,800,1.0,()=>dona(0,-112,.6))})},
 a2(t){kao(t,'a2',{aL:2.2,aR:2.2})},
 a3(t){const u=back(pr(t,s_('a3'),s_('a3')+.3));tukue(t,()=>{doll(mix(300,480,u),960,1.35,{m:'angry',aL:.3,aR:1.7});fieldS(mix(1640,1440,u),560,.95)},{f:()=>hako(960,810,.95,()=>dona(0,-112,.6))})},
 a3a(t){const u=eio(len('a3a'));cam(mix(960,990,u),mix(540,520,u),mix(1,1.08,u),()=>tukue(t,()=>{doll(400,960,1.25,{m:'flat',aL:.3,aR:.3});fieldS(1620,600,.8);kuro(t,1130,330,.7)},{f:()=>hako(960,830,.85,()=>dona(0,-112,.6))}))},
 a4(t){tukue(t,()=>{ate(520,960,1.4,1,{m:'angry',aL:.3});fieldS(1420,540,1.0)},{f:()=>hako(960,850,.7,()=>dona(0,-112,.6))})},
 a5(t){const j=Math.floor((t-v_('a5'))*3.2)%3;tukue(t,()=>{ate(520,960+(j?-14:0),1.4,4*0+1,{m:'angry',aL:.3,aR:2.4+(j==1?.4:0)});fieldS(1420,540-(j?14:0),1.0)},{f:()=>hako(960,850,.7,()=>dona(0,-112,.6))})},
 a6(t){tai(t,1,2,3,Z('a6'),{w:.75,sk:'#cfd6e2',f:(x,w)=>fieldS(x,520+(w?40:0),1.25,{r:w?.12:0})})},
 a7(t){kao(t,'a7',{aL:2.6,aR:2.6})},
 a8(t){kao(t,'a8',{aL:.6,aR:2.8,m:'ok'},()=>TE(1300,300,1.2,2,.2))},
 a9(t){bg('cream');clerkS(760,520,1.0);const k=pv('a9',.25,.5);at(1420,520,k,()=>{globe(0,0,190,t*.1,{gl:0});line([[-190,-190],[190,190]],26,RE);line([[190,-190],[-190,190]],26,RE)})},
 a10(t){bg('cream');clerkS(560,480,.8);const k=pv('a10',.25,.3);at(1330,640,k,()=>fieldS(0,60,1.0,{r:.16}));cardN(1330,250,pv('a10',.25,.55),'1勝',{z:170,col:RE})},
 a11(t){const u=Z('a11');bg('navy');globe(960,1250,820,t*.12,{gl:1});ate(960,690,1.25,1,{m:'angry',aL:2.4,aR:2.7+Math.sin(t*9)*.08})},
 a12(t){face2(t,'a12','80億人')},
 a13(t){kao(t,'a13',{aL:2.7,aR:2.7})},
 a14(t){tukue(t,()=>{const u=pr(t,e_('a14')-.4,e_('a14')+.1);doll(420,960,1.25,{m:'ok',aL:.3,aR:2.2});fieldS(1200+u*300,520-u*u*760,1.0,{r:-.2})},{f:()=>hako(960,850,.7,()=>dona(0,-112,.6))})},
 a15(t){const u=Z('a15');bg('navy');STAR(60);glow(960,540,900,.25,'120,170,255');at(960,540,1,()=>{c.save();sh(24,12,.5);c.drawImage(IM.earth,-400,-400,800,800);c.restore()},Math.sin(t*.5)*.03);const G=(a,q,i)=>{const X=960+Math.cos(a)*mix(900,120,q),Y=540+Math.sin(a)*mix(560,70,q);fade(1-pr(q,.85,1),()=>hitoS(X,Y+60,mix(.75,.22,q),i*3,{m:'wow',h:4}))};for(let i=0;i<46;i++){const q=(u*.42+hash(i)*1.2)%1.2;if(q<1&&u*.42+hash(i)*1.2>.3)G(hash(i+90)*P2,q,i)}const a=u*2.2-1;fieldS(960+Math.cos(a)*560,540+Math.sin(a)*330,.62);pinJ(960,540,400,170)},
 // ---- 2. 全員集合 ----
 b0(t){const u=eio(pr(Z('b0'),.2,4));const hy=mix(300,430,u);hira(t,{hy});mure(t,{hy,rows:16,k:mix(.55,1,u),d:Math.min(1,pr(Z('b0'),0,1.6)*1.1),v:4});if(u>.55)cardN(960,180,back(pr(u,.55,.68)),'80億人',{z:220,col:RE})},
 b1(t){const j=Math.sin(t*13)*7;mori(t,null,{f:()=>{for(const[x,i]of[[640,4],[1290,9],[800,16],[1130,22]])hitoL(x-(x>960?-1:1)*0+j*(x>960?-1:1),890,1.25,i,{m:'flat'});doll(960+j*.3,905,1.35,{m:'worry',aL:.06,aR:.06});for(const[x,i]of[[430,12],[1500,2]])hitoL(x+j*(x>960?-1:1),915,1.45,i,{m:'flat'})}})},
 b2(t){bg('cream');const X=760,Y=560,A=250;c.save();sh(18,10,.35);c.fillStyle='#d8c08c';c.fillRect(X-A,Y-A,A*2,A*2);c.restore();c.save();c.beginPath();c.rect(X-A,Y-A,A*2,A*2);c.clip();c.drawImage(IM.plnG,X-A-200,Y-A-300,1500,900);c.restore();pen([[X-A,Y-A],[X+A,Y-A],[X+A,Y+A],[X-A,Y+A],[X-A,Y-A]],8,INK,1,300);[[-125,-30,3],[125,-30,8],[-125,215,13],[125,215,20]].forEach(([x,y,i],n)=>at(X+x,Y+y,back(pr(t,v_('b2')+.5+n*.14,v_('b2')+.7+n*.14)),()=>hitoP(c,i,{})));line([[X-A,Y+A+46],[X+A,Y+A+46]],9,RE);note('1m',X,Y+A+48,60,{r:0,tape:0,bg:'#fff'});line([[X-A-46,Y-A],[X-A-46,Y+A]],9,RE);note('1m',X-A-50,Y,60,{r:0,tape:0,bg:'#fff'});clerkS(1420,480,.78)},
 b2a(t){mori(t,{m:'worry',aL:.3,aR:1.4},{})},
 b3(t){bg('cream');const u=pu('b3',.7,.2),q=back(pr(t,v_('b3')+.5,v_('b3')+.8));at(820,500,mix(.7,1,u),()=>{const p=()=>{TKY.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath()};paper(p,'#9cc08a',20);c.save();c.beginPath();p();c.clip();for(let j=0;j<20;j++)for(let i=0;i<46;i++)if(pr(t,v_('b3')+.3,v_('b3')+1.7)*46>i)hitoS(-660+i*30+(j%2)*15,-320+j*36,.13,i*3+j,{m:'ok'});c.restore()});note('東京都',1260,790,84,{r:.03,tape:0,k:q,bg:'#ffe58a'});clerkS(1600,330,.6)},
 b4(t){kao(t,'b4',{aL:1.7,aR:1.7,m:'wow'})},
 b4a(t){mori(t,{m:'worry',aL:.7,aR:.7,wk:Math.sin(t*16)*.10,lean:Math.sin(t*8)*.03},{})},
 b4b(t){hira(t);const u=pr(t,v_('b4b'),v_('b4b')+1.6);for(let j=0;j<7;j++){const k=.10+.11*j,y=440+j*j*10.5;for(let i=0;i<Math.ceil(2200/(1010*k))+1;i++)if(u*7>=6-j)spr('toiB',(i-.5)*1010*k*.96+(j%2)*160-100,y+130*k*2,1036*k,{id:700+j})}cardN(760,250,pv('b4b',.25,1.3),'8000万こ',{z:180,col:RE});kuro(t,1560,250,.52)},
 b4c(t){kao(t,'b4c',{aL:.8,aR:.8})},
 b5(t){mori(t,{m:'flat',aL:.4,aR:.4},{});ase(t,960,905,1.15);mul('#ffb27a',.35)},
 b6(t){bg('cream');for(const r of[250,200,150]){c.fillStyle='rgba(255,130,50,.22)';c.beginPath();c.arc(1230,520,r*(1+.05*Math.sin(t*5+r)),0,7);c.fill()}hitoL(1230,760,1.5,16,{m:'ok'});steam(1230,250,1,t,3);cardN(1570,640,pv('b6',.25,.6),'100ワット',{z:100,col:RE});clerkS(560,470,.8)},
 b7(t){bg('cream');const u=v_('b7');for(let j=0;j<3;j++)for(let i=0;i<5;i++){const k=back(pr(t,u+.2+(i+j)*.12,u+.45+(i+j)*.12));at(400+i*280+(j%2)*50,300+j*240,k*1.15,()=>kotaS(t,i+j))}kuro(t,1690,240,.44)},
 b8(t){mori(t,null,{f:()=>{mul('#ffb27a',.35);doll(760,905,1.5,{m:'wow',aL:1.0,aR:1.9});const[a,b]=handR(760,905,1.5,1.9);dona(a+110,b-60,.95,{m:out(pr(t,v_('b8')-.4,e_('b8')+.4))});hand(a,b,34);for(let i=0;i<2;i++){const q=(t*.8+i*.5)%1;c.fillStyle='#4a2a1c';c.beginPath();c.ellipse(a+70+i*90,b+90+q*q*300,11,17,0,0,7);c.fill()}}})},
 b9(t){kao(t,'b9',{aL:2.0,aR:2.6})},
 // ---- 3. 1回目 ----
 c1(t){mori(t,{m:'angry',aL:.3,aR:2.7},{D:ate,te:1,m:{up:()=>t>v_('c1')+.7?4:0},b:()=>0});fieldS(1470,240,.95);speak(1660,240,t)},
 c2(t){mori(t,{m:'flat',aL:.3,aR:2.7},{D:ate,te:1,m:{up:()=>4,b:0}});kuro(t,1480,260,.7)},
 c3(t){uemi(t,{});const u=pu('c3',.8,.5);arrow([900,560],[mix(900,1700,u),mix(560,560,u)],16,RE,1);cardN(1300,410,pv('c3',.25,.9),'約20km',{z:130,col:RE});disc(900,560,26,RE,10);kuro(t,300,300,.5)},
 c4(t){uemi(t,{});disc(900,560,26,RE,10);for(let i=0;i<3;i++){const q=(t*.45+i/3)%1;fade(1-q,()=>{c.strokeStyle='#fff6d8';c.lineWidth=16;c.beginPath();c.arc(900,560,60+q*700,0,7);c.stroke()})}tokeiB(t,1560,300,1.1,Z('c4')*8);cardN(1560,520,pv('c4',.25,.8),'1分',{z:130,col:RE});kuro(t,300,300,.5)},
 c5(t){const u=pr(Z('c5'),.3,4.7);uemi(t,{r:u*900,p:1});const R=u*900;c.strokeStyle='#ffd84a';c.lineWidth=22;c.beginPath();c.arc(900,560,R,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*P2/8+.2;if(R>90&&R<830)at(900+Math.cos(a)*R,560+Math.sin(a)*R*1,1,()=>note('ぽん',0,0,64,{tape:0,r:jit(i,.1)}))}tokeiB(t,1640,220,.95,u*60)},
 c6(t){bg('navy');const u=t-s_('c6');hitoL(620,900,1.7,8,{h:3,m:'ok'});hitoL(1300,900,1.7,20,{h:u>.9?2:0,m:u>.9?'ok':'flat'});if(u>.9)cardN(1300,190,back(pr(u,.9,1.1)),'1分 あと',{z:100,col:RE});note('まんなか',620,190,70,{tape:0,r:-.03})},
 c7(t){kao(t,'c7',{aL:2.4,aR:2.4})},
 c8(t){bg('cream');clerkS(560,480,.8);at(1330,540,pv('c8',.25,.2),()=>{glow(0,0,420,.7,'255,225,120');for(let i=0;i<12;i++){const a=i*P2/12+t*.3;line([[Math.cos(a)*170,Math.sin(a)*170],[Math.cos(a)*250,Math.sin(a)*250]],20,'#e8a018')}disc(0,0,130,YE,14)})},
 c9(t){mori(t,{m:'ok',aL:.3,aR:.3},{});fieldS(1470,250,.95);const a=e_('c9')-.55;if(t>a&&t<a+.5)glow(1620,160,700,.55*(1-(t-a)/.5),'255,240,170');at(1620,160,1,()=>{disc(0,0,34,t>a&&t<a+.5?'#fff3b0':'#e8a018',9)})},
 c10(t){mori(t,{m:'ok',aL:.3,aR:.3},{x:560,k:1.4,y:930,f:()=>hitoL(1330,930,1.5,3,{...OJI,tk:talk('hito'),m:'ok'})})},
 c11(t){mori(t,{m:'angry',aL:.4,aR:2.4},{x:560,k:1.4,y:930,f:()=>hitoL(1330,930,1.5,3,{...OJI})})},
 c12(t){const u=Math.floor((t-v_('c12'))*2.4)%2;mori(t,{m:'angry',aL:.3,aR:2.5+u*.3},{x:560,k:1.4,y:930-u*12,D:ate,te:1,m:{up:()=>4,v:5},f:()=>hitoL(1330,930-u*12,1.5,3,{...OJI,h:1})})},
 c13(t){const u=Z('c13');if(u<.09){fill('#fff3c4');return}tai(t,0,1,2,u,{w:.7,f:(x,w)=>hitoL(x,930,1.6,3,{...OJI,m:w?'wow':'ok'})})},
 c14(t){kao(t,'c14',{aL:2.6,aR:2.6})},
 c15(t){mori(t,{m:'ok',aL:.3,aR:2.4},{x:560,k:1.4,y:930,f:()=>hitoL(1330,930,1.5,3,{...OJI,sit:t>v_('c15')+.5,tk:talk('hito'),m:'sad'})})},
 c16(t){const a=s_('c16')+.3,u=eio(len('c16'));const hy=mix(430,330,u);hira(t,{hy});mure(t,{hy,rows:15,k:mix(1,.72,u),up:id=>1+Math.floor(hash(id*5)*3),sit:(id,x,j)=>t2x>a+(14-j)*.19+hash(id)*.3&&hash(id*1.7)>.5});noko(t,nin(mix(8e9,4e9,eio(pr(Z('c16'),.4,3.6)))))},
 c17(t){mori(t,{m:'wow',aL:2.0,aR:2.0},{nk:1,m:{sit:id=>hash(id*1.7)>.5}})},
 c18(t){mori(t,{m:'ok',aL:.3,aR:.3},{nk:1,m:{sit:id=>hash(id*1.7)>.5}});kuro(t,1440,300,.7)},
 c19(t){mori(t,{m:'flat',aL:1.9,aR:.3},{m:{sit:id=>hash(id*1.7)>.5}});ponR(t,3)},
 c20(t){uemi(t,{});disc(900,560,26,RE,10);for(let i=0;i<10;i++){const a=i*P2/10+.3,q=(Z('c20')*.34+hash(i)*.5)%1,R=mix(800,60,q);fade(Math.sin(q*3.14),()=>at(900+Math.cos(a)*R,560+Math.sin(a)*R*.62,.6+hash(i)*.3,()=>note('ぽん',0,0,64,{tape:0,r:0})))}kuro(t,300,300,.5)},
 c21(t){mori(t,{m:'wow',aL:.4,aR:.4},{m:{sit:id=>hash(id*1.7)>.5}});ponR(t,14)},
 c22(t){mori(t,{m:'ok',aL:2.5,aR:2.5},{m:{sit:id=>hash(id*1.7)>.5}});ponR(t,7)},
 // ---- 4. 33回 ----
 d1(t){mori(t,{m:'worry',aL:.3,aR:1.3},{nk:1,m:{sit:id=>hash(id*1.7)>.5}})},
 d2(t){bg('cream');clerkS(560,480,.85);cardN(1330,500,pv('d2',.25,.5),'33回',{z:260,col:RE})},
 d3(t){kao(t,'d3',{aL:1.8,aR:1.8,m:'wow'})},
 d4(t){bg('cream');obi(0,0,0);kuro(t,960,250,.6)},
 d5(t){const u=Z('d5'),n=Math.min(5,Math.floor(u/1.0)),v=u-n*1.0;bg('cream');obi(n,cl((v-.45)/.5),0);const k=n+(v>.6?1:0);cardN(960,220,1+.15*Math.max(0,1-Math.abs(v-.6)*7),nin(NK(Math.min(k,6))),{z:190,col:RE});note(Math.min(k,6)+'回',330,220,96,{tape:0,r:-.05,bg:'#ffe58a'})},
 d6(t){pol3(t,1)},d7(t){pol3(t,2)},d8(t){pol3(t,3)},
 d9(t){kao(t,'d9',{aL:2.5,aR:2.5})},
 d10(t){kao(t,'d10',{aL:.5,aR:2.8},()=>TE(1330,330,1.25,1,.25))},
 d11(t){const u=Z('d11'),D=nx_('d11')-s_('d11'),L=D/7,n=Math.min(6,Math.floor(u/L)),v=u-n*L,me=[1,2,3,2,1,3,2][n];tai(t,n,me,lose(me),v,{w:.4});noko(t,v>.42?n+2:n+1)},
 d12(t){kao(t,'d12',{aL:2.7,aR:2.7},()=>cardN(330,200,back(pr(t,v_('d12'),v_('d12')+.2)),'8連勝',{z:130,col:RE}))},
 // ---- 5. あいこ ----
 e1(t){aikoB(t,1.55)},
 e2(t){aikoB(t,.95,()=>doll(420,930,1.35,{m:'flat',aL:.3,aR:.3}),1180)},
 e3(t){aikoB(t,.95,()=>doll(420,930,1.35,{m:'worry',aL:.3,aR:1.3}),1180)},
 e4(t){aite9(t,0);kuro(t,330,320,.6)},
 e5(t){aite9(t,pr(Z('e5'),.2,2.6));if(Z('e5')>2.5)cardN(330,680,back(pr(Z('e5'),2.5,2.7)),'9こ中 3こ',{z:92,col:RE});kuro(t,330,320,.6)},
 e6(t){hira(t);mure(t,{sit:id=>hash(id*1.7)>.5,up:()=>1});kuro(t,960,280,.75);cardN(1500,260,pv('e6',.25,.2),'40億組',{z:120,col:RE})},
 e7(t){bg('cream');const n=Math.min(20,Math.floor(pr(t,v_('e7')-.1,v_('e7')+1.5)*20+.01));for(let i=0;i<n;i++){const x=300+(i%10)*146,y=390+Math.floor(i/10)*260,s=1+Math.floor(hash(i+4)*3);TE(x-32,y,.62,s,-.05,{sh:0});TE(x+36,y,.62,s,.05,{sh:0,fl:1})}cardN(960,150,1,n+'回',{z:130,col:RE});kuro(t,1660,170,.40)},
 e8(t){kao(t,'e8',{aL:1.9,aR:1.9,m:'wow'})},
 e9(t){aikoB(t,1.55)},
 e10(t){aikoB(t,.95,()=>doll(420,930,1.35,{m:'worry',aL:.3,aR:1.6}),1180)},
 e11(t){aikoB(t,1.1,()=>kuro(t,420,330,.75),1230);cardN(480,720,pv('e11',.25,.5),'157回目',{z:130,col:RE})},
 e12(t){kao(t,'e12',{aL:2.3,aR:2.3})},
 e13(t){aikoB(t,1.1,()=>kuro(t,420,360,.8),1230)},
 e14(t){aikoB(t,.95,()=>doll(420,930,1.35,{m:'wow',aL:.3,aR:1.5}),1180)},
 e15(t){aikoB(t,1.1,()=>kuro(t,420,360,.8),1230)},
 e16(t){const u=eio(len('e16'));aikoB(t,mix(1.5,1.7,u))},
 // ---- 6. 必勝法 ----
 f1(t){mori(t,{m:'ok',aL:2.4,aR:.4},{nk:13,s:'d',m:{sit:id=>hash(id*1.7)>.12,d:.8}});note('13回 勝った',1540,170,80,{tape:0,r:.03,bg:'#ffe58a'})},
 f2(t){mori(t,{m:'ok',aL:.3,aR:.3},{nk:13,m:{sit:id=>hash(id*1.7)>.12,d:.8}});kuro(t,1440,300,.7)},
 f3(t){bg('navy');glow(960,420,900,.4,'255,220,120');doll(960,905,1.5,{m:'ok',aL:.9,aR:2.1});for(let i=0;i<9;i++)star4(300+hash(i)*1320,120+hash(i+5)*560,16+14*Math.sin(t*5+i),'#ffe27a')},
 f4(t){bg('cream');clerkS(960,520,1.3)},
 f5(t){bracket(t,pr(t,v_('f5'),v_('f5')+2.0));kuro(t,300,300,.55)},
 f6(t){bracket(t,1,1);kuro(t,300,300,.55)},
 f7(t){kao(t,'f7',{aL:2.5,aR:2.5})},
 f8(t){bg('cream');clerkS(960,520,1.15);cardN(1530,320,pv('f8',.25,.2),'1つ',{z:150,col:RE})},
 f9(t){bg('cream');const q=pr(t,v_('f9')+.2,v_('f9')+1.2);[[1,'グー',35,'#c94f3a'],[3,'パー',33,'#2f7f86'],[2,'チョキ',32,'#d8b23a']].forEach(([s,n,p,col],i)=>{const x=680+i*330,h=(p-24)*44*eio(q);card(x,770-h/2,200,Math.max(4,h),col,0);TE(x,770-h-30,1.0,s,0);note(n,x,820,62,{tape:0,r:0});if(q>=1)big_(p+'%',x,770-h/2,72,'#fff')});kuro(t,300,320,.6)},
 f10(t){const u=t>TM.v0+0&&len('f10')>.42;if(u)kao(t,'f10',{aL:.6,aR:2.8,m:'ok'},()=>TE(1340,350,1.6,3,.2));else{bg('kraft');doll(960,905,1.5,{m:'flat',aL:.3,aR:1.9})}},
 f11(t){bg('cream');clerkS(480,480,.8);TE(960,640,1.7,3,0);cardN(1440,480,pv('f11',.25,1.2),'×5',{z:260,col:RE})},
 f12(t){kao(t,'f12',{aL:2.7,aR:2.7})},
 f13(t){bg('cream');const u=eio(pr(t,v_('f13')+.2,v_('f13')+1.2));cardN(900,420,1,'80億分の',{z:170});cardN(1450,420,1,u<.6?'1':'5',{z:240,col:RE});at(960,760,1,()=>{for(let i=0;i<300;i++){c.fillStyle=i==150?RE:'#b9ab8a';c.beginPath();c.arc(-840+(i%60)*28.4,-70+Math.floor(i/60)*30,i==150?11:7,0,7);c.fill()}});kuro(t,300,190,.42)},
 f14(t){bg('kraft');doll(960,905,1.5,{m:'flat',aL:.12,aR:.12,lean:.03})},
 f15(t){kao(t,'f15',{aL:.7,aR:2.8},()=>TE(1340,350,1.7,3,.2+Math.sin(t*20)*.06))},
 f16(t){const u=Z('f16'),D=nx_('f16')-s_('f16'),T=x=>11*Math.pow(cl(x/(D-.5)),1.45),n=Math.min(10,Math.floor(T(u))),v=T(u)-n,sc=u*900,den=1-.93*eio(pr(u,.3,D-.3));hira(t,{x:sc*.8,hy:400});mure(t,{hy:400,d:den,sit:id=>hash(id*1.7)>.25,x:sc*.94});noko(t,Math.min(24,13+n+(v>.5?1:0)));const x=1900-v*(v<.5?1180:900)-(v>.5?0:0);const fx=v<.5?mix(2050,1290,v*2):mix(1290,1440,(v-.5)*2),fy=v<.5?930:930-Math.sin((v-.5)*6.28)*170;at(0,0,1,()=>aite(n+1,fx,fy,1.35,{h:1,m:v>.5?'wow':'ok',lean:v>.5?(v-.5)*1.6:0,wk:Math.sin(t*14)*.4}));ate(640,930-Math.abs(Math.sin(t*13))*14,1.45,3,{m:'angry',aL:.6+Math.sin(t*13)*.5,aR:v>.36&&v<.75?1.9:2.6,wk:Math.sin(t*13)*.5});if(v>.5)note('パー！',1130,200,110,{tape:0,r:-.06,bg:YE})},
 f17(t){mori(t,{m:'worry',aL:.5,aR:.5,lean:Math.sin(t*5)*.03},{nk:24,m:{d:.06,sit:()=>1}});ase(t,960,905,1.15)},
 // ---- 7. ひろい ----
 g0(t){const u=eio(len('g0'));hira(t,{hy:mix(470,520,u)});doll(960,mix(930,760,u),mix(1.2,.42,u),{m:'flat',aL:.2,aR:.2});kaze(t);noko(t,24)},
 g1(t){hira(t,{hy:470});doll(960,905,1.25,{m:'worry',aL:.3,aR:.3});kaze(t);noko(t,24)},
 g2(t){hira(t,{hy:470});doll(700,905,1.2,{m:'flat',aL:.3,aR:.3});kuro(t,1340,340,.75);noko(t,24)},
 g2a(t){hira(t,{hy:470});c.save();c.translate(0,0);mure(t,{hy:462,by:640,rows:8,k:.42,up:()=>4,b:8,sp:1.1});c.restore();doll(420,905,1.2,{m:'ok',aL:.3,aR:2.5+Math.sin(t*7)*.25});kuro(t,1380,250,.6);noko(t,24)},
 g3(t){tonari(t,2,'約2km');kuro(t,960,260,.6)},
 g4(t){kao(t,'g4',{aL:2.2,aR:2.2})},
 g5(t){bg('cream');clerkS(960,520,1.2)},
 g6(t){aruk(t,Z('g6'),{s:'d',n:24});const u=Z('g6');kmC(1560,170,back(pr(u,.3,.5)),'2km')},
 g7(t){const u=t-v_('g7');if(u<.95)tai(t,2,3,1,u+.1,{w:.45,id:5});else{hira(t,{hy:470});hitoL(1480,900,1.1,5,{sit:1,m:'sad'});doll(760,905,1.25,{m:'ok',aL:.4,aR:2.2});noko(t,25)}},
 g8(t){tonari(t,3,'約3km','d',8);kuro(t,960,260,.6)},
 g9(t){kao(t,'g9',{aL:2.4,aR:2.4})},
 g10(t){tenZ(t,0);kuro(t,300,300,.55)},
 g11(t){tenZ(t,pr(t,v_('g11'),v_('g11')+1));kuro(t,300,300,.55)},
 g12(t){tenZ(t,1+pr(Z('g12'),.1,3.2)*3)},
 g13(t){hira(t,{hy:470,s:'e'});doll(960,905,1.25,{m:'worry',aL:.3,aR:1.2});noko(t,25)},
 g14(t){hira(t,{hy:470,s:'e'});doll(700,905,1.2,{m:'flat',aL:.2,aR:.2});kuro(t,1340,340,.75);noko(t,25)},
 g15(t){const u=Z('g15'),B=[[0,'3km',25],[1.1,'4km',26],[2.3,'6km',27],[3.7,'8km',28],[5.3,'11km',29],[7.2,'16km',30]],D=nx_('g15')-s_('g15');let i=0;B.forEach((b,n)=>{if(u>=b[0])i=n});const z=(B[i+1]?.[0]??D)-B[i][0],v=u-B[i][0],s=u<4.2?'e':'n',st=z-.62,on=v>=st,V=420,dx=Math.max(0,st-v)*V;let X=0;for(let j=0;j<i;j++)X+=((B[j+1][0]-B[j][0])-.62)*V;X+=Math.min(v,st)*V;hira(t,{s,hy:470,x:X});if(on)ate(760,905,1.25,3,{m:'ok',aL:.4});else walkD(t*1.35,u>5?'flat':'ok');noko(t,B[i][2]+(v>z-.42?1:0));kmC(1560,170,back(pr(v,0,.16)),B[i][1]);aite(i+2,1380+dx,905,1.15,{h:on?1:0,m:v>z-.3?'sad':'ok'});if(v>z-.42)katya(1130,230,back(pr(v,z-.42,z-.3)))},
 g15a(t){yoruB(t,()=>{doll(560,905,1.25,{m:'flat',aL:.3,aR:.3});at(1300,905,1,()=>{c.scale(-1,1);aite(8,0,0,1.25,{h:4,tk:talk('hito'),m:'ok'})});onigiri(1300-108,905-404,.72,-.1+Math.sin(t*3)*.04)});noko(t,31)},
 g15b(t){yoruB(t,()=>{doll(560,905,1.25,{m:'ok',aL:.3,aR:1.8});const[a,b]=handR(560,905,1.25,1.8);onigiri(a+50,b-34,.72,.1);hand(a,b,26);aite(8,1300,905,1.25,{m:'ok'})});noko(t,31)},
 g16(t){yoruB(t,()=>{doll(960,905,1.25,{m:'flat',aL:.5,aR:.5,lean:.05})},{fg:1});noko(t,32)},
 // ---- 8. 決勝の あいて ----
 h1(t){bg('cream');clerkS(560,480,.85);cardN(1330,500,pv('h1',.25,.4),'2人',{z:280,col:RE})},
 h2(t){kao(t,'h2',{aL:2.7,aR:2.7})},
 h3(t){yoruB(t,()=>doll(960,905,1.25,{m:'worry',aL:1.4,aR:1.4,lean:Math.sin(t*3)*.06}));noko(t,32)},
 h4(t){tonari(t,10,'約30km','n');kuro(t,960,260,.6)},
 h5(t){yoruB(t,()=>doll(700,905,1.25,{m:'worry',aL:.4,aR:1.6}));noko(t,32)},
 h6(t){bg('navy');clerkS(960,520,1.2)},
 h7(t){kao(t,'h7',{aL:1.9,aR:1.9,m:'wow'})},
 h8(t){bg('navy');clerkS(560,480,.85);at(1330,520,pv('h8',.25,.2),()=>{disc(0,0,290,'#20284e',14);for(let i=0;i<3;i++){const w=(t*.4+i/3)%1;fade(Math.sin(w*3.14),()=>big_('z',-110+i*110+w*30,110-w*220,120+w*50,'#fff',{r:.12}))}})},
 h8a(t){kao(t,'h8a',{aL:2.5,aR:2.5})},
 h9(t){const u=Z('h9'),D=nx_('h9')-s_('h9'),q=u/D;aruk(t,u,{s:q<.62?'n':'m',m:'flat',st:1,q});const T=x=>1980-(u-x)*235;const p=(x,f)=>{const X=T(x);if(X>-500&&X<2300)f(X)};p(1.6,X=>{spr('tentB',X,800,430,{id:890});glow(X-60,740,260,.5,'255,190,100')});p(3.6,X=>{hitoS(X,840,.8,4,{sit:1,m:'sad'});hitoS(X+140,846,.8,9,{sit:1,m:'sad'})});p(5.4,X=>futago(t,X,850,.95));p(8.6,X=>{spr('tentB',X,790,380,{id:891,fl:1})});p(10.0,X=>hitoS(X,846,.8,17,{sit:1,m:'sad'}));walkD(t,'flat');kmC(1560,170,1,Math.ceil(30*(1-q))+'km')},
 h10(t){hira(t,{s:'m',hy:470});doll(760,905,1.25,{m:'worry',aL:.4,aR:.4,lean:.06+Math.sin(t*5)*.02});},
 h11(t){const u=eio(pr(Z('h11'),.2,2.0));hira(t,{s:'m',hy:470});cam(mix(960,1380,u),mix(540,640,u),mix(1,1.7,u),()=>{doll(500,905,1.1,{m:'wow',aL:.4,aR:.4});neruN(t,1400,850,.8)})},
 h12(t){asa(t,()=>nekoA(t,960,880,1.0,-1))},
 h13(t){kao(t,'h13',{aL:2.0,aR:2.0,m:'wow'})},
 h14(t){asa(t,()=>{nekoA(t,1180,880,.95,-1);kuro(t,520,340,.75)});cardN(520,720,pv('h14',.25,.5),'32連勝',{z:130,col:RE})},
 h15(t){kao(t,'h15',{aL:2.4,aR:2.4,m:'wow'})},
 h16(t){asa(t,()=>{nekoA(t,1230,890,.95,t>v_('h16')+.3?0:-1);kuro(t,520,340,.75)});if(t>v_('h16')+.3)cardN(560,720,pv('h16',.25,.35),'グー',{z:150,col:RE})},
 h17(t){asa(t,()=>{doll(560,905,1.4,{m:'wow',aL:.3,aR:.3});nekoA(t,1330,880,.8,0)})},
 h18(t){kao(t,'h18',{aL:.6,aR:2.8,m:'ok'},()=>TE(1340,350,1.6,3,.2))},
 h19(t){bg('cream');clerkS(430,440,.72);[[0,'グー'],[1,'パー']].forEach(([u,s],i)=>{ude(900+i*290,560,1.0,u);note(s,900+i*290,880,64,{tape:0,r:0})});at(1550,560,pv('h19',.25,.7),()=>{ude(0,0,1.0,0);TE(0,-60,.9,2,0);line([[-130,-150],[130,150]],24,RE);line([[130,-150],[-130,150]],24,RE)});note('チョキ',1550,880,64,{tape:0,r:0})},
 h20(t){kao(t,'h20',{aL:2.6,aR:2.6})},
 // ---- 9. 決勝戦 ----
 j1(t){const u=eio(len('j1'));cam(960,mix(540,600,u),mix(1,1.18,u),()=>asa(t,()=>{ate(520,905,1.35,1,{m:'angry',aL:.4});nekoA(t,1370,890,.9,0)}))},
 j2(t){kao(t,'j2',{aL:.6,aR:2.8},()=>TE(1340,350,1.8,3,.2))},
 j3(t){const u=Z('j3');fill('#2f7f86');c.fillStyle='#b8452f';c.beginPath();c.moveTo(1040,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(880,H);c.fill();TE(520,720,2.6,3,.1);ude(1400,620,1.5,eio(pr(u,.7,1.1)),-.08+(u>.7&&u<1.3?Math.sin(t*40)*.03:0))},
 j4(t){kao(t,'j4',{aL:2.1,aR:2.1,m:'wow'})},
 j5(t){asa(t,()=>{doll(420,905,1.2,{m:'worry',aL:.3,aR:.3});nekoA(t,1500,890,.8,1);kuro(t,960,330,.72)})},
 j6(t){asa(t,()=>{ate(520,905,1.35,1,{m:'angry',aL:.4,aR:2.4+Math.abs(Math.sin(t*6))*.4});const q=Math.sin((t-s_('j7'))*4.4+1.3);nekoA(t,1370,890,.9,.5+.5*q,{uy:q*18})})},
 j7(t){const u=Z('j7'),q=.5+.5*Math.sin(u*4.4+1.3);cam(1330,560,mix(1,1.25,eio(pr(u,.2,1.6))),()=>asa(t,()=>{doll(640,905,1.2,{m:u>1.4?'wow':'angry',aL:.3,aR:.3});nekoA(t,1370,890,.95,q,{uy:Math.sin(u*4.4+1.3)*22})}));note(q>.5?'パー':'グー',1600,230,120,{tape:0,r:-.05,bg:'#ffe58a'})},
 j8(t){kao(t,'j8',{aL:1.9,aR:1.9,m:'wow'})},
 j9(t){fumi(t,()=>kuro(t,520,360,.8))},
 j9a(t){fumi(t,()=>kuro(t,520,360,.8));heart(t)},
 j10(t){const u=t-v_('j10'),L=e_('j10')-v_('j10'),q=u<L*.36?0:u<L*.72?1:0;bg('navy');glow(960,520,900,.3,'120,150,255');ude(900,500,2.0,q,-1.35+Math.sin(t*2)*.03,640);doll(300,905,1.15,{m:'angry',aL:.3,aR:.5})},
 j11(t){kao(t,'j11',{aL:.6,aR:2.8},()=>TE(1340,350,1.8,3,.2))},
 j12(t){const u=Z('j12'),q=out(pr(u,.1,2.2));fill('#141b3c');c.fillStyle='#4a1a28';c.beginPath();c.moveTo(1040,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(880,H);c.fill();glow(960,520,800,.35*q,'255,230,160');TE(mix(-200,560,q),760,2.8,3,.12);ude(mix(2150,1390,q),600,1.6,0,-.1);if(u>2.4){const k=back(pr(u,3.2,3.45));katya(560,170,k)}},
 j13(t){asa(t,()=>{ate(560,905,1.35,3,{m:'flat',aL:.3});nekoA(t,1370,890,.9,0)})},
 j14(t){bg('cream');clerkS(560,480,.9);cardN(1330,500,pv('j14',.25,.3),'33勝',{z:240,col:RE})},
 j15(t){kao(t,'j15',{aL:2.7,aR:2.7},()=>kami(t,s_('j15')))},
 j16(t){const u=Z('j16'),z=mix(1.25,1,eio(pr(u,0,2)));cam(960,560,z,()=>{hira(t,{s:'m'});mure(t,{up:id=>1+Math.floor(hash(id*5)*3),v:7,b:16});paper(()=>{c.rect(780,870,360,220)},'#f2c230');big_('1',960,950,120,INK);doll(960,880-Math.abs(Math.sin(t*6))*18,1.15,{m:'ok',aL:2.6+Math.sin(t*8)*.2,aR:2.6-Math.sin(t*8)*.2});nekoA(t,1500,960,.62,-1)});kami(t,s_('j16'));if(u>.4)cardN(960,140,back(pr(u,.4,.6)),'世界一',{z:140,bg:YE,col:RE})},
 // ---- 10. ドーナツは だれのもの ----
 k0(t){const u=out(len('k0'));cam(960,mix(640,560,u),mix(1.5,1.1,u),()=>tukue(t,0,{f:()=>hako(960,800,1.15,()=>dona(0,-112,.62,{m:.35}))}));sparkleS(t,960,520)},
 k1(t){tukue(t,()=>doll(760,960,1.6,{m:'ok',aL:1.2,aR:1.9}),{y:850,f:()=>{const[a,b]=handR(760,960,1.6,1.9);dona(a+90,b-60,.85,{m:.35});hand(a,b,32)}})},
 k2(t){tukue(t,()=>{doll(520,960,1.5,{m:'wow',aL:1.2,aR:1.7});kuro(t,1330,430,.95)},{y:850,f:()=>{const[a,b]=handR(520,960,1.5,1.7);dona(a+70,b-60,.7,{m:.35});hand(a,b,30)}})},
 k3(t){tukue(t,()=>{doll(520,960,1.5,{m:'wow',aL:.6,aR:1.7});clerkS(1330,430,.95)},{y:850,f:()=>{const[a,b]=handR(520,960,1.5,1.7);dona(a+70,b-60,.7,{m:.35});hand(a,b,30)}})},
 k4(t){const u=eio(len('k4'));bg('cream');clerkS(960,540,mix(1.15,1.4,u))},
 k5(t){tukue(t,()=>{doll(520,960,1.5,{m:'worry',aL:.4,aR:1.7});clerkS(1330,430-Math.abs(Math.sin((t-v_('k5'))*6))*20,.95)},{y:850,f:()=>{const[a,b]=handR(520,960,1.5,1.7);dona(a+70,b-60,.7,{m:.35});hand(a,b,30)}})},
 k6(t){const u=Z('k6');fill('#46598f');c.fillStyle='#1b1a22';c.beginPath();c.moveTo(1040,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(880,H);c.fill();TE(520,760,2.5,1,.1);clerkS(1480,330,.75);card(1480,740,420,360,'#fffdf6',.03,{f:()=>TE(0,110,1.4,3,0,{sh:0})});if(u>.9)at(520,190,back(pr(u,.9,1.05)),()=>cardN(0,0,1,'まけ',{z:140,col:'#1d5f9a',r:-.08}))},
 k7(t){kao(t,'k7',{aL:2.5,aR:2.5})},
 k8(t){ticket2(t,s_('k8'),[['世界一に',-210,96,INK],['なりたい',-80,96,INK]],'世界 2位',TM.stampT||e_('k8')+.4)},
 // ---- おまけ ----
 m0(t){tukue(t,()=>{doll(480,960,1.4,{m:'worry',aL:.12,aR:.12,lean:-.05});clerkS(1330,350,.85)},{y:850,f:()=>dona(1330,785,.55,{m:.35})})},
 m1(t){const u=eio(pr(t,v_('m1')+.4,v_('m1')+1.1));tukue(t,()=>{doll(480,960,1.4,{m:u>.5?'wow':'worry',aL:.2,aR:.3});clerkS(1330,400,.9)},{y:850,f:()=>{hanD(mix(1330,860,u),770,.6,-1);hanD(1330+u*14,770,.6,1)}})},
 m2(t){kao(t,'m2',{aL:2.0,aR:2.0,m:'wow'})},
 m3(t){tukue(t,()=>{doll(480,960,1.4,{m:'ok',aL:.3,aR:1.7});clerkS(1330,400,.9)},{y:850,f:()=>{const[a,b]=handR(480,960,1.4,1.7);hanD(a+110,b-20,.6,-1);hand(a,b,28);hanD(1340,770,.6,1)}})},
 m4(t){kao(t,'m4',{aL:1.2,aR:2.4,m:'ok'},()=>{hanD(1400,430,.95,-1,{r:.2});for(let i=0;i<6;i++)star4(300+hash(i)*300,200+hash(i+5)*400,20,'#fff3b0')})},
 m5(t){tukue(t,()=>{doll(560,960,1.45,{m:'ok',aL:.3,aR:.3});clerkS(1300,430,.9)},{y:850,f:()=>{}})},
 m6(t){tukue(t,()=>{doll(560,960,1.45,{m:'ok',aL:.3,aR:.3});clerkS(1300,430,.9)},{y:850})},
 m7(t){tukue(t,()=>{doll(560,960,1.45,{m:'worry',aL:.3,aR:1.2});clerkS(1300,430,.9)},{y:850})},
 m8(t){bg('cream');clerkS(520,450,.75);[...Array(4).keys()].forEach(i=>card(1000+i*230-((t*40)%230),700,205,150,i%2?'#5b8f5a':'#5b8f5a',0,{f:()=>{for(const e of[-60,0,60]){c.fillStyle='#e9f3f8';c.fillRect(e-24,-46,48,50)}for(const e of[-62,62]){c.fillStyle='#2b2f3a';c.beginPath();c.arc(e,78,20,0,7);c.fill();c.fillStyle='#8b93a5';c.beginPath();c.arc(e,78,8,0,7);c.fill()}}}));cardN(1290,360,pv('m8',.25,.9),'約200日',{z:170,col:RE})},
 m9(t){const u=eio(len('m9'));cam(960,mix(600,540,u),mix(1.25,1,u),()=>{yozora(t);hira(t,{s:'n',hy:430});retu(t)})},
 m10(t){yozora(t);hira(t,{s:'n',hy:430});retu(t);glow(960,760,420,.45,'255,190,100');futago(t,960,880,1.15)},
 fin(t){const u=Z('fin'),q=eio(pr(u,1,9));cam(960,mix(600,482,q),mix(1.35,1,q),()=>{yozora(t);hira(t,{s:'n',hy:430});retu(t);glow(960,760,420,.45,'255,190,100');futago(t,960,880,mix(1.15,.8,q),{sit:0});doll(540,900,.85,{back:1,aL:.2,aR:.2});clerkS(1390,700,.4)})}
};
// ---- scene.js だけで使う部品 ----
function nx_(k){return S[TM.id[k]+1]??T}
function sparkleS(t,x,y){for(let i=0;i<7;i++)star4(x-420+hash(i)*840,y-240+hash(i+3)*300,10+14*Math.abs(Math.sin(t*3+i)),'#fff3b0')}
function face2(t,k,s){bg('kraft');clerkS(760,520,1.15);cardN(1420,430,pv(k,.25,.1),s,{z:170,col:RE})}
function ase(t,x,y,k){for(let i=0;i<4;i++){const q=(t*.9+i*.27)%1,e=i%2?1:-1;fade(1-q,()=>{c.fillStyle='#8fd0f2';c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.ellipse(x+e*(110+q*40)*k,y-(390-q*120)*k,11*k,17*k,0,0,7);c.stroke();c.fill()})}}
function kotaS(t,i){for(const r of[150,115]){c.fillStyle='rgba(255,130,50,.18)';c.beginPath();c.arc(0,10,r*(1+.05*Math.sin(t*5+i)),0,7);c.fill()}paper(()=>{c.moveTo(-86,-30);c.lineTo(86,-30);c.quadraticCurveTo(92,30,116,66);c.lineTo(-116,66);c.quadraticCurveTo(-92,30,-86,-30)},['#c94f3a','#2f7f86','#d8b23a','#46598f'][i%4],12);paper(()=>c.roundRect(-104,-48,208,26,8),'#a8733f',10)}
function speak(x,y,t){for(let i=0;i<3;i++){const q=(t*1.2+i/3)%1;fade(1-q,()=>{c.strokeStyle='#fff6d8';c.lineWidth=12;c.beginPath();c.arc(x-190,y+10,220+q*260,-.5,.5);c.stroke();c.beginPath();c.arc(x-190,y+10,220+q*260,Math.PI-.5,Math.PI+.5);c.stroke()})}}
// 上から見た広場
function uemi(t,o){c.drawImage(IM.plnG,-60,-60,2100,1240);mul('#e9d6a8',.35);const R=o.r??-1;for(let j=0;j<34;j++)for(let i=0;i<60;i++){const id=j*61+i,x=i*32.6+(j%2)*16+jit(id,3),y=16+j*32.4,on=o.p&&Math.hypot(x-900,y-560)<R;c.fillStyle='rgba(20,10,0,.28)';c.beginPath();c.arc(x+3,y+4,11,0,7);c.fill();c.fillStyle=on?['#ffd84a','#ff8f5a','#fff3b0'][id%3]:CLO[Math.floor(hash(id)*12)];c.beginPath();c.arc(x,y,on?13:11,0,7);c.fill();c.fillStyle=HRC[Math.floor(hash(id+7)*6)];c.beginPath();c.arc(x,y,6,0,7);c.fill()}}
function tokeiB(t,x,y,k,s){at(x,y,k,()=>{disc(0,0,130,'#fffdf4',18);for(let i=0;i<12;i++)line([[Math.sin(i*P2/12)*98,-Math.cos(i*P2/12)*98],[Math.sin(i*P2/12)*112,-Math.cos(i*P2/12)*112]],8,INK);const a=Math.min(s,60)*P2/60;c.fillStyle='rgba(226,59,50,.22)';c.beginPath();c.moveTo(0,0);c.arc(0,0,92,-Math.PI/2,a-Math.PI/2);c.fill();line([[0,0],[Math.sin(a)*88,-Math.cos(a)*88]],10,RE);disc(0,0,10,INK,2)})}
function ponR(t,n){for(let i=0;i<n;i++){const q=(t*.55+hash(i*3+1))%1,x=140+hash(i+20)*1640,y=mix(420,210+hash(i+9)*130,q);fade(Math.sin(q*3.14)*.95,()=>at(x,y,.45+q*.55,()=>note('ぽん',0,0,64,{tape:0,r:jit(i+60,.12)})))}}
// 半分になる帯
function obi(n,u){const Lw=n=>1560/Math.pow(2,n),w=Lw(n),x0=960-w/2+(u>0?0:0),y=600,h=250,seg=(x,ww,yy,r,a)=>fade(a,()=>at(x+ww/2,yy,1,()=>{c.save();sh(16,9,.4);c.fillStyle='#faf7ee';c.fillRect(-ww/2-8,-h/2-8,ww+16,h+16);c.restore();c.save();c.beginPath();c.rect(-ww/2,-h/2,ww,h);c.clip();c.fillStyle='#d9e6da';c.fillRect(-ww/2,-h/2,ww,h);for(let i=0;i<Math.ceil(ww/46)+1;i++)for(let j=0;j<2;j++)hitoS(-ww/2+i*46+(j?23:0)+10,h/2-70+j*62,.42,i*3+j+Math.floor(x)%5,{});c.restore()},r));
 if(u<=0){seg(x0,w,y,0,1);return}seg(x0+w/4*eio(cl(u*2-1)),w/2,y,0,1);seg(x0+w/2+u*50,w/2,y+u*u*420,u*.3,1-pr(u,.5,1))}
function pol3(t,n){bg('cream');const K=i=>i<n?1:back(pr(t,v_('d'+(5+i))-.1,v_('d'+(5+i))+.15));if(n>=1)pola(t,400,540,K(1),-.04,'6回','1億3000万人',()=>{c.drawImage(IM.skyd,-300,-300,640,420);spr('fuji',0,150,560,{id:870});for(let i=0;i<12;i++)hitoS(-250+i*46,150,.36,i*3,{})});
 if(n>=2)pola(t,960,540,K(2),.02,'17回','6万人',()=>c.drawImage(IM.stad,-300,-290,600,450));if(n>=3)pola(t,1520,540,K(3),-.02,'28回','30人',()=>{c.fillStyle='#2f5a48';c.fillRect(-250,-280,500,420);line([[-200,-240],[200,-240]],5,'rgba(255,255,255,.5)');for(let j=0;j<4;j++)for(let i=0;i<8;i++)if(j*8+i<31)hitoS(-206+i*59+(j%2)*10,-60+j*66,.36,j*8+i,{})});clerkS(1760,150,.30)}
function aikoB(t,k,f,x=960){fill('#c65c7c');for(let i=0;i<14;i++){c.save();c.translate(x,520);c.rotate(i*P2/14);c.fillStyle='#d0698a';c.beginPath();c.moveTo(0,0);c.lineTo(1700,-150);c.lineTo(1700,150);c.fill();c.restore()}shd(x,900,560*k,.35);futago(t,x,890,k);if(f)f()}
function aite9(t,u){bg('cream');const X=900,Y=300,D=230;[1,2,3].forEach((s,i)=>{TE(X+i*D+D*.42,Y-50,.8,s,0);TE(X-100,Y+i*D*.86+140,.8,s,0)});[1,2,3].forEach((a,j)=>[1,2,3].forEach((b,i)=>{const on=a==b&&u*3>j+.2,x=X+i*D+D*.42,y=Y+j*D*.86+88;card(x,y,D-36,D*.86-36,on?'#ffd84a':'#efe6d0',0,{f:()=>{TE(-44,on?38:56,.70,a,-.05,{sh:0});TE(46,on?38:56,.70,b,.05,{sh:0,fl:1});if(on)tx('あいこ',0,72,38,RE,{f:DG})}})}))}
// 勝ちぬきの表
function bracket(t,u,o){bg('cream');const X=i=>400+i*76,n=16,win=[11,5,2,1,0],pk=Math.floor(t*3)%16;const w=o?pk:11,B=860;for(let l=0;l<4;l++){const m=n>>l,y=B-60-l*150;for(let i=0;i<m;i++){const st=1<<l,x=X(i*st+(st-1)/2),x2=X((i>>1)*st*2+(st*2-1)/2),on=(w>>l)==i;const q=cl(u*5-l);if(q<=0)continue;fade(1,()=>{line([[x,y],[x,y-150*Math.min(1,q)]],on?14:6,on?RE:'#b9ab8a');if(q>=.9)line([[x,y-150],[x2,y-150]],on?14:6,on?RE:'#b9ab8a')})}}for(let i=0;i<16;i++)hitoS(X(i),B+10,.32,i*3+1,{m:i==w?'wow':'ok',h:i==w&&u>=1?3:0});if(u>=1)at(X(7.5),150,1,()=>{star4(0,0,64+6*Math.sin(t*6),'#e8a018')})}
function kaze(t){for(let i=0;i<6;i++){const q=(t*.35+hash(i))%1,x=mix(-300,2200,q),y=200+hash(i+4)*560;fade(Math.sin(q*3.14)*.6,()=>curve([[x,y],[x+90,y-16],[x+180,y+10],[x+290,y-8],[x+330,y]],7,'rgba(255,255,255,.85)'))}}
function tonari(t,km,s,sk='d',id=5){hira(t,{hy:520,s:sk});ate(380,905,1.15,1,{m:'worry',aL:.3});if(km<10)hitoL(1650,mix(620,600,cl(km/5)),mix(.30,.20,cl((km-2)/2)),id,{h:4});else fade(1,()=>{disc(1650,556,9,'#ffe27a',5);glow(1650,556,90,.6,'255,220,120')});const u=eio(pr(t2x,S[Math.max(0,S.findIndex((q,n)=>t2x>=q&&t2x<E[n]))]+.2,S[Math.max(0,S.findIndex((q,n)=>t2x>=q&&t2x<E[n]))]+1.1));pen([[560,840],[mix(560,1600,u),mix(840,640,u)]],14,RE,1,400);kmC(1140,560,back(pr(u,.7,1)),s)}
// 歩く
function walkD(t,m,x=760){doll(x,905-Math.abs(Math.sin(t*7))*9,1.25,{m,aL:.25+Math.sin(t*7)*.45,aR:.25-Math.sin(t*7)*.45,wk:Math.sin(t*7)*.42})}
function aruk(t,u,o){hira(t,{s:o.s,hy:470,x:u*268});if(!o.st){walkD(t,o.m||'ok');if(o.n)noko(t,o.n)}}
function yoruB(t,f,o={}){hira(t,{s:'n',hy:470});glow(960,820,700,.28,'255,200,120');f()}
function tenZ(t,z){bg('cream');const P=[];for(let i=0;i<64;i++)P.push([470+(i%8)*158+(hash(i+3)-.5)*90,120+Math.floor(i/8)*102+(hash(i+70)-.5)*62,hash(i*7.7)]);const ord=[...P.keys()].sort((a,b)=>P[a][2]-P[b][2]),n=64/Math.pow(2,Math.floor(z)),fr=z%1,al=ord.slice(0,n),nx=n/2;c.save();c.strokeStyle=RE;c.lineWidth=9;c.lineCap='round';if(fr<.25||fr>=0)for(let i=0;i<n;i++){const a=P[al[i]];let b=null,m=1e9;for(let j=0;j<n;j++)if(j!=i){const q=P[al[j]],d=Math.hypot(a[0]-q[0],a[1]-q[1]);if(d<m){m=d;b=q}}if(b){c.globalAlpha=.75;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}c.restore();P.forEach((p,i)=>{const r=ord.indexOf(i),on=r<n;c.globalAlpha=on?1:.22;disc(p[0],p[1],on?17:10,on?'#2f7f86':'#b9ab8a',7);c.globalAlpha=1});note('のこり '+n,1640,900,64,{tape:0,r:-.03,bg:'#ffe58a'})}
function asa(t,f){hira(t,{s:'m',hy:470});f()}
function fumi(t,f){const q=.5+.5*Math.sin(t*5.2);asa(t,()=>{nekoA(t,1300,890,1.0,q,{uy:Math.sin(t*5.2)*22});f()})}
function heart(t){for(let i=0;i<4;i++){const q=(t*.5+i/4)%1;fade(Math.sin(q*3.14),()=>at(1500+hash(i)*220,420-q*260,.8+hash(i+3)*.5,()=>{c.fillStyle='#e8576f';c.beginPath();c.moveTo(0,34);c.bezierCurveTo(-60,-8,-34,-52,0,-22);c.bezierCurveTo(34,-52,60,-8,0,34);c.fill()}))}}
function kami(t,a){const u=t-a;for(let i=0;i<70;i++){const x=hash(i)*2000-40+Math.sin(u*2+i)*40,y=((hash(i+60)*1300+u*(260+hash(i+9)*240))%1300)-150;if(u<1&&y>u*1200)continue;c.save();c.translate(x,y);c.rotate(u*4+i);c.scale(1,Math.cos(u*6+i));c.fillStyle=['#ffd84a','#e23b32','#2f7f86','#fff','#c65c7c'][i%5];c.fillRect(-13,-9,26,18);c.restore()}}
function yozora(){}
function retu(t){for(let j=0;j<7;j++){const k=.14+j*.085,y=470+j*j*7.6;for(let i=0;i<Math.ceil(2100/(230*k))+1;i++){const id=j*50+i,x=i*230*k+(j%2)*90*k-60;if(j>3&&x>600&&x<1330)continue;if(hash(id+5)<.16){glow(x,y-20*k,150*k,.5,'255,180,90');spr('tentB',x,y+10,420*k,{id:900+j})}else if(hash(id+5)<.7)hitoS(x,y,k,id*3,{sit:hash(id)>.4,m:'flat'})}}mul('#4a5794',.45)}
