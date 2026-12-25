// 第23号「音の速さで 走りたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1480,700,'a1','#ffe0a0'],['黒井',560,820,'a2','#fbf7ec',.04],['サテ',560,800,'a9','#cfe0fa']];
const HB=[['#d94b3a','#e35c4a'],['#2f7f86','#3b8e95'],['#3a4a8a','#475898'],['#7a4a2a','#885636'],['#4a7a3a','#588a46']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['くつを はいて います','おにぎりを たして います','音が 追いかけて います','24km 歩いて います','ビデオを さがして います'][n-1],b=>{const y=b*18;
 if(n==1){kutuB(1400,620-y,3.4,Math.sin(u*9)*.08)}
 if(n==2)for(let i=0;i<Math.min(10,1+Math.floor(u*5));i++){const r=i<4?0:i<7?1:i<9?2:3,j=i-[0,4,7,9][r];oni(1130+r*90+j*180,790-r*150-y*(r+1)*.2,.92)}
 if(n==3){run(1560,850,1.05,u*16,{ku:1,m:'wow'});for(let i=0;i<3;i++)oto(1290-i*170,760-Math.abs(Math.sin(u*8+i))*40,.95,{m:'o'})}
 if(n==4)run(1400,860,1.45,u*5,{v:.42,m:'flat'});
 if(n==5){paper(()=>c.roundRect(1130,300,540,330,20),'#3a3d48',16);for(const e of[-1,1]){disc(1400+e*130,465,86,'#f6f2e6',8);c.save();c.translate(1400+e*130,465);c.rotate(-u*7);for(let i=0;i<3;i++){c.rotate(2.094);c.fillStyle='#3a3d48';c.beginPath();c.arc(0,-46,20,0,7);c.fill()}c.restore()}}},{bp:[150,116,166,96,140][n-1]});
const kutuB=(x,y,k,r=0)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-90,-60);c.quadraticCurveTo(-60,-40,-20,-60);c.quadraticCurveTo(10,-14,84,-4);c.quadraticCurveTo(108,6,104,34);c.lineTo(-92,34);c.closePath()},'#e2402f',9);paper(()=>c.roundRect(-96,28,204,22,10),'#fbf7ec',5);c.fillStyle=YE;c.beginPath();for(const p of[[-10,-34],[26,-20],[4,-4],[40,6],[-24,26],[-6,6],[-34,0]])c.lineTo(...p);c.closePath();c.fill();for(const e of[0,1])line([[-34+e*22,-44+e*12],[-14+e*22,-54+e*14]],6,'#fff')},r);
const kaC=(t,k,f,b='cream',x=480,y=480,z=.95)=>ck(t,b,f,x,y,z);
const fd=(t,k,b)=>{bg(b);rays([b=='navy'?YE:'#fff6d8',RE][0]);fieldS(960,480,1.3)};
const Q=(t,k,a,d=.25)=>back(pr(t,v_(k)+a,v_(k)+a+d));
// もしもが 走っている 場面。n: 写真、V: はやさ
const has=(t,n,u,V,ph,o={},f)=>{const X=(o.X??u*V);nag(n,X*.35,{y:o.y??-60,b:V>2600?3:V>1300?2:1,db:V*.012});if(o.b)o.b(X);michi(X,{y:o.my,col:o.col,ln:V>5000?0:1});if(V>1500)spd(t,Math.min(14,V/420),'rgba(255,255,255,.55)',180,760,V);if(f)f(X)};
const KUT={ku:1};
const KEY={
 o0(t){const u=Z('o0');gool(t,u,{p:1.9,b:3.6,kx:0,hi:9});},
 o1(t){sk(t,'o1',{m:'wow',aL:2.4,aR:2.4})},
 o2(t){ck(t,'navy',0,960,500,1.1)},
 ttl(t){const u=Z('ttl'),q=pr(u,1.5,1.9),V=2600;has(t,'roadS',u+20,V,0);mul('#fff2b0',.2);
  const ti=(s,x,y,z,col,a,i0)=>{const w=pr(u,a+.0,a+.0);[...s].forEach((h,i)=>at(x+i*z*1.02+Math.max(0,Math.sin(pr(u,1.5+i*.05,2.1+i*.05)*Math.PI))*60,y,back(pr(u,.1+(i+i0)*.09,.34+(i+i0)*.09)),()=>{sh(22,10,.5);tx(h,0,0,z,col,{f:DG,sw:z*.19,st:'#15131c'})},-.08+Math.sin(pr(u,1.5+i*.05,2.1+i*.05)*Math.PI)*.3))};
  ti('音の速さで',500,230,220,'#fff',0,0);ti('走りたい',560,500,250,YE,0,5);run(mix(-300,1500,eio(pr(u,1.1,2.4))),935,1.0,t2x*18,{m:'ok',wh:1})},
 // ---- 1. かけっこ ----
 a0(t){const u=Z('a0');if(u<7.1){const X=u<2.6?0:0;undo(t,()=>{kan(250,802,'スタート','#2f7f86',.9);c.fillStyle='#fff';c.fillRect(810,812,16,150);
   const g=pr(u,2.9,4.6);ani('hen',mix(420,2300,eio(pr(u,2.75,4.3))),850-(u>2.75?Math.abs(Math.sin(u*14))*26:0),150);ani('dogR',mix(450,2500,eio(pr(u,2.7,4.0))),895-(u>2.7?Math.abs(Math.sin(u*13))*30:0),240);
   const jp=u>2.7&&u<3.3?-Math.sin((u-2.7)/.6*Math.PI)*90:0;
   if(u<4.5)fig(700,932+jp,1.12,{m:u<2.7?'ok':'wow',aL:u>2.7?2.6:.3,aR:u>2.7?2.6:.3,lean:u<2.7?.05:0});else run(mix(700,1500,pr(u,4.5,7.1)),932,1.12,u*13,{ku:0,m:'worry',v:.8});
   spr('capyA',1560,800,300,{id:5});note('よーい',1560,520,84,{k:u<2.6?back(pr(u,.7,.95)):0,tape:0,r:-.03})});if(u>=2.65&&u<3.9)don(1450,380,u-2.65,'ドン！',210)}
  else gool0(t,u-7.1)},
 a1(t){up(t,'a1','kraft',{m:'worry',aL:.3,aR:.3})},
 a2(t){kaC(t,'a2',()=>{const k='a2',w=t-v_(k);panel(1340,480,860,600,'#cfe2ea',()=>{const j=w>.3&&w<1?-Math.sin((w-.3)/.7*Math.PI)*80:0;fig(110,262+j,1.12,{m:'wow',aL:2.6,aR:2.6});at(-230,-60,Q(t,k,.15),()=>{c.fillStyle=YE;c.beginPath();for(let i=0;i<24;i++){const r=i%2?130:175;c.lineTo(Math.cos(i*.2618)*r,Math.sin(i*.2618)*r*.8)}c.fill();tx('ドン',0,6,120,RE,{f:DG})},-.05)})})},
 a3(t){sk(t,'a3',{m:'angry',aL:2.3,aR:2.3})},
 a4(t){kaC(t,'a4',()=>{const k='a4',w=pr(t,v_(k)+1.0,v_(k)+3.4);line([[950,640],[1760,640]],16,'#faf7ee');line([[950,640],[1760,640]],8,INK);for(const x of[950,1760])line([[x,612],[x,668]],8,INK);oto(mix(950,1760,w),570-Math.abs(Math.sin(w*30))*26,1.0,{m:'o'});note('1秒',1355,740,70,{k:Q(t,k,.6),tape:0,r:.02});cardN(1355,290,Q(t,k,2.2),'約340m',{z:140,col:RE})},'navy')},
 a5(t){up(t,'a5','kraft',{m:'ok',aL:.3,aR:2.0})},
 a6(t){kaC(t,'a6',()=>{const k='a6';line([[950,640],[1760,640]],16,'#faf7ee');line([[950,640],[1760,640]],8,INK);for(const x of[950,1760])line([[x,612],[x,668]],8,INK);fig(957,636,.42,{m:'flat'});oto(1760,570,1.0,{fl:1,dx:5});note('1秒',1355,740,70,{tape:0,r:.02});cardN(1355,290,Q(t,k,.4),'約3m',{z:140,col:RE})},'navy')},
 a7(t){sk(t,'a7',{m:'angry',aL:2.5,aR:2.5})},
 a8(t){ck(t,'cream',0,960,490,1.1)},
 a9(t){fd(t,'a9','navy')},
 a10(t){const u=Z('a10');undo(t,()=>{const q=u<2.0;if(q){fig(960,932,1.35,{m:u<1.0?'ok':'wow',aL:.7,aR:.7});kutuB(1290,mix(300,880,Math.min(1,pr(u,.1,.55)))-(u>.55&&u<.8?Math.sin((u-.55)/.25*Math.PI)*40:0),1.15);if(u>.6)for(let i=0;i<6;i++){const a=i*1.047+u;star4(1290+Math.cos(a)*190,850+Math.sin(a)*130,14+8*Math.sin(u*9+i),YE)}}
   else{const g=u>3.2,w=pr(u,3.2,3.9);if(g)for(let i=0;i<5;i++)moku(900-i*90*w,920-hash(i)*30,60+i*12,'#d8bd92',.8);run(960+(g?Math.sin(t2x*60)*5:0)+(u>4.2?(u-4.2)**2*4200:0),932,1.35,u*7,{m:g?'wow':'ok',v:g?1:.35,wh:g?1:0})}})},
 // ---- 2. だんだん はやく ----
 b0(t){const u=Z('b0'),X=u*420+u*u*70,sp=Math.round(mix(12,45,eio(pr(u,.4,5.2))));has(t,'roadS',u,500,0,{X},()=>{const p=mix(1200,-500,pr(u,1.6,4.2));ani('hen',p,850-Math.abs(Math.sin(u*13))*20,160);const q=mix(1900,-500,pr(u,2.6,5.4));ani('dogR',q,860-Math.abs(Math.sin(u*12))*24,250);run(860,935,1.25,X/62,{m:u>4.4?'ok':'flat'})});hud('時速 '+sp+'km')},
 b1(t){kaC(t,'b1',()=>{const k='b1';panel(1340,560,760,470,'#cfe2ea',()=>{michi(t2x*700+400,{y:120,g:200,lw:100});run(0,200,.84,t2x*15,{ku:0,m:'flat'})});note('人間の いちばん',1340,200,64,{k:Q(t,k,.1),tape:0,r:-.02});cardN(1340,850,Q(t,k,1.7),'時速 約45km',{z:92,col:RE})},'navy')},
 b2(t){const u=Z('b2'),X=u*1500+3000;has(t,'roadS',u,1500,0,{X},()=>{const p=u<2.4?mix(-600,700,eio(pr(u,.3,1.9))):mix(700,-900,eio(pr(u,2.8,4.6)));for(let i=0;i<4;i++)moku(p-160-i*70,856-hash(i)*20,34+i*8,'#c9b291',.6);at(p,850-Math.abs(Math.sin(u*17))*34,1,()=>spr('chiA',0,0,430,{fl:1,wk:u*17,r:Math.sin(u*17)*.05}));run(1200,935,1.25,u*19,{m:u<2.6?'wow':'ok'})});hud('時速 '+Math.round(mix(70,110,pr(u,1.5,4.4)))+'km')},
 b3(t){kaC(t,'b3',()=>{const k='b3';spr('chiA',1340,760,600,{fl:1,b:20});cardN(1340,850,Q(t,k,1.2),'時速 約100km',{z:92,col:RE})})},
 b4(t){up(t,'b4','navy',{m:'ok',aL:.3,aR:2.4})},
 b5(t){const u=Z('b5'),X=u*3400;has(t,'mameB',u,3400,0,{X,y:-160,b:()=>{const nx=mix(2900,-300,eio(pr(u,.7,5.0)));paper(()=>c.rect(-60,776,2100,20),'#8a8f98',8);still(()=>{const w=1866*1.05,im=IM.trainS,h=w*im.height/im.width;const f=1.05,x0=nx-w+48*f,sw=143;for(let x=x0-sw*f;x>-200;x-=sw*f)if(x<1980)c.drawImage(im,195,0,sw,im.height,x-1,775-h,sw*f+2,h);c.drawImage(im,48,0,im.width-48,im.height,x0,775-h,w-48*f,h)})}},()=>{run(960,940,1.3,u*24,{m:u<3?'wow':'ok',wh:u>3.4?1:0,lean:.2});});hud('時速 '+Math.round(mix(180,340,pr(u,.4,4.4)))+'km')},
 b6(t){kaC(t,'b6',()=>{const k='b6';c.save();c.beginPath();c.rect(880,0,1100,1080);c.clip();still(()=>spr('trainS',1080,690,1560,{b:18}));c.restore();cardN(1340,830,Q(t,k,1.2),'時速 約300km',{z:92,col:RE})},'navy')},
 b7(t){sk(t,'b7',{m:'wow',aL:2.5,aR:2.5})},
 b8(t){kaC(t,'b8',()=>{const k='b8',L=[['人間',45,'#f2b51f'],['チーター',100,'#c98d4e'],['新幹線',300,'#4a78c8'],['音',1200,RE]];L.forEach(([s,v,col],i)=>{const q=eio(pr(t,v_(k)+(i<3?i*.12:1.0),v_(k)+(i<3?.5+i*.12:2.0))),y=230+i*150;tx(s,1080,y,s.length>3?58:66,INK,{f:DG,al:'right'});if(q>0)paper(()=>c.rect(1110,y-38,Math.max(8,v/1200*640*q),76),col,9)});cardN(1340,850,Q(t,k,1.6),'時速 約1200km',{z:92,col:RE})})},
 b9(t){up(t,'b9','kraft',{m:'flat',aL:.3,aR:.3})},
 b10(t){const u=Z('b10'),q=mix(.35,1,pr(u,.6,4));nag('fuusB',u*2600,{y:-60,b:3});kazeM(u,16);cam(960,540,1,()=>{run(1000+Math.sin(t2x*46)*4,1500,3.0,0,{m:'wow',v:.2,lean:.1});hohoF(q)});rim('navy',922)},
 b11(t){const u=Z('b11')+5;bg('kraft');kazeM(u,12,120,640,'#fbf7ec');run(1000+Math.sin(t2x*46)*4,1500,3.0,0,{m:'worry',v:.2,lean:.1});hohoF(1);rim('navy',922)},
 b12(t){kaC(t,'b12',()=>{const k='b12';panel(1340,480,860,620,'#cfe2ea',()=>{run(-150,255,1.05,t2x*20,{m:'wow',lean:.2});for(let i=0;i<5;i++){const f=((t2x*1.3+i*.21)%1),x=mix(420,60,f);fade(Math.min(1,(1-f)*3),()=>yaS(x,-210+i*92))}note('空気',300,-250,60,{tape:0,r:.03,k:Q(t,k,.1)})})})},
 b13(t){up(t,'b13','navy',{m:'flat',aL:1.4,aR:1.4})},
 b14(t){kaC(t,'b14',()=>{const k='b14';panel(1340,430,860,520,'#cfe2ea',()=>{run(-190,232,.92,0,{m:'wow',v:.5,H:[[120,30],[96,70]],Hf:1});for(let i=0;i<5;i++)yaS(60+Math.sin(t2x*7+i)*14,-150+i*72)});note('音の 速さ',1560,205,58,{tape:0,r:-.02});cardN(1340,820,Q(t,k,1.9),'約3トン',{z:124,col:RE})},'navy')},
 b15(t){const u=Z('b15'),X=u*3000,p=Math.sin(u*2.6)*26;has(t,'fuusB',u,3000,0,{X},()=>{const z=eio(pr(u,1.4,2.0));if(u<1.4)kazeM(u,14,200,560);shd(1500,900,640,.35);at(mix(2700,1420,z)+p,905,1,()=>spr('zou',0,0,900,{b:20,r:Math.sin(u*9)*.012}));run(720+p,938,1.3,u*17,{m:u<1.5?'worry':'wow',lean:.32,H:u>1.9?[[128,14],[108,70]]:0,Hf:1})})},
 b16(t){up(t,'b16','kraft',{m:'flat',aL:.3,aR:.3})},
 b17(t){sk(t,'b17',{m:'worry',aL:.9,aR:.9})},
 b18(t){kaC(t,'b18',()=>{const k='b18';note('音の 速さに なる 力',1340,220,62,{k:Q(t,k,.1),tape:0,r:-.02});for(const i of[0,1])oni(1200+i*280,500,1.35*Q(t,k,2.1+i*.15),i?.06:-.06);cardN(1340,800,Q(t,k,2.4),'2個分',{z:124,col:RE})})},
 b19(t){up(t,'b19','navy',{m:'ok',aL:.3,aR:.3})},
 b20(t){kaC(t,'b20',()=>{const k='b20';for(let i=0;i<4;i++)fade(1-pr(t,v_(k)+.4,v_(k)+.9)*.7,()=>yaS(1200+(i%2)*200,260+i*90));batuK(1340,400,Q(t,k,.6));cardN(1340,760,Q(t,k,.3),'空気なし',{z:110,col:INK})},'navy')},
 b21(t){kaC(t,'b21',()=>{const k='b21',n=Math.floor(pr(t,v_(k)+1.2,v_(k)+2.8)*40);for(let i=0;i<n;i++)oni(985+(i%10)*80,320+Math.floor(i/10)*112,.40);note('1km で',1340,170,70,{k:Q(t,k,.7),tape:0,r:-.02});cardN(1340,835,Q(t,k,2.5),'約40個',{z:112,col:RE})})},
 b22(t){const u=Z('b22'),X=u*3000;has(t,'fuusB',u,3000,0,{X},()=>{const mx=985,my=478;run(900,938,1.3,u*18,{m:t2%.3<.15?'wow':'ok'});for(let i=0;i<6;i++){const f=((u*1.6+i/6)%1),x=mix(2150,mx+40,f),y=my+26-Math.sin(f*Math.PI)*120-(1-f)*60;oni(x,y,mix(.75,.36,f),f*5,0,f>.9?2:0)}if(t2%.3<.15)for(let i=0;i<4;i++)disc(975+hash(i+Math.floor(u*9))*70,500+hash(i*3+Math.floor(u*9))*50,7,'#fffdf6',2)});cardN(400,150,1,Math.min(40,Math.floor(u*6.2))+'個',{z:90,col:RE})},
 b23(t){up(t,'b23','kraft',{m:'flat',aL:.3,aR:.3},()=>{for(const[x,y]of[[1030,470],[880,520]])disc(x,y,9,'#fffdf6',3)})},
 // ---- 3. 音の かべ ----
 c0(t){const u=Z('c0'),X=u*4200;has(t,'umiB',u,4200,0,{X,col:'#e6d5b4',y:-120},()=>{for(let i=0;i<5;i++)moku(700-i*110,915-hash(i+Math.floor(u*8))*40,46+i*12,'#f0e4c8',.8);run(860,935,1.3,0,{wh:1,m:'ok'})});hud('時速 '+Math.round(mix(700,1100,pr(u,.3,4.6)))+'km')},
 c1(t){kaC(t,'c1',()=>{const k='c1';panel(1340,430,700,560,'#f0e2c4',()=>{c.save();c.translate(0,-150);c.scale(2.1,2.1);c.translate(0,-160);run(0,300,1,0,{wh:1,lean:0});c.restore()});cardN(1340,835,Q(t,k,1.3),'1秒に 約340歩',{z:84,col:RE})},'navy')},
 c2(t){kaC(t,'c2',()=>{const k='c2',on=t>v_(k)+1.0;for(let i=0;i<7;i++){const f=i==3,dn=f&&on;paper(()=>c.roundRect(945+i*114,330+(dn?12:0),108,400,12),dn?YE:'#fffdf6',6);tx('ドレミファソラシ'.replace('ファ','F')[i].replace('F','ファ'),999+i*114,670+(dn?12:0),f?56:62,dn?RE:'#8a8478',{f:DG})}for(const i of[0,1,3,4,5])paper(()=>c.roundRect(1018+i*114,330,70,230,8),'#2a2830',4);if(on)oto(1360,250-Math.abs(Math.sin(t2x*9))*24,.8*Q(t,k,1.0),{m:'o'})})},
 c3(t){sk(t,'c3',{m:'wow',aL:2.5,aR:2.5})},
 c4(t){const u=Z('c4'),X=u*4800,M=mix(.72,.96,eio(pr(u,.4,4)));has(t,'umiB',u,4800,0,{X,col:'#e6d5b4',y:-120},()=>{waM(760,840,u,M,{C:760,d:.13,n:12});run(700+Math.sin(t2x*40)*4*pr(u,2,4),935,1.3,0,{wh:1,m:u<2.6?'ok':'worry'});const n=Math.min(6,Math.floor(u*1.6)+1);for(let i=0;i<n;i++)oto(mix(1700,1060+i*150,eio(pr(u,i*.6,i*.6+1.2)))-pr(u,3,5)*i*46,850-(i%2)*30-Math.abs(Math.sin(u*9+i))*14,.95,{fl:0,m:'o'})});hud('時速 '+Math.round(mix(1100,1180,pr(u,.3,4.6)))+'km')},
 c4a(t){up(t,'c4a','navy',{m:'worry',aL:.4,aR:.4},()=>{for(let i=0;i<3;i++)oto(1420+i*180,790-(i%2)*70,1.5,{fl:1,dx:5})})},
 c5(t){kaC(t,'c5',()=>{const k='c5';panel(1340,480,860,620,'#f0e2c4',()=>{waM(60,150,t2x,.94,{C:420,d:.17,n:9,col:'#2f7f86',w:8});run(20,250,.95,0,{wh:1,m:'worry'});for(let i=0;i<4;i++)oto(190+i*62,180-(i%2)*30,.62,{m:'o'})});note('足音',1560,215,60,{k:Q(t,k,.3),tape:0,r:.03})})},
 c6(t){up(t,'c6','kraft',{m:'flat',aL:.4,aR:.4},()=>{for(let i=0;i<3;i++)oto(1420+i*180,790-(i%2)*70,1.5,{fl:1,dx:5})})},
 c7(t){ck(t,'navy',0,960,490,1.1)},
 c8(t){const u=Z('c8'),X=u*5200,M=u<4.4?mix(.96,1.0,pr(u,0,4)):mix(1.0,1.5,eio(pr(u,4.4,6)));const sk_=u<4.4?Math.sin(t2x*60)*7*pr(u,.5,4):0;c.save();c.translate(sk_,sk_*.4);has(t,'umiB',u,5200,0,{X,col:'#e6d5b4',y:-120},()=>{const rx=u<4.4?mix(700,860,eio(pr(u,.4,4.2))):mix(860,1080,eio(pr(u,4.4,5.4)));waM(rx+50,840,u,M,{C:760,d:.13,n:14,w:u<4.4?10:8});
   for(let i=0;i<6;i++){const p=u<4.4?0:eio(pr(u,4.4+i*.05,5.6+i*.06)),bx=mix(1060,1010,pr(u,0,4))+i*(104-pr(u,0,4)*30),x=mix(bx,-300-i*160,p),y=850-(i%2)*30-Math.sin(p*Math.PI)*(180+i*50);oto(x,y,.95,{fl:p>0?0:1,m:'o',r:p*7*(i%2?1:-1)})}
   if(u>4.4&&u<5.6)fade(1-pr(u,4.9,5.6),()=>{const q=eio(pr(u,4.4,5));for(let i=0;i<9;i++)moku(rx+60-hash(i)*120*q,820-(i-4)*78*q,70+q*30,'#ffffff',.75)});
   run(rx,935,1.3,0,{wh:1,m:u<4.4?'angry':'wow',lean:.3,H:u<4.4?[[128,16],[108,66]]:0,Hf:1})});c.restore();hud('時速 '+Math.round(u<4.4?mix(1180,1224,pr(u,.3,4.2)):mix(1240,1500,pr(u,4.4,6)))+'km')},
 c9(t){const u=Z('c9'),X=u*5600;has(t,'umiB',u+3,3000,0,{X,col:'#e6d5b4',y:-120},()=>{waM(1040,840,u,1.6,{C:560,d:.17,n:12,w:7});run(1000,935,1.3,0,{wh:1,m:'flat'})})},
 c10(t){up(t,'c10','navy',{m:'flat',aL:.3,aR:.3})},
 c11(t){kaC(t,'c11',()=>{const k='c11',u=t2x;michi2(700);run(1640,790,.95,0,{wh:1,m:'ok'});for(let i=0;i<4;i++)oto(980+i*120+Math.sin(u*3+i)*8,730-Math.abs(Math.sin(u*8+i))*22,.72,{m:'o'});note('足音',1160,480,64,{k:Q(t,k,.3),tape:0,r:-.03})})},
 c11a(t){up(t,'c11a','kraft',{m:'flat',aL:.3,aR:1.9})},
 c11b(t){kaC(t,'c11b',()=>{const k='c11b';at(1340,560,1.9*Q(t,k,.1),()=>{denwa();for(const e of[1])for(let i=0;i<3;i++){const f=(t2x*1.2+i/3)%1;fade(1-f,()=>{c.strokeStyle=YE;c.lineWidth=12;c.beginPath();c.arc(70,-130,30+f*110,-1.2,.0);c.stroke()})}},.02)},'navy')},
 c11c(t){kaC(t,'c11c',()=>{const k='c11c',w=t-v_(k);for(const[y,s,col]of[[330,'電波',YE],[600,'音','#2f7f86']]){line([[1010,y+60],[1780,y+60]],8,'#b8ae98');tx(s,960,y+20,64,INK,{f:DG})}const f=(t2x*1.7)%1;for(let i=0;i<7;i++)fade(.15+.12*i,()=>curve([...Array(8).keys()].map(j=>[mix(1010,1780,cl(f+(i-6)*.03))+j*16-60,320+Math.sin(j*1.57)*26]),11,'#e0a020'));oto(1060+Math.max(0,w)*7,590,.75,{m:'o'});cardN(1390,810,Q(t,k,1.4),'約90万倍',{z:112,col:RE})})},
 c11d(t){up(t,'c11d','navy',{m:'worry',aL:.3,aR:.3})},
 c12(t){const u=Z('c12');hama(t,u,{p:2.1,b:3.9})},
 c13(t){kaC(t,'c13',()=>{const k='c13',w=t-v_(k);panel(1340,480,860,620,'#d6e8ee',()=>{const x=mix(-520,250,eio(pr(w,.1,1.2)));c.fillStyle='#e6d5b4';c.fillRect(-440,190,900,200);c.save();c.globalAlpha=.55;c.fillStyle='#f2b51f';c.beginPath();c.moveTo(x+40,120);c.lineTo(x-900,-330);c.lineTo(x-900,-250);c.lineTo(x+20,130);c.moveTo(x+40,120);c.lineTo(x-560,430);c.lineTo(x-640,430);c.lineTo(x+20,120);c.fill();c.restore();run(x,240,.9,0,{wh:1,m:'ok'});if(w>1.4)at(-250,30,Q(t,k,1.5),()=>{c.fillStyle=YE;c.beginPath();for(let i=0;i<28;i++){const r=i%2?150:195;c.lineTo(Math.cos(i*P2/28)*r,Math.sin(i*P2/28)*r*.62)}c.fill();tx('ドーン',0,5,92,RE,{f:DG})},-.05)})})},
 c14(t){const u=t-v_('c14');bg('kraft');cam(960,540,1,()=>fig(960,1270,2.2,{m:'flat',aL:.1,aR:.1,lean:0}));rim('navy',918)},
 c15(t){kaC(t,'c15',()=>{const k='c15';eha('skyd',1340,440,860,1,0,0);c.save();c.beginPath();c.rect(910,173,860,533);c.clip();const q=eio(pr(t,v_(k)+.5,v_(k)+2.2));hiko(mix(500,1290,q),420+Math.sin(t2x*2)*8,.62,-.06);c.restore();note('X-59',1340,800,84,{k:Q(t,k,.5),tape:0,r:-.02})})},
 c15a(t){kaC(t,'c15a',()=>{const k='c15a';eha('skyd',1340,440,860,1);hiko(1300,440+Math.sin(t2x*2)*8,.62,-.06);cardN(1340,800,Q(t,k,.05),'2026年',{z:124,col:RE})})},
 c16(t){up(t,'c16','kraft',{m:'ok',aL:.3,aR:.3})},
 c17(t){const u=Z('c17');nag('parkB',0,{y:-60});michi(0,{y:800,col:'#cda878',ln:0});const w=u-3.9,j=w>0&&w<1?-Math.sin(w*Math.PI)*190:0;at(1380,935+j,1,()=>{if(u<3.9){spr('nekoZ',0,0,430,{id:11});zzz(-150,-250,u)}else spr('nekoT',0,0,270,{id:12,r:w<1?w*6.28:0})});if(u<2.9)run(mix(260,820,pr(u,.2,2.7)),935,1.25,u*3.2,{v:.34,m:'flat',lean:.05,H:[[70,96],[-90,96]]});else if(u<3.03)suji(u-2.9,.13,935);if(w>0&&w<1.3)don(700,330,w,'ドーン',230)},
 c18(t){ck(t,'cream',0,960,490,1.1)},
 // ---- 4. 2倍 ----
 d0(t){sk(t,'d0',{m:'angry',aL:2.4,aR:2.4})},
 d1(t){kaC(t,'d1',()=>{const k='d1';panel(1340,440,800,560,'#5a3a44',()=>{const q=pr(t,v_(k)+1.2,v_(k)+2.4);glow(170,20,420,.75*q,'255,120,40');run(-30,250,1.05,0,{wh:1,m:'wow',lean:.25});atuM(170,20,q)});cardN(1340,835,Q(t,k,2.3),'約240度',{z:118,col:RE})},'navy')},
 d2(t){up(t,'d2','navy',{m:'worry',aL:.3,aR:.3},()=>glow(1300,500,900,.55,'255,120,40'))},
 d3(t){const u=Z('d3'),X=u*6000,q=pr(u,1.8,5);has(t,'fuusB',u,6000,0,{X},()=>{const x=820;run(x,935,1.3,0,{wh:1,m:u<4.6?'flat':'ok',lean:.12,H:[[150,20],[128,44]],Hf:1,f:()=>{}});atuM(x+330,600,.9);glow(x+300,600,420,.6,'255,120,40');oni(x+262,560,.72,.05+Math.sin(u*9)*.03,q);if(q>.3)for(let i=0;i<3;i++){const f=(u*1.2+i/3)%1;moku(x+230-f*300,500-f*90,24+f*30,'#fff',.55*(1-f))}})},
 d4(t){up(t,'d4','kraft',{m:'ok',aL:.3,aR:.3,noA:1},()=>{for(const e of[-1,1])ude(960,1270+0,2.2,e,960+e*80,800,.2);oni(960,770,1.15,0,1);for(const e of[-1,1])hand(960+e*98,800,42)})},
 d5(t){sk(t,'d5',{m:'wow',aL:2.4,aR:2.4})},
 d5a(t){const u=Z('d5a'),X=u*6000,n=u<.9?0:u<1.7?1:u<2.5?2:3;has(t,'fuusB',u,6000,0,{X},()=>{const x=880,cr=u%.8<.4;run(x,935,1.3,0,{wh:1,m:cr?'wow':'ok',lean:.12,H:u<2.7?[[78,-6],[50,14]]:0,Hf:1});if(u<2.7)oni(x+100,528,.62,.1,1,n)})},
 d6(t){const u=Z('d6'),X=u*6000;has(t,'fuusB',u+4,6000,0,{X},()=>{run(960,935,1.3,0,{wh:1,m:'wow',lean:.1,H:[[62,-26],[-62,-26]],Hf:1})})},
 d7(t){up(t,'d7','navy',{m:'flat',aL:.3,aR:2.55})},
 d8(t){kaC(t,'d8',()=>{const k='d8';michi2(700);run(1660,790,.95,0,{wh:1,m:'ok'});[...'やっほー'].forEach((h,i)=>at(1010+i*125,640-Math.abs(Math.sin(t2x*7+i))*18,1,()=>note(h,0,0,62,{tape:0,r:(i%2-.5)*.1,bg:YE})))})},
 d9(t){up(t,'d9','kraft',{m:'flat',aL:.3,aR:.3})},
 d10(t){const u=Z('d10'),w=pr(u,.4,7.6),sp=1-w,X=9000*(w-w*w/2)*2.2,V=6000*sp;nag('fuusB',X*.35,{y:-60,b:V>3500?3:V>1500?2:1,db:50*sp});michi(X,{ln:V>4000?0:1});if(V>1200)spd(t,8*sp+2,'rgba(255,255,255,.5)',180,760,V);const x=900;if(sp>.02)for(let i=0;i<7;i++){const f=(u*2+i/7)%1;moku(x+90-f*560*sp-20,925-f*50,30+f*70,'#c9c0b4',.75*(1-f))}if(sp>.02)for(let i=0;i<9;i++){const f=(u*4+i/9)%1;star4(x+70-f*260*sp,930-hash(i+Math.floor(u*8))*70,13*(1-f)+3,YE)}
  if(sp>.02)at(0,0,1,()=>run(x,935,1.3,0,{v:0,lean:-.34*Math.min(1,sp*2),m:sp>.3?'wow':'worry',H:[[110,-30],[-110,-20]]}));else sta(x,935,1.3,{m:'flat'});hud(sp>0?`${(24*(1-sp*sp)).toFixed(0)}km すすんだ`:'24km すすんだ')},
 d11(t){kaC(t,'d11',()=>{const k='d11';line([[960,560],[1740,560]],26,'#faf7ee');line([[960,560],[1740,560]],14,'#86828c');run(970,540,.55,0,{v:0,lean:-.3,H:[[110,-30],[-110,-20]],m:'wow'});sta(1740,540,.55,{m:'flat'});line([[1020,630],[1690,630]],8,RE);for(const e of[-1,1])line([[1355+e*335-e*24,612],[1355+e*335,630],[1355+e*335-e*24,648]],8,RE);cardN(1350,780,Q(t,k,1.1),'約24km',{z:124,col:RE})},'navy')},
 d12(t){up(t,'d12','navy',{m:'worry',aL:.3,aR:.3})},
 d13(t){const u=Z('d13');hara(t,u,()=>{sta(1180,905,.8,{m:'flat'});const q=pr(u,2.2,4.6);if(q>0)for(let i=0;i<3;i++)wa(-400,760,q*1300+300-i*90,.6,9)})},
 d14(t){const u=Z('d14')+4.6,w=t-v_('d14');hara(t,u,()=>{sta(1180,905,.8,{m:'wow'});[...'ーーほっや'].forEach((h,i)=>{const f=pr(w,-.35+i*.28,.95+i*.28);if(f>0&&f<1)note(h,mix(-120,1050,f),690-Math.sin(f*Math.PI)*60,96,{tape:0,bg:YE,r:Math.sin(f*9+i)*.1})})})},
 d15(t){up(t,'d15','kraft',{m:'worry',aL:.3,aR:.3})},
 d16(t){ck(t,'navy',0,960,490,1.1)},
 d17(t){const k='d17',w=t-v_(k);bg('cream');michi2(720,1);const go=pr(w,.1,1.7),R=mix(200,1330,go),mj=[['や',330],['っ',560],['ほ',790],['ー',1020]];const st=2.2;mj.forEach(([h,x],i)=>{if(R<x)return;const d=Math.max(0,w-st)*560,ex=1510-(3-i)*0,X=Math.min(x+d,1520),ar=(1520-x)/560+st,done=w>ar;if(!done)note(h,X,430,96,{tape:0,bg:YE,r:(i%2-.5)*.08});else note(h,740+(3-i)*190,190,88,{tape:0,bg:YE,r:(i%2-.5)*.08,k:back(pr(w,ar,ar+.2))})});if(w<1.9)run(R,800,.9,0,{wh:1,m:'wow'});sta(1660,800,.95,{m:w<2.6?'flat':'wow',H:[0,[-70,-40]]});note('とどいた じゅん',330,190,56,{k:back(pr(w,2.7,2.95)),tape:0,r:-.02});},
 d18(t){up(t,'d18','navy',{m:'ok',aL:.3,aR:.3})},
 d19(t){const u=Z('d19');c.drawImage(IM.roadF,-140,-60,2200,1180);const q=pr(u,0,7.2);mul('#ff9a50',.55*pr(u,.5,3.5));mul('#2a2f66',.62*pr(u,3.6,6.8));const z=mix(1.35,.42,eio(pr(u,0,7)));run(960+Math.sin(u*5)*8*z,mix(950,690,eio(pr(u,0,7))),z,u*5,{v:.28,lean:0,d:{back:1}});const h=Math.min(6,1+Math.floor(u/1.1));note(h+'時間',1560,230,100,{tape:0,r:.03});rim('navy',1010)},
 d20(t){kaC(t,'d20',()=>{const k='d20';run(1340,700,1.5,t2x*4.6,{v:.4,m:'flat'});cardN(1340,820,Q(t,k,.7),'約6時間',{z:118,col:RE})})},
 // ---- 5. ほんばん ----
 e0(t){const u=Z('e0');cam(mix(960,1000,eio(pr(u,0,6))),540,mix(1.1,1.0,eio(pr(u,0,2))),()=>undo(t,()=>{line2();ani('kameL',760,850,230);ani('capyA',1010,890,300);ani('nekoT',1270,925,220);const q=back(pr(u,2.6,2.9));if(q>0)at(1500,860,q,()=>{c.setLineDash([26,20]);c.strokeStyle='#fff';c.lineWidth=9;c.strokeRect(-95,-250,190,300);c.setLineDash([]);tx('？',0,-96,170,'#fff',{f:DG,sw:22,st:INK})});kan(330,802,'スタート','#2f7f86',.9)}))},
 e1(t){kaC(t,'e1',()=>{const k='e1';[['カメ','kameL',1],['カピバラ','capyA',1],['ネコ','nekoT',0]].forEach(([s,n,f],i)=>{const y=215+i*165;card(1340,y,760,140,'#fffdf6');spr(n,1090,y+58,n=='kameL'?170:n=='capyA'?140:84,{fl:f,b:4,sy:2});tx(s,1420,y+4,72,INK,{f:DG})});card(1340,710,760,140,'#fff1c4');tx('？',1340,714,100,RE,{f:DG,z:1})},'navy')},
 e2(t){const u=Z('e2');undo(t,()=>{line2();ani('kameL',760,850,230);ani('capyA',1010,890,300);ani('nekoT',1270,925,220);const w=u<2.2;run(mix(2050,1540,eio(pr(u,.1,2.2))),935,1.2,u*9,{v:w?.6:0,m:'ok',H:u>2.4?[[125,-90],[-60,110]]:0});kan(330,802,'スタート','#2f7f86',.9)})},
 e3(t){fd(t,'e3','kraft')},
 e4(t){up(t,'e4','navy',{m:'worry',aL:.3,aR:.3})},
 e5(t){const u=Z('e5');mae(t,u,()=>{sta(mix(760,960,eio(pr(u,.2,1.8))),930,1.2,{m:'flat',v:u<1.8?.4:0,lean:u>2.6?.08:0,H:0})})},
 e6(t){up(t,'e6','kraft',{m:'flat',aL:.3,aR:2.55})},
 e7(t){kaC(t,'e7',()=>{const k='e7',w=t-v_(k);line([[960,540],[1740,540]],26,'#faf7ee');line([[960,540],[1740,540]],14,'#86828c');sta(960,520,.6,{m:'flat',H:[[70,-40]]});at(1740,440,.75,()=>{c.fillStyle=YE;c.beginPath();for(let i=0;i<24;i++){const r=i%2?100:140;c.lineTo(Math.cos(i*.2618)*r,Math.sin(i*.2618)*r*.8)}c.fill();tx('ドン',0,6,88,RE,{f:DG})});oto(mix(1640,1110,pr(w,.3,3.4)),500,.62,{fl:1,m:'o'});tx('24km',1350,620,64,INK,{f:DG});cardN(1350,790,Q(t,k,1.5),'約70秒',{z:124,col:RE})})},
 e7a(t){up(t,'e7a','navy',{m:'ok',aL:.3,aR:.3})},
 e7b(t){kaC(t,'e7b',()=>{const k='e7b';panel(1340,440,860,560,'#39466e',()=>{kumoK(230,-150);const w=t-v_(k),f=w>.3&&w<.7;if(w>.3)ina(230,-90,f?1:.55);c.fillStyle='#2b3350';c.fillRect(-440,190,900,120);at(-250,190,1.15,()=>{paper(()=>{c.rect(-70,-90,140,90);c.moveTo(-94,-88);c.lineTo(0,-168);c.lineTo(94,-88);c.closePath()},'#8a6642',8);c.fillStyle='#ffd98a';c.fillRect(-26,-64,52,42)});const q=pr(w,1.0,2.6);if(q>0){line([[-150,238],[200,238]],7,YE)}});cardN(1090,800,Q(t,k,.5),'3秒',{z:100,col:INK});cardN(1570,800,Q(t,k,2.4),'約1km',{z:100,col:RE});tx('→',1310,804,90,INK,{f:DG})},'cream')},
 e7c(t){const u=Z('e7c');heya(t,()=>{mado(u,()=>{c.fillStyle='#2c3658';c.fillRect(1080,120,640,520);kumoK(1500,190);const f=u>.7&&u<.95?1:u>1.05&&u<1.2?.6:0;if(f){c.fillStyle=`rgba(214,224,255,${.42*f})`;c.fillRect(1080,120,640,520)}if(u>.7&&u<1.3)ina(1500,250,1);for(let i=0;i<34;i++){const x=1080+hash(i)*660,y=120+((hash(i*3)*520+u*900)%560);line([[x,y],[x-10,y+44]],4,'rgba(190,210,240,.6)')}});const n=u<1.7?0:u<2.7?1:u<3.7?2:3;fig(700,918,1.35,{m:u<.7?'flat':u<3.9?'wow':'worry',aL:.3,aR:n?2.3:.3});for(let i=1;i<=3;i++)note(i+'',50+i*175,160,90,{k:back(pr(u,.75+i,.95+i)),tape:0,r:(i%2-.5)*.08,bg:i==3?YE:undefined});if(u>3.9)at(1400+Math.sin(u*50)*6,770,back(pr(u,3.9,4.1)),()=>big_('ゴロゴロ…',0,0,110,YE,{sw:26,st:INK}))},{yo:1})},
 e7d(t){up(t,'e7d','kraft',{m:'worry',aL:.3,aR:.3})},
 e7e(t){ck(t,'cream',0,960,490,1.1)},
 e8(t){const u=Z('e8'),s=Math.min(70,Math.floor(mix(0,70,pr(u,.3,6.3))));mae(t,u,()=>{const w=u<1.8?0:u<4.2?1:2;if(w==0)sta(960,930,1.2,{m:'flat',lean:.08});if(w==1){const a=1.4+Math.sin(u*5)*1.1;sta(960,930-Math.abs(Math.sin(u*5))*10,1.2,{m:'ok',H:[-1,1].map(e=>[-e*(56+Math.sin(a)*108),38+Math.cos(a)*108])})}if(w==2)sta(960,930,1.2,{m:u>6.4?'wow':'flat',H:u>6.3?[[70,-40]]:0});const q=pr(u,4.9,7.0);if(q>0)oto(mix(2100,1160,q),700-Math.abs(Math.sin(u*9))*50,1.2,{fl:1,m:'o'});});hud(s+'秒');if(u>6.9)at(1370,360,back(pr(u,6.9,7.05)),()=>{c.fillStyle=YE;c.beginPath();for(let i=0;i<24;i++){const r=i%2?170:225;c.lineTo(Math.cos(i*.2618)*r,Math.sin(i*.2618)*r*.75)}c.fill();tx('ドン',0,6,150,RE,{f:DG})},-.05)},
 e9(t){sk(t,'e9',{m:'wow',aL:2.5,aR:2.5})},
 e10(t){const u=Z('e10'),V=mix(300,6500,pr(u,0,4.6)),X=300*u+680*u*u;has(t,u<3?'fuusB':'mameB',u,V,0,{X,y:u<3?-60:-160},()=>{if(V>4200)waM(960,840,u,mix(.8,1.8,pr(u,3,5.4)),{C:600,d:.15,n:11,w:8});run(mix(700,1000,eio(pr(u,0,4))),935,1.3,X/70,{m:'angry',wh:u>1.6?1:0,lean:.22})});hud('時速 '+(Math.round(mix(0,2450,pr(u,0,5.6))/10)*10)+'km')},
 e11(t){const u=Z('e11');gool(t,u,{p:4.4})},
 e12(t){const u=Z('e12')+6.8;gool(t,u,{p:4.4,b:7.8,hi:9})},
 e13(t){const u=Z('e13'),sp=1-pr(u,0,2.6),X=5200*(1-sp*sp)*.6;nag('umiB',X*.35,{y:-120,b:sp>.6?2:1});michi(X,{col:'#e6d5b4'});for(let i=0;i<6;i++){const f=(u*2+i/6)%1;if(sp>.05)moku(990-f*420*sp,925-f*50,30+f*60,'#f0e4c8',.75*(1-f))}if(sp>.02)run(900,935,1.3,0,{v:0,lean:-.34*Math.min(1,sp*2),m:'wow',H:[[110,-30],[-110,-20]]});else sta(900,935,1.3,{m:'ok',H:[[112,-60],[-112,-60]]})},
 e14(t){sk(t,'e14',{m:'ok',aL:2.6,aR:2.6})},
 // ---- 6. はんてい ----
 f0(t){const u=Z('f0');undo(t,()=>{hyo();const q=pr(u,1.4,4.8);if(u>1.4)run(mix(-240,420,q),935,1.2,u*6,{v:u<4.8?.45:0,m:u<4.8?'flat':'wow'});if(u>3&&u<4.6)0},{mu:['#ffb070',.5]});},
 f1(t){up(t,'f1','kraft',{m:'worry',aL:1.3,aR:1.3})},
 f2(t){kaC(t,'f2',()=>{const k='f2';glow(1340,470,520,.6,'255,220,120');dai(1340,860,'1',190,RE);spr('kameL',1340,680,470,{fl:1,b:14});at(1385,590,Q(t,k,1.0),()=>{for(const e of[-1,1])line([[0,-40],[e*36,-120]],20,'#2f6fc0');disc(0,0,56,YE,10);tx('1',0,3,66,RE,{f:DG})},.06)},'navy')},
 f3(t){sk(t,'f3',{m:'angry',aL:2.2,aR:2.2})},
 f4(t){kaC(t,'f4',()=>{const k='f4';note('100m',1340,250,90,{k:Q(t,k,.1),tape:0,r:-.02});cardN(1340,500,Q(t,k,1.4),'約0.15秒',{z:150,col:RE})})},
 f5(t){up(t,'f5','kraft',{m:'ok',aL:.6,aR:.6})},
 f6(t){kaC(t,'f6',()=>{const w=Z('f6')%1.3,q=w<.12?w/.12:w<.22?1:w<.4?1-(w-.22)/.18:0;for(const e of[-1,1])at(1340+e*190,470,1,()=>{paper(()=>c.ellipse(0,0,150,110,0,0,7),'#fff',14);c.fillStyle='#2a1c14';c.beginPath();c.arc(-8,0,58,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(12,-22,17,0,7);c.fill();c.save();c.beginPath();c.ellipse(0,0,152,112,0,0,7);c.clip();c.fillStyle='#f4cfa9';c.fillRect(-170,-130,340,250*q);c.restore();for(let i=-2;i<3;i++)line([[i*56,-104+Math.abs(i)*16+q*200],[i*68,-146+Math.abs(i)*18+q*226]],9,'#2a1c14')})},'navy')},
 f7(t){fd(t,'f7','navy')},
 f8(t){const u=Z('f8');bg('wood');bideo(t,Math.max(0,u-.6),u);if(u>.6){}},
 f9(t){up(t,'f9','navy',{m:'wow',aL:.3,aR:.3})},
 f10(t){ck(t,'cream',0,960,490,1.1)},
 f11(t){up(t,'f11','kraft',{m:'worry',aL:.3,aR:.3})},
 f12(t){kaC(t,'f12',()=>{oen(1340,470,860,600,1)})},
 f13(t){kaC(t,'f13',()=>{const k='f13',w=t-v_(k);michi2(700);run(1660,790,.95,0,{wh:1,m:'ok'});[...'がんばれ'].forEach((h,i)=>note(h,985+i*128+Math.sin(t2x*2+i)*4,630-Math.abs(Math.sin(t2x*7+i))*18,60,{tape:0,r:(i%2-.5)*.1,bg:YE}))},'navy')},
 f14(t){const u=Z('f14');undo(t,()=>{ani('kameL',330,860,230);ani('capyA',640,870,320,{h:-Math.abs(Math.sin(u*4))*16});ani('nekoT',900,860,200,{h:-Math.abs(Math.sin(u*4+1))*20});[...'がんばれー'].forEach((h,i)=>{const f=pr(u,.5+i*.3,3.0+i*.3);if(f>0)note(h,mix(1060,1130+i*150,eio(f)),mix(420,400+(i%2)*60,f)+Math.sin(u*3+i)*8,74,{tape:0,bg:YE,r:(i%2-.5)*.12,k:back(pr(u,.5+i*.3,.7+i*.3))})});},{mu:['#ffb070',.4]})},
 f15(t){up(t,'f15','navy',{m:'flat',aL:.3,aR:.3})},
 // ---- 7. もう1回 ----
 g0(t){const u=Z('g0');undo(t,()=>{kan(250,802,'スタート','#2f7f86',.9);line2();ani('dogR',1560,800,190,{l:1});ani('hen',1760,800,130,{l:1});ani('nekoT',1330,800,150);ani('capyB',1080,802,230);ani('kameL',800,860,230);const j=u>2.6&&u<3.1?-Math.sin((u-2.6)/.5*Math.PI)*40:0;if(u<3.2)fig(540,935+j,1.2,{m:u<2.6?'ok':'wow',lean:.04});else run(mix(540,700,pr(u,3.2,5)),935,1.2,u*7,{ku:0,v:.5,m:'ok'})});if(u>2.5&&u<3.8)don(1050,370,u-2.5,'ドン！',200)},
 g1(t){const u=Z('g1'),S=[[0,2.6],[4.6,7.2],[9.2,11.0]],X=u*150;let p=0,on=0;for(const[a,b]of S){p+=pr(u,a,b)*(b-a);if(u>a&&u<b)on=1}const px=p*150,mx=600;undo(t,()=>{const E_=[['capyB',980,250],['nekoT',1300,150],['dogR',1900,200],['hen',2130,140],['capyA',2420,250]];E_.forEach(([n,x,w],i)=>{const q=x-px;if(q>-300&&q<2200)ani(n,q,806,w,{l:q>mx?1:0,h:-Math.abs(Math.sin(u*5+i))*18})});
   ani('kameL',mix(500,1260,pr(u,0,13.4))-0,858-Math.abs(Math.sin(u*4))*4,230);run(mx,935,1.25,p*7.4,{ku:0,v:on?.5:0,m:'ok',H:!on?(u<6||u>11?[[125,-90],[-60,110]]:[[74,96],[-74,96]]):0});
   const W=[['がんばれー',2.4,980],['いいぞー',4.9,1000],['もうすこしー',7.2,1500]];for(const[s,a,x]of W)[...s].forEach((h,i)=>{const f=pr(u,a+i*.16,a+1.5+i*.16);if(f>0&&f<1)note(h,mix(1140+i*118,mx+150,eio(f)),mix(520,610,f)-Math.sin(f*Math.PI)*120,mix(56,44,f),{tape:0,bg:YE,r:(i%2-.5)*.14,k:Math.min(1,f*8)})})},{X:px})},
 g2(t){up(t,'g2','kraft',{m:'ok',aL:.3,aR:2.55})},
 g3(t){const u=Z('g3');undo(t,()=>{kan(1240,800,'ゴール',RE,1.5);ani('capyA',360,806,240,{h:-Math.abs(Math.sin(u*5))*18});ani('nekoT',620,804,150,{h:-Math.abs(Math.sin(u*5+1))*18});ani('hen',820,804,130,{h:-Math.abs(Math.sin(u*5+2))*18});ani('kameL',1640,860,230);const q=pr(u,.1,3.2);run(mix(500,1280,q),935,1.25,u*6.6,{ku:0,v:u<3.2?.5:0,m:'ok',H:u>1.4?[[125,-105],[-125,-105]]:0});if(u<2.6)line([[1050,664],[1430,664]],12,'#faf7ee');else for(let i=0;i<22;i++){const f=pr(u,2.6,4.6);at(1240+(hash(i)-.5)*900*f,620-Math.sin(f*2.4)*330*hash(i+3)+f*200,1,()=>{c.fillStyle=HC[i%5];c.fillRect(-10,-7,20,14)},u*5+i)}})},
 g4(t){fd(t,'g4','kraft')},
 g5(t){sk(t,'g5',{m:'ok',aL:2.6,aR:2.6})},
 h7(t){ticket2(t,s_('h7'),[['音の 速さで',-190,130,INK],['走りたい',-50,130,INK]],'聞こえる 速さで',TM.stampT||e_('h7')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0');neru(t,u,0,{m:'ok'})},
 m1(t){const u=Z('m1');neru(t,u+5,0,{m:'ok',x:672,cy:640,z:1.45})},
 m2(t){kaC(t,'m2',()=>{const k='m2';spr('kameL',1340,700,600,{fl:1,b:16,r:Math.sin(t2*3)*.015});cardN(1340,820,Q(t,k,1.0),'時速 約300m',{z:96,col:RE})},'navy')},
 m3(t){neru(t,Z('m3')+8,0,{m:'ok',x:672,cy:640,z:1.45})},
 m4(t){neru(t,Z('m4')+10,0,{m:'flat',x:672,cy:640,z:1.45})},
 m5(t){const u=Z('m5');neru(t,u+12,1,{m:'flat',wa:pr(u,3.6,7.6)})},
 m6(t){const u=Z('m6'),w=t-v_('m6');neru(t,u+20,1,{m:'flat',wa:1,mj:w})},
 m7(t){ck(t,'navy',0,960,490,1.1)},
 fin(t){const u=Z('fin'),q=eio(pr(u,0,10));neru(t,u+26,1,{m:'flat',x:mix(960,932,q),cy:mix(540,560,q),z:mix(1,1.1,q),kx:u});c.fillStyle=`rgba(10,10,24,${.95*pr(u,20.4,22)})`;c.fillRect(0,0,W,H)}};
const CUT={};{const c_=['cream','kraft','navy'],skp='ttl a0 a10 b0 b2 b5 b10 b15 c0 c4 c12 c17 d3 d10 d13 d19 e0 e5 e10 f0 f8 f14 g0 m0 fin'.split(' ');let i=0;for(const k in KEY){if(k=='o0'||k=='o1')continue;if(skp.includes(k))CUT[k]=k=='ttl'?'w:navy':['a0','b0','c0','e0','f0','g0','m0'].includes(k)?'i:960:560':'w:'+c_[i%3];else if(i++%5==0)CUT[k]='w:'+c_[(i>>2)%3]}for(const k of['a6','b11','c9','c15a','d14','e12','m1','m3','m4','m6','f13'])delete CUT[k]}
// ---- 部品 ----
const gool0=(t,u)=>{undo(t,()=>{kan(1420,800,'ゴール',RE,1.25);ani('dogR',1640,806,200,{l:1});ani('hen',1800,806,140,{l:1});ani('capyA',760,806,260);run(mix(620,1240,pr(u,0,2.7)),932,1.12,u*9,{ku:0,v:.6,m:'worry'})})};
const line2=()=>{c.fillStyle='#fff';c.fillRect(640,812,16,210)};
const hohoF=q=>{hoho(925+Math.sin(t2x*46)*4,478,q)};
const yaS=(x,y)=>at(x,y,1,()=>paper(()=>{c.moveTo(-74,0);c.lineTo(-20,-34);c.lineTo(-20,-14);c.lineTo(66,-14);c.lineTo(66,14);c.lineTo(-20,14);c.lineTo(-20,34);c.closePath()},'#4a9ad0',8));
const batuK=(x,y,q)=>{if(q>0)at(x,y,q,()=>{for(const[w,col]of[[48,'#faf7ee'],[30,RE]])for(const e of[-1,1])line([[-120,-120*e],[120,120*e]],w,col)})};
const michi2=(y,f)=>{c.save();c.beginPath();c.rect(f?-60:880,y+70,2100,f?40:30);c.fillStyle='#86828c';c.fill();c.restore()};
const denwa=()=>{paper(()=>c.roundRect(-58,-120,116,240,28),'#2f3340',11);c.fillStyle='#d6ecf4';c.beginPath();c.roundRect(-46,-92,92,176,8);c.fill();c.save();c.beginPath();c.roundRect(-46,-92,92,176,8);c.clip();clerkS(0,20,.2);c.restore();line([[-14,-106],[14,-106]],6,'#8a8f98')};
const atuM=(x,y,q)=>{for(let i=0;i<4;i++)fade(q*(.75-i*.15),()=>{c.strokeStyle=['#fff0b0','#ffc04a','#ff8a3a','#e2502f'][i];c.lineWidth=16;c.beginPath();c.arc(x-150-i*8,y,160+i*34+Math.sin(t2x*24+i)*5,-1.05,1.05);c.stroke()})};
const hara=(t,u,f)=>{nag('fuusB',300,{y:-60});michi(0,{y:812,col:'#c8a862',ln:0});if(f)f()};
const mae=(t,u,f)=>{nag('fuusB',420,{y:-60});michi(0,{y:800,g:2000,lw:1990});c.fillStyle='#fff';c.fillRect(1090,812,16,160);kan(520,802,'スタート','#2f7f86');note('24km うしろ',520,560,58,{tape:0,r:-.02});if(f)f()};
const kumoK=(x,y)=>{for(const[a,b,r]of[[-120,10,70],[-40,-30,90],[60,-20,86],[140,14,64],[10,20,84]])disc(x+a,y+b,r,'#7a84a4',10);for(const[a,b,r]of[[-120,10,66],[-40,-30,86],[60,-20,82],[140,14,60],[10,20,80]]){c.fillStyle='#7a84a4';c.beginPath();c.arc(x+a,y+b,r,0,7);c.fill()}};
const ina=(x,y,a)=>fade(a,()=>{paper(()=>{for(const p of[[-20,0],[44,0],[14,96],[62,96],[-40,268],[-6,140],[-56,140]])c.lineTo(x+p[0],y+p[1]);c.closePath()},YE,8)});
const hama=(t,u,o)=>{const w=u-o.b,J=(i,h)=>w>0&&w<1.4?-Math.sin(Math.min(1,w/1.1)*Math.PI)*h:0,sx=w>0&&w<.8?Math.sin(u*70)*12*(1-w/.8):0;c.save();c.translate(sx,0);nag('umiB',0,{y:-60});michi(0,{y:830,col:'#ead9b8',ln:0});parasol(620,900,1.05,w>0?.02+Math.sin(Math.min(w,1.6)*2.2)*.42:Math.sin(u)*.01);at(620,936+J(0,130),1,()=>spr('capyB',30,0,360,{fl:1,sn:w<0?1:0,id:4,r:w>0&&w<1.2?Math.sin(w*8)*.2:0}));if(w<0)zzz(760,650,u);at(1340,930+J(1,300),1,()=>spr('dogR',0,0,260,{id:6,wk:w>0?t2x*14:undefined,r:w>0&&w<1.2?w*5.2:0}));ani('hen',1640,900,170,{h:J(2,220),r:w>0&&w<1.2?Math.sin(w*9)*.5:0,l:1});if(u>o.p&&u<o.p+.13)suji(u-o.p,.13,925);if(w>0&&w<1.2)for(let i=0;i<12;i++)moku(100+i*160,920-w*140-hash(i)*60,60+w*70,'#f0e4c8',.75*(1-w/1.2));c.restore();if(w>0&&w<1.3)don(1180,260,w,'ドーン',190)};
const hyo=()=>{dai(960,850,'1',230,RE);dai(620,850,'2',150,'#4a78c8');dai(1300,850,'3',100,'#4a7a3a');ani('kameL',960,620,270);ani('capyA',620,700,260);ani('nekoT',1300,750,170);at(960,300,1,()=>{note('けっか',0,0,90,{tape:0,r:-.02})})};
const bideo=(t,v,u)=>{const X=960,Y=470,S=.70;c.save();sh(30,16,.5);c.fillStyle='#23252e';c.beginPath();c.roundRect(X-720,Y-430,1440,866,30);c.fill();c.restore();c.save();c.beginPath();c.rect(X-672,Y-378,1344,756);c.clip();c.translate(X-672,Y-378);c.scale(S,S);gool(t,v+3.0,{p:5.2,b:6.6,nr:1,hi:9});c.restore();c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<24;i++)c.fillRect(X-672,Y-378+i*32+((u*60)%32),1344,10);c.fillStyle='#23252e';c.fillRect(X-672,Y-378,360,96);if(u%1<.6)disc(X-630,Y-330,17,RE,3);tx('ゴール前',X-592,Y-328,54,'#fff',{f:DG,al:'left'})};
const oen=(x,y,w,h)=>panel(x,y,w,h,'#cfe2ea',()=>{c.fillStyle='#cda878';c.fillRect(-w/2,150,w,200);for(const[n,X,z,i]of[['kameL',-290,220,0],['capyA',-40,230,1],['nekoT',170,140,2],['hen',330,140,3]])spr(n,X,210-Math.abs(Math.sin(t2x*5+i))*22,z,{fl:!!FLP[n],b:6,id:i});[...'がんばれー'].forEach((s,i)=>note(s,-300+i*150,-140+(i%2)*46+Math.sin(t2x*5+i)*8,68,{tape:0,bg:YE,r:(i%2-.5)*.14}))});
function neru(t,u,yo,o={}){heya(t,()=>{const mx=1240,my=110;paper(()=>c.rect(mx,my,400,360),'#1d2650',16);c.save();c.beginPath();c.rect(mx,my,400,360);c.clip();c.fillStyle='#1d2650';c.fillRect(mx,my,400,360);for(const[x,y]of[[1290,170],[1570,250],[1330,300],[1500,190],[1410,150]])star4(x,y,7,'#fffaeb');disc(1560,170,30,'#f8edc0',4);c.fillStyle='#24344a';c.fillRect(mx,410,400,80);if(o.kx!==undefined)spr('kameL',mix(1180,1700,o.kx/22),424,120,{fl:1,b:3,sy:2});if(o.wa>0&&o.wa<1)for(let i=0;i<3;i++)wa(mx-200,300,o.wa*560+80-i*50,.55,7);c.restore();line([[1440,110],[1440,470]],10,'#faf7ee');line([[1240,290],[1640,290]],10,'#faf7ee');
  if(o.wa>=1)0;futonS(425,912,.6,{m:o.m});kutuB(1180,890,.62);if(o.m=='flat')zzz(330,690,u);if(o.mj!==undefined)[...'ーーほっや'].forEach((h,i)=>{const f=pr(o.mj,-.1+i*.22,1.3+i*.22);if(f>0&&f<1)note(h,mix(1330,470,f),mix(330,560,f)-Math.sin(f*Math.PI)*60,58,{tape:0,bg:YE,r:Math.sin(f*8+i)*.12,k:Math.min(1,f*6,(1-f)*6)})})},{yo:1,x:o.x,cy:o.cy,z:o.z})}
