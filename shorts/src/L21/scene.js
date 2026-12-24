// 第21号「木星に 旗を立てたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1500,660,'a1','#ffe0a0'],['黒井',560,820,'a6','#fbf7ec',.04],['サテ',560,800,'a10','#cfe0fa']];
const HB=[['#c8622c','#d6763e'],['#2c3a78','#36468a'],['#8a5a34','#996842'],['#4a5a8a','#576898'],['#3a2a4a','#483858'],['#b4582a','#c4683a']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['木星へ 向かっています','大きい目は あらしです','地面は ありません','雲は 3まい あります','まだ 落ちています','旗は 上に いきました'][n-1],b=>{const y=b*22;
 if(n==1)fieldS(1400,520-y,1.05);
 if(n==2)jup(1420,520-y,270,'jupD');
 if(n==3)at(1420,560-y,1,()=>{fig(0,280,1.05,{su:1,m:'wow',aL:2.2,aR:2.2})});
 if(n==4)[['#f3e2c0',0],['#c8863e',1],['#8fa9dc',2]].forEach(([col,i])=>puffC(1420+(i-1)*30,330+i*170-y*(1+i*.3),120,col,i));
 if(n==5)at(1420,560,1,()=>{c.rotate(u*1.1);fig(0,220,.95,{su:1,m:'flat',aL:.8,aR:.8})});
 if(n==6)hata(1370,760-y*2.2,1.25,Math.sin(u*3)*.08)},{bp:[120,96,138,112,128,104][n-1]});
const puffC=(x,y,s,col,id)=>at(x,y,1,()=>{paper(()=>{for(const[a,b,q]of[[-1.1,0,.5],[-.45,-.32,.68],[.35,-.24,.6],[1.05,.02,.46],[0,.12,.62]]){c.moveTo(a*s+q*s,b*s);c.arc(a*s,b*s,q*s,0,7)}},col,14)});
const rok=(x,y,k,z)=>{paper(()=>{c.moveTo(x-280*k,y);c.quadraticCurveTo(x-60*k,y-250*k,x,y-262*k);c.quadraticCurveTo(x+70*k,y-250*k,x+290*k,y);c.closePath()},'#d8b27a',14);c.save();c.beginPath();c.moveTo(x-280*k,y);c.quadraticCurveTo(x-60*k,y-250*k,x,y-262*k);c.quadraticCurveTo(x+70*k,y-250*k,x+290*k,y);c.closePath();c.clip();c.drawImage(IM.sunaA,x-300*k,y-280*k,600*k,300*k);c.restore()};
// ひるの 庭
function niwaH(t,f,o={}){c.drawImage(IM.skyd,-140,-260,2360,1330);for(let i=0;i<3;i++)puff(300+i*640+Math.sin(t*.3+i)*20,150+(i%2)*90,70+i*12,60+i);yama_('#7fa86a',700);spr('house',330,830,430,{id:77});rim('lawn',800);if(f)f()}
function tukiB(t,f){uchu(t);tikyu(1500,250,120);rim('moonG',780);if(f)f()}
function kaseiB(t,f){c.fillStyle='#d9a878';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,0,800);g.addColorStop(0,'#b98058');g.addColorStop(1,'#ecc79c');c.fillStyle=g;c.fillRect(0,0,W,900);paper(()=>{c.moveTo(-40,800);c.lineTo(300,560);c.lineTo(520,540);c.lineTo(820,800);c.closePath()},'#a85a34',12);paper(()=>{c.moveTo(1100,800);c.lineTo(1420,480);c.lineTo(1600,470);c.lineTo(1980,800);c.closePath()},'#96492a',12);rim('marsG',780);if(f)f()}
// 赤い目。(ox,oy): ひとみの 向き、bl: まばたき
function me(t,z,ox,oy,bl){cam(1080-90,600-30+0,z,()=>{c.save();c.translate(990,570);c.rotate(Math.sin(t*.25)*.03);c.translate(-990,-570);c.drawImage(IM.akaS,-90,-30);c.restore();if(ox!==undefined){c.save();c.beginPath();c.ellipse(990,570,470,276,0,0,7);c.clip();disc(990+ox,570+oy,120,'#2a1410',10);c.fillStyle='#fff';c.beginPath();c.arc(990+ox-40,570+oy-44,26,0,7);c.fill();if(bl>0){c.fillStyle='#c8764a';c.fillRect(400,280,1200,300*bl);c.fillRect(400,860-300*bl,1200,300*bl)}c.restore()}})}
const mabata=u=>{const q=u%2.6;return q<.24?Math.sin(q/.24*Math.PI):0};
// 下に見える 木星の 雲。o: ちかづく
function kumoue(t,f,o={}){uchu(t,{v:2});const z=o.z||1;c.save();sh(30,-10,.4);c.beginPath();c.ellipse(960,1500,1900*z,1000*z,0,0,7);c.fillStyle='#faf7ee';c.fill();c.restore();c.save();c.beginPath();c.ellipse(960,1512,1900*z,1000*z,0,0,7);c.clip();c.drawImage(IM.simaJ,-90,420-(z-1)*300,2100,1180);const g=c.createLinearGradient(0,480,0,800);g.addColorStop(0,'rgba(255,240,214,.75)');g.addColorStop(1,'rgba(255,240,214,0)');c.fillStyle=g;c.fillRect(0,300,W,800);c.restore();if(f)f()}
const kiban=(x,y,w,s1,s2,k,col)=>{cardN(x,y,k,s1,{z:104,col:col||RE});if(s2)note(s2,x,y+150,52,{k,tape:0,r:.02})};
const ame=(u,n=46)=>{for(let i=0;i<n;i++){const x=hash(i*3)*2000-40,q=((u*(1.1+hash(i)*.5)+hash(i+7))%1),y=1160-q*1320;line([[x,y],[x-5,y+52]],6,'rgba(200,226,255,.75)')}};
const bolt=(x,y,k,id)=>{const P=[[0,0]];for(let i=1;i<7;i++)P.push([(hash(id+i)-.5)*190,i*110]);at(x,y,k,()=>{glow(0,330,520,.5,'220,230,255');line(P,44,'#faf7ee');line(P,24,YE)})};
const tama=(x,y,k)=>at(x,y,k,()=>{for(let i=0;i<3;i++)curveP([[-60+i*60,-150],[-80+i*60+Math.sin(t2*3+i)*12,-200],[-50+i*60,-250],[-70+i*60,-300]],10,'#9ab04a');paper(()=>{c.moveTo(0,-120);c.bezierCurveTo(100,-110,120,100,0,110);c.bezierCurveTo(-120,100,-100,-110,0,-120);c.closePath()},'#cfd8a2',12);line([[-60,-10],[-24,16],[4,-16],[34,14],[66,-8]],8,'#5b6a34')});
const curveP=(P,w,col)=>curve(P,w,col);
const husen=(x,y,s,col,i=0)=>{line([[x,y+s*1.1],[x+Math.sin(t2*2+i)*14,y+s*2.1]],5,'#faf7ee');paper(()=>c.ellipse(x,y,s*.86,s,0,0,7),col,11);paper(()=>{c.moveTo(x,y+s*.98);c.lineTo(x-14,y+s*1.18);c.lineTo(x+14,y+s*1.18);c.closePath()},col,6);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x-s*.34,y-s*.42,s*.14,s*.26,.5,0,7);c.fill()};
const koyo=(x,y,n,l,k,col)=>at(x,y,k,()=>{paper(()=>c.rect(-190,-170,380,340),'#fffdf6',12);c.fillStyle=col;c.fillRect(-190,-170,380,84);tx(l,0,-126,52,'#fff',{f:DG});tx(n,0,44,150,INK,{f:DG})},-.02);
// クッキーを たべる 手（q: 0 むね 1 口）
function oyatu(t,u,o={}){oti(t,'g',u,{v:260,flag:0,d:{noA:1,m:o.m||'ok'},km:o.km,x:900,b:.6,f:(x,y,k)=>{const q=o.q||0,X=x+mix(120,46,q),Y=y-mix(200,306,q)*k;if(q>.3&&!o.no){c.save();c.lineWidth=12;c.strokeStyle='#faf7ee';c.beginPath();c.arc(x+6*k,y-313*k,50*k,0,7);c.stroke();c.lineWidth=5;c.strokeStyle='#9fb4cc';c.stroke();c.restore()}if(!o.no){spr('kuki',X-14,Y+34,96,{id:31})}ude(x,y,k,1,X+(o.dx||0),Y+(o.dy||0),.28);hata(x-150*k,y-30*k+20,.9,0,{up:.3,v:7,fl:1});ude(x,y,k,-1,x-150*k,y-160*k,.1)}})}
const KEY={
 o0(t){const u=Z('o0');cam(960,540,mix(1.25,1,eio(pr(u,0,3))),()=>oti(t,'g',u,{v:1300,m:u<1.7?'ok':'worry',x:900,k:1.25,y:900}))},
 o1(t){sk(t,'o1',{m:'wow',aL:2.4,aR:2.4})},
 o2(t){ck(t,'navy',()=>{kiru(1360,520,330,.19)},560,500,1.05)},
 ttl(t){const u=Z('ttl');uchu(t);jup(960,1120,620,'jupD',Math.sin(u*.4)*.02);[...'木星に'].forEach((q,i)=>at(400+i*260,210,back(pr(u,.1+i*.1,.34+i*.1)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*8,240,'#fff',{f:DG,sw:46,st:'#15131c'})},(hash(i+5)-.5)*.1));at(850,480,back(pr(u,.7,.95)),()=>{sh(24,12,.5);tx('旗を 立てたい',0,0,190,YE,{f:DG,sw:44,st:'#15131c'})},-.03);const q=back(pr(u,1.4,1.7));if(q>0)hata(1610,860,1.3*q,.06)},
 // ---- 1. はた ----
 a0(t){const u=Z('a0'),z=eio(pr(u,.3,3.4));cam(mix(1010,960,z),mix(560,540,z),mix(1.9,1,z),()=>heya(t,()=>{const b=u>4.2&&u<6?Math.sin(pr(u,4.2,6)*Math.PI):0;fig(960,908,1.4,{m:u<3?'flat':'ok',noA:1});tuk(960,700,1000,205);paper(()=>c.ellipse(1150,694,270,34,0,0,7),'#f4f1e6',10);spr('omu',1150,700,330,{id:12});if(u<4.4)kobata(1150,520,1);ude(960,908,1.4,-1,800,690,.12);if(u<4.2)ude(960,908,1.4,1,mix(1120,1150,pr(u,3.4,4.2)),mix(690,590,pr(u,3.4,4.2)),.2);else{const X=mix(1150,1170,out(pr(u,4.4,5.4))),Y=mix(520,440,out(pr(u,4.4,5.4)));kobata(X,Y+60,1.25);ude(960,908,1.4,1,X,Y+40,.2)}}))},
 a1(t){heya(t,()=>{fig(960,908,1.4,{m:'wow',noA:1});tuk(960,700,1000,205);paper(()=>c.ellipse(1150,694,270,34,0,0,7),'#f4f1e6',10);spr('omu',1150,700,330,{id:12});ude(960,908,1.4,-1,800,690,.12);kobata(1170,500,1.25);ude(960,908,1.4,1,1170,480,.2)},{z:1.0})},
 a2(t){const u=Z('a2'),q=eio(pr(u,.9,1.6));niwaH(t,()=>{rok(1240,906,1.1);hata(1240,mix(560,640,q),1.05,Math.sin(u*40)*.02*(u>1.5&&u<1.9?1:0));fig(850,908,1.2,{m:u<1.6?'flat':'ok',aL:u<2?.3:2.4,aR:u<1.8?1.9:2.4})})},
 a3(t){up(t,'a3','kraft',{m:'flat',aL:.3,aR:.3})},
 a4(t){const u=Z('a4');if(u<2.3)tukiB(t,()=>{hata(1260,880,1.05);fig(860,908,1.2,{su:1,m:'ok',aL:2.3,aR:2.3,lean:Math.sin(u*5)*.03})});else{kaseiB(t,()=>{hata(1260,880,1.05);fig(860,908,1.2,{su:1,m:u>3.6?'flat':'ok',aL:u>3.6?.3:2.3,aR:u>3.6?.3:2.3})})}wipe(t,s_('a4')+2.3,'cream',.42)},
 a5(t){sk(t,'a5',{m:'wow',aL:2.7,aR:2.7})},
 a6(t){ck(t,'navy',()=>{const k='a6',q=back(pr(t,v_(k)+2.6,v_(k)+2.95));jup(1360,500,350*Math.max(.001,q));if(q>.5)cardN(1360,900-40,q,'木星',{z:96,col:RE})},540,490,1.05)},
 a7(t){uchu(t);const u=t-v_('a7');jup(960,520,428);for(let i=0;i<11;i++){const q=back(pr(u,.5+i*.12,.66+i*.12));if(q>0)at(960-389.5+i*77.9,520,q,()=>{sh(8,5,.4);c.drawImage(IM.earth,-40.5,-40.5,81,81)})}cardN(1560,170,back(pr(u,2.3,2.55)),'約11こ',{z:100,col:RE});clerkS(230,250,.5)},
 a8(t){sk(t,'a8',{m:'angry',aL:.3,aR:2.6})},
 a9(t){ck(t,'cream',0,960,500,1.15)},
 a10(t){bg('navy');fieldS(960,480,1.35)},
 a11(t){const u=Z('a11'),q=eio(pr(u,.3,5.6));uchu(t,{v:30});tikyu(mix(960,-60,q),mix(1500,1080,q),mix(900,300,q));const X=mix(520,980,q),Y=mix(820,700,q)+Math.sin(u*2)*14,A=X+520,B=Y-430+Math.sin(u*1.7)*10;tuna(A-90,B+70,X+62,Y-250,40);fieldS(A,B,.78,{r:.08});mochi(X,Y,1.0,{m:'ok',aL:.4,lean:.12},{a:.9,v:9})},
 // ---- 2. とおい ----
 b0(t){const u=Z('b0');uchu(t,{v:60});const Y=760+Math.sin(u*1.6)*16;jup(1700,240,26);tuna(1210,330,832,Y-250,40);fieldS(1300,270,.72,{r:.05});mochi(770,Y,1.0,{m:u<3.4?'ok':'flat',aL:.4,lean:.08},{a:.9,v:9});cardN(400,150,back(pr(u,1.2,1.45)),u<3.2?'1日目':'3日目',{z:92,col:RE})},
 b1(t){uchu(t,{v:60});cam(960,540,1,()=>mochi(900,1120,1.95,{m:'flat',aL:.3},{a:.8}));obi()},
 b2(t){ck(t,'cream',()=>{const k='b2',q=pr(t,v_(k)+.6,v_(k)+3.4);line([[900,640],[1700,640]],14,'#faf7ee');line([[900,640],[1700,640]],7,'#8a94a6');line([[900,640],[mix(900,1700,q),640]],10,RE);disc(900,640,34,'#3f8fd0',8);jup(1700,640,70,'jupS');tansaH(mix(900,1640,q),600,.5);cardN(1300,300,back(pr(t,v_(k)+2.9,v_(k)+3.15)),'約5年',{z:130,col:RE})},500,430,.9)},
 b3(t){sk(t,'b3',{m:'wow',aL:2.0,aR:2.0})},
 b4(t){uchu(t,{v:60});mochi(900,1120,1.95,{m:'flat',aL:.3,lean:.05},{a:.8});obi()},
 b5(t){const u=Z('b5'),q=eio(pr(u,2.2,6.8));uchu(t,{v:mix(200,20,q)});jup(mix(1500,1330,q),mix(330,520,q),mix(20,470,q**1.6));const Y=800+Math.sin(u*1.6)*16;tuna(650,350,482,Y-250,30);fieldS(720,290,.62);mochi(420,Y,.95,{m:u<4?'flat':u<5?'ok':'wow',aL:u<4?.3:2.2},{a:.9,v:7});const y=Math.min(5,1+Math.floor(pr(u,.4,2.8)*4.99));cardN(1180,150,back(pr(u,.3,.5))*(1-pr(u,3.8,4.1)),y+'年目',{z:104,col:RE})},
 b6(t){sk(t,'b6',{m:'wow',aL:2.6,aR:2.6})},
 b7(t){ck(t,'cream',()=>{const k='b7',q=eio(pr(t,v_(k)+1.6,v_(k)+2.4)),z=back(pr(t,v_(k)+.5,v_(k)+.8));jup(1230,540,300,'jupB');if(z>0){line([[1490,430],[1590,360]],14,'#faf7ee');line([[1490,430],[1590,360]],7,'#8a94a6');at(1610,330,z,()=>{disc(0,0,196,'#2c3a78',14);c.save();c.beginPath();c.arc(0,0,190,0,7);c.clip();const X=mix(60,-14,q);c.fillStyle='#b9814e';c.beginPath();c.arc(X-900,40,900,0,7);c.fill();c.fillStyle='#e8cfa4';c.beginPath();c.ellipse(X-300,-60,280,26,.03,0,7);c.fill();c.fillStyle='#96582f';c.beginPath();c.ellipse(X-300,70,286,20,0,0,7);c.fill();c.restore();line([[60,-150],[60,150]],8,RE)})}cardN(1590,650,back(pr(t,v_(k)+2.3,v_(k)+2.55)),'−8km',{z:96,col:RE})},470,470,.92)},
 b8(t){uchu(t,{v:20});jup(1420,480,400);mochi(560,1000,1.5,{m:'worry',aL:.3},{a:.8});obi()},
 b9(t){ck(t,'kraft',()=>{at(1360,560,1,()=>{paper(()=>c.rect(-330,-60,660,120),YE,12);for(let i=0;i<=22;i++)line([[-310+i*28,-60],[-310+i*28,i%5?-28:-4]],5,INK);tx('ものさし',0,34,46,INK,{f:DG})},-.10)},560,480,1.1)},
 b10(t){const u=Z('b10'),q=eio(pr(u,.6,3.6));uchu(t,{v:10});if(q<.98)jup(mix(1200,960-.32*1400*(q**2)*.2,q),mix(520,-280,q**1.7),mix(420,1700,q**1.7));const w=pr(u,2.6,3.6);if(w>0)fade(w,()=>me(t,mix(.86,1.02,w)))},
 b11(t){const u=Z('b11');me(t,1,Math.sin(u*2)*60,20,mabata(u+.2));fig(230,1010,1.0,{back:1,aL:.3,aR:2.0})},
 b12(t){bg('cream');const k='b12';at(1230,520,.86,()=>{c.save();sh(20,12,.4);c.fillStyle='#faf7ee';c.fillRect(-732,-442,1464,884);c.restore();c.save();c.beginPath();c.rect(-720,-430,1440,860);c.clip();c.drawImage(IM.akaS,-1080,-600);c.restore();const q=back(pr(t,v_(k)+1.1,v_(k)+1.4));if(q>0)at(0,0,q,()=>{sh(20,10,.5);const R=392;c.globalAlpha=.96;c.drawImage(IM.earth,-R*1.05,-R*1.05,R*2.1,R*2.1)});c.globalAlpha=1;for(const e of[-1,1])line([[e*505,-330],[e*505,330]],10,YE)});clerkS(300,330,.62)},
 b13(t){const u=Z('b13');me(t,1.0);cardN(960,190,back(pr(t,v_('b13')+.1,v_('b13')+.4)),'190年 以上',{z:120,col:RE});clerkS(300,810,.5)},
 b14(t){const u=Z('b14');me(t,1.12,mix(0,-250,eio(pr(u,.1,.5))),70,mabata(u+.9));fig(300,1040,1.25,{m:'worry',aL:.4,aR:.4})},
 // ---- 3. ちゃくりく ----
 c0(t){const u=Z('c0'),q=pr(u,1.2,4.2);kumoue(t,()=>{const Y=mix(480,760,q*q);if(u<1.6)tuna(1280,210,860,Y-250,30);fieldS(1400,170-q*40,.62);mochi(800,Y,.9,{m:u<1.2?'flat':'ok',aL:u<1.2?.3:2.2},{a:1.4,up:q,v:9})},{z:1+.05*q})},
 c1(t){sk(t,'c1',{m:'wow',aL:2.6,aR:2.6})},
 c2(t){const u=Z('c2'),q=u<.7?pr(u,0,.7)**2*.45:.45+.75*eio(pr(u,1.0,3.6));kumoue(t,()=>{const Y=mix(560,1330,q);c.save();c.beginPath();c.rect(0,0,W,800);c.clip();mochi(900,Y+120,1.05,{m:u<1.3?'ok':'wow',aL:u<1.3?.3:2.2},{a:1.4,up:.2});c.restore();for(let i=0;i<9;i++)puffC(480+i*110,830+(i%2)*26+Math.sin(u*2+i)*6,66,'#f3e2c4',i);if(u>.6&&u<1.6)for(let i=0;i<7;i++){const w=pr(u,.6,1.6),a=-Math.PI*(i+.5)/7;fade(1-w,()=>puff(900+Math.cos(a)*w*330,780+Math.sin(a)*w*170,40*(1-w*.4),i+30))}},{z:1.08})},
 c3(t){oti(t,'a',Z('c3'),{v:700,m:'flat',k:1.3,y:930})},
 c4(t){const u=Z('c4');oti(t,'a',u,{v:800,m:'worry',lean:.10,k:1.3,y:930,aL:.6,u0:2})},
 c5(t){ck(t,'cream',0,960,500,1.2)},
 c6(t){sk(t,'c6',{m:'wow',aL:2.2,aR:2.2})},
 c7(t){ck(t,'cream',()=>{const k='c7';kiru(1330,500,360,undefined,()=>{});at(1410,360,back(pr(t,v_(k)+1.0,v_(k)+1.25)),()=>big_('ガス',30,0,120,'#fff',{sw:26,st:INK}),0);const q=back(pr(t,v_(k)+2.3,v_(k)+2.6));if(q>0)at(1700,200,q,()=>{hata(0,60,.55,.5+Math.sin(t2*3)*.1);})},470,480,.95)},
 c8(t){oti(t,'a',Z('c8'),{v:900,m:'flat',k:1.45,y:1000,u0:5,cx:940})},
 c9(t){ck(t,'navy',0,960,500,1.2)},
 c10(t){oti(t,'a',Z('c10'),{v:1000,m:'flat',k:1.7,y:1110,u0:9,b:.6})},
 c11(t){const u=Z('c11'),q=eio(pr(u,1.6,3.2));oti(t,'a',u,{v:mix(900,1700,pr(u,0,1.5)),m:'wow',k:1.05,x:700,y:850,u0:12,f:()=>0,bg:()=>{}});for(const[i,x]of[[0,1330],[1,1620]]){const Y=mix(-900,560,eio(pr(u,1.4+i*.3,3.0+i*.3)))+(u>3.4?Math.sin(u*9+i*2)*6-(u-3.4)*(i?95:80):0);at(x,Y,1,()=>{c.rotate(Math.PI/2);const m=IM.trainS,w=1150;sh(18,10,.4);c.drawImage(m,-w/2,-w*m.height/m.width/2,w,w*m.height/m.width)})}},
 c12(t){ck(t,'cream',()=>{const k='c12';cardN(1310,340,back(pr(t,v_(k)+.2,v_(k)+.45)),'時速 約600km',{z:104,col:RE});const q=back(pr(t,v_(k)+2.0,v_(k)+2.3));if(q>0)for(const i of[0,1])at(1310,600+i*170,q,()=>{const m=IM.trainS,w=760;sh(14,8,.4);c.drawImage(m,-w/2,-w*m.height/m.width/2,w,w*m.height/m.width)})},460,470,.92)},
 c13(t){oti(t,'a',Z('c13'),{v:900,m:'worry',k:1.35,y:960,u0:20,aL:.15,a:.7,lean:.12,b:.3})},
 c14(t){ck(t,'cream',()=>{const k='c14';for(const[x,s,q0,l]of[[1080,'1',.0,'地球'],[1500,'2.5',1.4,'木星']]){const q=back(pr(t,v_(k)+q0,v_(k)+q0+.25));at(x,700,1,()=>{paper(()=>c.roundRect(-150,0,300,60,14),'#5d6675',12);fig(0,6,1.0-(x>1300?.0:0),{su:0,m:x>1300?'worry':'ok',aL:x>1300?.05:.3,aR:x>1300?.05:.3})});cardN(x,830,q,'×'+s,{z:96,col:x>1300?RE:INK});note(l,x,140,56,{k:q,tape:0,r:.02})}},420,470,.88)},
 c15(t){sk(t,'c15',{m:'angry',aL:2.0,aR:2.0})},
 // ---- 4. くも ----
 d0(t){const u=Z('d0');oti(t,'a',u,{v:900,m:'ok',k:1.1,y:840,u0:30,bg:()=>{for(let i=0;i<6;i++){const q=((u*.55+i/6)%1);fade(.75,()=>puff(200+hash(i)*1500,1250-q*1500,120+hash(i+3)*70,i+10))}}})},
 d0a(t){cam(960,540,1,()=>oti(t,'a',Z('d0a'),{v:500,m:'flat',k:1.9,y:1190,x:940,b:.3,u0:35,n:6}))},
 d0b(t){const u=Z('d0b');cam(960,mix(540,430,eio(pr(u,.2,2.2))),mix(1,1.3,eio(pr(u,.2,2.2))),()=>oti(t,'a',u,{v:500,m:u<1.7?'flat':'wow',k:1.9,y:1190,x:940,b:.3,u0:40,n:6}))},
 d1(t){sk(t,'d1',{m:'wow',aL:2.2,aR:2.2})},
 d2(t){kumoT(t,'d2',1,'cldJ','アンモニアの 雲','#fff0dc')},
 d3(t){oti(t,'a',Z('d3'),{v:500,m:'flat',k:1.7,y:1110,x:940,b:.3,u0:45,n:6})},
 d3a(t){ck(t,'cream',()=>{const k='d3a';for(const[x,n,q0]of[[1180,'水素',.9],[1580,'ヘリウム',1.5]]){const q=back(pr(t,v_(k)+q0,v_(k)+q0+.25));if(q>0)at(x,480,q,()=>{for(let i=0;i<9;i++)disc((hash(i+x)-.5)*280,(hash(i*3+x)-.5)*260+Math.sin(t2*3+i)*8,x<1400?20:30,x<1400?'#8fc8f0':'#f2b51f',7)});cardN(x,740,q,n,{z:84,col:x<1400?INK:RE})}},470,470,.92)},
 d3e(t){ck(t,'cream',()=>{for(const[x,y,col,i]of[[1230,430,RE,0],[1420,350,YE,1],[1590,460,'#4aa8e8',2]])husen(x,y+Math.sin(t2*2+i)*12,115,col,i)},500,470,.98)},
 d3b(t){sk(t,'d3b',{m:'flat',aL:1.6,aR:1.6})},
 d3c(t){ck(t,'cream',0,960,500,1.15)},
 d3d(t){oti(t,'a',Z('d3d'),{v:500,m:'flat',k:1.9,y:1190,x:940,b:.3,u0:55,n:6})},
 d4(t){const u=Z('d4');oti(t,'b',u,{v:900,m:'ok',k:1.1,y:840,km:mix(25,34,pr(u,0,2.8)),bg:()=>{for(let i=0;i<5;i++){const q=((u*.6+i/5)%1);fade(.7,()=>puffC(200+hash(i)*1500,1250-q*1500,110+hash(i+3)*50,'#d79a56',i+10))}}})},
 d5(t){sk(t,'d5',{m:'wow',aL:2.4,aR:2.4})},
 d6(t){kumoT(t,'d6',2,'kumoB','くさった たまご','#ffe2b8',(q)=>{if(q>0)tama(1240,470,1.15*q)})},
 d6a(t){oti(t,'b',Z('d6a'),{v:500,m:'flat',k:1.9,y:1190,x:940,b:.3,u0:20,n:6})},
 d7(t){const u=Z('d7');oti(t,'c',u,{v:800,m:'ok',k:1.1,y:840,km:mix(45,56,pr(u,0,3.2)),bg:()=>{for(let i=0;i<5;i++){const q=((u*.6+i/5)%1);fade(.7,()=>puffC(200+hash(i)*1500,1250-q*1500,110+hash(i+3)*50,'#aebfe2',i+10))}}})},
 d9(t){kumoT(t,'d9',3,'kumoC','水の 雲','#8fa3cf')},
 d10(t){const u=Z('d10');oti(t,'c',u,{v:700,m:'ok',k:1.45,y:1000,u0:6,n:0,aL:1.5,a:1.2,f:()=>ame(u)})},
 d11(t){const u=Z('d11');oti(t,'c',u,{v:700,m:u<1.9?'flat':'wow',k:1.1,y:860,u0:9,n:0,aL:.4,a:1.0});ame(u);dark(.28*pr(u,.4,1.6),'10,14,40');if(u>1.9&&u<2.5)bolt(1480,40,1.15,3)},
 d12(t){sk(t,'d12',{m:'wow',aL:2.5,aR:2.5},()=>{bolt(300,20,.62,8);bolt(1640,20,.62,14)})},
 d13(t){const u=Z('d13');oti(t,'d',u,{v:mix(600,330,pr(u,0,2)),m:u<1.4?'worry':'ok',k:1.1,y:860,n:7,aL:1.4,a:1.3,km:mix(62,67,pr(u,0,4.4))})},
 d14(t){oti(t,'d',Z('d14'),{v:330,m:'flat',k:1.7,y:1110,n:5,aL:.9,a:.8,b:.4,u0:5})},
 d15(t){ck(t,'cream',()=>{const k='d15';thermo(1240,520,1.35,20,eio(pr(t,v_(k)+.2,v_(k)+1.0)));cardN(1540,520,back(pr(t,v_(k)+.8,v_(k)+1.05)),'約20度',{z:112,col:RE})},540,480,1.0)},
 d16(t){sk(t,'d16',{m:'ok',aL:2.6,aR:2.6})},
 d17(t){ck(t,'navy',0,960,500,1.2)},
 d18(t){ck(t,'cream',()=>{const k='d18',q=eio(pr(t,v_(k)+.6,v_(k)+1.2)),b=Math.sin(t*7)*8*q;fig(1330,850,1.15,{su:1,m:'worry',aL:.12,aR:.12});for(let i=0;i<7;i++){const a=-Math.PI*(i/6),r=390-16*q-b*.7;const X=1330+Math.cos(a)*r*.98,Y=560+Math.sin(a)*r*.95+(i%6?0:60);at(X,Y,1,()=>{c.rotate(a+Math.PI);paper(()=>{poly([[-60,-22],[10,-22],[10,-48],[70,0],[10,48],[10,22],[-60,22]]);c.closePath()},'#3f8fd0',9)})}cardN(1640,850,back(pr(t,v_(k)+.8,v_(k)+1.05)),'約7倍',{z:92,col:RE})},470,470,.92)},
 d19(t){oti(t,'d',Z('d19'),{v:300,m:'worry',k:1.45,y:1000,n:5,aL:.2,a:.6,b:.4,u0:12})},
 // ---- 5. まっくら ----
 e0(t){const u=Z('e0'),q=pr(u,.4,3.0);oti(t,q<.5?'d':'e',u,{v:420,m:u<3.2?'worry':'ok',k:1.1,y:860,n:6,aL:.5,a:1.0,lamp:u>3.3,km:mix(100,140,pr(u,0,5))});if(q<1||u<3.3)dark(.86*Math.sin(Math.min(1,q)*Math.PI/2)*(u<3.3?1:0),'6,7,16')},
 e1(t){oti(t,'e',Z('e1'),{v:380,m:'flat',k:1.6,y:1070,n:5,lamp:1,aL:.5,a:.9,b:.4,u0:6})},
 e2(t){ck(t,'navy',()=>{const k='e2';glow(1350,480,520,.35,'255,240,200');tansa(1350,520,1.2,Math.sin(t2*1.2)*.05);cardN(1350,800,back(pr(t,v_(k)+.1,v_(k)+.35)),'1995年',{z:100,col:RE});if(t>v_(k)+3.3)for(let i=0;i<3;i++){const w=(t*.8+i/3)%1;fade((1-w)*(1-pr(t,v_(k)+4.4,v_(k)+5.0)),()=>{c.strokeStyle='#ffe9a8';c.lineWidth=9;c.beginPath();c.arc(1350,120,90+w*200,-2.6,-.55);c.stroke()})}},500,480,.98)},
 e3(t){const u=Z('e3');oti(t,'e',u,{v:240,m:u<2.4?'ok':'flat',k:1.1,x:640,y:880,n:4,lamp:1,aL:.3,a:1.0,u0:10,b:.5,km:160});fade(pr(u,.6,1.6)*(1-pr(u,3.9,5.0)),()=>tansa(1340,560-u*10,1.15,.12+Math.sin(u)*.03,{g:1}))},
 e4(t){oti(t,'e',Z('e4'),{v:200,m:'flat',k:1.8,y:1150,n:4,lamp:1,aL:.3,a:.7,b:.25,lean:.06,u0:16})},
 e5(t){const u=Z('e5'),q=pr(u,.4,3.6);oti(t,'e',u,{v:mix(700,130,eio(q)),m:u<3.6?'flat':'ok',k:1.1,y:870,n:8,lamp:1,aL:mix(1.9,.7,q),a:1.1,u0:20,km:Math.round(mix(200,900,pr(u,.3,4.8))/10)*10})},
 e6(t){oti(t,'e',Z('e6'),{v:130,m:'flat',k:1.6,y:1070,n:4,lamp:1,aL:.5,a:.8,b:.4,u0:30})},
 e7(t){ck(t,'cream',()=>{const k='e7';for(const[y,s,w,q0,col]of[[330,'はじめ 約600km',620,.1,'#8a94a6'],[600,'いま 約35km',36,1.7,RE]]){const q=back(pr(t,v_(k)+q0,v_(k)+q0+.3));if(q>0){paper(()=>c.rect(1010,y,Math.max(8,w*q),70),col,10);tx(s,1010,y-46,60,INK,{f:DG,al:'left'})}}cardN(1330,800,back(pr(t,v_(k)+1.9,v_(k)+2.15)),'時速 約35km',{z:100,col:RE})},480,470,.95)},
 e8(t){oti(t,'g',Z('e8'),{v:200,m:'ok',k:1.45,y:1000,n:5,lamp:1,aL:.5,a:.9,b:.4})},
 e9(t){ck(t,'navy',()=>{const k='e9';kiru(1330,500,380,mix(0,.0143,pr(t,v_(k)+.2,v_(k)+1.0)));cardN(1390,880-40,back(pr(t,v_(k)+3.0,v_(k)+3.25)),'あと 約6万9000km',{z:78,col:RE})},470,470,.95)},
 e10(t){const u=Z('e10');oyatu(t,u,{m:'flat',q:eio(pr(u,.9,1.5)),km:1100})},
 e10a(t){ck(t,'cream',()=>{const k='e10a',q=eio(pr(t,v_(k)+.4,v_(k)+1.1));glow(1240,540,520*q,.6,'255,120,40');thermo(1240,520,1.35,60*1.02,q);cardN(1560,520,back(pr(t,v_(k)+.9,v_(k)+1.15)),'約1800度',{z:92,col:RE})},520,480,.98)},
 e10b(t){sk(t,'e10b',{m:'wow',aL:1.5,aR:1.5})},
 e10c(t){bg('navy');fieldS(620,480,1.1);at(1390,520,back(pr(t,v_('e10c')+.1,v_('e10c')+.35)),()=>{fig(0,330,1.35,{su:1,m:'ok',aL:.4,aR:.4});note('特製',250,-240,70,{tape:0,r:.1,bg:YE})})},
 e11(t){const u=Z('e11'),q=u<1.2?eio(pr(u,.2,.7)):u<2.2?1:1-eio(pr(u,2.2,2.7)),g=u>3.2;oyatu(t,u,{m:u<1.2?'ok':u<2.6?'flat':g?'wow':'ok',q:g?0:q,no:g,km:Math.round(mix(1200,1300,pr(u,0,7))),dx:g?30*Math.min(1,(u-3.2)*2):0,dy:g?-90*eio(pr(u,3.7,4.6)):0});if(g){const w=u-3.2;spr('kuki',1010+w*46+Math.sin(w*3)*30,700-w*w*46-w*30,96,{id:31,r:w*1.3})}},
 e12(t){sk(t,'e12',{m:'worry',aL:2.6,aR:2.6},()=>{const u=Z('e12');spr('kuki',1500,300-u*60,200,{id:31,r:u})})},
 e13(t){const u=Z('e13');soko('g',u+10,160);suji(u,300,5);at(960,560,1,()=>{c.rotate(u*1.25);mochi(0,250,1.05,{m:'flat',aL:.7},{a:.8,v:4})});hudD(Math.round(mix(4700,5000,pr(u,0,5.4))/10)*10)},
 e14(t){oti(t,'g',Z('e14'),{v:130,m:'flat',k:1.8,y:1150,n:3,aL:.2,a:.5,b:.3,lean:-.1,u0:20})},
 e15(t){ck(t,'cream',()=>{const k='e15';koyo(1080,470,'12','地球の 日',back(pr(t,v_(k)+.1,v_(k)+.35)),'#3f8fd0');koyo(1540,470,t<v_(k)+4.4?'？':'28','木星の 日',back(pr(t,v_(k)+1.3,v_(k)+1.55))*(1+.12*Math.sin(Math.PI*pr(t,v_(k)+4.4,v_(k)+4.7))),'#c8622c');const q=back(pr(t,v_(k)+1.6,v_(k)+1.85));if(q>0)note('1日＝約10時間',1540,740,52,{k:q,tape:0,r:.02})},430,470,.88)},
 e16(t){sk(t,'e16',{m:'ok',aL:2.7,aR:2.7},()=>{for(let i=0;i<14;i++){const e=i%2?1:-1;spr('kuki',960+e*(560+(i%3)*120),190+Math.floor(i/2)*110,120,{id:31+i,r:hash(i)*3})}})},
 e17(t){ck(t,'cream',0,960,500,1.15)},
 e18(t){const u=Z('e18');oti(t,'g',u,{v:180,m:u<1.8?'flat':'wow',k:1.1,y:870,n:4,aL:.5,a:.9,u0:30,bg:()=>daiB(u)})},
 e19(t){const u=Z('e19');oti(t,'g',u,{v:180,m:'wow',k:1.6,y:1070,n:4,aL:1.2,a:.9,b:.4,u0:36,bg:()=>daiB(u+5)})},
 e20(t){ck(t,'navy',()=>{const k='e20',q=back(pr(t,v_(k)+.05,v_(k)+.35));glow(1370,480,520,.4,'190,230,255');daiya(1370,500,300*q,Math.sin(t2*1.4)*.08);note('という 考えも ある',1370,850,56,{k:back(pr(t,v_(k)+2.2,v_(k)+2.45)),tape:0,r:-.03})},540,480,1.0)},
 e21(t){sk(t,'e21',{m:'angry',aL:2.0,aR:2.0},()=>{daiya(300,300,110,.2);daiya(1620,260,130,-.2)})},
 e22(t){const u=Z('e22'),r=n=>Math.max(0,Math.sin(pr(u,n,n+.9)*Math.PI)),a=1.2+1.3*Math.max(r(.6),r(1.7),r(2.8)),l=1.2+1.3*Math.max(r(1.1),r(2.3));soko('g',u+42,180);suji(u,300,4);daiB(u+9,.55);mochi(860,900,1.2,{m:u<3.8?'ok':'worry',aL:u<3.9?l:.3,lean:u<3.9?Math.sin(u*5)*.08:0},{a:.9,v:5});for(let i=0;i<4;i++){const w=pr(u,.4+i*.6,2.0+i*.6);if(w>0&&w<1)daiya(560+(i%2)*640+Math.sin(w*5)*50,1180-w*1500,84,w*3)}},
 e23(t){ck(t,'cream',0,960,500,1.15)},
 e24(t){oti(t,'g',Z('e24'),{v:160,m:'worry',k:1.8,y:1150,n:3,aL:.2,a:.6,b:.3,u0:60})},
 // ---- 6. とまる ----
 f0(t){const u=Z('f0');oti(t,'h',u,{v:120,m:'flat',k:1.1,y:860+0,n:0,b:1.6,aL:1.2+Math.sin(u*1.6)*.5,a:1.2+Math.sin(u*1.3)*.2,km:Math.round(mix(8000,8600,pr(u,0,5))/100)*100});toro(u,240)},
 f1(t){const u=Z('f1');oti(t,'h',u,{v:120,m:'flat',k:1.6,y:1070,n:0,b:.9,aL:1.0+Math.sin(u*1.8)*.4,a:1.0,u0:6,f:()=>toro(u+4,240)})},
 f2(t){ck(t,'cream',()=>{const k='f2',q=eio(pr(t,v_(k)+.4,v_(k)+4.2));at(1350,470,1,()=>{c.save();sh(20,12,.4);c.fillStyle='#faf7ee';c.fillRect(-182,-372,364,744);c.restore();const g=c.createLinearGradient(0,-360,0,360);g.addColorStop(0,'#f6e6c4');g.addColorStop(.5,'#e39a4c');g.addColorStop(1,'#8e3a1c');c.fillStyle=g;c.fillRect(-170,-360,340,720);for(let i=0;i<46;i++){const y=-350+i*15.6,x=(hash(i)-.5)*300;c.fillStyle='rgba(255,255,255,'+(.55-.3*i/46)+')';c.beginPath();c.arc(x,y,4+i*.42,0,7);c.fill()}disc(0,mix(-330,320,q),26,YE,9);note('ガス',290,-300,56,{tape:0,k:back(pr(t,v_(k),v_(k)+.25)),r:.02});note('とろとろ',300,290,56,{tape:0,k:back(pr(t,v_(k)+3.4,v_(k)+3.65)),r:-.02})})},480,470,.95)},
 f3(t){oti(t,'h',Z('f3'),{v:110,m:'worry',k:1.6,y:1070,n:0,b:.8,aL:1.6,a:1.0,u0:16,f:()=>toro(Z('f3')+9,240)})},
 f4(t){ck(t,'navy',0,960,500,1.2)},
 f5(t){const u=Z('f5'),v=130*(1-eio(pr(u,.5,4.6))),d=u<4.6?0:Math.sin((u-4.6)*2.2)*46*Math.exp(-(u-4.6)*.7),Y=mix(760,900,eio(pr(u,0,4.6)))+d;const p=130*(u<.5?u:.5+(u-.5)*(1-.5*pr(u,.5,4.6)));soko('t',p/200,200);mochi(900,Y,1.15,{m:u<4.8?'flat':'wow',aL:1.1+Math.sin(u*1.4)*.3,lean:Math.sin(u*.9)*.07},{a:1.1,v:2.5,w:.7});hudD(u<4.6?Math.round(mix(12600,13500,eio(pr(u,0,4.6)))/10)*10:13500)},
 f6(t){tomaru(t,'f6',{m:'flat',k:1.6,y:1070})},
 f7(t){tomaru(t,'f7',{m:'ok',k:1.3,y:950,aL:1.9})},
 f8(t){ck(t,'cream',0,960,500,1.15)},
 f9(t){ck(t,'cream',()=>{const k='f9',q=eio(pr(t,v_(k)+1.6,v_(k)+2.6)),r=-.16*(1-q);at(1330,400,1,()=>{line([[0,0],[0,420]],30,'#faf7ee');line([[0,0],[0,420]],20,'#6b7480');paper(()=>c.roundRect(-140,410,280,40,14),'#6b7480',10);c.rotate(r);line([[-330,0],[330,0]],28,'#faf7ee');line([[-330,0],[330,0]],18,'#8a94a6');disc(0,0,22,RE,7);for(const e of[-1,1])at(e*330,0,1,()=>{c.rotate(-r);line([[0,0],[-80,150]],6,'#8a8272');line([[0,0],[80,150]],6,'#8a8272');paper(()=>c.ellipse(0,160,130,24,0,0,7),'#e8e2d2',9);if(e<0)fig(0,160,.5,{su:1,m:'flat'});else{paper(()=>c.roundRect(-70,-30+20,140,166,30),'#d9782e',10);fade(.5,()=>{c.fillStyle='#ffd890';c.beginPath();c.ellipse(-16,60,30,16,.3,0,7);c.fill();c.beginPath();c.ellipse(24,110,22,12,-.3,0,7);c.fill()})}})});const z=back(pr(t,v_(k)+2.2,v_(k)+2.45));cardN(1330,150,z,'同じ 重さ',{z:92,col:RE});const y=back(pr(t,v_(k)+.3,v_(k)+.55));cardN(1000,660,y,'体',{z:60});cardN(1660,660,y,'まわり',{z:60})},420,470,.88)},
 f10(t){ck(t,'cream',()=>{const k='f10';cardN(1310,380,back(pr(t,v_(k)+.1,v_(k)+.35)),'約1万3500km',{z:106,col:RE});cardN(1310,640,back(pr(t,v_(k)+2.3,v_(k)+2.55)),'約100日',{z:130,col:RE})},470,480,.95)},
 f11(t){tomaru(t,'f11',{m:'flat',k:1.6,y:1070,lean:.08})},
 f12(t){ck(t,'navy',()=>{const k='f12';kiru(1330,500,380,.193,()=>{const q=back(pr(t,v_(k)+.5,v_(k)+.8));if(q>0){disc(0,0,40*q,'#2a1410',9);big_('？',0,4,58*q,'#fff')}})},470,470,.95)},
 f13(t){tomaru(t,'f13',{m:'ok',k:1.6,y:1070})},
 f14(t){const u=Z('f14'),q=eio(pr(u,.5,1.8)),r=u>2.9;soko('t',5+u*.03,200);const X=860;if(!r){mochi(X,890,1.25,{m:u<2?'flat':'ok',aL:.6,lean:.02*Math.sin(u*2)},{a:mix(1.1,1.45,q),v:2.5,w:.6})}else{const[hx,hy]=handR(X,890,1.25,1.45),w=u-2.9;hata(hx+w*4,hy+150-w*w*5,1.02,Math.sin(w*2)*.04,{v:2.5,w:.7});fig(X,890,1.25,{m:'ok',aL:mix(.6,2.4,eio(pr(w,.5,1))),aR:mix(1.45,2.4,eio(pr(w,.5,1)))})}},
 f15(t){sk(t,'f15',{m:'wow',aL:2.6,aR:2.6})},
 f16(t){const u=Z('f16'),k='f16',w=Math.max(0,t-v_(k)+.4);soko('t',5+u*.03,200);const X=560;hata(1010+Math.sin(w*1.3)*20,870-w*w*34-w*20,1.05,Math.sin(w*1.7)*.10,{v:3,w:.7});fig(X,900,1.2,{m:w<1.6?'ok':'worry',aL:.4,aR:w<1.6?.6:mix(.6,2.5,eio(pr(w,1.6,2.3)))});clerkS(1620,330,.6)},
 f17(t){tomaru(t,'f17',{m:'worry',k:1.6,y:1070,flag:0,back:0})},
 // ---- 7. かえる ----
 g0(t){tomaru(t,'g0',{m:'flat',k:1.15,y:880,flag:0})},
 g1(t){bg('navy');fieldS(960,480,1.35)},
 g2(t){const u=Z('g2'),a=pr(u,1.0,2.2),v=1500*a;const K=u<3.0?'t':'h';soko(K,60-(u<1?0:(u-1)*1.1*a*(K=='t'?7:4)),200);if(u>1.2)for(let i=0;i<12;i++){const x=hash(i*7)*1960,y=((u*v*(.8+hash(i)*.5)+hash(i+9)*1500)%1500)-200;line([[x,y],[x,y+150]],7,'rgba(255,240,210,.4)')}const Y=840-60*eio(pr(u,1,1.6))+Math.sin(u*9)*5*a;{const yr=mix(-120,Y-250,eio(pr(u,.05,.7)));line([[930,-20],[930,yr]],16,'#faf7ee');line([[930,-20],[930,yr]],8,'#c98d4e');if(yr>-60)disc(930,yr,17,'#8a94a6',7)}fig(930,Y,1.15,{m:u<1?'flat':u<2.6?'wow':'ok',aL:u<.6?.3:.6,aR:u<.6?.3:.6});hudD(Math.round((13500-5400*eio(pr(u,1,6.6)))/10)*10)},
 g3(t){sk(t,'g3',{m:'angry',aL:2.6,aR:2.6})},
 g4(t){const u=Z('g4'),q=eio(pr(u,.4,3.4));soko('h',30-q*2.4,200);toro(30-q*3,200);cam(mix(960,1090,eio(pr(u,4.2,6.6))),mix(540,520,eio(pr(u,4.2,6.6))),mix(1,1.22,eio(pr(u,4.2,6.6))),()=>{hata(1300+Math.sin(u*.8)*10,mix(-60,800,q)+Math.sin(u*1.4)*12,1.35,Math.sin(u*1.1)*.05,{v:2.6,w:.8});line([[640,-300],[640,630]],16,'#faf7ee');line([[640,-300],[640,630]],8,'#c98d4e');fig(640,880+Math.sin(u*1.6)*6,1.15,{m:u<3?'flat':'wow',aL:.4,aR:u<3.6?.4:1.6})})},
 g5(t){tatu(t,'g5',{m:'flat'})},
 g6(t){ck(t,'cream',()=>{const k='g6';zuG(t);const a=back(pr(t,v_(k)+.5,v_(k)+.75));if(a>0)for(const[e,l]of[[-1,'まわり'],[1,'はた']])note(l,1320+e*200,300,54,{k:a,tape:0,r:e*.03});const q=back(pr(t,v_(k)+1.2,v_(k)+1.45));if(q>0)at(1320,300,q,()=>big_('＝',0,0,90,WH))},480,470,.92)},
 g6a(t){ck(t,'cream',()=>{zuG(t);const b=back(pr(t,v_('g6a')+.2,v_('g6a')+.45));if(b>0){note('おもり',1520,740,58,{k:b,tape:0,r:-.03,bg:YE});pen([[1430,735],[1340,712]],9,RE,1,50)}},480,470,.92)},
 g7(t){tatu(t,'g7',{m:'flat',z:1.25})},
 g8(t){ck(t,'navy',()=>0,960,500,1.15)},
 g9(t){tatu(t,'g9',{m:'ok',z:1.12})},
 g10(t){const u=Z('g10');if(u<4.0){const q=eio(pr(u,.6,3.8));soko('h',28-q*1.2,200);toro(28-q*2,200);hata(1300,mix(800,1500,q),mix(1.35,.9,q),Math.sin(u*1.1)*.05,{v:2.6,w:.8});line([[640,-300],[640,630]],16,'#faf7ee');line([[640,-300],[640,630]],8,'#c98d4e');fig(640,880-0,1.15,{m:'ok',aL:.4,aR:u<3?2.2+Math.sin(u*9)*.3:.4})}else{const q=eio(pr(u,4.0,8));uchu(t,{v:20});jup(mix(700,520,q),mix(700,560,q),mix(1000,300,q));const X=mix(1000,1300,q),Y=mix(640,700,q);tuna(X+260,Y-430,X+50,Y-210,24);fieldS(X+330,Y-470,.56);fig(X,Y,.85,{m:'flat',aL:.4,aR:.5,lean:.08})}wipe(t,s_('g10')+4.0,'cream',.42)},
 // ---- 8. うち ----
 h0(t){const u=Z('h0');yoru(t,q=>{if(!q){spr('house',380,850,420,{id:77});return}spr('tele',1330,915,300,{id:41,fl:1});fig(mix(520,1090,eio(pr(u,.3,2.6))),908+(u<2.6?hop(u):0),1.2,{m:'ok',...(u<2.6?wk(u):{})})});hosi(1640,150,1)},
 h1(t){yoru(t,q=>{if(!q)return;spr('tele',1330,915,300,{id:41,fl:1});fig(1090,908,1.2,{m:'flat',aL:.3,aR:.3})});hosi(1640,150,1)},
 h2(t){yoru(t,q=>{if(!q)return;spr('tele',1330,915,300,{id:41,fl:1});fig(1090,908,1.2,{m:'ok',aL:.3,aR:2.3})});clerkS(560,430,.85);hosi(1640,150,1);const q=pr(t,v_('h2')+.2,v_('h2')+1.0);if(q>0){c.strokeStyle=YE;c.lineWidth=9;c.setLineDash([22,14]);c.beginPath();c.arc(1640,150,70,0,7*q);c.stroke();c.setLineDash([])}},
 h3(t){const u=Z('h3');nozo(t,mix(.6,1,eio(pr(u,.2,2.2))))},
 h4(t){nozo(t,1)},
 h5(t){ck(t,'navy',0,960,500,1.15)},
 h6(t){yoru(t,q=>{if(!q)return;fig(960,908,1.3,{back:1,aL:.2,aR:.2})});hosi(1420,190,1.25)},
 h7(t){ticket2(t,s_('h7'),[['木星に',-190,130,INK],['旗を 立てたい',-60,104,INK]],'ういて 立っています',TM.stampT||e_('h7')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0');heya(t,()=>{const a=1.35;kuroF(1360,560);const w=u<2.6;const x=mix(300,700,eio(pr(u,.3,2.4)));mochi(x,908+(w?hop(u):0),1.25,{m:'ok',aL:.3,...(w?wk(u):{})},{a})})},
 m0a(t){heya(t,()=>{kuroF(1360,560);mochi(700,908,1.25,{m:'ok',aL:.3},{a:1.9})})},
 ma(t){sk(t,'ma',{m:'wow',aL:2.5,aR:2.5})},
 mb(t){ck(t,'cream',()=>wak(t,'mb'),500,480,.98)},
 mc(t){up(t,'mc','navy',{m:'flat',aL:.3,aR:.3})},
 md(t){ck(t,'cream',()=>{disc(1340,480,250,'#9fdbe0',18);c.save();c.globalAlpha=.4;c.fillStyle='#d4f4f4';c.beginPath();c.ellipse(1280,380,150,90,-.4,0,7);c.fill();c.restore();batu(t,'md')},500,480,.98)},
 me(t){up(t,'me','kraft',{m:'worry',aL:.3,aR:.3})},
 mf(t){ck(t,'cream',()=>{disc(1340,480,250,'#3f6fd8',18);fade(.5,()=>{c.fillStyle='#8fb4f4';for(const[a,b,w]of[[1250,390,120],[1420,520,140],[1300,600,90]]){c.beginPath();c.ellipse(a,b,w,14,-.06,0,7);c.fill()}c.fillStyle='#22408e';c.beginPath();c.ellipse(1400,440,50,28,0,0,7);c.fill()});batu(t,'mf')},500,480,.98)},
 mg(t){const u=Z('mg');heya(t,()=>{const q=eio(pr(u,.6,2.4)),y=mix(0,-14,u>2.4?1:0);kuroF(1330,620);if(u<2.5)hata(mix(860,1310,q),mix(700,422,q)+Math.sin(q*Math.PI)*-90,1.0,0);else hata(1310,422+Math.sin(t2*3)*6,1.0,0);const X=mix(700,990,q);fig(X,908,1.25,{m:'flat',noA:1});const hx=u<2.5?mix(860,1310,q)-14:X+130,hy=u<2.5?mix(700,422,q)+Math.sin(q*Math.PI)*-90-90:760;ude(X,908,1.25,1,Math.min(hx,X+290),Math.max(hy,440),.1);ude(X,908,1.25,-1,X-100,760,.1)})},
 m1(t){tateta(t,{m:'ok',aL:2.3,aR:2.3})},
 m2(t){ck(t,'cream',()=>hata(960,384+Math.sin(t2*3)*6,.85,Math.sin(t2*2)*.03),960,600,.85)},
 m3(t){tateta(t,{m:'flat',aL:.3,aR:.3})},
 fin(t){fini(t)}};
const CUT={};{const c_=['cream','kraft','navy'],skp='ttl o1 a0 b0 c0 d0 e0 f0 g0 h0 m0 fin'.split(' ');let i=0;for(const k in KEY){if(k=='o0'||k=='o1')continue;if(skp.includes(k))CUT[k]=k=='ttl'?'w:navy':'i:960:560';else if(i++%4==0)CUT[k]='w:'+c_[(i>>2)%3]}delete CUT.d0b}
// ---- 部品 ----
const kobata=(x,y,k)=>at(x,y,k,()=>{line([[0,60],[0,-60]],10,'#faf7ee');line([[0,60],[0,-60]],5,'#c9a06a');paper(()=>c.rect(0,-62,74,46),RE,7);star4(36,-39,17,'#fff')},Math.sin(t2*3)*.03);
const kuroF=(x,y)=>clerkS(x,y+Math.sin(t2*3)*6,.78);
const tansaH=(x,y,k)=>at(x,y,k,()=>{paper(()=>c.rect(-150,-26,100,52),'#3f6fd0',8);paper(()=>c.rect(50,-26,100,52),'#3f6fd0',8);paper(()=>c.roundRect(-46,-46,92,92,14),'#c9a13a',9);paper(()=>c.ellipse(0,-70,54,20,0,0,7),'#e8e2d2',7)});
function kumoT(t,k,n,im,s,m,f){bg('navy');const q=back(pr(t,v_(k),v_(k)+.3));at(1240,500,1,()=>{c.save();sh(20,12,.45);c.fillStyle='#faf7ee';c.fillRect(-532,-332,1064,664);c.restore();c.save();c.beginPath();c.rect(-520,-320,1040,640);c.clip();c.translate(-960,-540);taki(im,(t-s_(k))*60+200);mul(m,.4);c.restore()},.012);at(860,240,q,()=>{disc(0,0,96,YE,12);tx(n+'まいめ',0,4,54,INK,{f:DG})},-.08);cardN(1240,700,back(pr(t,v_(k)+1.0,v_(k)+1.25)),s,{z:94,col:RE});if(f)f(back(pr(t,v_(k)+1.2,v_(k)+1.5)));clerkS(320,470,.80)}
const daiB=(u,a=1)=>{mul('#6f78d0',.42);for(let i=0;i<13;i++){const x=hash(i*3+1)*1900,w=((u*(.16+hash(i)*.1)+hash(i+5))%1);if(x>640&&x<1240&&a==1&&i%2)continue;fade(a,()=>daiya(x,1200-w*1360,36+hash(i+2)*44,u*.6+i))}};
function tomaru(t,k,o={}){const u=Z(k);soko('t',5+u*.03,200);const y=(o.y??900)+Math.sin(u*1.7)*16,x=900+Math.sin(u*1.1)*10,d={m:o.m,aL:(o.aL??1.0)+Math.sin(u*1.3)*.12,lean:(o.lean||0)+Math.sin(u*.9)*.04};if(o.flag===0)fig(x,y,o.k,{...d,aR:1.0-Math.sin(u*1.3)*.12});else mochi(x,y,o.k,d,{a:1.0,v:2.5,w:.7});if(o.k>1.25)obi()}
function tatu(t,k,o={}){const u=Z(k);cam((o.z||1)>1.1?1040:960,540,o.z||1,()=>{soko('h',27.6+u*.02,200);toro(27+u*.05,200);hata(1300+Math.sin(u*.8)*10,800+Math.sin(u*1.4)*12,1.35,Math.sin(u*1.1)*.05,{v:2.6,w:.8});line([[640,-300],[640,630]],16,'#faf7ee');line([[640,-300],[640,630]],8,'#c98d4e');fig(640,880+Math.sin(u*1.6)*6,1.15,{m:o.m,aL:.4,aR:.4})})}
const hosi=(x,y,k)=>{glow(x,y,150*k,.55,'255,240,200');star4(x,y,(26+3*Math.sin(t2*5))*k,'#fff6d8');c.fillStyle='#fffaf0';c.beginPath();c.arc(x,y,9*k,0,7);c.fill()};
function nozo(t,q){fill('#07070d');const R=mix(290,430,q);c.save();c.beginPath();c.arc(960,460,R,0,7);c.clip();c.drawImage(IM.starN,-140,-60,2200,1180);jup(960,460,mix(40,108,q),'jupS');for(const[x,i]of[[-330,0],[-210,1],[230,2],[360,3]])disc(960+x*q,460+x*q*.05,8,'#fff6d8',3);c.restore();c.strokeStyle='#33363c';c.lineWidth=40;c.beginPath();c.arc(960,460,R+18,0,7);c.stroke()}
function wak(t,k){at(1340,480,1,()=>{const wa=e=>{c.save();c.rotate(-.18);c.beginPath();c.ellipse(0,0,420,96,0,e?0:Math.PI,e?Math.PI:P2);c.lineWidth=74;c.strokeStyle='#faf7ee';c.stroke();c.lineWidth=56;c.strokeStyle='#d8bf8c';c.stroke();c.lineWidth=8;c.strokeStyle='#a58a58';c.stroke();c.restore()};wa(0);sh(18,10,.4);const s=250;c.drawImage(IM.satD,-s,-s,s*2,s*2);c.shadowColor='transparent';wa(1)});batu(t,k)}
const batu=(t,k)=>{const q=pr(t,v_(k)+.15,v_(k)+.3);if(q>0)at(1340,800,mix(1.8,1,out(q)),()=>fade(q,()=>cardN(0,0,1,'地面 なし',{z:88,col:RE})))};
function tateta(t,d){heya(t,()=>{kuroF(1330,620);hata(1310,422+Math.sin(t2*3)*6,1.0,Math.sin(t2*2)*.02);fig(840,908,1.25,d)})}
function fini(t){const u=Z('fin');
 if(u<9){const q=eio(pr(u,0,9));soko('h',20+u*.05,200);toro(20+u*.12,200);cam(960,540,mix(1.25,1,q),()=>hata(960+Math.sin(u*.7)*22,820+Math.sin(u*1.1)*16,1.5,Math.sin(u*.8)*.07,{v:2.4,w:.8}))}
 else if(u<14.6){const q=eio(pr(u,9,14.6));uchu(t,{v:8});jup(960,540,mix(1500,120,q**.55));}
 else{const w=u-14.6;heya(t,()=>{paper(()=>c.rect(1240,110,400,360),'#1d2650',16);c.save();c.beginPath();c.rect(1240,110,400,360);c.clip();for(const[x,y]of[[1290,170],[1570,390],[1300,410],[1390,150]])star4(x,y,7,'#fffaeb');hosi(1500,240,.95);c.restore();line([[1440,110],[1440,470]],10,'#faf7ee');line([[1240,290],[1640,290]],10,'#faf7ee');hata(1010,880,.72,0,{w:.15});futon(w,1);if(w>3.2)for(let i=0;i<3;i++){const f=(w*.32+i/3)%1;fade(Math.sin(f*Math.PI),()=>tx('z',215+f*90+i*8,640-f*150,mix(34,70,f),'#fff',{f:DG}))}},{yo:1,x:mix(960,932,eio(pr(w,0,9))),z:mix(1,1.06,eio(pr(w,0,9)))})}
 wipe(t,s_('fin')+9,'navy',.42);wipe(t,s_('fin')+14.6,'navy',.42);c.fillStyle=`rgba(10,10,24,${.95*pr(u,22.4,24)})`;c.fillRect(0,0,W,H)}

const zuG=t=>{paper(()=>c.rect(1000,180,640,700),'#e39a4c',12);const g=c.createLinearGradient(0,180,0,880);g.addColorStop(0,'#eab36c');g.addColorStop(1,'#a8481e');c.fillStyle=g;c.fillRect(1000,180,640,700);hata(1290,740+Math.sin(t2*2)*8,1.05,0,{v:3,w:.7})};
const yama_=(col,y)=>paper(()=>{c.moveTo(-60,960);for(let i=0;i<=40;i++){const x=-60+i*52;c.lineTo(x,y-46*Math.sin(x*.0042)-24*Math.sin(x*.011+1))}c.lineTo(2040,960);c.closePath()},col,12);
