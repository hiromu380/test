// 第18号「地球を 四角に」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1010,470,'a1','#ffe0a0'],['黒井',800,760,'a4','#fbf7ec',.04],['サテ',1240,600,'a12','#cfe0fa']];
const CUT={a0:'i:1120:520',a3:'w:kraft',a4:'w:cream',a5:'w:navy',a6:'w:cream',a7:'w:kraft',a8:'w:navy',a9:'i:960:540',a10:'w:cream',a13:'w:kraft',a14:'w:navy',a15:'w:cream',a16:'w:kraft',a17:'w:cream',a18:'w:kraft',b0:'i:960:540',b3:'w:kraft',b4:'w:cream',b6:'w:navy',b7:'w:cream',b10:'w:kraft',b11:'w:cream',b12:'w:navy',b13:'w:kraft',c0:'i:960:540',c4:'w:cream',c5a:'w:kraft',c5c:'w:cream',c6:'w:navy',c7:'w:cream',c8:'w:kraft',c9:'w:cream',c10:'w:navy',c11:'w:kraft',c12:'w:cream',c13:'w:navy',c14:'w:cream',c15:'w:kraft',c16:'w:cream',c17:'w:navy',c18:'w:cream',c19:'w:kraft',d0:'i:960:540',d2:'w:kraft',d3:'w:cream',d4:'w:kraft',d5:'w:cream',d6:'w:kraft',d7a:'w:cream',d7c:'w:kraft',d8:'w:navy',d9:'w:cream',d10:'w:kraft',d13:'w:navy',d14:'w:cream',d15:'w:kraft',d16:'w:cream',e0:'i:960:540',e2:'w:navy',e3:'w:cream',e4:'w:kraft',e5:'w:cream',e6:'w:navy',e6a:'w:cream',e6b:'w:navy',e6c:'w:kraft',e7:'w:navy',e9:'w:cream',e10:'w:navy',e11:'w:kraft',e12:'w:cream',e13:'w:kraft',e14:'w:navy',x0:'i:960:540',x2:'w:cream',x4:'w:cream',x5:'w:kraft',x6:'w:navy',x7:'w:kraft',x8:'w:cream',x9:'w:kraft',x10:'w:cream',f0:'w:navy',f1:'w:cream',f2:'w:navy',f3:'w:cream',f4:'w:kraft',f4a:'w:navy',f4b:'w:cream',f4c:'w:navy',f5:'w:kraft',f6:'w:cream',f8:'w:cream',f9:'w:kraft',f10:'w:navy',f11:'w:kraft',f12:'w:cream',f13:'w:navy',f15:'w:cream',f17:'w:cream',f18:'w:navy',f23:'w:cream',f23a:'w:navy',g0:'i:960:540',g1:'w:cream',g2:'w:navy',g3:'w:cream',g5:'w:kraft',g6:'w:navy',g7:'w:kraft',g8:'w:navy',g8a:'w:cream',g8b:'w:kraft',g8c:'w:cream',g9:'w:navy',g10:'w:navy',g12:'w:cream',g13:'w:kraft',g14:'w:cream',h0:'i:960:540',h4:'w:kraft',h6:'w:cream',m0:'i:960:540',m1:'w:navy',m2:'w:cream',m3:'w:kraft',fin:'w:navy'};
const HB=[['#3d6fa8','#4a7db7'],['#c8622c','#d6763e'],['#2a7fa0','#3a8fb0'],['#5a8a3c','#69994a'],['#c8862c','#d6983e'],['#2c3a78','#36468a']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['しかくに します','ころがって います','うちわは しずかに','後半は 入れかわり','あさは いっせいに','どいて ください'][n-1],b=>{const y=b*22;
 if(n==1)cube(1420,560-y,250,u*.9,-.42,{gl:0});
 if(n==2){gl(1420,620-y,220,-u*2.4)}
 if(n==3)uchiwa(1420,820,2.1,Math.sin(u*7)*.16);
 if(n==4){goal(1560,900,1.7);ball1(1180,840-y*2,70,-u*4)}
 if(n==5)spr('niwaT',1420,900-y*.6,560,{id:71,r:Math.sin(u*6)*.03});
 if(n==6)fieldS(1420,560-y,1.35,{r:Math.sin(u*3)*.12})},{bp:[112,132,96,140,120,128][n-1]});
const ball1=(x,y,r,ro)=>{c.save();c.translate(x,y);c.rotate(ro);sh(14,8);c.drawImage(IM.ballS,-r*1.08,-r*1.08,r*2.16,r*2.16);c.restore()};
function uchiwa(x,y,k,r=0){at(x,y,k,()=>{line([[0,30],[0,-60]],20,'#faf7ee');line([[0,30],[0,-60]],11,'#c79763');paper(()=>c.ellipse(0,-150,104,96,0,0,7),'#e8574a',12);for(let i=-3;i<=3;i++)line([[0,-58],[Math.sin(i*.32)*96,-150-Math.cos(i*.32)*78]],3,'rgba(255,255,255,.35)');disc(0,-155,38,'#fff2d8',5)},r)}
const ck=(t,b='cream',f,x=960,y=490,k=1.1)=>{bg(b);if(f)f();clerkS(x,y,k)};
const R0=-.15,st_=(x,y,f)=>at(x,y,1,f,-R0);      // かたむいた へやの中で まっすぐ立つ
// かたむいた へや。gx: つくえの上の 地球儀
function heyaK(t,r,d,o={}){fill('#4a2c18');heya(t,()=>{tukue();dai(1560,TY,1,{});spr('mikan1',1560,TY-102,92,{id:61});if(o.gx)gl(o.gx,TY-92,92,o.gx/92);at(o.x||440,905,1,()=>fig(0,0,1.15,d),-r);if(o.f)o.f()},{r,z:o.z,x:o.cx,cy:o.cy??(r?540+60*Math.min(1,Math.abs(r)/.15):540)})}
const cup=(t,k,f)=>up(t,k,'kraft',f);
const KEY={
 // ---- 先出し ----
 o0(t){const u=Z('o0');uchu(t);tuki(1640,210,86);cube(960,560,mix(250,290,eio(u/3.4)),mix(-.9,1.3,eio(u/3.4)),-.42)},
 o1(t){sk(t,'o1',{},()=>cube(330,230,96,t*.8,-.42,{gl:0}))},
 o2(t){ck(t,'cream',()=>cube(1420,560,190,t*.5,-.42,{gl:0}),620,480,1.1)},
 o3(t){const u=Z('o3');saka(t,{deg:15,sc:-u*900,y:790},g=>{for(const[n,x,w,i]of[['mikan1',300,96,1],['boshi',1330,150,2],['ballS',1590,130,3]])koro(n,x+Math.sin(u*3+i)*50,g,w,t,i);gl(620,g(620)-78,86,-u*9);fig(980,g(980)+8,1.1,{m:'wow',aL:2.0,aR:2.0,wk:Math.sin(u*17)*.6,lean:-.14})})},
 ttl(t){const u=Z('ttl');uchu(t);cube(1340,600,250,u*.7-.4,-.42);[...'地球を'].forEach((q,i)=>at(300+i*270,250,back(pr(u,.1+i*.1,.34+i*.1)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*8,250,'#fff',{f:DG,sw:48,st:'#15131c'})},(hash(i+5)-.5)*.1));at(560,640,back(pr(u,.8,1.05)),()=>{sh(24,12,.5);tx('四角に',0,0,290,YE,{f:DG,sw:52,st:'#15131c'})},-.03)},
 // ---- 1. ころがる 地球儀 ----
 a0(t){const u=Z('a0'),p=pr(u,1.3,2.7),x=u<1.3?1130+Math.sin(u*5)*5*u:u<2.7?mix(1130,752,p*p):mix(752,-240,pr(u,2.7,5.1)),y=u<2.7?TY-92:Math.min(905-92,TY-92+pr(u,2.7,3.05)**2*999)-(u>3.05?Math.abs(Math.sin(pr(u,3.05,3.6)*Math.PI))*70*(1-pr(u,3.05,3.6)*.3):0);
  heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(420,905,1.15,{m:u<2.6?'ok':u<3.4?'wow':'flat',aL:.3,aR:u<1.1?1.5:.4});gl(x,y,92,(x-1130)/92)})},
 a1(t){cam(560,600,1.35,()=>heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(420,905,1.15,{m:'flat',aL:.2,aR:.2})}))},
 a2(t){const u=Z('a2'),q=pr(u,1.0,2.6),x=u<1?1090:mix(1090,1470,q*q);heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(u<1.0?860:mix(860,820,pr(u,1,1.4)),905,1.15,{m:u<1.1?'ok':'wow',aL:.3,aR:u<1.0?1.45:.6});dyn(t);gl(x,TY-92,92,(x-1090)/92);if(q>=1)for(let i=0;i<5;i++)star4(1500+Math.cos(i*1.4)*90,TY-130+Math.sin(i*1.4)*80,16*(1-pr(u,2.6,3.1)),YE)})},
 a3(t){sk(t,'a3',{m:'angry',aL:2.4,aR:2.4})},
 a4(t){ck(t,'cream',()=>globe(1420,560,210,.4),600,480,1.1)},
 a5(t){sk(t,'a5',{m:'angry',aL:2.6,aR:1.2})},
 a6(t){ck(t,'cream',()=>{globe(1420,560,210,.4);c.save();c.setLineDash([34,22]);c.lineWidth=12;c.strokeStyle=RE;c.strokeRect(1190,330,460,460);c.restore()},600,480,1.1)},
 a7(t){sk(t,'a7',{m:'angry',aL:1.2,aR:2.6})},
 a8(t){bg('navy');glow(960,460,800,.4,'160,190,255');cam(960,500,1+.12*len('a8'),()=>clerkS(960,500,1.3))},
 a9(t){const u=Z('a9'),q=u<1.4?0:u<3.4?eio(pr(u,1.5,3.3)):1,w=u>1.2&&u<3.4?Math.sin(u*34)*.03:0,k=pr(u,3.45,5.6);uchu(t);tuki(1640,210,80);if(u<3.45)maru(960,550,300,q,w);else{cube(960,550,mix(262,250,k),mix(.02,.72,eio(k)),mix(-.01,-.42,eio(k)));for(let i=0;i<12;i++){const a=i*P2/12,r=330+pr(u,3.45,4.1)*260;star4(960+Math.cos(a)*r,550+Math.sin(a)*r,34*(1-pr(u,3.45,4.1)),YE)}}},
 a10(t){const u=Z('a10'),r=u<.5?Math.sin(u*60)*.006:mix(0,R0,back(pr(u,.5,1.3)));heyaK(t,r,{m:u>.4?'wow':'flat',aL:u>.4?1.8+Math.sin(u*20)*.4:.3,aR:u>.4?1.8-Math.sin(u*20)*.4:.3},{gx:u<.6?1330:mix(1330,860,pr(u,.6,2.4)**2)})},
 a11(t){heyaK(t,R0,{m:'wow',aL:1.8+Math.sin(t*20)*.5,aR:1.8-Math.sin(t*20)*.5,lean:Math.sin(t*10)*.1},{z:1.2,cx:660,cy:690})},
 a12(t){heyaK(t,R0,{m:'wow',aL:.6,aR:.6},{f:()=>at(1050,380,1,()=>fieldS(0,0,.95),.15)})},
 a13(t){up(t,'a13','kraft',{m:'flat',aL:.3,aR:.3})},
 a14(t){sk(t,'a14',{m:'angry',aL:2.5,aR:2.5},()=>gl(330,230,120,t*2))},
 a15(t){ck(t,'cream',()=>cube(1420,560,190,.6+Math.sin(t)*.1,-.42,{gl:0}),600,480,1.1)},
 a16(t){heyaK(t,R0,{m:'worry',aL:.3,aR:2.0},{z:1.1,cx:800,cy:640,f:()=>at(980,330,back(pr(t,v_('a16')+1.0,v_('a16')+1.25)),()=>{puff(0,0,170,31);puff(-190,170,34,32);paper(()=>c.rect(-90,-56,180,130),'#b98a5a',10);line([[-90,-56],[90,-56]],14,'#5f8a3c')},.15)})},
 a17(t){ck(t,'cream')},
 a18(t){sk(t,'a18',{m:'angry',aL:.6,aR:.6},()=>gl(960,1000,170,.2))},
 // ---- 2. さかみち ----
 b0(t){const u=Z('b0');saka(t,{sc:u*150,deg:mix(5,11,eio(pr(u,0,4)))},g=>{ieS(g,[[1560-u*150,420,1],[2150-u*150,360,2]]);figG(800,g(800)+8-Math.abs(Math.sin(u*7))*7,1.1,{m:u<2.6?'ok':'worry',wk:Math.sin(u*7)*.4,lean:.05})})},
 b1(t){cam(860,640,1.35,()=>saka(t,{sc:840},g=>{ieS(g,[[1310,360,2]]);figG(800,g(800)+8,1.1,{m:'worry'})}))},
 b2(t){const u=Z('b2'),q=pr(u,.8,2.6);saka(t,{sc:840},g=>{ieS(g,[[1310,360,2]]);if(u<.8)figG(800,g(800)+8,1.1,{m:'ok',aR:mix(1.15,.5,pr(u,.1,.7))});else fig(800,g(800)+8,1.1,{m:u<1.4?'ok':'wow',aL:.3,aR:.3});if(u>=.8){const x=mix(930,-160,q*q);gl(x,g(x)-70,78,x/78)}})},
 b3(t){const u=Z('b3');saka(t,{sc:840-u*900,deg:13},g=>{fig(1050,g(1050)+8,1.15,{m:'wow',aL:2.2,aR:.8,wk:Math.sin(u*17)*.6,lean:-.16});gl(330,g(330)-70,78,-u*10)})},
 b4(t){const u=Z('b4');saka(t,{sc:-u*950,deg:15,y:800},g=>{ieS(g,[[-500+u*950*.9%2700,330,3]]);for(const[n,x,w,i,a]of[['mikan1',420,92,1,.5],['boshi',1360,150,2,1.0],['ballS',1620,130,3,1.4],['cake',1500,150,4,2.4],['imoP',160,130,5,3.0]])if(u>a){const X=mix(2150,x,out(pr(u,a,a+.8)))+Math.sin(u*2+i)*40;koro(n,X,g,w,t-0,i)}gl(660+Math.sin(u*2)*30,g(660)-74-Math.abs(Math.sin(u*6))*20,78,-u*10);fig(1010,g(1010)+8,1.1,{m:u<2?'wow':'worry',aL:2.0,aR:2.0,wk:Math.sin(u*17)*.6,lean:-.14})})},
 b5(t){const u=Z('b5')+5.4;b4z(t,u)},
 b5a(t){hitobito(t,()=>0,{m:'worry'})},
 b5b(t){hitobito(t,g=>kuro(t,930,220,.6),{m:'worry'})},
 b5c(t){hitobito(t,g=>{const q=pr(t,v_('b5c'),v_('b5c')+.5);line([[300,g(300)],[mix(300,1700,q),g(mix(300,1700,q))]],16,RE);kuro(t,930,220,.6)},{m:'flat'})},
 b6(t){up(t,'b6','kraft',{m:'wow',aL:1.0,aR:1.0})},
 b7(t){bg('cream');clerkS(380,420,.8);const q=pr(t,v_('b7')+.9,v_('b7')+1.7);kiri(1230,560,290,{f:a=>{for(let i=0;i<12;i++){const s=(i/3|0)*Math.PI/2,k=[-.62,0,.62][i%3]*a,X=k*Math.cos(s)+a*1.12*Math.sin(s),Y=k*Math.sin(s)-a*1.12*Math.cos(s);if(q>0)arrow([X,Y],[mix(X,X*.42,q),mix(Y,Y*.42,q)],15,'#fff6d8',1,100+i)}}})},
 b8(t){kiriH(t,0,'b8')},
 b9(t){kiriH(t,eio(pr(t,v_('b9')+.2,v_('b9')+1.7)),'b9')},
 b10(t){up(t,'b10','kraft',{m:'worry',aL:.3,aR:1.9})},
 b11(t){ck(t,'cream',()=>cube(1400,560,200,.7+t*.12,-.42,{gl:0}),600,480,1.1)},
 b12(t){sk(t,'b12')},
 b13(t){const f=eio(pr(Z('b13'),.2,1.6));cam(960,mix(560,520,f),1,()=>saka(t,{deg:20,y:690},g=>{ieS(g,[[1650,260,2]]);fig(560,g(560)+8,1.1,{m:'wow',aL:.6,aR:2.1});arrow([760,g(760)-120],[1440,g(1440)-150],22,RE,f,150)}))},
 b14(t){ck(t,'cream')},
 // ---- 3. 海 ----
 c0(t){const u=Z('c0'),q=out(pr(u,.2,2.4)),x=mix(2100,1220,q),gx=mix(1750,790,out(pr(u,0,2.8)));umi(t,{f:()=>{gl(gx,saY(gx)-70,78,gx/78);fig(x,saY(x),1.05,{m:u<2.4?'wow':'ok',aL:u<2.4?2.0:.3,aR:u<2.4?2.0:.3,wk:u<2.2?Math.sin(u*16)*.55:0,lean:u<2.2?-.12:0})}})},
 c1(t){cam(1100,640,1.3,()=>umi(t,{f:()=>{gl(790,saY(790)-70,78,1);fig(1220,saY(1220),1.05,{m:'ok',aL:2.5,aR:2.5})}}))},
 c2(t){const u=Z('c2'),q=eio(pr(u,.2,2.8));cam(mix(1050,960,q),mix(620,560,q),mix(1.2,1.0,q),()=>umi(t,{h:mix(190,250,q),b:()=>fune(t,250),f:()=>{gl(790,saY(790)-70,78,1);fig(1220,saY(1220),1.05,{m:'wow',aL:.4,aR:.4})}}))},
 c3(t){umi(t,{h:250,b:()=>fune(t,250),f:()=>{gl(790,saY(790)-70,78,1);fig(1220,saY(1220),1.05,{m:'wow',aL:1.6,aR:.5})}})},
 c4(t){bg('cream');clerkS(360,400,.75);const q=pr(t,v_('c4')+.3,v_('c4')+1.6);at(1230,1000,1,()=>{c.save();c.beginPath();c.rect(-600,-700,1300,560);c.clip();kiri(0,140,560,{air:0,f:a=>{for(const e of[-1,1])arrow([e*a*.85,-a-46],[e*mix(a*.85,a*.32,q),-a-46],22,'#2f86cc',Math.max(.02,q),160+e)}});c.restore()})},
 c5(t){bg('navy');const u=Z('c5');cube(1200,540,240,u*.9,-.5,{gl:.0});clerkS(420,400,.8);cardN(560,800,pv('c5',.22,.7),'海は 6つ',{z:96,col:'#2f6fb8'})},
 c5a(t){umi(t,{h:250,b:()=>fune(t,250),f:()=>{gl(790,saY(790)-70,78,1);fig(1220,saY(1220),1.05,{m:'worry',aL:1.9,aR:.4})}})},
 c5b(t){umi(t,{h:250,b:()=>fune(t,250),f:()=>{gl(790,saY(790)-70,78,1);fig(1220,saY(1220),1.05,{m:'flat',aL:.4,aR:.4});kuro(t,1560,300,.75)}})},
 c5c(t){bg('cream');clerkS(380,420,.8);kiri(1230,560,280,{f:a=>{const q=pr(t,v_('c5c')+.2,v_('c5c')+1);c.save();c.lineWidth=16;c.strokeStyle=RE;c.setLineDash([a*8*q,9999]);c.strokeRect(-a,-a,a*2,a*2);c.restore()}})},
 c6(t){up(t,'c6','navy',{m:'worry',aL:.4,aR:.4})},
 c7(t){bg('cream');clerkS(500,470,1.0);cardN(1330,520,pv('c7'),'約90km',{z:190,col:'#2f6fb8'})},
 c8(t){up(t,'c8','kraft',{m:'flat',aL:.4,aR:2.0})},
 c9(t){bg('cream');clerkS(330,360,.66);const q=eio(pr(t,v_('c9')+.4,v_('c9')+2.0));for(const[x,h,l,z]of[[900,68,'いま 一番 深い海',44],[1440,544,'四角い 地球の海',44]]){const H=h*q;c.save();sh(14,8,.35);c.fillStyle='#8a6a4a';c.fillRect(x-210,300,420,Math.max(110,h+40));c.restore();const G=c.createLinearGradient(0,300,0,300+h);G.addColorStop(0,'#4fb0e0');G.addColorStop(1,'#123a72');c.fillStyle=G;c.fillRect(x-150,300,300,H);note(l,x,220,z,{f:DG,tape:0})}cardN(1168,640,back(pr(t,v_('c9')+2.0,v_('c9')+2.25)),'約8倍',{z:110,col:RE})},
 c10(t){sk(t,'c10')},
 c11(t){umi(t,{h:200,b:()=>fune(t,200),f:()=>figG(1180,saY(1180),1.1,{m:'worry'})})},
 c12(t){ck(t,'cream',()=>men(1360,540,330),560,460,1.0)},
 c13(t){sk(t,'c13',{m:'wow',aL:1.6,aR:1.6})},
 c14(t){bg('cream');clerkS(460,440,.9);men(1360,540,330);const q=pr(t,v_('c14')-.1,v_('c14')+.35);arrow([1700,180],[1390,510],26,RE,q,170);if(q>=1)note('ここ',1360,560,72,{f:DG,tape:0,bg:YE,k:back(pr(t,v_('c14')+.35,v_('c14')+.6))})},
 c15(t){up(t,'c15','kraft',{m:'flat',aL:.2,aR:.2})},
 c16(t){cam(1120,640,1.2,()=>umi(t,{h:200,f:()=>{gl(960,saY(960)-70,78,1);fig(1220,saY(1220)+0,1.05,{m:'worry',aL:1.0+Math.sin(t*2)*.1,aR:1.0-Math.sin(t*2)*.1,lean:-.05})}}))},
 c17(t){bg('cream');clerkS(360,400,.72);bin(900,470,1,6,'いつもの 空気');const q=pr(t,v_('c17')+.3,v_('c17')+1.4);bin(1460,470,1,Math.round(6+66*q),'海の そば');cardN(1180,470,back(pr(t,v_('c17')+1.4,v_('c17')+1.65)),'約12倍',{z:100,col:RE})},
 c18(t){const u=Z('c18'),q=pr(u,1.7,2.2),a=u<1.7?1.7+Math.sin(u*5.2)*.55:1.5;umi(t,{h:200,f:()=>{gl(560,saY(560)-70,78,1);const X=mix(1100,1240,out(q)),Y=saY(1100);let h=handL(X,Y,1.05,a);if(q>0)h=handL(1100,Y,1.05,1.5);fig(X,Y,1.05,{m:q>0?'wow':'ok',aL:q>0?1.5:a,aR:q>0?2.2:.4,lean:q*.22});uchiwa(h[0],h[1],.95,-a+.25);hand(h[0],h[1],q>0?0:20)}})},
 c19(t){umi(t,{h:200,f:()=>{gl(560,saY(560)-70,78,1);at(1250,saY(1250)-30,1,()=>fig(0,0,1.05,{m:'wow',aL:2.4,aR:2.4}),1.4);uchiwa(980,saY(980)-20,.95,-1.3)}})},
 // ---- 4. わっか ----
 d0(t){bg('cream');clerkS(420,430,.85);menR(1340,530,340,pr(t,v_('d0')+1.2,v_('d0')+2.2));cardN(560,820,back(pr(t,v_('d0')+1.6,v_('d0')+1.85)),'海から 約140km',{z:76,col:RE})},
 d1(t){const u=Z('d1');cam(1340,530,mix(1,2.1,eio(pr(u,.1,2.2))),()=>{bg('cream');menR(1340,530,340,1)})},
 d2(t){bg('kraft');menR(1400,520,300,1);fig(560,905,1.4,{m:'ok',aL:.4,aR:1.8})},
 d3(t){bg('cream');clerkS(380,420,.8);menR(1300,530,350,1,t);},
 d4(t){up(t,'d4','kraft',{m:'worry',aL:.4,aR:.4})},
 d5(t){bg('cream');clerkS(380,400,.8);menR(1330,520,270,1,t);cardN(600,800,back(pr(t,v_('d5')+.5,v_('d5')+.75)),'日本 約7つぶん',{z:84,col:INK});cardN(1330,850,back(pr(t,v_('d5')+1.9,v_('d5')+2.15)),'80億人',{z:104,col:RE})},
 d6(t){gyu(t,Z('d6'))},
 d7(t){cam(960,640,1.5,()=>gyu(t,9,1))},
 d7a(t){furo(t,Z('d7a'))},d7b(t){furo(t,9,{m:'wow',aL:1.5,aR:1.5})},
 d7c(t){bg('cream');clerkS(380,400,.8);furoZ(1240,660,1.5);const q=pr(t,v_('d7c')+.2,v_('d7c')+.8);c.save();c.setLineDash([30,20]);line([[1240-420*q,532],[1240+420*q,532]],10,RE);c.restore();note('たいら',1690,440,64,{f:DG,tape:0,k:back(pr(t,v_('d7c')+.5,v_('d7c')+.75))})},
 d8(t){const u=Z('d8');saka(t,{deg:11},g=>{ieI(g,960,560,eio(pr(u,.3,1.1)));fieldS(1480,300,.85);fig(420,g(420)+8,1.0,{m:'ok',aL:.3,aR:1.5})})},
 d9(t){heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});gl(1130,TY-92,92,.4);fig(500,905,1.15,{m:'ok',aL:2.5,aR:2.5})})},
 d10(t){sakka(t,Z('d10'),0)},
 d11(t){sakka(t,Z('d11')+5,0,{m:'wow',aL:2.2,aR:2.2})},
 d12(t){sakka(t,9.5,0,{m:'flat'},1);tokuten(850,190,back(pr(t,v_('d12')-.1,v_('d12')+.12)),'0','58');kuro(t,205,250,.56)},
 d13(t){sk(t,'d13',{m:'angry',aL:2.4,aR:2.4})},
 d14(t){ck(t,'cream')},
 d15(t){up(t,'d15','kraft',{m:'flat',aL:.2,aR:.2})},
 d16(t){sakka(t,Z('d16'),1)},
 d17(t){sakka(t,9.5,1,{m:'ok',aL:.4,aR:2.0},1)},
 d18(t){sakka(t,9.5,1,{m:'ok',aL:.4,aR:.4},1);tokuten(850,190,back(pr(t,v_('d18')-.1,v_('d18')+.12)),'58','58');kuro(t,205,250,.56)},
 d19(t){up(t,'d19','kraft',{m:'flat',aL:.2,aR:.2})},
 // ---- 5. 朝と 月 ----
 e0(t){const u=Z('e0');machi(t,u<2.7?0:1,u);if(u>2.7&&u<3.1)fade(.4*(1-pr(u,2.7,3.1)),()=>fill('#fff6d8'))},
 e1(t){cam(700,660,1.35,()=>machi(t,1,9,{m:'worry',aL:2.6,aR:2.6}))},
 e2(t){const u=Z('e2'),a=mix(-1.5,-.6,pr(u,.2,2.4));uchu(t);sunD(250,300,110,0);cube(1080,560,250,.75,-.42,{gl:0,sun:[Math.cos(a+2.36),.15,-Math.sin(a+2.36)]})},
 e3(t){machi(t,1,9,{m:'wow',aL:1.8,aR:1.8},1)},
 e4(t){bg('cream');clerkS(360,380,.72);kiri(1180,640,230,{air:1});c.fillStyle='rgba(14,16,44,.62)';c.beginPath();c.moveTo(944,412);c.lineTo(1416,412);c.lineTo(1416,874);c.lineTo(944,874);c.fill();const q=(t*.9)%1;for(let i=0;i<7;i++){const X=970+i*70;arrow([X,130+q*30],[X,330+q*30],15,'#f2a51f',1,180+i)}sunD(1660,180,80,0);line([[950,408],[1410,408]],20,YE)},
 e5(t){machi(t,1,9,{m:'worry',aL:.4,aR:1.6})},
 e6(t){uchu(t);sunD(250,300,110,0);cube(1080,540,250,.75,-.42,{gl:0,sun:[-.19,.15,-.98]});kuro(t,1650,280,.62);note('朝',900,560,90,{f:DG,tape:0,bg:YE,k:back(pr(t,v_('e6')-.2,v_('e6')))});note('夜中',1270,560,90,{f:DG,tape:0,bg:'#36468a',col:'#fff',k:back(pr(t,v_('e6')+.2,v_('e6')+.45))})},
 e6a(t){machi(t,1,9,{m:'ok',aL:.4,aR:2.3},0,1)},
 e6b(t){const u=Z('e6b');c.save();c.beginPath();c.rect(960,0,960,H);c.clip();c.translate(480,0);yoru(t,u);c.restore();c.save();c.beginPath();c.rect(0,0,960,H);c.clip();c.translate(-220,0);machi(t,1,9,{m:u<2.4?'ok':'worry',aL:.4,aR:2.3},0,1);c.restore();line([[960,-20],[960,1100]],16,'#faf7ee');if((u%.9)<.6&&u<2.5)for(let i=0;i<3;i++){c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.arc(1290,560,60+i*34,-1.0,.2);c.stroke()}},
 e6c(t){up(t,'e6c','kraft',{m:'flat',aL:.2,aR:.2})},
 e7(t){gessyoku(t,pr(Z('e7'),.8,4.6)*.62,{m:Z('e7')>2.6?'wow':'ok'})},
 e8(t){gessyoku(t,.62,{m:'wow',aL:.4,aR:2.4})},
 e9(t){bg('navy');clerkS(360,380,.72);sunD(700,760,80,0);cube(1080,620,130,.02,-.02,{gl:0});for(const e of[-1,1])line([[1220,620+e*116],[1640,620+e*116]],8,'rgba(255,255,255,.35)');c.fillStyle='rgba(4,5,16,.55)';c.fillRect(1212,504,440,232);tuki(1660,560,120);c.save();c.beginPath();c.arc(1660,560,120,0,7);c.clip();c.fillStyle='rgba(20,8,20,.8)';c.fillRect(1430,504,232,232);c.restore()},
 e10(t){sk(t,'e10',{aL:.6,aR:2.6},()=>kake(330,240,130,.62))},
 e11(t){machi(t,1,9,{m:'worry',aL:.4,aR:.4})},
 e12(t){ck(t,'cream')},
 e13(t){const u=Z('e13');gohan(t,u>1.9?1:0,{m:u<1.9?'ok':'wow',aR:u<1.9?1.3+Math.sin(u*7)*.5:1.0});},
 e14(t){cam(780,620,1.3,()=>gohan(t,1,{m:'angry',aL:1.9,aR:1.9}))},
 // ---- 6a. 歩いて行ける宇宙 ----
 x0(t){saka(t,{sc:300},g=>{ieS(g,[[1500,380,2]]);figG(700,g(700)+8,1.15,{m:'worry'})})},
 x1(t){saka(t,{sc:300},g=>{hiko(1180,g(1180)-150,520,-.2);fieldS(1620,250,.75);fig(520,g(520)+8,1.1,{m:'ok',aL:.4,aR:2.2})})},
 x2(t){const u=Z('x2'),up_=pr(u,0,2.7),f=pr(u,3.0,4.6),X=u<3?mix(260,1180,eio(up_)):mix(1180,900,f),Y=u<3?mix(760,250,eio(up_))+(u>1.8?Math.sin(u*40)*6:0):mix(250,1300,f*f);saka(t,{sc:300+u*260,deg:13,sp:pr(u,.8,3)*.62,y:900,tex:'soilD'},g=>{if(u>1.6&&u<4.4)for(let i=0;i<6;i++){const q=(u*2+i/6)%1;fade((1-q)*.75,()=>puff(X-260-q*240,Y-40+q*60,34+q*50,i+20))}hiko(X,Y,500,u<3?-.42:mix(-.42,1.7,eio(cl(f*1.6))))})},
 x3(t){saka(t,{sc:900,deg:13,sp:.12,tex:'soilD',b:g=>hiko(1300,g(1300)-110,520,1.35)},g=>{for(let i=0;i<4;i++)puff(1150+i*110,g(1200)-20-((t*40+i*30)%90),40,i+60);fig(560,g(560)+8,1.1,{m:'flat',aL:.2,aR:.2});fieldS(960,250,.7,{r:.3})})},
 x4(t){bg('cream');clerkS(360,400,.75);kiri(1230,570,270,{f:a=>{const q=.5+.5*Math.sin(t*5);for(let s=0;s<4;s++){c.save();c.rotate(s*Math.PI/2);c.lineWidth=12;c.strokeStyle=`rgba(47,134,204,${.45+.5*q})`;c.beginPath();c.moveTo(-a*.44,-a);c.quadraticCurveTo(0,-a*1.24,a*.44,-a);c.stroke();c.restore()}}});note('空気',1230,190,60,{f:DG,tape:0,k:back(pr(t,v_('x4')+.2,v_('x4')+.45))})},
 x5(t){up(t,'x5','kraft',{m:'worry',aL:.4,aR:.4})},
 x6(t){uchu(t);glow(960,460,700,.35,'150,180,255');clerkS(960,490,1.2)},
 x7(t){sk(t,'x7',{aL:2.5,aR:2.5})},
 x8(t){bg('cream');clerkS(400,400,.8);men(1340,530,340,s=>{const q=eio(pr(t,v_('x8')+.2,v_('x8')+1.6)),a=-.35,p=r=>[Math.cos(a)*r*s,Math.sin(a)*r*s];c.save();c.globalAlpha=.55*q;c.fillStyle='#070a22';c.beginPath();c.rect(-s,-s,s*2,s*2);c.moveTo(s*.5,0);c.arc(0,0,s*.50,0,P2,true);c.fill();c.restore();line([p(.30),p(mix(.30,.50,q))],16,RE);disc(...p(.30),14,'#fff',6);disc(...p(mix(.30,.50,q)),20,RE,7)});cardN(560,745,back(pr(t,v_('x8')+.8,v_('x8')+1.05)),'約700km',{z:110,col:RE});note('歩いて 約1か月',560,880,56,{f:DG,tape:0,k:back(pr(t,v_('x8')+2.0,v_('x8')+2.25))})},
 x9(t){sk(t,'x9',{m:'ok',aL:2.6,aR:1.0})},
 x10(t){const u=Z('x10'),d=Math.max(1,Math.min(29,Math.round(1+pr(u,.6,7.2)*28)));saka(t,{sc:u*300,deg:mix(9,14,u/8),sp:eio(pr(u,1.6,6.8)),tex:u<2.6?'lawn':'soilD'},g=>{if(u<4)ieS(g,[[1500-u*300,340,2]]);for(let i=0;i<7;i++){const x=((i*430-u*300)%2800+2800)%2800-300;iwa(x,g(x)+16,70+hash(i)*70,i)}figG(860,g(860)+8-Math.abs(Math.sin(u*6))*6,1.1,{m:u<4?'ok':'wow',wk:Math.sin(u*6)*.4,lean:.05})});note(d+'日め',320,170,96,{f:DG,tape:0,bg:YE,r:-.03})},
 x11(t){const u=Z('x11');cam(960,mix(560,470,eio(pr(u,0,2.4))),1.08,()=>saka(t,{sc:2400,deg:14,sp:1,tex:'soilD'},g=>{fig(820,g(820)+8,1.1,{back:1,aL:.2,aR:.2});gl(1010,g(1010)-62,72,.4);iwa(925,g(925)+14,80,4)}))},
 x12(t){x11z(t);kuro(t,1480,280,.8)},x13(t){x11z(t)},
 // ---- 6. はしっこ ----
 f0(t){saka(t,{sc:2600,deg:15,sp:1,tex:'soilD'},g=>figG(760,g(760)+8,1.15,{m:'worry',aL:.4}))},
 f1(t){bg('cream');clerkS(360,400,.75);takasa(t,pr(t,v_('f1')+.1,v_('f1')+.9));cardN(560,800,back(pr(t,v_('f1')+.3,v_('f1')+.55)),'約2100km',{z:104,col:RE})},
 f2(t){up2(t,'f2',{m:'worry',aL:.4,aR:1.8})},
 f3(t){bg('cream');clerkS(340,360,.66);const q=eio(pr(t,v_('f3')+.3,v_('f3')+1.7));paper(()=>{c.moveTo(900,860);c.lineTo(1320,860-640*q);c.lineTo(1740,860);c.closePath()},'#9a7650',14);spr('fuji',640,862,16,{id:92,s:0});note('富士山',640,770,48,{f:DG,tape:0});arrow([640,806],[640,842],8,RE,1,200);cardN(1320,690,back(pr(t,v_('f3')+1.5,v_('f3')+1.75)),'約560倍',{z:120,col:RE})},
 f4(t){sk(t,'f4')},
 f4a(t){up2(t,'f4a',{m:'worry',aL:.4,aR:.4})},
 f4b(t){bg('cream');clerkS(380,400,.8);cube(1340,600,220,.785,-.62,{gl:0});const q=back(pr(t,v_('f4b')-.05,v_('f4b')+.2));if(q>0){disc(1340,466,26*q,RE,8);arrow([1500,200],[1375,430],22,RE,q,205)}cardN(540,820,back(pr(t,v_('f4b')+1.0,v_('f4b')+1.25)),'富士山の 約1000倍',{z:66,col:RE})},
 f4c(t){up2(t,'f4c',{m:'flat',aL:.2,aR:.2})},
 f5(t){saka(t,{sc:2600,deg:15,sp:1,tex:'soilD'},g=>{cable(g);gon(1220,g(1220)-160,1.0);fieldS(1680,170,.68);figG(520,g(520)+8,1.05,{m:'ok'})})},
 f6(t){const u=Z('f6'),d=mix(15,34,eio(pr(u,.2,5.2)));rope_(t,u,d,{m:u<3?'ok':'worry'})},
 f7(t){rope_(t,5.6+Z('f7')*.6,34,{m:'worry'},1.25)},
 f8(t){bg('cream');clerkS(380,400,.8);const q=eio(pr(t,v_('f8')+.1,v_('f8')+.9)),a=q*Math.PI/4;line([[900,820],[1700,820]],14,INK);line([[900,820],[900+780*Math.cos(a),820-780*Math.sin(a)]],22,'#8a5a34');c.strokeStyle=RE;c.lineWidth=12;c.beginPath();c.arc(900,820,230,-a,0);c.stroke();cardN(1570,660,back(pr(t,v_('f8')+.7,v_('f8')+.95)),'45度',{z:150,col:RE})},
 f9(t){sk(t,'f9')},
 f10(t){const u=Z('f10');rope_(t,7,36,{m:'wow'},1,()=>{const q=eio(pr(u,0,1.9));fieldS(mix(2300,1560,q),mix(120,300,q),mix(.4,.85,q),{r:Math.sin(t*20)*.05})})},
 f11(t){sk(t,'f11',{aL:2.4,aR:2.4})},
 f12(t){bg('cream');clerkS(360,360,.7);kiri(1270,550,250,{});c.save();c.setLineDash([26,18]);c.lineWidth=8;c.strokeStyle='#2f57a5';c.beginPath();c.arc(1270,550,330,0,7);c.stroke();c.restore();const u=t-v_('f12'),a=mix(-2.6,-.92,cl(u/2.4));fieldS(1270+Math.cos(a)*330,550+Math.sin(a)*330,.26);if(u>2.4)for(let i=0;i<7;i++){const w=i*P2/7;star4(1510+Math.cos(w)*70,300+Math.sin(w)*70,26*back(cl((u-2.4)*5)),YE)}note('高さ 400km',620,820,64,{f:DG,tape:0,k:back(cl(u/.25))})},
 f13(t){rope_(t,7.4,36,{m:'wow'},1,()=>fieldS(1500,320,1.0,{r:-.3}))},
 f14(t){const u=Z('f14'),q=pr(u,.1,1.9);rope_(t,7.4+Math.min(u,1.9)*.2,36,{m:u<1.8?'wow':'ok'},1,()=>{const x=mix(1500,-300,q),y=320-Math.sin(q*Math.PI)*230;if(q<1)fieldS(x,y,mix(1,1.5,Math.sin(q*Math.PI)),{r:-.3+q*.6})});if(u>2.3){const v=u-2.3;yane(t,P=>{const s=mix(430,40,eio(pr(v,.1,2.5))),p=P(s,-1);cableY();gon(p[0]-60,p[1]-70,.42,{in:()=>fig(0,130,.62,{m:'ok'})})});wipe(t,s_('f14')+2.3,'cream',.4)}},
 f15(t){yane(t,()=>{figG(YX,YY+6,.72,{m:'wow',aL:1.6})});for(const e of[-1,1])note('海',YX+e*470,640,64,{f:DG,tape:0,bg:'#cfe6fa',k:back(pr(t,v_('f15')+.3+(e>0?.3:0),v_('f15')+.55+(e>0?.3:0)))})},
 f16(t){cam(960,420,1.7,()=>yane(t,()=>{figG(YX,YY+6,.72,{m:'worry',aL:.4})}))},
 f17(t){bg('cream');clerkS(420,430,.88);at(1320,900,1,()=>{spr('house',0,0,620,{id:93});});arrow([1560,150],[1370,250],22,RE,pr(t,v_('f17')+.1,v_('f17')+.5),210)},
 f18(t){cam(960,420,1.7,()=>yane(t,()=>{const u=Z('f18'),q=eio(pr(u,.3,1.2));fig(YX-112,YY+118,.72,{m:'ok',aL:.3,aR:mix(1.3,2.0,q)});gl(mix(YX-20,YX,q),mix(YY-20,YY-42,q),44,.3)}))},
 f19(t){const u=Z('f19'),r=Math.sin(u*3.4)*.35*(1-pr(u,1.2,3.0));cam(960,420,1.7+.25*eio(u/3.8),()=>yane(t,()=>{fig(YX-112,YY+118,.72,{m:u<2.6?'worry':'ok',aL:.4,aR:.7});gl(YX+r*22,YY-42,44,.3+r)}))},
 f20(t){cam(960,420,1.8,()=>yane(t,()=>{fig(YX-112,YY+118,.72,{m:'ok',aL:2.4,aR:2.4});gl(YX,YY-42,44,.3)}))},
 f21(t){const u=Z('f21'),q=pr(u,.4,2.4),s=q*q*560;cam(mix(960,1010,q),mix(420,520,q),mix(1.8,1.15,eio(pr(u,.5,1.8))),()=>yane(t,P=>{const p=P(s);fig(YX-112,YY+118,.72,{m:u<.6?'ok':'wow',aL:.4,aR:u<.6?.7:2.0});gl(p[0]+30*pr(u,.4,.7),p[1]-40+8*pr(u,.4,.7),44,.3+s/44)}))},
 f22(t){sk(t,'f22',{aL:.6,aR:2.5})},
 f23(t){bg('cream');clerkS(360,380,.72);kiri(1240,560,270,{f:a=>{const q=eio(pr(t,v_('f23')+.1,v_('f23')+1.8)),Y=mix(-a,-a*.22,q);line([[a+42,-a],[a+42,Y]],14,RE);gl(a+42,Y,40,q*9)}});cardN(560,790,back(pr(t,v_('f23')+.1,v_('f23')+.35)),'約20分',{z:130,col:RE})},
 f23a(t){yane(t,()=>fig(YX,YY+6,.72,{m:'worry',aL:.4,aR:.4}))},
 f23b(t){yane(t,()=>{fig(YX,YY+6,.72,{m:'flat',aL:.3,aR:.3});const q=pr(t,v_('f23b'),v_('f23b')+.6);arrow([870,560],[620,810],18,RE,q,211);kuro(t,1530,270,.72)})},
 f24(t){up2(t,'f24',{m:'flat',aL:.1,aR:.1})},
 // ---- 7. まるく ----
 g0(t){sk(t,'g0',{m:'angry',aL:2.5,aR:2.5})},
 g1(t){ck(t,'cream',()=>{cube(1400,560,190,.6,-.42,{gl:0});c.save();c.setLineDash([28,20]);c.lineWidth=11;c.strokeStyle=RE;c.beginPath();c.arc(1400,560,285,0,P2*pr(t,v_('g1')+.7,v_('g1')+1.6));c.stroke();c.restore()},560,460,1.0)},
 g2(t){up2(t,'g2',{m:'wow',aL:.4,aR:.4})},
 g3(t){bg('cream');clerkS(380,420,.8);kiri(1250,560,250,{f:a=>{const q=(t*1.1)%1;for(const[X,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]])arrow([X*a*(1.22-.1*q),Y*a*(1.22-.1*q)],[X*a*(.80-.1*q),Y*a*(.80-.1*q)],24,RE,1,220+X*3+Y)}})},
 g4(t){const u=Z('g4'),q=eio(pr(u,.3,3.1));uchu(t);glow(960,540,700*q,.3,'255,180,110');for(let i=0;i<44;i++){const a=i*2.4,r1=230+hash(i)*760,ro=Math.sqrt((i+.5)/44)*230,r=mix(r1,ro*.9,q),b=a+(1-q)*1.6;at(960+Math.cos(b)*r,540+Math.sin(b)*r,mix(1,1.25,q),()=>disc(0,0,26+hash(i+7)*32,lerpC('#8a7a6c','#c46a34',q*hash(i+2)),7),a+u)}const k=pr(u,2.7,3.3);if(k>0)fade(k,()=>{moonD(960,540,290)})},
 g5(t){up2(t,'g5',{m:'worry',aL:.4,aR:1.9})},
 g6(t){uchu(t);spr('imoP',1230,560,560,{ay:.5,id:95,r:t*.35});kuro(t,430,420,.95)},
 g7(t){sk(t,'g7',{},()=>spr('imoP',330,240,230,{ay:.5,id:95,r:t}))},
 g8(t){uchu(t);spr('imoP',1230,540,520,{ay:.5,id:95,r:v_('g8')*.35+(t-v_('g8'))*.2});kuro(t,430,420,.95)},
 g8a(t){bg('cream');clerkS(360,400,.75);const q=eio(pr(t,v_('g8a')+1.0,v_('g8a')+1.9)),z=pr(t,v_('g8a')+2.0,v_('g8a')+2.4),s=1-.24*Math.sin(z*Math.PI/2);paper(()=>{c.arc(1240,1180,520,Math.PI*1.17,Math.PI*1.83);c.closePath()},'#5f8a3c',14);paper(()=>{c.moveTo(1010,720);c.lineTo(1240,720-330*q*s);c.lineTo(1470,720);c.closePath()},'#9a7650',14);if(z>0)for(const e of[-1,1])arrow([1240+e*180,610],[1240+e*330,680],16,RE,z,230+e);cardN(1240,820,back(pr(t,v_('g8a')+1.9,v_('g8a')+2.15)),'約10km',{z:110,col:RE})},
 g8b(t){up2(t,'g8b',{m:'flat',aL:.3,aR:.3})},
 g8c(t){ck(t,'cream')},
 g9(t){uchu(t);cube(1320,560,220,t*.4,-.42);fieldS(500,440,1.1)},
 g10(t){const u=Z('g10');if(u<3.4){uchu(t);tuki(1640,210,80);if(u<1.0)cube(960,550,mix(250,262,pr(u,.3,.95)),mix(.72,.02,eio(pr(u,.2,.95))),mix(-.42,-.01,eio(pr(u,.2,.95))));else maru(960,550,300,1-eio(pr(u,1.0,2.3)),Math.sin(u*34)*.03*(u<2.3?1:0))}else{const v=u-3.4,x=mix(-140,820,eio(pr(v,.2,3.0)));nohara(t,()=>{fig(x,905-Math.abs(Math.sin(v*7))*(v<3?8:0),1.1,{m:'ok',wk:v<3?Math.sin(v*7)*.42:0,aL:.3,aR:.3})});wipe(t,s_('g10')+3.4,'cream',.4)}},
 g11(t){cam(900,620,1.25,()=>nohara(t,()=>fig(820,905,1.1,{m:'ok',aL:.6,aR:.6})))},
 g12(t){bg('cream');clerkS(360,400,.75);globe(1250,560,240,.4,{gl:0});const q=pr(t,v_('g12')+.4,v_('g12')+1.2);for(let i=0;i<8;i++){const a=i*P2/8-Math.PI/2,p=r=>[1250+Math.cos(a)*r,560+Math.sin(a)*r];if(i%2==0)at(...p(236),.24,()=>doll(0,0,1,{m:'ok',aL:.6,aR:.6}),a+Math.PI/2);else if(q>0)arrow(p(440),p(mix(440,290,q)),16,RE,1,240+i)}},
 g13(t){nohara(t,()=>{fig(820,905,1.1,{m:'ok',aL:.4,aR:.4})})},
 g14(t){ck(t,'cream')},
 // ---- 8. うち ----
 h0(t){heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(480,905,1.15,{m:'flat',aL:.2,aR:.2});if(Z('h0')>1.4)for(let i=0;i<3;i++)pen([[1700+i*46,240+i*12],[1740+i*46,200+i*12]],11,'#fff',1,60+i)},{yo:'#ffc890'})},
 h1(t){const u=Z('h1'),q=out(pr(u,0,.6));heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(480,905,1.15,{m:'wow',aL:.4,aR:.4});gl(mix(1700,960,q),500,80,u);for(let i=0;i<3;i++){const e=(u*1.4+i/3)%1;disc(mix(1700,960,q)-40+i*40,590+e*220,9*(1-e),'#7fc0ea',4)}fieldS(mix(1700,960,q),320,.85)},{yo:'#ffc890'})},
 h2(t){sk(t,'h2',{m:'ok',aL:2.5,aR:2.5})},
 h3(t){const u=Z('h3'),p=pr(u,2.2,4.0),x=u<2.2?1130:mix(1130,752,p*p),fx=u<2.2?mix(560,960,eio(pr(u,0,1.0))):mix(960,900,pr(u,2.2,2.5)),hold=u<1.4;heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});const w=u<1.0?Math.sin(u*8)*.4:0;if(hold){figB(fx,905,1.15,{m:'ok',wk:w})}else fig(mix(fx,430,eio(pr(u,1.6,2.6))),905,1.15,{m:u<2.4?'ok':'worry',aL:.3,aR:.3,wk:u>1.6&&u<2.6?Math.sin(u*9)*.4:0});if(!hold){const f=pr(u,4.0,4.35);gl(u<4?x:mix(752,690,f),u<4?TY-92:mix(TY-92,813,f*f),92,(x-1130)/92+f)}},{yo:'#ffc890'})},
 h4(t){cam(745,620,1.3,()=>heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(430,905,1.15,{m:'flat',aL:.2,aR:.2});gl(690,813,92,1)},{yo:'#ffc890'}))},
 h5(t){heya(t,()=>{tukue();dai(1560,TY,1,{mi:1});fig(430,905,1.15,{m:'worry',aL:.4,aR:.4});gl(690,813,92,1)},{yo:'#ffc890'})},
 h6(t){ticket2(t,s_('h6'),[['地球を',-210,110,INK],['四角に して',-80,96,INK]],'台が あります',TM.stampT||e_('h6')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0'),q=eio(pr(u,.2,.9)),p=pr(u,2.0,3.6),mx=mix(1330,742,p*p),f=pr(u,3.6,3.95);heya(t,()=>{tukue();dai(1560,TY,1,{});gl(1560,mix(330,TY-112-126,q*q),136,.35+Math.sin(u*2)*.0+(u>1?(u-1)*.25:0));if(q>=1&&u<1.6)for(let i=0;i<6;i++)star4(1560+Math.cos(i*1.05)*(170+u*20),500+Math.sin(i*1.05)*170,18*(1-pr(u,1.0,1.6)),YE);fig(480,905,1.15,{m:u<2.4?'ok':'wow',aL:.3,aR:.3});c.save();c.translate(u<3.6?mx:mix(742,700,f),u<3.6?TY-42:mix(TY-42,870,f*f));c.rotate((mx-1330)/46);sh(10,6);c.drawImage(IM.mikan1,-48,-46,96,92);c.restore()},{yo:'#ffc890'})},
 m1(t){sk(t,'m1')},
 m2(t){ck(t,'navy',null,960,480,1.15)},
 m3(t){up(t,'m3','kraft',{m:'flat',aL:.2,aR:.2})},
 fin(t){fini(t)}};
// ---- くり返し使う絵 ----
const HF=0,dyn=()=>0;
const handL=(x,y,k,a)=>{const[h,v]=handR(x,y,k,a);return[2*x-h,v]};
const hint=()=>0;
function up2(t,k,d){uchu(t);cam(960,540,1+.03*len(k),()=>fig(960,1270,2.2,{m:'flat',...d}));rim('soilD',935)}
function hitobito(t,f,d){saka(t,{deg:14,sc:-6200,y:790},g=>{ieS(g,[[1640,330,2]]);for(const[n,x,w,i]of[['bear',1130,300,1],['pengK',1400,170,2]]){spr(n,x,g(x)+10,w,{id:i+80})}for(const x of[1130,1400,640]){c.save();c.setLineDash([24,16]);line([[x,g(x)-(x==1130?330:x==1400?300:560)],[x,g(x)]],7,'rgba(255,255,255,.9)');c.restore()}fig(640,g(640)+8,1.05,{aL:.3,aR:1.7,...d});if(f)f(g)})}
function kiriH(t,q,k){bg('cream');clerkS(360,400,.75);const a=300;kiri(1210,620,a,{air:0,umi:0,f:()=>{const X=q*a*.92,L=Math.hypot(X,a),ux=-X/L,uy=a/L;at(X,-a-(q<.27?20*(1-q*3.7):0),.34,()=>doll(0,0,1,{m:q>.5?'worry':'ok',aL:.5,aR:.5}),-Math.atan2(ux,uy));arrow([X+ux*30,-a+uy*30],[X+ux*250,-a+uy*250],24,'#fff6d8',1,250);line([[X-70,-a],[X+70,-a]],8,RE)}})}
const fune=(t,h)=>spr('boatR',620+Math.sin(t*.5)*20,700-h+26+Math.sin(t*2)*4,150,{id:88});
// わっかの しるし。t があれば 人の点
function menR(x,y,s,q,t){men(x,y,s,()=>{const R=s*.385;c.lineCap='butt';c.lineWidth=s*.105;c.strokeStyle='rgba(255,216,74,.88)';c.beginPath();c.arc(0,0,R,-1.57,-1.57+P2*q);c.stroke();c.lineWidth=4;c.strokeStyle='#fff';for(const e of[-1,1]){c.beginPath();c.arc(0,0,R+e*s*.055,-1.57,-1.57+P2*q);c.stroke()}if(t!==undefined)for(let i=0;i<90;i++){const a=i*P2/90+hash(i)*.05,r=R+(hash(i+9)-.5)*s*.075;c.fillStyle=['#e23b32','#2f57a5','#1b1a22','#fff'][i%4];c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r-Math.abs(Math.sin(t*5+i))*4,s*.016,0,7);c.fill()}})}
// ぎゅうぎゅうの 町
function gyu(t,u,m){saka(t,{deg:9,y:800},g=>{for(let i=0;i<9;i++){const x=90+i*225,k=back(pr(u,.1+i*.09,.35+i*.09));if(k>0)ieS(X=>g(X)-170,[[x,300*k,i]])}for(let i=0;i<8;i++){const x=200+i*225,k=back(pr(u,.7+i*.08,.95+i*.08));if(k>0)ieS(g,[[x,300*k,i+20]])}const L=[['bear',560,250],['inuS',760,190],['pengK',1130,150],['nekoS',1290,160],['bear',1500,250],['pengK',400,140]];L.forEach(([n,x,w],i)=>{const k=back(pr(u,1.4+i*.08,1.65+i*.08));if(k>0)spr(n,x+Math.sin(t*9+i)*4,g(x)+60,w*k,{id:i+70})});fig(960+Math.sin(t*11)*5,g(960)+60,.9,{m:m?'wow':'worry',aL:m?2.7:.1,aR:m?2.7:.1})})}
// かたむいた おふろ
function furoZ(x,y,k,d){at(x,y,k,()=>{c.save();c.rotate(-.22);if(d){}paper(()=>{c.moveTo(-250,-130);c.lineTo(250,-130);c.quadraticCurveTo(240,110,170,120);c.lineTo(-170,120);c.quadraticCurveTo(-240,110,-250,-130);c.closePath()},'#f1f5f7',14);c.fillStyle='#c4d2da';c.beginPath();c.moveTo(-216,-112);c.lineTo(216,-112);c.quadraticCurveTo(206,86,150,94);c.lineTo(-150,94);c.quadraticCurveTo(-206,86,-216,-112);c.fill();c.restore();if(d){c.save();c.save();c.rotate(-.22);c.beginPath();c.moveTo(-216,-112);c.lineTo(-216,-900);c.lineTo(400,-900);c.lineTo(216,-112);c.quadraticCurveTo(206,86,150,94);c.lineTo(-150,94);c.quadraticCurveTo(-206,86,-216,-112);c.restore();c.clip();d();c.restore()}c.save();c.save();c.rotate(-.22);c.beginPath();c.moveTo(-216,-112);c.lineTo(216,-112);c.quadraticCurveTo(206,86,150,94);c.lineTo(-150,94);c.quadraticCurveTo(-206,86,-216,-112);c.restore();c.clip();c.fillStyle='rgba(110,196,226,.86)';c.beginPath();c.moveTo(-300,-85+Math.sin(t2*3)*3);c.lineTo(300,-85-Math.sin(t2*3)*3);c.lineTo(300,300);c.lineTo(-300,300);c.fill();line([[-300,-85],[300,-85]],7,'rgba(255,255,255,.8)');c.restore()})}
function furo(t,u,d={}){fill('#cfe3e6');for(let i=0;i<14;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'rgba(255,255,255,.32)':'rgba(120,170,180,.16)';c.fillRect(i*150-40,j*130-20,144,124)}saka(t,{far:0,deg:12.6,y:860,sky:'skyd',tex:'floorW',b:()=>{fill('#cfe3e6');for(let i=0;i<14;i++)for(let j=0;j<9;j++){c.fillStyle=(i+j)%2?'rgba(255,255,255,.35)':'rgba(120,170,180,.18)';c.fillRect(i*150-40,j*130-20,144,124)}}},g=>{furoZ(960,690,1.7,()=>at(-30,120,1,()=>fig(0,0,.72,{m:u<1.8?'ok':'worry',aL:.4,aR:.4,...d})));for(let i=0;i<4;i++){const q=(t*.4+i/4)%1;fade((1-q)*.5,()=>puff(720+i*150,430-q*160,34+q*20,i+40))}})}
// 板を はさんだ 家
function ieI(g,x,w,q){const y=g(x)-w*.10;if(q>0){const X0=x-w*.5,X1=x+w*.5;fade(1,()=>paper(()=>{c.moveTo(mix(X0-500,X0,q),y);c.lineTo(mix(X1-500,X1,q),y);c.lineTo(mix(X1-500,X1,q),g(X1)+10);c.lineTo(mix(X0-500,X0,q),g(X0)+10);c.closePath()},'#d9a65e',12))}at(x,y+4,1,()=>spr('house',0,0,w,{id:502}),mix(-11*Math.PI/180,0,q))}
// サッカー。h: 0 前半（もしもは 左のゴール）/ 1 後半（右から ける）
function tokuten(x,y,k,a,b){if(k>0)at(x,y,k,()=>{c.save();sh(18,10,.45);c.fillStyle='#16351f';c.fillRect(-370,-110,740,220);c.restore();c.strokeStyle='#faf7ee';c.lineWidth=10;c.strokeRect(-370,-110,740,220);tx('もしも',-220,-62,44,'#fff',{f:DG});tx('シロクマ',220,-62,44,'#fff',{f:DG});tx(a,-220,34,112,YE,{f:DG});tx('たい',0,34,56,'#fff',{f:DG});tx(b,220,34,112,YE,{f:DG})})}
function sakka(t,u,h,d={},stop){saka(t,{deg:12,y:770},g=>{for(const x of[130,960,1790])line([[x,g(x)+30],[x-24,g(x)+190]],9,'rgba(255,255,255,.7)');goal(250,g(250)+8,1.15,1);at(1690,g(1690)+8,1.15,()=>{c.scale(-1,1);goal(0,0,1)});
 const K=h?'bear':0,kx=430;if(!h)fig(kx,g(kx)+8,.95,{m:'worry',aL:1.4+Math.sin(u*9)*.6,aR:1.4-Math.sin(u*9)*.6,...d});else spr('bear',kx,g(kx)+8,290,{id:71,r:Math.sin(u*8)*.05});
 if(!h){spr('bear',1330,g(1330)+8,290,{id:71,fl:0,r:Math.sin(u*6)*.04});spr('pengK',1540,g(1540)+8,150,{id:72})}else fig(1330,g(1330)+8,.95,{m:'ok',aL:.6,aR:.6,wk:Math.sin(u*6)*.3,...d});
 for(let i=0;i<(stop?0:9);i++){const a=.3+i*.55,q=(u-a)/1.15;if(q<0||q>1)continue;const x=mix(1240,150,q*q*.6+q*.4),b=Math.abs(Math.sin(q*9))*50*(1-q);ball1(x,g(x)-38-b,40,x/40)}
 const n=stop?7:Math.min(7,Math.floor(Math.max(0,(u-1.45)/.55)+(u>1.45?1:0)));for(let i=0;i<n;i++)ball1(110+(i%3)*62,g(130)-34-(i/3|0)*58,36,i)})}
// 夜の町 → いっせいに 朝
function machi(t,day,u,d={},all,tel){saka(t,{deg:9,y:800,sky:'skyd'},g=>{const L=[[330,300,1],[1130,330,2],[1560,300,3]];ieS(g,L);if(day)for(const[x,w,i]of L)0;const m=[['niwaT',860,170],['inuS',1370,170],['nekoS',1760,150]];m.forEach(([n,x,w],i)=>{if(!day&&i!=0)return;const j=day&&all?Math.abs(Math.sin(t*7+i))*22:0;spr(n,x,g(x)+22-j,w,{id:i+70})});if(day||1)fig(620,g(620)+20,1.05,{m:day?'wow':'flat',aL:day?.4:.2,aR:day?.4:.2,...d});if(tel){const[a,b]=handR(620,g(620)+20,1.05,d.aR??2.3);phoneS(a-22,b-34,.62,.2);hand(a,b,20)}if(all)m.forEach(([n,x,w],i)=>note(['コケ','ワン','ニャ'][i],x+10,g(x)+22-w*IM[n].height/IM[n].width-54,46,{f:DG,tape:0,k:back(pr(t,v_('e3')+.2+i*.2,v_('e3')+.4+i*.2))}))});if(!day){mul('#26326e',.93);for(let i=0;i<40;i++)star4(hash(i*3)*W,hash(i*3+1)*420,2+hash(i+2)**3*8,'rgba(255,250,235,.9)')}else{glow(300,60,900,.28,'255,236,170')}}
// となりの面の 夜中
function yoru(t,u){saka(t,{deg:9,y:800,far:1},g=>{ieS(g,[[1130,330,4]]);ieS(g,[[640,360,5]])});mul('#2c3a80',.82);for(let i=0;i<40;i++)star4(hash(i*3)*W,hash(i*3+1)*420,2+hash(i+2)**3*8,'rgba(255,250,235,.9)');for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;fade(1-q,()=>tx('Z',700+q*90+i*14,470-q*190,60+i*16,'#fff',{f:DG}))}}
// 四角く かじられた 月
function kake(x,y,R,q){moonD(x,y,R);c.save();c.beginPath();c.arc(x,y,R*1.01,0,7);c.clip();at(x-R*3.05+q*R*3.0,y+R*.18,1,()=>{c.fillStyle='rgba(34,8,14,.88)';c.fillRect(-R*1.55,-R*1.55,R*3.1,R*3.1)},.0);c.restore()}
function gessyoku(t,q,d){saka(t,{deg:9,y:850},g=>{ieS(g,[[1500,300,1]])});mul('#1c2862',.95);for(let i=0;i<60;i++)star4(hash(i*3)*W,hash(i*3+1)*560,2+hash(i+2)**3*8,'rgba(255,250,235,.9)');glow(1080,320,560,.3,'255,240,200');kake(1080,320,190,q);fig(480,GY(480,{deg:9,y:850})+20,1.1,{aL:.3,aR:.3,...d})}
// 夕ごはん
function gohan(t,n,d={}){heya(t,()=>{fig(700,905,1.2,{aL:.6,...d});tuk(860,690,900,215);spr('cake',980,694,170,{id:75});spr('mikan1',1130,694,92,{id:61});spr('mikan1',1222,694,92,{id:62});spr('ramen',800,700,190,{id:76})});if(n){mul('#26326e',.93)}}
// ロープウェイ
const cable=g=>{line([[-60,g(-60)-420],[2000,g(2000)-420]],14,'#faf7ee');line([[-60,g(-60)-420],[2000,g(2000)-420]],7,'#3b4252')};
function rope_(t,u,d,m,z=1,f){cam(960,540,z,()=>saka(t,{deg:d,sc:2600+u*330,sp:1,tex:'soilD',y:900},g=>{const G=x=>g(x)-190;line([[-200,G(-200)-420],[2200,G(2200)-420]],16,'#faf7ee');line([[-200,G(-200)-420],[2200,G(2200)-420]],8,'#3b4252');for(let i=0;i<7;i++){const x=((i*430-u*330)%2800+2800)%2800-300;iwa(x,g(x)+16,80+hash(i)*90,i)}at(880,G(880)-420+262*1.15,1.15,()=>{gon(0,0,1,{in:()=>{fig(-20,150,.66,m);gl(100,24,40,.3)}})},Math.sin(t*2.2)*.03)}));if(f)f()}
const cableY=()=>{line([[YX-620,YY+620-100],[YX,YY-100],[YX+10,YY]],10,'#faf7ee');line([[YX-620,YY+620-100],[YX,YY-100],[YX+10,YY]],5,'#8892a8')};
// 高さの図
function takasa(t,q){kiri(1230,560,270,{f:a=>{c.save();c.setLineDash([22,16]);c.lineWidth=8;c.strokeStyle='#fff';c.beginPath();c.arc(0,0,a*1.02,0,7);c.stroke();c.restore();if(q>0){const k=.7071,p=r=>[r*k*a,-r*k*a];arrow(p(1.03),p(mix(1.03,1.40,q)),20,RE,q,260);disc(...p(1.03),10,RE,5)}}})}
// 丸い地球の 野原
function nohara(t,f){pic('skyd',0,-60,1.03);strip('hillD',-220,560,1.1);rim('lawn',868);spr('house',1560,900,430,{id:501});ball1(1150,850,48,.3);if(f)f()}
function figB(x,y,k,d={}){const[a,b]=handR(x,y,k,1.2);gl(a+20,b-60,92,0);fig(x,y,k,{aL:.3,aR:1.2,...d});hand(a,b,22)}
// おわり: 夜。地球儀は 台の上。四角い みかんを つむ
function fini(t){const u=Z('fin'),n=Math.min(9,Math.floor(Math.max(0,u-.6)/1.15)),q=(u-.6)/1.15-n;cam(mix(1060,960,eio(pr(u,0,9))),mix(600,540,eio(pr(u,0,9))),mix(1.25,1,eio(pr(u,0,9))),()=>heya(t,()=>{tukue();daiG(1560,TY,1,u*.22);const P=[[860,0],[964,0],[1068,0],[1172,0],[912,1],[1016,1],[1120,1],[964,2],[1068,2]];for(let i=0;i<=Math.min(8,n);i++){const[X,l]=P[i],e=i<n?1:cl(q/.45);if(u<.6)break;smi(X,TY-l*98-(1-e*e)*330,98,i)}const top=pr(u,11.6,12.3),r=pr(u,13.0,14.6);if(u>11.6&&u<15.2){const X=mix(1016,700,r*r),Y=r<=0?TY-294-44-(1-top*top)*300:X>960?TY-294-44+(1016-X)*.4:Math.min(864,TY-250+Math.pow((960-X)/260,1.4)*420);c.save();c.translate(X,Y);c.rotate((X-1016)/44);sh(10,6);c.drawImage(IM.mikan1,-48,-46,96,92);c.restore()}else if(u>=15.2){spr('mikan1',700,908,96,{id:61})}
 fig(520,905,1.15,{m:u<11?'ok':u<13?'ok':u<15?'wow':'flat',aL:.3,aR:u<11.2?1.2+Math.abs(Math.sin((u-.6)/1.15*Math.PI))*.7:.5});clerkS(262,250,.44);fieldS(1000,mix(150,190,Math.sin(u)*.5+.5),.42)},{yo:1}));if(u>17.6)dark(pr(u,17.6,19.6))}
function b4z(t,u){saka(t,{sc:-u*950,deg:15,y:800},g=>{for(const[n,x,w,i]of[['mikan1',420,92,1],['boshi',1360,150,2],['ballS',1620,130,3],['cake',1500,150,4],['imoP',160,130,5]])koro(n,x+Math.sin(u*2+i)*40,g,w,t,i);gl(660+Math.sin(u*2)*30,g(660)-74-Math.abs(Math.sin(u*6))*20,78,-u*10);fig(1010,g(1010)+8,1.1,{m:'wow',aL:2.4,aR:2.4,wk:Math.sin(u*17)*.6,lean:-.14})})}
function x11z(t){saka(t,{sc:2400,deg:14,sp:1,tex:'soilD'},g=>{fig(820,g(820)+8,1.1,{m:'ok',aL:.3,aR:.3});gl(1010,g(1010)-62,72,.4);iwa(925,g(925)+14,80,4)})}
