// 第15号「太陽を 消したい」の時間割。KEY は行の名前 → 絵
const NAMES=[['黒井',1480,640,'a2','#fbf7ec',.04],['もしも',1180,560,'a3','#ffe0a0'],['サテ',1180,640,'b1','#cfe0fa']];
const CUT={a0:'i:560:330',a4:'w:cream',a5:'w:kraft',a6:'w:cream',a8:'w:kraft',a9:'w:cream',a12:'w:navy',a13:'w:cream',a14:'w:kraft',b1:'i:960:560',b3:'w:navy',b9:'w:kraft',b10:'w:navy',b12:'w:kraft',b13:'w:navy',b14:'w:kraft',c0:'i:960:560',c1:'w:kraft',c2:'w:cream',c3:'w:navy',c8:'w:cream',c9:'w:kraft',c10:'w:navy',c12:'w:cream',c13:'w:kraft',c14:'w:navy',c17:'w:kraft',c19:'w:cream',d1:'w:kraft',d2:'i:960:560',d4:'w:kraft',d5:'w:navy',d8:'w:kraft',d9:'w:navy',d10:'w:kraft',d11:'w:cream',d12:'w:kraft',d13:'w:navy',d14:'w:kraft',d15:'w:navy',d16:'w:cream',d16b:'w:kraft',d18:'w:kraft',d20:'w:cream',e1:'i:560:330',e3:'w:kraft',e4:'w:navy',e7:'w:cream',e10:'w:navy',e11:'w:cream',e13:'w:navy',e15:'w:kraft',e16:'w:cream',e23:'w:kraft',e24:'w:navy',e25:'w:kraft',e26:'w:navy',e27:'w:kraft',f1:'i:560:330',f2:'w:navy',f4:'w:cream',f6:'w:navy',f7:'w:cream',f8:'w:navy',f9:'w:cream',g1:'w:kraft',g3:'w:navy',g4:'w:cream',g5:'w:kraft',g6:'w:navy',g7:'w:cream',g13b:'w:navy',g14:'w:navy',g17:'w:cream',g19:'w:navy',g20:'w:navy',g20b:'w:navy',g21:'w:navy',g23:'w:kraft',g24:'w:navy',g25:'w:kraft',g27:'w:kraft',j1:'i:560:330',j3:'w:kraft',j4:'w:navy',j5:'w:kraft',j6:'w:navy',j7:'w:cream',j8:'w:navy',j11:'w:kraft',j11b:'w:cream',j12:'w:kraft',j13:'w:cream',k0:'w:navy',k5:'w:kraft',k6:'w:navy',k7:'w:kraft',k9:'w:cream',m0:'i:560:330'};
const HB=[['#2f7fb0','#3a8ec0'],['#2a6fa8','#357fba'],['#c8622c','#d6763e'],['#c8862c','#d6983e'],['#2c3a78','#36468a'],['#3a4a86','#465796']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['水を かけます','海も かけます','もっと 水','かるく します','中だけ とめます','お待ちください'][n-1],b=>{const y=b*22;
 if(n==1){spr('fireR',1420,860-y,820,{id:51,r:-.03});const q=(u*1.3)%1;for(let i=0;i<6;i++)disc(1640+((q+i/6)%1)*300,560-Math.sin(((q+i/6)%1)*Math.PI)*170,26,'#6fb7e8',8)}
 if(n==2)furo(t,1420,900-y*.5,1.0);
 if(n==3)mizuD(1420,560-y,300);
 if(n==4)spr('otama',1420,560-y,720,{ay:.5,id:57,r:Math.sin(u*2)*.12});
 if(n==5)naka(t,1420,560,310,{n:44,st:1});
 if(n==6){for(const e of[0,1,2])kakef(1080,1780,300+e*170-y*(1-e*.3),200,e,0);doll(1420,470-y,.8,{m:'flat',aL:2.4,aR:2.4})}},{bp:[138,120,132,110,96,72][n-1]});
const kao=(t,k,d,f)=>shout(t,d,f);
const rayS=(t,a=.5)=>{for(const e of[-1,1])glow(960+e*900,120,900,a,'255,250,230')};
const SU={a:[300,300,46,0],m:[330,200,54,0],h:[330,190,60,0],w:[330,200,98,1],o:[470,170,46,-.25],r:[470,190,32,-.75],y:[330,330,52,-.5]};
const Rk=(t,o)=>heya(t,o);
const kuR=(t)=>kuro(t,1500,330,.72);
const KEY={
 // ---- 先出し ----
 o0(t){const u=Z('o0');uch(t);const q=eio(pr(u,0,1.3));taiyo(1180,540,mix(330,430,pr(u,1.2,1.7)),{h:mix(0,1,pr(u,1.2,1.7)),ray:u>1.4?.24:0});if(u<1.5)mizuD(mix(-200,900,q),540,300);else yuge(900,640,pr(u,1.4,2.6),2.4,10);if(u>1.15&&u<1.5)fade(.5,()=>puff(960,540,260,3))},
 o1(t){kao(t,'o1',{m:'wow'},()=>rayS(t))},
 o2(t){uch(t);taiyo(1180,540,430,{h:1,ray:.24});clerkS(430,420,.95)},
 o3(t){kao(t,'o3',{aL:2.0+Math.sin(t*22)*.5,aR:2.0-Math.sin(t*22)*.5,m:'wow'})},
 ttl(t){const u=Z('ttl');uch(t);taiyo(960,mix(1500,1130,eio(pr(u,0,1.2))),620,{ray:.12});[...'太陽を'].forEach((q,i)=>at(600+i*360,200,back(pr(u,.1+i*.1,.32+i*.1)),()=>{c.save();sh(18,10,.45);c.fillStyle=WH;c.fillRect(-150,-134,300,268);c.restore();big_(q,0,8,220,INK)},jit(i+40,.05)));cardN(960,450,back(pr(u,.9,1.15)),'消したい',{z:180,col:RE,r:-.03})},
 // ---- 1. 朝 ----
 a0(t){const u=Z('a0'),q=eio(pr(u,.4,3.2)),h=pr(u,2.9,3.7);Rk(t,{sky:'asa',sun:[300,mix(470,300,q),46,0],hi:h*.8,dk:mix(.42,0,q),f:()=>neru(t,{m:u>3.9?'worry':'flat'}),z:[mix(960,1000,q),mix(540,560,q),mix(1,1.06,q)]})},
 a1(t){Rk(t,{sky:'asa',sun:SU.a,hi:.9,f:()=>neru(t,{m:'worry'}),z:[920,720,1.75]})},
 a2(t){Rk(t,{sky:'asa',sun:SU.a,hi:.8,f:()=>{neru(t,{m:'worry'});clerkS(1500,360-(1-back(pr(Z('a2'),0,.3)))*500,.75)}})},
 a3(t){const u=Z('a3');Rk(t,{sky:'asa',sun:SU.a,hi:.9,f:()=>neru(t,{m:'flat',up:eio(pr(u,.9,1.5))*.5}),z:[960,700,1.45]})},
 a4(t){const u=Z('a4');fill('#ffd9a0');glow(960,300,1100,.6,'255,190,110');rim('floorW',800,4);tokei(960,900,560,265,Math.abs(Math.sin(u*6))*0+(u<.7?Math.sin(t*50)*.03:0));kuro(t,420,380,.75);cardN(1520,460,back(pr(t,v_('a4')+.5,v_('a4')+.75)),'4:25',{z:150,col:RE})},
 a5(t){kao(t,'a5',{m:'wow'})},
 a6(t){Rk(t,{sky:'asa',sun:SU.a,hi:.8,f:()=>okiru(t,{m:'angry',aL:1.9+Math.sin(t*12)*.08,aR:.3})})},
 a7(t){Rk(t,{sky:'asa',sun:SU.a,hi:.8,f:()=>{okiru(t,{m:'angry',aL:1.9,aR:.3});clerkS(1500,360,.75)}})},
 a8(t){kao(t,'a8',{aL:1.2,aR:1.2,m:'angry'})},
 a9(t){const u=Z('a9'),on=[.9,1.5,2.0,2.4,2.8].filter(x=>u>x).length%2,h=.5+.5*Math.sin(u*Math.PI*2*1.6);Rk(t,{sky:'asa',sun:SU.a,hi:.7,lamp:on,f:()=>{paper(()=>c.roundRect(1418,540,74,112,10),'#fff',8);c.fillStyle=on?'#ffb13a':'#c8c2b4';c.fillRect(1438,on?554:600,34,40);haku(mix(1000,1240,eio(pr(u,0,.7))),908,1.15,{m:u>2.9?'worry':'ok',hz:u<.7?14:0,bo:u<.7?10:0,aR:u>.7?1.72+Math.sin(t*16)*.06:.4,aL:.3})}})},
 a10(t){Rk(t,{sky:'asa',sun:SU.a,hi:.7,lamp:0,f:()=>{paper(()=>c.roundRect(1418,540,74,112,10),'#fff',8);c.fillStyle='#c8c2b4';c.fillRect(1438,600,34,40);doll(1240,908,1.15,{m:'worry',aL:.3,aR:1.72});clerkS(1640,330,.75)}})},
 a11(t){const v=pr(t,v_('a11')+.9,e_('a11'));Rk(t,{sky:'asa',sun:SU.a,hi:.6,f:()=>{doll(1010,908,1.15,{m:v>0&&v<1?'wow':'angry',aL:.5,aR:.5,lean:-.12-v*.08});if(v>0&&v<1)for(let i=0;i<7;i++){const q=(t*2.2+i/7)%1;fade(1-q,()=>curve([[930-q*330,500-i%3*34-q*110],[880-q*330,480-i%3*34-q*110],[840-q*330,500-i%3*34-q*120],[790-q*330,476-i%3*34-q*120]],10,'#fff'))}}})},
 a12(t){const u=pr(t,v_('a12'),v_('a12')+1.6);uch(t);taiyo(1640,470,170);globe(230,560,54,t*.1,{pin:0});for(let i=0;i<24*u;i++)disc(320+i*46,556-i*3,7,'#ffd84a',3);clerkS(960,250,.5);cardN(900,740,back(pr(t,v_('a12')+.9,v_('a12')+1.15)),'1億5000万km',{z:130,col:RE})},
 a13(t){Rk(t,{sky:'asa',sun:SU.a,hi:.7,f:()=>doll(1010,908,1.15,{m:'flat',aL:.1,aR:.1}),z:[980,640,1.5]})},
 a14(t){kao(t,'a14',{aL:t>v_('a14')+1.5?2.6:.6,aR:t>v_('a14')+1.5?2.6:1.9,m:'ok'})},
 // ---- 2. 放水 ----
 b1(t){soto(t,()=>{sya(900,900,1.0,{who:1,met:1,d:{aL:2.4+Math.sin(t*12)*.3}})})},
 b2(t){const u=Z('b2'),k=pr(u,1.2,2.4),b=eio(pr(u,.0,1.6));if(u<1.7)soto(t,()=>sya(mix(900,1250,b*b),mix(900,120,b*b),1,{fire:1,r:-.35*pr(u,.1,.7),d:{m:'wow'}}),{y:b*b*500});else{uch(t,60);const q=eio(pr(u,1.7,4.8));taiyo(mix(1700,1560,q),mix(420,480,q),mix(60,420,q*q));spd(t,14,'rgba(255,255,255,.4)',80,1000,2600);sya(mix(300,560,eio(pr(u,1.7,3))),760+Math.sin(t*3)*12,mix(1,.62,q),{fire:1,r:-.06,d:{m:'ok'}})}},
 b3(t){uch(t);taiyo(1500,480,560);sya(440,860+Math.sin(t*2)*10,.6,{r:-.04,d:{m:'wow',aL:2.4,aR:2.4}})},
 b4(t){const u=pr(t,v_('b4')+.3,v_('b4')+1.8);uch(t);taiyo(1240,520,436);for(let i=0;i<109*u;i++){const x=808+i*8;c.fillStyle=i%2?'#2f7fd0':'#dff0ff';c.beginPath();c.arc(x,520,4.4,0,7);c.fill()}kuro(t,360,330,.75);cardN(1240,760,back(pr(t,v_('b4')+1.0,v_('b4')+1.25)),'地球 109こ',{z:110,col:RE});globe(500,720,34,.2,{pin:0});arrow([560,690],[780,540],14,'#ffd84a',pr(t,v_('b4'),v_('b4')+.5),12)},
 b5(t){uch(t);taiyo(1950,420,500);sya(560,900,.85,{d:{m:'angry',aR:1.7,aL:.6}})},
 b6(t){suib(t,Z('b6'))},b7(t){suib(t,9,1)},
 b8(t){uch(t);taiyo(2050,520,820,{gl:1.6});const u=Z('b8');hosu(bez([-60,980],[320,640],[680,680]),1,90);yuge(780,780,.5+t*.4%1,2.0,12);yuge(900,720,t*.5%1,1.6,10,40);clerkS(430,300,.7)},
 b9(t){kao(t,'b9',{aL:2.7,aR:2.7,m:'angry'})},
 b10(t){const u=Z('b10'),q=eio(pr(u,.4,1.5));uch(t);taiyo(1560,480,500);if(u<1.55)at(mix(560,1180,q),mix(720,420,q)-Math.sin(q*Math.PI)*170,mix(1,.12,q*q),()=>{paper(()=>c.roundRect(-300,-90,600,180,30),'#e8eef2',14);c.fillStyle='#5fb7ea';c.beginPath();c.roundRect(-276,-68,552,136,20);c.fill();for(let i=0;i<4;i++)line([[-240+i*130,-30+i%2*40],[-170+i*130,-30+i%2*40]],7,'rgba(255,255,255,.7)');disc(150,10,40,'#ff7a5a',10);disc(150,10,18,'#5fb7ea',4)},q*2.2);sya(360,930,.6,{d:{m:u>1.8?'worry':'angry',aL:mix(2.8,1.2,pr(u,.3,.6)),aR:mix(2.8,1.2,pr(u,.3,.6))}});if(u>1.5){yuge(1190,440,pr(u,1.5,2.8),.5,4);tx('ジュッ',1130,250,mix(60,90,pr(u,1.5,1.7)),'#fff',{f:DG,r:-.1})}},
 b11(t){uch(t);taiyo(1560,480,500);sya(360,930,.6,{d:{m:'flat',aL:.1,aR:.1}});clerkS(900,330,.8)},
 b12(t){kao(t,'b12',{aL:2.6,aR:2.6,m:'ok'})},
 b13(t){uch(t);taiyo(1560,480,500);sya(360,930,.6,{d:{m:'ok',aL:.4,aR:.4}});clerkS(900,330,.8)},
 b14(t){kao(t,'b14',{aL:2.8,aR:2.8,m:'angry'})},
 // ---- 3. 海ぜんぶ ----
 c0(t){const u=Z('c0'),q=eio(pr(u,.9,3.6));umi(t,q,()=>{fieldS(1380,210+Math.sin(t*20)*4*(q>0&&q<1?1:0),.72);if(q>0&&q<1){hosu(bez([1380,300],[1240+Math.sin(t*9)*40,460],[1200,mix(560,900,q)]),1,mix(60,40,q))}})},
 c1(t){kao(t,'c1',{m:'wow',aL:2.2,aR:2.2})},
 c2(t){fill('#bfe0ea');for(let i=0;i<13;i++)for(let j=0;j<8;j++){c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=5;c.strokeRect(i*160-40,j*110-20,160,110)}rim('floorW',850,4);furo(t,820,920,1.15);fieldS(1560,400,.8)},
 c3(t){const u=pr(t,v_('c3')+.1,v_('c3')+.7);uch(t);globe(660,520,310,t*.05,{pin:0});mizuD(1270,520,34*back(u));kuro(t,1650,280,.6);cardN(1420,730,back(pr(t,v_('c3')+1.2,v_('c3')+1.45)),'はば 約1400km',{z:92,col:RE})},
 c4(t){uch(t);taiyo(1720,420,380);doll(720,930,1.2,{m:'angry',aL:2.75,aR:2.75});meto(720,930,1.2);mizuD(720,240,150);fieldS(1160,640,.6)},
 c5(t){const u=Z('c5'),q=pr(u,.5,2.7);uch(t);taiyo(1240,500,430);doll(230,930,.8,{m:u<.5?'angry':'wow',aL:mix(2.8,1.1,pr(u,.4,.6)),aR:mix(2.8,1.1,pr(u,.4,.6))});meto(230,930,.8);if(q<1)mizuD(mix(300,1180,eio(q)),mix(420,470,q)-Math.sin(q*Math.PI)*130,mix(110,5,Math.sqrt(q)));if(u>2.7)disc(1180,470,mix(5,0.1,pr(u,2.7,3.1)),'#fff',2)},
 c6(t){uch(t);taiyo(1240,500,430);doll(430,1010,1.35,{m:'worry',aL:.4,aR:2.2});meto(430,1010,1.35)},
 c7(t){uch(t);taiyo(1240,500,430);pen(oval(1180,470,58,50),12,'#fff',pr(t,v_('c7')+.1,v_('c7')+.6),88);doll(430,1010,1.35,{m:'flat',aL:.4,aR:.6});meto(430,1010,1.35);clerkS(690,210,.5)},
 c8(t){bg('cream');const q=back(pr(t,s_('c8')+.1,s_('c8')+.6)),r=-.2*q;at(960,560,1,()=>{line([[-560,0],[560,0]],34,'#faf7ee');line([[-560,0],[560,0]],20,'#8a6238')},r);paper(()=>{c.moveTo(960,540);c.lineTo(1040,860);c.lineTo(880,860);c.closePath()},'#c8862c',14);const P=e=>[960+e*520*Math.cos(r),560+e*520*Math.sin(r)];const a=P(-1),b=P(1);taiyo(a[0],a[1]-190+0,180,{gl:0});mizuD(b[0],b[1]-26,14);kuro(t,1660,860-560,.55);cardN(960,190,back(pr(t,v_('c8')+1.3,v_('c8')+1.55)),'約14億倍',{z:140,col:RE})},
 c9(t){kao(t,'c9',{m:'angry'})},
 c10(t){uch(t);taiyo(1220,500,420);kuro(t,430,400,.9);const u=pr(t,v_('c10')+1.6,v_('c10')+2);if(u>0)at(1220,500,1,()=>{pen([[-250,-250],[250,250]],34,'#fff',u,71);pen([[250,-250],[-250,250]],34,'#fff',pr(u,.4,1),72)})},
 c11(t){uch(t);taiyo(1300,500,420);doll(520,1010,1.35,{m:'worry',aL:.4,aR:1.8});meto(520,1010,1.35)},
 c12(t){bg('cream');const u=t-v_('c12'),d=eio(pr(u,.5,1.0)),f=1-pr(u,1.5,2.0);rosoku(960,880,1.7,f,mix(-620,0,d));if(f<=0)for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;fade(.5*(1-q),()=>disc(960+Math.sin(q*8)*14,500-q*170,14+q*18,'#b8b2a8',.01))}kuro(t,430,380,.75);note(['酸素 なし'],1420,560,70,{k:back(pr(u,1.0,1.25)),bg:'#cfe6f8',tape:0})},
 c13(t){face(t,'navy',{m:'worry',aL:.3,aR:1.9},{a:s_('c13'),f0:()=>taiyo(1560,300,170)})},
 c14(t){const u=Z('c14');uch(t);naka(t,1060,540,300,{n:60,p:mix(.98,1.25,eio(pr(u,.6,2.2)))});osu(1060,540,290,u);kuro(t,330,330,.7);note(['水素'],1060,540,64,{k:back(pr(u,.2,.45)),bg:'#fff',tape:0,r:0})},
 c15(t){const u=t-v_('c15'),q=eio(pr(u,.4,1.1));uch(t);glow(960,520,700*pr(u,1.0,1.3),.9,'255,240,190');for(let i=0;i<4;i++){const a=i*P2/4+.6+u*.8,r=mix(330,58,q);disc(960+Math.cos(a)*r,520+Math.sin(a)*r,78,i%2?'#e8503a':'#f58a3a',14)}if(u>1.1)for(let i=0;i<14;i++){const a=i*P2/14,v=((u-1.1)*1.3)%1;pen([[960+Math.cos(a)*(150+v*300),520+Math.sin(a)*(150+v*300)],[960+Math.cos(a)*(240+v*340),520+Math.sin(a)*(240+v*340)]],16,'#ffd84a',1,900+i)}kuro(t,300,300,.6);note(['光'],1490,380,96,{k:back(pr(u,1.6,1.85)),bg:'#fff3b8',tape:0});note(['熱'],1560,680,96,{k:back(pr(u,2.0,2.25)),bg:'#ffc9a8',tape:0})},
 c16(t){const u=Z('c16');uch(t);const z=mix(1.5,1,eio(pr(u,0,3.4)));cam(960,540,z,()=>{glow(960,540,980,.5,'255,214,120');naka(t,960,540,370,{n:90,go:1.4,p:1.05,z:.8});for(let i=0;i<20;i++){const a=i*P2/20,v=(t*.7+i*.37)%1;pen([[960+Math.cos(a)*(400+v*280),540+Math.sin(a)*(400+v*280)],[960+Math.cos(a)*(460+v*300),540+Math.sin(a)*(460+v*300)]],12,'rgba(255,224,120,.9)',1,930+i)}})},
 c17(t){manju(t)},c18(t){manju(t,1)},
 c19(t){umi(t,1,()=>{fieldS(1380,220,.78)})},
 c20(t){const u=Z('c20'),q=1-eio(pr(u,.1,1.4));umi(t,q,()=>{fieldS(1380,220,.72);if(u<1.4)hosu(bez([1380,300],[1240,460],[1200,mix(560,900,q)]),1,60);[['maguro',500,.0],['turt',800,.35],['maguro',1080,.6]].forEach(([n,x,d],i)=>{const v=pr(u,1.1+d,2.2+d);if(v>0&&v<1)spr(n,x+v*160,840-Math.sin(v*Math.PI)*380,230,{r:(v-.5)*1.5*(n=='maguro'?-1:1),ay:.5,fl:n=='maguro',id:i+90})})})},
 // ---- 4. 太陽と同じ大きさの水 ----
 d1(t){kao(t,'d1',{m:'angry',aL:2.7,aR:2.7})},
 d2(t){uch(t);mizuD(1240,520,410);const y=560+Math.sin(t*3)*8;ropeL([[560,y],[840,540]],26);fieldS(420,y,1.0)},
 d3(t){const u=Z('d3');uch(t);const q=eio(pr(u,0,1.6));taiyo(1400,520,350);mizuD(mix(-400,560,q),520,350);if(u>1.8){line([[210,930],[910,930]],10,'#fff');line([[1050,930],[1750,930]],10,'#fff');big_('=',980,520,120,YE)}},
 d4(t){kao(t,'d4',{m:'angry',aL:1.6,aR:2.9})},
 d5(t){const u=Z('d5'),q=eio(pr(u,.2,2.2));uch(t);cam(1100+jit(3,u>1.8&&u<4?14:0),540+jit(4,u>1.8&&u<4?14:0),1,()=>{taiyo(1240,520,350,{ga:.75*(1-pr(u,2,3.4))});if(u<3.4)fade(1-pr(u,2.6,3.4),()=>mizuD(mix(180,1150,q),520,350));});const s=pr(u,1.9,3.8);for(let i=0;i<70*s;i++){const a=hash(i)*P2,r=hash(i+40)*620*s;puff(1100+Math.cos(a)*r*1.4,540+Math.sin(a)*r+Math.sin(t+i)*8,(80+hash(i+9)*90)*cl(s*70-i),i+600)}if(u>4)mul('#30406a',.75*pr(u,4,5.2))},
 d6(t){kumoS(t,0);doll(960,900,1.3,{m:'worry',aL:.5,aR:2.0});meto(960,900,1.3)},
 d7(t){const u=Z('d7');kumoS(t,pr(u,.2,2.2))},
 d8(t){kao(t,'d8',{m:'wow',aL:2.2,aR:2.2},()=>rayS(t,.8))},
 d9(t){uch(t);taiyo(1250,520,440,{h:.9,ray:.26});clerkS(400,400,.9)},
 d10(t){kao(t,'d10',{m:'angry',aL:2.0+Math.sin(t*22)*.5,aR:2.0-Math.sin(t*22)*.5})},
 d11(t){bg('cream');const u=t-v_('d11'),b=Math.sin(t*2)*8;kuro(t,330,330,.7);at(1000,480+b,1,()=>{for(const e of[-1,1])disc(e*230,170,120*back(pr(u,.2+(e+1)*.1,.45+(e+1)*.1)),'#e8503a',16);disc(0,0,210,'#4f9fd8',18);big_('酸素',0,6,96,'#fff');for(const e of[-1,1])if(u>.6)big_('水素',e*250,180,62,'#fff')});pen(oval(750,660,150,140),12,RE,pr(u,1.3,1.7),91);pen(oval(1250,660,150,140),12,RE,pr(u,1.6,2.0),92);note(['水'],1540,250,110,{k:back(pr(u,0,.25)),bg:'#cfe6f8',tape:0})},
 d12(t){face(t,'#8fc4e8',{m:'worry',aL:.3,aR:2.0},{a:s_('d12')})},
 d13(t){const u=t-v_('d13');uch(t);taiyo(1300,520,410,{h:.8,ray:.2});for(let i=0;i<5;i++){const q=(t*.7+i/5)%1;disc(mix(560,1040,q),700-Math.sin(q*Math.PI)*150-q*120,54*(1-q*.6),'#e8503a',12)}clerkS(360,360,.85);cardN(620,840,back(pr(u,.5,.75)),'太陽の 燃料',{z:100,col:RE})},
 d14(t){kao(t,'d14',{m:'wow',aL:1.1+Math.sin(t*9)*.2,aR:1.1-Math.sin(t*9)*.2})},
 d15(t){const u=Z('d15');uch(t);glow(1060,540,1000,.6,'220,236,255');naka(t,1060,540,340,{n:110,go:2.4,p:mix(1.0,1.3,eio(pr(u,.4,1.6))),z:.85});osu(1060,540,330,u*1.6,10,30);kuro(t,300,330,.65)},
 d16(t){bg('navy');const u=t-v_('d16'),n=Math.floor(cl(u*5,0,6));taiyo(420,520,130,{gl:1.6});arrow([620,520],[780,520],22,'#fff',pr(u,0,.4),61);for(let i=0;i<n;i++)taiyo(980+(i%3)*250,390+(i/3|0)*260,106,{gl:2.2,ray:.3});kuro(t,420,230,.5);cardN(1230,820,back(pr(u,1.2,1.45)),'6倍以上',{z:140,col:RE})},
 d16b(t){const u=Z('d16b');Rk(t,{sky:'shiro',sun:SU.w,hi:1,ray:.3,f:()=>{aisu(t,pr(u,.8,3.2),u<1?'ok':'wow')}})},
 d16c(t){Rk(t,{sky:'shiro',sun:SU.w,hi:1,ray:.3,f:()=>aisu(t,1,'wow'),z:[1080,640,1.3]})},
 d17(t){const u=Z('d17');Rk(t,{sky:'shiro',sun:SU.w,hi:1,ray:.3,f:()=>{const s=pr(u,.3,.9);neru(t,{m:'worry',up:s,rr:Math.sin(u*5)*.02*(u>1.6?1:0)});if(u>1.8)glow(930,790,420,.8,'255,250,220')},z:[1000,640,mix(1.1,1.35,eio(pr(u,0,2)))]})},
 d18(t){kao(t,'d18',{m:'angry'},()=>rayS(t,.7))},
 d19(t){kao(t,'d19',{m:'ok',aL:.3,aR:2.4},()=>{const n=shout.m[TM.id.d19]??0;megane(960,[1220,1300,1190,1330][n],[2.35,2.7,2.25,2.9][n])})},
 d20(t){const u=Z('d20');Rk(t,{sky:'shiro',sun:SU.w,hi:1,ray:.3,f:()=>{neru(t,{m:'ok',mega:1});if(u>1.3){for(let i=0;i<Math.min(6,(u-1.3)*5);i++){const q=(t*.9+i/6)%1;c.fillStyle='#7cc4f0';c.beginPath();c.ellipse(800+hash(i)*170,730+q*110,9,14,0,0,7);c.fill()}steam(900,700,pr(u,1.6,2.4),t)}},z:[960,660,1.3]})},
 d21(t){Rk(t,{sky:'shiro',sun:SU.w,hi:1,ray:.3,f:()=>{okiru(t,{m:'worry',mega:1,aL:.2,aR:.2});ase(1010,985-351*1.12,1.12,6)},z:[1010,660,1.5]})},
 // ---- 5. 軽くする ----
 e1(t){Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>{okiru(t,{m:t>v_('e1')+2.2?'ok':'flat',aL:.3,aR:t>v_('e1')+2.2?2.4:1.5})},z:[1010,650,1.2]})},
 e2(t){Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>{okiru(t,{m:'ok',aL:.3,aR:.4});clerkS(1490,350,.8)}})},
 e3(t){kao(t,'e3',{m:'wow',aL:2.6,aR:2.6})},
 e4(t){const u=Z('e4');uch(t);taiyo(1300,520,420);fieldS(520,420,.95);spr('otama',760,560+Math.sin(t*4)*14,620,{ay:.5,fl:1,r:-.9+Math.sin(t*4)*.08,id:57})},
 e5(t){const u=Z('e5'),n=u*.62,k=Math.min(3,Math.floor(n)),q=n%1;uch(t);const R=mix(420,372,cl(n/3)),dig=n<3?Math.sin(cl(q/.5)*Math.PI):0;const BI=[];for(let i=0;i<Math.min(3,k+(q>.35&&n<3?1:0));i++){const a=Math.PI+(-.55+i*.5);BI.push([1250+Math.cos(a)*R,500+Math.sin(a)*R])}glow(1250,500,R*2.2,.75,'255,214,120');c.save();for(const[X,Y]of BI){c.beginPath();c.rect(-60,-60,2100,1300);c.arc(X,Y,96,0,7);c.clip('evenodd')}taiyo(1250,500,R,{h:-.1*n/3,gl:0});c.restore();c.save();c.beginPath();c.arc(1250,500,R*1.03,0,7);c.clip();c.strokeStyle='#ffd65c';c.lineWidth=11;for(const[X,Y]of BI){c.beginPath();c.arc(X,Y,96,0,7);c.stroke()}c.restore();
  const a=Math.PI+(-.55+Math.min(k,2)*.5),tx0=1250+Math.cos(a)*R,ty=500+Math.sin(a)*R,g=n<3?eio(cl(q/.4))*(1-eio(pr(q,.45,.9))):0,X=mix(560,tx0+20,g),Y=mix(560,ty,g);if(n<3&&q>.4)taiyo(X-10,Y-20,64,{gl:1.8});for(let i=0;i<Math.min(3,k);i++)taiyo(210+i*95,850-(i==1?56:0),58,{gl:1.5});paper(()=>{c.moveTo(90,800);c.lineTo(530,800);c.quadraticCurveTo(500,960,310,960);c.quadraticCurveTo(120,960,90,800);c.closePath()},'#e2572b',14);spr('otama',X-210,Y+150,560,{ay:.5,fl:1,r:-.1,id:57});fieldS(X-330,Y-10+Math.min(0,0),.6)},
 e6(t){uch(t);taiyo(1250,520,320,{h:-.35});bouruT(4);fieldS(560,400,.95)},
 e7(t){Rk(t,{sky:'yuu',sun:SU.o,hi:.5,tint:'#ffd9b0',f:()=>okiru(t,{m:'ok',aL:2.4,aR:2.4})})},
 e8(t){bg('navy');const u=t-v_('e8');taiyo(560,500,240,{gl:1.8});taiyo(1200,540,170,{h:-.4,gl:1.6,ga:.4});arrow([850,520],[980,528],22,'#fff',pr(u,0,.4),62);kuro(t,1640,300,.6);cardN(1200,820,back(pr(u,.8,1.05)),'5分の1',{z:140,col:RE})},
 e9(t){Rk(t,{sky:'yuu',sun:SU.o,hi:.45,tint:'#ffd9b0',f:()=>neru(t,{m:'worry'}),z:[960,680,1.5]})},
 e10(t){const u=Z('e10');uch(t);taiyo(1240,520,mix(320,92,eio(pr(u,.0,.7))),{h:mix(-.35,-1,pr(u,0,.7)),ga:.6});bouruT(7);fieldS(620,400,.95)},
 e11(t){Rk(t,{sky:'aka',sun:SU.r,hi:.35,tint:'#d8705a',f:()=>okiru(t,{m:'flat',aL:.2,aR:.2})})},
 e12(t){Rk(t,{sky:'aka',sun:SU.r,hi:.35,tint:'#d8705a',f:()=>okiru(t,{m:'worry',aL:1.9,aR:.2}),z:[940,650,1.25]})},
 e13(t){uch(t);taiyo(1200,520,130,{h:-1,ga:.6});clerkS(480,400,.95)},
 e14(t){const u=t-v_('e14');uch(t);taiyo(1200,360,130,{h:-1,ga:.6});clerkS(480,400,.95);cardN(1200,700,back(pr(u,.4,.65)),'何兆年',{z:190,col:RE});},
 e15(t){kao(t,'e15',{m:'wow'})},
 e16(t){const u=Z('e16'),s=pr(u,.4,1.2),q=eio(pr(u,1.0,3.6));Rk(t,{sky:'aka',sun:[mix(340,470,q),mix(250,170,q),mix(26,15,q),-1],hi:.3*(1-q*.6),tint:'#d8705a',f:()=>okiru(t,{m:u>1.4?'wow':'flat',aL:.3+s*.8,aR:.3+s*.8}),z:[960+jit(1,14*s),540+jit(2,14*s),1.03,]})},
 e21(t){Rk(t,{sky:'aka',sun:[480,165,13,-1],hi:.12,tint:'#b05a58',f:()=>okiru(t,{m:'worry',aL:1.8,aR:.3}),z:[960+jit(1,7),540+jit(2,7),1.02]})},
 e22(t){const u=Z('e22'),q=u*.12;uch(t);taiyo(300,330,40,{h:-1,ga:.5});pen(bez([420,760],[700,900],[1000,700]),5,'rgba(255,255,255,.5)',1,44);tobu(t,1060+q*260,640-q*170,170,{a:.1});clerkS(520,440,.0001);kuro(t,1660,300,.65)},
 e23(t){kao(t,'e23',{m:'wow',aL:1.8,aR:1.8})},
 e24(t){const u=Z('e24'),br=pr(u,2.6,2.9),a=-.5+Math.min(u,2.75)*1.15;uch(t);const R=310,cx=1010,cy=540;c.save();c.setLineDash([18,18]);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=5;c.beginPath();c.ellipse(cx,cy,R*1.35,R,0,0,7);c.stroke();c.restore();let x=cx+Math.cos(a)*R*1.35,y=cy+Math.sin(a)*R;if(u<2.75)ropeL([[cx,cy],[x,y]],22);else{const w=u-2.75;x+=-Math.sin(a)*w*520;y+=Math.cos(a)*w*380;ropeL([[cx,cy],[cx+Math.cos(a)*120,cy+Math.sin(a)*90+60]],22)}taiyo(cx,cy,mix(120,46,br),{h:-br,ga:.7});globe(x,y,56,t*.3,{pin:0});kuro(t,330,300,.65)},
 e25(t){face(t,'navy',{m:'worry',aL:.3,aR:.3},{a:s_('e25')})},
 e25b(t){uch(t);taiyo(1240,520,60,{h:-1,ga:.6});ropeL([[1240,520],[1180,640],[1230,740]],24);clerkS(620,450,1.0)},
 e26(t){const u=Z('e26'),d=t-s_('e26');uch(t,120);spd(t,10,'rgba(255,255,255,.35)',60,1020,1500);for(const[x0,y,r,cl0]of[[2300,250,70,'#c8643a'],[3300,820,46,'#9a948a'],[3900,200,58,'#8a8478']]){const x=x0-d*820;if(x>-200&&x<2200){disc(x,y,r,cl0,12);if(r>60){c.fillStyle='#fff';c.beginPath();c.ellipse(x,y-r*.86,r*.4,r*.12,0,0,7);c.fill()}else for(let i=0;i<4;i++){c.fillStyle='rgba(40,30,30,.3)';c.beginPath();c.arc(x+(hash(i+r)-.5)*r,y+(hash(i+r+5)-.5)*r,r*.16,0,7);c.fill()}}}moku(mix(2700,1900,pr(u,3.6,5.4)),620,520);tobu(t,820,690+Math.sin(t*2)*12,250,{a:Math.sin(t*1.2)*.04,d:{m:u>3.8?'wow':'worry'}})},
 e26b(t){mokuS(t,0,{m:'ok',aL:2.5+Math.sin(t*14)*.3,aR:2.5-Math.sin(t*14)*.3})},
 e26c(t){mokuS(t,1,{m:'worry',aL:.4,aR:.4})},e26d(t){mokuS(t,2,{m:'worry',aL:.4,aR:.4},1)},
 e27(t){kao(t,'e27',{m:'wow'})},
 // ---- 6. 中だけ止める ----
 f1(t){Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>okiru(t,{m:'angry',aL:.4,aR:t>v_('f1')+1.6?1.9:.6+Math.sin(t*9)*.2}),z:[1010,650,1.2]})},
 f2(t){const u=Z('f2'),st=u>2.7;uch(t);const z=eio(pr(u,.1,1.1));glow(1140,540,900,.45,'255,214,120');naka(t,1140,540,mix(300,430,z),{n:80,go:st?0:1.4,st});const x=mix(-300,520,eio(pr(u,.7,1.5)));fieldS(x,520,.95);at(x+250,360,back(pr(u,1.9,2.2)),()=>{line([[0,0],[0,300]],20,'#8a6238');paper(()=>{for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;c.lineTo(Math.cos(a)*120,Math.sin(a)*120)}c.closePath()},RE,18);big_('とまれ',0,4,66,'#fff')});if(st&&u<3.1)rays2(1140,540,480)},
 f3(t){uch(t);glow(1140,540,900,.4,'255,200,110');naka(t,1140,540,430,{n:80,st:1});fieldS(520,520,.95);at(770,360,1,()=>{line([[0,0],[0,300]],20,'#8a6238');paper(()=>{for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;c.lineTo(Math.cos(a)*120,Math.sin(a)*120)}c.closePath()},RE,18);big_('とまれ',0,4,66,'#fff')})},
 f4(t){const u=Z('f4');Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>okiru(t,{m:u>1.6?'flat':'ok',aL:.3,aR:.3}),z:[mix(1010,760,eio(pr(u,.4,1.4))),mix(560,420,eio(pr(u,.4,1.4))),1.35]})},
 f5(t){Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>okiru(t,{m:'flat',aL:1.9,aR:.2}),z:[940,650,1.35]})},
 f6(t){uch(t);glow(1140,520,900,.45,'255,200,110');naka(t,1140,520,360,{n:70,st:1});for(let i=0;i<3;i++)steam(900+i*240,170+Math.abs(i-1)*40,.9,t,i*3);for(let i=0;i<12;i++){const a=i*P2/12,v=(t*.35+i*.29)%1;fade(1-v,()=>curve([0,1,2,3].map(j=>[1140+Math.cos(a+Math.sin(j*2+t*3)*.05)*(390+v*190+j*32),520+Math.sin(a+Math.sin(j*2+t*3)*.05)*(390+v*190+j*32)]),16,'#ff9a4a'))}kuro(t,340,330,.75);note(['熱'],1140,520,110,{k:back(pr(t,v_('f6')+.5,v_('f6')+.75)),bg:'#ffc9a8',tape:0,r:0})},
 f7(t){Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>okiru(t,{m:'worry',aL:1.8,aR:.3})})},
 f8(t){const u=t-v_('f8');uch(t);taiyo(1240,470,300);clerkS(430,400,.95);cardN(1180,820,back(pr(u,.1,.35)),'1000万年以上',{z:130,col:RE})},
 f9(t){Rk(t,{sky:'hi',sun:SU.m,hi:.8,f:()=>neru(t,{m:'flat'}),z:[960,680,1.55]})},
 // ---- 7. ぱっと消す ----
 g1(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>okiru(t,{m:'angry',aL:2.5,aR:2.5}),z:[1010,650,1.3]})},
 g2(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>{okiru(t,{m:'angry',aL:.6,aR:.6});clerkS(1490,350,.8)}})},
 g3(t){const u=Z('g3'),g=pr(u,1.45,1.6);uch(t);if(g<1)taiyo(1180,500,360*(1+.06*pr(u,1.2,1.45))*(1-g));if(u>1.55){for(let i=0;i<12;i++){const a=i*P2/12,v=pr(u,1.55,2.2);star4(1180+Math.cos(a)*v*330,500+Math.sin(a)*v*330,46*(1-v),'#ffe89a')}}fieldS(440,500,.95);line([[600,520],[700,470]],18,'#e9e2d2');if(u>1.2&&u<1.7)tx('ぱっ',760,300,130,'#fff',{f:DG,r:-.1})},
 g4(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>okiru(t,{m:Z('g4')>1.2?'wow':'ok',aL:.3,aR:.3})})},
 g5(t){kao(t,'g5',{m:'angry',aL:1.9,aR:2.8})},
 g6(t){const u=t-v_('g6');uch(t);c.save();c.setLineDash([20,16]);c.strokeStyle='#ffd84a';c.lineWidth=7;c.beginPath();c.arc(330,460,150,0,7);c.stroke();c.restore();tx('さっきまで',330,430,44,'#ffd84a',{f:DG});tx('太陽',330,496,64,'#ffd84a',{f:DG});globe(1690,460,76,t*.1,{pin:0});const q=mix(.18,.78,pr(u,0,3));for(let i=0;i<7;i++){const x=mix(330,1600,q)+i*62-60;if(x<1600)fade(.9,()=>curve([...Array(5).keys()].map(j=>[x+Math.sin(j*1.2)*14,390+j*36]),13,'#ffe07a'))}kuro(t,1080,200,.42);cardN(960,740,back(pr(u,.7,.95)),'約8分',{z:170,col:RE})},
 g7(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>okiru(t,{m:'worry',aL:1.9,aR:.3})})},
 g8(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>{okiru(t,{m:'wow',aL:1.9,aR:.3});clerkS(1490,350,.8);note(['8分前'],MX+190,MY+300,64,{k:back(pr(t,v_('g8')+.3,v_('g8')+.55)),bg:'#fff3b8',tape:0})}})},
 g9(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>okiru(t,{m:'flat',aL:.2,aR:.2}),z:[1010,650,1.35]})},
 g10(t){const u=Z('g10');matu(t,u<2.9?0:u<5.8?1:2,u)},
 g10b(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,ji:783,f:()=>neru(t,{m:'worry',rr:.02}),z:[960,680,1.5]})},
 g10c(t){Rk(t,{sky:'hi',sun:SU.h,hi:.8,ji:783,f:()=>{neru(t,{m:'worry'});clerkS(1490,340,.8)}})},
 g10d(t){const u=Z('g10d');matu(t,u<2.7?3:4,u)},
 g11(t){const u=t-v_('g11'),n=u<.75?3:u<1.45?2:1;Rk(t,{sky:'hi',sun:SU.h,hi:.8,f:()=>{doll(1010,908,1.15,{m:'ok',aL:.4,aR:2.5});cardN(1330,420,1,n+'',{z:240,col:RE})},z:[1000,560,1.12]})},
 g12(t){const u=Z('g12'),d=u>1.1;Rk(t,d?{sky:'dark',dk:.97,f:()=>doll(1010,908,1.15,{m:'wow',aL:.4,aR:2.5}),g:0}:{sky:'hi',sun:SU.h,hi:.8,f:()=>doll(1010,908,1.15,{m:'ok',aL:.4,aR:2.5})});if(d){dark(.82);medama(1010,908-351*1.15,1.15,'wow')}},
 g13(t){kao(t,'g13',{m:'wow'},()=>{night(.72);medama(960,[1220,1300,1190,1330][shout.m[TM.id.g13]]-351*[2.35,2.7,2.25,2.9][shout.m[TM.id.g13]],[2.35,2.7,2.25,2.9][shout.m[TM.id.g13]],'wow')})},
 g13b(t){const u=Z('g13b');soraY(t,()=>{if(u<.35)moonD(1400,280,130);else for(let i=0;i<8;i++){const a=i*P2/8,v=pr(u,.35,.9);star4(1400+Math.cos(a)*v*190,280+Math.sin(a)*v*190,30*(1-v),'#fff')}doll(760,912,1.15,{m:'wow',aL:.5,aR:2.2})})},
 g13c(t){const u=t-v_('g13c');uch(t);taiyo(330,540,170);moonD(1450,400,150);arrow([560,500],[1240,420],20,'#ffd84a',pr(u,.6,1.2),73);arrow([1380,580],[1180,790],16,'#fff3b8',pr(u,1.3,1.7),74);globe(1120,860,60,0,{pin:0});kuro(t,900,220,.5)},
 g13d(t){soraY(t,()=>doll(960,912,1.15,{back:1,aL:.3,aR:.3}),1)},
 g13e(t){soraY(t,()=>{doll(960,912,1.15,{back:1,aL:.3,aR:.3});clerkS(1500,400,.7)},1)},
 g14(t){kura(t,()=>neru(t,{m:'ok'}),.55)},
 g15(t){const u=Z('g15');kura(t,()=>{neru(t,{m:u>4?'worry':'flat',rr:u>4.2?Math.sin(t*40)*.006:0});fade(pr(u,2.5,5.5),()=>simo(t));if(u>3)fade(pr(u,3,4),()=>{const q=(t*.5)%1;fade(1-q,()=>puff(830-q*40,650-q*70,20+q*18,3))})},.55,{z:[mix(960,940,pr(u,0,6)),mix(540,640,pr(u,0,6)),mix(1,1.3,eio(pr(u,0,6)))]})},
 g16(t){kura(t,()=>{neru(t,{m:'worry',rr:Math.sin(t*44)*.01,up:.3});simo(t)},.5,{z:[950,690,1.5]})},
 g17(t){bg('navy');const u=t-v_('g17');yuki2(t);ondo(980,850,mix(18,-6,eio(pr(u,.2,1.6))));kuro(t,420,380,.85);cardN(1470,480,back(pr(u,.7,.95)),'1週間で 0度より下',{z:62,col:'#2f6fb8'})},
 g18(t){bg('navy');const u=t-v_('g18');yuki2(t);ondo(980,850,mix(-6,-70,eio(pr(u,0,1.4))));kuro(t,420,380,.85);cardN(1470,480,back(pr(u,.9,1.15)),'1年で −70度',{z:88,col:'#2f6fb8'})},
 g19(t){kao(t,'g19',{m:'angry',aL:.6+Math.sin(t*40)*.06,aR:.6-Math.sin(t*40)*.06},()=>{night(.4);shiver(960,1240,2.2)})},
 g20(t){minna(t)},
 g20b(t){const u=Z('g20b');uch(t,90);spd(t,7,'rgba(255,255,255,.25)',60,1020,1100);tobu(t,1000,690+Math.sin(t*2)*10,250,{a:-.04,d:{m:'worry',aL:.4,aR:.4}});dark(.3);kuro(t,380,330,.8)},
 g21(t){const u=Z('g21');kura(t,()=>{neru(t,{m:'worry',n:Math.min(5,1+Math.floor(u*1.6)),rr:Math.sin(t*46)*.008});simo(t)},.4)},
 g22(t){kura(t,()=>{neru(t,{m:'worry',n:5,rr:Math.sin(t*46)*.008});simo(t)},.4,{z:[950,660,1.4]})},
 g23(t){const u=Z('g23');uch(t);taiyo(1180,500,360*back(pr(u,.1,.4)),{ray:.14});fieldS(440,500,.95)},
 g24(t){const u=Z('g24');kura(t,()=>{okiru(t,{m:u>1.8?'worry':'ok',aL:.3,aR:.3})},.5)},
 g25(t){kao(t,'g25',{m:'angry',aL:2.0+Math.sin(t*22)*.5,aR:2.0-Math.sin(t*22)*.5},()=>night(.55))},
 g26(t){kura(t,()=>{okiru(t,{m:'worry',aL:.3,aR:.3});clerkS(1490,350,.8)},.5)},
 g27(t){kao(t,'g27',{m:'wow'},()=>{night(.5);shiver(960,1240,2.2)})},
 // ---- 8. カーテン ----
 j1(t){Rk(t,{sky:'hi',sun:[380,240,56,0],hi:.8,f:()=>okiru(t,{m:t>v_('j1')+1.3?'ok':'flat',aL:.3,aR:t>v_('j1')+1.3?2.4:.4}),z:[1010,650,1.2]})},
 j2(t){Rk(t,{sky:'hi',sun:[380,240,56,0],hi:.8,f:()=>{okiru(t,{m:'ok',aL:.3,aR:.3});clerkS(1490,350,.8)}})},
 j3(t){kao(t,'j3',{m:'ok',aL:1.8,aR:1.8})},
 j4(t){const u=t-v_('j4');uch(t);globe(1140,520,170,t*.06,{pin:0});const k=back(pr(u,.6,.95));if(k>0){fade(.9,()=>at(1140,520,k,()=>katen(0,-300,724,560,1,{})));line([[778,870],[1502,870]],10,'#fff');for(const x of[778,1502])line([[x,850],[x,890]],10,'#fff')}kuro(t,360,330,.75);cardN(1140,700,back(pr(u,1.7,1.95)),'約2万7000km',{z:100,col:RE})},
 j5(t){kao(t,'j5',{m:'wow'})},
 j6(t){const u=Z('j6'),q=eio(pr(u,1.5,4.2));uch(t);taiyo(230,480,330);{c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient(400,0,1900,0);g.addColorStop(0,'rgba(255,224,130,.5)');g.addColorStop(1,'rgba(255,224,130,.12)');c.fillStyle=g;for(const e of[-1,1]){const o0=mix(0,330,q);c.beginPath();c.moveTo(480,480);c.lineTo(860,480+e*o0*.94);c.lineTo(860,480+e*330);c.lineTo(1900,480+e*560);c.lineTo(1900,480+e*o0*1.3);c.closePath();c.fill()}c.restore()}globe(1520,480,150,t*.08,{pin:0});if(q>.6){c.save();c.beginPath();c.arc(1520,480,156,0,7);c.fillStyle=`rgba(4,6,24,${.8*pr(q,.6,1)})`;c.fill();c.restore()}at(960,480,1,()=>{c.save();c.transform(.42,.10,0,1,0,0);katen(0,-370,900,760,q);c.restore()});fieldS(mix(960,1010,q),900,.5);if(u>4.6)cardN(1520,790,back(pr(u,4.6,4.85)),'まっくら',{z:92,col:INK})},
 j7(t){kura(t,()=>neru(t,{m:'ok'}),.35,{z:[960,680,1.45]})},
 j8(t){const u=Z('j8');yoruN(t,()=>{spr('hen',860,890+(u>1.6&&u<2.1?-Math.abs(Math.sin((u-1.6)*Math.PI*2))*20:0),430,{id:67});if(u>2.0)note(['……？'],1120,250,90,{k:back(pr(u,2.0,2.25)),tape:0})})},
 j9(t){yoruN(t,()=>{spr('hen',1220,890,460,{id:67,fl:1});clerkS(560,430,1.0)})},
 j10(t){yoruN(t,()=>{spr('hen',1120,890,400,{id:67,fl:1});spr('pengK',1480,892,220,{id:68});spr('inuS',1720,892,240,{id:69});clerkS(450,400,.95);[['朝まだ？',1130,360],['朝は？',1500,330]].forEach(([s,x,y],i)=>note([s],x,y,64,{k:back(pr(t,v_('j10')+.3+i*.25,v_('j10')+.55+i*.25)),tape:0}))})},
 j11(t){kao(t,'j11',{m:'angry',aL:.5,aR:.5})},
 j11b(t){const u=Z('j11b'),q=eio(pr(u,.2,1.1));const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fb0ea');g.addColorStop(1,'#ffe6b0');c.fillStyle=g;c.fillRect(0,0,W,H);taiyo(430,mix(700,300,q),110,{ray:.3});c.drawImage(IM.hillD,-240,640,2400,470);rim('lawn',850);spr('house',1480,900,420,{id:66});const k=u>1.2&&u<2.8;spr('hen',900,894-(k?10:0),440,{id:67,r:k?-.16:0});if(k)tx('コケコッコー！！',1060,250,120,'#fff',{f:DG,sw:22,st:INK,r:-.05});dark(.75*(1-q))},
 j12(t){bg('cream');const u=t-v_('j12');kuro(t,430,380,.9);at(1200,250,back(pr(t,s_('j12')+.1,s_('j12')+.4)),()=>katen(0,0,520,440,.6));cardN(1200,820,back(pr(u,.8,1.05)),'約2m',{z:150,col:RE})},
 j13(t){const u=Z('j13'),q=eio(pr(u,2.2,3.6));const x=mix(1900,1040,eio(pr(u,.2,1.4)));Rk(t,{sky:'yuu',sun:[420,330,54,-.35],hi:.6*(1-q),cu:q,sw:u>2.1&&u<3.8,dk:.5*q,f:()=>{okiru(t,{x:1190,m:u<3.7?'ok':'wow',aL:.3,aR:.3});fieldS(mix(x,q>0?mix(880,580,q):x,cl(q*4)),mix(210,330,pr(u,1.4,2.2)),.62)}})},
 j14(t){Rk(t,{sky:'yuu',cu:1,dk:.5,f:()=>okiru(t,{x:1190,m:'flat',aL:1.7,aR:.2}),z:[1060,650,1.25]})},
 j15(t){Rk(t,{sky:'yuu',cu:1,dk:.5,f:()=>{okiru(t,{x:1190,m:'flat',aL:.2,aR:.2});clerkS(1540,340,.75)}})},
 // ---- 9. 夜 ----
 k0(t){Rk(t,{sky:'yuu',cu:1,dk:.62,f:()=>neru(t,{m:'ok'})})},
 k1(t){const u=Z('k1'),n=u<2?0:u<3.7?1:2;Rk(t,{sky:'yoru',cu:1,dk:.68,ji:mix(1075,1130,pr(u,0,5.8)),f:()=>{if(n==0)neru(t,{m:'flat'});if(n==1)neru(t,{m:'worry',rr:Math.sin(u*7)*.03});if(n==2){dark(0);neru(t,{m:'worry',arm:2.2+Math.sin(u*3)*.1})}},z:[960,mix(580,700,pr(u,0,5.8)),mix(1.1,1.5,pr(u,0,5.8))]});tx('カチ',1640,240+Math.floor(u*2)%2*90,70,'rgba(255,255,255,.75)',{f:DG,r:Math.floor(u*2)%2?.1:-.1})},
 k2(t){Rk(t,{sky:'yoru',cu:1,dk:.6,f:()=>okiru(t,{m:'flat',aL:.1,aR:.1}),z:[1010,650,1.4]})},
 k3(t){Rk(t,{sky:'yoru',cu:1,dk:.6,f:()=>{okiru(t,{m:'flat',aL:.1,aR:.1});clerkS(1490,350,.8)}})},
 k4(t){const u=Z('k4'),q=eio(pr(u,1.7,2.4));Rk(t,{sky:'yoru',cu:1-q,dk:mix(.62,.42,q),sw:q>0&&q<1,f:()=>{haku(mix(1100,800,eio(pr(u,.1,1.2))),908,1.15,{back:1,hz:u<1.2?9:0,bo:u<1.2?10:0,aL:u>1.3?mix(2.2,1.5,q):.3,aR:u>1.3?mix(2.2,1.5,q):.3})},z:[mix(960,700,eio(pr(u,2.4,4.2))),mix(540,440,eio(pr(u,2.4,4.2))),mix(1,1.4,eio(pr(u,2.4,4.2)))],...{}});if(0)0},
 k5(t){kao(t,'k5',{m:'wow'},()=>night(.35))},
 k6(t){const u=t-v_('k6'),q=eio(pr(u,.3,2.6));const g=c.createLinearGradient(0,0,0,H),A=lerp3([255,190,110],[20,24,64],q),B=lerp3([255,224,160],[190,90,80],q);g.addColorStop(0,rgb(A));g.addColorStop(1,rgb(B));c.fillStyle=g;c.fillRect(0,0,W,H);taiyo(1200,mix(330,980,q),170,{h:-.4});c.drawImage(IM.hillD,-240,640,2400,470);rim('lawn',850);night(.5*q);spr('house',1560,900,380,{id:66});kuro(t,480,380,.9)},
 k7(t){kao(t,'k7',{m:'worry',aL:1.2,aR:1.2},()=>night(.3))},
 k8(t){kao(t,'k8',{m:'angry',aL:2.0+Math.sin(t*22)*.5,aR:2.0-Math.sin(t*22)*.5},()=>night(.3))},
 k9(t){ticket2(t,s_('k9'),[['太陽を 消したい',0,-210,66,INK],['やっぱり つけて',0,-90,66,INK]].map(([s,,y,z,col])=>[s,y,z,col]),'本日 終了',e_('k9')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0');Rk(t,{sky:'yoru',cu:0,dk:.42,f:()=>{okiru(t,{m:'flat',aL:.2,aR:.2})},z:[mix(900,980,eio(pr(u,0,3))),mix(480,560,eio(pr(u,0,3))),mix(1.25,1.12,eio(pr(u,0,3)))]})},
 m1(t){Rk(t,{sky:'yoru',cu:0,dk:.42,f:()=>okiru(t,{m:'worry',aL:.2,aR:.2}),z:[1010,650,1.35]})},
 m2(t){Rk(t,{sky:'yoru',cu:0,dk:.42,f:()=>{okiru(t,{m:'worry',aL:.2,aR:.2});clerkS(1490,340,.75);cardN(1480,630,back(pr(t,v_('m2')+.5,v_('m2')+.75)),'約50億年',{z:90,col:RE})}})},
 m3(t){Rk(t,{sky:'yoru',cu:0,dk:.42,f:()=>okiru(t,{m:'ok',aL:.2,aR:.2}),z:[1010,650,1.35]})},
 fin(t){const u=Z('fin'),d=pr(u,2.6,5.6),q=eio(pr(u,4.2,8.0)),h=pr(u,7.2,8.2),cz=eio(pr(u,9.5,10.6));Rk(t,{sky:d>.5?'asa':'yoru',sun:d>.5?[300,mix(500,300,q),46,0]:0,hi:.85*h*(1-cz),cu:cz,sw:cz>0&&cz<1,dk:mix(mix(.5,.05,q),.5,cz),ji:mix(1420,1705,pr(u,.5,7.8)),f:()=>{neru(t,{m:u>8.3&&u<9.4?'worry':'flat',arm:u>8.8&&u<11.2?mix(1.4,-.75,eio(pr(u,8.8,9.4)))*(1-0)+(cz*.5):0});if(u>9.1&&u<11){const p=[1040+Math.sin(-.75+cz*.5)*150,730-Math.cos(-.75+cz*.5)*150];ropeL([p,[MX+MW/2+30,MY+MH*.5]],12)}},z:[960,mix(540,560,q),mix(1,1.05,q)]});if(d>0&&d<1)fade(Math.sin(d*Math.PI)*.55,()=>{c.fillStyle='#1a1c40';c.fillRect(MX-MW/2,MY,MW,MH-90)});const f=pr(t,T-1.5,T-.2);if(f>0){c.fillStyle=`rgba(4,6,18,${f})`;c.fillRect(0,0,W,H)}}
};
// 外の朝
function soto(t,f,o={}){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fb0ea');g.addColorStop(1,'#ffe6b0');c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(0,o.y||0);taiyo(1640,210,80,{ray:.3});for(let i=0;i<4;i++)puff(((i*520+t*10)%2300)-120,200+hash(i)*130,80,i+5);c.drawImage(IM.hillD,-240,610,2400,470);rim('lawn',850);spr('house',250,890,400,{id:66});c.restore();f()}
// 水を かける。u: 秒
function suib(t,u,w){uch(t);taiyo(1950,420,500);const P=bez([850,460],[1040,310],[1200,420]);hosu(P,pr(u,.15,.6),46);if(u>.6)yuge(1230,470,t*.6%1,1.4,12);sya(560,900,.85,{d:{m:w?'wow':'angry',aR:1.7,aL:.6}});if(u>.7&&u<1.4)tx('ジュワーー',1130,240,96,'#fff',{f:DG,r:-.06})}
// 海。q: 0 いっぱい → 1 からっぽ
function umi(t,q,f){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fb0e8');g.addColorStop(1,'#d9eefb');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<4;i++)puff(260+i*480,170+hash(i)*70,76,i+5);rim('marsG',760,14);mul('#fff',0);for(let i=0;i<9;i++){c.fillStyle='rgba(110,80,50,.35)';c.beginPath();c.ellipse(120+i*220,880+hash(i)*120,60+hash(i+4)*60,12,0,0,7);c.fill()}const y=mix(0,470,q),bo=Math.min(745,560+y);spr('boatR',560,bo+60+Math.sin(t*2)*6*(1-q),420,{id:70,r:q>.75?.16*pr(q,.75,1):Math.sin(t*1.6)*.03});if(q<1){strip('sea1',-60+Math.sin(t)*20,600+y,1.05);strip('sea1',-160-Math.sin(t)*20,780+y,1.1)}if(f)f()}
// おしくらまんじゅう
function manju(t,k){const n=shout.m;fill('#7a3a2a');for(let i=0;i<24;i++){const a=i*.2618;pen([[CX+Math.cos(a)*620,520+Math.sin(a)*420],[CX+Math.cos(a)*1150,520+Math.sin(a)*820]],12,'#f2b51f',1,90+i)}rim('lawn',860);const b=Math.sin(t*9)*(k?4:16);steam(700,360,.8,t,1);steam(1220,330,.8,t,5);spr('bear',470+b,890,470,{id:81});spr('pengK',1330-b,892,270,{id:82});spr('inuS',1560-b*1.2,892,330,{id:83});doll(1090-b,905,1.2,{m:k?'ok':'wow',aL:.9,aR:.9});spr('pengK',790+b,896,280,{id:84,fl:1});fieldS(940,300+Math.abs(b),.62);if(k)clerkS(1640,300,.62)}
// 雲の中の太陽。u: ひび → ひかり
function kumoS(t,u){fill('#1a2448');glow(960,540,1100,.25+.75*u*u,u>.5?'255,255,240':'255,170,90');for(let i=0;i<64;i++){const a=hash(i)*P2,r=(.12+.88*hash(i+40))*900*(1+u*u*1.4);puff(960+Math.cos(a)*r*1.3,540+Math.sin(a)*r*.8+Math.sin(t+i)*8,110+hash(i+9)*90,i+600)}mul('#46557e',.8*(1-u));if(u>0){glow(960,540,1300*u,.95*u,'255,255,245');for(let i=0;i<18;i++){const a=i*P2/18+.1,l=1300*u*(.6+.5*hash(i));c.save();c.globalCompositeOperation='screen';c.fillStyle=`rgba(255,250,220,${.5*u})`;c.beginPath();c.moveTo(960,540);c.lineTo(960+Math.cos(a-.05)*l,540+Math.sin(a-.05)*l);c.lineTo(960+Math.cos(a+.05)*l,540+Math.sin(a+.05)*l);c.fill();c.restore()}if(u>.55)taiyo(960,540,430*back(pr(u,.55,.8)),{h:.9,ray:.24})}}
// アイスが とける。u: 0〜1
function aisu(t,u,m){doll(1080,912,1.2,{m,aL:.3,aR:1.35});const h=handR(1080,912,1.2,1.35),x=h[0]+18,y=h[1]+60,i=IM.iceC,w=190,H0=w*i.height/i.width,R=y-H0*.50,PC='#c993a4';
 if(u>.12)paper(()=>c.ellipse(x+34,908,120*u+4,17*u+2,0,0,7),PC,8);
 if(u<.8)at(x,R+6,1,()=>{c.save();c.scale(1+u*.12,1-u*1.15);c.beginPath();c.rect(-w,-H0*.6,w*2,H0*.62);c.clip();c.drawImage(i,-w/2,-H0*.48,w,H0);c.restore()});
 c.save();c.beginPath();c.rect(x-w,R,w*2,H0*.7);c.clip();spr('iceC',x,y,w,{id:92});c.restore();
 if(u>.12){const g=pr(u,.12,1),D=[[-66,34],[-36,78],[-4,46],[26,96],[58,58]];paper(()=>{c.moveTo(-92+x,R-2);c.quadraticCurveTo(x-60,R-14-34*Math.min(1,g*2),x,R-16-34*Math.min(1,g*2));c.quadraticCurveTo(x+60,R-14-34*Math.min(1,g*2),x+92,R-2);for(let k=4;k>=0;k--){const[a,l]=D[k],L=10+l*g;c.lineTo(x+a+15,R+10);c.lineTo(x+a+13,R+L);c.quadraticCurveTo(x+a,R+L+18,x+a-13,R+L);c.lineTo(x+a-15,R+10)}c.closePath()},PC,7);line([[x-46,R-20-16*g],[x-10,R-28-18*g]],9,'rgba(255,255,255,.55)');for(let k=0;k<2;k++){const q=(t*1.3+k*.5)%1;c.fillStyle=PC;c.beginPath();c.ellipse(x+26+k*30,R+120+q*q*(900-R-120),7,11,0,0,7);c.fill()}}hand(h[0]+6,h[1],24)}
// すくった 太陽を入れた ボウル
function bouruT(n){for(let i=0;i<n;i++)taiyo(170+(i%4)*92+(i>3?46:0),i>3?738:806,58,{gl:1.5});paper(()=>{c.moveTo(80,800);c.lineTo(540,800);c.quadraticCurveTo(510,968,310,968);c.quadraticCurveTo(110,968,80,800);c.closePath()},'#e2572b',14)}
function mokuS(t,n,d,k){const X=t-s_('e26b');uch(t,80);spd(t,8,'rgba(255,255,255,.3)',60,1020,1300);moku(1900-X*120,560,520+X*6);tobu(t,700,690+Math.sin(t*2)*12,250,{a:Math.sin(t*1.2)*.04,d});if(k)clerkS(1120,260,.55)}
const rays2=(x,y,R)=>{for(let i=0;i<16;i++){const a=i*P2/16;pen([[x+Math.cos(a)*R,y+Math.sin(a)*R],[x+Math.cos(a)*(R+90),y+Math.sin(a)*(R+90)]],14,'#fff',1,950+i)}};
// 8分 待つ
function matu(t,n,u){Rk(t,{sky:'hi',sun:SU.h,hi:.8,ji:n<3?mix(781,782.5,pr(u,0,8.6)):n==3?784:786.5,f:()=>{if(n==0)okiru(t,{m:'flat',aL:.2,aR:.2,lean:Math.sin(u*2)*.05});if(n==1){doll(1010,908,1.15,{m:'flat',aL:2.9,aR:2.9,lean:Math.sin(u*3.2)*.22})}if(n==2){const x=mix(1450,760,pr(u,5.8,8.6));haku(x,908,1.15,{m:'flat',hz:7})}if(n==3){const j=Math.abs(Math.sin(u*5));doll(1010,908-j*60,1.15,{m:'ok',aL:.6+j*2,aR:.6+j*2,wk:.3*(1-j)})}if(n==4){at(1500,892,1,()=>doll(0,0,1.1,{m:'flat',aL:.4,aR:.4}),-Math.PI/2);const q=(t*.4)%1;fade(1-q,()=>tx('ふー',930-q*70,690-q*80,64,INK,{f:HW}))}}})}
// くらやみの 目
function medama(x,y,k,m){at(x,y,k,()=>{for(const e of[-1,1]){c.fillStyle='#fff';c.beginPath();c.ellipse(e*26,0,15,19,0,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(e*26,1,7,0,7);c.fill()}})}
// 星だけの夜
function soraY(t,f,g){fill('#05071a');c.drawImage(IM[g?'mway':'starN'],-100-t*3%80,-80,2300,1240);c.save();c.beginPath();c.rect(0,700,W,400);c.clip();rim('lawn',866);c.restore();c.save();c.beginPath();c.rect(0,858,W,300);c.clip();mul('#1c2450',.86);c.restore();f()}
// 日が ない 部屋
function kura(t,f,a=.5,o={}){Rk(t,{sky:'dark',f:()=>{f();mul('#2a3a7a',a)},dk:.35,...o})}
const simo=t=>{c.save();c.beginPath();c.rect(288,MY,546,MH);c.clip();for(let i=0;i<9;i++)at(320+hash(i)*480,MY+30+hash(i+7)*(MH-160),1,()=>{for(let j=0;j<6;j++){c.save();c.rotate(j*Math.PI/3+i);const l=26+hash(i+3)*26;line([[0,0],[0,-l]],5,'rgba(235,246,255,.9)');line([[0,-l*.6],[-l*.25,-l*.85]],4,'rgba(235,246,255,.9)');line([[0,-l*.6],[l*.25,-l*.85]],4,'rgba(235,246,255,.9)');c.restore()}});c.restore()};
const yuki2=t=>{for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(((hash(i)*2100-t*60)%2100+2100)%2100-60,(hash(i+9)*1200+t*110*(.6+hash(i+2)))%1180-40,4+hash(i+4)*7,0,7);c.fill()}};
// みんなも 寒い
function minna(t){fill('#05071a');c.drawImage(IM.starN,-100,-80,2300,1240);rim('snowD',800);mul('#5a6cb0',.45);const s=i=>Math.sin(t*46+i)*4;glow(980,640,620,.35,'255,190,120');[['bear',520,470],['pengK',840,240],['hen',1040,250],['nekoT',1240,225],['inuS',1450,250],['pengK',1640,220]].forEach(([n,x,w],i)=>{spr(n,x+s(i),880,w,{id:i+60,fl:i%2});const q=(t*.6+i*.3)%1;fade((1-q)*.7,()=>puff(x+40,560-q*50-(i==0?60:0),16+q*14,i+30))});kuro(t,960,270,.6)}
// まっくらな 朝の庭
function yoruN(t,f){fill('#05071a');c.drawImage(IM.starN,-100,-80,2300,1240);c.drawImage(IM.hillD,-240,640,2400,470);rim('lawn',850);mul('#3a4682',.62);f()}
