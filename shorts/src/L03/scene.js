// 第3号の場面。まず「主な場面の絵」だけ。残りの行は本制作で足す
const B=k=>t2x<s_(k),J=k=>{const i=TM.id[k];return t2x>=S[i]&&t2x<E[i]};let t2x=0;
const kitW=(x,y)=>blurD(4,()=>c.drawImage(IM.kitchen,x-620,y-420,1240,760));
const KEY={
 o1(t){blurD(7,()=>pic('kitchen',0,-140,1.1));spr('antA',1260,1290,2900,{id:4,s:0,r:.03});rim('wood',890);doll(400,925,1.0,{back:1,aL:.6,aR:.6})},
 a1(t){pic('cakeP',0,0,1.0);doll(210,1250,1.75,{m:'ok',aL:.4,aR:.5})},
 a2(t){table(t,{hz:700,pl:0,f:()=>{doll(960,1330,2.35,{m:'wow',aL:.2,aR:1.9});c.save();c.restore()},on:()=>{}});c.drawImage(IM.wood,-60,800,2060,700);flat('plate',960,935,820,.27);biteS(975,955,17);at(1370,700,1,()=>spr('fork',0,0,430,{ay:.5,r:-.5}))},
 b1(t){table(t,{hz:600,py:850,f:()=>{biteS(1200,905,80);doll(640,915,1.02,{m:'wow',aL:2.3,aR:2.3});spr('fork',310,920,1180,{r:.2,id:3,fl:1})}})},
 b5(t){table(t,{hz:640,pl:0,z:1.04,f:()=>{biteS(1520,915,80);at(1015+Math.sin(t*2)*6,915,1,()=>spr('fork',0,-470,960,{ay:.5,r:-1.27,id:3}));doll(840,915,1.02,{m:'ok',aL:2.5,aR:1.75})}})},
 b9(t){table(t,{hz:560,pl:0,f:()=>{biteS(1420,1010,125);doll(800,1130,1.62,{m:'worry',aL:-.55,aR:-.55,front:1,lean:Math.sin(t*50)*.02})}});rim('wood',900);note('10cm',330,230,120,{r:-.04,f:DG})},
 c12(t){table(t,{hz:760,pl:0,f:()=>{biteS(1210,920,245);doll(440,920,.5,{aL:2.6,aR:2.6,m:'ok'})}})},
 c19(t){house(t,{y:-40,f:()=>{doll(520,870,.98,{m:'ok',aL:1.6,aR:1.6})}})},
 c26(t){blurD(26,()=>{house(t,{x:300,y:-120,z:1.8,win:(x,y)=>{kitW(x,y);antS(x+20,y+260,620,{hop:0})}})})},
 c28(t){house(t,{y:-40,win:(x,y)=>{kitW(x,y);antS(x+250,y+330,760,{hop:0,s:0})},f:()=>doll(760,890,.88,{back:1,aL:.5,aR:.5})})},
 d1(t){table(t,{hz:520,pl:0,f:()=>{antS(560,760,800,{id:4});antS(1500,800,800,{id:5});doll(960,900,.24,{m:'wow',aL:.3,aR:.3});}});pen(oval(960,850,95,82),9,YE,1,2200)},
 d6(t){pic('kitchen',0,0,1);const o=(t*2400)%1200;lay(.7,0,0,1,()=>{c.save();sh(30,0,.5);c.drawImage(IM.wood,1500,-60,760,1300);c.restore()});for(let i=0;i<16;i++){const x=hash(i)*1450+20,y=(hash(i+40)*1400-o+1400)%1400-160;pen([[x,y],[x,y+190]],8,'rgba(255,255,255,.75)',1,2230+i)}doll(760,860,1.1,{m:'wow',aL:2.7,aR:2.7,lean:.35,wk:.4});note(['つくえの 高さ','約1000m'],1350,300,96,{r:.04,f:DG});at(1330,560,1,()=>arrow([0,-60],[0,330],16,RE,1,2260))},
 d18(t){table(t,{hz:560,pl:0,f:()=>{ball(960,500,410,R=>c.drawImage(IM.kitchen,-R*1.7,-R*1.1,R*3.4,R*2.2),()=>{doll(0,210,.74,{m:'wow',aL:2.4,aR:2.4,lean:.12*Math.sin(t*3)});for(let i=0;i<7;i++){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4;c.beginPath();c.arc(90+hash(i)*110,-60-((t*90+i*60)%260),8+hash(i+4)*16,0,7);c.stroke()}})}})},
 e3(t){dust(t,{f:()=>{doll(900,800,1.0,{m:'ok',aL:1.6,aR:1.6,lean:.3+.06*Math.sin(t*2)});fluff(1480,300,190,'#5a86c8',2301);fluff(330,330,150,'#c8586a',2302);pollen(1500,760,74)}})},
 e9(t){dust(t,{z:1.1,f:()=>{hair([[1740,-120],[1480,260],[1560,620],[1330,1180]],390);doll(640,860,1.0,{m:'wow',aL:.4,aR:1.9})}});note('髪の毛',1500,170,92,{r:.05})},
 e17(t){peak(t,{f:()=>{doll(760,890,.15,{m:'wow',aL:2.5,aR:2.5})}});pen(oval(760,850,72,66),8,RE,1,2320);note('いちごの 山',1640,190,76,{r:.04})},
 f7(t){crayW(t,()=>{kid(960+Math.sin(t*41)*9,540+Math.cos(t*37)*8,2.5,{up:1,r:Math.sin(t*33)*.05})});note('油の つぶ',420,190,80,{r:-.05});fieldS(1640,260,.6)},
 f12(t){crayW(t,()=>{kid(960,530,2.9,{sad:1})})},
 g7(t){nest(t,{y:30,on:()=>{biteS(1560,830,96,{r:.14})},f:()=>{for(const[i,x]of[[0,1330],[1,1010],[2,330],[3,10]])antS(x,920,360,{n:'antA',fl:1,id:20+i,hop:4});doll(680,935,.82,{m:'flat',aL:.1,aR:.1});note(['おひとり','ひとくち'],1080,250,84,{r:-.03})}})},
 g9(t){nest(t,{z:1.1,y:20,f:()=>{antS(1480,925,440,{id:22,hop:4});doll(720,925,1.12,{m:'wow',aL:.9,aR:.9});crumb(720,890,205,.05,3);for(const e of[-1,1]){c.fillStyle='#f4cfa9';c.strokeStyle='#faf7ee';c.lineWidth=8;c.beginPath();c.arc(720+e*190,770,24,0,7);c.stroke();c.fill()}}})},
 h1(t){yard(t,{hz:700,on:()=>hole(1450,850,330),f:()=>{doll(760,925,1.42,{m:'ok',aL:2.6,aR:2.6})}})},
 h5(t){ticket2(t,0,[['だれが',-190,112,INK],['食べたの！',-50,120,INK]],'201名様',0)},
 i2(t){lay(.12,0,0,1,()=>pic('garden',0,-140));doll(960,1420,3.0,{m:'ok',aL:.2,aR:.2});rim('soilD',770,26);crumb(960,930,190,0,5);for(const[i,x,f]of[[0,230,1],[1,560,1],[2,1370,0],[3,1700,0]])antS(x,900+(i%2)*26,215,{id:30+i,fl:f,hop:60})},
};
window.render=t=>{t2=Math.floor(t*12)/12;t2x=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);if(!SUB2.ok){for(const k in SK)SUB2[TM.id[k]]=SK[k];SUB2.ok=1}
 let k=null;for(const q in KEY)if(t>=s_(q)-.001)k=q;bg('kraft');if(k)KEY[k](t);finish();if(!window.NOSUB)sub(t)};
