// No.020「一度も直らない」 これまでの回を総ざらい。宇宙の年齢は約138億年
const DONE=[['雨が 痛い',()=>S[4]],['月 2個',()=>TM.moon],['重力 軽め',()=>TM.grav],['床 つるつる',()=>TM.slip],['アリ 特大',()=>S[6]],['恐竜 返却',()=>TM.rex]];
function moonF(x,y,r){c.fillStyle='#fff3b8';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.fillStyle='#e8d68a';for(const[a,b,q]of[[-.35,-.2,.2],[.3,.25,.26],[.2,-.45,.12]]){c.beginPath();c.arc(x+a*r,y+b*r,q*r,0,7);c.fill()}}
play(t=>{const rs=t>=TM.reset+.75,land=TM.roar+.36,mad=t>=S[7]&&!rs,rain=t>=S[4]&&!rs,gv=eio(pr(t,TM.grav,TM.grav+.8)),sl=t>=TM.slip?pr(t,TM.slip,TM.slip+.5):0,rt=TM.reset;
 if(!rs)quake(t,Math.max(shake(t,S[6]+.4,.4,16),shake(t,land,.5,26),mad&&t<rt?7:0),()=>{sky(200);if(rain)fade(.5*pr(t,S[4],S[4]+.4),()=>{c.fillStyle='#4a5a80';c.fillRect(-60,200,W+120,FLR)});cloud(230,600,.55,.8);cloud(860,760,.45,.8);
   if(t>=S[2]){moonF(890,580,66);if(t>=TM.moon)moonF(mix(1200,700,back(pr(t,TM.moon,TM.moon+.35))),530,66)}
   grass();if(sl>0)fade(sl,()=>{c.fillStyle='#cfe3ea';c.fillRect(-60,FLR,W+120,H);c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<9;i++){c.save();c.translate(i*150-60,FLR+20);c.transform(1,0,-.4,1,0,0);c.fillRect(0,0,46,H);c.restore()}});
   if(t>=S[6]+.1)ant(815,FLR+8,430*back(pr(t,S[6]+.1,S[6]+.5)),{f:t>=S[6]+.9?1:pr(t,S[6]+.5,S[6]+.9)*.3});
   if(t>=TM.roar+.05)rexD(790,FLR+mix(-1500,14,pr(t,TM.roar+.05,land)**2),.86,{j:t<land?0:.5+.5*Math.sin(t*9),look:-12,ph:mad?t*9:null});
   const fl=gv*(150+60*Math.sin(t*1.9)),x=mix(520,340,pr(t,S[6]-.1,S[6]+.4))+Math.sin(t*2.4)*150*sl*(t<S[6]?1:.45),m=t<S[3]?'angry':t<S[4]?'ok':t<TM.grav?'flat':'wow';
   cust(x,FLR-262-fl,1,m,{up:t>=S[3]&&t<S[4]?.9:gv>0?.55+.35*Math.sin(t*(mad?17:4)):0,rot:gv*Math.sin(t*1.7)*.35,wk:mad?{d:t*800,dir:-1,run:1}:null,talk:talk(t,'client')});
   if(rain){c.strokeStyle='#dcecff';c.lineWidth=9;c.lineCap='round';for(let i=0;i<46;i++){const a=hash(i)*W,b=214+((hash(i+9)*980+t*3200)%980);c.beginPath();c.moveTo(a,b);c.lineTo(a,b+90);c.stroke()}for(let i=0;i<4;i++){const u=(t*3+i/4)%1;fade(1-u,()=>tx('痛',x+(hash(i+Math.floor(t*3+i/4))-.5)*230,FLR-420-fl-u*60,46,RE,{sw:9,st:WH}))}}
   if(t>=rt)fade(pr(t,rt+.1,rt+.7),()=>{c.fillStyle=WH;c.globalAlpha*=.92;c.fillRect(-60,200,W+120,H)})});
 else{const g=c.createLinearGradient(0,206,0,FLR);g.addColorStop(0,'#33407e');g.addColorStop(.6,'#c9728a');g.addColorStop(1,'#ffc27a');c.fillStyle=g;c.fillRect(0,200,W,H);c.fillStyle=WH;for(let i=0;i<26;i++){c.globalAlpha=.3+.6*Math.abs(Math.sin(t*1.2+i));c.beginPath();c.arc(hash(i)*W,240+hash(i+9)*420,3+3*hash(i+5),0,7);c.fill()}c.globalAlpha=1;moonF(850,560,72);c.fillStyle='#3f8a5a';c.fillRect(0,FLR,W,H);c.fillStyle='#357a4e';c.fillRect(0,FLR,W,22);house(840,FLR+4,.8);
  cust(440,FLR-272,1.08,t<S[10]?'flat':'ok',{talk:talk(t,'client')});fade(1-pr(t,rt+.75,rt+1.2),()=>{c.fillStyle=WH;c.fillRect(0,206,W,H)})}
 header();if(!rs)DONE.forEach(([s,f],i)=>{const a=f();if(t>=a)at(i%3*340+200,298+(i/3|0)*104,back(pr(t,a,a+.2)),()=>{box(-160,-44,320,88,22,WH,INK,7);tx(s,-20,3,44,INK,{sw:0});c.strokeStyle=RE;c.lineWidth=11;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(104,2);c.lineTo(118,18);c.lineTo(142,-16);c.stroke()})});
 if(rs&&t>=S[9]+.8)card('この設定の 稼働年数','約138億年',CX,340,820);pop2(t,'ピッ',TM.start+.05,S[3],CX,560,130);dots(t,rt+1,S[8],440,680);
 clerkIn(t,150,1130)},()=>[[TM.start+.3,S[3]],[TM.roar+.3,S[7]],[rtq(),S[8]]]);
function rtq(){return TM.reset+.1}
