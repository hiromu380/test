// 第19号「海の水を ぜんぶ抜く」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1500,660,'a1','#ffe0a0'],['黒井',800,760,'a4','#fbf7ec',.04],['サテ',560,800,'a16','#cfe0fa']];
const CUT={a0:'i:900:560',a2:'w:cream',a4:'w:cream',a5:'w:navy',a5a:'w:kraft',a5b:'w:cream',a6:'w:kraft',a7:'w:kraft',a8:'w:navy',a9:'i:960:540',a10:'w:cream',a11:'w:kraft',a11a:'w:cream',a11b:'w:kraft',a12:'w:cream',a13:'w:kraft',a14:'w:navy',a15:'w:cream',a16:'w:navy',a17:'w:kraft',a18:'w:cream',a19:'w:kraft',a20:'w:navy',b0:'i:960:540',b1:'w:kraft',b2:'w:cream',b4:'w:kraft',b5:'w:cream',b6a:'w:cream',b7:'w:kraft',b7a:'w:cream',b7b:'w:navy',b7c:'w:cream',b8:'w:kraft',b9:'w:kraft',b10:'w:navy',b11:'w:cream',b12:'w:navy',b13:'w:cream',b14:'w:kraft',b16:'w:navy',b17:'w:cream',c0:'i:960:540',c0a:'w:kraft',c0b:'w:cream',c1:'w:cream',c2:'w:kraft',c3:'w:cream',c5:'w:cream',c6:'w:kraft',c7:'w:cream',c8:'w:navy',c9:'w:cream',c13:'w:cream',c14:'w:navy',c15:'w:cream',d0:'i:960:540',d1:'w:navy',d2:'w:cream',d3:'w:kraft',d4:'w:cream',d6:'w:kraft',d7:'w:navy',d8:'w:cream',d9:'w:kraft',d10:'w:cream',d11:'w:navy',d12:'w:kraft',d13:'w:cream',d15:'w:navy',d16:'w:cream',e0:'i:960:540',e1:'w:navy',e2:'w:cream',e3:'w:navy',e4:'w:kraft',e5:'w:cream',e5a:'w:navy',e5b:'w:kraft',e5c:'w:cream',e5d:'w:kraft',e5e:'w:cream',e5f:'w:kraft',e5g:'w:cream',e5h:'w:navy',e6:'w:cream',e7:'w:navy',e8:'w:cream',e9:'w:kraft',e10:'w:cream',e11:'w:kraft',e12:'w:cream',e13:'w:navy',e14:'w:cream',e15:'w:kraft',n0:'w:navy',n3:'w:navy',n5:'w:cream',n6:'w:navy',n7:'w:cream',n8:'w:navy',f0:'i:960:540',f2:'w:cream',f3:'w:kraft',f4:'w:navy',f5:'w:kraft',f6:'w:cream',f7a:'w:navy',f8:'w:kraft',f9:'w:cream',f10:'w:kraft',f11:'w:cream',f12:'w:kraft',f13:'w:cream',f14:'w:navy',f15:'w:kraft',g0:'i:960:540',g2:'w:cream',g3:'w:kraft',g4:'w:navy',g5:'w:cream',g6:'w:navy',g7:'w:kraft',g8:'w:navy',g9:'w:cream',g10:'w:kraft',g11:'w:cream',g12:'w:navy',g13a:'w:cream',g13b:'w:navy',g13c:'w:cream',g14:'w:kraft',g15:'w:kraft',h0:'i:960:540',h1:'w:navy',h2:'w:cream',h3:'w:kraft',h4:'w:cream',h6:'w:kraft',h7:'w:cream',m0:'i:960:540',m1:'w:navy',m2:'w:cream',m3:'w:kraft',fin:'w:navy'};
const HB=[['#2a7fa0','#3a8fb0'],['#c8862c','#d6983e'],['#2c3a78','#36468a'],['#c8622c','#d6763e'],['#4a4a86','#575796'],['#5a8a3c','#69994a']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['海を まるめて います','アサリは いません','読みこみ中です','お水は しょっぱめ','なみは お休みです','はじめの 所です'][n-1],b=>{const y=b*22;
 if(n==1)tama(1420,560-y,240,{fi:1});
 if(n==2)sanda(1420,560-y,2.3,Math.sin(u*3)*.2);
 if(n==3)guru(1420,560,190,u);
 if(n==4)thermo(1420,560-y*.5,1.5,50,.6);
 if(n==5)spr('fune',1420,780-y,620,{id:71,r:Math.sin(u*2)*.05});
 if(n==6){asr(1420,580-y,420,Math.sin(u*4)*.1,3)}},{bp:[112,120,96,138,84,128][n-1]});
const ck=(t,b='cream',f,x=960,y=490,k=1.1)=>{bg(b);if(f)f();clerkS(x,y,k)};
const thermo=(x,y,k,v,q)=>at(x,y,k,()=>{c.save();sh(16,9,.35);c.fillStyle='#fdfbf4';c.beginPath();c.roundRect(-62,-250,124,500,62);c.fill();c.restore();c.fillStyle='#e4dccb';c.beginPath();c.roundRect(-16,-214,32,380,16);c.fill();c.fillStyle=RE;c.beginPath();c.arc(0,190,40,0,7);c.fill();const h=(v/60)*330*q;c.fillRect(-14,170-h,28,h+10);for(let i=0;i<=6;i++)line([[24,170-i*55],[42,170-i*55]],5,'#8a8272')});
const TA=[1530,215,112];
const FT=14;                       // 足を 地面に のせる ずれ
// ---- くり返し使う 場面 ----
function asa(t,sc,f,o={}){soko(t,{sc,ta:TA,y:850,...o},g=>{kai(g,sc,KZ);if(f)f(g)})}          // あさい 海の底
function naka(t,sc,f,o={}){soko(t,{sc,ta:TA,y:850,tex:'doroA',c1:'#b8ab9a',c2:'#a39583',fh:.35,...o},f)}      // 深くて 平らな 底
const wk=(u,v=7)=>({wk:Math.sin(u*v)*.42});
const hop=(u,v=7)=>-Math.abs(Math.sin(u*v))*7;
// つまずく 場面。u: 秒
function tumazu(t,u){const p=pr(u,1.55,2.0),x=u<1.55?mix(420,1010,u/1.55):mix(1010,1090,p),r=p*1.15*(p<1?1:1);naka(t,3000,g=>{kebu([[-60,g(0)+36],[500,g(0)+30],[1040,g(0)+6-Math.sin(p*3.1)*16],[1500,g(0)+34],[2000,g(0)+30]],30);if(p<.02)fig(x,g(x)+FT+hop(u,8),1.05,{m:'ok',...wk(u,8),lean:.06});else at(1010,g(1010)+FT-40*Math.sin(p*3.1),1,()=>fig(0,0,1.05,{m:'wow',aL:2.4,aR:2.4}),r)})}
const KEY={
 // ---- 先出し ----
 o0(t){const u=Z('o0');asa(t,u*70,g=>{const x=mix(300,760,eio(pr(u,0,2.8)));spr('fune',1290,g(1290)+30,560,{id:88,r:-.10});figK(x,g(x)+FT+(u<2.7?hop(u):0),1.1,{m:u<2.6?'ok':'wow',...(u<2.7?wk(u):{})})},{ta:[1500,mix(330,235,eio(u/3.6)),mix(150,165,eio(u/3.6)),{fi:1}]})},
 o1(t){sk(t,'o1',{m:'wow',aL:1.6,aR:1.6})},
 o2(t){ck(t,'cream',()=>arrow([1130,560],[1560,300],26,RE,pr(t,v_('o2'),v_('o2')+.4),160),700,500,1.15)},
 o3(t){const u=Z('o3');asa(t,250,g=>{fig(620,g(620)+FT,1.15,{back:1,aL:2.4,aR:2.4})},{ta:[1260,330,mix(200,255,out(pr(u,0,.7))),{fi:1}]})},
 ttl(t){const u=Z('ttl');uchu(t);tikyu(330,1000,520,1,'J',-.1);tama(1480,560,290,{fi:1});[...'海の水'].forEach((q,i)=>at(330+i*270,230,back(pr(u,.1+i*.1,.34+i*.1)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*8,240,'#fff',{f:DG,sw:46,st:'#15131c'})},(hash(i+5)-.5)*.1));at(640,560,back(pr(u,.8,1.05)),()=>{sh(24,12,.5);tx('ぜんぶ抜く',0,0,220,YE,{f:DG,sw:42,st:'#15131c'})},-.03)},
 // ---- 1. しおひがり ----
 a0(t){const u=Z('a0'),q=back(pr(u,3.7,4.0));hama(t,{w:.12},()=>{bake(1350,900,150);const h=u<3.6;if(h){figK(820,905,1.15,{m:u<2.4?'ok':'flat'},u+.01);sunat(985,890,u,9)}else{kumaZ(1010,900);fig(820,905,1.15,{m:'ok',aL:.3,aR:1.9});const[a,b]=handR(820,905,1.15,1.9);asr(a+14,b-24,78*q,.2,1);hand(a,b+4,20)}c.fillStyle='rgba(96,66,36,.5)';c.beginPath();c.ellipse(985,908,70*pr(u,.2,2.4),13*pr(u,.2,2.4),0,0,7);c.fill()})},
 a1(t){sk(t,'a1',{m:'ok',aL:.5,aR:2.6},()=>{asr(1330,250+Math.sin(t*9)*8,210,.1,1)})},
 a2(t){const u=Z('a2'),w=mix(.2,1,eio(pr(u,.2,2.8)));hama(t,{w},()=>{bake(1350,915,150,1);kumaZ(1030,905);fig(820,920,1.15,{m:u<1.6?'ok':'worry',aL:.3,aR:.3});if(w>.8)nure(820,914,pr(w,.8,1));if(w>.85)nure(1350,908,pr(w,.85,1)*.8)})},
 a3(t){cam(900,640,1.4,()=>hama(t,{w:1},()=>{bake(1350,915,150,1);kumaZ(1030,905);fig(820,920,1.15,{m:'worry',aL:.3,aR:.3});nure(820,914,1);nure(1350,908,.8)}))},
 a4(t){ck(t)},
 a5(t){sk(t,'a5',{m:'angry',aL:2.4,aR:2.4})},
 a5a(t){up(t,'a5a','kraft',{m:'worry',aL:.4,aR:.4})},
 a5b(t){bg('cream');clerkS(330,330,.62);const q=eio(pr(t,v_('a5b')+.1,v_('a5b')+1.0)),X=960,Y=620;c.save();c.translate(X,Y);sh(18,9,.3);c.beginPath();c.ellipse(0,0,250+80*q,250-6*q,0,0,7);c.fillStyle='#faf7ee';c.fill();c.restore();c.fillStyle='#4aa3dc';c.beginPath();c.ellipse(X,Y,238+80*q,238-6*q,0,0,7);c.fill();c.drawImage(IM.earthN,X-215,Y-215,430,430);moonD(1660,Y,110);const w=(t*1.2)%1;if(q>.6)for(let i=0;i<3;i++)arrow([1310+w*40,Y-60+i*60],[1470+w*40,Y-60+i*60],18,RE,1,170+i)},
 a6(t){bg('kraft');clerkS(560,460,1.0);tokei(1330,500,1.25,mix(10,16,eio(pr(t,v_('a6'),v_('a6')+1.4))));cardN(1330,850,back(pr(t,v_('a6')+.1,v_('a6')+.35)),'6時間 後',{z:104,col:RE})},
 a7(t){sk(t,'a7',{m:'angry',aL:1.2,aR:2.6},()=>0)},
 a8(t){bg('navy');glow(960,460,800,.4,'160,190,255');cam(960,500,1+.12*len('a8'),()=>clerkS(960,500,1.3))},
 a9(t){sk(t,'a9',{m:'angry',aL:2.6,aR:2.6})},
 a10(t){ck(t,'cream',()=>{globe(1420,560,220,.4)},600,480,1.1)},
 a11(t){up(t,'a11','kraft',{m:'flat',aL:.4,aR:1.9},()=>{const[a,b]=handR(960,1270,2.2,1.9);bake(a+6,b+232,230,0,.02);line([[a-92,b+60],[a,b],[a+100,b+68]],9,'#d9d2c2');hand(a,b,40)})},
 a11a(t){const u=Z('a11a'),X=u<.9?620:mix(620,1180,eio(pr(u,.9,2.2))),run=u>.9&&u<2.2,tl=eio(pr(u,2.3,2.7)),fl=eio(pr(u,2.7,3.3)),bk=eio(pr(u,3.3,4.7));hama(t,{w:.62,id:3},()=>{asr(330,900,74,.15,1);if(fl>0){const P=[[1440,900],[1490,872],[1450,842],[1500,812],[1470,772]],n=[];for(let i=0;i<=40;i++){const e=i/40;if(e<bk*.92||e>Math.max(.10,bk*1.25))continue;const k=Math.min(3,e*4|0),r=e*4-k;n.push([mix(P[k][0],P[k+1][0],r),mix(P[k][1],P[k+1][1],r)])}c.save();c.scale(1,1);if(n.length>1){line(n,46*fl,'rgba(255,255,255,.85)');line(n,34*fl,'#6fbde2')}if(bk<.35){c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(1440,902,126*fl*(1-bk*2),26*fl*(1-bk*2),0,0,7);c.fill();c.fillStyle='#6fbde2';c.beginPath();c.ellipse(1440,902,114*fl*(1-bk*2),19*fl*(1-bk*2),0,0,7);c.fill()}c.restore()}const ar=mix(1.0,1.5,tl);fig(X,905,1.1,{m:u<3.4?'ok':'worry',aL:.3,aR:ar,wk:run?Math.sin(u*15)*.5:0,lean:run?.09:u<.9?.14*Math.sin(pr(u,.1,.9)*Math.PI):0});const[a,b]=handR(X,905,1.1,ar);at(a+16,b+20,1,()=>{bake(10,70,120)},tl*1.8);hand(a,b,19);if(u>2.55&&u<3.3)for(let i=0;i<16;i++){const q=(u*3+i/16)%1;c.fillStyle='#6fbde2';c.beginPath();c.arc(a+96+hash(i)*44,b+30+q*220,13-q*4,0,7);c.fill()}})},
 a11b(t){up(t,'a11b','kraft',{m:'flat',aL:.2,aR:.2})},
 a12(t){bg('cream');clerkS(380,380,.78);for(let i=0;i<7;i++){const x=880+i*140,b=Math.abs(Math.sin(t*4+i))*12;at(x,610-b,.52,()=>doll(0,0,1,{m:'worry',aL:.3,aR:1.0+Math.sin(t*4+i)*.3}));const[a,d]=handR(x,610-b,.52,1.0+Math.sin(t*4+i)*.3);bake(a,d+42,50)}cardN(1300,235,back(pr(t,v_('a12'),v_('a12')+.25)),'80億人で',{z:92});cardN(1300,790,back(pr(t,v_('a12')+3.6,v_('a12')+3.85)),'約5000年',{z:150,col:RE})},
 a13(t){sk(t,'a13',{aL:1.2,aR:1.2})},
 a14(t){ck(t,'navy',()=>glow(960,460,800,.35,'160,190,255'),960,490,1.2)},
 a15(t){const u=Z('a15');if(u<3.7){const q=eio(pr(u,.5,3.3)),R=mix(6,200,q),bx=1270,by=mix(210,235,q);hama(t,{w:mix(.8,.0,pr(u,.4,2.6)),umi:u>3.0?0:1,sb:0},()=>{if(q>0&&q<1){const P=j=>{c.beginPath();c.moveTo(bx-170-j,470+j);c.quadraticCurveTo(bx-20-j,440,bx-R*.35-j,by+R*.8);c.lineTo(bx+R*.35+j,by+R*.8);c.quadraticCurveTo(bx+20+j,440,bx+170+j,470+j);c.closePath()};fade(pr(u,.4,.7)*(1-pr(u,2.9,3.3)),()=>{P(10);c.fillStyle='#faf7ee';c.fill();P(0);c.fillStyle='#3f97cf';c.fill();c.save();P(0);c.clip();for(let i=0;i<9;i++){const w=(t*1.6+i/9)%1;line([[bx-150+hash(i)*300,480-w*(480-by)],[bx-150+hash(i)*300+14,440-w*(480-by)]],6,'rgba(255,255,255,.6)')}c.restore()})}tama(bx,by,R,{fi:R>90?1:0});fig(560,905,1.1,{m:'wow',aL:u<1?.4:1.7,aR:u<1?.4:1.7});bake(330,905,140,1)});if(u<.12)0}else{const v=u-3.7,q=eio(pr(v,.2,2.6));uchu(t);tuki(1700,190,86);tikyu(640,640,430,q,'J',-.05);for(let i=0;i<26;i++){const w=(v*.7+i/26)%1;if(q<.03||q>.98&&w<.5)continue;const a=hash(i)*P2,sx=640+Math.cos(a)*300*hash(i+5),sy=640+Math.sin(a)*300*hash(i+5),x=mix(sx,1370,eio(w)),y=mix(sy,360,eio(w))-Math.sin(w*Math.PI)*120;c.fillStyle='#8fd0f2';c.beginPath();c.arc(x,y,mix(15,6,w),0,7);c.fill()}tama(1370,360,Math.max(4,46*Math.cbrt(q)))}wipe(t,s_('a15')+3.7,'navy',.4)},
 a16(t){const q=out(pr(Z('a16'),0,.5));uchu(t);tama(1300,540,330*q,{fi:1});fieldS(520,480,1.05)},
 a17(t){sk(t,'a17',{aL:2.0,aR:2.0},()=>tama(300,240,130,{fi:0}))},
 a18(t){bg('navy');clerkS(330,330,.62);const q=back(pr(t,v_('a18')-.05,v_('a18')+.2)),w=back(pr(t,v_('a18')+1.6,v_('a18')+1.85));moonD(1360,480,300);tama(720,540,118*q);cardN(720,725,q,'約1400km',{z:76,col:'#2f6fb8'});cardN(720,845,w,'月の 約4割',{z:70,col:RE});cardN(1360,840,q,'月',{z:76})},
 a19(t){up(t,'a19','kraft',{m:'worry',aL:.4,aR:.4})},
 a20(t){uchu(t);tama(1300,520,330,{fi:1});clerkS(470,460,.95)},
 a21(t){const u=Z('a21');uchu(t);cam(mix(1100,960,eio(pr(u,0,2.6))),540,mix(1.15,1.0,eio(pr(u,0,2.6))),()=>{tama(960,540,430,{fi:1.05});for(const[x,y,s]of[[640,300,'おーい'],[1330,420,'せまい'],[860,860,'まわる']]){const i=x%7;note(s,x,y,54,{f:DG,tape:0,k:back(pr(u,.7+i*.12,.95+i*.12))})}})},
 // ---- 2. あさい 海 ----
 b0(t){const u=Z('b0');asa(t,u*230,g=>{const x=760;bakeW(x,g(x)+FT+hop(u),1.1,{m:'ok',...wk(u),lean:.05})})},
 b1(t){sk(t,'b1',{m:'ok',aL:2.5,aR:2.5})},
 b2(t){const u=Z('b2'),q=back(pr(u,2.8,3.05));asa(t,1150,g=>{bake(1290,g(1290)+20,140);if(u<2.7){figK(820,g(820)+FT,1.15,{m:'ok'},u+.01);sunat(985,g(985)+4,u,9)}else{kumaZ(1020,g(1020)+10);fig(820,g(820)+FT,1.15,{m:u<3.1?'ok':'flat',aL:.3,aR:1.9});const[a,b]=handR(820,g(820)+FT,1.15,1.9);sanda(a+20,b-60*q,.62*q,.3);hand(a,b+4,20)}ana(985,g(985)+16,pr(u,.2,2.4))})},
 b3(t){cam(900,600,1.45,()=>asa(t,1150,g=>{kumaZ(1020,g(1020)+10);fig(820,g(820)+FT,1.15,{m:'flat',aL:.3,aR:1.9});const[a,b]=handR(820,g(820)+FT,1.15,1.9);sanda(a+20,b-60,.62,.3);hand(a,b+4,20);ana(985,g(985)+16,1)}))},
 b4(t){up(t,'b4','kraft',{m:'worry',aL:.4,aR:.4,lean:Math.sin(t*2.4)*.05})},
 b5(t){seto(t,pr(t,v_('b5')-.1,v_('b5')+.7),0);const q=back(pr(t,v_('b5')+2.4,v_('b5')+2.65));if(q>0){arrow([1240,560],[1240,756],16,RE,1,180);cardN(1430,560,q,'約40m',{z:92,col:RE})}clerkS(330,280,.55)},
 b6(t){const q=pr(t,v_('b6')+1.0,v_('b6')+3.6);seto(t,0,eio(q));clerkS(330,280,.55)},
 b6a(t){const u=Z('b6a');asa(t,1700+u*240,g=>{const x=700;simaB(t,g,1700+u*240);bakeW(x,g(x)+FT+hop(u),1.1,{m:'ok',...wk(u),lean:.05})})},
 b7(t){up(t,'b7','kraft',{m:'ok',aL:.3,aR:.3},()=>{const q=back(pr(t,v_('b7')+.1,v_('b7')+.35));at(1500,330,q,()=>{puff(0,0,190,31);puff(-210,210,30,32);don(0,20,.86)})})},
 b7a(t){const u=Z('b7a');asa(t,3050+u*60,g=>{spr('conS',1230,g(1230)+48,1060,{id:88,r:-.13});const x=mix(-60,430,eio(pr(u,0,2.6)));bakeW(x,g(x)+FT+(u<2.6?hop(u):0),1.0,{m:u<2.4?'ok':'wow',...(u<2.6?wk(u):{})})})},
 b7b(t){sk(t,'b7b',{aL:.8,aR:2.4})},
 b7c(t){asa(t,3240,g=>{spr('conS',1230,g(1230)+48,1060,{id:88,r:-.13});bakeW(430,g(430)+FT,1.0,{m:'flat'});for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;fade(1-q,()=>tx('Z',1130+q*90+i*14,520-q*190,60+i*16,'#2f57a5',{f:DG}))}kuro(t,1500,250,.6)},{ta:[780,190,96]})},
 b8(t){ck(t,'kraft')},
 b9(t){up(t,'b9','kraft',{m:'wow',aL:.2,aR:.2},()=>0)},
 b10(t){sk(t,'b10',{m:'angry',aL:.6,aR:2.6},()=>{for(let i=0;i<5;i++)asr(210+i%3*110,190+(i/3|0)*100,110,.2*i,i)})},
 b11(t){const u=Z('b11'),x=mix(-60,640,eio(pr(u,0,2.7)));gake(t,g=>{bakeW(x,g(x)+FT+(u<2.7?hop(u):0),1.05,{m:u<2.6?'ok':'wow',...(u<2.7?wk(u):{})})})},
 b12(t){sk(t,'b12',{aL:1.6,aR:1.6})},
 b13(t){bg('cream');const R=bez([[640,470],[1080,520],[1150,540],[1560,900],[1900,930]]);dan(R,{y0:420});clerkS(330,330,.62);const q=pr(t,v_('b13')+.4,v_('b13')+.8);arrow([1080,424],[1080,mix(430,512,q)],14,RE,q,181);cardN(1330,300,back(pr(t,v_('b13')+.6,v_('b13')+.85)),'約200m',{z:86,col:RE});arrow([1230,520],[1500,770],26,RE,pr(t,v_('b13')+2.4,v_('b13')+3.0),182);at(900,498,.34,()=>doll(0,0,1,{m:'worry',aL:.4,aR:.4}))},
 b14(t){gake(t,g=>{bakeW(640,g(640)+FT,1.05,{m:'ok'});const q=out(pr(Z('b14'),0,.5));ita(mix(2200,1400,q),668,1.15,.05);fieldS(mix(2200,1400,q),545,.9)})},
 b15(t){const u=Z('b15');suberi(t,u);hud(Math.round(mix(200,4000,eio(pr(u,.2,6.4)))/100)*100)},
 b16(t){sk(t,'b16',{aL:2.7,aR:2.7})},
 b17(t){bg('cream');clerkS(500,470,1.0);cardN(1330,520,pv('b17'),'約4000m',{z:180,col:RE})},
 // ---- 3. ふかい 底 ----
 c0(t){const u=Z('c0'),q=out(pr(u,0,2.6)),x=mix(-300,900,q),off=u>3.2;naka(t,out(pr(u,0,2.6))*900,g=>{ita(x+20,g(x)-2,1);const X=off?mix(900,1180,eio(pr(u,3.2,4.4))):x;bakeW(X,g(X)+(off?FT+(u<4.4?hop(u):0):-14),1.05,{m:u<2.6?'wow':'ok',...(u<2.6?{aL:.5,lean:-.10}:off&&u<4.4?wk(u):{})})})},
 c0a(t){up(t,'c0a','kraft',{m:'ok',aL:.3,aR:.3})},
 c0b(t){bg('cream');clerkS(430,440,.88);sunD(1500,210,90,0);const q=eio(pr(t,v_('c0b')+.7,v_('c0b')+1.4));for(let i=0;i<4;i++)arrow([1130+i*180,330],[1080+i*170,mix(330,730,q)],20,'#f2a51f',q,183+i);c.save();c.setLineDash([26,20]);line([[840,400],[1860,400]],8,'rgba(47,134,204,.55)');c.restore();rim('doroA',800)},
 c1(t){cam(960,mix(640,560,eio(len('c1'))),mix(1.7,1.0,eio(pr(Z('c1'),.1,1.6))),()=>naka(t,900,g=>{fig(960,g(960)+8,.42,{m:'flat',aL:.2,aR:.2});},{ta:[1530,215,90]}))},
 c2(t){bg('kraft');clerkS(960,410,.95);line([[260,850],[260+1400*eio(pr(t,v_('c2')+.2,v_('c2')+1.3)),850]],22,INK)},
 c3(t){const u=Z('c3');cam(900,mix(620,770,eio(pr(u,.2,1.6))),mix(1.1,2.3,eio(pr(u,.2,1.6))),()=>naka(t,1100,g=>{const b=Math.abs(Math.sin(u*5));doroF(900,g(900),1.15,{m:'ok',aL:.6,aR:.6},22+14*(1-b),-b*26*(u<2.4?1:0))}))},
 c4(t){cam(900,560,1.35,()=>naka(t,1100,g=>doroF(900,g(900),1.15,{m:'ok',aL:.5,aR:.5},32)))},
 c5(t){bg('cream');clerkS(360,400,.75);const q=pr(t,v_('c5')+.2,v_('c5')+1.4);c.save();sh(16,8,.35);c.fillStyle='#faf7ee';c.fillRect(818,288,864,574);c.restore();c.fillStyle='#dfeaf0';c.fillRect(830,300,840,550);c.fillStyle='#8a7b6a';c.fillRect(830,720,840,130);const h=70*eio(q);c.fillStyle='#c9bda8';c.fillRect(830,720-h,840,h);for(let i=0;i<34;i++){const y=((hash(i)*420+t*46*(.5+hash(i+3)))%420);if(y<420-h){c.fillStyle='#a8977f';c.beginPath();c.arc(850+hash(i+9)*800,300+y,4+hash(i+5)*5,0,7);c.fill()}}if(q>=1){for(const y of[650,720])line([[1690,y],[1750,y]],7,RE);line([[1720,650],[1720,720]],7,RE)}cardN(1090,440,back(pr(t,v_('c5')+1.4,v_('c5')+1.65)),'1000年で',{z:80});cardN(1440,580,back(pr(t,v_('c5')+2.1,v_('c5')+2.35)),'約1cm',{z:100,col:RE})},
 c6(t){cam(900,700,1.75,()=>naka(t,1100,g=>doroF(900,g(900),1.15,{m:'flat',aL:.2,aR:.2},44)))},
 c7(t){bg('cream');clerkS(500,470,1.0);cardN(1330,520,pv('c7'),'5000年ぶん',{z:140,col:RE})},
 c8(t){sk(t,'c8',{aL:.8,aR:.8})},
 c9(t){tumazu(t,Z('c9'))},
 c10(t){cam(1230,660,1.3,()=>tumazu(t,2.6))},
 c11(t){tomaru(t)},c12(t){tomaru(t)},
 c13(t){bg('cream');clerkS(380,400,.8);const q=eio(pr(t,v_('c13')+.5,v_('c13')+1.4));kebu([[800,620],[mix(800,1180,q)+1,560],[mix(800,1500,q)+2,650],[mix(800,1980,q)+3,590]],74);at(1330,600,back(pr(t,v_('c13')+1.2,v_('c13')+1.45)),()=>{disc(0,0,150,'#23262e',14);disc(0,0,108,'#d9d2c2',4);for(let i=0;i<8;i++){const a=i*P2/8;disc(Math.cos(a)*62,Math.sin(a)*62,20,['#e2574c','#4f9fd6','#f2b51f','#58b36a'][i%4],3)}disc(0,0,22,'#b98a4a',3)})},
 c14(t){uchu(t);const u=t-v_('c14');tikyu(1240,560,330,1,'J');[[[.02,-.24],[.4,-.5],[.93,-.33]],[[.02,-.22],[.5,-.2],[.99,-.05]],[[.03,-.2],[.5,.1],[.98,.15]],[[.0,-.2],[-.1,-.05],[-.22,.06]],[[-.22,.06],[-.3,.2],[-.52,.27]],[[-.52,.27],[-.75,.3],[-.8,-.02]],[[-.24,.2],[0,.2],[.15,.17]],[[.15,.17],[.5,.3],[.96,.24]],[[.15,.17],[.2,.4],[.24,.62]],[[.33,.75],[.6,.6],[.88,.42]],[[-.5,.3],[-.5,.6],[-.28,.72]],[[.02,-.2],[.12,0],[.15,.17]]].forEach(([A,M,B],i)=>{const q=cl((u-.12*i)/.7),P=[];for(let j=0;j<=20;j++){const s=j/20*q;P.push([0,1].map(k=>[1240,560][k]+330*((1-s)**2*A[k]+2*s*(1-s)*M[k]+s*s*B[k])))}if(q>0){line(P,9,['#ffd84a','#ff8f6a','#9be0ff'][i%3]);disc(...P[0],7,'#fff',3);if(q>=1)disc(...P[20],7,'#fff',3)}});clerkS(370,300,.58);cardN(430,620,back(pr(t,v_('c14')+.7,v_('c14')+.95)),'約150万km',{z:92,col:RE});cardN(430,820,back(pr(t,v_('c14')+2.4,v_('c14')+2.65)),'地球 約37周',{z:76})},
 c15(t){fumu(t,0);kuro(t,1480,260,.72)},c16(t){fumu(t,0,{m:'wow'})},
 c17(t){const u=Z('c17');fumu(t,eio(pr(u,.2,.7)),{m:u<.8?'flat':'ok'});if(u<.7)guru(960,300,90,t);else for(let i=0;i<8;i++){const a=i*P2/8;star4(960+Math.cos(a)*(80+u*60),300+Math.sin(a)*(80+u*60),30*(1-pr(u,.7,1.5)),YE)}},
 // ---- 4. あつい ----
 d0(t){const u=Z('d0');atui(t,u*170,g=>{const x=800;figK(x,g(x)+FT-Math.abs(Math.sin(u*4.4))*5,1.1,{m:'flat',wk:Math.sin(u*4.4)*.3,lean:.12,aL:.1});ase(x,g(x)+FT,1.1,u)})},
 d1(t){sk(t,'d1',{m:'wow',aL:1.0,aR:1.0},()=>ase(960,1240,2.5,t))},
 d2(t){bg('cream');clerkS(500,460,1.0);thermo(1180,500,1.35,50,eio(pr(t,v_('d2')-.1,v_('d2')+.5)));cardN(1520,470,pv('d2',.22,.35),'約50度',{z:130,col:RE})},
 d3(t){sk(t,'d3',{aL:2.0,aR:2.0})},
 d4(t){kuuki(t,eio(pr(t,v_('d4')+.5,v_('d4')+2.2)),0)},
 d5(t){kuuki(t,1,eio(pr(t,v_('d5')+.6,v_('d5')+2.0)))},
 d6(t){up(t,'d6','kraft',{m:'worry',aL:.4,aR:.4},()=>{const q=back(pr(t,v_('d6')+.3,v_('d6')+.55));at(1500,330,q,()=>{puff(0,0,190,31);puff(-210,210,30,32);spr('house',0,120,250,{id:77})})})},
 d7(t){const u=Z('d7');uti(t,u);},
 d8(t){tel(t,'d8',{m:'ok'})},
 d9(t){tel(t,'d9',{m:'worry'})},
 d10(t){bg('cream');clerkS(330,320,.6);const y0=850;spr('fuji',1330,y0+10,980,{id:92,s:0});line([[760,y0],[1900,y0]],10,INK);const Y=y0-300,q=pr(t,v_('d10')+1.0,v_('d10')+1.6);c.save();c.setLineDash([24,18]);line([[780,Y],[mix(780,1280,q),Y]],9,RE);c.restore();spr('house',850,mix(y0,Y,eio(q)),170,{id:77});cardN(1500,300,back(pr(t,v_('d10')+1.6,v_('d10')+1.85)),'8合目 くらい',{z:84,col:RE})},
 d11(t){sk(t,'d11',{aL:1.4,aR:1.4})},
 d12(t){up(t,'d12','kraft',{m:'flat',aL:.1,aR:.1},()=>ase(960,1270,2.2,t))},
 d13(t){const u=Z('d13');atui(t,700,g=>{fig(620,g(620)+FT,1.1,{m:'ok',aL:.3,aR:.3});suto(t,u,620,g(620)+FT);fieldS(1330,430,.8)},1)},
 d14(t){const u=Z('d14');cam(765,560,1.3,()=>atui(t,700,g=>{fig(620,g(620)+FT,1.1,{m:u<2.2?'flat':'wow',aL:.3,aR:.3});suto(t,9,620,g(620)+FT,u<2.2?u:0)},1))},
 d15(t){sk(t,'d15',{aL:1.2,aR:1.2})},
 d16(t){ck(t,'cream',()=>{tama(1420,540,220,{fi:1})},600,480,1.1)},
 // ---- 5. 山 ----
 e0(t){const u=Z('e0'),x=mix(200,760,eio(pr(u,0,3)));yama(t,u*60,mix(.25,1,eio(pr(u,.2,3.4))),g=>figK(x,g(x)+FT+(u<3?hop(u):0),.95,{m:u<2.8?'ok':'wow',...(u<3?wk(u):{})}))},
 e1(t){sk(t,'e1',{aL:1.2,aR:2.4})},
 e2(t){uchu(t);sanmy(t,pr(t,v_('e2')+.4,v_('e2')+2.4));clerkS(400,440,.85)},
 e3(t){uchu(t);sanmy(t,1,eio(pr(t,v_('e3')+1.7,v_('e3')+3.4)));clerkS(370,300,.58);cardN(400,620,back(pr(t,v_('e3'),v_('e3')+.25)),'約6万5000km',{z:76,col:RE});cardN(430,820,back(pr(t,v_('e3')+2.2,v_('e3')+2.45)),'地球 1周半',{z:84})},
 e4(t){sk(t,'e4',{aL:1.6,aR:1.6})},
 e5(t){ck(t)},
 e5a(t){const u=Z('e5a'),x=mix(-60,520,eio(pr(u,.1,2.6)));entoS(t,0,g=>figK(x,g(x)+FT+(u<2.6?hop(u):0),1.05,{m:u<2.4?'ok':'wow',...(u<2.6?wk(u):{})}))},
 e5b(t){sk(t,'e5b',{aL:.6,aR:2.2})},
 e5c(t){bg('cream');clerkS(380,400,.8);ento(1330,880,1.9,t,0,0);cardN(850,810,back(pr(t,v_('e5c')+1.6,v_('e5c')+1.85)),'約400度',{z:104,col:RE})},
 e5d(t){up(t,'e5d','kraft',{m:'worry',aL:.4,aR:.4})},
 e5e(t){bg('cream');c.save();sh(16,8,.35);c.fillStyle='#faf7ee';c.fillRect(948,88,784,804);c.restore();const G=c.createLinearGradient(0,100,0,880);G.addColorStop(0,'#7cc4e8');G.addColorStop(1,'#123a72');c.fillStyle=G;c.fillRect(960,100,760,780);c.save();c.beginPath();c.rect(960,100,760,780);c.clip();ento(1340,884,1.0,t*.6,0,0);const q=(t*.9)%1;for(let i=0;i<4;i++)arrow([1060+i*185,190+q*40],[1060+i*185,470+q*40],26,'#ffffff',1,190+i);c.restore();clerkS(430,440,.88)},
 e5f(t){up(t,'e5f','kraft',{m:'worry',aL:.2,aR:.2})},
 e5g(t){const u=Z('e5g'),j=u>1.0&&u<1.5?Math.sin(pr(u,1.0,1.5)*Math.PI)*90:0,x=mix(620,470,eio(pr(u,1.0,1.5)));entoS(t,u>1.0?1:0,g=>{kumaZ(700,g(700)+10);fig(x,g(x)+FT-j,1.05,{m:u<1?'worry':'wow',aL:u<1?.3:2.4,aR:u<1?.3:2.4})});if(u>1&&u<1.25)fade(.25*(1-pr(u,1,1.25)),()=>fill('#fff6e6'))},
 e5h(t){sk(t,'e5h',{aL:2.7,aR:2.7})},
 e6(t){hawai(t,eio(pr(Z('e6'),.5,5.0)),1)},
 e7(t){sk(t,'e7',{aL:.4,aR:2.6})},
 e8(t){hawai(t,1,0);kuro(t,430,330,.8)},
 e9(t){sk(t,'e9',{aL:2.5,aR:2.5})},
 e10(t){bg('cream');clerkS(300,280,.54);const y0=880,m=.062;for(const[x,h,w,col,l,sn,a]of[[830,8849,300,'#9aa3ad','エベレスト',1,.0],[1400,10200,430,'#7d6a58','ハワイ',0,.5]]){const q=eio(pr(t,v_('e10')+a,v_('e10')+a+1.3)),H_=h*m*q;if(q<=0)continue;paper(()=>{c.moveTo(x-w,y0);c.quadraticCurveTo(x-w*.35,y0-H_*.35,x-30,y0-H_);c.lineTo(x+30,y0-H_);c.quadraticCurveTo(x+w*.35,y0-H_*.35,x+w,y0);c.closePath()},col,12);if(sn)paper(()=>{c.moveTo(x-66,y0-H_*.80);c.quadraticCurveTo(x-40,y0-H_*.9,x-30,y0-H_);c.lineTo(x+30,y0-H_);c.quadraticCurveTo(x+40,y0-H_*.9,x+66,y0-H_*.80);c.lineTo(x+20,y0-H_*.86);c.lineTo(x-20,y0-H_*.79);c.closePath()},'#fff',2);else if(q>=1)yasi(x-12,y0-H_,.42);note(l,x,y0-64,46,{f:DG,tape:0})}cardN(870,250,back(pr(t,v_('e10')+1.2,v_('e10')+1.45)),'8849m',{z:70});cardN(1690,250,back(pr(t,v_('e10')+1.7,v_('e10')+1.95)),'約1万m',{z:92,col:RE})},
 e11(t){up(t,'e11','kraft',{m:'flat',aL:.3,aR:.3})},
 e12(t){ck(t)},
 e13(t){sk(t,'e13',{m:'wow',aL:2.2,aR:2.2})},
 e14(t){const u=Z('e14');hawaiT(t,u)},
 e15(t){up(t,'e15','kraft',{m:'flat',aL:.1,aR:.1})},
 // ---- 5b. しずかな 夜 ----
 n0(t){sizuka(t,Z('n0'))},n1(t){sizuka(t,6)},n2(t){sizuka(t,6);kuro(t,460,300,.72)},
 n3(t){const u=Z('n3');uchuS(t,mix(1.0,1.5,eio(u/3.6)))},
 n4(t){uchuS(t,1.5)},
 n5(t){bg('cream');clerkS(400,420,.82);kori(t,eio(pr(t,v_('n5')+.3,v_('n5')+1.3)),0)},
 n6(t){up(t,'n6','navy',{m:'worry',aL:.4,aR:.4})},
 n7(t){bg('cream');clerkS(400,420,.82);kori(t,1,1)},
 n8(t){cam(960,640,1.35,()=>sizuka(t,6,{m:'ok'}))},
 // ---- 6. いちばん ふかい 所 ----
 f0(t){const u=Z('f0'),x=mix(-60,520,eio(pr(u,0,2.6)));huti(t,g=>bakeW(x,g+FT+(u<2.6?hop(u):0),1.05,{m:u<2.6?'ok':'wow',...(u<2.6?wk(u):{})}))},
 f1(t){cam(790,620,1.25,()=>huti(t,g=>bakeW(520,g+FT,1.05,{m:'worry'})))},
 f2(t){ck(t)},
 f3(t){bg('kraft');const R=[[700,500],[1080,528],[1225,872],[1330,880],[1450,528],[1900,500]];dan(R,{y0:180});clerkS(330,340,.62);const y=[878,645,412];for(let i=0;i<3;i++){const q=back(pr(t,v_('f3')+2.6+i*.25,v_('f3')+2.85+i*.25));if(q>0)at(1275,y[i],q,()=>paper(()=>{c.moveTo(-100-i*18,0);c.lineTo(-26,-231);c.lineTo(26,-231);c.lineTo(100+i*18,0);c.closePath()},'#4f6f9a',8)),at(1275,y[i],q,()=>paper(()=>{c.moveTo(-43,-178);c.lineTo(-26,-231);c.lineTo(26,-231);c.lineTo(43,-178);c.lineTo(14,-194);c.lineTo(-12,-174);c.closePath()},'#fff',2))}cardN(1660,380,back(pr(t,v_('f3')+1.0,v_('f3')+1.25)),'約1万900m',{z:62,col:RE});cardN(860,380,back(pr(t,v_('f3')+3.4,v_('f3')+3.65)),'富士山 約3つ',{z:72})},
 f4(t){sk(t,'f4',{m:'ok',aL:.6,aR:2.5})},
 f5(t){sk(t,'f5',{m:'angry',aL:2.6,aR:2.6},()=>{for(let i=0;i<5;i++)asr(210+i%3*110,190+(i/3|0)*100,110,.2*i,i)})},
 f6(t){const u=Z('f6');fill('#8fb9d6');kabe(t,mix(560,430,u/6.6),mix(520,360,u/6.6),u*430+Math.sin(u)*20,{dk:mix(.05,.5,u/6.6)});const y=430+Math.sin(u*2)*20;const X=960+Math.sin(u*2.4)*16,Y=y+510,h=handR(X,Y,1.05,2.9),l=handL(X,Y,1.05,2.9);for(const[p,e]of[[h,1],[l,-1]]){line([[960+e*150,y-190],p],13,'#faf7ee');line([[960+e*150,y-190],p],7,'#c9833c')}fieldS(960,y-190,.8);fig(X,Y,1.05,{m:u<4?'wow':'worry',aL:2.9,aR:2.9});hand(h[0],h[1],20);hand(l[0],l[1],20);hud(Math.min(10900,Math.round(mix(6000,10900,pr(u,.2,6.3))/100)*100))},
 f7(t){tani(t,g=>{bakeW(860,g+FT,1.1,{m:'ok'})})},
 f7a(t){fill('#0d0b18');kabe(t,140,40,300,{dk:.62});c.save();c.globalCompositeOperation='destination-over';c.restore();soraH(t);up_(t)},
 f8(t){const u=Z('f8');tani(t,g=>{bake(1360,g+22,140);figK(820,g+FT,1.15,{m:u<3?'ok':'worry'},u+.01);sunat(985,g+4,u,11,1.2);ana(985,g+16,pr(u,.2,4)*1.6)})},
 f9(t){cam(900,640,1.35,()=>tani(t,g=>{bake(1360,g+22,140);ana(985,g+16,1.6);kumaZ(1060,g+22);fig(820,g+FT,1.15,{m:'flat',aL:.2,aR:.2})}))},
 f10(t){up(t,'f10','kraft',{m:'worry',aL:.4,aR:.4})},
 f11(t){bg('cream');clerkS(330,320,.6);const R=bez([[700,250],[900,330],[1160,440],[1990,900]]);const q=pr(t,v_('f11')+.8,v_('f11')+1.5);c.save();c.beginPath();c.rect(700,330,1220,700);c.clip();c.fillStyle='#7cc0e6';c.fillRect(700,330,1220,700);c.restore();dan(R,{});if(q>0){fade(q,()=>{c.save();c.beginPath();c.moveTo(885,322);for(let x=885;x<=1165;x+=20)c.lineTo(x,yAt(R,x)+44);c.lineTo(1165,322);c.closePath();c.clip();c.fillStyle='rgba(255,216,74,.55)';c.fillRect(885,322,280*q,300);c.restore()});for(let i=0;i<5;i++)asr(918+i*52,yAt(R,918+i*52)+36,46,.4,i)}arrow([1090,190],[1040,300],18,RE,q,195);cardN(1420,190,back(pr(t,v_('f11')+.9,v_('f11')+1.15)),'約10mまで',{z:92,col:RE})},
 f12(t){up(t,'f12','kraft',{m:'flat',aL:.2,aR:.2})},
 f13(t){bg('cream');clerkS(500,470,1.0);cardN(1330,520,pv('f13'),'10m',{z:230,col:RE})},
 f14(t){const u=Z('f14');mitinori(t,u)},
 f15(t){sk(t,'f15',{m:'angry',aL:2.7,aR:2.7},()=>{for(let i=1;i<4;i++){const q=(t*1.1+i/3)%1;c.save();c.globalAlpha=(1-q)*.5;c.lineWidth=14;c.strokeStyle='#fff';c.beginPath();c.arc(960,560,360+q*700,0,7);c.stroke();c.restore()}})},
 // ---- 7. かえして ----
 g0(t){const u=Z('g0');kawa(t,u*210,g=>bakeW(800,g+FT-Math.abs(Math.sin(u*5))*5,1.1,{m:'flat',wk:Math.sin(u*5)*.36,lean:.07}))},
 g1(t){cam(860,640,1.3,()=>kawa(t,1180,g=>bakeW(800,g+FT,1.1,{m:'worry'})))},
 g2(t){bg('cream');clerkS(330,330,.62);const Y=640;c.fillStyle='#2f86cc';paper(()=>{c.moveTo(700,Y);for(let i=0;i<=20;i++)c.lineTo(700+i*32,Y+Math.sin(i+t*2)*5);c.lineTo(1340,870);c.lineTo(700,870);c.closePath()},'#3f97cf',10);paper(()=>{c.moveTo(1340,870);c.lineTo(1340,Y);c.lineTo(1620,430);c.lineTo(1880,Y);c.lineTo(1880,870);c.closePath()},'#8aa86a',10);puff(1500,260,130,41);puff(980,300,110,42);const q=(t*.7)%1;for(let i=0;i<3;i++)arrow([860+i*110,Y-20-q*20],[870+i*110,400-q*20],16,'#2f86cc',1,200+i);arrow([1130,270],[1330,250],16,'#2f86cc',1,204);for(let i=0;i<12;i++){const w=(t*1.6+hash(i))%1;line([[1410+i*17,340+w*130],[1404+i*17,362+w*130]],7,'#4f9fd6')}note('海',1020,770,72,{f:DG,tape:0,bg:'#cfe6fa',k:back(pr(t,v_('g2')+1.5,v_('g2')+1.75))})},
 g3(t){const u=Z('g3'),x=mix(-60,560,eio(pr(u,0,2.4)));asari_(t,g=>bakeW(x,g+FT+(u<2.4?hop(u):0),1.05,{m:u<2.3?'flat':'wow',...(u<2.4?wk(u):{})}))},
 g4(t){sk(t,'g4',{aL:2.2,aR:2.2})},
 g5(t){asariZ(t)},
 g6(t){asariZ(t);kuro(t,430,300,.74)},
 g7(t){cam(760,620,1.35,()=>asari_(t,g=>{bake(300,g+16,110);kumaZ(700,g+14);fig(500,g+FT,1.05,{m:'worry',aL:.1,aR:.1,lean:.07})}))},
 g8(t){sk(t,'g8',{m:'angry',aL:2.5,aR:2.5})},
 g9(t){bg('navy');glow(960,460,800,.4,'160,190,255');cam(960,500,1+.12*len('g9'),()=>clerkS(960,500,1.3))},
 g10(t){sk(t,'g10',{aL:2.7,aR:2.7})},
 g11(t){uchu(t);tama(1280,540,310,{fi:1,ko:1});fieldS(520,480,1.05)},
 g12(t){const u=Z('g12');if(u<3.4){const q=eio(pr(u,.4,3.1));uchu(t);tuki(1700,190,86);tikyu(640,640,430,1-q,'J',-.05);tama(1370,360,46*Math.cbrt(Math.max(.0001,1-q)));for(let i=0;i<26;i++){const w=(u*.7+i/26)%1;if(q<.02||q>.96)continue;const a=hash(i)*P2,sx=640+Math.cos(a)*300*hash(i+5),sy=640+Math.sin(a)*300*hash(i+5),x=mix(1370,sx,eio(w)),y=mix(360,sy,eio(w))-Math.sin(w*Math.PI)*120;c.fillStyle='#8fd0f2';c.beginPath();c.arc(x,y,mix(6,15,w),0,7);c.fill()}}else{const v=u-3.4,w=mix(0,.86,eio(pr(v,.3,4.8)));hama(t,{w,y1:850,id:7},()=>{fig(1240,915,1.1,{back:v<4.4?1:0,m:'ok',aL:.2,aR:.2});if(v>1.2)for(const[X,a]of[[520,0],[660,1],[400,2]])if(w<.72)asr(X,820+a*22,54,.1,a)});}wipe(t,s_('g12')+3.4,'cream',.4)},
 g13(t){cam(1180,640,1.2,()=>hama(t,{w:.86,y1:850,id:7},()=>fig(1240,915,1.1,{m:'ok',aL:.3,aR:.3})))},
 g13a(t){const u=Z('g13a');amee(t,u,{m:u<1.4?'ok':'wow',aR:u<1.4?.3:1.7,aL:.3})},
 g13b(t){sk(t,'g13b',{m:'ok',aL:2.6,aR:2.6},()=>ameL(t,.6))},
 g13c(t){ck(t,'cream',()=>{puff(1460,330,170,43);for(let i=0;i<9;i++){const w=(t*1.5+hash(i))%1;line([[1320+i*34,430+w*300],[1312+i*34,466+w*300]],9,'#4f9fd6')}},620,480,1.1)},
 g14(t){bg('kraft');clerkS(560,460,1.0);tokei(1330,500,1.25,mix(10,16,eio(pr(t,v_('g14'),v_('g14')+1.4))));cardN(1330,850,back(pr(t,v_('g14')+.1,v_('g14')+.35)),'6時間 後',{z:104,col:RE})},
 g15(t){up(t,'g15','kraft',{m:'ok',aL:.2,aR:.2})},
 // ---- 8. しおひがり ----
 h0(t){const u=Z('h0'),w=mix(.9,.06,eio(pr(u,.4,4.3)));hama(t,{w,id:9,sb:()=>sunD(mix(420,1240,eio(pr(u,.2,4.4))),mix(170,250,eio(pr(u,.2,4.4))),70,0)},()=>{bake(1120,915,140);figS(1340,915,1.1,{m:u<4.3?'ok':'ok'})});mul('#ffcf9a',.35*pr(u,1,4.4))},
 h1(t){sk(t,'h1',{m:'ok',aL:2.6,aR:2.6})},
 h2(t){const u=Z('h2'),n=Math.min(10,Math.floor(u*2.4));yuh(t,()=>{bake(1260,905,170,n);figK(820,905,1.15,{m:'ok'},u+.01);sunat(985,890,u,9);ana(985,908,1);for(let i=0;i<10;i++){const q=(u*2.4-i);if(q>0&&q<1){const x=mix(990,1260,q),y=880-Math.sin(q*Math.PI)*260-q*150;asr(x,y,70,q*6,i)}}})},
 h3(t){sk(t,'h3',{m:'ok',aL:.5,aR:2.4},()=>{for(let i=0;i<7;i++)asr(200+i%4*120,180+(i/4|0)*110,120,.2*i,i)})},
 h4(t){bg('cream');clerkS(470,450,.95);asr(1200,560,300,0,1);asr(1600,640,110,0,2);const q=pr(t,v_('h4')+.1,v_('h4')+.5);c.save();c.lineWidth=14;c.strokeStyle=RE;c.beginPath();c.arc(1600,640,110,-1.57,-1.57+P2*q);c.stroke();c.restore()},
 h5(t){const u=Z('h5'),q=eio(pr(u,.4,1.3));yuh(t,()=>{bake(1260,905,170,9);fig(780,905,1.15,{m:'ok',aL:.3,aR:mix(1.5,.8,q),lean:.10*q});const[a,b]=handR(780,905,1.15,mix(1.5,.8,q));asr(mix(a+10,a+34,q),mix(b-14,884,pr(u,1.0,1.4)),46,.2,2);hand(a,b,20)})},
 h6(t){cam(940,620,1.2,()=>yuh(t,()=>{bake(1260,905,170,9);fig(820,905,1.15,{m:'ok',aL:.3,aR:.3,lean:.05});asr(960,900,46,.2,2)}))},
 h7(t){ticket2(t,s_('h7'),[['海の水を',-210,110,INK],['ぜんぶ 抜いて',-80,96,INK]],'足もとに います',TM.stampT||e_('h7')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0'),d=pr(u,1.6,2.3),b=d*(1-pr(u,3.6,4.2));heya(t,()=>{fig(960,905,1.38,{m:u<3.4?'ok':'flat',aL:.3+b*1.5,aR:.3+b*1.5});tuk(960,690,900,215);spr('rice',1300,700,150,{id:75});kara(630,694,Math.min(5,2+Math.floor(u)));owan(960,mix(688,655,b),1.3,{yu:b<.1?1:0});},{yo:'#ffc890'})},
 m1(t){sk(t,'m1',{m:'wow',aL:1.0,aR:1.0})},
 m2(t){ck(t,'cream',()=>{owan(1430,720,1.5);for(let i=0;i<16;i++){c.fillStyle='#a88a5c';c.beginPath();c.arc(1330+hash(i)*200,770+hash(i+5)*40,5,0,7);c.fill()}},620,480,1.1)},
 m3(t){up(t,'m3','kraft',{m:'flat',aL:.2,aR:.2})},
 fin(t){fini(t)}};
// ---- 場面の中身 ----
const kumaZ=(x,y)=>{at(x,y-10,1,()=>{line([[-40,-6],[210,-34]],22,'#faf7ee');line([[-40,-6],[210,-34]],12,'#b98a4a');for(let i=0;i<5;i++){line([[-54+i*7,-6+i*4],[-74+i*11,24+i*4]],8,'#faf7ee')}for(let i=0;i<5;i++)line([[-54+i*7,-6+i*4],[-74+i*11,24+i*4]],5,'#7d8794');paper(()=>{c.moveTo(-66,-22);c.lineTo(-52,-30);c.lineTo(-18,8);c.lineTo(-32,16);c.closePath()},'#8a5a34',6)})};
const ana=(x,y,q)=>{c.fillStyle='rgba(80,52,28,.55)';c.beginPath();c.ellipse(x,y,78*q,14*q,0,0,7);c.fill()};
const nure=(x,y,q)=>{for(let i=0;i<3;i++){const w=(t2*.6+i/3)%1;c.strokeStyle=`rgba(255,255,255,${.8*(1-w)*q})`;c.lineWidth=5;c.beginPath();c.ellipse(x,y,70+w*70,12+w*12,0,0,7);c.stroke()}c.fillStyle=`rgba(110,196,226,${.55*q})`;c.beginPath();c.ellipse(x,y+4,96,18,0,0,7);c.fill()};
// バケツと くま手を 持って 歩く
function bakeW(x,y,k,d={}){const D={aL:.35,aR:1.35,...d},ro=p=>{const r=D.lean||0,a=p[0]-x,b=p[1]-y;return[x+a*Math.cos(r)-b*Math.sin(r),y+a*Math.sin(r)+b*Math.cos(r)]},h=ro(handR(x,y,k,D.aR)),l=ro(handL(x,y,k,D.aL));kuma(h[0],h[1],h[0]+14*k,y-56*k,k*.9);fig(x,y,k,D);line([[l[0]-34*k,l[1]+34*k],[l[0],l[1]],[l[0]+34*k,l[1]+34*k]],6*k,'#e9e2d0');bake(l[0],l[1]+104*k,82*k);hand(l[0],l[1],19*k);hand(h[0],h[1],19*k)}
const tokei=(x,y,k,h)=>at(x,y,k,()=>{disc(0,0,210,'#fffdf6',18);c.lineWidth=12;c.strokeStyle=INK;c.beginPath();c.arc(0,0,210,0,7);c.stroke();for(let i=0;i<12;i++){const a=i*P2/12;line([[Math.sin(a)*176,-Math.cos(a)*176],[Math.sin(a)*194,-Math.cos(a)*194]],9,INK)}const a=h/12*P2,b=h*P2;line([[0,0],[Math.sin(b)*160,-Math.cos(b)*160]],12,INK);line([[0,0],[Math.sin(a)*106,-Math.cos(a)*106]],20,RE);disc(0,0,14,INK,3)});
// 瀬戸内海の 切り口。q: 水の色、p: 歩く人
function seto(t,q,p){bg('cream');const R=bez([[560,430],[760,450],[930,740],[1300,770],[1560,730],[1720,450],[1920,420]]);dan(R,{y0:488,x0:790,x1:1690});if(q>0){c.save();c.beginPath();c.moveTo(790,488);c.lineTo(1690,488);for(let i=60;i>=0;i--){const x=560+i*22.67;if(x>786&&x<1694)c.lineTo(x,yAt(R,x))}c.closePath();c.fillStyle=`rgba(79,176,224,${.42*q})`;c.fill();c.restore()}spr('house',650,452,130,{id:78});spr('house',1800,448,130,{id:79});note('本州',640,280,60,{f:DG,tape:0});note('四国',1800,280,60,{f:DG,tape:0});const x=mix(700,1730,p);if(p>0)at(x,yAt(R,x)+4-Math.abs(Math.sin(t*9))*4*(p<1),.36,()=>doll(0,0,1,{m:'ok',aL:.3,aR:.3,wk:p<1?Math.sin(t*9)*.45:0}));}
// 島だった 山
const simaB=(t,g,sc)=>{for(const[X,w,h]of[[2500,620,430]]){const x=X-sc*.9+300;paper(()=>{c.moveTo(x-w/2,g(x)+20);c.quadraticCurveTo(x-w*.25,g(x)-h*.9,x,g(x)-h);c.quadraticCurveTo(x+w*.25,g(x)-h*.9,x+w/2,g(x)+20);c.closePath()},'#c2a676',12);paper(()=>{c.moveTo(x-w*.27,g(x)-h*.72);c.quadraticCurveTo(x-w*.2,g(x)-h*.95,x,g(x)-h-20);c.quadraticCurveTo(x+w*.2,g(x)-h*.95,x+w*.27,g(x)-h*.72);c.closePath()},'#5f9150',6);spr('house',x,g(x)-h+4,120,{id:80})}};
const don=(x,y,k)=>at(x,y,k,()=>{c.save();sh(14,8,.4);c.fillStyle='#2b2a33';c.beginPath();c.moveTo(-160,-10);c.quadraticCurveTo(-140,120,-60,124);c.lineTo(60,124);c.quadraticCurveTo(140,120,160,-10);c.fill();c.restore();c.save();c.beginPath();c.ellipse(0,-10,160,62,0,0,7);c.fillStyle='#2b2a33';c.fill();c.beginPath();c.ellipse(0,-10,144,50,0,0,7);c.clip();const m=IM.udon;c.drawImage(m,40,60,m.width*.72,m.height*.8,-160,-110,320,210);c.restore();if(1)steam(0,-60,.5,t2,5)});
// がけの ふち（大陸だなの おわり）
function gake(t,f){soko(t,{ta:TA,y:850,far:0,b:g=>{for(const[y,col]of[[700,'#a9bccb'],[770,'#96a8b8']]){c.fillStyle=col;c.beginPath();c.moveTo(-60,1200);for(let i=0;i<=40;i++)c.lineTo(-60+i*52,y+Math.sin(i*.3+y)*16);c.lineTo(2020,1200);c.fill()}}},g=>0);
 c.save();const p=(j=0)=>{c.beginPath();c.moveTo(980+j,846+j);for(let i=0;i<=16;i++)c.lineTo(1000+i*20-j+hash(i)*22,850+i*26);c.lineTo(2100,1300);c.lineTo(2100,300);c.lineTo(1040,300);c.closePath()};c.beginPath();c.rect(960,700,1100,500);c.clip();c.fillStyle='#8fa2b3';c.beginPath();c.moveTo(980,830);c.lineTo(2100,830);c.lineTo(2100,1200);c.lineTo(980,1200);c.fill();const G=c.createLinearGradient(0,820,0,1080);G.addColorStop(0,'rgba(120,150,176,.0)');G.addColorStop(1,'rgba(40,52,86,.85)');c.fillStyle=G;c.fillRect(960,820,1100,380);
 c.beginPath();c.moveTo(900,846);c.lineTo(980,850);for(let i=0;i<=12;i++)c.lineTo(985+i*30+hash(i)*20,858+i*24);c.lineTo(900,1300);c.closePath();c.lineWidth=16;c.strokeStyle='#f3ecdb';c.stroke();c.clip();c.drawImage(IM.sunaA,300,800,1300,560);c.restore();kai(()=>850,0,[['iwa',240,80,1],['wakame',60,90,3]]);if(f)f(()=>850)}
// 板で すべりおりる
function suberi(t,u){const q=eio(pr(u,.2,6.4)),d=mix(14,18,Math.min(1,u/2)),dep=mix(0,1,q);soko(t,{deg:-d,sc:u*1100,y:800,sky:'skyd',ta:[1560,200,mix(110,80,q)],tex:q>.55?'doroA':'sunaA',c1:lerpC('#b9a68e','#9a93a0',q),c2:lerpC('#a59078','#857d8c',q)},g=>{kai(g,u*1100,q<.5?KZ:[['iwa',300,110,1],['iwa',1500,140,4],['iwa',2400,80,6]]);const x=960,a=d*Math.PI/180;at(x,g(x)-6-Math.abs(Math.sin(u*5))*8,1,()=>{ita(0,0,1.05);bakeW(0,-14,1.05,{m:'wow',aL:1.0+Math.sin(u*9)*.2,aR:1.6,lean:-.14})},a);for(let i=0;i<8;i++){const w=(u*2.2+i/8)%1;moku(x-170-w*260,g(x-170-w*260)-w*60,16+w*30,'#e6d3ae',(1-w)*.7)}});mul('#8fa0d8',.35*q)}
// どろに しずむ 足
function doroF(x,y,k,d,z,b=0){fig(x,y+z+b,k,d);const p=j=>{c.beginPath();c.moveTo(x-150*k,y+80);for(let i=0;i<=20;i++){const e=i/20,X=x+(e*2-1)*150*k,m=Math.exp(-(((e*2-1)*1.6)**2));c.lineTo(X,y+6-m*10+hash(i)*4+j)}c.lineTo(x+150*k,y+80);c.closePath()};c.save();p(0);c.fillStyle='#efe7d6';c.fill();p(8);c.clip();c.drawImage(IM.doroA,200,200,700,300,x-160*k,y-10,320*k,120);c.restore()}
// 動画が 止まる（のではなく、ゆめの つづき）
function tomaru(t){tumazu(s_('c10')+.1,2.6);araku(Z('c11')<.35?240:112);dark(.38,'10,10,20');guru(960,500,120,t)}
// 線を ふんでいる。q: 足を どける
function fumu(t,q,d={}){naka(t,3000,g=>{const y=g(0);kebu([[-60,y+36],[500,y+30],[1040,y+22+(1-q)*10],[1500,y+34],[2000,y+30]],30);fig(mix(1040,1240,q),y+FT-(1-q)*22-Math.sin(q*Math.PI)*60,1.1,{m:'worry',aL:.4+Math.sin(q*Math.PI)*1.4,aR:.4+Math.sin(q*Math.PI)*1.4,...d})})}
// ---- 暑い 海の底 ----
function atui(t,sc,f,nt){naka(t,sc,g=>{for(let i=0;i<7;i++){const x=((i*330-sc*.6)%2300+2300)%2300-200;fade(.28,()=>curve([...Array(7).keys()].map(k=>[x+Math.sin(k*1.4+t*3+i)*16,g(x)-20-k*46]),20,'#fff4d8'))}if(f)f(g)},{ta:nt?null:TA,c1:'#c9a184',c2:'#b48a6c'});mul('#ffb27a',.45);glow(1500,120,900,.22,'255,220,150')}
const ase=(x,y,k,u)=>{for(let i=0;i<4;i++){const w=(u*.8+i/4)%1,e=i%2?1:-1;at(x+e*(150+w*50)*k,y-(400-w*140)*k,k*(1-w*.5),()=>{c.fillStyle='#58b4e4';c.strokeStyle='#faf7ee';c.lineWidth=5;c.beginPath();c.moveTo(0,-22);c.quadraticCurveTo(18,6,0,14);c.quadraticCurveTo(-18,6,0,-22);c.stroke();c.fill()})}};
// 空気が くぼみへ 流れこむ 図。q: 流れこみ、h: 熱くなる
function kuuki(t,q,h){bg('cream');const R=bez([[640,400],[830,430],[1050,820],[1520,820],[1720,430],[1920,400]]);c.save();c.beginPath();c.rect(640,150,1280,740);c.clip();for(let i=0;i<150;i++){const a=hash(i),b=hash(i+200),x0=650+a*1270,y0=170+b*250,ins=i<104,x1=1010+hash(i+7)*540,y1=470+Math.pow(hash(i+11),.55)*340,e=ins?cl(q*1.35-hash(i+5)*.35):0,x=mix(x0,x1,eio(e))+Math.sin(t*1.7+i)*7,y=mix(y0,y1,eio(e))+Math.cos(t*1.9+i)*7;if(y>yAt(R,cl(x,640,1920))-14)continue;c.fillStyle=lerpC('#4f9fd6','#e2473a',cl(h*(y-420)/330));c.beginPath();c.arc(x,y,9,0,7);c.fill()}c.restore();dan(R,{});if(q>0&&q<1)for(const e of[-1,1])arrow([1285+e*430,360],[1285+e*260,540],20,'#2f6fb8',q,210+e);if(h>0){for(let i=0;i<3;i++)arrow([1130+i*155,mix(470,520,(t*.8)%1)],[1130+i*155,mix(610,660,(t*.8)%1)],18,RE,h,214+i);note('ぎゅっ',1285,730,72,{f:DG,tape:0,bg:YE,k:back(pr(h,.3,.6))})}spr('house',735,416,120,{id:77});clerkS(330,330,.62)}
// うち。シロクマが るすばん
function uti(t,u){heya(t,()=>{tuk(1450,660,420,245);phoneS(1450,610,.9,0);if(u>2.4){const q=(u*1.3)%1;for(const e of[-1,1])for(let j=0;j<2;j++){c.strokeStyle='#fff';c.lineWidth=9;c.beginPath();c.arc(1450,610,90+j*34,e>0?-.6:Math.PI-.6,e>0?.6:Math.PI+.6);if(q<.6)c.stroke()}}const b=Math.sin(u*7);at(760,905,1,()=>{c.scale(1+b*.02,1-b*.03);spr('bear',0,0,560,{id:71})});for(let i=0;i<2;i++){const w=(u*1.1+i/2)%1;fade((1-w)*.8,()=>puff(470-w*110,590-w*30,18+w*22,50+i))}spr('pengK',1120,905,210,{id:72,r:Math.sin(u*7+1)*.05})})}
function tel(t,k,d){up(t,k,'kraft',{aL:.3,aR:2.25,...d},()=>{const[a,b]=handR(960,1270,2.2,2.25);phoneS(a-28,b-52,1.35,.18);hand(a,b,42)})}
// 海の玉から のびる ストロー
function suto(t,u,x,y,s=0){const q=out(pr(u,.1,.9)),mx=x+16,my=y-344,P=[];const F=[[1560,-40],[1500,190],[1080,300],[mx+120,my-60],[mx,my]];for(let i=0;i<=40;i++){const e=i/40*q*4,k=Math.min(3,e|0),r=e-k;const p0=F[Math.max(0,k-1)],p1=F[k],p2=F[k+1],p3=F[Math.min(4,k+2)],cr=j=>.5*((2*p1[j])+(-p0[j]+p2[j])*r+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*r*r+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*r*r*r);P.push([cr(0),cr(1)])}line(P,36,'#faf7ee');line(P,24,'#f6d6d2');c.save();c.setLineDash([18,26]);line(P,24,'#e8574a');c.restore();if(s>0)for(let i=0;i<8;i++){const w=(s*.8+i/8)%1,p=P[Math.min(40,Math.round(w*40))];c.fillStyle='#4fa8dc';c.beginPath();c.arc(p[0],p[1],9,0,7);c.fill()}tama(1590,40,190,{fi:1})}
// ---- 海の底の 山 ----
function yama(t,sc,q,f){soko(t,{sc,ta:[430,190,96],tex:'doroA',y:860,c1:'#b0a090',c2:'#9a8a78',fh:.4,b:g=>{const M=(o,h,col,dx)=>{c.save();sh(20,-6,.3);c.beginPath();c.moveTo(-60,1200);const n=9;for(let i=0;i<=n;i++){const x=-120+i*270-dx,y=870-(i%2?1:.42)*h*q*(.75+hash(i+o)*.4);c.lineTo(x,y)}c.lineTo(2300,1200);c.closePath();c.lineJoin='round';c.lineWidth=14;c.strokeStyle='#faf7ee';c.stroke();c.fillStyle=col;c.fill();c.clip();c.globalAlpha=.3;c.drawImage(IM.soilD,-60,150,2200,1100);c.restore()};M(3,520,'#8d8078',(sc*.2)%540);M(8,360,'#76695f',(sc*.4)%540)}},f)}
function sanmy(t,q,w=0){const X=1290,Y=550,R=400,rg=f=>{if(w<=0)return;const P=[];for(let i=0;i<=80*w;i++){const a=i/80*P2*1.5+2.2,z=Math.sin(a);if((z>0)!=f){if(P.length>1)seg(P);P.length=0;continue}P.push([X+Math.cos(a)*R*1.13,Y+z*R*.26-(i/80-.5)*110])}if(P.length>1)seg(P)},seg=P=>{line(P.slice(),30,'#faf7ee');line(P.slice(),18,RE)};rg(false);tikyu(X,Y,R,1,'D',.0);const K=[[.42,-.14],[.2,.08],[.16,.33],[.02,.5],[.07,.68],[-.02,.84],[.03,.97]],P=[];for(let i=0;i<=48*q;i++){const e=i/48*5.999,k=e|0,r=e-k,p=j=>K[Math.max(0,Math.min(6,j))],cr=j=>.5*(2*p(k)[j]+(p(k+1)[j]-p(k-1)[j])*r+(2*p(k-1)[j]-5*p(k)[j]+4*p(k+1)[j]-p(k+2)[j])*r*r+(3*p(k)[j]-p(k-1)[j]-3*p(k+1)[j]+p(k+2)[j])*r*r*r);P.push([X+cr(0)*R,Y+cr(1)*R])}if(P.length>1){line(P,34,'#faf7ee');line(P,20,RE);for(let i=2;i<P.length;i+=4){const[x,y]=P[i];paper(()=>{c.moveTo(x-20,y+12);c.lineTo(x,y-26);c.lineTo(x+20,y+12);c.closePath()},'#8a5a34',6)}}rg(true)}
function entoS(t,q,f){soko(t,{sc:500,ta:[330,190,90],tex:'doroA',y:860,c1:'#8d8590',c2:'#776e78',fh:.5,sky2:'#c9cfe6'},g=>{ento(1650,g(0)+10,1.15,t,q,2);ento(1010,g(0)+10,.95,t+.4,q,1);ento(1330,g(0)+16,1.6,t+.2,q,0);if(f)f(g)})}
// ハワイ。q: 0 ふもと 1 てっぺん
function hawaP(t){paper(()=>{c.moveTo(60,900);c.quadraticCurveTo(700,300,900,-1300);c.lineTo(1180,-1300);c.quadraticCurveTo(1380,300,1980,900);c.closePath()},'#7d6a58',18);c.save();c.beginPath();c.moveTo(60,900);c.quadraticCurveTo(700,300,900,-1300);c.lineTo(1180,-1300);c.quadraticCurveTo(1380,300,1980,900);c.clip();c.globalAlpha=.4;for(let i=0;i<3;i++)c.drawImage(IM.soilD,0,-1300+i*760,2000,770);c.globalAlpha=.16;c.fillStyle='#1a1020';c.beginPath();c.moveTo(1040,-1300);c.lineTo(2100,-1300);c.lineTo(2100,900);c.lineTo(1300,900);c.fill();c.restore();
 paper(()=>{c.moveTo(860,-1180);c.quadraticCurveTo(890,-1330,1040,-1360);c.quadraticCurveTo(1190,-1330,1222,-1180);c.lineTo(1150,-1150);c.lineTo(1060,-1186);c.lineTo(960,-1146);c.closePath()},'#5f9c4e',10)}
function hawai(t,q,m){fill('#7db9e0');c.save();c.globalAlpha=.9;c.drawImage(IM.skyd,-260,-140,2500,1360);c.restore();cam(960,mix(540,-1130,q),1,()=>{if(q<.9)tama(1640,-240,150,{fi:1});for(const[x,y,s,i]of[[330,-420,90,51],[1660,-760,110,52],[260,-980,80,53]])puff(x+Math.sin(t*.4+i)*20,y,s,i);hawaP(t);yasi(905,-1320,1.25);yasi(1165,-1315,1.0);spr('turt',1040,-1345,170,{id:73});c.save();c.translate(0,0);rim('doroA',880);c.restore();fig(300,905,.8,{back:1,aL:.2,aR:.2});{c.save();c.setLineDash([34,26]);c.lineDashOffset=-t2*20;line([[-60,-430],[700,-430]],10,'#2f86cc');line([[1330,-430],[2000,-430]],10,'#2f86cc');c.restore();note('もとの 海面',1640,-500,62,{f:DG,tape:0,bg:'#cfe6fa'})}})}
function hawaiT(t,u){fill('#7db9e0');c.drawImage(IM.skyd,-260,-140,2500,1360);puff(320+u*20,300,110,51);puff(1640-u*16,220,90,52);cam(1040,-1420,1.0,()=>0);at(960,800,1,()=>{paper(()=>{c.moveTo(-760,420);c.quadraticCurveTo(-560,-90,0,-110);c.quadraticCurveTo(560,-90,760,420);c.closePath()},'#5f9c4e',18);yasi(-420,-40,1.9);yasi(470,-30,1.6);spr('turt',40,-86,480,{id:73,r:Math.sin(u*6.5)*.10})})}
// ---- しずかな 夜 ----
function sizuka(t,u,d={}){{const G=c.createLinearGradient(0,0,0,820);G.addColorStop(0,'#101838');G.addColorStop(1,'#3a4a86');c.fillStyle=G;c.fillRect(0,0,W,H);fade(.5,()=>c.drawImage(IM.starN,-100,-60,2202,1180))}uchuB(t);tama(1420,mix(330,290,eio(u/6)),190,{fi:1,ko:1});for(const[h,col]of[[90,'#4a4f78'],[40,'#3f4368']]){c.fillStyle=col;c.beginPath();c.moveTo(-60,1200);for(let i=0;i<=40;i++)c.lineTo(-60+i*52,800-h*.5-h*.5*Math.sin(i*.22+h));c.lineTo(2020,1200);c.fill()}c.save();c.beginPath();c.rect(-60,780,2100,400);c.clip();rim('doroA',800);mul('#5a669c',.95);c.restore();figS(760,905,1.1,{m:'flat',...d});kumaZ(1180,915);bake(520,915,130)}
const uchuB=t=>{for(let i=0;i<50;i++)star4(hash(i*3)*W,hash(i*3+1)*620,2+hash(i+2)**3*8,'rgba(255,250,235,.9)')};
function uchuS(t,z){uchu(t);cam(960,540,z,()=>tama(960,540,270,{fi:1,ko:1}))}
// すわる もしも（ひざを のばして）
function figS(x,y,k,d={}){const D={m:'ok',aL:.35,aR:.35,...d};c.save();c.beginPath();c.rect(x-400*k,y-900*k,800*k,900*k-30*k);c.clip();fig(x,y+88*k,k,D);c.restore();const L=e=>[[x+e*26*k,y-46*k],[x+e*62*k,y-2*k]];for(const e of[-1,1])line(L(e),58*k,'#faf7ee'),disc(x+e*70*k,y+8*k,29*k,'#fff',7*k);for(const e of[-1,1]){line(L(e),42*k,'#3f5488');disc(x+e*70*k,y+8*k,29*k,'#fff',2*k);disc(x+e*70*k,y+10*k,17*k,'#d9d6cf',0)}}
// 海の玉の 切り口。q: 氷、f: 魚
function kori(t,q,f){const X=1290,Y=540,R=340;disc(X,Y,R,'#e8f4fb',18);disc(X,Y,R-10-34*q,'#2f86cc',2);c.save();c.beginPath();c.arc(X,Y,R-10-34*q,0,7);c.clip();const G=c.createRadialGradient(X-80,Y-120,40,X,Y,R);G.addColorStop(0,'rgba(140,215,245,.8)');G.addColorStop(1,'rgba(10,50,110,.6)');c.fillStyle=G;c.fillRect(X-R,Y-R,R*2,R*2);if(f)SAKANA.forEach(([n,p,w],i)=>{const a=i*1.17+t*(.3+.05*i),r=R*(.2+.4*hash(i+3));spr(n,X+Math.cos(a)*r,Y+Math.sin(a)*r*.85,R*w*.9,{ay:.5,id:i+80,s:0,fl:Math.sin(a)<0?1:0})});c.restore();if(!f)note('氷',X+R-20,Y-R+90,64,{f:DG,tape:0,k:back(pr(q,.6,1))});else note('水',X+R-20,Y-R+90,64,{f:DG,tape:0,bg:'#cfe6fa',k:back(pr(t,v_('n7')+.1,v_('n7')+.35))})}
// ---- 海溝 ----
function huti(t,f){naka(t,0,g=>0,{ta:[330,190,86],c1:'#8a8594',c2:'#777082',sky2:'#c3cbe6',fh:.6});c.save();const L=i=>1010+i*17+hash(i)*36,Rr=i=>1770-i*17-hash(i+30)*36,p=j=>{c.beginPath();for(let i=0;i<=12;i++)c.lineTo(L(i)-j,842+i*24);for(let i=12;i>=0;i--)c.lineTo(Rr(i)+j,842+i*24);c.closePath()};p(12);c.fillStyle='#f3ecdb';c.fill();p(0);c.clip();c.fillStyle='#0f0c1a';c.fillRect(900,800,1200,500);for(const e of[0,1]){c.save();c.beginPath();for(let i=0;i<=12;i++)c.lineTo(e?Rr(i):L(i),842+i*24);for(let i=12;i>=0;i--)c.lineTo((e?Rr(i)-150+i*4+hash(i+9)*30:L(i)+150-i*4-hash(i+7)*30),842+i*24);c.closePath();c.clip();c.drawImage(IM.canyA,0,IM.canyA.height*.3,IM.canyA.width,IM.canyA.height*.6,e?1500:900,820,700,420);c.fillStyle='rgba(20,14,34,.28)';c.fillRect(900,800,1200,500);c.restore()}const G=c.createLinearGradient(0,846,0,1080);G.addColorStop(0,'rgba(12,10,24,0)');G.addColorStop(1,'rgba(12,10,24,.92)');c.fillStyle=G;c.fillRect(900,800,1200,500);c.restore();if(f)f(850)}
// 谷の いちばん下
function tani(t,f){fill('#7f9fc0');tama(960,60,54);const G=c.createLinearGradient(0,0,0,900);G.addColorStop(0,'rgba(20,18,40,0)');G.addColorStop(1,'rgba(20,18,40,.75)');c.fillStyle=G;c.fillRect(0,0,W,H);kabe(t,200,560,300,{dk:.42});c.save();c.beginPath();c.rect(-60,820,2100,400);c.clip();rim('doroA',845);c.fillStyle='rgba(40,34,70,.32)';c.fillRect(-60,820,2100,400);c.restore();if(f)f(850)}
const soraH=t=>{c.save();c.beginPath();c.moveTo(0,0);c.restore()},up_=t=>{fill('#120f1e');const z=1+.04*len('f7a');cam(960,540,z,()=>{const p=j=>{c.beginPath();for(let i=0;i<=22;i++)c.lineTo(-60+i*94,470-j+hash(i)*56+Math.sin(i*.5)*30);for(let i=22;i>=0;i--)c.lineTo(-60+i*94,600+j+hash(i+50)*56+Math.sin(i*.5)*30);c.closePath()};c.save();c.drawImage(IM.canyA,0,300,1500,700,-100,-60,2120,700);c.save();c.translate(0,1140);c.scale(1,-1);c.drawImage(IM.canyA,0,300,1500,700,-100,-60,2120,600);c.restore();dark(.62,'14,10,28');p(12);c.fillStyle='#f3ecdb';c.fill();p(0);c.clip();c.drawImage(IM.skyd,-100,300,2200,500);tama(1180,548,40);c.restore()});at(960,1130,1,()=>0);fig(300,1075,1.0,{back:1,aL:.2,aR:.2})};
// 来た道を ひきの絵で
function mitinori(t,u){bg('kraft');const R=bez([[60,250],[250,290],[420,330],[560,400],[820,640],[1360,660],[1500,680],[1610,890],[1690,890],[1780,680],[1920,650]]);dan(R,{y0:262,x0:180,x1:1920});const q=eio(pr(u,.3,3.2)),x=mix(1650,250,q),P=[];for(let i=0;i<=50;i++){const X=mix(1650,x,i/50);P.push([X,yAt(R,X)-26])}c.save();c.setLineDash([26,20]);line(P,12,RE);c.restore();at(1650,888,.36,()=>doll(0,0,1,{m:'wow',aL:.4,aR:.4}));for(let i=0;i<3;i++)asr(222+i*34,yAt(R,222+i*34)+24,34,.4,i);const k=back(pr(u,3.2,3.5));if(k>0){c.save();c.lineWidth=14;c.strokeStyle=RE;c.beginPath();c.arc(252,302,86*k,0,7);c.stroke();c.restore();cardN(480,150,k,'ここです',{z:80,col:RE})}}
// 水のない 川
function kawa(t,sc,f){c.drawImage(IM.skyd,-260-(sc*.03)%80,-140,2500,1360);tama(1530,215,112);strip('hillD',-220-sc*.1,560,1.15);c.save();const p=(a,b)=>{c.beginPath();c.moveTo(-60,a);for(let i=0;i<=40;i++)c.lineTo(-60+i*52,a+hash(i+17+(sc/52|0))*8);c.lineTo(2020,b);c.lineTo(-60,b);c.closePath()};p(700,1200);c.fillStyle='#f3ecdb';c.fill();p(708,1200);c.clip();c.drawImage(IM.lawn,-60,640,2100,700);c.restore();c.save();p(760,1200);c.fillStyle='#e9dcc2';c.fill();p(772,1200);c.clip();c.drawImage(IM.soilD,-60,740,2100,700);for(let i=0;i<30;i++){const x=((hash(i)*2200-sc)%2200+2200)%2200-120,y=800+hash(i+9)*260;disc(x,y,10+hash(i+4)*15,['#b9b2a6','#a49c90','#c9c2b4'][i%3],4)}for(let i=0;i<16;i++){const x=((hash(i+60)*2200-sc)%2200+2200)%2200-120,y=790+hash(i+70)*150;line([[x,y],[x+40,y+22],[x+30,y+50]],5,'rgba(60,34,16,.6)');line([[x+40,y+22],[x+90,y+18]],5,'rgba(60,34,16,.6)')}c.restore();mul('#ffc890',.4);if(f)f(880)}
// かわいた 浜の アサリ
const AS=[[900,0],[1010,34],[1120,6],[1230,40],[1340,10],[1450,36],[1560,4],[1670,30],[1060,-22],[1290,-24],[1510,-22]];
function asari_(t,f){hama(t,{umi:0,sb:()=>tama(1530,190,100),id:12},()=>{AS.map((p,i)=>[...p,i]).sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>asr(x,890+y*.8-20,78,.15*(hash(i)-.5),i));if(f)f(900)});mul('#ffc08a',.35)}
function asariZ(t){hama(t,{umi:0,id:12},()=>0);mul('#ffc08a',.35);cam(960,560,1,()=>{for(const[x,y,w,i]of[[620,650,330,1],[1010,740,380,2],[1420,640,340,3]]){const q=t2%2.6<.18&&i==2?6:0;asr(x+q,y,w,0,i);const e=(t2*.35+i*.3)%1;c.fillStyle='rgba(88,180,228,.0)'}})}
// 雨
const ameL=(t,a=1)=>{for(let i=0;i<60;i++){const w=(t*1.5+hash(i))%1,x=hash(i+100)*2000-20;line([[x-w*30,w*1000-40],[x-w*30-8,w*1000]],6,`rgba(150,205,240,${a})`)}};
function amee(t,u,d){hama(t,{w:.7,id:7,sb:()=>{mul('#aab6cc',.8)}},()=>{for(let i=0;i<5;i++)puff(240+i*370+Math.sin(t*.4+i)*16,130+(i%2)*50,170,60+i);fade(pr(u,.4,1.2),()=>ameL(t,.95));fig(900,915,1.15,d);});mul('#b9c3dc',.45)}
function yuh(t,f){hama(t,{w:.05,id:9,sb:()=>sunD(1500,300,80,.4)},f);mul('#ffcf9a',.38)}
const kara=(x,y,n)=>{paper(()=>c.ellipse(x,y-8,120,24,0,0,7),'#f4f1e8',8);for(let i=0;i<n;i++)asr(x-66+i*33,y-26-(i%2)*8,66,(hash(i)-.5)*1.6,i+40)};
// おわり: 夜の 台所。アサリの 砂ぬき
function fini(t){const u=Z('fin'),SP=[2.6,5.2,7.4,10.4,13.2,16],BX=1180;heya(t,()=>{paper(()=>c.rect(1500,120,300,330),'#1d2650',16);moonD(1650,250,62);for(const[x,y]of[[1550,170],[1760,190],[1560,390],[1740,400]])star4(x,y,7,'#fffaeb');line([[1650,120],[1650,450]],10,'#faf7ee');line([[1500,290],[1800,290]],10,'#faf7ee');
 const sl=u>14.4,wet=u>10.7&&u<13;fig(760,905,1.15,{m:wet?'wow':sl?'flat':'ok',aL:.3,aR:wet?1.8:.5,lean:sl?.10+Math.sin(u*1.4)*.02:.05});tuk(BX,690,760,215);
 // うつわ
 c.save();const p=()=>{c.beginPath();c.moveTo(BX-230,520);c.quadraticCurveTo(BX-210,684,BX-130,690);c.lineTo(BX+130,690);c.quadraticCurveTo(BX+210,684,BX+230,520);c.closePath()};p();c.fillStyle='rgba(225,240,250,.55)';c.fill();c.save();p();c.clip();c.fillStyle='rgba(110,190,225,.62)';c.fillRect(BX-240,560+Math.sin(t2*1.5)*2,480,140);const s=Math.min(1,u/18);c.fillStyle='#c9a872';c.beginPath();c.ellipse(BX,694,190*s+10,16*s+2,0,Math.PI,P2);c.fill();[[-140,664],[-60,672],[24,668],[104,672],[-100,626],[-16,624],[70,628]].forEach(([x,y],i)=>{const a=SP.findIndex(q=>u>q&&u<q+.5);asr(BX+x,y-(a>=0&&a%7==i?6:0),92,(hash(i)-.5)*.5,i)});c.restore();p();c.lineWidth=9;c.strokeStyle='#faf7ee';c.stroke();c.restore();
 // 水を ぴゅっ
 SP.forEach((q,i)=>{const w=(u-q)/.75;if(w<0||w>1)return;const x0=BX-120+(i%7)*38,big_=i==3,dx=big_?-300:(i%2?90:-70),h=big_?210:120;for(let j=0;j<9;j++){const e=w*1.3-j*.045;if(e<0||e>1)continue;c.fillStyle='#8fd0f2';c.beginPath();c.arc(x0+dx*e,556-Math.sin(e*Math.PI*(big_?.62:.9))*h,10-j*.7,0,7);c.fill()}});
 clerkS(262,250,.44);fieldS(1240,mix(150,190,Math.sin(u)*.5+.5),.42);if(sl)for(let i=0;i<3;i++){const q=(u*.4+i/3)%1;fade((1-q)*.9,()=>tx('Z',925+q*70+i*10,430-q*150,44+i*12,'#fff',{f:DG}))}},{yo:1,z:mix(1.06,1,eio(pr(u,0,9)))});if(u>19.6)dark(pr(u,19.6,21.6))}
