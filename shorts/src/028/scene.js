// No.028「氷が浮いてくる」 氷は水より約8%軽いので浮く。水がいちばん重いのは約4℃なので、氷が張った池の底は約4℃に保たれる。氷が沈む世界では、池は底から凍って魚の居場所がなくなる
const PX0=150,PX1=930,PY=560,PB=1190;
function cube(x,y,s,r=0){at(x,y,s,()=>{box(-46,-46,92,92,16,'rgba(224,246,255,.92)',INK,8);c.strokeStyle='#fff';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-24,-22);c.lineTo(-24,12);c.moveTo(-4,-24);c.lineTo(6,-24);c.stroke()},r)}
const FX=[[330,1.0,1,'#ff8a3c'],[560,.8,-1,'#ff5d73'],[760,.95,-1,'#ffd60a'],[450,.7,1,'#b47cff'],[660,.72,1,'#4cc96b']];
function pond(t,ice,lid,flop,calm){const g=c.createLinearGradient(0,206,0,PY);g.addColorStop(0,'#a9bfd8');g.addColorStop(1,'#dbe8f3');c.fillStyle=g;c.fillRect(-60,206,W+120,H);snow(t,.8);
 c.fillStyle='#8a6a4a';c.fillRect(-60,PY-20,W+120,H);c.fillStyle='#f4f9ff';c.beginPath();c.roundRect(-80,PY-60,PX0+90,60,26);c.roundRect(PX1-10,PY-60,300,60,26);c.fill();
 clip(PX0,PY-40,PX1-PX0,PB-PY+60,()=>{c.fillStyle=calm?'#3b86d8':'#4b98e4';c.fillRect(PX0,PY,PX1-PX0,PB-PY+20);const top=mix(PB+20,PY,ice);
  // 魚
  FX.forEach(([x,s,f,col],i)=>{const room=Math.max(0,top-PY-70),y0=PY+(calm?140:80)+((i*137)%(calm?360:480)),y=flop?null:Math.min(y0,PY+40+room*(.25+.7*((i*37)%100)/100));if(!flop){const jit=ice>.35?Math.sin(t*24+i)*7:0;fishF(x+Math.sin(t*(calm?.7:1.5)+i*2)*(calm?50:36)+jit,y,s*.8,jit*.02,f,col,ice>.4?'wow':'ok')}});
  // 氷の床
  if(ice>0){c.fillStyle='#d8f1ff';c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.moveTo(PX0-20,PB+60);for(let x=PX0-20;x<=PX1+80;x+=52)c.lineTo(x,top+(ice<1?Math.sin(x*.05)*14:0));c.lineTo(PX1+80,PB+60);c.closePath();c.fill();c.stroke();c.strokeStyle='#fff';c.lineWidth=8;for(let i=0;i<14;i++){const x=PX0+40+hash(i)*(PX1-PX0-80),y=PB-hash(i+20)*620;if(y>top+30){c.beginPath();c.moveTo(x,y);c.lineTo(x+34,y-34);c.stroke()}}}
  // 沈む氷
  if(ice<1&&!lid&&!calm)for(let i=0;i<7;i++){const u=((t-TM.pond+.1)*.42+i*.145)%1;if((t-TM.pond+.1)*.42+i*.145<.15)continue;const y=PY+20+u*(top-PY-40);cube(PX0+90+hash(i+3)*600,y,.62*(1-pr(u,.92,1)),t*.8+i)}
  if(lid>0){box(PX0-20,PY-6,PX1-PX0+40,64*lid,0,'#d8f1ff',INK,9);c.strokeStyle='#fff';c.lineWidth=8;for(let i=0;i<7;i++){c.beginPath();c.moveTo(PX0+50+i*110,PY+40);c.lineTo(PX0+76+i*110,PY+16);c.stroke()}}});
 c.strokeStyle=INK;c.lineWidth=11;c.beginPath();c.moveTo(PX0,PY-14);c.lineTo(PX0,PB+20);c.lineTo(PX1,PB+20);c.lineTo(PX1,PY-14);c.stroke();
 if(flop)FX.forEach(([x,s,f,col],i)=>{const q=(t-S[7])*7+i*1.7,h=Math.abs(Math.sin(q));fishF(x,PY-34-h*90,s*.8,Math.sin(q*2)*.5,f,col,'wow')})}
function glass(t,sk){const X=640,Y=FLR,w=330,h=560;c.fillStyle='rgba(255,255,255,.35)';c.strokeStyle=INK;c.lineWidth=12;c.lineJoin='round';const p=()=>{c.beginPath();c.moveTo(X-w/2,Y-h);c.lineTo(X-w/2+34,Y);c.lineTo(X+w/2-34,Y);c.lineTo(X+w/2,Y-h)};p();c.fill();c.save();p();c.closePath();c.clip();const ly=Y-h+90;c.fillStyle='#ff9f1c';c.fillRect(X-w/2,ly,w,h);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(X-w/2,ly,w,16);
 [[-92,0,0],[4,16,.3],[94,-4,-.2],[-46,84,.5]].forEach(([dx,dy,r],i)=>{const u=eio(pr(t,TM.sink+.05+i*.1,TM.sink+.7+i*.1))*sk,b=Y-58-(i==3?88:0);cube(X+dx*(1-.28*u),mix(ly+24+dy+Math.sin(t*3+i)*5,b,u),.95,r*(1-u))});c.restore();p();c.stroke()}
play(t=>{const tk=talk(t,'client'),q=t-TM.sink;
 if(t<S[4]){c.fillStyle='#fff0d2';c.fillRect(-60,206,W+120,H);c.fillStyle='#ffe2ad';for(let i=0;i<8;i++)c.fillRect(i*150-20,206,75,H);c.fillStyle='#b9824c';c.fillRect(-60,FLR,W+120,H);c.fillStyle='#96683a';c.fillRect(-60,FLR,W+120,20);
  const dr=t>=TM.sink+.9,s=1.55,m=t<TM.sink?'angry':q<.8?'wow':'ok';const lean=t<TM.sink?.1+.03*Math.sin(t*9):.1;c.save();const hx=t<TM.sink+.3?418:400;cust(hx,FLR-390,s,m,{rot:lean,talk:tk,arm:1,on:t<TM.sink?()=>{c.fillStyle='#ff8a7a';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(12,-56,13+3*Math.sin(t*12),0,7);c.fill();c.stroke()}:null});c.restore();
  glass(t,1);c.strokeStyle='#ff4d5e';c.lineWidth=20;c.lineCap='round';if(t>=TM.sink+.85){c.beginPath();c.moveTo(690,FLR-180);c.lineTo(596,FLR-600);c.lineTo(436,FLR-452);c.stroke()}}
 else if(on(t,8)){const c4=t>=TM.yon;pond(t,0,back(pr(t,S[8]+.2,S[8]+.6)),false,true);tx('氷の ふた',540,PY-110,72,WH);if(c4)at(570,1100,back(pr(t,TM.yon,TM.yon+.25)),()=>tx('約4℃',0,0,130,YE,{f:DG}));if(t>=TM.fuyu)pop2(t,'ぬくぬく',TM.fuyu,S[9],780,680,76,{col:WH})}
 else{const ice=t<TM.pond?0:t<S[6]?.0:eio(pr(t,S[6]+.4,TM.rise+2.4)),fl=t>=S[7];pond(t,fl?1:ice,0,fl,false);const m=t<S[5]?'ok':t<S[7]?'flat':t<S[9]?'wow':'angry';cust(76,PY-60-262*.62+4,.62,t>=S[9]?'wow':m,{talk:tk,up:t>=TM.hana?.8+.2*Math.sin(t*14):fl?.7:0});if(t<TM.pond)for(let i=0;i<6;i++)cube(PX0+80+i*122,PY+14+Math.sin(t*2+i)*5,.62,.1*i)}
 header();if(on(t,4)&&t<TM.pond||on(t,5))card('冬の 池','氷が沈む世界',CX,330,720);pop2(t,'コツン',S[2]+.1,TM.sink,790,470,110,{col:WH});pop2(t,'コトッ',TM.sink+.55,S[3],800,470,110,{col:WH});pop2(t,'ピチピチ！',S[7]+.2,S[8],560,340,130,{col:RE});pop2(t,'ミシ……ミシ……',TM.rise+.5,S[7],560,330,84,{col:WH});
 clerkIn(t,150,1130)},()=>[[TM.sink+.2,S[3]],[TM.pond+.2,S[5]],[TM.rise+.2,S[7]],[TM.flop+.2,S[8]]]);
