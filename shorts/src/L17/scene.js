// 第17号「月まで 階段で」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',770,640,'a1','#ffe0a0'],['黒井',1560,480,'a2','#fbf7ec',.04],['サテ',1240,640,'a8','#cfe0fa']];
const CUT={a0:'i:1300:300',a3:'w:kraft',a4:'w:cream',a6:'w:navy',a8:'w:cream',a9:'w:navy',a10:'w:kraft',a11:'w:cream',a12:'w:kraft',b0:'i:640:700',b3:'w:cream',b7:'w:kraft',b8a:'w:kraft',b8b:'w:cream',b9:'w:navy',b10:'w:cream',b12:'w:kraft',b15:'w:cream',b18:'w:cream',b20:'w:kraft',b22:'w:cream',b24:'w:navy',b26:'w:kraft',c0:'i:640:600',c3:'w:kraft',c6:'w:cream',c7:'w:navy',c8:'w:kraft',c9:'w:cream',c11:'w:kraft',c13:'w:cream',c14:'w:navy',d0:'i:640:600',d2:'w:kraft',d3:'w:navy',d6:'w:cream',d7:'w:navy',d11:'w:kraft',d12:'w:cream',d13:'w:navy',d16:'w:cream',d19:'w:kraft',d20:'w:navy',d21:'w:cream',d22:'w:kraft',e0:'i:640:600',e2:'w:kraft',e4:'w:navy',e5:'w:cream',e7:'w:navy',e9:'w:cream',e11:'w:navy',e12a:'w:navy',e12d:'w:kraft',e13:'w:cream',e14:'w:navy',f0:'i:640:600',f2:'w:cream',f5:'w:navy',f7:'w:kraft',f8:'w:cream',f9:'w:kraft',f10:'w:navy',f12:'w:navy',f14:'w:cream',f15:'w:kraft',f16:'w:navy',g0:'i:700:600',g1:'w:kraft',g2:'w:cream',g5:'w:kraft',g6:'w:cream',g7:'w:navy',g7a:'w:cream',g8:'w:navy',g10:'w:cream',g12:'w:kraft',g14:'w:cream',h0:'i:960:560',h3:'w:navy',h5:'w:cream',h7:'w:kraft',h9:'w:cream',h12:'w:navy',h14:'w:cream',h15:'w:navy',h17:'w:kraft',h18:'w:cream',h19:'w:kraft',h20:'w:navy',j0:'i:1000:600',j4:'w:cream',m0:'i:960:560',m2:'w:kraft',m3:'w:cream',fin:'w:navy'};
const HB=[['#a65a2c','#b56a3b'],['#2f6fa8','#3b7fba'],['#3d5a8c','#4a689c'],['#2c3a78','#36468a'],['#7a3f6e','#8a4d7d'],['#8a6d2c','#997b38']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['のぼって います','まだ 富士山','くうき うすめ','落ちながら 1周','しりとり 1回戦','さか立ち中'][n-1],b=>{const y=b*22,m=Math.floor(u*2)*1;
 if(n==1){c.save();c.beginPath();c.rect(960,0,1000,1080);c.clip();nobo(t,{ph:u*2.2,x:1430,y:900,k:.95,d:{m:'ok'}});c.restore()}
 if(n==2){spr('fuji',1430,860,820,{id:71});for(let i=0;i<4;i++)puff(1120+i*210,800+(i%2)*50-y*.4,80,i+30)}
 if(n==3){spr('yakan',1420,900-y*.5,520,{id:72,r:Math.sin(u*9)*.03});steam(1420,380,.9,t,3)}
 if(n==4){chi(1430,560,190);const a=u*2.2;hitoU(1430+Math.cos(a)*330,560+Math.sin(a)*330,.62,a+1.57,Math.sin(u*6))}
 if(n==5)fig(1430,900-y*2.4,1.5,{m:'ok',aL:2.4,aR:2.4},{s:1});
 if(n==6)at(1430,560,1,()=>fig(0,300-y,1.35,{m:'wow',aL:2.4+b*.3,aR:2.4+b*.3},{s:1}),Math.PI+Math.sin(u*3)*.12)},{bp:[128,96,140,112,120,132][n-1]});
// 途中の絵の見本
const deep=(t,E0,M0,R1,R2)=>{uchu(t);if(E0)chi(E0[0],E0[1],R1);if(M0)tuki(M0[0],M0[1],R2)};
const yoru=(t,f,o)=>niwa(t,f,o);
// 月へ向かう途中の世界。q: ひっくり返りぐあい 0→1
function mawaru(t,q,ph,d={},o={}){uchu(t);c.save();c.translate(UX,UY+PV);c.rotate(Math.PI*q);c.restore();
 const a=Math.PI*q,R=760,ex=960+Math.cos(2.55+a)*R*.9,ey=560-Math.sin(2.55+a)*-R*.48,mx=960+Math.cos(-.6+a)*R*.9,my=560+Math.sin(-.6+a)*R*.48;chi(ex,ey,92);tuki(mx,my,128);
 c.save();c.translate(UX,UY+PV);c.rotate(a);dan(ph,{x:0,y:-PV,rail:0,wide:1});c.restore();fig(UX,UY-Math.sin(Math.PI*q)*170,1,{m:'wow',aL:2.2,aR:2.2,...d},{s:1})}
// 裏がわを すべる
function suberu(t,v,d={},o={}){deep(t,[1560,190],[230,o.my||760],o.er||90,o.mr||150);const ph=o.ph??Z(o.q)*v;ura(ph,{x:760,y:760});kaze2(t,v);if(o.bk)o.bk();const j=v||o.j?Math.sin(t*31)*3:0;fig(760,760+j,1,{m:'ok',aL:2.3,aR:2.3,lean:-.42,wk:.5,...d})}
const kaze2=(t,v)=>{const n=Math.min(12,Math.floor(v/1.5));for(let i=0;i<n;i++){const u=(t*1.8+hash(i))%1,x=mix(-400,2200,u),y=hash(i+7)*1000;line([[x,y],[x+230,y-115]],6,'rgba(255,255,255,.5)')}};
// 月の上に とどかない階段
function tarinai(t,d={},o={}){const K=.62,ex=o.ex||620,ey=o.ey||452;getu(t,()=>{ura(0,{x:ex,y:ey,k:K,hi:1});if(o.mid)o.mid();if(o.me!==0)fig(ex+10,ey,K,{m:'flat',...d});if(o.f)o.f()},{hy:760,back:()=>chi(1560,190,112)})}
const KEY={
 o0(t){const u=Z('o0');mawaru(t,eio(pr(u,.7,2.3)),0,{m:u>.6?'wow':'ok',aL:u>.6?2.3+Math.sin(t*9)*.3:.3,aR:u>.6?2.3-Math.sin(t*9)*.3:.3})},
 o1(t){sk(t,'o1',{},()=>chi(330,190,150))},
 o2(t){suberu(t,0,{m:'flat',lean:0,wk:0,aL:.3,aR:.3},{ph:0});kuro(t,1200,280,.56);arrow([560,600],[330,715],18,RE,eio(pr(t,v_('o2')+.3,v_('o2')+.8)),62)},
 o3(t){sk(t,'o3',{})},
 ttl(t){const u=Z('ttl');deep(t,null,[1560,250],0,210);nobo(t,{ph:u*2.4,x:420,y:930,k:1.05,d:{m:'ok'}});[...'月まで'].forEach((q,i)=>at(330+i*300,240,back(pr(u,.1+i*.12,.35+i*.12)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*9,270,'#fff',{f:DG,sw:50,st:'#15131c'})},(hash(i+5)-.5)*.1));at(1130,600,back(pr(u,.9,1.15)),()=>{sh(24,12,.5);tx('階段で',0,0,300,YE,{f:DG,sw:52,st:'#15131c'})},-.03+Math.sin(u*1.4)*.015)},
 // ---- 1. お月見 ----
 a0(t){const u=eio(len('a0'));cam(mix(1240,960,u),mix(330,540,u),mix(1.7,1,u),()=>niwa(t,()=>{susuki(1560,905,1,t);dango(1360,905,1);fig(980,905,1.1,{m:'ok',aL:.2,aR:.2})}))},
 a1(t){niwa(t,()=>{susuki(1560,905,1,t);dango(1360,905,1);fig(980,905,1.1,{m:'flat',aR:t>v_('a1')?2.1:.2})});if(Z('a1')<1.0)at(1300,220,1,()=>{c.strokeStyle='#fff6d8';c.lineWidth=7;c.setLineDash([22,16]);c.beginPath();c.arc(0,0,98+Math.sin(t*4)*6,0,7);c.stroke();c.setLineDash([])},t*.4)},
 a2(t){niwa(t,()=>{susuki(1560,905,1,t);dango(1360,905,1);fig(980,905,1.1,{m:'flat'})});kuro(t,1600,300,.62)},
 a3(t){sk(t,'a3',{m:'angry'})},
 a4(t){bg('cream');clerkS(560,500,.95);const u=back(pv('a4',.2));tuki(1360,470,170*Math.max(.01,u));pen([[1130,700],[1590,700]],10,RE,eio(pr(t,v_('a4')+.3,v_('a4')+.9)),64)},
 a5(t){niwa(t,()=>{susuki(1560,905,1,t);dango(1360,905,1);fig(980,905,1.1,{m:t>v_('a5')?'angry':'flat',aR:t>v_('a5')?2.75:.2})})},
 a6(t){bg('navy');clerkS(520,480,.9);tuki(1420,330,130);const u=eio(pr(t,v_('a6')+.5,v_('a6')+1.4));pen([[980,900],[1120,700],[1310,480]],16,YE,u,65)},
 a7(t){niwa(t,()=>{susuki(1560,905,1,t);dango(1360,905,1);fig(980,905,1.1,{m:'worry',aL:1.2,aR:1.2})})},
 a8(t){niwa(t,()=>{fig(500,905,1.1,{m:'wow'});fieldS(1240,440,.85)},{mx:1640,my:180})},
 a9(t){const u=len('a9'),z=eio(pr(u,.1,.95));cam(mix(1180,1080,z),mix(720,540,z),mix(1.75,1.02,z),()=>niwa(t,()=>{fig(700,905,.8,{back:1,aL:.3,aR:mix(.3,2.4,pr(u,.5,.7))})},{st:eio(pr(u,.08,.8)),mx:1235,my:200,mr:70}))},
 a10(t){sk(t,'a10',{})},
 a11(t){niwa(t,()=>{kanban(560,905,1.1,['月までの 階段','60年まえ から']);fieldS(860,330,.66,{});},{st:1,mx:1235,my:200,mr:70})},
 a12(t){niwa(t,()=>{ere(1360,905,.9,{sign:t>v_('a13')?1:0});fig(860,905,1.1,{m:'ok',aR:1.7})})},
 a13(t){niwa(t,()=>{ere(1360,905,.9,{sign:1});fig(860,905,1.1,{m:'flat',aR:.3})});kuro(t,560,300,.62)},
 a14(t){const u=Z('a14');niwa(t,()=>{fig(700+Math.max(0,u-1.2)*190,905-Math.abs(Math.sin(t*6.5))*(u>1.2?9:0),.95,{m:'flat',wk:u>1.2?Math.sin(t*6.5)*.38:0,aL:.4,aR:1.35});const[X,Y]=handR(700+Math.max(0,u-1.2)*190,905,.95,1.35);kusi(X,Y,.82);hand(X,Y,23)},{st:1,mx:1235,my:200,mr:70})},
 // ---- 2. のぼる ----
 b0(t){const u=Z('b0');soraL(t,mix(0,.05,len('b0')),u*200);nobo(t,{ph:u*2.4+1,lo:0,d:{m:'ok'}});if(u<3.4)hud(1+u*2.4,{map:pr(u,1.2,1.6)})},
 b1(t){soraL(t,.08,Z('b1')*200+760);nobo(t,{q:'b1',v:2.8,d:{m:'ok',aL:2.6,aR:2.6}});hud(10+Z('b1')*4)},
 b2(t){const u=Z('b2'),v=mix(26,8,len('b2'));soraL(t,.12,1000+u*400);nobo(t,{ph:u*mix(3.2,1.9,len('b2')),d:{m:len('b2')>.6?'worry':'ok',lean:.08*len('b2')}});hud(18+eio(len('b2'))*82)},
 b3(t){soraL(t,.14,1900);const p=Math.sin(t*5)*.03;tatu(t,{m:'worry',lean:.12+p,aL:.5,aR:.5});hud(100)},
 b4(t){soraL(t,.14,1900);tatu(t,{m:'flat',lean:.08});hud(100);kuro(t,1230,250,.62)},
 b5(t){soraL(t,.14,1900);tatu(t,{m:'ok',lean:0,aR:1.6});hud(100)},
 b6(t){bg('kraft');clerkS(420,500,.8);cardN(1290,430,pv('b6',.25,.3),'18億8000万段',{z:122,col:RE});const q=pr(t,v_('b6')+1.4,v_('b6')+2.2);if(q>0){line([[760,720],[1720,720]],22,'#faf7ee');line([[760,720],[1720,720]],10,'#8a94a6');chi(760,720,52);moonD(1720,720,40);disc(766+0,640,13,RE,7);note('いま ここ',800,560,56,{k:back(q),tape:0,r:-.04,bg:YE})}},
 b7(t){soraL(t,.14,1900);tatu(t,{m:'flat'});hud(100)},
 b8(t){bg('cream');clerkS(420,500,.85);at(1240,470,1,()=>{disc(0,0,230,'#fffdf6',18);const u=Z('b8');for(let i=0;i<12;i++)at(Math.sin(i*P2/12)*190,-Math.cos(i*P2/12)*190,1,()=>{c.fillStyle=INK;c.beginPath();c.arc(0,0,8,0,7);c.fill()});line([[0,0],[Math.sin(u*9)*150,-Math.cos(u*9)*150]],10,RE);line([[0,0],[Math.sin(u*1.2)*100,-Math.cos(u*1.2)*100]],14,INK)});cardN(1240,800,pv('b8',.25,1.5),'約60年',{z:130,col:RE})},
 b8a(t){soraL(t,.14,1900);tatu(t,{m:'worry'});hud(100)},
 b8b(t){bg('cream');clerkS(560,520,1.0);const q=Z('b8b');at(1330,500,1,()=>{paper(()=>c.rect(-250,-270,500,540),'#fffdf6');tx('60年の よてい',0,-200,56,INK,{f:DG});for(let i=0;i<3;i++)tx('のぼる',0,-80+i*110,76,RE,{f:DG})},-.03)},
 b9(t){sk(t,'b9',{aL:1.2,aR:1.2},()=>{const z=SU()?1:1})},
 b10(t){bg('cream');clerkS(960,520,1.2)},
 b11(t){soraL(t,.14,1900);const a=1.5;tatu(t,{m:'flat',aR:a});const[X,Y]=handR(640,880,1,a);kusi(X,Y,.95);hand(X,Y,24);hud(100)},
 b12(t){const u=Z('b12'),q=eio(len('b12'));soraL(t,mix(.14,1,q),u*900);nobo(t,{ph:u*3.4,d:{m:'angry'}});hud(100+q*3070)},
 b13(t){soraL(t,1,2500);at(270,960,1.15,()=>{paper(()=>{c.moveTo(-70,0);c.lineTo(-22,-330);c.lineTo(-40,-330);c.lineTo(-40,-372);c.lineTo(-18,-372);c.lineTo(-16,-440);c.lineTo(-28,-440);c.lineTo(-28,-470);c.lineTo(-10,-470);c.lineTo(-4,-600);c.lineTo(4,-600);c.lineTo(10,-470);c.lineTo(28,-470);c.lineTo(28,-440);c.lineTo(16,-440);c.lineTo(18,-372);c.lineTo(40,-372);c.lineTo(40,-330);c.lineTo(22,-330);c.lineTo(70,0);c.closePath()},'#dfe6ee',14);for(let i=0;i<8;i++){const y=-i*40-10,w=62-i*5.4;line([[-w,y],[w,y-34]],4,'#9aa9bb');line([[w,y],[-w,y-34]],4,'#9aa9bb')}});tatu(t,{m:'ok',aL:1.5});hud(3170);kuro(t,1060,260,.6)},
 b14(t){soraL(t,1,2500);tatu(t,{m:'angry',aL:2.4,aR:2.4});hud(3170);note('1時間',1300,300,100,{k:pv('b14'),tape:0,r:.04,bg:YE})},
 b15(t){const u=Z('b15'),q=eio(len('b15'));soraL(t,1,2500+u*300);fade(pr(u,.4,2.4),()=>fill('#dfe9ef'));const P=(i)=>puff(mix(2300,-400,(u*.42+hash(i))%1),i<6?mix(-200,1100,(u*.3+hash(i+4))%1):960+hash(i)*60,140+hash(i)*110,i+90);for(let i=0;i<6;i++)P(i);nobo(t,{ph:u*3,d:{m:u>2?'wow':'ok'}});for(let i=6;i<9;i++)P(i);hud(3170+q*7000)},
 b16(t){sk(t,'b16',{},()=>{for(let i=0;i<5;i++)puff(((i*430-t*160)%2400+2400)%2400-200,[120,890,110,900,130][i],[110,150,90,170,120][i],i+90)})},
 b17(t){fill('#dfe9ef');for(let i=0;i<8;i++)puff(((i*310-t*50)%2500+2500)%2500-250,170+hash(i)*800,150+hash(i+2)*70,i+90);clerkS(960,480,1.05)},
 b18(t){const u=Z('b18'),q=eio(pr(u,.3,2.6));fujiK(t,u*120,q,()=>nobo(t,{ph:u*2.2,d:{m:q>.7?'wow':'ok'}}));if(q<1)for(let i=0;i<7;i++)puff(i*340-120,mix(300,1500,q)+hash(i)*160,230,i+90);if(u>2.4)hud(1.2e4+u*1300)},
 b19(t){fujiK(t,Z('b19')*30,1,()=>tatu(t,{m:'ok'}));},
 b20(t){const u=eio(pr(t,v_('b20')+.3,v_('b20')+1));fujiK(t,0,1,()=>{tatu(t,{m:'ok'});pen([[760,872],[1270,872]],10,RE,u,67)});hud(18880);kuro(t,1060,230,.58)},
 b21(t){sk(t,'b21',{})},
 b22(t){const j=Math.sin(t*24)*4;fujiK(t,0,1,()=>tatu(t,{m:'worry',aL:-.35,aR:-.35,lean:Math.sin(t*12)*.03},{x:640+j}));hud(18880)},
 b23(t){bg('kraft');clerkS(420,480,.8);nobo(t,{ph:0,st:1,x:1130,y:900,k:.72,lo:0,rail:1,d:{m:'ok'},o:{s:0}});toire(860,905,.95)},
 b24(t){sk(t,'b24',{m:'worry'})},
 b25(t){const u=Z('b25');if(u<1.4){sora({...S1,hz:900});umi(t,mix(800,-500,pr(u,.2,1.4)),0,3);nobo(t,{ph:-u*9,v:9,d:{m:'worry',aL:-.3,aR:-.3,lean:-.1}});kaze(t,6);hud(18880*(1-eio(pr(u,0,1.35))),{map:0})}else if(u<2.5){soraL(t,0,0);nobo(t,{ph:0,st:1,lo:0,x:1100,y:905,d:{m:'ok'},o:{s:0},...(1?{k:.001}:{})});dan(0,{x:1130,y:905,lo:0});c.save();rim('lawn',905);c.restore();toire(700,910,1.25,Math.sin(t*22)*.012);note('……ふぅ',1010,420,84,{k:back(pr(u,1.8,2)),tape:0,r:-.05})}else{const q=pr(u,2.5,4.4);soraL(t,q,u*900);if(q>.5)umi(t,mix(1300,800,pr(q,.5,1)),0,3);nobo(t,{ph:u*9,v:9,d:{m:'angry'}});kaze(-t,0);hud(18880*eio(q),{map:0})}},
 b26(t){const p=Math.sin(t*5)*.03;fujiK(t,0,1,()=>tatu(t,{m:'worry',lean:.12+p,aL:.5,aR:.5}));hud(18880)},
 // ---- 3. 空気が ない ----
 c0(t){const u=Z('c0');sora({...S2,sc:u*30});umi(t,860,u*60,2);nobo(t,{ph:u*1.3,d:{m:'worry',lean:.1}});hud(18880+eio(len('c0'))*25365)},
 c1(t){up(t,'c1','#7fb4dc',{m:'worry',aL:.5,aR:.5,lean:Math.sin(t*3)*.03})},
 c2(t){bg('cream');clerkS(400,480,.82);const f=(x,n,s)=>{panel(x,440,360,460,'#a9d6f1',()=>{for(let i=0;i<n;i++){const X=(hash(i*3+x)-.5)*300+Math.sin(t*2+i)*8,Y=(hash(i*3+1+x)-.5)*400+Math.cos(t*2.3+i)*8;disc(X,Y,15,'#fffdf4',5)}});note(s,x,740,64,{tape:0,r:0})};f(980,36,'地上');const u=pv('c2',.25,2.4);if(u>0)at(0,0,1,()=>f(1480,12,'ここ'))},
 c3(t){sora({...S2,sc:0});umi(t,860,0,2);tatu(t,{m:'worry',lean:.06});const u=back(pv('c3',.3));fieldS(1240,mix(-300,330,Math.min(1,u)),.75);hud(44245)},
 c4(t){const u=Z('c4');sora({...S2,sc:0});umi(t,860,0,2);tatu(t,{m:u>1.1?'ok':'wow',aL:u<1.1?1.2:.25,aR:u<1.1?1.2:.25});if(u<1.1)helm(640,880-(1-pr(u,.2,1.05)**2)*760,1,0);if(u>1.05&&u<1.7)for(let i=0;i<8;i++){const a=i*P2/8,r=200+(u-1.05)*300;star4(640+Math.cos(a)*r,520+Math.sin(a)*r,20*(1.7-u)*2,'#fffbe6')}hud(44245)},
 c5(t){sora({...S2,sc:Z('c5')*40});umi(t,860,Z('c5')*50,2);nobo(t,{q:'c5',v:2.8,d:{m:'ok',aL:2.5,aR:2.5}});hud(44245+Z('c5')*3)},
 c6(t){const u=Z('c6');sora({...S3,sc:u*30});for(let i=0;i<5;i++)puff(((i*470-u*90)%2350+2350)%2350-200,960+hash(i)*90,70,i+30);const q=pr(u,.2,3.2);spr('hikoki',mix(2150,850,q),mix(930,1010,q),400,{id:821,r:-.02});nobo(t,{ph:u*2,d:{m:u>1?'wow':'ok'}});hud(6e4+u*1e4)},
 c7(t){sk(t,'c7',{aL:.9,aR:.9})},
 c7a(t){const u=Z('c7a');sk(t,'c7a',{m:'wow',aL:.3,aR:2.7+Math.sin(u*9)*.25})},
 c8(t){sora({...S4});tatu(t,{m:'ok'});hud(1e5);kuro(t,1160,300,.68)},
 c9(t){const u=Z('c9');sora({...S4});dan(0,{});const Q=u>1.4;spr('yakan',1170,628+0,230,{id:822,r:Q?Math.sin(t*38)*.02:0});if(Q)steam(1170,360,.95,t,5);for(let i=0;i<6&&Q;i++){const e=(t*1.6+i/6)%1;disc(1170+(hash(i)-.5)*110,400-e*70,8*(1-e)+3,'#e8f6ff',4)}fig(640,880,1,{m:Q?'wow':'ok',aR:Q?1.9:1.2});hud(1e5)},
 c10(t){sk(t,'c10',{},()=>{spr('yakan',330,560,300,{id:823,r:Math.sin(t*38)*.03});steam(330,220,.95,t,5)})},
 c11(t){bg('kraft');clerkS(960,500,1.15)},
 c12(t){const u=t-v_('c12');sora({...S4});cam(1000,560,1.35,()=>{dan(0,{});fig(790,814,1,{m:'flat',aR:1.35});spr('yakan',1080,682,240,{id:822,r:Math.sin(t*38)*.015});steam(1080,410,.8,t,5);const[a,b]=handR(790,814,1,1.35);hand(a,b,24)})},
 c13(t){bg('cream');clerkS(400,480,.82);spr('yakan',1000,700,340,{id:824,r:Math.sin(t*38)*.015});steam(1000,300,.9,t,5);note('地上 100度',1480,310,78,{k:pv('c13',.22,.3),tape:0,r:-.03});note('ここ 約35度',1480,520,78,{k:pv('c13',.22,1.5),tape:0,r:.03,bg:YE})},
 c14(t){const u=eio(len('c14'));cam(960,mix(540,430,u),1.12,()=>{sora({...S4,b:'#22508f',stars:.9});tatu(t,{m:'wow'})})},
 c15(t){sora({...S4,b:'#22508f',stars:.9});glow(960,150,420,.9,'255,250,225');disc(960,150,58,'#fffbe0',10);tatu(t,{m:'flat'});kuro(t,1260,250,.6);hud(1e5,{map:0})},
 // ---- 4. 宇宙なのに ----
 d0(t){const u=Z('d0');sora({...S5,sc:u*8});if(u<1.5)nobo(t,{ph:u*2,d:{m:'ok'}});else tatu(t,{m:'ok'},{ph:3});hud(1e5+eio(pr(u,0,1.6))*4e5);kuro(t,1230,290,.68)},
 d1(t){KEY.d0(t)},
 d2(t){sk(t,'d2',{m:'wow'})},
 d3(t){const u=Z('d3'),q=pr(u,.35,1.15);sora({...S5});const y=u<.35?0:-Math.sin(q*Math.PI)*190;tatu(t,{m:u<.35?'angry':q<1?'wow':'flat',aL:q<1?2.6:.3,aR:q<1?2.6:.3},{});},
 d4(t){up(t,'d4','#0b1330',{m:'flat'})},
 d5(t){bg('cream');clerkS(400,480,.82);const bar=(x,h,s,col,k)=>{paper(()=>c.rect(x-90,760-h*k,180,h*k),col,14);note(s,x,850,62,{tape:0,r:0})};bar(960,560,'地上','#8a94a6',1);bar(1400,543,'ここ','#ffae1a',eio(pr(t,v_('d5')+.4,v_('d5')+1.1)));cardN(1400,150,pv('d5',.25,1.6),'97%',{z:110,col:RE})},
 d6(t){sk(t,'d6',{m:'angry'})},
 d7(t){const u=Z('d7');sora({...S5,sc:u*8});hitoU(mix(2100,1050,out(pr(u,.1,3))),mix(330,300,u/3),.85,-.25+Math.sin(u*1.2)*.12,Math.sin(t*5));tatu(t,{m:u>1?'wow':'flat',aR:u>1.2?1.9:.25})},
 d8(t){const u=Z('d8');sora({...S5});hitoU(mix(1050,760,u/2),250,.85,-.2+Math.sin(u*1.2)*.12,Math.sin(t*5));c.save();fig(640,1350,1.9,{m:'wow',aL:.6,aR:2.5});c.restore();rim('navy',928)},
 d9(t){sora({...S5});hitoU(mix(740,520,Z('d9')/2),270,.85,-.12,Math.sin(t*5));tatu(t,{m:'flat'},{x:300,y:1050});kuro(t,1300,330,.85)},
 d10(t){up(t,'d10','#0b1330',{m:'wow',aL:.7,aR:.7})},
 d11(t){uchu(t);const cx=1160,cy=520,R=215,u=Z('d11'),a=-1.9+u*1.25;chi(cx,cy,R);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=6;c.setLineDash([20,18]);c.beginPath();c.arc(cx,cy,330,0,7);c.stroke();c.setLineDash([]);const x=cx+Math.cos(a)*330,y=cy+Math.sin(a)*330;const k=pr(t,v_('d11')+.2,v_('d11')+.7),k2=pr(t,v_('d11')+1.8,v_('d11')+2.2);arrow([x,y],[x-Math.sin(a)*190,y+Math.cos(a)*190],15,YE,Math.max(.02,k),71);if(k2>0)arrow([x,y],[x-Math.cos(a)*110,y-Math.sin(a)*110],15,RE,k2,73);hitoU(x,y,.42,a+1.57,Math.sin(t*5));clerkS(400,500,.8)},
 d12(t){sora({...S5});tatu(t,{m:'angry',aL:.3,aR:-.2});const[X]=[0];hud(5e5)},
 d13(t){const u=Z('d13');sora({...S5});const q=eio(pr(u,.2,2));glow(1150,mix(700,170,q),900*q+1,.9,'255,240,200');disc(1150,mix(860,170,q),70,'#fffbe0',12);tatu(t,{m:u>1.8?'worry':'ok'})},
 d14(t){sk(t,'d14',{aL:2.8,aR:2.8},()=>{c.save();c.globalCompositeOperation='multiply';const g=c.createLinearGradient(W,0,300,0);g.addColorStop(0,'rgba(255,90,40,.8)');g.addColorStop(1,'rgba(255,200,150,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.restore()})},
 d15(t){sk(t,'d15',{aL:.1,aR:.1},()=>{c.save();c.globalCompositeOperation='color';c.fillStyle='rgba(80,140,235,.8)';c.fillRect(0,0,W,H);c.restore();shiver(960,1300,2)})},
 d16(t){fill('#1b3f8f');c.fillStyle='#e8622c';c.beginPath();c.moveTo(1010,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(910,H);c.closePath();c.fill();c.save();fig(960,905,1.35,{m:'worry',aL:.4,aR:.4});c.restore();c.save();c.globalCompositeOperation='multiply';c.beginPath();c.moveTo(0,0);c.lineTo(1010,0);c.lineTo(910,H);c.lineTo(0,H);c.clip();c.fillStyle='rgba(120,150,255,.6)';c.fillRect(0,0,1010,H);c.restore();cardN(1490,420,pv('d16',.22,.35),'120度',{z:150,col:RE});cardN(430,420,pv('d16',.22,2.0),'−150度',{z:150,col:'#1d5f9a'});note('ひなた',1490,620,70,{k:pv('d16',.2,.1),tape:0});note('日かげ',430,620,70,{k:pv('d16',.2,1.6),tape:0});kuro(t,960,110,.30)},
 d17(t){up(t,'d17','kraft',{m:'worry',aL:.8,aR:.8})},
 d18(t){bg('cream');clerkS(960,520,1.2)},
 d19(t){sk(t,'d19',{aL:.6,aR:2.7},()=>{const u=Math.max(0,t-v_('d19'));dama(1500+u*80,240+u*u*420,62)})},
 d20(t){const u=Z('d20'),q=pr(u,.1,2.9);sora({...S5,hz:mix(760,560,q),gl:1.4});const x=mix(700,1080,q),y=mix(160,640,q*q),h=pr(q,.45,.8);if(h>0){for(let i=0;i<9;i++)fade((1-i/9)*h*.8,()=>{c.fillStyle=['#ffd76a','#ff9a3a','#e8562c'][i%3];c.beginPath();c.arc(x-i*26-hash(i+Math.floor(t*12))*14,y-i*40,54*(1-i/11),0,7);c.fill()});glow(x,y,260,.7*h,'255,170,80')}dama(x,y,46,h)},
 d21(t){bg('kraft');clerkS(420,480,.85);const u=pr(t,v_('d21'),e_('d21'));line([[1200,180],[1200,800]],16,'#faf7ee');line([[1200,180],[1200,800]],7,'#8a94a6');chi(1200,840,90);dama(1200,mix(190,740,u*u),40,u);cardN(1560,420,pv('d21',.25,.3),'約10分',{z:120,col:RE})},
 d22(t){const u=Z('d22'),q=pr(u,.5,1.25);niwa(t,()=>{paper(()=>c.ellipse(1080,892,190,30,0,0,7),'#fbf7ec',14);const b=u>1.25?Math.abs(Math.sin(Math.min(1,(u-1.25)/.5)*Math.PI))*70:0;if(u>.5){if(q<1)line([[1080-60,mix(-300,800,q)-260],[1080,mix(-300,800,q)]],26,'rgba(255,190,110,.7)');dama(1080,q<1?mix(-300,836,q*q):836-b,52,1)}if(u>1.3)steam(1080,770,.9,t,2);if(u>1.25&&u<1.6)for(const e of[-1,1])star4(1080+e*(130+(u-1.25)*200),840-(u-1.25)*150,26*(1.6-u)*2.5,'#fff')},{d:1,st:1})},
 d23(t){niwa(t,()=>{paper(()=>c.ellipse(1080,892,190,30,0,0,7),'#fbf7ec',14);dama(1080,836,52,1);steam(1080,770,.9,t,2)},{d:1,st:1});kuro(t,1560,330,.72)},
 // ---- 5. かるくなる ----
 e0(t){const u=Z('e0'),q=len('e0'),n=Math.max(1,Math.min(365,Math.round((5e5+eio(q)*3.13e7)/86400)));uchu(t,{v:30});chi(430,mix(1250,1090,q),mix(900,560,q));nobo(t,{ph:u*3,x:900,y:740,d:{m:q>.6?'worry':'ok'}});hud(5e5+eio(q)*3.13e7);note(n+'日め',1420,300,120,{tape:0,r:.03,bg:YE})},
 e1(t){uchu(t);chi(430,1090,560);tatu(t,{m:'worry',lean:.08},{x:900,y:740});hud(3.18e7);kuro(t,1420,280,.68)},
 e2(t){uchu(t);chi(430,1090,560);tatu(t,{m:'ok',aL:2.4,aR:2.4},{x:900,y:740});hud(3.18e7)},
 e3(t){bg('cream');clerkS(420,480,.85);line([[1240,800],[1240,210]],22,'#faf7ee');line([[1240,800],[1240,210]],10,'#8a94a6');const q=eio(pr(t,v_('e3'),v_('e3')+.5));line([[1240,800],[1240,800-10*q]],10,RE);chi(1240,850,84);moonD(1240,170,58);disc(1240,788,16,RE,7);cardN(1560,640,pv('e3',.25,.2),'60分の1',{z:110,col:RE})},
 e4(t){sk(t,'e4',{aL:1.2,aR:1.2})},
 e5(t){bg('cream');clerkS(400,470,.8);const w=(x,k,s,kg)=>{paper(()=>c.roundRect(x-150,780,300,60,14),'#5b6472',13);fig(x,782,k,{m:'ok'},{s:1});note(s,x,900-0,58,{tape:0,r:0})};w(980,.9,'地上');at(0,0,1,()=>w(1460,.9,'ここ'));const u=pv('e5',.25,1.7);cardN(1460,200,u,'4分の1',{z:100,col:RE})},
 e6(t){up(t,'e6','#0b1330',{m:'wow'})},
 e7(t){const u=Z('e7'),q=pr(u,.8,2.1);uchu(t);chi(430,1090,560);const s=eio(q)*4;nobo(t,{ph:s,v:9,x:900,y:740-Math.sin(q*Math.PI)*260+0,st:1,d:{m:u<.8?'angry':'wow',aL:q>0&&q<1?2.6:.3,aR:q>0&&q<1?2.6:.3},mid:0})},
 e8(t){sk(t,'e8',{m:'ok'})},
 e9(t){bg('kraft');clerkS(400,470,.8);chi(860,800,104);const L=[[1090,1.0],[1330,.62],[1540,.36],[1720,.2]];L.forEach(([x,k],i)=>{const u=back(pr(t,v_('e9')+.3+i*.45,v_('e9')+.5+i*.45));const y=760-i*150;if(u>0)at(x,y,u,()=>{paper(()=>{c.moveTo(-90*k,60*k);c.lineTo(-60*k,-60*k);c.lineTo(60*k,-60*k);c.lineTo(90*k,60*k);c.closePath();c.moveTo(30*k,-80*k);c.arc(0,-80*k,30*k,0,7)},'#5b6472',12)})})},
 e10(t){uchu(t);chi(430,1090,560);tatu(t,{m:'angry',aL:2.4,aR:2.4},{x:900,y:740});hud(3.18e7)},
 e11(t){const u=Z('e11'),q=len('e11'),b=u*.95%1;uchu(t,{v:60});chi(mix(430,300,q),mix(1090,800,q),mix(560,190,eio(q)));const ph=u*7;dan(ph,{x:900,y:740});fig(900,740-Math.sin(b*Math.PI)*mix(120,300,q),1,{m:'ok',aL:1+Math.sin(b*3.1)*1.5,aR:1+Math.sin(b*3.1)*1.5,wk:.3});hud(3.2e7+eio(q)*1.48e8)},
 e12(t){deep(t,[300,800],[1600,170],190,46);tatu(t,{m:'ok'},{x:900,y:740});hud(1.8e8);kuro(t,1330,230,.6);cardN(1420,560,pv('e12',.25,3.0),'44分の1',{z:96,col:RE})},
 e12a(t){const u=t-s_('e12a');deep(t,[300,800],null,190,46);eisei(mix(2100,1210,out(pr(u,0,1.6))),190,.62,-.12+Math.sin(t*1.2)*.03);tatu(t,{m:'wow',aR:1.8},{x:900,y:740})},
 e12b(t){deep(t,[300,800],null,190,0);eisei(1210-Z('e12b')*20,190,.62,-.12+Math.sin(t*1.2)*.03);tatu(t,{m:'ok'},{x:900,y:740});kuro(t,500,280,.56)},
 e12c(t){deep(t,[300,800],null,190,0);eisei(1150-Z('e12c')*20,190,.62,-.12+Math.sin(t*1.2)*.03);tatu(t,{m:'wow'},{x:640,y:900});fieldS(1480,760,.62)},
 e12d(t){up(t,'e12d','kraft',{m:'worry'})},
 e13(t){const u=Z('e13');deep(t,[300,800],[1600,170],190,46);tatu(t,{m:'angry',aL:-.3,aR:-.3},{x:900,y:740+Math.sin(pr(u,.1,1)*Math.PI)*0})},
 e22(t){bg('cream');clerkS(960,540,1.15)},
 e14(t){tobu(t)},e15(t){tobu(t)},e16(t){tobu(t);kuro(t,1330,260,.68);cardN(1400,620,pv('e16',.25,.2),'25秒',{z:120,col:RE})},e17(t){tobu(t)},e18(t){tobu(t);kuro(t,1330,260,.68)},e19(t){tobu(t);note('いか',1300,330,110,{k:pv('e19',.2,.9),tape:0,r:-.04})},e20(t){tobu(t);kuro(t,1330,260,.68);note('かいだん',1440,590,110,{k:pv('e20',.2,.1),tape:0,r:.04})},e21(t){tobu(t)},
 // ---- 6. さかさま ----
 f0(t){const u=Z('f0'),q=len('f0');deep(t,[250,820],[mix(1560,1480,q),mix(230,260,q)],mix(120,92,q),mix(80,128,q));const y=mix(0,-150,eio(pr(u,1.6,3.6)));dan(u<1.6?u*4:6.4,{x:900,y:740});fig(900,740+y,1,{m:u>1.8?'wow':'ok',aL:u>1.6?1.5+Math.sin(t*3)*.3:.5,aR:u>1.6?1.5-Math.sin(t*3)*.3:.5,wk:u>1.6?Math.sin(t*2.4)*.3:0,lean:u>1.6?Math.sin(t*1.3)*.1:0});hud(1.8e8+eio(pr(u,0,2.4))*1.52e9)},
 f1(t){uku(t,{m:'wow',aL:2.3,aR:2.3});hud(1.7e9)},
 f2(t){hippari(t);clerkS(960,220,.55)},
 f3(t){hippari(t,{tk:1})},f4(t){hippari(t);clerkS(740,230,.6);cardN(1200,240,pv('f4',.22,.3),'引き分け',{z:90,col:RE})},
 f5(t){uku(t,{m:'angry',aL:.4,aR:2.6})},
 f6(t){const u=Z('f6');mawaru(t,eio(pr(u,.9,3.0)),0,{m:u>.8?'wow':'angry',aL:u>.8?2.3+Math.sin(t*9)*.3:.3,aR:u>.8?2.3-Math.sin(t*9)*.3:1.2})},
 f7(t){sk(t,'f7',{},()=>{chi(330,190,150)})},
 f8(t){bg('cream');clerkS(400,480,.82);chi(1660,220,90);moonD(900,760,150);line([[1580,290],[1040,680]],26,'#faf7ee');line([[1580,290],[1040,680]],14,'#a9713f');arrow([1400,500],[1130,695],20,RE,eio(pr(t,v_('f8')+1.1,v_('f8')+1.7)),75);cardN(1000,320,pv('f8',.25,.2),'月の 勝ち',{z:100,col:RE})},
 f9(t){sk(t,'f9',{m:'ok'})},
 f10(t){const u=Z('f10');suberu(t,0,{m:u>.6?'ok':'wow',aL:2.3+Math.sin(t*7)*.3,aR:2.3-Math.sin(t*7)*.3},{ph:u*u*3.2,my:800-u*20,mr:150+u*14});kaze2(t,u*6)},
 f11(t){const u=Z('f11');suberu(t,0,{aL:2.5+Math.sin(t*9)*.3,aR:2.5-Math.sin(t*9)*.3},{ph:u*24,my:720,mr:220});kaze2(t,18)},
 f12(t){const u=Z('f12');suberu(t,0,{m:u>1.2?'flat':'ok',aL:u>1.2?1.4:2.4,aR:u>1.2?1.4:2.4},{ph:u*26,my:720,mr:240});kaze2(t,18);kuro(t,1200,330,.72)},
 f13(t){up(t,'f13','#0b1330',{m:'wow',aL:1.2,aR:1.2},()=>kaze2(t,18))},
 f14(t){bg('kraft');clerkS(420,480,.85);cardN(1260,360,pv('f14',.25,.6),'1秒に 2.3km',{z:140,col:RE});const u=(t*1.6)%1;moonD(900,760,110);line([[1700,690],[1030,690+40]],8,'rgba(60,40,20,.35)');fig(mix(1800,1080,u),830,.42,{m:'wow',lean:-.4,aL:2.4,aR:2.4},{s:1})},
 f15(t){sk(t,'f15',{})},
 f16(t){const u=Z('f16');suberu(t,0,{m:'wow',aL:2.5,aR:2.5},{ph:u*26,my:640,mr:330});kaze2(t,18);fieldS(1330,mix(-250,330,back(pv('f16',.25))),.7)},
 f17(t){const u=Z('f17'),q=out(pr(u,.2,3.4)),D=26*(3.2*q);suberu(t,0,{m:u<3.2?'angry':'flat',aL:u<3.2?1.2:.3,aR:u<3.2?1.2:.3,lean:mix(-.42,.30,pr(u,0,.4))*(1-pr(u,3.1,3.5)),wk:u<3.2?.55:0},{ph:D,my:mix(640,600,q),mr:mix(330,430,q)});kaze2(t,18*(1-q));if(u>.25&&u<3.4)for(let i=0;i<14;i++){const e=(t*2.4+hash(i))%1,a=-.5+hash(i+3)*.8;fade((1-e)*(1-pr(u,2.6,3.4)),()=>star4(800+Math.cos(a)*e*330,770+Math.sin(a)*e*240,20*(1-e)+6,['#ffd76a','#ff9a3a','#fff'][i%3]))}},
 f18(t){suberu(t,0,{m:'worry',aL:-.35,aR:-.35,lean:0,wk:0},{ph:0,my:600,mr:430,bk:()=>{steam(620,730,.85,t,1);steam(900,730,.85,t,4)}})},
 // ---- 7. たりない ----
 g0(t){const u=Z('g0'),q=eio(pr(u,.2,2.8));cam(mix(1100,960,q),mix(420,540,q),mix(1.5,1,q),()=>tarinai(t,{m:q>.6?'ok':'wow',aL:.4,aR:.4},{ex:mix(1040,620,q),ey:mix(330,452,q)}))},
 g1(t){sk(t,'g1',{m:'ok'})},
 g2(t){const u=Z('g2');tarinai(t,{m:u>1.4?'wow':'ok',aL:.3,aR:.3,lean:u>1.2?-.1*pr(u,1.2,1.6):0})},
 g3(t){cam(830,590,1.16,()=>tarinai(t,{m:'worry',aL:.6,aR:.6}))},
 g4(t){tarinai(t,{m:'worry'},{f:()=>{const u=eio(pr(t,v_('g4')+.2,v_('g4')+.8));pen([[462,540],[462,mix(540,915,u)]],12,RE,1,77);pen([[422,540],[502,540]],12,RE,1,78);if(u>.95)pen([[422,915],[502,915]],12,RE,1,79);cardN(225,720,pv('g4',.22,.5),'2m30cm',{z:62,col:RE})}});kuro(t,1230,580,.62)},
 g5(t){bg('kraft');fieldS(420,470,.85);panel(1300,520,900,640,'#1a1d36',()=>{for(let i=0;i<22;i++)star4((hash(i)-.5)*880,(hash(i+5)-.5)*560-60,5+hash(i+9)*6,'#fff6d8');chi(320,-220,60);c.save();c.translate(0,0);c.fillStyle='#b5b3ac';c.fillRect(-450,190,900,200);c.fillStyle='#8f8d88';for(const[x,w]of[[-300,90],[120,130],[340,60]]){c.beginPath();c.ellipse(x,250,w,18,0,0,7);c.fill()}c.restore();ura(0,{x:-60,y:190,k:.5,hi:0})},.02);note('60年まえ',930,190,66,{tape:0,r:-.06,bg:YE,k:pv('g5')})},
 g6(t){uchu(t);const u=eio(pr(t,v_('g6')+.6,e_('g6')));chi(330,620,190);const x=mix(1280,1480,u);fade(.4,()=>moonD(1280,560,120));tuki(x,560,120);arrow([1280,760],[1500,760],18,YE,Math.max(.02,u),81);cardN(1390,880,pv('g6',.22,1.4),'1年に 約3.8cm',{z:86,col:RE});kuro(t,800,250,.62)},
 g7(t){sk(t,'g7',{m:'angry',aL:2.6,aR:1.5})},
 g7a(t){bg('cream');clerkS(420,480,.85);moonD(1300,430,220);cardN(1300,790,pv('g7a',.25,1.2),'体重 6分の1',{z:110,col:RE})},
 g7b(t){tarinai(t,{m:'worry',aL:1.0+Math.sin(t*4)*.2,aR:1.0-Math.sin(t*4)*.2})},
 g7c(t){tarinai(t,{m:'worry'});kuro(t,1230,580,.62)},
 g8(t){const u=Z('g8'),q=pr(u,.6,3.1),y=u<.6?452:mix(452,905,q*q)-Math.sin(pr(u,.6,1.5)*3.14)*70,x=mix(630,330,pr(u,.6,3.1));tarinai(t,{},{me:0,f:()=>{fig(x,y,.62,{m:q>0&&q<1?'wow':'angry',aL:q>0&&q<1?1.7+Math.sin(t*7)*.5:-.2,aR:q>0&&q<1?1.7-Math.sin(t*7)*.5:-.2,wk:q>0&&q<1?Math.sin(t*3)*.35:0});if(q>=1){const w=u-3.1;for(let i=0;i<10;i++){const a=-(.2+i/9*2.74);fade(1-pr(w,.5,1.3),()=>disc(x+Math.cos(a)*(60+w*230),900+Math.sin(a)*(20+w*70),13,'#c9c6bc',4))}}}})},
 g9(t){tarinai(t,{},{me:0,f:()=>fig(330,905,.62,{m:'flat'})})},
 g10(t){const u=Z('g10');getu(t,()=>{const x=mix(420,1130,pr(u,.1,2.4)),n=Math.floor((x-360)/92);for(let i=0;i<n;i++)asi(400+i*92,902+(i%2?13:-13),.8,1.45);const h=u<2.4;fig(x,905-(h?Math.abs(Math.sin(u*4.2))*56:0),1,{m:h?'ok':'wow',wk:h?Math.sin(u*4.2)*.4:0,aL:h?.6:.3,aR:h?.6:.3})},{back:()=>chi(1560,190,112)})},
 g11(t){getu(t,()=>{for(let i=0;i<8;i++)asi(400+i*92,902+(i%2?13:-13),.8,1.45);fig(1130,905,1,{m:'wow',aL:1.3,aR:.4})},{back:()=>chi(1560,190,112)})},
 g12(t){bg('cream');clerkS(420,480,.85);panel(1270,400,720,430,'#aeaca5',()=>{c.globalAlpha=.4;c.drawImage(IM.moonG,-400,-260,900,520);c.globalAlpha=1;asi(-90,20,2.0,-.12);asi(120,-10,2.0,.1)});cardN(1270,800,pv('g12',.25,1.8),'100万年',{z:140,col:RE})},
 g13(t){getu(t,()=>{for(let i=0;i<8;i++)asi(400+i*92,902+(i%2?13:-13),.8,1.45);fig(1130,905,1,{m:'ok',aL:.3,aR:2.7})},{back:()=>chi(1560,190,112)})},
 g14(t){nigao(t,pr(Z('g14'),.2,2.9),1)},
 g15(t){nigao(t,1);fig(300,905,.9,{m:'worry',aL:.4,aR:.4})},
 g16(t){nigao(t,1);kuro(t,1600,330,.7)},
 // ---- 8. 月で お月見 ----
 h0(t){const u=Z('h0');omi(t,{m:'ok',aL:.3,aR:u>2.4?2.6:.3},{kd:back(pr(u,.4,.7)),ks:back(pr(u,1.3,1.6))})},
 h1(t){omi(t,{m:'ok',aL:2.6,aR:2.6})},
 h2(t){const u=Z('h2');const s=Math.sin(u*2.2);cam(900+s*120,540,1.12,()=>omi(t,{m:u>2.6?'worry':'ok',lean:s*.1,aR:u>.6&&u<2.6?2.7:.3}))},
 h3(t){up(t,'h3','#0b1330',{m:'worry'})},
 h4(t){omi(t,{m:'worry'});kuro(t,1560,320,.72)},
 h5(t){const u=eio(len('h5'));cam(mix(960,820,u),mix(540,700,u),mix(1,1.6,u),()=>omi(t,{m:'flat',lean:.0}))},
 h6(t){cam(960,560,1,()=>getu(t,()=>{fig(820,1300,2.1,{m:'flat',aR:1.45});const[X,Y]=handR(820,1300,2.1,1.45);c.fillStyle='#8f8d86';c.beginPath();c.ellipse(X+14,Y-44,58,26,0,0,7);c.fill();for(let i=0;i<30;i++){const e=(t*.42+hash(i))%1;disc(X+14+(hash(i+3)-.5)*90,Y-30+e*e*420,5+hash(i)*5,'#5f5d57',2)}hand(X,Y,46)}));rim('kraft',928)},
 h7(t){omi(t,{m:'worry',aL:1.0,aR:1.0})},
 h8(t){bg('kraft');clerkS(420,480,.85);const u=eio(pr(t,v_('h8')+.2,v_('h8')+1));moonD(1290,470,310);at(1240,560,1.25,()=>{fade(.75*(1-u),()=>usagi(0,60,1.0))});note('もよう',1290,860,84,{k:pv('h8',.2,.3),tape:0,r:-.03,bg:YE})},
 h9(t){omi(t,{m:'ok',aL:.3,aR:2.4},{te:1})},
 h10(t){const u=Z('h10'),q=u<.5?0:Math.min(1,Math.abs(Math.sin((u-.5)*5.2))),a=mix(1.15,2.0,q);cam(960,600,1.3,()=>getu(t,()=>{fig(960,1190,1.7,{m:q>.9?'flat':'wow',aR:a});const[x,y]=handR(960,1190,1.7,a);dama(x-34,y-46,50);hand(x,y,36);if(q>.93)for(const e of[-1,0,1])pen([[1185+e*26,560-e*4],[1215+e*44,510+Math.abs(e)*14]],10,YE,1,85+e)}))},
 h11(t){up(t,'h11','#0b1330',{m:'flat',aR:2.0},()=>{const[x,y]=handR(960,1270,2.2,2.0);dama(x-46,y-54,60);hand(x,y,46)})},
 h12(t){const u=Z('h12'),q=eio(pr(u,.2,3.6));cam(mix(700,960,q),mix(800,540,q),mix(1.7,1,q),()=>getu(t,()=>{fig(470,905,.8,{back:1,aL:.2,aR:.2});dango(900,905,.72);susuki(730,905,.72,0)},{hy:760,back:()=>chi(1230,330,235)}))},
 h13(t){getu(t,()=>{fig(470,905,.8,{back:1});dango(900,905,.72);susuki(730,905,.72,0)},{hy:760,back:()=>chi(1230,330,235)})},
 h13a(t){getu(t,()=>{fig(470,905,.8,{m:'ok',aR:1.7});dango(900,905,.72);susuki(730,905,.72,0)},{hy:760,back:()=>chi(1230,330,235)})},
 h13b(t){bg('kraft');clerkS(560,500,.95);chi(1330,470,260);note('お地球見',1330,830,96,{tape:0,k:pv('h13b')})},
 h14(t){uchu(t);chi(1360,480,300);tuki(780,480,82);note('月から見た 地球',1360,860,62,{tape:0,r:0,k:pv('h14')});note('地球から見た 月',760,690,56,{tape:0,r:0,k:pv('h14',.25,.5)});kuro(t,330,300,.6);cardN(820,190,pv('h14',.25,2.4),'約4倍',{z:110,col:RE})},
 h14a(t){getu(t,()=>{fig(470,905,.8,{back:1});dango(900,905,.72);susuki(730,905,.72,0)},{hy:760,back:()=>chi(1230,330,235)})},
 h14b(t){const u=Z('h14b');getu(t,()=>{fig(470,905,.8,{back:1});dango(900,905,.72);susuki(730,905,.72,0)},{hy:760,back:()=>{chi(1230,330,235);c.save();c.strokeStyle='#fff';c.lineWidth=7;c.setLineDash([26,20]);c.beginPath();c.arc(1230,330,275,0,7);c.stroke();c.restore()}});kuro(t,760,210,.52)},
 h14c(t){up(t,'h14c','#0b1330',{m:'ok',aL:.3,aR:.3})},
 h15(t){omi(t,{m:'flat'})},
 h16(t){tarinai(t,{},{me:0,f:()=>fig(960,905,.7,{m:'wow',back:1})});kuro(t,1340,580,.62)},
 h17(t){sk(t,'h17',{m:'angry'})},
 h18(t){const u=pr(t,v_('h18')+.5,v_('h18')+1.1);getu(t,()=>{ere(1330,905,.95,{op:eio(u),lab:'▼ 地球'});fig(800,905,1,{m:'wow',aL:.6,aR:.6});fieldS(560,300,.62)},{back:()=>chi(1620,170,80)})},
 h19(t){sk(t,'h19',{m:'angry'})},
 h20(t){const u=Z('h20');uchu(t);chi(960,1400,mix(560,600,u/3));for(let i=0;i<12;i++){const e=(t*1.5+hash(i))%1;line([[hash(i+4)*W,mix(1200,-200,e)],[hash(i+4)*W,mix(1200,-200,e)-140]],6,'rgba(255,255,255,.45)')}line([[960,-50],[960,780]],24,'#faf7ee');line([[960,-50],[960,780]],12,'#8892a8');at(960+Math.sin(t*9)*2,790,1,()=>ere(0,0,.95,{op:.999,lab:'▼ 地球',in:()=>fig(0,-14,.78,{m:'ok'})}));kuro(t,1500,330,.72);cardN(420,430,pv('h20',.25,.4),'約80日',{z:120,col:RE})},
 h21(t){const u=Z('h21');uchu(t);chi(960,1360,mix(600,680,u/2));for(let i=0;i<12;i++){const e=(t*1.5+hash(i))%1;line([[hash(i+4)*W,mix(1200,-200,e)],[hash(i+4)*W,mix(1200,-200,e)-140]],6,'rgba(255,255,255,.45)')}cam(960,560,1.35,()=>{line([[960,-50],[960,780]],24,'#faf7ee');line([[960,-50],[960,780]],12,'#8892a8');at(960,800,1,()=>ere(0,0,.95,{op:.999,lab:'▼ 地球',in:()=>fig(0,-14,.78,{m:'ok',aL:2.5,aR:2.5})}))})},
 // ---- 9. うち ----
 j0(t){const u=eio(len('j0'));cam(mix(960,1080,u),mix(400,560,u),mix(1.3,1.06,u),()=>uti(t,{m:'ok'}))},
 j1(t){uti(t,{m:'ok'})},
 j2(t){const u=Z('j2'),a=u<1?mix(.3,2.25,eio(pr(u,.2,.9))):2.25;uti(t,{m:u>1.1?'ok':'wow',aR:a},{te:a,ko:u<1.2})},
 j3(t){uti(t,{m:'ok',aR:1.4},{te:1.4})},
 j4(t){ticket2(t,s_('j4'),[['月を 近くで',-210,92,INK],['見たい',-80,96,INK]],'お庭へ どうぞ',TM.stampT||e_('j4')+.4)},
 // ---- おまけ ----
 m0(t){niwa(t,()=>{fig(620,905,1,{m:'ok'})},{d:1,st:1})},
 m1(t){niwa(t,()=>{fig(620,905,1,{m:'flat'});fieldS(1500,430,.75)},{d:1,st:1});note('＋12段',1500,700,84,{k:pv('m1',.2,.6),tape:0,r:-.03,bg:YE})},
 m2(t){sk(t,'m2',{m:'angry'})},
 m3(t){const u=Z('m3');niwa(t,()=>{},{d:1});nobo(t,{ph:u*1.6,x:1180,y:900,st:1,k:.9,rail:0,d:{},o:{s:0},...{}} ,1);},
 fin(t){fini(t)}};
// 高くとんで、なかなか下りてこない
function tobu(t){const a=s_('e14')+.25,b=e_('e21')-.55,q=pr(t,a,b),h=4*q*(1-q);uchu(t,{v:4});chi(300,mix(800,870,h),mix(190,170,h));tuki(1600,170+0,46);const g=740+h*900;if(g<1400){dan(0,{x:900,y:g})}const on=q>0&&q<1,y=on?mix(740,560,Math.min(1,h*3)):740;fig(900,y,1,{m:t<e_('e14')-2?(on?'wow':'angry'):q>=1?'flat':t>s_('e19')?'worry':'flat',aL:on?1.1+Math.sin(t*1.7)*.35:.3,aR:on?1.1-Math.sin(t*1.7)*.35:.3,wk:on?Math.sin(t*1.5)*.22:0,lean:on?Math.sin(t*.9)*.14:0});if(q>=1&&t<b+.4)for(const e of[-1,1])star4(900+e*(80+(t-b)*300),735,22,'#fff')}
const uku=(t,d={})=>{deep(t,[250,820],[1480,260],92,128);dan(0,{x:900,y:740});fig(900,590+Math.sin(t*1.6)*14,1,{wk:Math.sin(t*2.4)*.3,lean:Math.sin(t*1.3)*.1,...d})};
function hippari(t){uchu(t);chi(270,650,170);tuki(1650,650,120);const s=Math.sin(t*3)*10;for(const[a,b,k]of[[460,800,-1],[1510,1120,1]]){line([[b+s,705],[a,705]],30,'#faf7ee');line([[b+s,705],[a,705]],16,k<0?'#4f8fe0':'#e6c65a');const e=k<0?-1:1;paper(()=>poly([[a+e*70,705],[a-e*10,657],[a-e*10,753],[a+e*70,705]]),k<0?'#4f8fe0':'#e6c65a',12)}fig(960+s,930,.9,{m:talk('client')?'ok':'worry',aL:1.55,aR:1.55,wk:.1})}
// 足あとの にがお絵（黒井のつもり）
function nigao(t,q,me){c.save();nigao0(t,q,me);c.restore()}
function nigao0(t,q,me){fill('#b9b7b0');c.save();c.globalAlpha=.2;c.drawImage(IM.moonG,-60,-40,2100,1160);c.restore();c.translate(0,-64);const P=[];for(let i=0;i<26;i++){const a=i/26*P2-1.57;P.push([960+Math.cos(a)*(330+Math.sin(a*3)*34),500+Math.sin(a)*(300+Math.cos(a*2)*36),a+1.57])}for(let i=0;i<9;i++){const a=i/9*P2;P.push([905+Math.cos(a)*105,440+Math.sin(a)*72,a+1.57])}P.push([930,450,.4]);for(let i=0;i<6;i++)P.push([850+i*46,650+Math.sin(i*1.3)*26,1.5]);for(let i=0;i<4;i++){P.push([570-i*6,430+i*46,.1]);P.push([1356+i*10,400+i*46,-.1])}for(let i=0;i<4;i++)P.push([975+(i%2?26:-14),830+i*44,.2]);const n=Math.floor(P.length*q);for(let i=0;i<n;i++)asi(P[i][0],P[i][1],.78,P[i][2]);if(me){const p=P[Math.min(P.length-1,n)];const b=q<1?Math.abs(Math.sin(t*9))*26:0;fig(p[0],p[1]+20-b,.55,{m:q<1?'ok':'flat',wk:q<1?Math.sin(t*9)*.4:0,aL:1,aR:1})}}
// 月の上の お月見
function omi(t,d={},o={}){getu(t,()=>{const kd=o.kd??1,ks=o.ks??1;fig(760,905,1,d);if(kd>0)dango(1130,905,.95*kd,{n:o.te?5:6});if(ks>0)susuki(1330,905,.95*ks,0);if(o.te){const[a,b]=handR(760,905,1,2.4);dama(a+26,b-30,38);hand(a,b,24)}})}
function uti(t,d={},o={}){niwa(t,()=>{susuki(1640,905,1,t);dango(1440,905,1,{n:o.te?5:6});clerkS(1760,520+0,.0001);fig(1010,905,1.1,d);if(o.te&&o.ko){const[a,b]=handR(1010,905,1.1,o.te);dama(a-6,b-26,40);hand(a,b,24)}},{mx:1300,my:220,mr:66})}
// うさぎが のぼる
function noboU(t,ph,y=800){dan(ph,{x:900,y,k:.9});const w=SW*.9,h=SH*.9;for(let i=0;i<4;i++){const X=640+i*340,f=(ph+i*.37)%1,j=Math.sin(f*Math.PI)*70,k0=Math.round((X-900)/w),Y=y-(X-900)/w*h;usagi(X,Y+6,.82,j,{kine:i==1,dan:i==3||i==0})}}
KEY.m3=t=>{const u=Z('m3');soraL(t,.2,u*120);noboU(t,u*1.7);kuro(t,560,250,.6)};
function fini(t){const u=Z('fin'),q=eio(pr(u,3.4,7.5)),z=mix(1,1.0,q);if(u<3.2){c.drawImage(IM.starN,-100,-80,2300,1240);glow(1560,230,520,.4,'255,240,200');tuki(1560,230,mix(110,120,u/3));noboU(t,u*1.7);return}
 niwa(t,()=>{susuki(1640,905,1,t);dango(1440,905,1,{n:Math.max(2,5-Math.floor(Math.max(0,u-5)/2.4))});fig(850,905,1.05,{m:'ok',aR:.25});clerkS(600,470,.46);fieldS(1500,300,.42)},{st:1,mx:1235,my:200,mr:86});for(let i=0;i<5;i++){const e=((u-3.2)*.085+i*.17);if(e<0||e>=1)continue;const s=e*(tooiP.length-1),j=Math.min(tooiP.length-2,Math.floor(s)),f=s-j,A=tooiP[j],B=tooiP[j+1],k=mix(A[2],B[2],f)/300;usagi(mix(A[0],B[0],f),mix(A[1],B[1],f),k,Math.abs(Math.sin(t*6+i))*40,{fl:B[0]<A[0],kine:i==1,dan:i==2})}
 const g=pr(u,10.2,11.4);if(g>0)fade(g*.55,()=>usagi(1228,238,.30,0,{kine:1}));fade(1,()=>{});if(u>12.9)dark(pr(u,12.9,14.2))}
