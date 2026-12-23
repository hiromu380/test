// No.031「雷がずれてる」 音は秒速約340mなので約1kmに3秒。雷の通り道の空気は1万〜3万℃（太陽の表面は約5500℃）
const PTS=[0,.18,-.14,.22,-.06,.16,0];
function bolt(x,y0,y1,w,a){fade(a,()=>{const P=PTS.map((q,i)=>[x+q*(y1-y0)*.42,mix(y0,y1,i/6)]);c.lineJoin='miter';c.lineCap='round';for(const[k,l]of[[INK,w*2],['#ffe34a',w*1.2],['#fff',w*.5]]){c.strokeStyle=k;c.lineWidth=l;c.beginPath();P.forEach(p=>c.lineTo(...p));c.stroke()}})}
const fl=(t,a)=>t>=a&&t<a+.5?1-pr(t,a+.08,a+.5):0;
function storm(t,l){const g=c.createLinearGradient(0,206,0,FLR);g.addColorStop(0,`rgb(${mix(40,120,l)|0},${mix(48,125,l)|0},${mix(82,165,l)|0})`);g.addColorStop(1,`rgb(${mix(92,170,l)|0},${mix(104,175,l)|0},${mix(140,200,l)|0})`);c.fillStyle=g;c.fillRect(-60,200,W+120,H);c.fillStyle='#3f7a4c';c.fillRect(-60,FLR,W+120,H);c.fillStyle='#336640';c.fillRect(-60,FLR,W+120,22)}
const dark=(x,y,s,l=0)=>cloudG(x,y,s,l>.3?'#8d93b5':'#4a5072');
play(t=>{const tk=talk(t,'client');
 const F3=TM.f3+.15,F1=TM.f1+.15,F0=TM.f0+.12,B3=F3+3,B1=F1+1;
 if(on(t,2)||on(t,3)){const f=S[2]+.35,l=fl(t,f);storm(t,l*.7);dark(850,430,.7,l);const u=pr(t,f,f+3);if(l>0)bolt(850,480,FLR,13,l);cust(340,FLR-272*.7,.75,on(t,3)?'angry':'flat',{talk:tk,up:on(t,3)?.6:0});
  const x=mix(850,370,u);if(t>f){for(let i=0;i<3;i++){const r=40+i*34;c.strokeStyle='#ffd60a';c.lineWidth=11-i*2;fade(1-i*.28,()=>{c.beginPath();c.arc(x+60,FLR-250,r,Math.PI-.7,Math.PI+.7);c.stroke()})}tx('音',x+92,FLR-250,64,YE,{f:DG});arrow(850,FLR-60,410,FLR-60,WH,10);tx('1km',630,FLR-110,64,WH);tx((3*u).toFixed(1)+'秒',CX,620,120,u>=1?YE:WH,{f:DG})}}
 else{ // 近づく場面: 雲の大きさと位置で近さを表す
  const st=t<S[5]?0:t<S[7]?1:t<S[9]?2:3,k=st==0?eio(pr(t,TM.near,S[5])):0,tr=(a,b)=>trap(pr(t,a,b));
  const near=t<S[6]?0:t<S[7]?.35*tr(S[6]+.6,S[7]):t<S[8]?.35:t<S[9]?.35:t<TM.f0?mix(.35,1,tr(S[9]-.05,S[9]+.7)):1;
  const x=mix(870,560,near),y=mix(520,430,near),s=mix(.55,1.35,near),l=Math.max(fl(t,F3)*.45,fl(t,F1)*.7,fl(t,F0)),px=mix(370,540,near),run=t>=TM.near&&t<S[5]||t>=S[6]+.6&&t<S[7]||t>=S[9]-.05&&t<S[9]+.75;
  quake(t,Math.max(shake(t,B3,.6,7),shake(t,B1,.6,16),shake(t,F0,.7,34)),()=>{storm(t,l);const sc=k*600+near*900;for(let i=0;i<6;i++){const a=((i*260-sc)%1560+1560)%1560-200;if(Math.abs(a-px)>110)at(a,FLR+4,.6,()=>{box(-16,-150,32,150,6,'#6b4a30',INK,8);c.fillStyle='#2f6b45';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(0,-200,82,0,7);c.fill();c.stroke()})}
   dark(x-260*s,y-40,s*.8,l);dark(x+240*s,y-30,s*.8,l);if(fl(t,F3)>0)bolt(x+40,y+30,FLR,12,fl(t,F3));if(fl(t,F1)>0)bolt(x+170,y+40,FLR,20,fl(t,F1));if(fl(t,F0)>0)bolt(px,y+40,FLR-420,34,fl(t,F0));dark(x,y,s,l);
   c.save();c.strokeStyle='#cfe0f5';c.lineWidth=5;c.globalAlpha=.5;for(let i=0;i<40*(.4+near);i++){const a=hash(i)*W,b=620+((hash(i+9)*580+t*1500)%580);c.beginPath();c.moveTo(a,b);c.lineTo(a-8,b+44);c.stroke()}c.restore();
   const z=t>=F0,m=z?(t<S[10]?'wow':on(t,12)?'wow':'flat'):t<S[4]+.1?'flat':on(t,8)?'flat':fl(t,F1)>0||t>=B1&&t<S[8]?'wow':'ok';
   cust(px,FLR-272,1.08,m,{wk:run?{d:k*600+near*900+px-370,dir:1,run:1,k:Math.min(1,Math.max(0,...[[TM.near,S[5]],[S[6]+.6,S[7]],[S[9]-.05,S[9]+.75]].map(([a,b])=>Math.min((t-a)/.1,(b-t)/.12))))}:null,rot:z&&t<S[10]?Math.sin(t*50)*.03:0,up:on(t,6)?.7:on(t,12)?.75+.2*Math.sin(t*14):fl(t,F0)>0?1:0,talk:tk,on:z?()=>{c.strokeStyle=INK;c.lineWidth=9;c.lineCap='round';for(const[a,b]of[[-26,-14],[0,4],[26,20]]){c.beginPath();c.moveTo(a,-134);c.lineTo(a+b*.6-8,-166);c.lineTo(a+b*.6+8,-180);c.lineTo(a+b,-212);c.stroke()}
    c.fillStyle='#ffe0c2';c.fillRect(-46,-94,92,40);c.lineWidth=6;for(const e of[-24,24]){c.beginPath();for(let q=0;q<22;q++){const a=q*.62+t*7,r=1+q*.85;c.lineTo(e+Math.cos(a)*r,-74+Math.sin(a)*r)}c.stroke()}
    c.strokeStyle='#ffd60a';c.lineWidth=8;for(let i=0;i<4;i++){if(Math.floor(t*6+i)%2)continue;const x=[-118,112,-96,104][i],y=[-90,-120,60,90][i];c.beginPath();c.moveTo(x-14,y-24);c.lineTo(x+8,y-4);c.lineTo(x-8,y+4);c.lineTo(x+14,y+24);c.stroke()}}:null});
   if(z)for(let i=0;i<5;i++){const u=(t*.5+i/5)%1;fade((1-u)*.6,()=>{c.fillStyle='#c9ced8';c.beginPath();c.arc(px+Math.sin(u*6+i)*40,FLR-450-u*230,16+u*30,0,7);c.fill()})}})}
 header();
 if(t>=F3&&t<S[6]){const n=Math.min(3,Math.floor(t-F3));if(n>0&&t<B3+.1)at(CX,520,1+.25*(1-pr((t-F3)%1,0,.2)),()=>tx(n+'',0,0,190,YE,{f:DG}))}if(t>=F1&&t<S[8]&&t>=B1-.02&&t<B1+.2)at(CX,520,1.2,()=>tx('1',0,0,190,YE,{f:DG}));
 pop2(t,'ゴロゴロ',B3+.05,S[6],360,640,120,{col:WH});pop2(t,'ドーン！',B1+.1,S[8]-.05,430,560,140,{col:WH});pop2(t,'バリバリッ！！',F0,F0+1.2,CX,330,122,{col:RE});dots(t,F0+1.4,S[10],px0(),560);if(on(t,11))card('雷の温度','1万℃以上',CX,330,700);
 clerkIn(t,150,1130)},()=>[[TM.near+.1,S[5]],[TM.f3+.1,S[6]],[TM.f1+.1,S[8]],[TM.f0+.05,S[10]]]);
function px0(){return 540}
