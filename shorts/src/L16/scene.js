// 第16号「1円を 毎日2倍」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',300,560,'a1','#ffe0a0'],['ペンギン店長',1370,540,'a2','#cfe0fa'],['黒井',960,640,'a7','#fbf7ec',.04],['サテ',1420,700,'a11','#cfe0fa']];
const CUT={a0:'i:960:560',a4:'w:cream',a6:'w:kraft',a7:'w:cream',a9:'w:cream',a10:'w:kraft',a11:'w:cream',a17:'w:cream',a18:'w:kraft',b1:'i:1270:300',b2:'w:kraft',b3:'w:cream',b5:'w:cream',b7:'w:kraft',b9:'w:cream',b12:'w:cream',b13:'w:kraft',b14:'w:cream',b16:'w:cream',b17:'w:kraft',b19:'w:kraft',c0:'i:960:560',c1:'w:kraft',c2:'w:cream',c4:'w:kraft',c6:'w:cream',c7:'w:kraft',c8:'w:cream',c9:'w:kraft',c10:'w:cream',c11:'w:kraft',c15:'w:kraft',c16:'w:cream',c17:'w:kraft',c18:'w:cream',c20:'w:kraft',c21:'w:cream',c22:'w:kraft',c23:'w:cream',d1:'i:960:560',d4:'w:cream',d5:'w:kraft',d5a:'w:cream',d6:'w:kraft',d8:'w:cream',d9:'w:kraft',d10:'w:cream',d15:'w:cream',d17:'w:kraft',d18:'w:cream',d19:'w:kraft',d20:'w:cream',d22:'w:kraft',d23:'w:navy',d25:'w:cream',e1:'i:960:560',e4:'w:cream',e6:'w:navy',e8:'w:cream',e10:'w:cream',e11:'w:kraft',e13:'w:cream',e14:'w:cream',f1:'i:960:560',f3:'w:navy',f7:'w:cream',f8:'w:navy',f9:'w:cream',f11:'w:navy',f12:'w:kraft',f14:'w:navy',f16:'w:cream',f18:'w:navy',f19a:'w:kraft',f19b:'w:cream',f20:'w:navy',g1:'i:960:460',g2:'w:kraft',g3:'w:navy',g6:'w:cream',g7:'w:navy',g11:'w:cream',g12:'w:kraft',g13:'w:navy',g18:'w:kraft',g19:'w:cream',h0:'i:960:560',h4:'w:cream',h10:'w:kraft',h11:'w:cream',h12:'w:cream',m0:'i:960:560',m5:'w:kraft',m6:'w:cream'};
const HB=[['#c8622c','#d6763e'],['#2f7f6f','#3b917f'],['#2f6fa8','#3b7fba'],['#b8862c','#c8983e'],['#5a6a86','#687896'],['#2c3a78','#36468a']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['まって います','ふえて います','両替 できません','売り切れの はずです','宇宙へ はこびます','あしたも 2倍'][n-1],b=>{const y=b*24;
 if(n==1){for(let i=0;i<4;i++)koin(1210+i*150,(i%2?600:520)-y*(i%2?1:-.4)-20,86,Math.sin(u*3+i)*.3)}
 if(n==2){fuku(1420,900-y,1.9,Math.sin(u*4)*.05);for(let i=0;i<3;i++){const q=(u*.8+i/3)%1;koin(1420+(i-1)*150*q,520-Math.sin(q*3.1)*220,44,u*5+i,.6)}}
 if(n==3)spr('arai',1430,1345-y*.6,700,{id:81,r:Math.sin(u*4)*.04});
 if(n==4)bou(1420,600-y,1.7,Math.sin(u*3)*.12);
 if(n==5){for(let i=0;i<9;i++){const q=(u*.7+i/9)%1;koin(1420+Math.sin(q*6+i)*150*(1-q),980-q*820,60*(1-q*.6),u*4+i,.5+.5*Math.abs(Math.sin(u*5+i)))}}
 if(n==6)tama(1420,560-y*.5,mix(290,190,(u*.4)%1),{h:.55,a:u*.5})},{bp:[116,132,96,120,138,84][n-1]});
const kao=(t,k,d,f)=>shout(t,d,f);
// 店の 前。もしもの 台詞と 店長
const MX_=1230;
const omise=(t,o={},d={},p={})=>toori(t,{...p,f:()=>{mise(t,MX_,905,1.0,o);if(d)doll(d.x??560,905,1.08,{m:'ok',aL:.3,aR:.3,...d});if(p.f)p.f()}});
// 手の上の お金
const okane=(x,y,k=1,one)=>{koin(x,y,58*k,.1,1,{s:'100'});koin(x+120*k,y+20*k,60*k,-.1,1,{s:'10',gold:1});if(one)koin(x+240*k,y+6*k,50*k,.05)};
// うちの 前。山の ある庭
const niwa=(t,o={})=>toori(t,{...o,g:()=>{spr('house',o.hx??420,892,430,{id:71});if(o.g)o.g()}});
const KEY={
 o0(t){const u=Z('o0'),q=eio(pr(u,.2,1.9));uch(t,20);if(u<2.0){tama(960+jit(3,10*q),520+jit(4,10*q),mix(390,60,Math.pow(q,3)),{h:pr(u,.6,1.7),a:u*1.5})}else kuroana(t,960,520,190*back(pr(u,2.0,2.25)))},
 o1(t){kao(t,'o1',{m:'wow'})},
 o2(t){uch(t,20);kuroana(t,1250,520,230);clerkS(480,440,.95);cardN(1250,880,back(pr(t,v_('o2')+.1,v_('o2')+.32)),'113日目',{z:120,col:RE})},
 o3(t){kao(t,'o3',{m:'angry'},()=>{if(t>v_('o3')+.8)koin(1500,330,120*back(pr(t,v_('o3')+.8,v_('o3')+1)),.2)})},
 ttl(t){const u=Z('ttl');fill('#2f6f62');for(let i=0;i<14;i++){c.save();c.translate(960,540);c.rotate(i*P2/14+t2*.1);c.fillStyle='#3a7d6f';c.beginPath();c.moveTo(0,0);c.lineTo(2300,-250);c.lineTo(2300,250);c.fill();c.restore()}furi(t,Math.floor(4+u*14),{r:44,v:620});[...'1円を'].forEach((q,i)=>at(590+i*370-(i?20:0),340,back(pr(u,.1+i*.12,.35+i*.12)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*10,320,YE,{f:DG,sw:50,st:'#15131c'})},(hash(i+5)-.5)*.12));at(960,700,back(pr(u,1.0,1.25)),()=>{sh(24,12,.5);tx('毎日2倍',0,0,300,'#fff',{f:DG,sw:52,st:'#15131c'})},-.03+Math.sin(u*1.4)*.015)},
 // ---- 1. 1円 たりない ----
 a0(t){const u=Z('a0'),x=mix(-160,560,out(pr(u,.1,3.4))),st=u<3.3;toori(t,{f:()=>{mise(t,MX_,905,1.0,{});if(st)haku(x,905,1.08,{hz:8});else doll(560,905,1.08,{m:'ok',aL:.3,aR:1.9});if(st)poti(x+84,700,.7,Math.sin(t2x*8)*.1);else poti(700,650,.7,.1)}})},
 a1(t){omise(t,{},{aL:2.3,aR:2.3})},
 a2(t){cam(1205,610,1.35,()=>omise(t,{},null))},
 a3(t){const u=Z('a3');bg('cream');c.save();c.translate(0,0);paper(()=>c.roundRect(420,230,1080,620,40),'#8fc4b0',18);c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.roundRect(470,280,980,520,26);c.fill();c.restore();const p=(a,s,g,x,y,r)=>{const q=pr(u,a,a+.35);if(q>0)koin(x,mix(-200,y,q*q)-Math.abs(Math.sin(pr(u,a+.35,a+.7)*Math.PI))*40,r,(1-q)*3+.1,1,{s,gold:g})};p(.3,'100',0,770,540,120);p(1.3,'10',1,1130,550,124)},
 a4(t){face(t,'cream',{m:'flat'},{a:s_('a4')})},
 a5(t){omise(t,{},{m:'worry',aL:.3,aR:.3})},
 a6(t){kao(t,'a6',{m:'angry',aL:.4,aR:2.6})},
 a7(t){omise(t,{px:60},{x:520,m:'ok',aL:.3,aR:.4},{f:()=>clerkS(800,400,.72)})},
 a8(t){omise(t,{px:60},{x:520,m:'ok',aL:2.5,aR:2.5},{f:()=>clerkS(800,400,.72)})},
 a9(t){bg('cream');clerkS(330,360,.7);const u=t-v_('a9');[1,2,4,8].forEach((n,i)=>{const k=back(pr(u,.5+i*.32,.68+i*.32)),X=700+i*340;for(let j=0;j<n;j++)koin(X+(j%2)*84-(n>1?42:0),640-Math.floor(j/2)*104+(n<3?0:n<5?52:156)-20,44*k,.1*j);if(k>0)note((i+1)+'日目',X,880,56,{tape:0,k,f:DG})})},
 a10(t){kao(t,'a10',{m:'ok',aL:2.6,aR:2.6})},
 a11(t){omise(t,{px:60},{x:480,m:'wow',aL:.4,aR:2.0},{f:()=>{const u=Z('a11');fieldS(mix(1900,900,out(pr(u,0,.7))),380,.85)}})},
 a12(t){const u=Z('a12'),q=pr(u,.5,1.3);omise(t,{px:60},{x:480,m:'ok',aL:.4,aR:2.0},{f:()=>{fieldS(900,380,.85);const[a,b]=handR(480,905,1.08,2.0);koin(mix(900,a,q),mix(470,b-30,q*q),44,q*9,q<1?.4+.6*Math.abs(Math.cos(q*12)):1);hand(a,b,20);if(q>=1)for(let i=0;i<8;i++){const w=i*P2/8,r=70+pr(u,1.3,1.9)*70;star4(a+Math.cos(w)*r,b-30+Math.sin(w)*r,18*(1-pr(u,1.4,2.2)),YE)}}})},
 a13(t){omise(t,{px:60,ko:()=>{}},{x:480,m:'ok',aL:.4,aR:2.0},{f:()=>{const[a,b]=handR(480,905,1.08,2.0);koin(a,b-30,44);hand(a,b,20);clerkS(820,400,.72);bou(1150,640,.5,.1)}})},
 a14(t){omise(t,{px:60},{x:480,m:'flat',aL:.4,aR:2.0},{f:()=>{const[a,b]=handR(480,905,1.08,2.0);koin(a,b-30,44);hand(a,b,20);clerkS(820,400,.72);bou(1150,640,.5,.1)}})},
 a15(t){bg('cream');clerkS(500,480,1.0);for(let i=0;i<2;i++)koin(1180+i*260,500,112*back(pr(t,v_('a15')+i*.12,v_('a15')+.2+i*.12)),i*.2-.1)},
 a16(t){face(t,'#f2c25a',{m:'wow',aR:1.4},{a:s_('a16'),z:1.05})},
 a17(t){bg('cream');clerkS(500,480,1.0);for(let i=0;i<4;i++)koin(1180+(i%2)*260,370+(i>>1)*260,112*back(pr(t,v_('a17')+i*.09,v_('a17')+.2+i*.09)),i*.2-.1)},
 a18(t){const u=Z('a18');omise(t,{px:60},{x:480,m:'angry',aL:1.35,aR:u<.35?2.0:mix(2.0,2.4,pr(u,.35,.5))},{f:()=>{const[a,b]=handR(480,905,1.08,2.0),[lx,ly]=handR(480,905,1.08,1.35),X=960-lx,q=pr(u,.4,.95),sq=q>=1?Math.sin(pr(u,.95,1.3)*Math.PI)*.12:0;if(q<1&&q>0)koin(mix(a,X,q),mix(b-30,ly-90,q)-Math.sin(q*Math.PI)*330,44,q*9);poti(X,ly-26,.95+sq,-.08);hand(X,ly+24,22);if(q<=0){koin(a,b-30,44);hand(a,b,20)}}})},
 // ---- 2. かぞえる ----
 b1(t){const n=hiN(t),u=(Z('b1')-.3)%.55/.55;heya(t,{cu:Z('b1')>.3&&n<8||Z('b1')<4.2?pr(u,0,.35):1,g:()=>{tukue(1060,732,760);doll(560,905,1.2,{m:n>3?'ok':'flat',aL:.4+(n%2)*.4,aR:.4+(n%2)*1.6});const N=2**(n-1),h=Math.min(1,pr(u,0,.2)+.0),T=Math.ceil(N/16);if(N<16){poti(1390,664,.72,.06);if(N>1)for(let i=0;i<N;i++)koin(820+(i%8)*66,702-Math.floor(i/8)*16,30*(.8+.2*h),i,.4,{fl:1})}else for(let j=0;j<T;j++)taba(800+j*74,714,32,16,j*7)}})},
 b2(t){kao(t,'b2',{m:'ok'})},
 b3(t){heya(t,{g:()=>{tukue(1060,732,760);for(let j=0;j<8;j++)taba(800+j*74,714,32,16,j*7);clerkS(1640,360,.75)}});cardN(1060,540,back(pr(t,v_('b3')+.6,v_('b3')+.82)),'128円',{z:130,col:RE})},
 b4(t){heya(t,{g:()=>{doll(560,905,1.2,{m:'ok',aL:2.4,aR:2.4});tukue(1060,732,760);for(let j=0;j<8;j++)taba(800+j*74,714,32,16,j*7)}})},
 b5(t){heya(t,{z:[1100,640,1.25],g:()=>{doll(560,905,1.2,{m:'ok',aL:.3,aR:.3});tukue(1060,732,760);for(let j=0;j<8;j++)taba(800+j*74,714,32,16,j*7);clerkS(1500,430,.8)}})},
 b6(t){heya(t,{z:[662,660,1.5],g:()=>{doll(560,905,1.2,{m:'flat',aL:.3,aR:.3});tukue(1060,732,760);for(let j=0;j<8;j++)taba(800+j*74,714,32,16,j*7)}})},
 b7(t){const n=hiN(t),q=pr((Z('b7')-.2)%.42,0,.2),k=mix(.42,1.7,(n-8)/9)*(1+.07*(1-q));heya(t,{cu:q,g:()=>{fuku(1230,905,k,Math.sin(t*8)*.02);doll(560,905,1.2,{m:n>13?'wow':'ok',aL:.4+(n%2)*1.2,aR:.4+(n%2)*1.2})}})},
 b8(t){const u=Z('b8'),j=Math.sin(t*38)*4;heya(t,{g:()=>{doll(850+j*.5,905,1.2,{m:'angry',aL:1.3,aR:1.6,lean:-.16});fuku(1230+j,905-Math.abs(j),1.7,.01*j)}})},
 b9(t){bg('cream');clerkS(430,470,.95);const u=t-v_('b9'),k=back(pr(u,.1,.35));paper(()=>c.roundRect(1010,650,560,60,16),'#5b6472',14);paper(()=>c.rect(1080,710,420,150),'#e8ebf0',14);big_('1g',1290,790,104*Math.max(.01,back(pr(u,1.0,1.2))),RE);koin(1290,mix(200,560,pr(u,0,.3)**2),88*k,.1)},
 b10(t){heya(t,{z:[900,585,1.1],g:()=>{doll(720,905,1.2,{m:'worry',aL:.3,aR:1.7});fuku(1230,905,1.7)}})},
 b11(t){bg('cream');clerkS(430,470,.95);cardN(1230,380,back(pr(t,v_('b11')+.05,v_('b11')+.25)),'17日目',{z:110});cardN(1230,640,back(pr(t,v_('b11')+.9,v_('b11')+1.12)),'6万5536円',{z:150,col:RE})},
 b12(t){face(t,'cream',{m:'flat',aR:.3},{a:s_('b12'),rim:'navy'})},
 b13(t){kao(t,'b13',{m:'angry',aL:2.5,aR:1.2})},
 b14(t){const u=Z('b14'),s=u<2.2?'hi':u<3.8?'yuu':u<5.4?'yoru':'asa',N=Math.min(26,Math.floor(u*4.2));heya(t,{sky:s,cal:0,g:()=>{for(let j=0;j<N;j++)taba(1010+(j%9)*88,880-(j/9|0)*0+(j%2)*14-(j/9|0)*4+(j/9|0)*14,36,7+hash(j)*6,j*5);const w=Math.floor(t*4)%2;doll(700,905,1.2,{m:u>4?'worry':'ok',aL:.5,aR:1.0+w*.35,lean:u>5?.12:.05});const[a,b]=handR(700,905,1.2,1.0+w*.35);koin(a+20,b,26,t*2,.5);tokeiK(960,280,110,8.5+u*3)}})},
 b15(t){heya(t,{sky:'asa',cal:0,z:[760,655,1.45],g:()=>{for(let j=0;j<26;j++)taba(1010+(j%9)*88,880+(j%2)*14+(j/9|0)*10,36,7+hash(j)*6,j*5);doll(700,905,1.2,{m:'worry',aL:.3,aR:1.9,lean:Math.sin(t*1.6)*.09})}})},
 b16(t){bg('cream');clerkS(430,470,.95);tokeiK(1230,390,210,t*2);cardN(1230,760,back(pr(t,v_('b16')+1.0,v_('b16')+1.25)),'約18時間',{z:150,col:RE})},
 b17(t){const u=Z('b17');heya(t,{sky:'asa',g:()=>{for(let j=0;j<26;j++)taba(1010+(j%9)*88,880+(j%2)*14+(j/9|0)*10,36,7+hash(j)*6,j*5);doll(700,905,1.2,{m:'wow',aL:.3,aR:.4});fieldS(mix(2100,1400,out(pr(u,0,.5))),330,.9);fuku(mix(2140,1420,out(pr(u,0,.5))),640,1.0,Math.sin(t*3)*.1)}})},
 b18(t){const u=Z('b18');heya(t,{sky:'asa',g:()=>{const h=eio(pr(u,.4,2.0));doll(700,905,1.2,{m:'wow',aL:1.4+Math.sin(t*20)*.3,aR:1.4-Math.sin(t*20)*.3});yama(1200,960,1500,60+230*h,{id:7,z:.6});fieldS(1420,330,.9);if(u<2.3)dasu(t,1206,600,-1,900,12);fuku(1390,540,1.0,-1.9)}})},
 b19(t){kao(t,'b19',{m:'wow'})},
 // ---- 3. お店ごと ----
 c0(t){const u=Z('c0'),x=mix(2500,1420,out(pr(u,0,1.1))),d=eio(pr(u,1.2,2.6));niwa(t,{f:()=>{if(d>0)yama(1010,915,760*Math.min(1,.3+d),330*d,{id:9,z:.55});danpu(t,x,905,.62,{run:u<1.1?1:0,tumi:d>.8?0:1,r:-d*.10});fieldS(x+110,430,.6);if(d>0&&d<1)furi(t,14,{x0:980,x1:1160,v:1300,r:24,y1:800});doll(720,905,.95,{m:u>1.3?'wow':'ok',aL:u>1.3?1.6:.3,aR:u>1.3?1.6:.3})}});hud(t)},
 c1(t){kao(t,'c1',{m:'ok'})},
 c2(t){niwa(t,{f:()=>{yama(1060,915,800,330,{id:9,z:.55});doll(640,905,.95,{m:'ok',aL:.3,aR:1.5});clerkS(1620,340,.75)}});cardN(1080,470,back(pr(t,v_('c2')+1.5,v_('c2')+1.75)),'約1トン',{z:120,col:RE});hud(t)},
 c3(t){niwa(t,{f:()=>{yama(1060,915,800,330,{id:9,z:.55});doll(1060,600,.95,{m:'ok',aL:.6,aR:2.7})}});hud(t)},
 c4(t){toori(t,{f:()=>{mise(t,1150,905,1.0,{});clerkS(420,400,.8);at(1640,905,1,()=>{line([[0,0],[0,-330]],22,'#8a6238');note(['お店ごと','3000万円'],0,-430,76,{f:DG,tape:0,r:.03,bg:'#ffe36a',col:RE,k:back(pr(t,v_('c4')+.5,v_('c4')+.75))})})}})},
 c5(t){face(t,'cream',{m:'worry',aR:1.2},{a:s_('c5')})},
 c6(t){bg('cream');clerkS(430,470,.95);const k=back(pr(t,v_('c6')-.05,v_('c6')+.15));[21,22,23,24,25,26].forEach((n,i)=>{const X=860+(i%3)*300,Y=360+(i/3|0)*330,on=pr(t,v_('c6')+.1+i*.13,v_('c6')+.2+i*.13);panel(X,Y,240,260,n==26?'#ffd84a':'#fffdf6',()=>{big_(n+'',0,-24,110,n==26?RE:INK);tx('日目',0,78,40,INK,{f:DG})},(hash(i)-.5)*.05);if(i<5&&on>0)pen([[X-86,Y+80],[X-86+172*on,Y+80-160*on]],12,RE,1,1500+i)})},
 c7(t){kao(t,'c7',{m:'wow'})},
 c8(t){const n=hiN(t),u=Z('c8'),k=(n-21)/4,dn=pr(u,4.75,5.2),sk=u>1?3+k*7:0;cam(960+jit(5,sk),540+jit(6,sk),1.02,()=>heya(t,{cal:0,g:()=>{for(let i=0;i<Math.floor(k*6+.2);i++)pen([[560+i*230,740],[540+i*230+40*(hash(i)-.5),820],[590+i*230,912]],9,'#2a180c',1,1510+i);if(dn>0){c.fillStyle='#1a120c';c.beginPath();c.ellipse(1240,880,660,120,0,0,7);c.fill()}c.save();if(dn>0){c.beginPath();c.rect(-200,-300,2400,1180);c.clip()}yama(1240,930+dn*dn*900,560+k*900,170+k*430,{id:9+n,z:.55});c.restore();doll(380,905,1.1,{m:n>23?'wow':'ok',aL:n>23?1.8:.3,aR:n>23?1.8:1.6})}}));hud(t)},
 c9(t){kao(t,'c9',{m:'wow'},()=>{for(let i=0;i<5;i++)puff([180,480,960,1450,1760][i],930-i%2*40,70,i+20)})},
 c10(t){const u=t-v_('c10');fill('#cfe3c8');rim('lawn',850);yama(420,905,640,420,{id:13,z:.55});big_('＝',830,640,150,INK);for(let i=0;i<3;i++){const k=back(pr(u,1.0+i*.22,1.2+i*.22));if(k>0)at(1090+i*300,905,k,()=>spr('zou',0,0,340,{id:91+i}))}clerkS(1000,270,.62);hud(t)},
 c11(t){const x=mix(2500,1150,out(Z('c11')/1.2>1?1:Z('c11')/1.2));toori(t,{f:()=>{danpu(t,x,905,.95,{fl:0});fieldS(x+250,400,.8)}});hud(t)},
 c12(t){const u=Z('c12');toori(t,{f:()=>{for(let i=3;i>=0;i--)danpu(t,1760-u*260+i*620,905,.62,{id:i,run:1});haku(1230-u*260,905,1.0,{fl:1,hz:9})}});hud(t)},
 c13(t){omise(t,{},{x:470,m:'ok',aL:2.4,aR:2.4},{g:()=>yama(150,905,700,520,{id:15,z:.55})});hud(t)},
 c14(t){cam(1205,610,1.35,()=>omise(t,{},null));cardN(420,400,back(pr(t,v_('c14')+.5,v_('c14')+.72)),'20まいまで',{z:110,col:RE})},
 c15(t){kao(t,'c15',{m:'angry'})},
 c16(t){bg('cream');const u=t-v_('c16');clerkS(300,300,.62);panel(1060,470,1180,560,'#8fc4b0',()=>{for(let i=0;i<20;i++)koin(-480+(i%10)*106,-120+(i/10|0)*190,46*back(pr(u,-.2+i*.02,0+i*.02)),i*.4)},.01);const q=pr(u,.0,.4),w=pr(u,1.3,1.9);koin(mix(2000,1500,q)+w*330,mix(620,670,q)-Math.sin(w*3.1)*190+w*w*420,52,w*8);note('20まい',1060,850,72,{f:DG,tape:0,bg:'#ffe36a'});if(w>0&&w<1)star4(1510,670,90*(1-w),RE)},
 c17(t){kao(t,'c17',{m:'angry',aL:.5,aR:2.7})},
 c18(t){const u=Z('c18');ginko(t,{f:()=>{const h=eio(pr(u,.7,2.6));if(h>0)yama(930,712,400+160*h,50+140*h,{id:17,z:.5});const a=2.4,[hx,hy]=handR(430,905,1.2,a);if(u>.75&&u<2.7)dasu(t,hx+240,hy+30,1,660,11);doll(430,905,1.2,{m:'ok',aL:.4,aR:a});fuku(hx+66,hy,1.0,eio(pr(u,.4,.75))*1.75);hand(hx,hy,24)}})},
 c19a(t){ginko(t,{f:()=>{yama(930,712,560,190,{id:17,z:.5});doll(430,905,1.2,{m:'ok',aL:.4,aR:.4});clerkS(1720,430,.62)}});cardN(1010,322,back(pr(t,v_('c19a')+.8,v_('c19a')+1.05)),'500まいで 550円',{z:92,col:RE})},
 c19(t){ginko(t,{f:()=>{yama(930,712,560,190,{id:17,z:.5});doll(430,905,1.2,{m:'ok',aL:.4,aR:.4});clerkS(1720,430,.62)}});cardN(1010,322,back(pr(t,v_('c19')+.8,v_('c19')+1.05)),'手数料 約3690万円',{z:92,col:RE})},
 c20(t){face(t,'kraft',{m:'flat'},{a:s_('c20'),rim:'navy',z:1.08})},
 c21(t){bg('cream');clerkS(270,300,.6);const u=t-v_('c21'),a=eio(pr(u,-.2,.3)),b=eio(pr(u,0,.6));panel(860,860-290*a,300,580*a+2,'#b9c1cf',()=>{c.drawImage(IM.koinT,-400,-300,900,560)});panel(1350,860-318*b,300,636*b+2,'#e2503c',()=>{});note('1円玉',860,140,64,{f:DG,tape:0});note('手数料',1350,90,64,{f:DG,tape:0});note('3355万円',860,790,58,{f:DG,tape:0});note('3690万円',1350,790,58,{f:DG,tape:0,col:RE})},
 c22(t){kao(t,'c22',{m:'wow'})},
 c23(t){ginko(t,{f:()=>{yama(930,712,560,190,{id:17,z:.5});doll(430,905,1.2,{m:'ok',aL:.4,aR:2.6})}})},
 c24(t){ginko(t,{f:()=>{yama(930,712,560,190,{id:17,z:.5});doll(430,905,1.2,{m:t>v_('c24')+1?'flat':'ok',aL:.3,aR:.3});clerkS(1720,430,.62)}})},
 // ---- 4. いらない ----
 d1(t){const u=Z('d1'),h=eio(pr(u,.1,2.8));toori(t,{g:()=>{spr('house',960,892,560,{id:71});yama(960,960,mix(300,2500,h),mix(40,560,h),{id:21,z:.5,p:2.4});},f:()=>{const q=back(pr(u,3.2,3.5));if(q>0)at(960,470,1,()=>{c.save();c.beginPath();c.rect(-300,-500,600,500);c.clip();doll(0,170+(1-q)*300,.95,{m:'wow',aL:1.4,aR:1.4});c.restore()});if(u<2.8)furi(t,18,{r:26,v:1200,y1:760})}});hud(t)},
 d2(t){yamaT(t,{f:()=>uete(960,470,.95,{m:'worry',aL:1.4,aR:1.8+Math.sin(t*5)*.2})})},
 d3(t){yamaT(t,{f:()=>{uete(960,470,.95,{m:t>v_('d3')+1.9?'wow':'flat',aL:.6,aR:.6});clerkS(1500,330,.75)}})},
 d4(t){const u=Z('d4'),x=u*980%2600-300,s=i=>420+(x-(-300))*.17;fill('#a9cfe6');c.drawImage(IM.skyd,-60-u*60,-120,2300,980);cam(960,540,1,()=>{koinP(()=>{c.moveTo(-200,330);c.lineTo(2200,760);c.lineTo(2200,1300);c.lineTo(-200,1300);c.closePath()},{x:-(u*980)%1700,y:-(u*180)%1008,z:.8,top:300,bot:1100});const X=1120+Math.sin(u*2)*120,Y=330+(X+200)*.179-Math.abs(Math.sin(u*3.2))*70;at(X,Y,1,()=>{paper(()=>c.roundRect(-150,-14,310,30,15),'#e2503c',12);doll(0,-6,.95,{m:'ok',aL:2.4,aR:2.4,lean:-.12});},.18);for(let i=0;i<10;i++){const q=(t*2.4+i/10)%1;koin(X-120-q*340,Y-20-Math.sin(q*3.1)*160*hash(i+2)-q*60,20,t*9+i,.6)}},0);spd(t,8,'rgba(255,255,255,.6)',60,700,2200);hud(t)},
 d5(t){kao(t,'d5',{m:'ok'})},
 d5a(t){pool(t,{f:()=>doll(480,600,.95,{m:'ok',aL:2.5,aR:2.5})})},
 d5b(t){const u=Z('d5b'),q=pr(u,.6,1.5),l=u>1.5;pool(t,{sq:l?Math.exp(-(u-1.5)*6)*8:0,f:()=>{if(u<.6)doll(480,600,.95,{m:'ok',aL:2.7+Math.sin(t*9)*.1,aR:2.7});else if(!l){const x=mix(480,1130,q),y=mix(420,700,q*q)-Math.sin(q*Math.PI)*250;at(x,y,1,()=>doll(0,150,.95,{m:'ok',aL:3,aR:3}),mix(0,1.57,q))}else{at(1130,724,1,()=>doll(0,130,.95,{m:'flat',aL:2.9,aR:2.9}),1.57);for(let i=0;i<8;i++){const a=i*P2/8,v=pr(u,1.5,2.0);star4(1130+Math.cos(a)*v*330,690+Math.sin(a)*v*170,36*(1-v),YE)}}}})},
 d5c(t){cam(1130,680,1.3,()=>pool(t,{h0:1,f:()=>at(1130,724,1,()=>doll(0,130,.95,{m:'flat',aL:2.9,aR:2.9}),1.57)}))},
 d6(t){yamaT(t,{f:()=>{uete(760,500,.85,{m:'ok',aL:.4,aR:.4});clerkS(1260,360,.95)}})},
 d7(t){bg('cream');clerkS(270,300,.6);const u=t-v_('d7');tx('いままで 作られた',760,200,54,INK,{f:DG});tx('37日目の おとしだま',1420,200,54,INK,{f:DG});yama(760,900,560*eio(pr(u,-.3,.3)),380*eio(pr(u,-.3,.3)),{id:23,z:.45});yama(1420,900,740*eio(pr(u,.7,1.4)),540*eio(pr(u,.7,1.4)),{id:24,z:.45});note('約442億まい',760,850,56,{f:DG,tape:0,bg:'#fffdf4'});note('約687億まい',1420,850,56,{f:DG,tape:0,bg:'#ffe36a',col:RE,k:back(pr(u,1.4,1.6))})},
 d8(t){yamaT(t,{f:()=>uete(960,470,.95,{m:'worry',aL:.6,aR:1.9})})},
 d9(t){const u=Z('d9'),p=(t*2.6)%1,d=p<.3?p/.3:p<.45?1:1-(p-.45)/.55;fill('#e3dccb');for(let i=0;i<9;i++){c.fillStyle='rgba(120,90,50,.09)';c.fillRect(-20+i*240,0,110,900)}paper(()=>c.rect(-60,730,2100,70),'#5b6472',14);for(let i=0;i<9;i++){const x=((i*260+t*676*0+Math.floor(t*2.6)*260+eio(pr(p,.5,.95))*260)%2340)-160;if(x>1000)koin(x,712,64,0,.32);else paper(()=>c.ellipse(x,712,70,22,0,0,7),'#cfd5de',8)}paper(()=>c.rect(840,40,320,240),'#e2503c',16);big_('1円',1000,160,110,'#fff');paper(()=>c.rect(950,270,100,130+d*200),'#8c93a1',12);paper(()=>c.rect(900,390+d*200,200,90),'#5b6472',14);if(d>.95)for(const e of[-1,1])star4(1000+e*170,690,40,YE);fieldS(400,420,1.0);rim('floorW',905,4)},
 d10(t){yamaT(t,{f:()=>uete(960,470,.95,{m:'angry',aL:.6,aR:.6})})},
 d11(t){yamaT(t,{f:()=>{uete(960,470,.95,{m:'flat',aL:.6,aR:.6});clerkS(1500,330,.75);if(t>v_('d11')+.6)furi(t,9,{x0:100,x1:700,r:26,v:900,y1:700})}})},
 d12(t){cam(960,360,1.6,()=>yamaT(t,{h0:1,f:()=>uete(960,470,.95,{m:'worry',aL:.6,aR:.6})}))},
 d13(t){yamaT(t,{f:()=>{uete(960,470,.95,{m:'flat',aL:.6,aR:.6});clerkS(1500,330,.75)}})},
 d14(t){face(t,'cream',{m:'flat',aL:.2,aR:.2},{a:s_('d14')})},
 d15(t){const x=mix(120,560,out(len('d15')));toori(t,{kn:800,g:()=>mise(t,MX_,806,.88,{pr:'111兆円',pz:56}),f:()=>{if(len('d15')<.9)haku(x,830,1.0,{hz:8});else doll(560,830,1.0,{})}});hud(t)},
 d16(t){mise2(t,{m:'ok'});cardN(500,268,back(pr(t,v_('d16')+.4,v_('d16')+.6)),'111兆円',{z:108,col:RE})},
 d17(t){kao(t,'d17',{m:'wow'})},
 d18(t){bg('cream');clerkS(300,320,.65);const u=t-v_('d18'),a=eio(pr(u,0,1.1)),b=eio(pr(u,1.3,2.2));yama(860,840,mix(160,560,a),mix(80,450,a),{id:27,z:.45});note('お金',860,780,60,{f:DG,tape:0});bou(1430,480,1.25,.05);note([['111円','111万円','111億円','111兆円'][Math.min(3,Math.floor(b*3.99))]],1430,800,mix(56,92,b),{f:DG,tape:0,bg:'#ffe36a',col:RE});if(b>0)arrow([1700,660],[1700,660-380*b],22,RE,1,1540)},
 d19(t){kao(t,'d19',{m:'angry',aL:.6,aR:2.7})},
 d20(t){const u=Z('d20');mise2(t,{m:'ok',aR:1.8},()=>{if(u>.3)furi(t,20,{x0:700,x1:900,v:1500,r:28,y1:760});yama(800,860,560*pr(u,.4,1.8)+60,300*pr(u,.4,2),{id:28,z:.5})})},
 d21(t){mise2(t,{m:'flat'},()=>yama(800,860,620,300,{id:28,z:.5}));cardN(500,268,back(pr(t,v_('d21')-.05,v_('d21')+.15)),'20まいまで',{z:104,col:RE})},
 d22(t){kao(t,'d22',{m:'wow',aL:2.7,aR:2.7})},
 d23(t){uch(t);clerkS(960,480,1.15);hud(t)},
 d24(t){const u=t-v_('d24');uch(t);globe(620,560,250,t*.12,{pin:0});for(let i=0;i<12;i++){const a=i*P2/12+t*.12;doll(620+Math.cos(a)*285,560+Math.sin(a)*285+20,.16,{m:'ok'})}big_('＜',1010,560,150*Math.max(.01,back(pr(u,1.6,1.85))),YE);yama(1440,860,720*back(pr(u,1.5,1.9))+1,600*back(pr(u,1.5,1.9))+1,{id:31,z:.45});kuro(t,1010,250,.5);hud(t)},
 d25(t){mise2(t,{m:'flat',aL:.2,aR:.2},()=>yama(800,860,620,300,{id:28,z:.5}))},
 // ---- 5. うまる ----
 e1(t){const u=Z('e1'),h=eio(pr(u,.3,3.6));fill('#9fd0ec');c.drawImage(IM.skyd,-60-(t-s_('e1'))*4,-120,2300,980);spr('fuji',560,850,1050,{id:101});yama(1330,900,mix(300,1500,h),mix(60,mix(560,700,h),h),{id:33,z:.24,p:1.4,q:1.0,w:16});for(let i=0;i<3;i++)puff(mix(1000,1700,i/2)+Math.sin(t*.5+i)*40,mix(700,430,h)+i*60,50,i+40);strip('hillD',-260,800,1.2);c.save();c.beginPath();c.rect(0,860,W,300);c.clip();c.drawImage(IM.town1,0,200,2200,900,-40,850,2000,420);c.restore();hud(t)},
 e2(t){sora2(t);kuro(t,960,290,.58);cardN(1330,560,back(pr(t,v_('e2')+1.2,v_('e2')+1.45)),'約4800m',{z:92,col:RE});note('3776m',560,740,72,{f:DG,tape:0,bg:'#fffdf4'})},
 e3(t){choj(t,{m:'ok',aL:2.4,aR:2.4})},
 e4(t){const u=Z('e4'),y=u*900;fill('#9fd0ec');c.drawImage(IM.skyd,-60,-120-u*60,2300,1200);koinP(()=>{c.moveTo(-200,100);c.lineTo(2200,1000);c.lineTo(2200,1500);c.lineTo(-200,1500);c.closePath()},{x:-(u*1500)%1700,y:-(u*560)%1008,z:.6,top:200,bot:1300});const X=mix(500,1150,len('e4')),Y=100+(X+200)*.375;at(X,Y-24,1,()=>doll(0,110,.85,{m:'wow',aL:2.6,aR:2.6}),u*9);spd(t,10,'rgba(255,255,255,.6)',60,700,2600);for(let i=0;i<8;i++){const q=(t*2.4+i/8)%1;koin(X-60-q*360,Y-60-Math.sin(q*3.1)*140-q*110,20,t*9+i,.6)}hud(t)},
 e5(t){hira(t,.32,{m:'worry',aL:.4,aR:1.2})},
 e6(t){const u=t-v_('e6');uch(t);const X=980,Y=540;glow(X,Y,700,.3,'200,215,255');globe(X,Y,300,t*.12,{pin:0,gl:0});const q=eio(pr(u,.9,2.4));c.save();c.beginPath();c.arc(X,Y,322,-Math.PI/2,-Math.PI/2+P2*q);c.lineTo(X,Y);c.closePath();c.clip();tama(X,Y,316,{a:t*.12});c.restore();kuro(t,400,500,.75);cardN(1560,600,back(pr(u,2.0,2.25)),'約70cm',{z:120,col:RE});hud(t)},
 e7(t){hira(t,.55,{m:'worry',aL:1.2,aR:1.2})},
 e8(t){bg('cream');const u=t-v_('e8'),h=eio(pr(u,.1,1.0)),k=1.15,H=520*mix(.5,1.17,h);clerkS(300,320,.65);doll(1000,900,k,{m:'worry',aL:.3,aR:.3});yama(1500,905,520,H,{id:37,z:.5,p:7,q:.5});line([[1700,905],[1700,905-H]],10,RE);for(const y of[905,905-H])line([[1670,y],[1730,y]],10,RE);cardN(1500,270,back(pr(u,.5,.75)),'1m40cm',{z:100,col:RE})},
 e9(t){hira(t,.55,{m:'flat',aL:1.2,aR:1.2},{z:1.3})},
 e10(t){const u=Z('e10');hira(t,mix(.55,1.04,eio(pr(u,.3,3.2))),{m:u>1.2?'wow':'worry',aL:mix(1.2,3.0,pr(u,.8,2.4)),aR:mix(1.2,3.0,pr(u,.8,2.4))},{furi:u<3.2})},
 e11(t){hira(t,1.04,{m:'wow',aL:2.9+Math.sin(t*14)*.16,aR:2.9-Math.sin(t*14)*.16},{z:1.35})},
 e12(t){hira(t,1.04,{m:'wow',aL:2.7+Math.sin(t*9)*.3,aR:2.7-Math.sin(t*9)*.3},{})},
 e13(t){hira(t,1.04,{m:'wow',aL:3.0,aR:3.0},{f:()=>clerkS(1420,380,.85)})},
 e14(t){hira(t,1.04,{m:'wow',aL:3.0,aR:3.0},{f:()=>{const x=mix(2300,1470,out(pr(Z('e14'),0,.7)));fieldS(x,360,1.0);suiko(x-240,520)}})},
 e15(t){const u=Z('e15'),q=eio(pr(u,.4,3.6));hira(t,mix(1.04,0,q),{m:u>2.6?'ok':'wow',aL:mix(3,.3,pr(u,1.6,3.4)),aR:mix(3,.3,pr(u,1.6,3.4))},{f:()=>{fieldS(1470,360,1.0);suiko(1230,520);if(u<3.7)for(let i=0;i<40;i++){const w=(u*1.3+hash(i))%1,X0=hash(i+60)*1900,Y0=900;koin(mix(X0,1170,w*w),mix(Y0,560,w),26*(1-w*.5),t*7+i,.6)}for(let i=0;i<14;i++){const w=(u*1.5+i/14)%1;if(u>.7)koin(1700+w*220,320-w*w*420,24,t*8+i,.6)}}})},
 // ---- 6. 宇宙 ----
 f1(t){toori(t,{yu:0,g:()=>spr('house',960,892,470,{id:71}),f:()=>{const u=Z('f1');if(u<1.2)haku(mix(1100,600,u/1.2),905,1.0,{fl:1});else doll(600,905,1.0,{m:'ok',aL:mix(.3,1.6,pr(u,1.3,1.7)),aR:mix(.3,1.6,pr(u,1.3,1.7))})}});hud(t)},
 f2(t){toori(t,{yu:0,g:()=>spr('house',960,892,470,{id:71}),f:()=>doll(600,905,1.0,{m:'flat',aL:.3,aR:.3})});hud(t)},
 f3(t){uch(t);tama(1290,520,290);fieldS(520,480,1.1);hud(t)},
 f4(t){bg('cream');clerkS(280,300,.62);const u=t-v_('f4'),q=eio(pr(u,.3,1.6));panel(780,560,620,600,'#8fcdf0',()=>{c.fillStyle='#7a5636';c.fillRect(-310,-60,620,400);c.drawImage(IM.lawn,-310,-90,620,60);for(let i=0;i<26;i++){const x=-270+(i%7)*90+(i/7|0)%2*40,y=10+(i/7|0)*80;koin(x,y,26,i,1)}});tx('地面の アルミ',780,200,56,INK,{f:DG});arrow([1120,560],[1260,560],20,RE,q,1560);yama(1560,880,mix(200,620,q),mix(100,560,q),{id:41,z:.45})},
 f5(t){face(t,'navy',{m:'ok',aR:1.3},{a:s_('f5')})},
 f6(t){uch(t);tama(1290,520,290);fieldS(520+Math.sin(t*3)*20,480,1.1);for(const[x,y,r,col]of[[1650,200,60,'#c8643a'],[1740,820,80,'#c9a35f']])disc(x,y,r,col,10);for(let i=0;i<10;i++){const q=(t*1.1+i/10)%1;koin(mix(1650,1480,q),mix(230,420,q),16*(1-q*.4),t*8+i,.6);koin(mix(1700,1510,q),mix(790,640,q),16*(1-q*.4),t*8-i,.6)}},
 f7(t){const u=Z('f7'),n=hiN(t),R=mix(34,150,Math.pow((n-82)/5,.7))*(1+.06*(1-pr((u%.7),0,.2)));oka(t,()=>doll(700,912,1.05,{back:1,aL:.3,aR:.3+pr(u,2.6,3.0)*1.9}),{g:()=>{moonD(420,370,110);tama(1330,300,R,{zk:360})}});hud(t)},
 f8(t){oka(t,()=>doll(960,912,1.2,{m:'wow',aL:2.4,aR:2.4}),{g:()=>{moonD(460,300,130);tama(1460,300,150,{zk:360})}})},
 f9(t){const u=t-v_('f9');uch(t);tenbin(t,1100,470,mix(-.12,.2,eio(pr(u,.9,1.5))),(x,y)=>moonD(x,y-110,130),(x,y)=>tama(x,y-120,130,{zk:360}));kuro(t,1100,250,.55);hud(t)},
 f10(t){const u=t-v_('f10');uch(t);tenbin(t,1100,470,mix(-.12,.2,eio(pr(u,1.0,1.6))),(x,y)=>globe(x,y-130,140,t*.2,{pin:0}),(x,y)=>tama(x,y-150,165,{zk:360}));kuro(t,1100,250,.55);hud(t)},
 f11(t){const u=Z('f11'),a=-1.2+u*1.15;uch(t);c.save();c.setLineDash([18,18]);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=5;c.beginPath();c.ellipse(960,540,600,330,0,0,7);c.stroke();c.restore();const X=960+Math.cos(a)*600,Y=540+Math.sin(a)*330,E=()=>globe(X,Y,80,t*.3,{pin:0,who:0});if(Math.sin(a)<0)E();tama(960,540,190,{zk:360});if(Math.sin(a)>=0)E();at(X,Y-78,1,()=>doll(0,6,.24,{m:'wow',aL:2.2,aR:2.2}))},
 f12(t){face(t,'navy',{m:'worry',aL:.3,aR:1.2},{a:s_('f12'),z:1.03})},
 f13(t){uch(t);tama(1300,540,260);clerkS(560,480,1.0)},
 f14(t){const u=Z('f14'),n=hiN(t),q=pr((u%.38),0,.14),b=[230,300,360,400,410,390,350,300,250,205,170,140],i=n-97,R=mix(i?b[i-1]:b[0],b[Math.min(11,i)],q);uch(t);tama(1040,560,R,{h:pr(n,100,109)*.55,zk:420});hud(t)},
 f15(t){oka(t,()=>doll(620,912,1.15,{m:'wow',aL:.5,aR:2.2}),{g:()=>tama(1300,360,140,{h:.55})})},
 f16(t){bg('cream');clerkS(330,360,.75);const u=t-v_('f16'),q=eio(pr(u,.4,1.8)),R=mix(300,190,q);tama(1230,480,R*.93,{h:q*.5});for(let i=0;i<8;i++){const a=i*P2/8+.2,k=405+Math.sin(t*6)*12;arrow([1230+Math.cos(a)*k,480+Math.sin(a)*k],[1230+Math.cos(a)*(R*.93+40),480+Math.sin(a)*(R*.93+40)],15,RE,pr(u,.1+i*.03,.4+i*.03),1570+i*3)}},
 f17(t){oka(t,()=>doll(960,912,1.2,{m:'flat',aL:.3,aR:.3}),{g:()=>tama(1460,330,130,{h:.55})})},
 f18(t){const u=t-v_('f18');uch(t);tenbin(t,1100,470,mix(-.14,.2,eio(pr(u,1.1,1.7))),(x,y)=>taiyo(x,y-138,150,{gl:1.6}),(x,y)=>tama(x,y-50,48,{h:1}));kuro(t,1100,250,.55);hud(t)},
 f19(t){uch(t);globe(1360,560,270,t*.15,{pin:0});tama(840,560,125,{h:1});kuro(t,400,480,.7);hud(t)},
 f19a(t){face(t,'navy',{m:'ok',aL:2.4,aR:2.4},{a:s_('f19a')})},
 f19b(t){bg('cream');clerkS(430,470,.95);const u=t-v_('f19b'),q=pr(u,.2,.7);glow(1290,560,260,.8,'200,220,255');paper(()=>c.roundRect(990,650,600,60,16),'#5b6472',14);paper(()=>{c.moveTo(1080,710);c.lineTo(1500,710);c.lineTo(1520,870);c.lineTo(1060,870);c.closePath()},'#e8ebf0',14);koin(1290,mix(260,592,q*q),58,.1);if(q>=1)big_('約10トン',1290,790,92,RE);if(u>.7&&u<1.3)for(const e of[-1,1])pen([[1290+e*330,640],[1290+e*380,600]],10,RE,1,1580+e)},
 f19c(t){face(t,'cream',{m:'flat',aL:.2,aR:.2},{a:s_('f19c'),rim:'navy'})},
 f20(t){oka(t,()=>doll(960,912,1.2,{m:'worry',aL:.3,aR:.3}),{g:()=>{glow(1460,330,500,.5,'210,225,255');tama(1460,330,70,{h:1})}})},
 f21(t){uch(t);glow(1330,520,700,.5,'210,225,255');tama(1330,520,120,{h:1});clerkS(560,480,1.0);hud(t,112)},
 // ---- 7. 113日目 ----
 g1(t){const u=Z('g1'),k=pr(u,1.6,3.6),bh=u>3.7;uch(t,8);if(!bh){const R=mix(130,150,pr(u,1.6,1.8))*(1-Math.pow(k,4)*.97),s=k*14;tama(960+jit(3,s),500+jit(4,s),R,{h:1,a:t*(.1+k)});for(let i=0;i<10;i++){const a=i*P2/10+t*2,q=(t*1.2+i/10)%1;if(k>.1)line([[960+Math.cos(a)*(620-q*420),500+Math.sin(a)*(620-q*420)],[960+Math.cos(a)*(560-q*420),500+Math.sin(a)*(560-q*420)]],5,`rgba(210,225,255,${k*(1-q)*.8})`)}}else{const q=pr(u,4.6,6.2);if(q>0)fade(q,()=>kuroana(t,960,500,150))}hud(t)},
 g2(t){kao(t,'g2',{m:'wow'})},
 g3(t){uch(t);kuroana(t,1300,520,170);clerkS(540,470,1.0);hud(t)},
 g4(t){uch(t);kuroana(t,1240,480,210);clerkS(440,430,.95);cardN(1240,850,back(pr(t,v_('g4')+1.0,v_('g4')+1.25)),'ブラックホール',{z:120,col:INK});hud(t)},
 g5(t){oka(t,()=>doll(960,912,1.2,{m:'worry',aL:.3,aR:1.9}),{n:'mway',g:()=>kuroana(t,1430,300,90)})},
 g6(t){uch(t);const X=1250,Y=540;kuroana(t,X,Y,210);const u=t-v_('g6');for(let i=0;i<6;i++){const a=i*P2/6+.4,q=(t*.9+i/6)%1,r=q<.5?mix(60,330,q*2):mix(330,60,(q-.5)*2);star4(X+Math.cos(a+q*.8)*r,Y+Math.sin(a+q*.8)*r,q<.5?18:18*(1-(q-.5)*2),'#fff6c8')}clerkS(420,430,.9)},
 g7(t){oka(t,()=>doll(960,912,1.2,{m:'worry',aL:1.2,aR:1.2}),{n:'mway',g:()=>kuroana(t,1430,300,90)})},
 g8(t){uch(t);kuroana(t,1300,520,170);clerkS(540,470,1.0)},
 g9(t){const u=t-v_('g9');oka(t,()=>doll(700,912,1.15,{m:'flat',aL:.3,aR:.3}),{n:'mway',g:()=>kuroana(t,1330,360,130)});const q=pr(u,.5,1.3);if(q>0&&q<1)koin(mix(830,1330,q),mix(640,360,q)-Math.sin(q*3.1)*140,34*(1-q*.8),q*9,.7)},
 g10(t){oka(t,()=>doll(960,912,1.2,{m:'flat',aL:.3,aR:1.7}),{n:'mway',g:()=>kuroana(t,1430,300,90)})},
 g11(t){bg('cream');clerkS(400,420,.85);cardN(1230,440,back(pr(t,v_('g11')+.1,v_('g11')+.35)),'約52溝円',{z:190,col:RE});const s='5192296858534827628530496329220096',n=Math.floor(pr(t,v_('g11')+.5,v_('g11')+2)*s.length);tx(s.slice(0,n)+(n>=s.length?'円':''),1230,680,36,INK,{f:DG})},
 g12(t){kao(t,'g12',{m:'angry',aL:2.6,aR:2.6})},
 g13(t){oka(t,()=>doll(960,912,1.2,{m:'angry',aL:2.4,aR:2.4}),{n:'mway',g:()=>kuroana(t,1430,300,90)})},
 g14(t){uch(t);kuroana(t,1300,520,170);clerkS(540,470,1.0);hud(t)},
 g15(t){const u=Z('g15');uch(t);const k=pr(u,.4,.7);kuroana(t*(1-k*.0),1000,520,170);if(k>0)at(1000,520,back(k),()=>{cardN(0,0,1,'ストップ',{z:150,col:RE,r:-.08})});hud(t)},
 g16(t){oka(t,()=>doll(960,912,1.2,{m:'worry',aL:.4,aR:.4}),{n:'mway',g:()=>kuroana(t,1430,300,90)})},
 g17(t){oka(t,()=>{doll(700,912,1.15,{m:'ok',aL:.3,aR:.3});clerkS(1200,420,.85)},{n:'mway'})},
 g18(t){kao(t,'g18',{m:'angry'})},
 g19(t){bg('cream');clerkS(960,480,1.2)},
 // ---- 8. 1日目の 1円 ----
 h0(t){niwaH(t,()=>{doll(980,905,1.1,{m:'flat',aL:.25,aR:.25,lean:Math.sin(t*.9)*.03})})},
 h1(t){cam(980,645,1.4,()=>niwaH(t,()=>doll(980,905,1.1,{m:'worry',aL:.25,aR:.25})))},
 h2(t){const u=Z('h2'),a=u<1.4?.25+Math.abs(Math.sin(u*7))*.25:mix(.25,2.0,back(pr(u,2.2,2.6)));cam(980,645,mix(1.4,1.25,pr(u,0,1)),()=>niwaH(t,()=>{doll(980,905,1.1,{m:u>2.4?'wow':'flat',aL:.25,aR:a});if(u>2.3){const[x,y]=handR(980,905,1.1,a);poti(x,y-30,.72,.1);hand(x,y,20)}if(u>3.0){const[x,y]=handR(980,905,1.1,a),q=back(pr(u,3.0,3.3));koin(x+20,y-30-130*q,40*q,.1)}}))},
 h3(t){const u=t-s_('h3');cam(980,645,1.25,()=>niwaH(t,()=>{doll(980,905,1.1,{m:'wow',aL:.6,aR:2.0});const[x,y]=handR(980,905,1.1,2.0);poti(x,y-30,.72,.1);hand(x,y,20);glow(x+20,y-160,200,.8,'255,240,170');for(let i=0;i<8;i++){const w=i*P2/8+t,r=84+Math.sin(t*5+i)*12;star4(x+20+Math.cos(w)*r,y-160+Math.sin(w)*r,15,'#fff')}koin(x+20,y-160,44,.1)}))},
 h4(t){const x=mix(-140,560,len('h4'));toori(t,{sp:1,no:2,f:()=>{mise(t,MX_,905,1.0,{});haku(x,905,1.08,{hz:8});koin(x+80,700,26,.1)}})},
 h5(t){omise(t,{},{m:'ok',aR:1.5},{sp:1,no:2})},
 h6(t){omise(t,{},{x:480,m:'ok',aR:.4},{sp:1,no:2,f:()=>clerkS(800,400,.72)})},
 h7(t){const u=t-v_('h7'),p=(a,s,g,x,y,r)=>{const q=pr(u,a,a+.3);if(q>0)koin(x,mix(-200,y,q*q)-Math.abs(Math.sin(pr(u,a+.3,a+.6)*Math.PI))*36,r,(1-q)*3+.1,1,{s,gold:g})};bg('cream');paper(()=>c.roundRect(420,200,1080,660,40),'#8fc4b0',18);c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.roundRect(470,250,980,560,26);c.fill();p(-.1,'100',0,680,530,120);p(.1,'10',1,970,540,124);p(1.15,undefined,0,1240,535,106);if(u>1.5)for(let i=0;i<8;i++){const a=i*P2/8,v=pr(u,1.5,2.1);star4(1240+Math.cos(a)*(110+v*90),535+Math.sin(a)*(110+v*90),30*(1-v),YE)}},
 h8(t){cam(1205,610,1.35,()=>omise(t,{},null,{sp:1,no:2}))},
 h9(t){const u=Z('h9'),q=eio(pr(u,.2,.9)),e=u<1.8?0:u<3.0?.18:.36;omise(t,{},{m:u>1.4&&(u*2.2)%1<.5?'wow':'ok',aL:.3,aR:mix(1.2,2.15,q)},{sp:1,no:2,f:()=>{const[a,b]=handR(560,905,1.08,mix(1.2,2.15,q));bou(mix(1000,a+4,q),mix(660,b-90,q),.62,mix(.2,-.12,q),{e});if(q>=1)hand(a,b,20);if(u>1.7&&u<2.6)for(let i=0;i<5;i++)star4(a+Math.cos(i*1.3)*120,b-170+Math.sin(i*1.3)*90,14*(1-pr(u,1.8,2.6)),'#fff')}})},
 h10(t){kao(t,'h10',{m:'ok',aL:1.9,aR:2.7},()=>{const n=shout.m[TM.id.h10]??0,K=[2.35,2.7,2.25,2.9][n],[a,b]=handR(960,[1220,1300,1190,1330][n],K,2.7);})},
 h11(t){omise(t,{px:60},{x:520,m:'worry',aL:.3,aR:2.1},{sp:1,no:2,f:()=>{const[a,b]=handR(520,905,1.08,2.1);bou(a+4,b-90,.62,-.12,{e:.5});hand(a,b,20);clerkS(990,330,.66)}})},
 h12(t){ticket2(t,s_('h12'),[['1円 たりない',-190,72],['毎日 2倍に して',-90,72]],'1日目に 買えました',TM.stampT??e_('h12')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0'),e=mix(.5,1,pr(u,.3,1.8));tabe(t,e,{m:(u*2.2)%1<.5&&u<1.8?'wow':'ok'})},
 m1(t){const u=t-v_('m1');cam(700,655,mix(1.25,1.5,eio(pr(u,0,.3))),()=>tabe(t,1,{m:'wow'},1));const k=back(pr(u,.3,.55));if(k>0)at(1330,470,k*1.7,()=>{paper(()=>c.roundRect(-190,-42,380,84,34),'#e3bf86',14);tx('あたり',0,4,70,RE,{f:DG})},-.08)},
 m2(t){omise(t,{},{x:520,m:'ok',aL:2.4,aR:2.4},{sp:1,no:2,f:()=>bou(1010,620,.6,-.1)})},
 m3(t){omise(t,{px:60},{x:480,m:'wow',aL:.4,aR:1.4},{sp:1,no:2,f:()=>{fieldS(mix(2100,880,out(pr(Z('m3'),0,.6))),370,.85);bou(1130,640,.5,-.1)}})},
 m4(t){const u=Z('m4'),n=Math.min(6,Math.floor(u/.62)+1),N=2**n;toori(t,{sp:1,no:2,f:()=>{mise(t,MX_,905,1.0,{px:60});for(let i=0;i<Math.min(64,N);i++){const col=i%16,row=i/16|0,a=pr(u,.62*Math.log2(i+1)-.1,.62*Math.log2(i+1)+.1);bou(690+col*72+(row%2)*34,880-row*120+(1-back(a))*-60,.34*Math.max(.01,a),(hash(i)-.5)*.6,{col:['#7fd0f0','#f5a3b5','#b9e08a','#ffd84a'][i%4]})}fieldS(1500,300,.7);doll(440,905,1.08,{m:n>3?'wow':'ok',aL:n>3?1.8:.4,aR:n>3?1.8:2.2})}})},
 m5(t){kao(t,'m5',{m:'wow'})},
 m6(t){toori(t,{sp:1,no:2,f:()=>{mise(t,MX_,905,1.0,{px:60});iceY(1);doll(440,905,1.08,{m:'ok',aL:.4,aR:.4});clerkS(760,350,.72)}})},
 fin(t){const u=Z('fin'),q=eio(pr(u,3.6,5.6));fini(t,u,q)}
};
// 小物
const tokeiK=(x,y,R,h)=>{disc(x,y,R,'#fffdf4',18);for(let i=0;i<12;i++){const a=i*P2/12;line([[x+Math.sin(a)*R*.76,y-Math.cos(a)*R*.76],[x+Math.sin(a)*R*.88,y-Math.cos(a)*R*.88]],R*.06,INK)}line([[x,y],[x+Math.sin(h*P2/12)*R*.5,y-Math.cos(h*P2/12)*R*.5]],R*.1,INK);line([[x,y],[x+Math.sin(h*P2)*R*.74,y-Math.cos(h*P2)*R*.74]],R*.06,RE);disc(x,y,R*.07,INK,0.01)};
const uete=(x,y,k,d)=>at(x,y,1,()=>{c.save();c.beginPath();c.rect(-400,-700,800,700);c.clip();doll(0,150*k,k,d);c.restore()});
function yamaT(t,o={}){toori(t,{g:()=>yama(960,960,2500,560,{id:21,z:.5,p:2.4}),f:o.f});if(!o.h0)hud(t)}
function pool(t,o={}){fill('#a9cfe6');c.drawImage(IM.skyd,-60,-120,2100,980);rim('floorW',560,4);cam(960,540+(o.sq||0),1,()=>{paper(()=>c.roundRect(620,640,1260,330,40),'#2f9fc8',20);koinP(()=>c.roundRect(655,672,1190,266,26),{z:.6,rim:0,top:600,bot:1000});paper(()=>c.rect(330,600,330,34),'#fffdf4',12);for(const X of[380,600])paper(()=>c.rect(X-14,634,28,300),'#c9ced8',10);note('1円玉 プール',1640,556,64,{f:DG,tape:0,bg:'#fffdf4',r:.02});if(o.f)o.f()});}
function mise2(t,d,f){toori(t,{kn:800,g:()=>mise(t,MX_,806,.88,{pr:'111兆円',pz:56}),f:()=>{doll(500,830,1.0,{m:'ok',aL:.3,aR:.3,...d});if(f)f()}});hud(t)}
function sora2(t){fill('#9fd0ec');c.drawImage(IM.skyd,-60-(t-s_('e1'))*4,-120,2300,980);spr('fuji',560,850,1050,{id:101});yama(1330,900,1500,700,{id:33,z:.24,p:1.4,q:1.0,w:16});for(let i=0;i<3;i++)puff(mix(1000,1700,i/2)+Math.sin(t*.5+i)*40,430+i*60,50,i+40);strip('hillD',-260,800,1.2);c.save();c.beginPath();c.rect(0,860,W,300);c.clip();c.drawImage(IM.town1,0,200,2200,900,-40,850,2000,420);c.restore();hud(t)}
function choj(t,d){fill('#7fbfe8');c.drawImage(IM.skyd,-60-(t-s_('e3'))*8,-120,2300,1200);for(let i=0;i<5;i++)puff(((i*460-t*30)%2300+2300)%2300-150,800+(i%2)*90,90,i+50);spr('fuji',330,1010,560,{id:101});yama(1040,1130,1700,560,{id:35,z:.5,p:1.35});doll(1040,590,1.0,d);line([[1240,640],[1240,330]],16,'#faf7ee');line([[1240,640],[1240,330]],9,'#8a6238');paper(()=>{c.moveTo(1240,330);c.lineTo(1500+Math.sin(t*4)*10,350);c.lineTo(1490+Math.sin(t*4+1)*10,470);c.lineTo(1240,450);c.closePath()},RE,10);big_('お年玉',1366,404,58,'#fff');hud(t)}
// 平らに うまった町。h: もしもの 背の どこまで（1 で 頭の上）
function hira(t,h,d,o={}){const Y=900-h*400,G=()=>toori(t,{g:()=>spr('house',430,892,520,{id:71}),f:()=>{doll(900,905,1.05,{m:'ok',aL:.3,aR:.3,...d});if(h>.01)umiK(Y,{z:.62});if(o.furi)furi(t,16,{r:26,v:1100,y1:Y});if(o.f)o.f()}});if(o.z)cam(900,560,o.z,G);else G();if(!o.z)hud(t)}
const suiko=(x,y)=>{line([[x+250,y-60],[x+120,y-20],[x,y+20]],52,'#faf7ee');line([[x+250,y-60],[x+120,y-20],[x,y+20]],36,'#5b6472');paper(()=>{c.moveTo(x+10,y-30);c.lineTo(x-90,y+10);c.lineTo(x-60,y+110);c.lineTo(x+40,y+50);c.closePath()},'#e2503c',12)};
function niwaH(t,f){toori(t,{sp:1,no:1,g:()=>spr('house',420,892,480,{id:71}),f})}
function tabe(t,e,d={},at_=0){omise(t,{},{x:560,aL:.3,aR:2.15,...d},{sp:1,no:2,f:()=>{const[a,b]=handR(560,905,1.08,2.15);bou(a+4,b-90,.62,-.12,{e,at:1});hand(a,b,20)}})}
function iceY(a){for(let i=0;i<64;i++){const col=i%16,row=i/16|0;bou(690+col*72+(row%2)*34,880-row*120,.34,(hash(i)-.5)*.6,{col:['#7fd0f0','#f5a3b5','#b9e08a','#ffd84a'][i%4]})}}
// おわり: ベンチで、みんなで アイス。夜に なって、また「あたり」。そっと かくす
function fini(t,u,q){const hid=eio(pr(u,11.6,12.2)),aR=mix(1.95,.12,hid),e=Math.min(1,.05+u*.115);toori(t,{sp:1,no:9,f:()=>{paper(()=>c.rect(380,740,1160,34),'#c98d4e',12);for(const X of[460,1460])paper(()=>c.rect(X-16,774,32,130),'#a8703c',10);[['bear',560,330],['pengK',1170,230],['nekoT',1400,220]].forEach(([n,x,w],i)=>{spr(n,x,748,w,{id:i+120,r:Math.sin(t*1.8+i)*.02});bou(x+(i==0?150:112),650,.4,.1,{e:Math.min(1,.05+u*.1+i*.03),col:['#f5a3b5','#b9e08a','#ffd84a'][i]})});const[a,b]=handR(850,905,1.08,aR);if(hid>.5)0;doll(850,905,1.08,{m:u<8?((u*1.6)%1<.25?'wow':'ok'):u<9.0?'wow':u<11.4?'flat':'ok',aL:.3,aR,lean:u>10.6&&u<11.6?Math.sin((u-10.6)*6.3)*.07:0});if(hid<.6){bou(a+4,b-74,.5,-.1,{e,at:1});hand(a,b,20)}}});
 if(q>0){mul('#f0a878',.4*Math.sin(q*Math.PI));mul('#5a6cb8',q*.85);fade(pr(u,5.0,6.4),()=>{for(let i=0;i<16;i++)star4(80+hash(i)*1760,40+hash(i+7)*320,7+hash(i+3)*7,'#fff6d8');kuroana(t,1560,190,52)})}
 const k=back(pr(u,8.6,8.85))*(1-pr(u,10.6,10.8));if(k>0)at(420,230,k*1.5,()=>{paper(()=>c.roundRect(-190,-42,380,84,34),'#e3bf86',14);tx('あたり',0,4,70,RE,{f:DG})},-.08)}
