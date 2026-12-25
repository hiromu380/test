// 第22号「蚊を ぜんぶ消して」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1480,700,'a1','#ffe0a0'],['黒井',560,820,'a3b','#fbf7ec',.04],['サテ',560,800,'b0','#cfe0fa']];
const HB=[['#d94b3a','#e35c4a'],['#2f7f86','#3b8e95'],['#4a7a3a','#588a46'],['#3a4a8a','#475898'],['#7a4a2a','#885636'],['#c8862c','#d69638']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['蚊を さがしています','蚊を お預かり中','花粉を はこんでいます','だいぶ しずかです','チョコは 売り切れです','チョコ 入荷しました'][n-1],b=>{const y=b*20;
 if(n==1){ka(1400+Math.sin(u*3)*90,480-y+Math.cos(u*5)*50,440);pun(1400,480,240,u)}
 if(n==2){bin(1400,820-y,1.35,22)}
 if(n==3)kaM(1400,880-y,1.35,{m:'ok',aL:1.2,aR:1.2});
 if(n==4)bin(1400,850-y*.4,1.5,60,{mix:1});
 if(n==5)hakoC(1400,540-y,1.05,0);
 if(n==6)hakoC(1400,540-y,1.05,Math.floor(cl((u-.3)/1.6)*12.99))},{bp:[126,84,138,100,112,132][n-1]});
const mimi=(u,o={})=>[FX-150+Math.sin(u*2.3)*90,FY-210+Math.sin(u*3.7)*70];
const hada=(x,y,q)=>{paper(()=>{c.moveTo(x-330,y+260);c.lineTo(x-330,y+20);c.quadraticCurveTo(x-60,y+10-70*q,x+330,y+20);c.lineTo(x+330,y+260);c.closePath()},'#f4cfa9',14);if(q>0)glow(x-60,y+20,230,.5*q,'255,90,60');c.fillStyle='rgba(214,120,96,.35)';c.fillRect(x-330,y+170,660,90)};
const kaC=(t,k,f,b='cream',x=480,y=480,z=.95)=>ck(t,b,f,x,y,z);
const KEY={
 o0(t){const u=Z('o0');cam(mix(900,800,eio(pr(u,0,3))),mix(560,640,eio(pr(u,0,3))),mix(1.15,1.75,eio(pr(u,0,3))),()=>{niwa(t,()=>{hamok(u,{m:u<3.4?'flat':'worry'});if(u<3.4)zzz(740,540,u);const q=eio(pr(u,1.0,3.6)),X=mix(1340,800,q)+Math.sin(u*5)*40*(1-q),Y=mix(330,610,q)+Math.sin(u*7)*34*(1-q*.8);ka(X,Y,150,{fl:1});if(u<3.7)pun(X,Y,80,u);if(u>4.0)bu(790,628,13)},{yo:1});mul('#3a4a8c',.55)})},
 o1(t){sk(t,'o1',{m:'wow',aL:2.4,aR:2.4})},
 o2(t){ck(t,'navy',()=>{ka(1400+Math.sin(t2x*3)*50,480,420,{fl:1})},560,500,1.05)},
 ttl(t){const u=Z('ttl');niwa(t,()=>{},{hima:0});mul('#fff2b0',.25);[...'蚊を'].forEach((q,i)=>at(560+i*290,280,back(pr(u,.1+i*.12,.34+i*.12)),()=>{sh(20,10,.5);tx(q,0,Math.sin(u*2+i)*8,280,'#fff',{f:DG,sw:50,st:'#15131c'})},(hash(i+5)-.5)*.1));at(900,640,back(pr(u,.7,.95)),()=>{sh(24,12,.5);tx('ぜんぶ 消して',0,0,230,YE,{f:DG,sw:48,st:'#15131c'})},-.03);const q=eio(pr(u,1.3,2.6));if(q>0)ka(mix(2200,1560,q)+Math.sin(u*4)*16,mix(120,330,q)+Math.sin(u*6)*12,460,{fl:1})},
 // ---- 1. ひるね ----
 a0(t){const u=Z('a0');cam(mix(960,900,eio(pr(u,0,6))),mix(540,570,eio(pr(u,0,6))),mix(1,1.22,eio(pr(u,0,6))),()=>niwa(t,()=>{hamok(u,{m:u<5.4?'flat':'worry'});if(u<5)zzz(740,540,u);const q=eio(pr(u,2.2,5));if(u>2.2){const[X,Y]=mimi(u),x=mix(1900,X,q),y=mix(200,Y,q);ka(x,y,110,{fl:Math.cos(u*2.3)<0});pun(x,y,66,u)}}))},
 a1(t){const u=Z('a1');cam(830,640,1.85,()=>niwa(t,()=>{hamok(u+8,{m:'flat'})}));obi()},
 a2(t){const u=Z('a2');niwa(t,()=>{hamok(u,{kara:1});const T=[1.0,2.2,3.3],h=T.map(q=>Math.max(0,1-Math.abs(u-q)*3.2)),c_=Math.max(...h),i=u<1.5?0:u<2.7?1:2,P=[[1180,470],[720,440],[1200,400]][i];
  const w=u<4.2?0:eio(pr(u,4.2,5.2)),bx=960,X=u<4.2?mix(P[0],[[720,440],[1200,400],[1150,330]][i][0],eio(pr(u,T[i]-.15,T[i]+.25))):mix(1150,1004,w),Y=u<4.2?mix(P[1],[[720,440],[1200,400],[1150,330]][i][1],eio(pr(u,T[i]-.15,T[i]+.25))):mix(330,374,w);
  const m=u<4.4?(c_>.5?'angry':'worry'):'flat',hx=u<4.2?P[0]:960,hy=u<4.2?P[1]:700,g=u<4.2?(1-c_)*110:120;fig(bx,908,1.4,{m,noA:1});for(const e of[-1,1])ude(bx,908,1.4,e,u<4.2?hx+e*g:bx+e*170,u<4.2?hy+20:760,.12);if(c_>.75)for(let j=0;j<6;j++){const a=j*1.047;line([[hx+Math.cos(a)*70,hy+Math.sin(a)*70],[hx+Math.cos(a)*120,hy+Math.sin(a)*120]],10,YE)}ka(X+Math.sin(u*8)*8,Y+Math.sin(u*11)*8,104,{fl:u>=4.2||i==0});if(u<4.2)pun(X,Y,60,u);if(u>5.5)bu(1004,374,15)})},
 a3(t){upB(t,'a3','kraft',{m:'worry',aL:.3,aR:.3})},
 a3a(t){upB(t,'a3a','navy',{m:'flat',aL:.3,aR:.3})},
 a3b(t){kaC(t,'a3b',()=>{const k='a3b',q=eio(pr(t,v_(k)+1.4,v_(k)+2.4));hada(1350,600,q);ka(1370,430,430,{fl:1});for(let i=0;i<3;i++){const w=(t2x*.9+i/3)%1;if(t>v_(k)+.3){c.fillStyle='#4aa8e8';c.beginPath();c.arc(1262-w*4,560+w*150,16*(1-w*.5),0,7);c.fill()}}note('つば',1110,500,60,{k:back(pr(t,v_(k)+.4,v_(k)+.65)),tape:0,r:.03})})},
 a4(t){sk(t,'a4',{m:'angry',aL:.3,aR:2.6},()=>0)},
 a5(t){kaC(t,'a5',()=>{const k='a5';eha('lupB',1340,450,820,back(pr(t,v_(k)+1.3,v_(k)+1.6)),.02);cardN(1340,800,back(pr(t,v_(k)+1.5,v_(k)+1.75)),'アイスランド',{z:92,col:RE})})},
 a6(t){sk(t,'a6',{m:'wow',aL:2.4,aR:2.4})},
 a7(t){const u=Z('a7');lup(t,()=>{const q=eio(pr(u,.2,2.6)),w=u<2.6;fig(mix(-160,900,q),908+(w?hop(u):0),1.35,{m:u<4.4?'ok':'flat',...(w?wk(u):{}),aL:u>2.7&&u<4.3?2.4:.3,aR:u>2.7&&u<4.3?2.4:.3});const e=eio(pr(u,3.7,5.2));if(e>0){const X=mix(2050,1160,e)+Math.sin(u*4)*20,Y=mix(200,430,e)+Math.sin(u*6)*24;ka(X,Y,140,{fl:1});pun(X,Y,80,u)}})},
 a8(t){const u=Z('a8')+6;cam(1010,520,1.5,()=>lup(t,()=>{fig(900,908,1.35,{m:'flat'});const X=1160+Math.sin(u*4)*20,Y=430+Math.sin(u*6)*24;ka(X,Y,140,{fl:1});pun(X,Y,80,u)}));obi()},
 a9(t){kaC(t,'a9',()=>{const k='a9';cardN(1340,330,back(pr(t,v_(k)+.1,v_(k)+.35)),'2025年',{z:130,col:RE});for(let i=0;i<3;i++){const q=back(pr(t,v_(k)+1.5+i*.16,v_(k)+1.75+i*.16));if(q>0)ka(1110+i*240,640+(i%2)*40,230*q,{fl:i%2})}},'navy')},
 a10(t){sk(t,'a10',{m:'angry',aL:2.3,aR:2.3})},
 a11(t){kaC(t,'a11',()=>{const k='a11';eha('nanB',1340,450,820,back(pr(t,v_(k)+.8,v_(k)+1.1)),-.02);cardN(1340,800,back(pr(t,v_(k)+.9,v_(k)+1.15)),'南極',{z:100,col:RE})})},
 a12(t){const u=Z('a12');nanK(t,()=>{const w=u<2.2,q=eio(pr(u,0,2.2));fig(mix(-160,900,q)+(u>2.4?Math.sin(u*50)*4:0),908+(w?hop(u):0),1.35,{m:u<2.6?'ok':'worry',...(w?wk(u):{}),aL:u>2.6?.05:.3,aR:u>2.6?.05:.3});for(const[x,i]of[[1320,0],[1600,1]])pen_(x,905,[1.15,.95][i],u+i*1.3,i)})},
 a12a(t){const u=Z('a12a');cam(960,540,1,()=>nanK(t,()=>fig(960+Math.sin(u*50)*5,1240,2.2,{m:'flat',aL:.05,aR:.05})));obi()},
 a12b(t){yusu(t,'a12b',0)},a12c(t){yusu(t,'a12c',1)},
 a12d(t){const u=Z('a12d');cam(960,540,1,()=>nanK(t,()=>{fig(760,1240,2.2,{m:'ok',aL:.2,noA:0,aR:.2});at(1430,560,1,()=>{disc(0,0,250,'#eef6fa',16);musi(0,20,1.25,'nuka',{nw:1,r:Math.sin(u*3)*.05})})}));obi()},
 a13(t){const u=Z('a13');cam(960,540,1,()=>nanK(t,()=>{fig(960+Math.sin(u*60)*8,1240,2.2,{m:'worry',aL:.05,aR:.05});for(let i=0;i<3;i++)moku(1150+((u*60+i*70)%210),640-((u*60+i*70)%210)*.4,40,'#ffffff',.7)}));obi()},
 a14(t){ck(t,'navy',0,960,500,1.15)},
 a15(t){sk(t,'a15',{m:'angry',aL:2.5,aR:2.5})},
 a16(t){ck(t,'cream',0,960,500,1.15)},
 // ---- 2. あつめる ----
 b0(t){bg('navy');fieldS(960,480,1.35)},
 b1(t){const u=Z('b1');uchu(t);tikyu(760,1080,620);mure(u*.8+3,90,[700,700,1500,700],[1370,330],{z:80});bin(1370,820,1.2,Math.floor(3+u*9),{open:1,h:Math.min(320,60+u*50)});fieldS(1370,190+0,.62,{r:Math.sin(u*2)*.03})},
 b2(t){kaC(t,'b2',()=>{const k='b2';for(let i=0;i<15;i++){const q=back(pr(t,v_(k)+.4+i*.06,v_(k)+.6+i*.06));if(q>0)ka(1020+(i%5)*165,220+Math.floor(i/5)*170,150*q,{fl:i%2,f:`hue-rotate(${i*50}deg) saturate(2.2) brightness(${1.1+hash(i)*.7})`})}cardN(1340,790,back(pr(t,v_(k)+1.6,v_(k)+1.85)),'約3500種類',{z:104,col:RE})})},
 b3(t){sk(t,'b3',{m:'wow',aL:2,aR:2})},
 b4(t){mesu(t,'b4',0)},
 b5(t){up(t,'b5','kraft',{m:'flat',aL:.3,aR:.3})},
 b6(t){const u=Z('b6');bg('cream');c.save();c.beginPath();c.rect(0,0,W,H);c.clip();spr('himaA',1300,560,760,{id:7,ay:.5});ka(1500,330+Math.sin(u*2)*8,330,{fl:1,r:-.2});c.restore();note('オス',1650,170,70,{tape:0,r:.04});clerkS(420,480,.92)},
 b7(t){up(t,'b7','navy',{m:'ok',aL:.3,aR:.3})},
 b7a(t){sk(t,'b7a',{m:'angry',aL:.3,aR:2.6})},
 b7b(t){kaC(t,'b7b',()=>{const k='b7b',q=pr(t,v_(k)+2.2,v_(k)+3.6);for(let i=0;i<8;i++){const g=1-pr(q,i*.1,i*.1+.25);if(g>0)fade(g,()=>ka(1060+(i%4)*190,320+Math.floor(i/4)*210,170,{fl:i%2}))}note('次の 年',1340,160,74,{k:back(pr(t,v_(k)+1.8,v_(k)+2.05)),tape:0,r:-.02})})},
 b7c(t){up(t,'b7c','kraft',{m:'flat',aL:.3,aR:.3})},
 b8(t){kaC(t,'b8',()=>{bin(1340,860,1.55,40)},'navy')},
 b9(t){hiru(t,'b9',{zz:1,m:'flat',z:1.06},u=>{for(let i=0;i<3;i++){const w=(u*.12+i/3)%1;at(mix(200,1700,w),mix(180,860,w)+Math.sin(w*20+i)*30,.8,()=>paper(()=>{c.moveTo(-34,0);c.quadraticCurveTo(0,-26,36,0);c.quadraticCurveTo(0,24,-34,0);c.closePath()},'#7fae5a',6),w*9+i)}})},
 b9b(t){const u=Z('b9b');niwa(t,()=>{hasira();for(let i=0;i<7;i++){const x=390+i*190,y=330+Math.sin(i/6*Math.PI)*70;if(i<6)curve([[x,y],[x+95,y+34],[x+190,330+Math.sin((i+1)/6*Math.PI)*70]],5,'#efe6d0');glow(x,y+44,150,.5,'255,190,90');paper(()=>c.ellipse(x,y+44,34,42,0,0,7),['#e2563f','#f2b51f'][i%2],7)}const b=Math.sin(u*7);fig(960,908,1.4,{m:u%2.6<1.3?'ok':'wow',noA:1});const q=eio(Math.min(1,Math.max(0,Math.sin(u*2.4)*1.6+.5))),X=mix(1090,1010,q),Y=mix(620,500,q);suika(X,Y,1.0,-.15);ude(960,908,1.4,1,X+66,Y+16,.14);ude(960,908,1.4,-1,X-66,Y+16,.10)},{yo:1});mul('#5a68a8',.35)},
 b10(t){up(t,'b10','cream',{m:'ok',aL:2.5,aR:2.5})},
 b11(t){ck(t,'navy',0,960,500,1.05)},
 b12(t){ck(t,'navy',()=>{const k='b12';cardN(1330,480,pr(t,v_(k)+1.6,v_(k)+2.0),'約63万人',{z:120,col:INK})},520,490,1.0)},
 b13(t){ck(t,'navy',0,960,500,1.05)},
 b13a(t){mati(t,Z('b13a'))},
 b14(t){const u=Z('b14')+4.4;mati(t,u,1)},
 b15(t){sk(t,'b15',{m:'ok',aL:2.5,aR:2.5})},
 // ---- 3. こまる ひと ----
 c0(t){up(t,'c0','kraft',{m:'flat',aL:.3,aR:.3})},
 c1(t){ck(t,'navy',0,960,500,1.15)},
 c2(t){const u=Z('c2');ike(t,()=>{sakana(mix(-260,960,eio(pr(u,.2,2.6))),690+Math.sin(u*2)*14,1.35,{ey:u>2.8?-7:0,r:u>2.8?-.12:0});for(let i=0;i<10;i++)awa_(300+i*150,u+i*.4)})},
 c3(t){kaC(t,'c3',()=>{const k='c3',u=t-v_(k);at(1340,480,1,()=>{c.save();sh(20,12,.4);c.fillStyle='#faf7ee';c.fillRect(-436,-316,872,632);c.restore();const g=c.createLinearGradient(0,-300,0,300);g.addColorStop(0,'#9fd6d4');g.addColorStop(1,'#3a7f8a');c.fillStyle=g;c.fillRect(-420,-300,840,600);const X=mix(-150,20,eio(pr(u,.8,2.4)));for(let i=0;i<5;i++){const x=200+i*44-(i%2)*30;if(X+150<x)bofu(x,-200+(i*97)%330,1.2,i)}sakana(X,-10,.95,{m:Math.max(0,Math.sin(u*9))})})})},
 c4(t){const u=Z('c4');cam(960,600,1.3,()=>ike(t,()=>sakana(960,690+Math.sin(u*2)*10,1.6,{ey:-7,r:-.1,m:.2})));obi()},
 c4a(t){const u=Z('c4a');ike(t,()=>{const T=[1.0,2.4,3.7];for(let i=0;i<3;i++){const y=mix(-60,440,eio(pr(u,T[i]-1,T[i]-.3))),x=[1120,700,1180][i];if(u>T[i]-1&&u<T[i])musi(x,y,.42,['hae','buyo','hae'][i],{fly:u<T[i]-.3})}const j=u<1.6?0:u<3?1:2,x0=[960,990,820][j],x1=[1000,820,1060][j],q=eio(pr(u,T[j]-.6,T[j])),d=eio(pr(u,T[j],T[j]+.5));sakana(mix(x0,x1,q),mix(700,560,q*(1-d)),1.35,{fl:j==1,r:(j==1?-1:-1)*.5*q*(1-d),m:q*(1-d),v:12})})},
 c5(t){kaC(t,'c5',()=>{sakana(1340,480+Math.sin(t2x*2)*10,1.5,{m:0});const q=back(pr(t,v_('c5')+1.7,v_('c5')+2));maru(1600,700,q)})},
 c5a(t){const u=Z('c5a');c.drawImage(IM.skyd,-140,-260,2360,1330);for(let i=0;i<4;i++)puff(((i*560-u*40)%2300+2300)%2300-160,200+(i%2)*330,90+i*10,40+i);for(let i=0;i<5;i++){const x=300+i*330+Math.sin(u*2+i)*40,y=300+(i%3)*150+Math.sin(u*3+i)*30;if(!(i==3&&u>2.1)&&!(i==1&&u>3.4))musi(x,y,.26,['hae','buyo'][i%2],{fly:1})}const q=eio(pr(u,.2,2.9));spr('tubaA',mix(-300,2200,q),mix(760,190,Math.sin(q*Math.PI)*.9+q*.1),520,{id:5,ay:.5,r:-.15+q*.25});const w=eio(pr(u,2.7,5.2));tonbo(mix(2250,-350,w),mix(420,640,w)+Math.sin(u*3)*30,420,-1.75,u);rim('lawn',900)},
 c6(t){kaC(t,'c6',()=>{at(1150,380,1,()=>spr('tubaA',0,0,390,{id:5,ay:.5}));tonbo(1580,390,360,.2,0);const q=back(pr(t,v_('c6')+1.5,v_('c6')+1.8));maru(1150,740,q);maru(1580,740,q)})},
 c7(t){sk(t,'c7',{m:'wow',aL:2.4,aR:2.4})},
 c7a(t){up(t,'c7a','navy',{m:'flat',aL:.3,aR:.3})},
 c7b(t){ck(t,'cream',()=>{const k='c7b';for(const[e,s,q0,col]of[[-1,'へいき',.9,'#2f7f86'],[1,'こまる',1.3,RE]])cardN(960+e*600,470,back(pr(t,v_(k)+q0,v_(k)+q0+.25)),s,{z:110,col})},960,470,1.0)},
 c8(t){const u=Z('c8');cam(1000,520,1.02+u*.012,()=>{kita(t,()=>{tona(960+Math.sin(u*5)*16,905,900,0,{r:Math.sin(u*9)*.014,wk:u*7});mure(u*.7+2,60,[1000,330,900,500],[1010+Math.sin(u*2)*60,420],{z:60})})});obi()},
 c9(t){const u=Z('c9');kita(t,()=>{const r=u<2.4,X=r?mix(-300,1000,u/2.4):1000,q=eio(pr(u,3.6,6.6));if(u<3.2)mure(u+2,70,[X-160,420,700,360],u<2.3?[X+40,520]:[1700,230],{z:70});tona(X,900+(r?-Math.abs(Math.sin(u*11))*26:0),720,q,{wk:r?u*13:undefined,r:r?Math.sin(u*11)*.03:u>3?Math.sin(u*5)*.012:0});if(u>2.3&&u<3.6){bin(1680,mix(-60,540,eio(pr(u,2.3,2.7)))-pr(u,3.2,3.6)*900,.8,14,{open:1});fieldS(1680,mix(-420,112,eio(pr(u,2.3,2.7)))-pr(u,3.2,3.6)*900,.42)}if(u>3.6)for(let i=0;i<4;i++){const w=(u*1.3+i/4)%1;fade(1-w,()=>line([[1340+w*50+i*12,880-w*60],[1348+w*50+i*12,866-w*60]],8,'#8a9a50'))}})},
 c10(t){const u=Z('c10');kita(t,()=>tona(1000,900,720,1,{r:Math.sin(u*5)*.012}));clerkS(330,280,.62)},
 c11(t){up(t,'c11','kraft',{m:'ok',aL:.9,aR:.9})},
 c11a(t){const u=Z('c11a');mori(t,()=>{ran(1220,850,560,eio(pr(u,1.6,3.6)));ran(1420,860,470,eio(pr(u,1.9,3.9)));const q=eio(pr(u,.2,2.2)),w=u<2.2;fig(mix(-150,820,q),908+(w?hop(u):0),1.35,{m:u<2.4?'ok':'worry',...(w?wk(u):{})})})},
 c12(t){kaC(t,'c12',()=>{ran(1340,860,720,1)})},
 c13(t){up(t,'c13','navy',{m:'worry',aL:.3,aR:.3})},
 c14(t){kaC(t,'c14',()=>{const k='c14',u=t-v_(k),q=eio((Math.sin(u*2-1.6)+1)/2);ran(1140,860,640,.0);ran(1590,860,640,0);const X=mix(1200,1520,q),Y=420-Math.sin(q*Math.PI)*110;ka(X,Y,220,{fl:Math.cos(u*2-1.6)<0});disc(X+(Math.cos(u*2-1.6)<0?-70:70),Y+8,16,'#ffd84a',5)})},
 c15(t){const u=Z('c15');cam(1000,560,1.25,()=>mori(t,()=>{ran(1220,850,560,1);ran(1420,860,470,1);fig(900,908,1.35,{m:'worry',aL:.2,aR:.9,lean:.10})}));obi()},
 c16(t){up(t,'c16','kraft',{m:'flat',aL:.3,aR:.3})},
 c17(t){const u=Z('c17');mori(t,()=>{const T=u%2.4,q=eio((1-Math.cos(u*2.1))/2),X=mix(640,1280,q),fl=Math.sin(u*2.1)<0;for(const[x,i]of[[420,0],[960,1],[1520,2]])ran(x,860,540,Math.max(0,1-eio(pr(u,.8+i*1.2,2.0+i*1.2))));kaM(X,840-Math.abs(Math.sin(u*4))*46,1.2,{m:'ok',aL:1.2+Math.sin(u*9)*.2,aR:1.2-Math.sin(u*9)*.2},{fl});for(let i=0;i<6;i++){const w=(u*.8+i/6)%1;fade(1-w,()=>{c.fillStyle='#ffd84a';c.beginPath();c.arc(X+(fl?-190:190)+Math.sin(i*9+u)*40,460+w*220,8,0,7);c.fill()})}})},
 c18(t){const n=shout.m[TM.id.c18]??0;fill('#f2b51f');rays('#fff6d8');cam(960,540,1+.02*Math.sin(t*20),()=>kaM(900,1210,2.2,{m:'wow',aL:1.4,aR:1.4}));rim('navy',922)},
 c19(t){ck(t,'cream',0,960,500,1.15)},
 c19a(t){kaC(t,'c19a',()=>{ran(1200,860,620,0);ran(1420,860,680,0);ran(1640,860,600,0)})},
 c19b(t){bg('kraft');kaM(960,1250,2.2,{m:'flat',aL:.3,aR:.3},{v:6});rim('navy',922)},
 // ---- 4. まだ かゆい ----
 d0(t){hiru(t,'d0',{m:Z('d0')<4.4?'flat':'worry',z:1.08},u=>{if(u<4.2)zzz(740,540,u);const q=eio(pr(u,1.8,4)),X=mix(1800,836,q)+Math.sin(u*6)*30*(1-q),Y=mix(240,590,q)+Math.sin(u*8)*24*(1-q);if(u>1.8)musi(X,Y,.30,'buyo',{fl:1,fly:u<4});if(u>4.3)bu(764,660,13)})},
 d1(t){upB(t,'d1','kraft',{m:'worry',aL:.3,aR:.3},1)},
 d2(t){upB(t,'d2','navy',{m:'flat',aL:.3,aR:.3},1)},
 d3(t){kaC(t,'d3',()=>{musi(1340,470,2.3,'buyo',{fl:1});note('ブヨ',1340,790,90,{k:back(pr(t,v_('d3')+.8,v_('d3')+1.05)),tape:0,r:-.03})})},
 d3a(t){kaC(t,'d3a',()=>{const u=t-v_('d3a'),b=Math.max(0,Math.sin(u*9));hada(1350,600,.5);musi(1400,480+b*16,1.7,'buyo',{fl:1,r:-.12*b});if(b>.6)for(let i=0;i<4;i++){const a=-2.4+i*.5;line([[1170+Math.cos(a)*50,620+Math.sin(a)*50],[1170+Math.cos(a)*92,620+Math.sin(a)*92]],10,RE)}})},
 d3b(t){sk(t,'d3b',{m:'angry',aL:2.3,aR:2.3})},
 d4(t){const u=Z('d4');cam(830,640,1.7,()=>niwa(t,()=>{hamok(u,{m:u<1.9?'flat':'worry'});const q=eio(pr(u,.2,1.7));musi(mix(1300,836,q),mix(420,604,q),.34,'abu',{fl:1,fly:u<1.7});bu(764,660,13);if(u>1.9)bu(836,642,13)}))},
 d5(t){kaC(t,'d5',()=>{musi(1340,470,2.0,'abu',{fl:1});note('アブ',1340,790,90,{k:back(pr(t,v_('d5')+.8,v_('d5')+1.05)),tape:0,r:-.03})})},
 d6(t){const u=Z('d6');cam(830,640,1.9,()=>niwa(t,()=>{hamok(u,{m:u<1.9?'flat':'worry'});const q=eio(pr(u,.2,1.7));musi(mix(1200,818,q),mix(450,683,q),.10,'nuka',{fl:1,fly:u<1.7});bu(764,660,13);bu(836,642,13);if(u>1.9)bu(806,699,13)}))},
 d7(t){kaC(t,'d7',()=>{musi(1340,470,2.4,'nuka',{fl:1});note('ヌカカ',1340,790,90,{k:back(pr(t,v_('d7')+.8,v_('d7')+1.05)),tape:0,r:-.03})})},
 d8(t){upB(t,'d8','kraft',{m:'flat',aL:.3,aR:.3},3)},
 d9(t){kaC(t,'d9',()=>{const k='d9';at(1340,640,1,()=>{paper(()=>c.rect(-380,-50,760,130),YE,12);for(let i=0;i<=10;i++){line([[-350+i*70,-50],[-350+i*70,i%5?-14:14]],6,INK);if(i%5==0)tx(''+i,-350+i*70,50,44,INK,{f:DG})}tx('mm',250,50,44,INK,{f:DG})});musi(1062,545,.62,'nuka',{});cardN(1340,300,back(pr(t,v_(k)+.3,v_(k)+.55)),'約2ミリ',{z:104,col:RE})})},
 d10(t){upSk(t,'d10',{m:'angry',aL:2.4,aR:2.4},3)},
 d11(t){kaC(t,'d11',()=>{const k='d11';for(const[x,n,q0]of[[1080,'蚊',.2],[1350,'ハエ',.7],[1620,'アブ',1.2]]){const q=back(pr(t,v_(k)+q0,v_(k)+q0+.25));if(q>0){if(n=='蚊')ka(x,430,240*q);else musi(x,430,.95*q,n=='ハエ'?'hae':'abu');note(n,x,620,70,{k:q,tape:0,r:.02})}}const z=back(pr(t,v_(k)+1.9,v_(k)+2.15));if(z>0){line([[1000,710],[1700,710]],10,INK);cardN(1350,810,z,'同じ なかま',{z:84,col:RE})}})},
 d12(t){ck(t,'navy',()=>{cardN(1330,480,back(pr(t,v_('d12')+.2,v_('d12')+.45)),'約16万種類',{z:112,col:RE})},480,490,.98)},
 d13(t){upSk(t,'d13',{m:'wow',aL:2.6,aR:2.6},3)},
 d14(t){const u=Z('d14');niwa(t,()=>{const q=eio(pr(u,.2,1.4)),k=2.0;mure(u*1.1+1,130,[300,300,1900,900],[1390,mix(-300,120,q)],{z:90,all:0});for(let i=0;i<26;i++){const w=((u*.9*(.7+hash(i)*.6)+hash(i+5))%1),e=w*w;musi(mix(hash(i*3)*1900-100,1390,e)+Math.sin(w*12+i)*50*(1-e),mix(hash(i*7)*800,120,e),.36*(1-e*.4),['hae','abu','buyo'][i%3],{fly:1,fl:i%2})}bin(1390,mix(-100,900,q),k,Math.floor(10+u*11),{open:1,mix:1,h:Math.min(320,40+u*42)});fig(520,908,1.15,{m:'wow',aL:2.4,aR:2.4});for(const[a,b]of[[540,496],[486,540]])bu(a,b,8);fieldS(800,215+Math.sin(u*3)*14,.62)})},
 d15(t){hiru(t,'d15',{m:'ok',z:1.02},u=>{})},
 d16(t){const u=Z('d16');cam(830,640,1.85,()=>niwa(t,()=>hamok(u+5,{m:'flat'})));obi()},
 // ---- 5. おやつ ----
 e0(t){const u=Z('e0');niwa(t,()=>{hasira();hamok(u,{kara:1});fig(900,908,1.4,{m:'ok',aL:.3,aR:.3,lean:Math.sin(u*2)*.03});tuk(1330,760,420,150);choS(1330,760,300)});cardN(960,112,back(pr(u,.4,.65))*(1-pr(u,3.6,3.9)),'1年後',{z:104,col:RE})},
 e1(t){const u=Z('e1');cam(1130,640,1.5,()=>niwa(t,()=>{hasira();fig(900,908,1.4,{m:'ok',aL:.3,aR:1.5});tuk(1330,760,420,150);choS(1330,760,300)}));obi()},
 e2(t){const u=Z('e2');fill('#c98d4e');c.drawImage(IM.wood,-60,-60,2060,1220);const q=eio(pr(u,.9,2.0));hakoC(960,560,1.75,0);if(q<1)at(960-q*1700,560-q*260,1.75,()=>{paper(()=>c.roundRect(-312,-182,624,364,18),'#6d3a40',14);c.strokeStyle='#d9b070';c.lineWidth=8;c.strokeRect(-270,-140,540,280);tx('チョコ',0,6,120,'#f0d8a8',{f:DG})},-q*.5);if(u<2.2)for(const e of[1]){const X=960-q*1700+430,Y=700-q*260;line([[X,Y],[X+240,1200]],80,'#faf7ee');line([[X,Y],[X+240,1200]],58,'#e9930f');disc(X,Y,46,'#f4cfa9',10)}},
 e3(t){sk(t,'e3',{m:'wow',aL:2.4,aR:2.4})},
 e4(t){kaC(t,'e4',()=>{const k='e4',u=t-v_(k);mikiC(1560);kakaoM(1680,640,1.1,.1);hanaC(1296,430,1.25,{hako:1,fl:1});const q=eio(pr(u,1.2,2.4));musi(mix(980,1236,q),mix(200,330,q)+Math.sin(u*5)*6,.24,'nuka',{fly:q<1})})},
 e5(t){sk(t,'e5',{m:'wow',aL:2.0,aR:2.0})},
 e6(t){kaC(t,'e6',()=>{const k='e6',u=t-v_(k);hanaC(1330,500,2.2,{hako:1});const q=eio(pr(u,.2,1.3));musi(mix(1080,1318,q),mix(180,488,q),.26,'nuka',{fly:q<1});const w=pr(u,1.4,3.6),b=Math.abs(Math.sin(w*9))*(w<1?1:0);musi(mix(1900,1600,eio(pr(u,1.2,1.9)))+b*24,430,1.05,'hati',{fl:1,fly:1})})},
 e6a(t){up(t,'e6a','navy',{m:'worry',aL:.3,aR:.3})},
 e6b(t){kaC(t,'e6b',()=>{const u=Z('e6b');spr('berry',1240,860,520,{id:9});musi(1660,270+Math.sin(u*5)*20,1.15,'hati',{fl:1,fly:1});maru(1620,700,back(pr(t,v_('e6b')+1.2,v_('e6b')+1.5)))})},
 e6c(t){up(t,'e6c','kraft',{m:'ok',aL:.3,aR:.3})},
 e7(t){up(t,'e7','navy',{m:'flat',aL:.3,aR:.3})},
 e8(t){const u=Z('e8');cacB(t,()=>{const q=eio(pr(u,.2,1.8)),p=u>2?Math.max(0,Math.sin(u*7)):0;kaM(mix(300,1088,q)+p*30,900-Math.abs(Math.sin(u*4))*(u<2?40:0),1.6,{m:u<2?'ok':'angry',aL:1.1,aR:.9});hanaC(1400,404,.34,{hako:1,fl:1});if(p>.7)for(let i=0;i<4;i++){const a=-2.6+i*.7;line([[1396+Math.cos(a)*60,404+Math.sin(a)*60],[1396+Math.cos(a)*104,404+Math.sin(a)*104]],9,YE)}})},
 e9(t){cam(1130,470,1.35,()=>cacB(t,()=>{kaM(1080,900,1.6,{m:'worry',aL:.4,aR:.4},{v:5});hanaC(1400,404,.34,{hako:1,fl:1})}));obi()},
 e10(t){bg('navy');fieldS(960,480,1.35)},
 e11(t){const u=Z('e11');cam(960,540,mix(1.08,1,eio(pr(u,0,4))),()=>{bokujo(t);spr('usiC',1130,935,720,{id:42});fieldS(1660,330+Math.sin(u*9)*10,.66);kusai(1000,300,4);fig(330,960,1.35,{m:u<1.6?'flat':'worry',aL:u<1.6?.3:.3,aR:.3})});if(u<0)obi()},
 e12(t){up(t,'e12','#a8b070',{m:'worry',aL:.3,aR:.3},()=>kusai(1500,760,3))},
 e13(t){kaC(t,'e13',()=>{const k='e13',u=t-v_(k),q=eio(pr(u,1.6,3.6));unti(1340,790,mix(1.75,.5,q));for(let i=0;i<4;i++)uji(1090+i*170+Math.sin(u*2+i)*20,800+(i%2)*16,1,i);musi(1600,270+Math.sin(u*4)*16,.8,'hae',{fl:1,fly:1})})},
 e14(t){up(t,'e14','kraft',{m:'ok',aL:.3,aR:.3})},
 e15(t){kaC(t,'e15',()=>{const k='e15',q=eio(pr(t,v_(k)+.6,v_(k)+2.2));oti(1340,860,760*(1-q*.35),520*(1-q*.72),90);for(let i=0;i<3;i++)uji(1170+i*170,868,1,i+4)})},
 e15a(t){const u=Z('e15a');mori(t,()=>{});su(1240,440,400);kumo(1240,430+Math.sin(u*2)*8,1.15,{ey:4});clerkS(420,480,.85)},
 e16(t){const u=Z('e16');niwa(t,()=>{hamok(u,{m:u<2.6?'flat':'worry'});const q=eio(pr(u,.3,4.4));oti(700,930,1500,360*q,Math.floor(130));for(const[x,k,i]of[[1290,1.0,0],[1560,1.3,1],[420,.9,2]])unti(x,930,k*back(pr(u,.8+i*.8,1.1+i*.8)));if(u>1.4)kusai(1420,560,3)})},
 e16a(t){kaC(t,'e16a',()=>{const u=Z('e16a');bin(1340,880,1.75,34,{mix:1});at(1340,640,1,()=>{disc(0,0,170,'#eef6fa',14);musi(0,14,.85,'nuka',{nw:1,r:Math.sin(u*2)*.06})})},'navy')},
 e16b(t){up(t,'e16b','kraft',{m:'worry',aL:.3,aR:.3})},
 e17(t){sk(t,'e17',{m:'wow',aL:2.5,aR:2.5})},
 e18(t){ck(t,'cream',()=>{bin(1400,860,1.5,60,{mix:1})},560,490,1.05)},
 // ---- 6. えらぶ ----
 f0(t){up(t,'f0','kraft',{m:'flat',aL:.3,aR:.3})},
 f1(t){kaC(t,'f1',()=>{bin(1340,860,1.6,40)})},
 f2(t){kaC(t,'f2',()=>{const k='f2';for(let i=0;i<35;i++){const x=1000+(i%7)*114,y=200+Math.floor(i/7)*104,r=i==17;if(r)disc(x,y,56*back(pr(t,v_(k)+1.5,v_(k)+1.75))+.01,'#f2b51f',6);ka(x,y,100,{s:0,st:1})}cardN(1340,800,back(pr(t,v_(k)+1.7,v_(k)+1.95)),'約100種類',{z:104,col:RE})})},
 f3(t){sk(t,'f3',{m:'wow',aL:.3,aR:2.6})},
 f3a(t){bg('navy');fieldS(960,480,1.35)},
 f3b(t){const u=Z('f3b');bg('cream');tuk(960,800,1700,200);bin(960,806,1.15,30-Math.floor(u*2),{open:1});bin(330,806,.95,Math.floor(u*3.2),{open:1});bin(1590,806,.95,Math.floor(u*.55),{open:1});const T=.62,i=Math.floor(u/T),w=(u%T)/T,B=i%5==3,x1=B?1590:330;const X=mix(960,x1,eio(w)),Y=290-Math.sin(w*Math.PI)*150+0;ka(X,mix(300,390,w*w)-Math.sin(w*Math.PI)*170,130,{fl:!B});fieldS(960+(X-960)*.45,150,.5,{});note('びょうき',1590,890,56,{tape:0,r:.03,bg:'#f7c8bc'});note('へいき',330,890,56,{tape:0,r:-.03})},
 f4(t){ck(t,'navy',0,960,500,1.15)},
 f5(t){kaC(t,'f5',()=>{const k='f5',u=t-v_(k);for(let i=0;i<14;i++){const x=1120+(i%5)*110+(Math.floor(i/5)%2)*50,y=600+Math.floor(i/5)*76;paper(()=>c.ellipse(x,y,38,26,.2,0,7),'#4a4640',6)}const q=eio(pr(u,1.8,3));ka(mix(1900,1350,q),mix(150,330,q),360,{fl:1});note('とくべつな オス',1400,150,60,{k:back(pr(u,2.0,2.25)),tape:0,r:.02});batuK(1340,680,back(pr(u,.9,1.2)))})},
 f5a(t){mesu(t,'f5a',1)},
 f6(t){kaC(t,'f6',()=>{const k='f6',q=eio(pr(t,v_(k)+1.6,v_(k)+2.6));for(const[x,h,s]of[[1130,420,'放さない 町'],[1560,120*q,'放した 町']]){if(h>1)paper(()=>c.rect(x-90,780-h,180,h),x<1300?'#8a94a6':RE,10);tx(s,x,846,58,INK,{f:DG})}line([[960,780],[1730,780]],12,INK);tx('蚊の 病気',1130,300,54,INK,{f:DG});cardN(1560,540,back(pr(t,v_(k)+3.0,v_(k)+3.25)),'約7割 少ない',{z:66,col:RE})})},
 f7(t){up(t,'f7','kraft',{m:'ok',aL:.3,aR:.3})},
 f8(t){const u=Z('f8');niwa(t,()=>{bin(1390,900,2.0,Math.max(0,Math.floor(80-u*14)),{open:1,mix:1});for(let i=0;i<120;i++){const w=((u*.5*(.7+hash(i)*.6)+hash(i+5))%1);if(u*.5*(.7+hash(i)*.6)<hash(i+5)*0+.02)continue;if(u*.6<hash(i+9)*.8)continue;const e=1-(1-w)*(1-w),X=mix(1390,(hash(i*3)-.2)*2400,e)+Math.sin(w*12+i)*40*e,Y=mix(90,(hash(i*7)-.5)*1000,e);if(i%4==0)ka(X,Y,90,{s:0,fl:hash(i*3)<.65});else if(i%4==1)musi(X,Y,.32,['hae','abu','buyo'][i%3],{fly:1,fl:hash(i*3)<.65});else{c.fillStyle='rgba(30,26,34,.85)';c.beginPath();c.ellipse(X,Y,9,5,w*9,0,7);c.fill()}}fig(520,908,1.25,{m:'ok',aL:.3,aR:2.2+Math.sin(u*8)*.3});fieldS(900,220+Math.sin(u*3)*14,.6)})},
 f9(t){const u=Z('f9');if(u<2.4)mori(t,()=>{for(const[x,h]of[[620,560],[960,640],[1300,560]])ran(x,860,h,0);const q=eio((Math.sin(u*2.6)+1)/2);ka(mix(560,1240,q),400-Math.sin(q*Math.PI)*100,190,{fl:Math.cos(u*2.6)<0})});
  else if(u<4.8){const w=u-2.4;niwa(t,()=>{unti(1380,900,1.5*(1-eio(pr(w,.6,1.9))));spr('cowS',820,905,760,{id:33});for(let i=0;i<5;i++)musi(1380+Math.sin(w*3+i*2)*220,620+Math.cos(w*4+i)*120,.3,'hae',{fly:1,fl:i%2})},{hima:0})}
  else if(u<7.2){const w=u-4.8;cam(1330,520,1.8,()=>cacB(t,()=>{const g=back(pr(w,1.1,1.6)),z=1.35;if(w<1.3)hanaC(1360,470,.62*(1-pr(w,1.0,1.3)),{hako:1,fl:1});musi(mix(1000,1346,eio(pr(w,.1,.8))),mix(330,452,eio(pr(w,.1,.8)))-pr(w,1.1,1.7)*400,.13,'nuka',{fly:1});if(g>0)kakaoM(1372,520,.95*g,.62)}))}
  else{const w=u-7.2;fill('#c98d4e');c.drawImage(IM.wood,-60,-60,2060,1220);hakoC(960,560,1.75,Math.floor(pr(w,.2,1.5)*12.99))}
  wipe(t,s_('f9')+2.4,'cream',.42);wipe(t,s_('f9')+4.8,'kraft',.42);wipe(t,s_('f9')+7.2,'navy',.42)},
 f10(t){const u=Z('f10');bg('cream');fig(960,1270,2.2,{m:u%1.1<.5?'ok':'flat',noA:1});const X=1050,Y=570;ude(960,1270,2.2,-1,760,900,.1);disc(X-30,Y+0,40,'#6b3a22',8);line([[X-54,Y-8],[X-10,Y+8]],7,'#f0d8b0');ude(960,1270,2.2,1,X+24,Y+38,.26);rim('navy',922)},
 // ---- 7. ねる ----
 g0(t){const u=Z('g0');cam(mix(960,900,eio(pr(u,3,8.5))),mix(540,580,eio(pr(u,3,8.5))),mix(1,1.25,eio(pr(u,3,8.5))),()=>{niwa(t,()=>{hamok(u,{m:u<8.2?'flat':'worry'});if(u<8)zzz(740,540,u);const q=eio(pr(u,5.4,8.4));if(u>5.4){const[X,Y]=mimi(u),x=mix(1900,X+10,q),y=mix(180,Y,q);ka(x,y,110,{fl:Math.cos(u*2.3)<0});pun(x,y,66,u)}});mul('#ffcf96',.55)})},
 g1(t){const u=Z('g1')+9;cam(830,620,1.8,()=>{niwa(t,()=>{hamok(u,{m:'flat'});const[X,Y]=mimi(u);ka(X+60,Y+40,100,{});pun(X+60,Y+40,60,u)});mul('#ffcf96',.55)});obi()},
 g2(t){ck(t,'cream',()=>ka(1400+Math.sin(t2x*3)*40,460,420,{fl:1}),560,490,1.05)},
 g3(t){const u=Z('g3');niwa(t,()=>{hamok(u,{m:'flat'});const n=Math.min(9,1+Math.floor(u*3));for(let i=0;i<n;i++){const a=u*(1.6+hash(i)*.8)+i*1.7,X=800+Math.cos(a)*(180+i*26),Y=470+Math.sin(a*1.3)*(110+i*9);ka(X,Y,96,{fl:Math.sin(a)>0});if(i%3==0)pun(X,Y,56,u+i)}});mul('#ffcf96',.55)},
 g4(t){kaC(t,'g4',()=>{for(let i=0;i<24;i++)ka(1000+(i%6)*135,190+Math.floor(i/6)*130,120,{s:0,fl:i%2,f:`hue-rotate(${i*50}deg) saturate(2) brightness(${1.1+hash(i)*.7})`});cardN(1340,800,back(pr(t,v_('g4')+.2,v_('g4')+.45)),'約3400種類',{z:104,col:RE})})},
 g5(t){sk(t,'g5',{m:'angry',aL:2.6,aR:2.6},()=>{for(let i=0;i<8;i++){const a=t2x*2+i*.785;ka(960+Math.cos(a)*(620+Math.sin(i)*60),420+Math.sin(a)*330,150,{fl:Math.sin(a)>0})}})},
 h7(t){ticket2(t,s_('h7'),[['蚊を',-190,150,INK],['ぜんぶ 消して',-60,110,INK]],'音は そのまま',TM.stampT||e_('h7')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0');heya(t,()=>{sen(1420,915,1.25,0);fig(700,908,1.35,{m:'worry',aL:.3,aR:.3,lean:Math.sin(u*1.5)*.04});const a=u*2.4,X=720+Math.cos(a)*230,Y=440+Math.sin(a*1.4)*90;ka(X,Y,110,{fl:Math.sin(a)>0});pun(X,Y,64,u)})},
 ma(t){kaC(t,'ma',()=>{sen(1340,860,1.32,Math.max(0,t-v_('ma')-.4)*(1))})},
 mb(t){const u=Z('mb');heyaS(t,u,{m:'ok'})},
 mc(t){kaC(t,'mc',()=>{const k='mc',u=t-v_(k),q=eio(pr(u,.5,1.6));sen(930,850,.62,u);kazeL(u,1000,1560,430,300,6);fig(1130,850,.95,{m:'ok'});for(let i=0;i<16;i++){const f=(u*.5+i/16)%1;fade(Math.sin(f*Math.PI)*mix(.9,.28,q),()=>disc(mix(1150,1560,f)+Math.sin(i*3+u*2)*40*(1+q*2.4),mix(560,360,f)+(hash(i)-.5)*(90+q*520),mix(22,14,q),'#f2b51f',5))}ka(1640,340+Math.sin(u*4)*12,230,{fl:1});const z=back(pr(u,2.2,2.5));if(z>0)at(1640,200,z,()=>big_('？',0,0,130,RE,{sw:26,st:WH}))},'cream',420,480,.88)},
 mca(t){const u=Z('mca');fill('#f4efe0');bg('kraft');sen(1470,1180,1.9,u+3);kazeL(u,1300,-100,330,520,11);fig(760,1270,2.2,{m:'wow',aL:.6,aR:.6,lean:-.06+Math.sin(u*9)*.012});obi()},
 md(t){const u=Z('md');heyaS(t,u+2,{m:'ok'},()=>{const T=u%2.2,w=u<4.4,q=w?eio(pr(T,0,1.2)):0,b=w?pr(T,1.2,2.0):pr(u,4.4,5.8);const X=w?mix(120,520,q)-b*b*460:mix(60,-300,b),Y=430+Math.sin(u*5)*26-b*90;ka(X,Y,120,{r:w?b*2.6:b*7});if(w&&T<1.2)pun(X,Y,64,u)})},
 me(t){sk(t,'me',{m:'wow',aL:2.4,aR:2.4})},
 me2(t){const u=Z('me2');heya(t,()=>{sen(1500,915,1.05,u);futonK();fig(1240,908,1.3,{m:'ok',aL:u<2.2?2.6:.3,aR:.3});kaya(eio(pr(u,.5,2.4)))},{yo:1})},
 mf(t){neru(t,Z('mf')+1,0)},
 mg(t){neru(t,Z('mg')+2,1)},
 mh(t){const u=Z('mh')+11;cam(552,700,1.75,()=>neru(t,u,1));obi()},
 mi(t){const u=Z('mi')+12;neru(t,u,1);clerkS(1330,380,.72)},
 fin(t){fini(t)}};
const CUT={};{const c_=['cream','kraft','navy'],skp='ttl a0 a7 a12 b1 b9 b9b b13a c2 c9 c11a d0 e0 e11 f8 g0 m0 fin'.split(' ');let i=0;for(const k in KEY){if(k=='o0'||k=='o1')continue;if(skp.includes(k))CUT[k]=k=='ttl'?'w:navy':['a0','b1','c2','d0','e0','f8','g0','m0'].includes(k)?'i:960:560':'w:'+c_[i%3];else if(i++%4==0)CUT[k]='w:'+c_[(i>>2)%3]}for(const k of['a1','a8','a12a','a12c','b14','c10','c15','d3a','e9','g1','mb','mh','mi'])delete CUT[k]}
// ---- 部品 ----
const lup=(t,f)=>{c.drawImage(IM.lupB,-140,-60,2200,1180);if(f)f();const p=()=>{c.beginPath();c.moveTo(-160,1200);for(let i=0;i<=52;i++)c.lineTo(-160+i*44,858+(i%2)*26+hash(i+3)*34);c.lineTo(2200,1200);c.closePath()};c.save();sh(18,-6,.35);p();c.fillStyle='#f3ecdb';c.fill();c.restore();c.save();c.translate(0,13);p();c.clip();c.drawImage(IM.lupB,-300,-460,2600,1560);c.restore()};
const nanK=(t,f)=>{c.drawImage(IM.nanB,-140,-160,2200,1180);rim('snowD',800);for(let i=0;i<26;i++){const x=((hash(i*3)*2100+t*120*(.6+hash(i)))%2100)-60,y=((hash(i*7)*1200+t*150*(.6+hash(i+2)))%1200)-40;c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(x,y,4+hash(i)*5,0,7);c.fill()}if(f)f()};
function yusu(t,k,n){kaC(t,k,()=>{const u=Z(k);at(1340,470,1,()=>{disc(0,0,340,'#e6f0f4',18);c.save();c.beginPath();c.arc(0,0,334,0,7);c.clip();c.fillStyle='#f8fcfe';c.fillRect(-340,120,680,300);c.restore();musi(Math.sin(u*1.5)*30,30,1.75,'nuka',{nw:1,fl:Math.cos(u*1.5)<0})});if(n)note('はね なし',1340,860,66,{k:back(pr(t,v_(k)+.2,v_(k)+.45)),tape:0,r:.02});},'navy')}
function mesu(t,k,n){kaC(t,k,()=>{for(const[x,s,i]of[[1120,'メス',0],[1580,'オス',1]]){const on=n?i:!i;if(on)glow(x,430,330,.5,'255,220,120');ka(x,400,330,{fl:i,f:on?'none':'grayscale(1) opacity(.6)'});note(s,x,640,80,{tape:0,r:.02,bg:on?YE:undefined})}const q=back(pr(t,v_(k)+(n?1.0:1.2),v_(k)+(n?1.25:1.45)));cardN(n?1580:1120,800,q,n?'ささない':'さす',{z:84,col:n?'#2f7f86':RE})})}
function mati(t,u,n){c.drawImage(IM.starN,-140,-60,2202,1180);mul('#5a6ab0',.4);for(const[a,col]of[[640,'#1c2a4a'],[760,'#14203a']])paper(()=>{c.moveTo(-60,1140);for(let i=0;i<=40;i++)c.lineTo(-60+i*52,a-40*Math.sin(i*.17+a)-14*Math.sin(i*.5));c.lineTo(2040,1140);c.closePath()},col,10);for(let i=0;i<11;i++){const x=120+i*170,y=700+hash(i)*150;at(x,y,.7+hash(i+2)*.4,()=>{paper(()=>{c.rect(-52,-70,104,70);c.moveTo(-68,-68);c.lineTo(0,-124);c.lineTo(68,-68);c.closePath()},'#2c3a5c',7);const q=pr(u,.3+i*.22,.9+i*.22);glow(0,-34,120*q,.6*q,'255,200,110');c.fillStyle=lerpC('#1c2744','#ffd98a',q);c.fillRect(-18,-52,36,34)})}if(n){fig(960,1010,1.25,{back:1,aL:.2,aR:.2})}rim('navy',n?935:960)}
const maru=(x,y,q)=>{if(q>0)at(x,y,q,()=>{c.strokeStyle='#faf7ee';c.lineWidth=42;c.beginPath();c.arc(0,0,62,0,7);c.stroke();c.strokeStyle=RE;c.lineWidth=26;c.beginPath();c.arc(0,0,62,0,7);c.stroke()})};
const batuK=(x,y,q)=>{if(q>0)at(x,y,q,()=>{for(const[w,col]of[[48,'#faf7ee'],[30,RE]])for(const e of[-1,1])line([[-70,-70*e],[70,70*e]],w,col)})};
const awa_=(x,u)=>{const f=(u*.25)%1;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=4;c.beginPath();c.arc(x+Math.sin(u*3)*8,1080-f*620,6+f*8,0,7);c.stroke()};
const suika=(x,y,k,r)=>at(x,y,k,()=>{const p=()=>{c.moveTo(-130,-50);c.lineTo(130,-50);c.quadraticCurveTo(110,96,0,100);c.quadraticCurveTo(-110,96,-130,-50);c.closePath()};paper(p,'#3f8a4a',11);c.fillStyle='#f2f4dc';c.beginPath();c.moveTo(-112,-50);c.lineTo(112,-50);c.quadraticCurveTo(94,78,0,82);c.quadraticCurveTo(-94,78,-112,-50);c.fill();c.fillStyle='#e8483a';c.beginPath();c.moveTo(-98,-50);c.lineTo(98,-50);c.quadraticCurveTo(82,62,0,66);c.quadraticCurveTo(-82,62,-98,-50);c.fill();for(const[a,b]of[[-50,-20],[0,-26],[50,-20],[-24,16],[26,16]]){c.fillStyle='#2a1c1c';c.beginPath();c.ellipse(a,b,5,9,0,0,7);c.fill()}},r);
const choS=(x,y,w)=>at(x,y,1,()=>{paper(()=>c.rect(-w/2,-80,w,80),'#6d3a40',11);paper(()=>c.rect(-w/2-10,-104,w+20,34),'#8a4a50',9);c.fillStyle='#d9b070';c.fillRect(-18,-104,36,104);tx('チョコ',-w/4-10,-34,44,'#f0d8a8',{f:DG})});
const uji=(x,y,k,i)=>at(x,y,k,()=>{for(let j=0;j<5;j++)disc(j*18-36,Math.sin(t2x*8+j+i)*5,15,'#f8f0d8',4);c.fillStyle='#3a2a1c';c.beginPath();c.arc(40,-4+Math.sin(t2x*8+4+i)*5,4,0,7);c.fill()});
const cacB=(t,f)=>{c.save();c.filter='blur(4px)';c.drawImage(IM.ikeF,-700,-900,3600,1930);c.restore();mul('#b8d49a',.5);mikiC(1500);kakaoM(1690,300,.9,.1);kakaoM(1380,720,.8,-.1);rim('lawn',880);if(f)f()};
function upSk(t,k,d,n){sk(t,k,d,()=>0)}
const heyaS=(t,u,d,f)=>heya(t,()=>{sen(1420,915,1.25,u+2);kazeL(u,1260,-100,430,420,10);fig(860,908,1.35,{aL:.5,aR:.5,...d,lean:-.05+Math.sin(u*8)*.012});if(f)f()});
const futonK=()=>futonS(525,918,.6,{kara:1});
function neru(t,u,yo,o={}){heya(t,()=>{if(yo||1){paper(()=>c.rect(1240,110,400,360),'#1d2650',16);c.save();c.beginPath();c.rect(1240,110,400,360);c.clip();for(const[x,y]of[[1290,170],[1570,390],[1300,410],[1500,190]])star4(x,y,7,'#fffaeb');if(yo)hota(u,o.n||5,1230,420,130,320);c.restore();line([[1440,110],[1440,470]],10,'#faf7ee');line([[1240,290],[1640,290]],10,'#faf7ee')}sen(1500,915,1.05,u);c.save();c.translate(100,6);futon(u+(yo?4:0),1);c.restore();kaya(1);if(o.ka!==0){const a=u*.8,X=1220+Math.cos(a)*90,Y=560+Math.sin(a*1.6)*120;ka(X,Y,90,{fl:Math.sin(a)>0})}if(yo)zzz(330,690,u);if(o.f)o.f()},{yo:1,x:o.x,cy:o.cy,z:o.z})}
function fini(t){const u=Z('fin'),q=eio(pr(u,0,9));neru(t,u+14,1,{x:mix(960,880,q),cy:mix(540,560,q),z:mix(1,1.10,q),n:9,ka:u<6?1:0});if(u>=6&&u<11){const w=eio(pr(u,6,10.6));cam(mix(960,880,q),mix(540,560,q),mix(1,1.10,q),()=>{ka(mix(1180,1500,w)+Math.sin(u*3)*20*(1-w),mix(520,300,w),mix(90,34,w),{})})}c.fillStyle=`rgba(10,10,24,${.95*pr(u,21,22.8)})`;c.fillRect(0,0,W,H)}
