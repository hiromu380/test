// No.016「空が青い」 太陽が地平線にあるとき、光が通る空気の量は真上のときの約38倍。空気を38倍にすると約38気圧＝水深約370mの圧力。金星の地表は約92気圧・約460℃
function dome(k,kk){const f=(a,b)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k))).join()})`,g=c.createLinearGradient(0,206,0,FLR);g.addColorStop(0,f([58,150,240],[196,58,34]));g.addColorStop(1,f([200,238,255],[255,178,84]));c.fillStyle=g;c.fillRect(-60,200,W+120,H)}
function field(k){c.fillStyle=k>.5?'#7a6a35':'#5cc26a';c.fillRect(-60,FLR,W+120,H);c.fillStyle=k>.5?'#5f5128':'#48a957';c.fillRect(-60,FLR,W+120,22)}
function sq(x,s,q,m,o){c.save();c.translate(x,FLR);c.scale(1+.45*q,1-.5*q);cust(0,-272*s/1.08,s,m,o);c.restore()}
play(t=>{const k=eio(pr(t,TM.air+.1,TM.air+1.3)),q=eio(pr(t,TM.press-.1,TM.press+.4));
 if(on(t,2)||on(t,3)){night();const X=540,Y=2100,R0=1000;c.fillStyle='#9fd6ff';c.beginPath();c.arc(X,Y,R0+150,0,7);c.fill();c.fillStyle='#5cc26a';c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.arc(X,Y,R0,0,7);c.fill();c.stroke();
  tx('空気',330,1060,54,INK,{sw:0});sunF(X,430,75,'ok',t);const u=pr(t,S[2]+.2,S[2]+.8),v=pr(t,S[2]+.9,S[2]+1.9);
  if(u>0){arrow(X,540,X,mix(560,1012,u),YE,16);tx('昼',X+90,640,64,WH)}if(v>0){sunF(1005,985,70,'ok',t,'#ff7a3c');const x=mix(910,600,v);c.strokeStyle='#ff5a2a';c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(915,1000);c.lineTo(x,1040);c.stroke();tx('夕方',950,860,64,WH);if(v>.9)tx('空気を 長〜く通る',780,1120,46,WH)}
  cust(X,1062,.17,'flat');if(on(t,3))cust(160,1010,.72*back(pr(t,S[3],S[3]+.2)),'angry',{up:.4,talk:talk(t,'client')})}
 else if(on(t,9)){night();const u=back(pr(t,S[9],S[9]+.35));at(CX,720,u,()=>{c.fillStyle='#e8b34a';c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.arc(0,0,300,0,7);c.fill();c.save();c.clip();c.lineCap='round';for(let i=0;i<9;i++){c.strokeStyle=i%2?'#f6d58a':'#cf9434';c.lineWidth=34;c.beginPath();for(let x=-320;x<=320;x+=20)c.lineTo(x,-250+i*62+Math.sin(x*.012+i*2+t*.8)*22);c.stroke()}c.restore();c.beginPath();c.arc(0,0,300,0,7);c.stroke()});tx('金星',CX,1090,72,WH);if(t>=TM.hot)card('気温','約460℃',CX,340,560)}
 else{const j=q>0&&t<S[11]?3*q:0;quake(t,shake(t,TM.press,.5,18),()=>{dome(k);cloudG(230,520,.6,k>.5?'#ffd9a8':'#fff');cloudG(560,480,.42,k>.5?'#ffc98e':'#fff');
   sunF(850,600,95,'ok',t,k>.6?'#ff7a2c':'#ffcf33');field(k);const m=t<TM.air+.8?'flat':t<S[6]?'ok':t<S[7]?'flat':on(t,7)?'flat':'wow';
   sq(500+Math.sin(t*70)*j,1.08,q,m,{up:t>=S[5]&&t<S[6]?.9:t>=TM.ao?.7+.2*Math.sin(t*14):0,face:q>.5?'#ffb39a':null,talk:talk(t,'client')});
   if(q>.05)for(let i=0;i<5;i++){const x=300+i*100,y=780+((t*160+i*60)%110);fade(q*.8,()=>arrow(x,y,x,y+110,WH,13))}});
  meter('空気の量',mix(.05,1,k),Math.round(mix(1,38,k))+'倍');if(on(t,7)||on(t,8))card('圧力','水深370mと同じ',CX,488,760)}
 header();clerkIn(t,150,1130);if(on(t,7))foot('※空気だけを38倍にした場合')},()=>[[TM.air+.9,S[5]],[TM.press-.1,S[7]]]);
