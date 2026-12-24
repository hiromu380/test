// 第24号「恐竜を 飼いたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1480,700,'a1','#ffe0a0'],['黒井',560,820,'a2','#fbf7ec',.04],['サテ',560,800,'a10','#cfe0fa']];
const HB=[['#d9a03a','#e2ac4a'],['#2f7f86','#3b8e95'],['#7a4a2a','#885636'],['#3a4a8a','#475898'],['#4a7a3a','#588a46']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['たまごを あたためて います','ポチを 早送りして います','大きい ふくろを さがして います','ポチだけ 40年 早送りして います','せんたくものを ひろって います'][n-1],b=>{const y=b*18;
 if(n==1){wara(1400,830,1.3);ani('hen',1400,500-y*.3,250);tamago(1400,620-y*.3,1.15,{r:Math.sin(u*6)*.05})}
 if(n==2){botan(1400,600,1.5,Math.sin(u*14)>.4?1:0);for(let i=0;i<4;i++){const f=(u*.9+i/4)%1;note((i+1)+'さい',1400+(i%2-.5)*560,mix(560,240,f),60,{tape:0,k:Math.min(1,f*5,(1-f)*5),r:(i%2-.5)*.2})}}
 if(n==3){kon(1400,840,1.1);const s=1+Math.sin(u*5)*.05;at(1400,430-y,s,()=>{paper(()=>{c.moveTo(-70,-90);c.lineTo(70,-90);c.lineTo(86,90);c.lineTo(-86,90);c.closePath()},'#e8eef2',10);tx('小',0,8,84,'#7a8a96',{f:DG})})}
 if(n==4)pochi(1560,850,.72,{g:.75,ph:u*.9,v:1});
 if(n==5){for(let i=0;i<5;i++)at(1130+i*140,430+(i%2)*170-Math.abs(Math.sin(u*5+i))*30,1.3,()=>fuku(['#e2705a','#f2c14a','#5f9ac0','#fbf0cf','#7ab07a'][i],i),Math.sin(u*4+i)*.2)}},{bp:[112,150,120,160,132][n-1]});
const kaC=(t,k,f,b='cream',x=480,y=480,z=.95)=>ck(t,b,f,x,y,z);
const fd=(t,k,b)=>{bg(b);rays([b=='navy'?YE:'#fff6d8',RE][0]);fieldS(960,480,1.3)};
const Q=(t,k,a,d=.25)=>back(pr(t,v_(k)+a,v_(k)+a+d));
const park=(X,f,o={})=>{nag('parkB',X,{y:-60,b:o.b});michi(X,{y:800,col:'#cda878',ln:0});if(f)f()};
const sya=u=>u>0&&u<.5?Math.sin(u*70)*14*(1-u/.5):0;
const yure=(u,f)=>{c.save();c.translate(0,sya(u));f();c.restore()};
const KEY={
 o0(t){const u=Z('o0'),q=eio(pr(u,.2,1.5)),w=pr(u,1.9,5.0);niw(t,()=>{pochi(mix(1750,1330,q),1010,1.45,{g:1,ph:u*.7,v:u<1.5?.7:0,ar:w>0?.9+Math.sin(u*11)*.75:0,nk:w>0?-150:-110,hd:w>0?-.12:0,ly:.3});fig(560,932,.62,{m:'ok',aL:.2,aR:u>1.4?1.5:.2});},{ie:0})},
 o1(t){sk(t,'o1',{m:'wow',aL:.4,aR:1.9})},
 o2(t){ck(t,'navy',0,960,500,1.1)},
 ttl(t){const u=Z('ttl'),X=u*170;park(X,()=>{});mul('#fff2b0',.2);
  const ti=(s,x,y,z,col,i0)=>[...s].forEach((h,i)=>at(x+i*z*1.02,y,back(pr(u,.1+(i+i0)*.1,.34+(i+i0)*.1)),()=>{sh(22,10,.5);tx(h,0,0,z,col,{f:DG,sw:z*.19,st:'#15131c'})},-.05));
  run(1500,935,.8,u*3.2,{ku:0,v:.42,m:'ok'});line([[1440,810],[1150,560]],7,RE);pochi(900,940,.66,{g:.6,fl:1,ph:u*.62,v:.9});ti('恐竜を',330,190,230,'#fff',0);ti('飼いたい',1130,250,210,YE,3)},
 // ---- 1. えらぶ ----
 a0(t){const u=Z('a0');park(0,()=>{const dx=mix(-200,2200,pr(u,.4,3.0)),cx=mix(2150,-200,pr(u,2.2,6.6)),h=mix(-200,2300,pr(u,4.2,7.6));ani('nekoT',cx,840,190,{l:1,h:-Math.abs(Math.sin(u*7))*10});fig(960,935,1.15,{m:u<3?'ok':u<5.4?'wow':'worry',aL:.25,aR:u>1&&u<4?1.2+Math.sin(u*10)*.2:.25});ani('dogR',dx,935,300,{h:-Math.abs(Math.sin(u*12))*26});ani('hen',h,945,170,{h:-Math.abs(Math.sin(u*11))*12})})},
 a1(t){up(t,'a1','kraft',{m:'worry',aL:.3,aR:.3})},
 a2(t){ck(t)},
 a3(t){sk(t,'a3',{m:'wow',aL:2.4,aR:2.4})},
 a4(t){kaC(t,'a4',()=>{const k='a4';for(const[n,x,y,z,i]of[['kubi',1230,430,.42,0],['tuno',1640,440,.42,1],['ita',1240,690,.5,2]])at(x,y,Q(t,k,.2+i*.2),()=>ryu(n,0,0,z));at(1650,690,Q(t,k,.8),()=>pochi(0,0,.36,{air:1,kubi:0}));cardN(1430,850,Q(t,k,1.0),'1000種類 以上',{z:100,col:RE})},'navy')},
 a5(t){const u=Z('a5'),S=[['kubi',560,430,.62,0],['tuno',1420,430,.72,1],['ita',540,820,.72,2]];bg('kraft');const j=u<1.6?0:u<3.1?1:u<4.6?2:3,P=[[540,290],[1400,290],[540,700],[1420,650]];
  S.forEach(([n,x,y,z,i])=>panel(x,y-150,820,390,['#cfe2ea','#f6e3b8','#dce8c4'][i],()=>ryu(n,i==0?30:20,150,z*(i==0?.86:1)*(j==i?1.04+Math.sin(u*9)*.02:1))));panel(1420,670,820,390,'#f3cdbd',()=>pochi(60,176,.44*(j==3?1.05+Math.sin(u*9)*.02:1),{kubi:0,mo:j==3&&u>5.6?.5+.5*Math.sin(u*8):0,tw:Math.sin(u*6)*20}));
  if(j<3)maru(...P[j],400,190,pr(u,[.4,1.7,3.2][j],[.8,2.1,3.6][j]),YE);else maru(1420,670,420,205,eio(pr(u,5.0,5.7)))},
 a6(t){sk(t,'a6',{m:'wow',aL:.3,aR:1.9})},
 a7(t){kaC(t,'a7',()=>pochi(1400,820,.56,{kubi:0}))},
 a7a(t){kaC(t,'a7a',()=>{const k='a7a',q=eio(pr(t,v_(k)+.9,v_(k)+3.0));eha('fern2',1400,440,860,1,.02);c.save();c.beginPath();c.rect(980,180,840,530);c.clip();pochi(mix(1480,2300,q),720,.55,{kubi:0,fl:1,ph:t*.8,v:q>0&&q<1?1:0});c.restore();cardN(1400,820,Q(t,k,.3),'約6600万年 前',{z:104,col:RE})},'navy')},
 a7b(t){up(t,'a7b','cream',{m:'worry',aL:.2,aR:.2})},
 a8(t){sk(t,'a8',{m:'wow',aL:.3,aR:1.6})},
 a9(t){ck(t,'navy',0,960,500,1.1)},
 a10(t){fd(t,'a10','navy')},
 a11(t){const u=Z('a11');heya(t,()=>{wara(1180,930,1.15);const q=pr(u,.2,.9),y=mix(-260,770,q*q),b=u>.9&&u<1.4?Math.sin((u-.9)/.5*Math.PI)*60:0;tamago(1180,y-b,.76,{r:u<1.4?u*2-2.8:Math.sin(u*2)*.03});fig(640,935,1.2,{m:u<.9?'ok':u<2.6?'wow':'ok',aL:.3,aR:u>1.6?1.2:.3});if(u>1.2)for(let i=0;i<5;i++)star4(1180+Math.cos(i*1.26+u)*190,740+Math.sin(i*1.26+u)*150,16+8*Math.sin(u*8+i),YE)})},
 a12(t){kaC(t,'a12',()=>{const k='a12';tamago(1280,470,1.45);line([[1530,238],[1530,702]],10,INK);for(const y of[238,702])line([[1506,y],[1554,y]],10,INK);at(1720,560,Q(t,k,.5),()=>{paper(()=>tamP(25,33),'#fbf3e4',9);note('ニワトリ',0,86,38,{tape:0})});cardN(1330,830,Q(t,k,1.0),'約43cm',{z:130,col:RE})})},
 a13(t){up(t,'a13','cream',{m:'flat',aL:.2,aR:.2},()=>{const q=back(pr(Z('a13'),.35,.6));at(1480,330,q,()=>{for(const[x,y,r]of[[-250,190,16],[-200,140,26]])disc(x,y,r,'#fffdf6',7);disc(0,0,190,'#fffdf6',10);paper(()=>crv([[-130,-20],[-90,-90],[10,-96],[110,-60],[126,30],[60,86],[-40,80],[-120,50]]),'#fdfdfd',0);c.strokeStyle='rgba(120,90,50,.35)';c.lineWidth=6;c.beginPath();crv([[-130,-20],[-90,-90],[10,-96],[110,-60],[126,30],[60,86],[-40,80],[-120,50]]);c.stroke();disc(0,0,46,'#f6b52a',0)})})},
 a14(t){ck(t,'navy',0,960,500,1.1)},
 // ---- 2. うまれる ----
 b0(t){const u=Z('b0'),h=u>3.4;heya(t,()=>{const T=()=>tamago(1080,770,.76,{r:Math.sin(u*2.4)*.03});wara(1080,932,1.2);T();if(u<4.9)fig(u<2.6?790:mix(790,560,eio(pr(u,2.6,3.4))),935,1.2,u<2.6?{m:u%1.2<.6?'ok':'flat',aL:.4,aR:1.15}:{m:'flat',aL:.2,aR:.2});else fig(560,935,1.2,{m:'wow',aL:.3,aR:1.1});if(h){const q=pr(u,3.6,4.7),z=pr(u,4.7,5.2);ani('hen',mix(1950,1290,q)+(z>0?mix(0,-206,z):0),935-(z>0?mix(0,300,z)+Math.sin(z*Math.PI)*110:0),230,{l:1,h:q<1?-Math.abs(Math.sin(u*13))*12:0});if(z>=1)T()}},{})},
 b1(t){up(t,'b1','kraft',{m:'ok',aL:.3,aR:.3})},
 b2(t){ck(t)},
 b3(t){up(t,'b3','cream',{m:'worry',aL:.2,aR:.2})},
 b4(t){const u=Z('b4'),s=(u>.6&&u<1.2)||(u>1.8&&u<2.5)||(u>3&&u<3.9)?Math.sin(u*44)*.07:0,o=u>3.9,k=1.55;cam(960,540,1+.06*pr(u,0,3.9),()=>{c.drawImage(IM.heyaR,-160,-330,2240,1487);c.fillStyle='rgba(255,246,226,.2)';c.fillRect(-300,-400,2600,1900);rim('floorW',868);wara(960,950,2.0);if(!o)tamago(960,640,k,{c:u<.9?0:u<2.1?.35:u<3.3?.7:1,r:s});else{tamago(960,640,k,{kr:0,top:0});const q=back(pr(u,3.95,4.4));at(1000,mix(760,560,q),1,()=>{c.save();c.beginPath();c.rect(-900,-1200,1800,1200+mix(-120,80,q));c.clip();paper(()=>c.roundRect(-52,-20,130,260,40),PC[0],14);c.restore();at(20,-30,.92,()=>atama({g:0,mo:u>4.6?.5+.5*Math.sin(u*9):0}))});c.save();c.beginPath();c.rect(0,650,W,500);c.clip();tamago(960,640,k,{kr:0,top:0});c.restore();const f=u-3.9;if(f<1.6){c.save();at(960+f*380,640-f*520+f*f*620,1,()=>{c.save();c.rotate(f*3);c.beginPath();c.rect(-220,-300,440,290);c.clip();tamago(0,0,k);c.restore()});c.restore()}}})},
 b5(t){sk(t,'b5',{m:'wow',aL:2.5,aR:2.5})},
 b6(t){kaC(t,'b6',()=>{const k='b6';pochi(1460,700,.58,{g:0,kubi:0});line([[1016,760],[1848,760]],10,INK);for(const x of[1016,1848])line([[x,738],[x,782]],10,INK);cardN(1465,850,Q(t,k,1.2),'約90cm',{z:110,col:RE})})},
 b7(t){up(t,'b7','kraft',{m:'ok',aL:.3,aR:.3},()=>pochi(1590,914,.46,{g:0,kubi:0,air:1,bl:'ok'}))},
 b8(t){kaC(t,'b8',()=>pochi(1410,860,.66,{g:0,kubi:0}),'navy')},
 b9(t){up(t,'b9','cream',{m:'ok',aL:.3,aR:.3},()=>{at(1500,470,back(pr(Z('b9'),.5,.75)),()=>{c.strokeStyle='#faf7ee';c.lineWidth=62;c.beginPath();c.ellipse(0,-40,150,110,0,0,7);c.stroke();c.strokeStyle=RE;c.lineWidth=38;c.stroke();disc(0,118,74,YE,12);tx('ポチ',0,122,60,INK,{f:DG})})})},
 b10(t){sk(t,'b10',{m:'wow',aL:.3,aR:1.7})},
 b11(t){const u=Z('b11'),g=u>2.0,s=g?Math.sin(u*34)*pr(u,2,2.2)*(1-pr(u,3.4,3.6)):0,x=600,a=1.12,[hx,hy]=handR(x,935,1.2,a),k=.46,K=k*1.6,nk=((935+30*K-hy)/k-640)/.757,off=640*0+(400*k+262*.74*K),px=mix(1640,hx+off+(u<2?70*(1-pr(u,1.8,2)):0),eio(pr(u,.2,1.8)));heya(t,()=>{fig(x,935,1.2,{m:g?'wow':'ok',aL:g?1.8:.3,aR:u<3.4?a+s*.03:mix(a,1.9,eio(pr(u,3.4,3.7)))});if(g&&u<3)for(let i=0;i<5;i++){const A=-1.9+i*.42;line([[hx+Math.cos(A)*150,hy+Math.sin(A)*150],[hx+Math.cos(A)*215,hy+Math.sin(A)*215]],10,YE)}const G=u<3.4?gunte(hx+20+s*5,hy,1):0;pochi(px+s*5,935,k,{g:0,ph:u*1.2,v:u<1.8?.8:0,mo:u<1.5?0:u<2?.8:u<3.4?.3:.22+.1*Math.sin(u*20),nk:u>1.2?nk*pr(u,1.2,1.7):0,bl:u>3.4?'ok':0,mono:g?L=>gunte(-262*L+20/K,22,1/K,0):0});})},
 b12(t){up(t,'b12','kraft',{m:'worry',aL:.2,aR:2.5})},
 b13(t){ck(t,'navy',0,960,500,1.1)},
 b13a(t){const u=Z('b13a');netA(t,u,{pq:eio(pr(u,.4,2.4))})},
 b13b(t){netA(t,Z('b13b')+7,{pq:1,z:1.42,x:680,cy:690,m:'ok'})},
 b14(t){up(t,'b14','cream',{m:'ok',aL:.3,aR:.3})},
 b15(t){kaC(t,'b15',()=>{const k='b15';line([[960,700],[1810,700]],14,'#faf7ee');for(const[x,z,g,s,i]of[[1010,.12,0,'0さい',0],[1230,.26,.4,'',1],[1590,.44,1,'大人',2]])at(x,690,Q(t,k,.2+i*.35),()=>{pochi(0,0,z,{g,air:1});if(s)note(s,0,62,44,{tape:0})});cardN(1400,890,Q(t,k,1.4),'約40年',{z:100,col:RE})},'navy')},
 b16(t){up(t,'b16','kraft',{m:'worry',aL:.2,aR:.2})},
 b17(t){kaC(t,'b17',()=>{const k='b17';at(1390,430,Q(t,k,.1),()=>{paper(()=>c.ellipse(0,0,330,270,0,0,7),'#d9b98a',16);for(let i=0;i<9;i++){c.strokeStyle=i%2?'rgba(110,70,34,.75)':'rgba(140,96,54,.6)';c.lineWidth=5+i%3*2;c.beginPath();c.ellipse(0,0,310-i*24,252-i*20,0,0,7);c.stroke()}c.fillStyle='#7a4a2a';c.beginPath();c.ellipse(0,0,86,66,0,0,7);c.fill();const q=eio(pr(t,v_(k)+.7,v_(k)+2.4));for(let i=0;i<9;i++)if(q*9>i){c.fillStyle=RE;c.beginPath();c.arc(96+i*25,0,8,0,7);c.fill()}});note('足の骨の 切り口',1390,770,50,{tape:0});note('1本＝1年',1390,870,56,{tape:0,k:Q(t,k,1.6),bg:YE})},'navy')},
 b18(t){fd(t,'b18','navy')},
 b19(t){const u=Z('b19'),p=u>1.5;heya(t,()=>{botan(1130,880,1.25,p?1-pr(u,1.9,2.1):0);pochi(1690,935,.40,{g:0,m:0});const a=u<1.1?2.3:p?1.02:mix(2.3,1.02,pr(u,1.3,1.5));fig(790,935,1.2,{m:p?'wow':'ok',aL:.3,aR:a});if(p)for(let i=0;i<16;i++){const f=pr(u,1.6+i*.13,3.0+i*.13);if(f>0&&f<1)note((i%12+1)+'月',mix(1180,1080+hash(i)*860,f),mix(700,-120,f)-Math.sin(f*3)*60,64,{tape:0,r:f*5*(hash(i+3)-.5)})}})},
 // ---- 3. こども ----
 c0(t){const u=Z('c0'),q=eio(pr(u,.3,2.6));niw(t,()=>{pochi(mix(2400,1180,q),935,.62,{g:.3,ph:u*.9,v:q<1?1:0,mo:u>3?.4+.4*Math.sin(u*7):0,tw:u>3?Math.sin(u*9)*50:0});fig(430,935,.86,{m:u>1?'wow':'ok',aL:.3,aR:u>2.6?1.3+Math.sin(u*9)*.2:.3})},{ix:1690});hud('5さい')},
 c1(t){sk(t,'c1',{m:'wow',aL:2.4,aR:2.4})},
 c2(t){const u=Z('c2'),d=u>1.6&&u<2.5,z=u>2.05;niw(t,()=>{if(!z)osara(640,935,.92);fig(330,935,.86,{m:z?'wow':'ok',aL:.3,aR:z?1.6:.8});const n=eio(pr(u,1.5,1.9))*(1-eio(pr(u,2.3,2.8)));pochi(1190,935,.62,{g:.3,nk:-560*n,hd:-.35*n,mo:u<1.4?0:u<2.05?1:u<2.4?.1:u>2.9&&u<3.8?.18+.18*Math.sin(u*22):0,bl:u>2.9?'ok':0,tw:Math.sin(u*8)*40});},{ix:1720})},
 c3(t){up(t,'c3','kraft',{m:'flat',aL:.2,aR:.2})},
 c4(t){kaC(t,'c4',()=>{const k='c4',q=pr(t,v_(k)+.7,v_(k)+1.8),y=pr(t,v_(k)+1.9,v_(k)+3.3);at(1560,480,1.35,()=>{paper(()=>crv([[-20,-90],[60,-70],[160,20],[210,220],[230,700],[0,700],[-20,240],[-40,100]]),lerpC(PC[0],PC[1],.6),16);if(q>=1&&y<1){c.save();c.beginPath();crv([[-20,-90],[60,-70],[160,20],[210,220],[230,700],[0,700],[-20,240],[-40,100]]);c.clip();c.fillStyle='rgba(20,60,80,.35)';c.beginPath();c.ellipse(mix(30,110,y),mix(70,420,y),70,54,.9,0,7);c.fill();c.restore()}atama({g:.6,mo:q<.9?.95:.95*(1-pr(q,.9,1)),bl:q>=1?'ok':0,mono:q>0&&q<1?L=>spr('nikuA',mix(-520,-40,q),mix(70,58,q),mix(210,130,q),{b:7,r:-.2+q*.3}):0})});if(q<=0)spr('nikuA',1560-520*1.35,480+70*1.35,284,{b:7,r:-.2})})},
 c5(t){const u=Z('c5'),f=u-1.5;bg('kraft');at(1180,470,1.75,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[420,60],[420,420],[60,420],[-20,240],[-40,100]]),lerpC(PC[0],PC[1],.46),16);atama({g:.46,mo:.75+.1*Math.sin(u*6),nuke:u>1.5,lx:u>1.5?-.5:-.2,ly:u>1.5?.4:0})});rim('navy',918);const y=f<0?560:Math.min(850,560+f*f*900),b=f>.57&&f<.95?Math.sin((f-.57)/.38*Math.PI)*90:0;if(f>=0)ha_(700,y-b,1.05,Math.min(f,.95)*4.4);if(f>1)for(let i=0;i<5;i++)star4(700+Math.cos(i*1.26+u)*150,840+Math.sin(i*1.26+u)*110,16+8*Math.sin(u*8+i),YE)},
 c6(t){sk(t,'c6',{m:'wow',aL:.3,aR:2.3})},
 c7(t){kaC(t,'c7',()=>{const k='c7',w=t-v_(k);paper(()=>c.roundRect(1010,560,780,190,60),'#e58a90',14);for(let i=0;i<5;i++){const a=i==2,f=a?pr(w,.5,1.0):0,n=a?eio(pr(w,1.1,1.8)):1;if(a&&f<1)fade(1-f,()=>at(1100+i*150,540-f*220,1.15,()=>ha_(0,0,1,Math.PI)));c.save();c.beginPath();c.rect(900,0,1000,600);c.clip();at(1100+i*150,540+(1-n)*190,1.15,()=>ha_(0,0,1,Math.PI));c.restore()}})},
 c8(t){up(t,'c8','cream',{m:'ok',aL:.3,aR:.3})},
 c9(t){const u=Z('c9'),X=u*260;park(X,()=>{const cx=mix(1900,-500,pr(u,1.2,6.4));ani('nekoT',mix(1700,2300,pr(u,1.2,2)),835,170,{h:-Math.abs(Math.sin(pr(u,.7,1.2)*Math.PI))*160});ani('capyA',cx+300,850,250);line([[1395,740],[1010,470]],7,RE);pochi(820,940,.78,{g:.45,fl:1,ph:u*.62,v:.95});ani('hen',760,505-Math.abs(Math.sin(u*3.9))*6,150);run(1450,940,1.0,u*3.9,{ku:0,v:.42,m:'ok'})});hud('時速 約4.6km')},
 c10(t){up(t,'c10','kraft',{m:'ok',aL:.3,aR:.3})},
 c11(t){kaC(t,'c11',()=>{const k='c11',w=(t-v_(k))*70;for(const y of[440,790])line([[920,y],[1840,y]],12,'#faf7ee');c.save();c.beginPath();c.rect(900,0,1020,1080);c.clip();run(1040+w,436,.62,t*4,{ku:0,v:.42,m:'ok'});pochi(1060+w,786,.40,{g:1,fl:1,ph:t*.62,v:.9,air:1});c.restore();cardN(1610,240,Q(t,k,.9),'時速 約4.6km',{z:62});cardN(1610,872,Q(t,k,1.3),'時速 約4.6km',{z:62,col:RE})},'navy')},
 c12(t){sk(t,'c12',{m:'wow',aL:2.4,aR:2.4})},
 c13(t){const u=Z('c13'),s=eio(pr(u,.4,1.1))*(1-eio(pr(u,2.9,3.4))),f=pr(u,1.9,2.25);park(120,()=>{pochi(900,935,.78,{g:.45,fl:1,sit:.42*s,tw:s*-120,bl:s>.8?'ok':0});if(f>0){kon(330,mix(700,940,f*f),.86);if(f>=1&&u<2.7)for(let i=0;i<6;i++)moku(330+(i-2.5)*80,930-(u-2.25)*90,34,'#e8d3ae',.6*(1-pr(u,2.25,2.7)))}fig(1640,935,.95,{m:u<2.25?'flat':'wow',aL:.3,aR:.3});if(u>3.4)hukuro(1722,800,.42*back(pr(u,3.4,3.6)))})},
 c14(t){up(t,'c14','cream',{m:'worry',aL:.2,aR:2.4},()=>{const[a,b]=handR(960,1270,2.2,2.4);hukuro(a+6,b+96,.8);hand(a,b,42)})},
 c15(t){kaC(t,'c15',()=>{const k='c15';kon(1400,640,1.5);line([[1175,700],[1625,700]],10,INK);for(const x of[1175,1625])line([[x,678],[x,722]],10,INK);cardN(1400,840,Q(t,k,1.3),'44cm',{z:130,col:RE})})},
 c16(t){fd(t,'c16','navy')},
 c17(t){const u=Z('c17'),x=mix(700,2300,eio(pr(u,.7,3.5)));park(120,()=>{pochi(620,935,.78,{g:.45,fl:1,bl:'ok',tw:Math.sin(u*9)*40});at(x+330,935,1,()=>{kon(0,-120,.8);paper(()=>{c.moveTo(-190,-130);c.lineTo(190,-130);c.lineTo(130,-40);c.lineTo(-130,-40);c.closePath()},'#4a8a5a',12);line([[-180,-120],[-330,-190]],20,'#faf7ee');line([[-180,-120],[-330,-190]],10,'#8a6440');disc(60,-34,34,'#3a3d48',10)});at(x-60,740+Math.sin(u*14)*8,1,()=>fieldS(0,0,.62));fig(1560,1000,.95,{m:'ok',aL:.3,aR:u>.7?2.4+Math.sin(u*10)*.2:.3})})},
 // ---- あそぶ ----
 p0(t){const u=Z('p0'),f=pr(u,1.1,2.1),n=u>2.1;niw(t,()=>{const X=mix(560,880,f),Y=mix(700,470,f)-Math.sin(f*Math.PI)*230;fig(430,935,.86,{m:n&&u>2.6?'wow':'ok',aL:.3,aR:u<1.1?2.6:1.5});if(u<2.1)bou(X,Y+50,.55,0,u*6);pochi(1390,935,.70,{g:.42,mo:u<1.2?.1:u<2.08?.95:u<2.5?.25:u<3?.8:.1,nk:u>1.2&&u<2.6?20:0,tw:Math.sin(u*9)*40,bl:u>3.6?'ok':0});if(n&&u<2.5)for(let i=0;i<6;i++)star4(880+Math.cos(i)*110,480+Math.sin(i)*110,20,YE);if(u>2.5){const w=pr(u,2.5,2.9);bou(mix(880,790,w),mix(500,935,w*w),.55,1)}},{ix:1720})},
 p1(t){up(t,'p1','kraft',{m:'worry',aL:.2,aR:2.4},()=>{const[a,b]=handR(960,1270,2.2,2.4);bou(a,b-14,1.0,1,.1)})},
 p2(t){kaC(t,'p2',()=>{const k='p2',q=pr(t,v_(k)+.3,v_(k)+.6);at(1660,430,1.35,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[320,60],[320,700],[60,700],[-20,240],[-40,100]]),PC[1],16);atama({g:1,mo:mix(1,.18,q)})});bou(1330,mix(610,550,q),mix(1,.9,q),q);cardN(1330,850,Q(t,k,1.6),'約3.5トン',{z:120,col:RE})},'navy')},
 p3(t){sk(t,'p3',{m:'wow',aL:2.4,aR:2.4})},
 p4(t){const u=Z('p4'),q=eio(pr(u,.6,2.4)),z=eio(pr(u,3.0,4.2));niw(t,()=>{pochi(mix(2300,mix(1500,1270,z),q),935,.74,{g:.45,ph:u*.8,v:(q>0&&q<1)||(z>0&&z<1)?.8:0,nk:-150*z,hd:.04*Math.sin(u*2),lx:u<3?Math.sin(u*4)*.45:-.45});fig(520,935,.95,{m:'flat',aL:1.7,aR:1.7});for(const e of[-1,1])happa(520+e*(56+92*.95)*1.0,935-300,1,e)},{ix:1740})},
 p5(t){const u=Z('p5');if(IM.kraft)bg('cream');cam(960,540,1+.03*pr(u,0,2),()=>{fig(700,1270,2.0,{m:'flat',aL:.2,aR:.2});at(1560,520,1.35,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[420,60],[420,520],[60,520],[-20,240],[-40,100]]),lerpC(PC[0],PC[1],.45),16);atama({g:.45,lx:-.5})})});rim('kraft',918)},
 p6(t){ck(t,'navy',0,960,500,1.1)},
 p7(t){kaC(t,'p7',()=>{const k='p7';at(1560,480,1.35,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[320,60],[320,700],[60,700],[-20,240],[-40,100]]),PC[1],16);atama({g:1})});maru(1409,415,86,86,pr(t,v_(k)+.1,v_(k)+.45),YE);maru(1190,434,74,74,pr(t,v_(k)+.7,v_(k)+1.05),YE)},'navy')},
 p8(t){up(t,'p8','kraft',{m:'worry',aL:.2,aR:.2})},
 // ---- 4. 大きく なる ----
 d0(t){const u=Z('d0'),q=eio(pr(u,.8,1.8)),b=u>1.75&&u<2.2;heya(t,()=>{c.save();c.translate(0,b?sya(u-1.75):0);const x=1230,k=mix(.55,.98,q);fig(300,935,.72,{m:u<.8?'ok':'wow',aL:.3,aR:.3});pochi(x,945,k,{g:mix(.4,.72,q),nk:mix(0,-110,q)+(u>2.4?Math.sin(u*2)*14:0),tw:u>2.6?Math.sin(u*3)*90:0,hd:-.06*q,lx:u>2.4?Math.sin(u*2.2)*.5:-.2});if(u>1.8&&u<3.4)for(let i=0;i<7;i++)at(640+i*80+hash(i)*40,mix(60,960,pr(u,1.8+i*.06,2.7+i*.06)),1,()=>paper(()=>c.rect(-12,-9,24,18),'#e8dcc4',5),u*4+i);c.restore()});hud('15さい')},
 d1(t){up(t,'d1','cream',{m:'worry',aL:.2,aR:.2},()=>{at(1640,540,1.25,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[420,60],[420,520],[60,520],[-20,240],[-40,100]]),lerpC(PC[0],PC[1],.72),16);atama({g:.72,lx:-.5,mayu:-1})})})},
 d2(t){const u=Z('d2'),h=u>1.3,x=mix(900,2700,pr(u,.3,2.5));heya(t,()=>{if(h){const P=[[1180,300],[1290,190],[1420,230],[1560,130],[1700,220],[1850,200],[1900,420],[1860,600],[1900,866],[1180,866],[1120,700],[1170,520],[1110,400]];c.save();sh(20,0,.5);c.beginPath();poly(P);c.closePath();c.lineWidth=26;c.lineJoin='round';c.strokeStyle='#faf7ee';c.stroke();c.clip();c.drawImage(IM.niwaS,860,60,1500,805);c.restore()}pochi(x,945,.98,{g:.72,fl:1,ph:u*1.1,v:u>.3?1:0,nk:-110});if(h&&u<2.6)for(let i=0;i<14;i++){const f=pr(u,1.3,2.3+hash(i)*.3);at(1500+(hash(i)-.5)*900*(.4+f),300+hash(i+2)*400-Math.sin(f*2.6)*200+f*f*460,1,()=>paper(()=>c.rect(-32,-20,64,40),['#e8dcc4','#d9c6a0','#c9b48a'][i%3],7),f*7+i)}if(h&&u<2.4)for(let i=0;i<6;i++)moku(1240+i*120,820-(u-1.3)*60,80,'#efe6d2',.75*(1-pr(u,1.3,2.4)));fig(330,935,.72,{m:u<1.3?'flat':'wow',aL:.3,aR:h?1.4:.3})})},
 d3(t){ck(t,'navy',0,960,500,1.1)},
 d4(t){const u=Z('d4');niw(t,()=>{pochi(1130,940,.98,{g:.72,tw:Math.sin(u*7)*60,bl:'ok'});fig(330,935,.72,{m:'ok',aL:.3,aR:1.2+Math.sin(u*9)*.15})},{ix:1770,iw:420})},
 d5(t){sk(t,'d5',{m:'wow',aL:2.4,aR:2.4})},
 d6(t){const u=Z('d6'),q=pr(u,1.0,1.8)*(1-pr(u,4.6,5)),j=q*Math.sin(u*60)*3;c.save();c.translate(0,j);niw(t,()=>{if(q>0)koe(730,400,u-1,q);pochi(1180,940,.98,{g:.72,py:q*1.4,nk:-40,bl:u>1?'ok':0,hd:-.05});ani('hen',760,945,130,{h:-Math.abs(Math.sin(u*30))*10*q});fig(330,935,.72,{m:u<1.6?'ok':'wow',aL:.3+q*.5,aR:.3+q*.5});},{ix:1720});c.restore()},
 d7(t){const u=Z('d7');c.save();c.translate(Math.sin(u*70)*4,0);up(t,'d7','kraft',{m:'worry',aL:-.1,aR:-.1});c.restore()},
 d8(t){kaC(t,'d8',()=>{koe(1240,470,t,.8);pochi(1500,850,.66,{g:.8,bl:'ok',py:1.2})},'navy')},
 d9(t){up(t,'d9','cream',{m:'wow',aL:2.3,aR:2.3})},
 d10(t){kaC(t,'d10',()=>{const u=t-v_('d10');koe(1420,620,u,.9);at(1560,480,1.35,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[320,60],[320,700],[60,700],[-60,260],[-80-Math.sin(u*3)*16,120]]),PC[1],16);atama({g:1,bl:'ok',py:.8+.5*Math.sin(u*3)})})},'navy')},
 d11(t){up(t,'d11','kraft',{m:'flat',aL:.2,aR:.2})},
 d12(t){const u=Z('d12');niw(t,()=>{koe(760,420,u,.8);koe(400,720,u+.4,.6,'rgba(255,214,150,.9)');pochi(1180,940,.98,{g:.72,py:1+.5*Math.sin(u*6),nk:-40,bl:'ok'});ani('hen',790,945,130);fig(370,935,.72,{m:'flat',aL:.3,aR:.3})},{ix:1720,yo:0});mul('#ffc890',.35)},
 d13(t){const u=Z('d13'),x=mix(-500,430,eio(pr(u,.2,1.6))),n=Math.max(0,12-Math.floor(Math.max(0,u-2.4)*4.4));niw(t,()=>{at(x+140,935,1,()=>{for(let i=0;i<n;i++){const r=i<5?0:i<9?1:i<11?2:3,j=i-[0,5,9,11][r];spr('nikuA',-150+r*36+j*72,-150-r*66,150,{b:6,id:i,ay:.5})}paper(()=>c.rect(-230,-130,460,70),'#d9523b',12);for(const e of[-1,1])disc(e*140,-40,40,'#3a3d48',10)});at(x-240,700+Math.sin(u*9)*8,1,()=>fieldS(0,0,.55));const h=u>2.2&&u<5.1?.5+.5*Math.sin(u*14):0;pochi(1330,940,.98,{g:.72,nk:u>2.0?-300-60*h:0,hd:u>2?-.2:0,mo:u>2.2&&u<5.1?h:0,tw:Math.sin(u*8)*50})},{ie:0})},
 d14(t){kaC(t,'d14',()=>{const k='d14';for(let i=0;i<10;i++){const r=i<4?0:i<7?1:i<9?2:3,j=i-[0,4,7,9][r];const q=Q(t,k,.05+i*.06);at(1160+r*88+j*176,690-r*104,q,()=>spr('nikuA',0,0,260,{b:8,id:i,ay:.5}))}cardN(1420,850,Q(t,k,1.5),'約140kg',{z:130,col:RE})})},
 d15(t){up(t,'d15','cream',{m:'ok',aL:.3,aR:.3})},
 d16(t){kaC(t,'d16',()=>{const k='d16',q=pr(t,v_(k)+.1,v_(k)+1.2);hitoN(Math.floor(q*80),930,170,58,16);cardN(1370,820,Q(t,k,1.0),'約80人分',{z:120,col:RE})},'navy')},
 d17(t){const u=Z('d17');bg('kraft');rim('wood',880);const s=u<2.4?Math.sin(u*22)*.08:0;at(960,430,1.25,()=>{paper(()=>{c.moveTo(-150,-110);c.quadraticCurveTo(-240,60,-150,130);c.lineTo(150,130);c.quadraticCurveTo(240,60,150,-110);c.closePath()},'#d9523b',14);paper(()=>c.roundRect(-160,118,320,40,16),'#e8b83a',10);tx('おこづかい',0,10,58,'#fff',{f:DG});for(const e of[-1,1])disc(e*20,172,19,'#e8b83a',7)},s);for(const w of[90,70])line([[1960,-60],[1190,300]],w,w==90?'#faf7ee':'#e9930f');hand(1172,308,50);const f=u-1.3;if(f>0){const y=Math.min(840,640+f*f*700);disc(960,y-(f>.54&&f<.9?Math.sin((f-.54)/.36*Math.PI)*60:0),44,'#d9a23a',8);tx('10',960,y+3-(f>.54&&f<.9?Math.sin((f-.54)/.36*Math.PI)*60:0),46,'#7a4a12',{f:DG})}},
 d18(t){up(t,'d18','cream',{m:'angry',aL:.2,aR:.2})},
 d19(t){const u=Z('d19');if(u<4.2)jobA(t,u);else if(u<8.3)jobB(t,u-4.2);else jobC(t,u-8.3)},
 d20(t){fd(t,'d20','navy')},
 // ---- 5. 40年目 ----
 e0(t){const u=Z('e0'),d=u>1.0&&u<4.2?(u%1.05<.35?Math.sin((u%1.05)*70)*12*(1-(u%1.05)/.35):0):0,y=mix(0,560,eio(pr(u,4.4,7.0)));c.save();c.translate(0,d);nag('niwaS',0,{y:-60});c.fillStyle='#9fd0ee';c.fillRect(-100,-200,2200,100);c.translate(0,y);if(y>0){c.fillStyle='#8cc4ea';c.fillRect(-100,-700,2200,660);c.drawImage(IM.skyd,-100,-700,2200,700);mori()}rim('lawn',820);const q=pr(u,.4,3.9);pochi(mix(2900,1290,q),940,1.78,{g:1,ph:q*1.55,v:q<1?1:0,ly:y>400?.4:0});fig(430,935,.5,{m:u<1?'ok':'wow',aL:.3,aR:.3});c.restore();if(u<3)hud('40さい')},
 e1(t){sk(t,'e1',{m:'wow',aL:2.5,aR:2.5})},
 e2(t){kaC(t,'e2',()=>{const k='e2';pochi(1420,560,.60,{g:1});fig(1010,560,.166,{});line([[990,640],[1830,640]],10,INK);for(const x of[990,1830])line([[x,618],[x,662]],10,INK);cardN(1410,730,Q(t,k,.6),'約12m',{z:100});cardN(1410,890,Q(t,k,2.4),'約8トン',{z:110,col:RE})},'cream',400)},
 p9(t){sk(t,'p9',{m:'wow',aL:2.3,aR:2.3})},
 p10(t){const u=Z('p10'),X=u*1500,z=(u*1.55)%.5,d=z<.18?Math.sin(z*70)*9*(1-z/.18):0;c.save();c.translate(0,d);park(X,()=>{spd(t,6,'rgba(255,255,255,.45)',180,700,1500);pochi(mix(480,640,pr(u,0,4)),930,1.14,{g:1,fl:1,ph:u*1.55,v:1.25,nk:-30});run(mix(1560,1690,pr(u,0,4)),1000,.38,u*13,{ku:0,v:1,m:'angry'});ani('dogR',mix(-300,2500,pr(u,3.4,6.2)),975,150,{h:-Math.abs(Math.sin(u*13))*24})},{b:1});c.restore();hud('時速 約20km')},
 p11(t){kaC(t,'p11',()=>{const k='p11';pochi(1460,700,.62,{g:1,fl:1,ph:t*1.4,v:1.2});cardN(1430,840,Q(t,k,.9),'時速 約20km',{z:110,col:RE})},'navy')},
 p12(t){up(t,'p12','kraft',{m:'ok',aL:.3,aR:.3})},
 e2a(t){sk(t,'e2a',{m:'wow',aL:2.4,aR:2.4})},
 e2b(t){const u=Z('e2b'),f=u-2.7,b=f>0;niw(t,()=>{at(1760,520,1.55,()=>{paper(()=>crv([[-20,-90],[60,-70],[200,-10],[420,60],[420,520],[60,520],[-20,240],[-40,100]]),PC[1],16);atama({g:1,mo:u>1.4&&u<2.7?.2+.3*pr(u,1.4,2.6):b&&f<1?.12:0,ly:.35,bl:u>2&&u<2.7?1:0})});if(!b||f<.0)keki(840,820,1,u);else{keki(840-f*1500,820-f*700+f*f*200,1,u,1,-f*6)}paper(()=>c.rect(640,826,400,30),'#b98d5a',12);for(const x of[690,990])paper(()=>c.rect(x-14,850,28,120),'#a8703c',8);if(b&&f<1.2)for(let i=0;i<9;i++)line([[1260-f*700-i*70,620+i*34-(i%3)*60],[1100-f*900-i*70,620+i*34-(i%3)*60]],9,'rgba(255,255,255,.85)');fig(430,935+(b&&f<.6?0:0),.62,{m:b?'wow':'ok',aL:b?1.8:.3,aR:b?1.8:1.3})},{ie:0})},
 e2c(t){up(t,'e2c','kraft',{m:'flat',aL:.2,aR:.2})},
 e3(t){up(t,'e3','cream',{m:'ok',aL:.3,aR:1.5})},
 e4(t){sk(t,'e4',{m:'wow',aL:.3,aR:1.9})},
 e5(t){const u=Z('e5'),w=u>.5&&u<3.7,f=eio(pr(u,3.7,4.1)),sx=u>4.1&&u<4.7?sya(u-4.1):0;c.save();c.translate(0,sx);niw(t,()=>{pochi(1330,1010,1.45,{g:1,ar:w?.9+Math.sin(u*12)*.8:0,nk:mix(w?-60-20*Math.sin(u*6):0,-560,f),hd:f*-.25,ly:.35,bl:u>4.1?1:0,tw:f*-140});fig(230,935,.5,{m:u<3.7?'ok':'wow',aL:.3,aR:u<3.7?1.5:2.2});if(u>4.1&&u<4.9)for(let i=0;i<6;i++)moku(420+i*90,930-(u-4.1)*80,44,'#dfeac8',.7*(1-pr(u,4.1,4.9)))},{ie:0});c.restore()},
 e6(t){kaC(t,'e6',()=>{const k='e6';panel(1400,420,820,600,'#cfe2ea',()=>pochi(610,740,2.0,{g:1}));maru(1400,425,210,160,pr(t,v_(k)+.1,v_(k)+.5),RE);cardN(1400,840,Q(t,k,.7),'約1m',{z:130,col:RE})},'navy')},
 e7(t){up(t,'e7','kraft',{m:'worry',aL:.2,aR:.2})},
 e8(t){fd(t,'e8','navy')},
 e9(t){const u=Z('e9');hasG(t,mix(935,640,eio(pr(u,.5,3.4))),{cl:u>.5&&u<3.4,u,ar:u>4?.3:0,m:u>4.4?'worry':'ok',a:u>3.6?1.35:.3})},
 e10(t){up(t,'e10','cream',{m:'worry',aL:.2,aR:.2},()=>teB(1560,640,1.2,-1,-.2))},
 e11(t){kaC(t,'e11',()=>{const k='e11',q=Q(t,k,.6);teB(1130,560,1.2,1);teB(1690,560,1.2,-1);note('ポチの 手',1410,240,60,{tape:0});for(const e of[-1,1])at(1410+e*78,480,q,()=>{c.fillStyle=YE;c.beginPath();c.moveTo(-e*54,0);c.lineTo(e*6,-54);c.lineTo(e*6,-20);c.lineTo(e*74,-20);c.lineTo(e*74,20);c.lineTo(e*6,20);c.lineTo(e*6,54);c.closePath();c.fill()});rim('cream',850)},'navy')},
 e12(t){up(t,'e12','kraft',{m:'worry',aL:.2,aR:1.5})},
 e13(t){ck(t,'navy',0,960,500,1.1)},
 e14(t){up(t,'e14','cream',{m:'flat',aL:.1,aR:.1});mul('#a8b4d8',.45)},
 e14a(t){const u=Z('e14a');bg('kraft');cam(960+Math.sin(u*.3)*10,540,1+.03*pr(u,0,8),()=>{
  syas(430,330,560,-.06,(w,h)=>{c.fillStyle='#e8d6b0';c.fillRect(-w,-h,w*2,h*2);wara(0,190,1);tamago(0,90,.52);spr('hen',8,14,170,{b:7})},back(pr(u,.1,.4)));
  syas(1440,310,560,.05,(w,h)=>{c.fillStyle='#cfe2ea';c.fillRect(-w,-h,w*2,h*2);c.fillStyle='#b98d5a';c.fillRect(-w,150,w*2,200);fig(-130,190,.62,{m:'wow',aL:1.8,aR:1.05});const[a,b]=handR(-130,190,.62,1.05);gunte(a,b,.55);pochi(a+100,190,.21,{g:0,mo:.12})},back(pr(u,1.9,2.2)));
  syas(520,760,560,.04,(w,h)=>{c.drawImage(IM.parkB,-w*.7,-h*.7,w*1.4,h*1.3);c.fillStyle='#cda878';c.fillRect(-w,130,w*2,200);line([[176,60],[40,-40]],5,RE);pochi(-40,175,.33,{g:.45,fl:1,ph:.1,v:.9});run(190,178,.44,.6,{ku:0,v:.42,m:'ok'})},back(pr(u,3.7,4.0)));
  syas(1420,750,560,-.05,(w,h)=>{c.fillStyle='#2c3a6a';c.fillRect(-w,-h,w*2,h*2);for(let i=0;i<9;i++)star4((hash(i)-.5)*520,-190+hash(i+4)*160,6,'#fffaeb');futonS(20,170,.36,{m:'flat'});pochi(-60,46,.15,{g:0,sit:1,bl:1,air:1})},back(pr(u,5.5,5.8)))});},
 e15(t){const u=Z('e15'),q=eio(pr(u,1.0,2.4));hasG(t,640,{m:u<2.6?'flat':'wow',a:.2,nk:-120*q,hd:-.1*q,ar:.45*eio(pr(u,2.8,3.8)),lx:-.3,ly:.4,x:mix(0,30,q)})},
 e16(t){kaC(t,'e16',()=>{const k='e16',q=eio(pr(t,v_(k)+.6,v_(k)+1.2));at(1640,480,1.25,()=>teB(0,0,1,-1,-1.45));const X=mix(860,1210,q);line([[840,500],[X,500]],96,'#faf7ee');line([[840,500],[X,500]],78,'#e9930f');hand(X+30,500,52);cardN(1390,820,Q(t,k,1.0),'あくしゅ',{z:120,col:RE})},'navy',420)},
 e17(t){up(t,'e17','kraft',{m:'wow',aL:.2,aR:.2})},
 e18(t){const u=Z('e18'),q=eio(pr(u,.6,1.7)),s=u>1.9?Math.sin((u-1.9)*9)*26:0;bg('#x'=='#x'?'cream':'cream');if(u>1.9)rays('#ffe08a');const Y=540+s;c.save();const X=mix(1330,1080,q);teY(X,Y);c.restore();const x=mix(420,900,q);line([[-60,860],[x-250,Y+70],[x,Y]],150,'#faf7ee');line([[-60,860],[x-250,Y+70],[x,Y]],126,'#e9930f');hand(x+52,Y,84);if(q>=1)line([[930,Y-52],[1010,Y-60]],38,'#f8d9b6');teY2(X,Y,eio(pr(u,1.55,1.8)));if(u>2)for(let i=0;i<10;i++){const a=i*.63+u*.4;star4(990+Math.cos(a)*(330+20*Math.sin(u*5+i)),Y-20+Math.sin(a)*300,24+12*Math.sin(u*7+i),YE)}rim('navy',950)},
 e19(t){sk(t,'e19',{m:'wow',aL:2.5,aR:2.5})},
 e20(t){const u=Z('e20'),w=pr(u,.7,1.6)*Math.sin(u*7.5),h=u>1.7;niw(t,()=>{if(!h)mono(1330,1830,470,4,u);else{mono(1330,1830,470,0,u,1);for(let i=0;i<4;i++){const f=u-1.7-i*.12;if(f>0&&f<2.4)at(1450+i*100-f*(260+i*150),480-f*620+f*f*330,1,()=>fuku(['#e2705a','#f2c14a','#5f9ac0','#fbf0cf'][i],i),f*(3+i))}}if(u>2.8&&u<5.2){const f=u-2.8;spr('hen',1500-f*330,760-f*640+f*f*330,130,{r:f*5})}pochi(960,985,1.08,{g:1,tw:w*190,bl:'ok',mo:u>1?.25+.2*Math.sin(u*9):0,nk:Math.sin(u*7)*20});fig(300,935,.36,{m:u>1.7?'wow':'ok',aL:h?2.2:.3,aR:h?2.2:.3});if(u>1.6&&u<6.6)for(let i=0;i<4;i++)line([[1560,360+i*90],[1700+Math.sin(u*30+i)*20,350+i*90]],8,'rgba(255,255,255,.7)')},{ie:0})},
 e21(t){kaC(t,'e21',()=>{const k='e21';pochi(1390,640,.62,{g:1,tw:Math.sin(t*5)*40});line([[1420,700],[1840,700]],10,INK);for(const x of[1420,1840])line([[x,678],[x,722]],10,INK);cardN(1630,810,Q(t,k,.8),'約6m',{z:110,col:RE})})},
 // ---- 6. おすわり ----
 f0(t){const u=Z('f0');niw(t,()=>{pochi(mix(700,960,eio(pr(u,.3,2.6))),985,1.08,{g:1,fl:0,ph:-u*.5,v:u>.3&&u<2.6?.7:0,bl:'ok'});fig(300,935,.36,{m:'ok',aL:.3,aR:1.2})},{ix:1240,iw:560})},
 f1(t){sk(t,'f1',{m:'wow',aL:.3,aR:2.2})},
 f2(t){const u=Z('f2'),q=pr(u,1.3,1.75),s=q*q,d=u-1.75;c.save();c.translate(0,d>0?sya(d)*2.4:0);niw(t,()=>{pochi(960,985+s*22,1.08,{g:1,sit:s,bl:u<1.3?0:'ok',nk:20*(1-s)});if(d>0&&d<1.8)for(let i=0;i<14;i++)moku(420+i*105+(i-7)*d*46,930-d*90-hash(i)*60,100+d*50,i%2?'#e8dcc4':'#d9c6a0',.85*(1-pr(d,.5,1.8)));if(d>0&&d<1.6)for(let i=0;i<9;i++){const f=d;at(1100+(hash(i)-.4)*1500*f,760-Math.sin(Math.min(1,f)*Math.PI)*(360+hash(i+3)*240)+f*140,1,()=>paper(()=>c.rect(-36,-14,72,28),['#b04a3a','#7a9a5a','#8a6440'][i%3],7),f*8+i)}fig(300,935,.36,{m:d>0?'wow':'ok',aL:d>0?2.2:.3,aR:d>0?2.2:2.0})},{ix:1240,iw:mix(560,560,s),ie:q<1?1:0,ub:d>0});if(d>0&&d<1.3)don(1380,250,d,'ドスン',210);c.restore()},
 f3(t){sk(t,'f3',{m:'wow',aL:2.4,aR:2.4})},
 f4(t){up(t,'f4','kraft',{m:'ok',aL:.3,aR:.3})},
 f5(t){const u=Z('f5'),a=Math.floor(u/1.0)%2;niw(t,()=>{pochi(960,1007,1.08,{g:1,sit:1,bl:'ok'});fig(mix(250,360,a?pr(u%1,0,.4):1-pr(u%1,0,.4)),935,.36,{m:'worry',aL:a?.2:1.3,aR:a?1.3:.2})},{ie:0,ub:1})},
 f6(t){up(t,'f6','cream',{m:'worry',aL:.3,aR:.3})},
 h7(t){ticket2(t,s_('h7'),[['恐竜を',-190,150,INK],['飼いたい',-40,150,INK]],'ポチさんの 下',TM.stampT||e_('h7')+.4)},
 // ---- おまけ ----
 m0(t){yoru(t,Z('m0'),{m:'ok'})},
 m1(t){yoru(t,Z('m1')+6,{m:'ok',z:1.9,x:560,cy:760})},
 m2(t){ck(t,'navy',0,960,500,1.1)},
 m3(t){up(t,'m3','navy',{m:'wow',aL:.3,aR:.3})},
 m4(t){const u=Z('m4');bg('navy');glow(960,420,1100,.5,'255,226,150');rim('lawn',760);pochi(1240,900,.74,{g:1,fl:1,nk:Math.sin(u*3)*30,tw:Math.sin(u*3)*30});at(450,900+(u<.5?0:0),1,()=>ani('hen',0,0,420,{r:Math.sin(u*3)*.05}));mul('#8a94c8',.35)},
 m5(t){kaC(t,'m5',()=>{const k='m5';at(1200,700,Q(t,k,.1),()=>spr('hen',0,0,330));at(1610,640,Q(t,k,.5),()=>pochi(0,0,.38,{g:1,fl:1}));c.strokeStyle=YE;c.lineWidth=14;c.lineCap='round';const q=eio(pr(t,v_(k)+1.0,v_(k)+1.7));c.beginPath();c.moveTo(1610,320);c.quadraticCurveTo(mix(1610,1400,q),180,mix(1610,1200,q),320);if(q>0)c.stroke();cardN(1400,850,Q(t,k,1.9),'恐竜の なかま',{z:92,col:RE})},'navy')},
 m6(t){up(t,'m6','kraft',{m:'ok',aL:.3,aR:.3})},
 m7(t){up(t,'m7','cream',{m:'ok',aL:.2,aR:1.5})},
 m8(t){const u=Z('m8'),q=eio(pr(u,.4,1.4)),s=u>1.7&&u<3.4?Math.sin((u-1.7)*10)*.14:0;bg('navy');glow(960,420,1100,.55,'255,226,150');rim('lawn',800);const a=1.22+s*.8,[hx,hy]=handR(720,935,1.5,a);at(1240,930,1,()=>{ani('hen',0,0,520,{l:1,r:s*.2,h:-Math.abs(s)*30})});if(q>.35)hane(1180,mix(770,700,q),q,s);fig(720,935,1.5,{m:u>1.6?'ok':'flat',aL:.2,aR:mix(.2,a,q)});if(q>=1){hand(hx,hy,34)}if(u>1.8)for(let i=0;i<7;i++)star4(hx+Math.cos(i*.9+u)*190,hy+Math.sin(i*.9+u)*150,16+9*Math.sin(u*8+i),YE)},
 fin(t){const u=Z('fin'),q=eio(pr(u,0,10));yoru(t,u+16,{m:'flat',z:mix(1,1.12,q),x:mix(960,900,q),cy:mix(540,560,q)});c.fillStyle=`rgba(10,10,24,${.95*pr(u,20.4,22)})`;c.fillRect(0,0,W,H)}};
const CUT={};{const c_=['cream','kraft','navy'],skp='ttl a0 a5 a11 b0 b4 b11 b13a b19 c0 c2 c5 c9 c13 c17 p0 p4 d0 d2 d4 d6 d12 d13 d17 d19 e0 p10 e2b e5 e9 e14a e15 e18 e20 f0 f2 f5 m0 m4 m8 fin'.split(' ');let i=0;for(const k in KEY){if(k=='o0'||k=='o1')continue;if(skp.includes(k))CUT[k]=k=='ttl'?'w:navy':['a0','b0','c0','p0','d0','e0','f0','m0'].includes(k)?'i:960:560':'w:'+c_[i%3];else if(i++%5==0)CUT[k]='w:'+c_[(i>>2)%3]}for(const k of['a6','b13b','c3','c6','c14','p1','p5','d1','d3','d11','e2c','e16','f3','f6','m1','d12'])delete CUT[k]}
// 庭の 奥の 木（空との さかい目を かくす）
const mori=()=>{const T=[];for(let i=0;i<30;i++)T.push([-120+i*76,-40-hash(i)*70,78+hash(i+3)*44]);for(let i=0;i<24;i++)T.push([-120+i*96,40+hash(i+5)*24,56+hash(i+8)*22]);const p=()=>{for(const q of T){c.moveTo(q[0]+q[2],q[1]);c.arc(q[0],q[1],q[2],0,7)}};c.save();sh(14,8,.3);c.beginPath();p();c.lineWidth=16;c.strokeStyle='#faf7ee';c.stroke();c.restore();c.beginPath();p();c.fillStyle='#4f7a45';c.fill();c.save();c.beginPath();p();c.clip();for(let j=0;j<3;j++)c.drawImage(IM.fern2,900,0,900,500,-220+j*790,-250,800,440);c.fillStyle='rgba(110,160,100,.25)';c.fillRect(-300,-400,2700,700);c.restore()};
const gunte=(x,y,k,r=0)=>at(x,y,k,()=>{paper(()=>c.roundRect(-34,-34,72,66,26),'#fbfaf4',10);paper(()=>c.rect(-50,-28,20,54),'#5f9ac0',7);c.strokeStyle='rgba(90,90,90,.35)';c.lineWidth=5;for(const y of[-12,8]){c.beginPath();c.moveTo(10,y);c.lineTo(36,y);c.stroke()}},r);
const hukuro=(x,y,k)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-70,-90);c.lineTo(70,-90);c.lineTo(86,90);c.lineTo(-86,90);c.closePath()},'#e8eef2',10);tx('ふくろ',0,8,46,'#7a8a96',{f:DG})});
const happa=(x,y,k,e)=>at(x,y,k,()=>{line([[0,40],[e*10,-110]],14,'#7a5a34');for(const[a,b,r]of[[-34,-90,-.6],[40,-96,.6],[0,-140,0],[-40,-30,-.9],[44,-36,.9]])at(a,b,1,()=>paper(()=>c.ellipse(0,0,24,46,0,0,7),'#5f9450',7),r)});
const keki=(x,y,k,u,off=0,r=0)=>at(x,y,k,()=>{paper(()=>c.roundRect(-130,-130,260,130,14),'#fdf6ea',12);c.fillStyle='#f2a0a0';c.fillRect(-124,-74,248,26);for(let i=0;i<6;i++)disc(-110+i*44,-132,14,'#fff',4);for(let i=0;i<4;i++){const X=-84+i*56;paper(()=>c.rect(X-8,-206,16,70),['#5f9ac0','#e2705a','#7ab07a','#f2c14a'][i],5);if(!off){c.fillStyle='#ffb52a';c.beginPath();c.ellipse(X+Math.sin(u*14+i)*2,-228,11,20,0,0,7);c.fill();c.fillStyle='#fff3b0';c.beginPath();c.ellipse(X,-222,5,10,0,0,7);c.fill()}}tx('40',0,-28,44,RE,{f:DG})},r);
// 夜の 部屋: ふとんの となりに あかちゃんの ポチ
function netA(t,u,o){heya(t,()=>{const b=Math.sin(t2*1.6)*3;futonS(640,912,.72,{m:o.m||'flat'});pochi(mix(1750,800,o.pq),mix(935,712+b,eio(pr(o.pq,.75,1)))-Math.sin(pr(o.pq,.7,1)*Math.PI)*120,.36,{g:0,ph:u*1.2,v:o.pq>0&&o.pq<.75?.8:0,sit:pr(o.pq,.9,1),bl:o.pq>=1?1:0,air:o.pq>.7});if(o.pq>=1&&!o.z)zzz(560,430,u)},{yo:1,x:o.x,cy:o.cy,z:o.z})}
// はしごの 場面。y: もしもの 足もと
function hasG(t,y,o={}){niw(t,()=>{pochi(1370+(o.x||0),1052,1.4,{g:1,nk:o.nk??0,hd:o.hd||0,ar:o.ar||0,lx:o.lx??-.3,ly:o.ly??.4});const X=690;kyata(X,640,945,190);fig(X,y+(o.cl?-Math.abs(Math.sin(o.u*7))*8:0),.42,{m:o.m||'ok',aL:o.cl?2+Math.sin(o.u*7)*.5:.3,aR:o.cl?2-Math.sin(o.u*7)*.5:o.a,wk:o.cl?Math.sin(o.u*7)*.4:0})},{ie:0})}
// あくしゅの ポチの 手（よこむき）
const teY=(X,Y)=>{paper(()=>crv([[X+60,Y-66],[X+240,Y-74],[X+520,Y-120],[X+1000,Y-260],[X+1100,Y+60],[X+560,Y+84],[X+240,Y+76],[X+60,Y+66],[X-10,Y+20],[X-10,Y-20]]),PC[1],20)};
const teY2=(X,Y,m=1)=>{for(const[a,b]of[[-34,1],[30,1]]){const P=[[X+80,Y+a],[X-60,Y+a+4],[X-150,Y+a+22*m]];line(P,74,'#faf7ee');line(P,54,PC[1]);paper(()=>{c.moveTo(X-150,Y+a-24+22*m);c.quadraticCurveTo(X-214,Y+a-6+20*m,X-mix(236,204,m),Y+a+mix(20,62,m));c.quadraticCurveTo(X-176,Y+a+mix(24,40,m),X-140,Y+a+22+22*m);c.closePath()},'#fbf3dc',8)}};
const hane=(x,y,q,s)=>at(x,y,1,()=>{c.rotate(mix(1.2,.12,q)+s);for(let i=0;i<5;i++)paper(()=>c.ellipse(-120+i*6,-34+i*20,150-i*16,20,-.1+i*.09,0,7),['#a8502a','#b8602f','#9a4524','#b8602f','#8a3c20'][i],7)});
function yoru(t,u,o={}){cam(o.x??960,o.cy??540,o.z||1,()=>{c.drawImage(IM.skyn,-200,-200,2400,1300);for(let i=0;i<40;i++)star4(hash(i)*W,hash(i+9)*520,4+hash(i+2)*7*(1+.2*Math.sin(t2*3+i)),'#fffaeb');disc(1600,190,70,'#f8edc0',6);rim('lawn',800);c.save();c.beginPath();c.rect(-200,790,2400,500);c.clip();mul('#4a5a9a',.72);c.restore();pochi(1100,985,1.02,{g:1,sit:1,bl:1,nk:-60+Math.sin(u*1.2)*8});at(420,935,.42,()=>futonS(0,0,1,{m:o.m}));spr('hen',1560,985,130,{b:6});c.save();mul('#5a68a8',.42);c.restore();if(o.m=='flat')zzz(250,760,u,2);zzz(480,300,u,3)})}
function jobA(t,u){niw(t,()=>{pochi(1010,985,1.0,{g:.75,fl:0,sit:.55,nk:60,tw:210,bl:'ok'});const A=['capyA','nekoT','dogR','hen'];A.forEach((n,i)=>{const f=pr(u,.3+i*.8,2.0+i*.8);if(f>0&&f<1){const x=mix(760,1700,f),y=mix(480,890,f*f*.35+f*.65);spr(n,x,y-18,[190,130,170,110][i],{r:.36,b:7,fl:!!FLP[n]})}else if(f>=1)ani(n,1710+(u-2-i*.8)*300,948,[170,120,150,100][i],{h:-Math.abs(Math.sin(u*12))*14})});note('すべりだい',1500,190,96,{tape:0,bg:YE,k:back(pr(u,.1,.35)),r:-.04})},{ie:0})}
function jobB(t,u){niw(t,()=>{pochi(960,960,1.0,{g:.78,tw:-10});const C=['#e2705a','#f2c14a','#5f9ac0','#fbf0cf','#7ab07a'];for(let i=0;i<5;i++)at(1180+i*92,mix(-200,466+i*6,back(pr(u,.4+i*.28,.7+i*.28))),1,()=>{fuku(C[i],i,.95);paper(()=>c.rect(-7,-26,14,44),'#c9a13a',5)},Math.sin(t2*1.6+i)*.06);fig(330,935,.62,{m:'ok',aL:.3,aR:1.2});note('ものほし',1500,190,96,{tape:0,bg:YE,k:back(pr(u,.1,.35)),r:.04})},{ie:0})}
function jobC(t,u){niw(t,()=>{pochi(1010,960,1.12,{g:.8,nk:20});ani('capyA',1010,945,200);ani('nekoT',1210,945,120);ani('hen',800,945,100);fig(650,935,.5,{m:'ok',aL:.3,aR:.3})},{ie:0});mul('#8a9ab8',.55);for(let i=0;i<70;i++){const x=(hash(i)*2100-60),y=((hash(i*3)*1100+t2x*1500)%1100);const in_=x>340&&x<1700&&y>470;if(!in_)line([[x,y],[x-8,y+52]],4,'rgba(220,235,250,.7)')}note('雨やどり',1500,190,96,{tape:0,bg:YE,k:back(pr(u,.1,.35)),r:-.04})}
