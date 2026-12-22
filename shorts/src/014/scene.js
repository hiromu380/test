// No.014「海がしょっぱい」 海水 約1.4×10^21kg × 3.5% ≒ 5京トン。陸の面積 約1.49億km² に、密度2.17の塩を敷くと 約150m（USGS は約166m・40階建て相当としている）
function sea(t,fresh){c.fillStyle=fresh?'#8fdcff':'#2f9be8';c.beginPath();c.moveTo(-60,FLR+30);for(let x=-60;x<=560;x+=20)c.lineTo(x,FLR-6+Math.sin(x*.02+t*2.4)*9);c.quadraticCurveTo(640,FLR+90,560,H);c.lineTo(-60,H);c.closePath();c.fill();c.strokeStyle=WH;c.lineWidth=9;c.stroke()}
function beach(t,fresh){sky(200);cloud(250,520,.6,.9);sunF(890,590,80,'ok',t);c.fillStyle='#f0d9a0';c.fillRect(-60,FLR,W+120,H);c.fillStyle='#dcc083';c.fillRect(-60,FLR,W+120,16);house(880,FLR+4,.95);sea(t,fresh)}
const grain=(n,f)=>{c.fillStyle=WH;c.strokeStyle='#9db4c8';c.lineWidth=3;for(let i=0;i<n;i++){const[x,y,s,a]=f(i);if(a<=0)continue;c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(i+y*.004);c.fillRect(-s,-s,s*2,s*2);c.strokeRect(-s,-s,s*2,s*2);c.restore()}};
function salt(y){c.fillStyle='#fbfdff';c.strokeStyle='#b9cbdc';c.lineWidth=10;c.beginPath();c.moveTo(-60,H+20);c.lineTo(-60,y);for(let x=-60;x<=W+60;x+=60)c.lineTo(x,y+Math.sin(x*.013)*12+hash(x)*10);c.lineTo(W+60,H+20);c.closePath();c.fill();c.stroke();c.fillStyle='#d5e2ee';for(let i=0;i<70;i++)c.fillRect(hash(i)*W,y+40+hash(i+30)*(H-y),12,12)}
play(t=>{const fresh=t>=TM.off+.7,land=TM.fall+.85,k=shake(t,land,.7,30);
 if(t<land+.5||t<S[7]){quake(t,k,()=>{beach(t,fresh);
   const m=t<TM.off?'angry':t<S[3]?'wow':t<S[4]?'ok':t<S[5]?'flat':t<S[6]?'flat':'wow',sip=t>=S[3]-.15&&t<S[3]+.5;
   cust(620,FLR-258,1.02,m,{up:t>=S[3]+.5&&t<S[4]?.95:0,arm:sip?-1:0,talk:talk(t,'client')});if(sip){box(528,FLR-300,46,60,8,'#cdefff',INK,6)}
   if(t>=TM.off)grain(46,i=>{const u=pr(t,TM.off+.1+hash(i)*.5,TM.off+.8+hash(i)*.5);return[40+hash(i+9)*470,mix(FLR+80,160,u*u),13+9*hash(i+4),u>0&&u<1?1:0]});
   if(t>=TM.fall+.1){const y=mix(-300,FLR-330,pr(t,TM.fall+.35,land)**2);if(t>=TM.fall+.3)salt(y);grain(60,i=>[hash(i)*W,((hash(i+5)*1500+(t-TM.fall)*2600)%1700)-100,12+12*hash(i+4),t<land+.1?1:0])}
   if(t>=TM.fall&&t<TM.fall+.4)fade(pr(t,TM.fall,TM.fall+.3)*.35,()=>{c.fillStyle=INK;c.fillRect(-60,200,W+120,H)})})}
 else if(t<S[8]){sky(200);cloud(850,420,.5,.9);const g=eio(pr(t,S[7]+.2,S[7]+1.2));c.fillStyle='#c9a56a';c.fillRect(0,FLR,W,H);
   box(110,560,330,FLR-560,4,'#8fa5cf',INK,9);c.fillStyle='#eaf4ff';for(let r=0;r<20;r++)for(let q=0;q<5;q++)if(hash(r*7+q)>.2)c.fillRect(140+q*57,578+r*31,36,17);tx('40階',275,520,70,YE);
   c.fillStyle='#fbfdff';c.strokeStyle='#b9cbdc';c.lineWidth=9;const h=(FLR-560)*g;c.beginPath();c.rect(560,FLR-h,470,h);c.fill();c.stroke();c.fillStyle='#d5e2ee';for(let i=0;i<60;i++){const y=FLR-20-hash(i+30)*600;if(y>FLR-h+14)c.fillRect(580+hash(i)*420,y,12,12)}
   if(g>.3)tx('塩',795,FLR-h/2+10,150,'#8fb0cc',{sw:0,f:DG});cust(500,FLR-20,.042*1.0,'flat');arrow(500,FLR-110,500,FLR-30,RE,9);tx('人',500,FLR-145,46,RE)}
 else{sky(200);cloud(240,520,.6,.9);sunF(890,590,80,'ok',t);const u=back(pr(t,S[8]-.05,S[8]+.2)),ang=t>=TM.uchi;c.save();c.beginPath();c.rect(0,0,W,FLR-118);c.clip();cust(540,FLR-90-150*u,1.1,t<TM.uchi?'wow':on(t,9)?'flat':'angry',{up:ang&&!on(t,9)?.8+.15*Math.sin(t*13):.75,talk:talk(t,'client')});c.restore();salt(FLR-120);
   for(const[x,s,a]of[[190,'うち',TM.uchi],[870,'畑',S[9]+.35]])if(t>=a)at(x,FLR-120,back(pr(t,a,a+.25)),()=>{box(-9,-150,18,170,4,'#a5683a',INK,6);box(-120,-270,240,130,14,'#ffe9a8',INK,8);tx(s,0,-218,62,INK,{sw:0});tx('150m 下',0,-168,38,RE,{sw:0})});
   grain(16,i=>{const v=pr(t,S[8],S[8]+.6);return[540+(hash(i)-.5)*700*v,FLR-130-420*v+760*v*v,12,v>0&&v<1?1:0]})}
 header();pop2(t,'ドサーーッ！',land,S[7],CX,420,130);pop2(t,'ごくごく',S[3]-.05,S[3]+.55,360,800,84,{col:WH});if(t>=S[4]&&t<S[6])card('海の塩','約5京トン',CX,340,640);if(t>=S[7]+.9&&t<S[8])card('塩の厚さ','約150m',CX,340,640);
 clerkIn(t,t>=S[7]&&t<S[8]?90:150,1130);if(t>=S[7]&&t<S[8])foot('※海の塩を、陸全体に均等に広げた場合')},()=>[[TM.off+.8,S[3]],[TM.fall+.1,S[7]]]);
