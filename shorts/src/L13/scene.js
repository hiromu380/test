// 第13号「流しそうめんで 地球1周」の時間割。KEY は行の名前 → 絵
const NAMES=[['サテ',620,250,'a1','#cfe0fa'],['もしも',1500,300,'a2','#ffe0a0'],['黒井',330,690,'a5','#fbf7ec',.04]];
const CUT={a0:'i:960:560',a5:'w:cream',a6:'w:kraft',a8:'w:cream',a11:'w:navy',a13:'w:cream',a15:'w:kraft',b1:'i:960:560',b4:'w:kraft',b6:'w:cream',b8:'w:kraft',b9:'w:cream',b12:'w:navy',b14:'w:cream',b15:'w:navy',b17:'w:cream',c0:'i:960:560',c3:'w:cream',c5:'w:kraft',c7:'w:navy',c7b:'w:cream',c8:'w:navy',c9:'w:cream',c12:'w:kraft',c15:'w:cream',c18:'w:navy',c21:'w:cream',d0:'i:960:560',d3:'w:navy',d6:'w:cream',d8:'w:cream',d9b:'w:cream',d10:'w:cream',d11:'w:kraft',d12:'w:cream',d14:'w:kraft',d15:'w:cream',e0:'i:960:560',e1:'w:cream',e2:'w:navy',e5:'w:cream',e6:'w:navy',e9:'w:cream',e10:'w:kraft',e13:'w:cream',e16:'w:navy',e18:'w:cream',e19:'w:navy',e21:'w:cream',f1:'i:960:560',f2:'w:cream',f6:'w:cream',f12:'w:cream',f14:'w:navy',f16:'w:kraft',f20:'w:cream',f21:'w:navy',f22:'w:cream',g0:'i:960:480',g4:'w:cream',g7:'w:navy',g9b:'w:cream',g10:'w:navy',h0:'i:960:560',h2:'w:kraft',h10:'w:cream',h11:'w:kraft',h15:'w:cream',j0:'i:960:560',j1:'w:cream',j9:'w:cream',k3:'w:navy',k5:'w:kraft'};
const HB=[['#7f9a34','#8ea944'],['#1c2450','#28316a'],['#c8862c','#d6983e'],['#46598f','#566ba4'],['#2f7f86','#3a9099'],['#151d44','#212b5c']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['こうじ中','ふた しめます','お届け中','ころがします','なげます','0口です'][n-1],b=>{const y=b*24;
 if(n==1){for(const[x,i]of[[1130,0],[1400,1],[1670,2]])at(x,930,1,()=>{const h=560+i*60-(i==1?y:-y);c.save();c.rotate(-Math.PI/2);c.save();sh(18,12,.4);c.fillStyle='#faf7ee';c.fillRect(-10,-70,h+20,140);c.restore();c.drawImage(IM.takT,0,0,Math.min(1400,h*1.5),205,0,-60,h,120);c.restore()},(i-1)*.06)}
 if(n==2){toi(1000,520-y*.3,1880,690-y*.3,110,{lid:1,f:(P)=>men(P(.2+(u*.3)%0.7)[0],P(0)[1],190,62,{id:2})})}
 if(n==3){todo(t,1430,600-y,1.0,.10+.03*u,'宇宙');}
 if(n==4)tama(1430,560-y,230,{ro:u*5});
 if(n==5){at(1430,620,1,()=>fieldS(-40,60-y,1.5));men(1720,360-y,220,80,{id:4})}
 if(n==6){doll(1430,935-y*.4,1.5,{m:'worry',aL:.3,aR:.3});utu(1620,870-y,1.0)}},{bp:[132,120,100,150,160,92][n-1]});
const kao=(t,k,d,f)=>shout(t,d,f);
// 庭の流しそうめん。p: めんの場所、d: もしも、te: はしの向き
const NW=[150,470,1520,735];
const TOI=()=>{asi(430,600,925,1);asi(1330,770,925,.8);toi(...NW,104,{wt:0})};    // うしろに 見える 竹
function nagasi(t,p,d,o={}){niwa(t,()=>{asi(430,600,925,1);asi(1330,770,925,.8);const D=()=>dollH(o.x??1190,o.y??880,1.2,{m:'ok',aL:.35,aR:1.15,...d},{h:o.h??2.3,w:1,op:o.op});if(!o.fr)D();toi(...NW,104,{v:o.v,wt:o.wt,f:(P,w)=>{if(p!==null&&p<1.02)men(P(p)[0],P(p)[1]-8,190,62,{id:2})}});if(p!==null&&p>=1.02&&p<1.12)men(1560,mix(740,800,(p-1.02)*10),150,60,{id:2});zaru(1610,840,1.0);if(o.zm)men(1610,780,150,50,{id:2,still:1});if(o.fr)D();if(o.sa!==0)fieldS(230,300-(talk('field')?Math.abs(Math.sin(t*14))*18:0),.72);if(o.f)o.f()},o.n)}
// 宇宙の竹の道
function uti(t,o={},f){fuchi(t,o.y??790,{v:o.v,b:o.b,g:o.g});const Y=o.ty??430;asi(520,Y+130,1120,.9);asi(1420,Y+175,1120,.9);const P=toi(-60,Y,1980,Y+90,110,{sc:o.sc,lid:o.lid,wt:o.wt,wl:o.wl,v:o.wv,f:o.f0});if(f)f(P)}
const spd=(t,n,col='rgba(255,255,255,.5)',y0=120,y1=900,v=3600)=>{for(let i=0;i<n;i++){const x=W+300-((hash(i)*2600+t*v*(.7+hash(i+3)*.6))%2700),y=mix(y0,y1,hash(i+30));line([[x,y],[x+160+hash(i)*240,y]],3+hash(i+8)*5,col)}};
const kyo=(t,f)=>{bg('cream');if(f)f()};
const KEY={
 // ---- 先出し ----
 o0(t){const u=Z('o0');yozora(t,()=>{dollH(560,905,1.3,{m:u>1.2?'wow':'ok',back:1,aL:.3,aR:u>1.2?2.5:.5},{h:u>1.2?.5:2.6})},{b:()=>{naga(1780,60,640,520,pr(u,.7,2.5),{k:1.5})}})},
 o1(t){kao(t,'o1',{aL:2.7,aR:2.7})},
 o2(t){yozora(t,()=>{doll(560,905,1.3,{m:'flat',aL:.3,aR:.3});kuro(t,1370,430,.95)})},
 o3(t){kao(t,'o3',{aL:1.6,aR:1.6,m:'wow'})},
 ttl(t){const u=Z('ttl');fill('#2a5fa8');for(let i=0;i<16;i++){c.save();c.translate(960,600);c.rotate(i*P2/16+t2*.07);c.fillStyle='#336ab6';c.beginPath();c.moveTo(0,0);c.lineTo(1700,-150);c.lineTo(1700,150);c.fill();c.restore()}cam(960,540,mix(1.15,1,eio(pr(u,0,1))),()=>wa(t,960,690,250,eio(pr(u,.2,1.6)),{ro:.31,p:(u*.16)%1,mo:{ft:1.2}}));[...'流しそうめん'].forEach((q,i)=>at(360+i*240,170,back(pr(u,.1+i*.07,.3+i*.07)),()=>{c.save();sh(18,10,.45);c.fillStyle=WH;c.fillRect(-112,-108,224,216);c.restore();big_(q,0,8,170,INK)},jit(i+40,.05)));cardN(960,890,back(pr(u,1.3,1.5)),'地球 1周',{z:190,col:RE,r:-.03})},
 // ---- 1. 3秒 ----
 a0(t){const u=len('a0');cam(mix(760,960,eio(u)),mix(600,540,eio(u)),mix(1.25,1,eio(u)),()=>nagasi(t,null,{m:'ok',aR:1.15}))},
 a1(t){nagasi(t,null,{m:'ok'},{f:()=>men(300,mix(300,400,len('a1')),150,56,{id:2})})},
 a2(t){cam(1180,600,1.3,()=>nagasi(t,null,{m:'angry',aL:.6,aR:1.3}))},
 a3(t){const u=Z('a3'),p=mix(.06,1.12,pr(u,.15,2.5)),g=u>2.0;cam(mix(700,1160,eio(pr(u,.1,1.7))),600,1.18,()=>nagasi(t,p,{m:u<1.6?'ok':g?'wow':'angry',aR:g?.75:1.2},{h:g?2.5:2.2,op:g?.02:.2,zm:p>=1.12}))},
 a4(t){cam(1230,620,1.2,()=>nagasi(t,null,{m:'flat',aL:.3,aR:.6},{h:2.7,zm:1,op:.03}))},
 a5(t){kyo(t,()=>{clerkS(330,360,.62);toi(560,560,1640,700,110,{f:P=>{const q=((t-s_('a5'))*.33)%1.2;if(q<1)men(P(q)[0],P(q)[1]-6,170,58,{id:2})}});cardN(940,330,back(pr(t,v_('a5')+.1,v_('a5')+.3)),'3m',{z:130,col:'#1d5f9a'});cardN(1410,330,back(pr(t,v_('a5')+.8,v_('a5')+1.0)),'3秒',{z:160,col:RE})})},
 a6(t){niwa(t,()=>{doll(560,905,1.2,{m:'wow',aL:1.4,aR:1.4});zaru(1160,860,1.2);const g=pr(Z('a6'),.2,1.4);if(g<1)men(1160,mix(790,560,g),150*(1-g*.6),56*(1-g*.4),{id:2,n:6});fieldS(1160,470-Math.abs(Math.sin(t*11))*12,1.05)},{z:1.12,x:-60})},
 a7(t){kao(t,'a7',{aL:1.57,aR:1.57})},
 a8(t){kyo(t,()=>{clerkS(330,360,.62);const u=eio(pr(t,v_('a8'),v_('a8')+1.4));for(let i=0;i<4;i++){const k=1-i*.2;still(()=>toi(560+i*60,820-i*140,mix(560+i*60,1840-i*90,u),860-i*150,74*k,{wt:1}))}cardN(1200,250,back(pr(u,.7,1)),'約4.1km',{z:150,col:RE})})},
 a9(t){niwa(t,()=>doll(900,905,1.3,{m:'ok',aL:.4,aR:2.6}),{z:1.1,x:60})},
 a10(t){kyo(t,()=>{clerkS(480,420,.8);const u=eio(pr(t,v_('a10')-.1,v_('a10')+1.0));tokei(1310,500,290,1+u,u*60)})},
 a11(t){kao(t,'a11',{aL:2.2,aR:2.2})},a12(t){kao(t,'a12',{aL:2.8,aR:2.8})},
 a13(t){kyo(t,()=>{clerkS(960,470,1.05)})},
 a14(t){kyo(t,()=>{doll(430,905,1.25,{m:'ok',aL:.4,aR:mix(1.0,2.2,.5+.5*Math.sin(t*5))});wa(t,1260,500,280,eio(pr(t,v_('a14'),v_('a14')+2.0)))})},
 a15(t){niwa(t,()=>{fieldS(960,430-Math.abs(Math.sin(t*12))*22,1.25);for(const[x,r]of[[560,-.35],[1360,.35]])at(x,700,1,()=>{c.save();c.rotate(-Math.PI/2);c.save();sh(18,12,.4);c.fillStyle='#faf7ee';c.fillRect(-8,-50,420,100);c.restore();c.drawImage(IM.takT,0,0,900,205,0,-42,404,84);c.restore()},r)},{z:1.2})},
 // ---- 2. 坂 ----
 b1(t){c.drawImage(IM.takeF,-120-20*len('b1'),-130,2200,1300);kuro(t,1580,260,.55);cardN(760,470,back(pr(t,v_('b1')+.6,v_('b1')+.85)),'約1000万本',{z:190,col:RE})},
 b2(t){c.drawImage(IM.takeF,-300,-200,2420,1430);rim('lawn',870);doll(960,905,1.3,{m:'worry',aL:.4,aR:2.0})},
 b3(t){c.drawImage(IM.takeF,-120,-130,2200,1300);mul('#ffffff',.01);kuro(t,360,280,.6);const u=eio(pr(t,v_('b3')+.4,v_('b3')+2.2)),h=120+440*u;rim('lawn',890);take(1100,900,h,120);pen([[1290,900],[1290,900-h]],12,RE,1,300);cardN(1530,560,back(pr(u,.85,1)),'約1m',{z:140,col:RE})},
 b4(t){const u=Z('b4'),q=eio(pr(u,.5,3.2));c.drawImage(IM.takeF,-290,-400+260*q,2500,1480);const y=mix(870,1080,q);if(y<1060)rim('lawn',y);const Y=mix(880,650,q);take(960,1160,1160-Y,150);doll(960,Y+20,1.15,{m:u>.8?'wow':'ok',aL:.5+q*1.9,aR:.5+q*1.9})},
 b5(t){kao(t,'b5',{aL:2.8,aR:2.8})},
 b6(t){kyo(t,()=>{clerkS(330,360,.62);const u=eio(pr(t,v_('b6')+.6,v_('b6')+1.3));toi(620,mix(640,470,u),1720,mix(640,790,u),110,{wt:u,f:P=>{if(u>.95){const q=((t-v_('b6')-1.2)*.8)%1.1;if(q<1)men(P(q)[0],P(q)[1]-6,170,58,{id:2})}else men(P(.2)[0],P(.2)[1]-6,170,58,{id:2,v:0})}})})},
 b7(t){kyo(t,()=>{clerkS(330,360,.62);toi(560,600,1640,640,120,{});const a=back(pr(t,v_('b7'),v_('b7')+.25)),b=back(pr(t,v_('b7')+1.3,v_('b7')+1.55));if(a>0){line([[560,470],[1640,470]],9,INK);cardN(1100,350,a,'1m',{z:130})}if(b>0){line([[1700,560],[1700,770]],9,RE);cardN(1700,880,b*.8,'1cm',{z:130,col:RE})}})},
 b8(t){kao(t,'b8',{aL:2.6,aR:.5,m:'ok'})},
 b9(t){kyo(t,()=>{clerkS(330,360,.62);wa(t,1130,510,290,1);cardN(1610,800,back(pr(t,v_('b9')+.9,v_('b9')+1.15)),'4万km',{z:112,col:RE})})},
 b10(t){kyo(t,()=>doll(960,905,1.55,{m:'flat',aL:.3,aR:.3,lean:.05}))},
 b11(t){kyo(t,()=>{clerkS(960,480,1.05)})},
 b12(t){const u=Z('b12'),q=eio(pr(u,.2,5.2)),km=q<.02?0:Math.round(400*Math.pow(q,2.4)),A=Math.pow(q,2.4)*400,g=c.createLinearGradient(0,0,0,H),m=(a,b,v)=>`rgb(${a.map((w,i)=>Math.round(mix(w,b[i],v)))})`,v=cl(A/70);g.addColorStop(0,m([60,140,215],[4,6,18],v));g.addColorStop(1,m([190,225,250],[18,34,84],cl(A/160)));c.fillStyle=g;c.fillRect(0,0,W,H);if(v>.4)fade((v-.4)/.6,()=>{c.save();c.globalCompositeOperation='screen';c.drawImage(IM.starN,0,-60+q*40,W,1100);c.restore()});const y=k=>920+(A-k)/(8+A*.5)*900,Y0=y(0);if(Y0<2300){still(()=>spr('fuji',420,Math.min(Y0,2200),900*(1-.6*cl(A/30)),{b:12}));if(Y0<1100)rim('lawn',Y0)}for(let i=0;i<9;i++){const h=2+i*1.4,Yc=y(h);if(Yc>-200&&Yc<1300)puff(200+hash(i)*1600,Yc,150+hash(i+4)*80,i+500)}
  if(A>120){const s=cl((A-120)/280);still(()=>{at(960,mix(1700,1080,s)+2400,1,()=>{c.beginPath();c.arc(0,0,2400,0,7);c.save();c.shadowColor='rgba(120,190,255,.9)';c.shadowBlur=60;c.fillStyle='#4f8fd8';c.fill();c.restore()})})}
  take(960,1160,1400,mix(150,60,q),0,A*60);if(A>99&&A<190)cardN(1420,760,back(pr(A,99,110)),'ここから 宇宙',{z:96,col:RE});cardN(1420,540,1,km+'km',{z:180,col:'#1d5f9a',r:0});if(q>.985)fieldS(960,mix(-200,230,back(pr(u,5.2,5.6))),.7)},
 b13(t){kao(t,'b13',{aL:2.7,aR:2.7,m:'wow'})},
 b14(t){kyo(t,()=>{clerkS(330,360,.62);const r=-Math.PI/2*eio(pr(t,v_('b14')+1.2,v_('b14')+2.2));at(1040,860,1,()=>{line([[0,0],[700,0]],20,RE);disc(0,0,26,RE,8);disc(700,0,26,RE,8)},r);const e=[1040+Math.cos(r)*700,860+Math.sin(r)*700];note('大阪',1040-(r<-.2?150:0),860-(r<-.2?0:90),76);note('東京',e[0]-(r<-.2?170:0),e[1]-(r<-.2?0:90),76);cardN(1500,mix(660,480,-r/1.57),1,'約400km',{z:120,col:'#1d5f9a'})})},
 b15(t){uti(t,{ty:560},P=>{fieldS(960,340-Math.abs(Math.sin(t*12))*20,.95)})},
 b16(t){niwa(t,()=>doll(960,905,1.35,{m:'worry',aL:.6,aR:2.5,lean:Math.sin(t*2.4)*.05}),{b:TOI})},
 b17(t){kyo(t,()=>{clerkS(480,560,.85);const u=eio(pr(t,v_('b17'),v_('b17')+.6));still(()=>wa(t,1290,1300,700,1,{ie:0,gl:0}));take(1290,620,460*u+20,44);doll(1290,700,.42,{m:'wow',aL:.5,aR:2.7});if(u>.9)fieldS(1290,140,.34)})},
 // ---- 3. 宇宙で 流す ----
 c0(t){uti(t,{ty:590},P=>{fieldS(640,350-Math.abs(Math.sin(t*12))*18,.95);baketu(980,390,.95,-.15)})},
 c1(t){const u=Z('c1'),q=pr(u,.2,.8);uti(t,{ty:590,wt:0},P=>{fieldS(640,350,.95);baketu(980,390,.95,mix(-.15,1.35,eio(q)));if(q>.4){for(let i=0;i<46;i++){const a=((u*1.1+hash(i))%1),x=1080+hash(i+4)*620*a,y=460+a*150-hash(i+8)*a*430;if(hash(i+2)>.45){c.strokeStyle=`rgba(210,235,255,${1-a})`;c.lineWidth=5;c.beginPath();c.arc(x,y,10+hash(i)*26*a,0,7);c.stroke()}else{at(x,y+a*120,1,()=>{c.fillStyle=`rgba(236,248,255,${1-a*.6})`;for(let j=0;j<3;j++){c.save();c.rotate(j*Math.PI/3+i);c.fillRect(-13,-2.5,26,5);c.restore()}})}}for(let i=0;i<4;i++)puff(1120+i*170,500-hash(i)*60,60+30*Math.sin(u*3+i),i+20)}})},
 c2(t){kao(t,'c2',{aL:1.9,aR:1.9,m:'wow'})},
 c3(t){kyo(t,()=>{clerkS(330,360,.62);koppu(1180,860,1.5,t,1)})},
 c4(t){kyo(t,()=>{clerkS(330,360,.62);koppu(1180,860,1.5,t,2)})},
 c5(t){kao(t,'c5',{aL:1.57,aR:1.57})},
 c6(t){kyo(t,()=>{clerkS(960,330,.75);koppu(480,890,1.05,t,1);koppu(1440,890,1.05,t,2)})},
 c7(t){uti(t,{ty:590,lid:pr(t,v_('c7')+.5,v_('c7')+.9),wt:0},P=>fieldS(700,330-Math.abs(Math.sin(t*12))*18,.95))},
 c7a(t){uti(t,{ty:590,lid:1,wt:1,wl:.2},P=>{fieldS(960,320-Math.abs(Math.sin(t*12))*18,1.0)})},
 c7b(t){kyo(t,()=>{clerkS(330,360,.62);const n=Math.floor(100*pr(t,v_('c7b')+.5,v_('c7b')+1.7));for(let i=0;i<n;i++){const x=700+(i%10)*112,y=330+Math.floor(i/10)*56;c.fillStyle='#faf7ee';c.fillRect(x-48,y-22,96,44);c.fillStyle='#4aa4de';c.fillRect(x-43,y-17,86,34);c.fillStyle='rgba(255,255,255,.7)';for(const e of[-8,2,12])c.fillRect(x-40,y+e-3,80,2)}cardN(1200,190,back(pr(t,v_('c7b')+1.6,v_('c7b')+1.8)),'プール 100杯',{z:120,col:'#1d5f9a'})})},
 c7c(t){kao(t,'c7c',{aL:2.0,aR:2.0})},
 c8(t){niwa(t,()=>doll(960,905,1.35,{m:'worry',aL:.4,aR:2.7}),{b:TOI})},
 c9(t){kyo(t,()=>{clerkS(330,360,.62);still(()=>toi(620,560,1700,600,110,{wt:.9}));men(1130,520,230,74,{id:2});const u=back(pr(t,v_('c9')+.4,v_('c9')+.7));if(u>0)arrow([1130,690],[1130,690+150*u],26,RE,1,60);cardN(1530,350,back(pr(t,v_('c9')+1.4,v_('c9')+1.65)),'約9割',{z:150,col:RE})})},
 c10(t){kao(t,'c10',{aL:1.2,aR:1.2,m:'wow'})},
 c11(t){hako(t,.35)},c11a(t){hako(t,1)},
 c12(t){kyo(t,()=>doll(960,905,1.5,{m:'flat',aL:.3,aR:2.2}))},
 c13(t){uti(t,{ty:590,lid:1,f0:P=>men(P(.33)[0],P(0)[1]-6,190,62,{id:2,v:2})},P=>fieldS(700,310-Math.abs(Math.sin(t*12))*18,.95))},
 c14(t){const u=Z('c14'),q=eio(pr(u,1.6,2.8));if(u<2.8)cam(960,mix(560,700,q),mix(1,.8,q),()=>uti(t,{ty:590,lid:1,wv:260,f0:P=>men(P(mix(.33,.95,pr(u,.1,3.4)))[0],P(0)[1]-6,190,62,{id:2})},P=>fieldS(700,310,.95)));else{fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);wa(t,960,540,300,1,{p:.004+.012*pr(u,3,5)})}wipe(t,s_('c14')+2.8,'navy',.42)},
 c15(t){cam(1180,620,1.25,()=>nagasi(t,null,{m:'wow',aR:1.3},{sa:0,wt:0}))},
 c16(t){cam(1180,620,1.25,()=>nagasi(t,null,{m:'wow',aR:1.2},{sa:0,wt:0}));kuro(t,420,300,.66)},
 c17(t){cam(1180,620,1.25,()=>nagasi(t,null,{m:'worry',aR:.9},{sa:0,wt:0,h:2.6}))},
 c18(t){kyo(t,()=>{const u=t-v_('c18');clerkS(400,430,.75);at(1220,500,back(pr(u,0,.2)),()=>{c.save();sh(20,12,.45);c.fillStyle='#fffdf6';c.fillRect(-470,-250,940,500);c.restore();c.fillStyle=RE;c.fillRect(-470,-250,940,96);tx('お届け予定',0,-200,64,'#fff',{f:DG});tx('1年と 3か月後',0,60,136,INK,{f:DG})},-.02)});if(Z('c18')>e_('c18')-s_('c18')+.3){nagasi(t,null,{m:'flat',aR:.4,aL:.2},{sa:0,wt:0,h:2.9});}},
 c20(t){kao(t,'c20',{aL:1.57,aR:1.57})},
 c21(t){kyo(t,()=>clerkS(960,480,1.1))},
 // ---- 4. まつ ----
 d0(t){matu(t,'d',{m:'ok',aR:1.15})},
 d1(t){matu(t,'d',{m:'ok',aR:1.15})},
 d2(t){matu(t,'d',{m:'ok',aR:1.0});todo(t,600,215,back(pr(t,v_('d2')-.1,v_('d2')+.15)),.02,'宇宙',{d:'1日目'})},
 d3(t){matu(t,'n',{m:'flat',aR:.7},()=>{for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;fade(1-q,()=>tx('Z',1330+q*90+i*14,330-q*170,60+i*16,'#fff',{f:DG}))}})},
 d4(t){matu(t,'n',{m:'worry',aR:1.0})},
 d5(t){matu(t,'n',{m:'worry',aR:1.0});todo(t,600,215,back(pr(t,v_('d5')-.1,v_('d5')+.12)),.02,'宇宙',{d:'1日目'})},
 d6(t){matu(t,'r',{m:'flat',aR:1.0,aL:2.2},0,1)},
 d7(t){matu(t,'r',{m:'worry',aR:1.0,aL:2.2},0,1);todo(t,455,215,back(pr(t,s_('d7')+.2,s_('d7')+.4)),.03,'宇宙',{d:'7日目'})},
 d8(t){kyo(t,()=>{clerkS(330,360,.62);const u=eio(pr(t,v_('d8')+.2,v_('d8')+1.4));wa(t,1130,520,300,1,{col:.75*u});cardN(1620,240,back(pr(u,.85,1)),'宇宙',{z:130,col:RE})})},
 d9(t){kao(t,'d9',{aL:2.0,aR:2.0})},
 d9a(t){niwa(t,()=>{const r=-mix(.1,.75,eio(pr(t,v_('d9a')+.3,v_('d9a')+1.2)));at(1330,600,1,()=>toi(-370,0,370,0,90,{v:700}),-r);doll(520,905,1.25,{m:'ok',aL:.4,aR:2.3})})},
 d9b(t){kyo(t,()=>{clerkS(300,340,.56);wa(t,1130,760,120,1);const u=eio(pr(t,v_('d9b')+.9,v_('d9b')+2.0));line([[1130,600],[1130,mix(600,-40,u)]],22,'#7fa03a');arrow([1230,600],[1230,mix(580,120,u)],18,RE,1,61);cardN(1540,330,back(pr(u,.8,1)),'4000km',{z:104,col:RE})})},
 d9c(t){niwa(t,()=>doll(960,905,1.35,{m:'flat',aL:.25,aR:.25}),{b:TOI})},
 d10(t){kyo(t,()=>{clerkS(360,400,.7);const u=pr(t,v_('d10')+.9,v_('d10')+2.8);at(1230,560,1,()=>{shd(0,190,560,.3);utu(0,60,3.0)});men(1230,410,420*(1+.12*u),130*(1+.6*u),{id:2,ft:1+.7*u,v:2});tokei(1650,270,130,10+u/6,u*10)})},
 d11(t){matu(t,'d',{m:'worry',aR:.9})},
 d12(t){kyo(t,()=>{clerkS(480,430,.8);cardN(1290,480,back(pr(t,v_('d12'),v_('d12')+.2)),'1万分',{z:230,col:RE})})},
 d13(t){kao(t,'d13',{aL:2.5,aR:2.5},()=>{for(const x of[330,1590])men(x,480,360,210,{id:x,ft:1.5,v:3})})},
 d14(t){niwa(t,()=>doll(960,905,1.35,{m:'angry',aL:1.6,aR:1.6}),{b:TOI})},
 d15(t){kyo(t,()=>{clerkS(330,360,.62);still(()=>toi(620,600,1700,640,110,{wt:1-pr(t,v_('d15')+.3,v_('d15')+.9)}));const u=back(pr(t,v_('d15')+.4,v_('d15')+.65));if(u>0)at(1160,560,u,()=>{pen([[-150,-130],[150,130]],30,RE,1,9);pen([[150,-130],[-150,130]],30,RE,1,10)});cardN(1160,300,1,'水',{z:150,col:'#1d5f9a'})})},
 d16(t){kao(t,'d16',{aL:.4,aR:2.8,m:'ok'})},
 // ---- 5. ころがす ----
 e0(t){uti(t,{ty:640,wt:0},P=>{fieldS(660,350-Math.abs(Math.sin(t*12))*16,.95);tama(1130,420,170*back(pr(t,v_('e0')+.1,v_('e0')+.5)),{ro:.2})})},
 e1(t){kyo(t,()=>{clerkS(330,360,.62);tama(1160,520,230,{ro:.2});const u=t-v_('e1');for(let i=0;i<16;i++){const a=i*P2/16+hash(i),q=((u*.7+hash(i+3))%1);if(u>.2)fade(1-q,()=>at(1160+Math.cos(a)*(250+q*230),520+Math.sin(a)*(250+q*170),1,()=>{c.fillStyle='#5aa9e0';c.beginPath();c.moveTo(0,-24);c.quadraticCurveTo(20,6,0,18);c.quadraticCurveTo(-20,6,0,-24);c.fill()}))}})},
 e2(t){const u=Z('e2');uti(t,{ty:640,wt:0},P=>{fieldS(420,370-Math.abs(Math.sin(t*12))*16,.95);tama(760,P(.4)[1]-120,130,{ro:.2+Math.sin(t*8)*.06})})},
 e3(t){const u=Z('e3'),d=60*u*u*4.2,x=mix(500,1000,eio(pr(u,0,2)));uti(t,{ty:640,wt:0,sc:d*3.2,v:.012+.02*u},P=>{const y=P((x+60)/2040)[1]-130;spd(t,Math.floor(u*7),'rgba(255,255,255,.55)',300,760,1200+u*800);tama(x,y,140,{ro:u*u*3.2})})},
 e4(t){kao(t,'e4',{aL:1.4,aR:1.4,m:'wow'})},
 e5(t){kyo(t,()=>{clerkS(330,360,.62);still(()=>toi(560,700,1840,790,100,{wt:0}));const u=pr(t,v_('e5')+.2,v_('e5')+2.6),q=u*u;for(let i=0;i<5;i++){const v=(i/4)**2;if(q>=v-.01)fade(.35+.13*i,()=>tama(mix(620,1720,v),600+90*v,80,{ro:v*9}))}arrow([700,430],[mix(760,1700,q),mix(434,505,q)],26,RE,1,60)})},
 e6(t){const u=len('e6');fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);const p=.02+.73*u**1.8;wa(t,760,540,300,1);const[X,Y]=WA(760,540,300,p);tama(X,Y,42,{ro:t*20});cardN(1560,420,1,(Math.max(1,Math.round(9*Math.sqrt(p/.75))))+'時間',{z:170,r:0});cardN(1580,680,1,Math.round(p*40000/100)*100+'km',{z:96,col:'#1d5f9a',r:0})},
 e7(t){fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);wa(t,760,540,300,1,{col:.75});const[X,Y]=WA(760,540,300,.75);tama(X,Y,42,{ro:t*20});kuro(t,220,220,.5);cardN(1480,500,back(pr(t,v_('e7')+.5,v_('e7')+.75)),'約9時間',{z:180,col:RE})},
 e8(t){kao(t,'e8',{aL:2.8,aR:2.8,m:'ok'})},
 e9(t){kyo(t,()=>{clerkS(300,320,.52);const x=mix(2500,1250,eio(pr(t,v_('e9')-.3,v_('e9')+1.0)));still(()=>spr('trainS',640,890,1500,{b:14}));spd(t,8,'rgba(60,70,90,.25)',330,860,2600);tama(mix(500,1650,(t*1.6)%1),380,90,{ro:t*20});cardN(1420,560,back(pr(t,v_('e9')+1.4,v_('e9')+1.65)),'×約20',{z:170,col:RE})})},
 e10(t){niwa(t,()=>dollH(960,905,1.35,{m:'worry',aL:.4,aR:1.5},{h:.9,op:.16+.1*Math.sin(t*6)}),{s:'e',b:TOI})},
 e12(t){const u=Z('e12'),i=Math.min(3,Math.floor(u/1.2)),f=(u%1.2)/1.2,hit=f>.38&&f<.6,X=mix(2150,-250,f),Y=560-90*Math.sin(f*Math.PI);niwa(t,()=>{dollH(960,905,1.35,{m:hit?'angry':f>.6?'wow':'ok',aL:.6,aR:hit?1.75:1.35},{h:hit?1.5:.6,op:hit?.01:.22});if(i<3){for(const e of[1,2])fade(.25/e,()=>tama(X+e*90,Y+e*3,62,{ro:-t*20}));tama(X,Y,62,{ro:-t*20});if(f>.5&&f<.8)note('スカッ',700,300,90,{k:back(pr(f,.5,.58)),r:-.08})}else steam(960,330,.7,t)},{s:'e',b:TOI})},
 e13(t){kyo(t,()=>{clerkS(330,360,.62);const u=pr(t,v_('e13')+.8,v_('e13')+1.0);wa(t,1130,520,300,1,{col:.75});const[X,Y]=WA(1130,520,300,.75);if(u>0){at(X-60,Y+20,back(u),()=>{pira(0,40,190);pira(100,40,120)});note('エジプト',X-40,Y+140,70,{k:back(u)})}})},
 e14(t){niwa(t,()=>doll(960,905,1.35,{m:'worry',aL:.4,aR:.9}),{s:'e',b:TOI})},
 e15(t){kyo(t,()=>{clerkS(960,480,1.05)})},
 e16(t){const u=Z('e16'),q=eio(pr(u,.4,3.2)),bn=pr(u,1.0,3.4);sora(q);still(()=>{pira(500,mix(1500,960,q),520);pira(900,mix(1500,960,q),340)});c.save();c.globalAlpha=1;c.drawImage(IM.sabE,0,560,2200,740,-140,mix(1500,900,q),2200,600);c.restore();still(()=>toi(-60,690,1980,760,110,{wt:0,sc:mix(9000,12000,pr(u,0,4.4))+0}));const x=mix(1100,980,q),y=570;spd(t,Math.round(14*(1-bn*.7)),'rgba(255,255,255,.5)',330,720,3200*(1-bn*.6));if(bn>0){glow(x+70,y,360,.75*bn,'255,120,40');for(let i=0;i<9;i++){const a=(t*3+i/9)%1;fade((1-a)*bn,()=>{c.fillStyle=['#ff8a30','#ffd060','#ff5a28'][i%3];c.beginPath();c.arc(x+90-a*420,y-80+hash(i)*160,28*(1-a)+6,0,7);c.fill()})}}tama(x,y,140,{ro:t*14*(1-bn*.6),bn})},
 e17(t){kao(t,'e17',{aL:2.6,aR:2.6,m:'wow'},()=>{for(const x of[330,1590])tama(x,470,150,{bn:1,ro:.4});steam(330,300,.9,t);steam(1590,300,.9,t,3)})},
 e18(t){kyo(t,()=>{clerkS(330,360,.62);toas(1180,860,1.5,back(pr(t,v_('e18')+.5,v_('e18')+.8)),t)})},
 e19(t){const u=Z('e19');sora(1);c.drawImage(IM.sabE,0,560,2200,740,-140,900,2200,600);still(()=>toi(-60,690,1980,760,110,{wt:0}));fieldS(960,400-Math.abs(Math.sin(t*11))*14,1.05);const n=Math.floor(u/.4);if(n<4)at(1240,520,1,()=>{c.save();c.beginPath();c.rect(-200+n*60,-200,500,400);c.clip();tama(0,0,110,{bn:1});c.restore()});for(let i=0;i<8;i++){const a=(u*1.8+hash(i))%1;fade(1-a,()=>{c.fillStyle='#8a4a1c';c.beginPath();c.arc(1130+(hash(i+2)-.5)*220*a,520+a*180,7,0,7);c.fill()})}},
 e20(t){kao(t,'e20',{aL:1.8,aR:2.8})},
 e21(t){fill('#e9dcc0');bg('cream');kuchi(t,2,0,1);kuro(t,960,190,.4)},
 // ---- 6. なげる ----
 f1(t){niwa(t,()=>{dollH(960,905,1.35,{m:'angry',aL:1.5,aR:2.2},{h:.4})},{b:TOI})},
 f2(t){kyo(t,()=>{clerkS(330,360,.62);still(()=>toi(620,600,1700,640,120,{wt:0}));const u=back(pr(t,v_('f2')+.4,v_('f2')+.65));if(u>0)at(1160,610,u,()=>{pen([[-210,-190],[210,190]],36,RE,1,9);pen([[210,-190],[-210,190]],36,RE,1,10)})})},
 f3(t){niwa(t,()=>doll(960,905,1.4,{m:'wow',aL:.4,aR:.4}),{b:TOI})},
 f4(t){kyo(t,()=>clerkS(960,480,1.1))},
 f5(t){kao(t,'f5',{aL:1.8,aR:1.8,m:'wow'})},
 f6(t){kyo(t,()=>{clerkS(330,340,.6);kido(t,1160,670,215,2,pr(t,v_('f6')+1.4,v_('f6')+3.4));cardN(1160,190,back(pr(t,v_('f6')+.4,v_('f6')+.65)),'秒速 約8km',{z:130,col:RE})})},
 f7(t){niwa(t,()=>doll(960,905,1.4,{m:'worry',aL:.4,aR:2.3}),{b:TOI})},
 f8(t){kyo(t,()=>{clerkS(300,330,.55);const u=t-v_('f8');kido(t,1160,560,280,u<1.0?0:u<2.1?1:2,u<1.0?pr(u,.05,.9):u<2.1?pr(u,1.05,2.0):pr(u,2.2,4.6))})},
 f10(t){const u=len('f10');fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);kido(t,960,560,300,3,u)},
 f11(t){niwa(t,()=>doll(960,905,1.4,{m:'worry',aL:.4,aR:mix(1.2,2.4,.5+.5*Math.sin(t*5))}),{b:TOI})},
 f12(t){kyo(t,()=>{clerkS(330,340,.6);kido(t,1100,540,270,3,(t*.3)%1);cardN(1610,250,back(pr(t,v_('f12')+.6,v_('f12')+.85)),'約90分',{z:112,col:RE})})},
 f13(t){kao(t,'f13',{aL:2.8,aR:2.8,m:'ok'})},
 f14(t){fuchi(t,820);const q=Math.sin(t*16)*.05;at(900,470,1,()=>fieldS(0,0,1.25),-.22+q);men(1370,360+Math.sin(t*16)*10,200,72,{id:4})},
 f15(t){const u=Z('f15'),p=pr(u,.15,.6),y0=mix(820,800,p);fuchi(t,y0,{v:.012+.05*pr(u,.6,1.5)});if(u<1.0)at(mix(700,-500,pr(u,.3,1.0)),470,1,()=>fieldS(0,0,1.2),mix(-.3,.4,p));if(u>.2){const x=mix(1370,1130,eio(pr(u,.2,1.6))),y=390+Math.sin(u*2)*18;spd(t,14,'rgba(200,225,255,.45)',200,640,2800);men(x,y,300,96,{id:4,v:12});for(let i=1;i<4;i++)fade(.25/i,()=>men(x-i*110,y+i*3,240,80,{id:4,v:12,sd:0}))}},
 f16(t){const u=t-v_('f16');yozora(t,()=>{dollH(700,905,1.3,{m:'wow',aL:.5,aR:2.5},{h:.45})},{b:()=>{const q=pr(u,.0,1.1);if(q>0&&q<1){const X=mix(-60,1980,q),Y=300-150*Math.sin(q*Math.PI);line([[X-150,Y+10],[X,Y]],5,'rgba(255,250,220,.6)');glow(X,Y,60,.8,'255,250,210');men(X,Y,64,26,{n:4,id:4,sd:0})}}})},
 f18(t){yozora(t,()=>{doll(560,905,1.3,{m:'flat',aL:.3,aR:.3});kuro(t,1400,400,.85)})},
 f19(t){yozora(t,()=>{dai(960,905);dollH(960,700,1.15,{m:'worry',aL:.5,aR:2.95},{h:.05,l:1.25,op:.1+.08*Math.sin(t*9)})})},
 f20(t){kyo(t,()=>{clerkS(360,420,.7);still(()=>{at(1200,3080,1,()=>{c.beginPath();c.arc(0,0,2200,0,7);c.fillStyle='#6f9a3a';c.fill()})});line([[1200,870],[1200,230]],10,RE);doll(1200,892,.24,{m:'worry',aL:.4,aR:2.9});men(1200,180,170,60,{id:4});cardN(1530,520,1,'400km',{z:120,col:'#1d5f9a'})})},
 f21(t){const u=Z('f21'),D=8.3,k=16*u/D,i=Math.min(15,Math.floor(k)),f=k%1,ph=i/16,dn=['d','d','d','e','e','n','n','n','n','n','n','e','d','d','d','d'][i];const G=()=>{const X=mix(-100,2050,f),Y=210-90*Math.sin(f*Math.PI);men(X,Y,110,44,{id:4,n:5});line([[X-220,Y+16],[X-80,Y+4]],6,'rgba(255,255,255,.5)')};niwa(t,()=>{G();const j=Math.abs(f-.45)<.22?1-Math.abs(f-.45)/.22:0,tired=i>9;dollH(960,905-j*(tired?40:120),1.3,{m:j>.2?(tired?'worry':'angry'):tired?'flat':'ok',aL:.5+j*1.2,aR:tired?1.4+j*1.2:2.0+j*.9},{h:tired?1.0-j*.8:.4,op:j>.5?.02:.16});cardN(330,190,1,(i+1)+'周目',{z:110,col:RE,r:0})},{s:dn,b:TOI})},
 f22(t){kyo(t,()=>{clerkS(330,360,.62);kido(t,1100,540,270,3,(t*.6)%1);cardN(1640,290,back(pr(t,v_('f22')+.8,v_('f22')+1.05)),'16周',{z:160,col:RE})})},
 f23(t){kyo(t,()=>kuchi(t,2,0,1))},
 // ---- 7. 流れ星 ----
 g0(t){const u=len('g0');cam(960,mix(440,540,eio(u)),mix(1.3,1,eio(u)),()=>yozora(t,()=>suwa(t,{m:'flat'})))},
 g1(t){cam(760,640,1.35,()=>yozora(t,()=>suwa(t,{m:'worry'})))},
 g2(t){yozora(t,()=>{suwa(t,{m:'worry'});kuro(t,1370,430,.9)})},
 g3(t){yozora(t,()=>{suwa(t,{m:'worry',aR:1.0});clerkS(1370,430,.9)})},
 g4(t){kyo(t,()=>{clerkS(330,360,.62);men(1160,500,420,140,{id:4});for(let i=0;i<14;i++){const a=(t*.5+hash(i))%1,x=mix(1850,520,a),y=290+hash(i+7)*430;if(Math.abs(x-1160)<250&&Math.abs(y-500)<110)continue;disc(x,y,15,'#8cc7ff',5)}})},
 g6(t){kyo(t,()=>{clerkS(300,330,.55);globe(1130,560,250,.31,{pin:0});const u=pr(t,v_('g6')+.2,v_('g6')+4.2),P=[];for(let i=0;i<=200*u;i++){const q=i/200,a=-q*P2*5-1.4,r=250*(1.42-.40*q**2.4);P.push([1130+Math.cos(a)*r,560+Math.sin(a)*r])}if(P.length>1){line(P,16,'#faf7ee');line(P,8,'#e2872c');const e=P[P.length-1];if(u<1)men(e[0],e[1],100,42,{n:5,id:4});else glow(e[0],e[1],110,.9,'255,190,90')}cardN(1650,240,back(pr(u,.7,.8)),'約10日',{z:120,col:RE})})},
 g7(t){const u=Z('g7');yozora(t,()=>{doll(560,905,1.25,{back:1,aL:.3,aR:.3})},{b:()=>{naga(1700,40,420,560,pr(u,.5,2.9),{k:1.7,m:u<1.4,id:4})}})},
 g8(t){kao(t,'g8',{aL:2.7,aR:2.7})},
 g9(t){yozora(t,()=>{doll(560,905,1.3,{m:'ok',aL:.3,aR:2.4});kuro(t,1370,430,.95)})},
 g9a(t){yozora(t,()=>{doll(700,905,1.4,{m:'wow',aL:.6,aR:2.5})})},
 g9b(t){kyo(t,()=>{clerkS(330,360,.62);const x=1010;c.save();for(let i=0;i<5;i++){c.strokeStyle=`rgba(255,${150+i*20},60,${.75-.12*i})`;c.lineWidth=34-i*4;c.beginPath();c.moveTo(x+160+i*34,300-i*20);c.quadraticCurveTo(x-190-i*30-Math.sin(t*20+i)*6,540,x+160+i*34,780+i*20);c.stroke()}c.restore();glow(x-20,540,300,.6,'255,170,60');men(x+130,540,280,110,{id:4,v:14});spd(t,8,'rgba(226,120,40,.5)',380,700,-2600);arrow([1560,540],[1370,540],26,RE,1,60)})},
 g9c(t){kyo(t,()=>{clerkS(330,360,.62);const a=back(pr(t,v_('g9c')+.8,v_('g9c')+1.0)),b=back(pr(t,v_('g9c')+1.6,v_('g9c')+1.8));if(a>0){at(880,500,a,()=>{for(let i=0;i<5;i++)disc((hash(i)-.5)*110,(hash(i+5)-.5)*90,8,'#8a7a5c',4)});note('砂つぶ',880,720,84,{k:a})}if(b>0){at(1450,500,b,()=>disc(0,0,58,'#6f9a3a',12));note('豆つぶ',1450,720,84,{k:b})}if(a>0&&b>0)tx('〜',1165,510,150,INK,{f:DG})})},
 g10(t){cam(960,620,1.4,()=>yozora(t,()=>{doll(960,905,1.3,{m:'ok',aL:.4,aR:.4})},{b:()=>{const u=(Z('g10')*.8)%1;naga(1500,120,700,420,u,{k:.9})}}))},
 g11(t){const u=Z('g11');yozora(t,()=>{for(const[x,id,k]of[[330,3,.8],[1180,8,.86],[1420,14,.78],[1660,21,.84]])hitoL(x,925,k,id,{m:'wow'});hitoL(560,925,.9,5,OJI);doll(860,915,1.0,{back:1,aL:.35,aR:.35})},{b:()=>{for(let i=0;i<13;i++){const a=.3+i*.52,x=700+hash(i+3)*1300;naga(x,-20+hash(i)*120,x-900,420+hash(i+6)*200,pr(u,a,a+1.5),{k:.7+hash(i+8)*.8})}}})},
 g12(t){yozora(t,()=>{hitoL(760,935,1.5,5,{...OJI,tk:talk('hito')&&t2%.24<.12});doll(1230,905,1.25,{m:'ok',aL:.35,aR:.35})},{b:()=>naga(1700,60,800,420,(Z('g12')*.6)%1,{})})},
 g13(t){yozora(t,()=>doll(960,905,1.4,{m:'wow',aL:1.4,aR:1.4}),{b:()=>naga(1700,60,800,420,(Z('g13')*.7+.2)%1,{})})},
 g14(t){cam(960,600,1.3,()=>yozora(t,()=>{inori(960,905,1.35)},{b:()=>naga(1560,120,560,420,pr(Z('g14'),.4,2.6),{k:1.2})}))},
 g15(t){yozora(t,()=>{inori(560,905,1.3);kuro(t,1370,430,.95)})},
 g16(t){kao(t,'g16',{aL:2.7,aR:2.7})},
 // ---- 8. 1口 ----
 h0(t){const u=len('h0');cam(760,mix(660,620,u),1.3,()=>heya(t,()=>doll(760,925,1.2,{m:'worry',aL:.2,aR:.2,lean:.05})))},
 h1(t){heya(t,()=>{doll(560,925,1.25,{m:'worry',aL:.2,aR:.2});kuro(t,1370,430,.95)})},
 h2(t){const u=Z('h2'),q=back(pr(u,.3,.7));desk(t,{m:u>.6?'wow':'worry',aL:.3,aR:.3},()=>{kika(1130,mix(200,905,q),1.1,t,{});if(q>.98&&u<1.4)for(const e of[-1,1])puff(1130+e*(380+pr(u,.7,1.4)*120),900,50*(1-pr(u,.7,1.4)),7)})},
 h3(t){desk(t,{m:'worry',aL:.3,aR:1.3},()=>kika(1130,905,1.1,t,{}))},
 h4(t){desk(t,{m:'worry',aL:.3,aR:.4},()=>{kika(1130,905,1.1,t,{});kuro(t,1660,260,.55)})},
 h5(t){desk(t,{m:'ok',aL:.3,aR:.4},()=>{kika(1130,905,1.1,t,{w:pr(t,v_('h5')+.4,e_('h5')),sp:.6});fieldS(1380,330,.72);baketu(1130,400,.62,1.0);if(t>v_('h5')+.3)line([[1190,430],[1200,740]],26,'rgba(150,210,240,.8)')})},
 h6(t){const u=Z('h6');cam(mix(960,960,eio(pr(u,.5,2))),mix(540,660,eio(pr(u,.5,2))),mix(1,1.22,eio(pr(u,.5,2))),()=>desk(t,{m:'wow',aL:.6,aR:.6},()=>{kika(1130,905,1.1,t,{w:1,m:u>.6?[0,2.1,4.2]:[]});if(u<.6)men(1130+232,mix(200,730,u/.6),160,56,{id:1})}))},
 h7(t){kao(t,'h7',{aL:2.6,aR:2.6,m:'ok'})},
 h8(t){desk(t,{m:'ok',aL:.4,aR:.4},()=>{kika(1130,905,1.1,t,{w:1,m:[0,2.1,4.2]});kuro(t,1640,250,.5);cardN(1130,300,back(pr(t,v_('h8')+.4,v_('h8')+.6)),'1周 2秒',{z:120,col:RE})})},
 h9(t){desk(t,{m:'worry',aL:.4,aR:2.2},()=>kika(1130,905,1.1,t,{w:1,m:[0,2.1,4.2]}))},
 h10(t){kyo(t,()=>{clerkS(400,420,.72);cardN(1240,480,back(pr(t,v_('h10'),v_('h10')+.2)),'8000万周',{z:200,col:RE})})},
 h11(t){const go=t>v_('h11')+(e_('h11')-v_('h11'))*.55;cam(900,640,1.2,()=>desk(t,{m:'angry',aL:.5,aR:TA},()=>{kika(1130,905,1.1,t,{w:1,m:[0,2.1,4.2]});tehasi(t,go?[960,770]:[930,560],go?.02:.2)}))},
 h12(t){const u=Z('h12'),q=eio(pr(u,.35,2.2));cam(900,620,1.25,()=>desk(t,{m:u>.6?'wow':'angry',aL:.5,aR:TA},()=>{kika(1130,905,1.1,t,{w:1,m:[2.1+1.3,4.2],sp:1});const y=mix(770,590,q);for(let i=0;i<5;i++){const q2=(u*1.4+i/5)%1;if(u>.4)fade(1-q2,()=>{c.fillStyle='#8cc7ee';c.beginPath();c.arc(930+hash(i)*70,y+90+q2*190,7,0,7);c.fill()})}c.save();c.beginPath();c.rect(0,0,W,800);c.clip();for(let i=0;i<7;i++){const X=914+i*15;curve([[960,y],[X,y+50],[X+Math.sin(t*3+i)*7,y+110],[X+Math.sin(t*3+i)*12,y+150+hash(i)*40]],10,i%2?'#fffaf0':'#ebe0c6')}c.restore();tehasi(t,[960,y],.02);if(q>.7)glow(960,y+60,260,.5,'255,240,180')}))},
 h13(t){kao(t,'h13',{aL:.6,aR:2.7,m:'ok'})},
 h14(t){const u=Z('h14');face(t,'kraft',{m:'ok',aL:.3,aR:.3},{a:s_('h14'),rim:'navy',ray:'#fff1c4'});for(let i=0;i<9;i++){const q=(t*.6+hash(i))%1;fade(1-q,()=>{at(420+hash(i+3)*1100,420-q*200+hash(i)*300,1,()=>{c.fillStyle='#ffd84a';c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,r=j%2?7:26;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()})})}},
 h14a(t){desk(t,{m:'ok',aL:.4,aR:.9},()=>{kika(1130,905,1.1,t,{w:1,m:[0,2.1,4.2]});fieldS(1130,mix(-200,360,back(pr(t,s_('h14a'),s_('h14a')+.35))),.85)})},
 h15(t){kyo(t,()=>{kuchi(t,2,t>v_('h15')+.3?1:0,1)});kuro(t,960,190,.4)},
 h16(t){kao(t,'h16',{aL:1.5,aR:2.7})},
 h17(t){desk(t,{m:'angry',aL:.4,aR:.5},()=>{kika(1130,905,1.1,t,{w:1,m:[0,2.1,4.2]});kuro(t,1640,330,.72)})},
 h18(t){desk(t,{m:'flat',aL:.2,aR:.2},()=>{kika(1130,905,1.1,t,{w:1,m:[0,2.1,4.2]});clerkS(1640,330,.72)})},
 // ---- 9. 1年と3か月後 ----
 j0(t){tabi(t,Z('j0'))},
 j1(t){const u=Z('j1');heyaD(t,()=>{doll(960,925,1.3,{m:u>.4?'wow':'ok',aL:.3,aR:.3});if(u>.25)note('ピンポーン',1440,260,100,{k:back(pr(u,.25,.4)),r:.05})})},
 j2(t){heyaD(t,()=>{doll(600,925,1.25,{m:'wow',aL:.3,aR:.3});kuro(t,1370,430,.95)})},
 j3(t){heyaD(t,()=>{doll(960,925,1.35,{m:'worry',aL:.4,aR:1.6})})},
 j4(t){const u=Z('j4'),p=mix(-.12,.80,eio(pr(u,.5,3.0)));goal(t,p,{m:u>1.8?'wow':'worry',aR:.6},{})},
 j5(t){goal(t,.80,{m:'wow',aL:.6,aR:1.6},{})},
 j7(t){const u=Z('j7'),q=eio(pr(u,.3,2.8));cam(1080,mix(600,430,q),mix(1.1,1,q),()=>goal(t,null,{m:u>1.4?'wow':'ok',aL:.6,aR:mix(1.3,2.8,q)},{up:q}))},
 j8(t){kao(t,'j8',{aL:2.6,aR:2.6,m:'wow'},()=>{for(const x of[250,1670])for(let i=0;i<4;i++)line(wavy(0,1,0,0,1).map((p,j,a)=>[x-90+i*60+Math.sin(j*.8+t*3+i)*12,-30+j*80]),40,i%2?'#fff6e4':'#f3e7cf')})},
 j9(t){ticket2(t,s_('j9'),[['ながい そうめんが',-210,86,INK],['食べたい',-90,86,INK]],'のびました',TM.stampT||e_('j9')+.3)},
 // ---- おまけ ----
 k1(t){goal(t,null,{m:'flat',aL:.4,aR:1.5},{ha:1})},
 k2(t){goal(t,null,{m:'flat',aL:.4,aR:1.5},{ha:1});kuro(t,420,330,.7)},
 k3(t){uti(t,{ty:640,lid:1},P=>{fieldS(760,370-Math.abs(Math.sin(t*12))*18,1.0);kare(1210,420,1.0)})},
 k4(t){kao(t,'k4',{aL:2.0,aR:2.0})},
 k5(t){matu(t,'e',{m:'flat',aR:.9})},
 k6(t){matu(t,'e',{m:'ok',aR:1.0})},
 k7(t){matu(t,'e',{m:'flat',aR:1.0});todo(t,600,215,back(pr(t,v_('k7')-.1,v_('k7')+.12)),.02,'宇宙',{d:'1日目'})},
 fin(t){const u=Z('fin'),q=eio(pr(u,.4,8));cam(960,mix(560,470,q),mix(1.22,1,q),()=>yozora(t,()=>{doll(740,925,1.05,{back:1,aL:.3,aR:.3});engawa(-40);clerkS(1010,670,.42);fieldS(1250,722,.42)},{b:()=>{still(()=>0);line([[1180,900],[1180,-60]],20,'#5f7a34');line([[1176,900],[1176,-60]],5,'#a9bf6a');naga(1750,40,520,430,pr(u,3.4,5.4),{k:1.2});naga(760,-20,-60,330,pr(u,6.4,8.0),{k:.8})}}));if(u>9.8)dark(pr(u,9.8,11.3),'3,5,18')}
};
// 竹1本（たて）。(x,y) は下のはし、h: 高さ、w: 太さ
function take(x,y,h,w,r=0,sc=0){at(x,y,1,()=>{c.save();sh(20,10,.42);c.fillStyle='#faf7ee';c.fillRect(-w/2-9,-h-9,w+18,h+9);c.restore();c.save();c.beginPath();c.rect(-w/2,-h,w,h);c.clip();const L=w*6.83,o=sc%L;for(let k=0;k*L<h+L;k++){c.save();c.translate(0,-k*L+o);c.rotate(-Math.PI/2);c.drawImage(IM.takT,0,-w/2,L+1,w);c.restore()}const g=c.createLinearGradient(-w/2,0,w/2,0);g.addColorStop(0,'rgba(20,40,0,.45)');g.addColorStop(.3,'rgba(255,255,220,.18)');g.addColorStop(1,'rgba(20,40,0,.55)');c.fillStyle=g;c.fillRect(-w/2,-h,w,h);c.restore();c.fillStyle='#dfe6b0';c.beginPath();c.ellipse(0,-h,w/2,w*.13,0,0,7);c.fill()},r)}
function baketu(x,y,k,r=0){at(x,y,k,()=>{paper(()=>{c.moveTo(-100,-90);c.lineTo(-76,96);c.lineTo(76,96);c.lineTo(100,-90);c.closePath()},'#4a86c8',14);c.fillStyle='#faf7ee';c.beginPath();c.ellipse(0,-90,104,24,0,0,7);c.fill();c.fillStyle='#8ccbf0';c.beginPath();c.ellipse(0,-88,88,17,0,0,7);c.fill()},r)}
// コップの水。m: 1 ふっとう 2 こおる
function koppu(x,y,k,t,m){at(x,y,k,()=>{shd(0,6,330,.3);c.save();c.beginPath();c.moveTo(-112,-300);c.lineTo(-88,0);c.lineTo(88,0);c.lineTo(112,-300);c.closePath();sh(18,10,.3);c.fillStyle='rgba(255,255,255,.75)';c.fill();c.restore();c.save();c.beginPath();c.moveTo(-104,-220);c.lineTo(-84,-8);c.lineTo(84,-8);c.lineTo(104,-220);c.closePath();c.clip();c.fillStyle=m==1?'#7cc0ec':'#d3ecfa';c.fillRect(-120,-230,240,240);if(m==1)for(let i=0;i<22;i++){const q=(t*1.6+hash(i))%1;c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=4;c.beginPath();c.arc((hash(i+4)-.5)*170,-q*230,5+hash(i)*15,0,7);c.stroke()}else for(let i=0;i<9;i++)line([[(hash(i)-.5)*180,-hash(i+3)*220],[(hash(i+5)-.5)*180,-hash(i+7)*220]],4,'rgba(255,255,255,.95)');c.restore();c.lineWidth=8;c.strokeStyle='#dfeaf2';c.beginPath();c.moveTo(-112,-300);c.lineTo(-88,0);c.lineTo(88,0);c.lineTo(112,-300);c.stroke();if(m==1)for(let i=0;i<4;i++){const q=(t*.8+i/4)%1;fade(1-q,()=>puff((i-1.5)*56,-310-q*150,36+q*30,i+3))}else for(let i=0;i<5;i++)at((i-2)*58,-340-hash(i)*70,1,()=>{for(let j=0;j<3;j++){c.save();c.rotate(j*Math.PI/3);c.fillStyle='#8cc7ee';c.fillRect(-24,-4,48,8);c.restore()}},t*.6+i)})}
// おちるエレベーターの中。a: ういている割合
function hako(t,a){const u=t;fill('#c9b48a');for(let i=0;i<18;i++){const y=((i*150-u*1500*a)%2700+2700)%2700-300;c.fillStyle=i%2?'#b7a075':'#a99067';c.fillRect(0,y,W,24)}at(960,520+Math.sin(t*9)*6*a,1,()=>{c.save();sh(30,10,.5);c.fillStyle='#faf7ee';c.fillRect(-440,-440,880,860);c.restore();c.fillStyle='#e8eef2';c.fillRect(-420,-420,840,820);c.fillStyle='#c5d0d8';c.fillRect(-420,330,840,70);const f=eio(a>.9?pr(Z('c11a'),.1,.9):0);const y=mix(330,230,f);doll(-150,y,.95,{m:f>.3?'wow':'worry',aL:.4+f*1.5,aR:.4+f*1.5,lean:f*.12*Math.sin(t*2)});utu(170,mix(290,60,f),.8);men(170,mix(240,-60,f),130,50,{id:2,r:f*Math.sin(t*2)*.3});if(f>0)for(const e of[-1,1])arrow([e*520,-160],[e*520,120],24,RE,1,60+e)})}
// 庭で まつ
function matu(t,s,d,f,ks){niwa(t,()=>{asi(430,600,925,1);asi(1330,770,925,.8);if(ks){const h=handR(1190,880,1.2,d.aL);kasa(2380-h[0],h[1]-225,1.0)}dollH(1190,880,1.2,{aL:.35,...d},{h:2.4,w:!ks});toi(...NW,104,{wt:0});zaru(1610,840,1.0);if(f)f()},{s});}
// 空の色。q: 0 宇宙 → 1 昼の空
function sora(q){const g=c.createLinearGradient(0,0,0,H),m=(a,b)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],q)))})`;g.addColorStop(0,m([4,6,18],[30,70,150]));g.addColorStop(1,m([20,40,96],[190,222,244]));c.fillStyle=g;c.fillRect(0,0,W,H);if(q<.8)fade((.8-q)/.8,()=>{c.save();c.globalCompositeOperation='screen';c.drawImage(IM.starN,0,-60,W,1100);c.restore()})}
function toas(x,y,k,u,t){at(x,y,k,()=>{shd(0,8,460,.35);tama(0,mix(-200,-390,u),92,{bn:1,ro:.3});if(u>.8)steam(0,-500,.8,t);paper(()=>c.roundRect(-200,-260,400,256,46),'#d85a4a',14);c.fillStyle='rgba(255,255,255,.28)';c.fillRect(-160,-226,300,18);c.fillStyle='#7a2a20';c.beginPath();c.roundRect(-130,-272,260,22,11);c.fill();disc(130,-70,26,'#fff3dc',6);line([[130,-70],[142,-84]],6,INK);c.fillStyle='#3a3f4c';c.fillRect(-160,-6,50,16);c.fillRect(110,-6,50,16)})}
// なげる速さと道すじ。n: 0 すぐ落ちる 1 遠くへ 2 1周 3 1周（めんつき）
function kido(t,x,y,R,n,u){globe(x,y,R,.31,{pin:0});const S=n==0?.10:n==1?.27:1,r0=1.22,P=[];const N=Math.max(1,Math.round(90*u));for(let i=0;i<=N;i++){const q=i/90,a=-Math.PI/2-q*S*P2,r=n<2?mix(r0,1.0,(q)**2):r0;P.push([x+Math.cos(a)*R*r,y+Math.sin(a)*R*r])}
 if(n>=2&&u>0){const Q=[];for(let i=0;i<=90;i++){const a=-Math.PI/2+i/90*P2;Q.push([x+Math.cos(a)*R*r0,y+Math.sin(a)*R*r0])}if(n==3)line(Q,6,'rgba(226,135,44,.45)')}
 if(P.length>1){line(P,18,'#faf7ee');line(P,10,'#e2872c')}const e=P[P.length-1];men(e[0],e[1],R*.34,R*.13,{n:5,id:4});fieldS(x-R*.32,y-R*1.40,R/620)}
const dai=(x,y)=>{for(let i=0;i<3;i++)card(x+(i%2?10:-8),y-34-i*66,330-i*40,60,['#a8763e','#b98a50','#9a6a34'][i],0,{b:10})};
const engawa=(d=0)=>{c.save();c.translate(0,d);c.save();sh(18,8,.4);c.fillStyle='#faf7ee';c.fillRect(420,838,1010,64);c.restore();c.drawImage(IM.wood,0,200,1600,180,428,846,994,48);c.fillStyle='rgba(20,26,60,.45)';c.fillRect(428,846,994,48);for(const X of[470,1380]){c.fillStyle='#4a3626';c.fillRect(X-16,894,32,60-d)}c.restore()};
function suwa(t,d){engawa(-48);doll(760,925,1.15,{aL:.25,aR:.25,...d});utu(1040,758,.62);hasi(1130,782,.5,-1.3,.03)}
function inori(x,y,k){doll(x,y,k,{m:'flat',aL:-.52,aR:-.52,front:1});hand(x-9*k,y-162*k,21*k);hand(x+9*k,y-162*k,21*k)}
function heya(t,f){pic('hall',-60,-60,1.06);mul('#2b3570',.62);glow(1100,420,520,.25,'150,180,255');rim('wood',880);c.save();c.beginPath();c.rect(0,860,W,240);c.clip();mul('#2b3570',.6);c.restore();if(f)f()}
function heyaD(t,f){pic('hall',-60,-60,1.06);rim('wood',880);if(f)f()}
// つくえで食べる
const TA=1.5;function desk(t,d,f){pic('hall',-60,-60,1.06);mul('#5a62a0',.72);glow(960,120,1100,.55,'255,206,130');doll(520,1010,1.55,d);c.save();sh(26,-8,.4);c.fillStyle='#faf7ee';c.fillRect(-20,820,W+40,300);c.restore();c.drawImage(IM.wood,-40,830,2000,900);if(f)f()}
function tehasi(t,p,op){const H=handR(520,1010,1.55,TA),dx=H[0]-p[0],dy=H[1]-p[1],L=Math.hypot(dx,dy);hasi(p[0],p[1],L/300,Math.atan2(dx,-dy),op);hand(H[0],H[1],34)}
// ゴール。p: のびためんの場所。o.up: 持ち上げ、o.ha: 1本だけつまむ
function goal(t,p,d,o={}){niwa(t,()=>{asi(430,600,925,1);asi(1330,770,925,.8);const q=o.up||0,tp=dollH(1190,880,1.2,{...d},{h:o.up!==undefined?mix(1.9,.5,q):o.ha?1.1:2.6,op:o.up!==undefined||o.ha?.03:.12});toi(...NW,104,{wt:.8,v:120,f:P=>{const Q=P(p===null?.8:p);c.save();c.beginPath();c.rect(4,-90,1380,180);c.clip();for(let i=0;i<5;i++){const A=[];for(let j=0;j<=30;j++)A.push([Q[0]-1320+j*44,Q[1]-20+i*11+Math.sin(j*.9+i*2+t2*2)*8]);line(A,27,'#cdbf9c');line(A,21,i%2?'#fff8ea':'#f4e9d2')}c.restore()}});if(o.up!==undefined||o.ha){const[X,Y]=tp,gx=1290,gy=668;for(let i=0;i<3;i++){const a=i*17-17,C=[[X+a*.4,Y-6],[X+a*.6+Math.sin(t2*2+i)*5,mix(Y,gy,.35)],[Math.max(X,gx+90)+a+30,mix(Y,gy,.75)],[gx+60+a,gy-4],[gx-90,gy-16+i*9]];c.save();if(!i)sh(12,7,.3);curve(C,31,'#cdbf9c');c.restore();curve(C,24,i%2?'#fff8ea':'#f6ecd6')}line([[X-34,Y+2],[X+34,Y-6]],9,'#b3463a')}zaru(1610,840,1.0);if(o.f)o.f()},{s:o.s||'d'})}
function kare(x,y,k){at(x,y,k,()=>{paper(()=>{c.moveTo(-200,-70);c.quadraticCurveTo(-180,110,-80,130);c.lineTo(80,130);c.quadraticCurveTo(180,110,200,-70);c.closePath()},'#2b2f45',14);c.fillStyle='#faf7ee';c.beginPath();c.ellipse(0,-70,206,56,0,0,7);c.fill();c.fillStyle='#c8862c';c.beginPath();c.ellipse(0,-68,184,44,0,0,7);c.fill();for(let i=0;i<6;i++)line(wavy(-130+i*8,130-i*8,-92+i*10,7,90,0),13,i%2?'#fff3d2':'#efdcae');for(const[a,b,q]of[[-90,-66,'#e2612c'],[60,-54,'#6f9a3a'],[110,-78,'#e2612c']]){c.fillStyle=q;c.beginPath();c.arc(a,b,15,0,7);c.fill()}});steam(x,y-150,.7,t2)}
// そうめんの旅。1年3か月
function tabi(t,u){const D=17,day=(()=>{const A=[.2,4.4,8.0,11.2,14.0,16.4],B=[1,60,347,395,430,463];for(let i=0;i<5;i++)if(u<A[i+1])return Math.round(mix(B[i],B[i+1],pr(u,A[i],A[i+1])));return 463})(),lid=1,ft=1+1.1*day/463,M=(P,x)=>men(P(x)[0],P(x)[1]-8,190+40*ft,64+22*(ft-1),{id:2,ft});const seg=[0,4.4,8.0,11.2,14.0,17.1];
 if(u<seg[1]){fuchi(t,800,{v:.03,b:()=>moonD(1560,200,70)});still(()=>{asi(520,650,1120,.9);asi(1420,690,1120,.9)});toi(-60,520,1980,600,110,{lid,sc:u*150,f:P=>M(P,.30+.08*u)})}
 else if(u<seg[2]){const q=(u-seg[1])/(seg[2]-seg[1]);fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);wa(t,960,540,310,1,{p:day/463,mo:{ft:1.5}})}
 else if(u<seg[3]){const q=(u-seg[2])/(seg[3]-seg[2]);c.drawImage(IM.sabE,-140-60*q,-110,2200,1300);still(()=>{pira(1500,640,420);pira(1230,640,260)});toi(-60,330,1980,410,90,{lid:0,sc:u*150,f:P=>M(P,.25+.4*q)});spr('camel',mix(300,520,q),930-Math.abs(Math.sin(t*4))*8,430,{id:31,wk:t*6})}
 else if(u<seg[4]){const q=(u-seg[3])/(seg[4]-seg[3]);c.drawImage(IM.snwM,-140-90*q,-110,2200,1300);toi(-60,460,1980,560,100,{sc:u*150,f:P=>M(P,.25+.4*q)});for(let i=0;i<60;i++){c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc((hash(i)*2200-t*240)%2200+(((hash(i)*2200-t*240)%2200)<0?2200:0)-100,(hash(i+9)*1200+t*160)%1200-60,5+hash(i+4)*7,0,7);c.fill()}}
 else{const q=(u-seg[4])/(seg[5]-seg[4]);c.drawImage(IM.skye,-140,-120,2200,1240);still(()=>0);strip('seaE1',-150-60*q,720,1.1);for(let i=0;i<3;i++)gullF(t+i*.31,mix(1900,300,q)+i*300,330+i*70+Math.sin(t*3+i)*20,190);toi(-60,560,1980,660,100,{sc:u*150,f:P=>M(P,.2+.45*q)})}
 const n=seg.findIndex(v=>u<v);const x=day+'日目';cardN(1530,900,1,x,{z:110,col:RE,r:0});for(const a of seg.slice(1,5))wipe(t,s_('j0')+a,'cream',.42)}
