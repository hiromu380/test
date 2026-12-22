// No.029「透明になれない」 見えるのは、目の奥の網膜が光を受けとめるから。体も目も光を素通りさせると、何も見えない
const EY=(t,look)=>{const b=(t%2.6)<.11&&t<TM.oni+.6;for(const e of[-1,1]){c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.ellipse(e*34,-78,30,b?3:32,0,0,7);c.fill();c.stroke();if(!b){c.fillStyle=INK;c.beginPath();c.arc(e*34+look[0],-78+look[1],13,0,7);c.fill()}}};
const oniK=()=>{c.fillStyle='#ffd60a';c.strokeStyle=INK;c.lineWidth=8;c.lineJoin='round';for(const e of[-1,1]){c.beginPath();c.moveTo(e*50,-124);c.lineTo(e*44,-178);c.lineTo(e*14,-136);c.closePath();c.fill();c.stroke()}};
function park(){sky(200);cloud(240,520,.55,.9);cloud(820,460,.45,.9);grass();at(900,FLR+4,1,()=>{box(-20,-230,40,230,6,'#a5683a',INK,9);c.fillStyle='#4fae5c';c.strokeStyle=INK;c.lineWidth=9;c.beginPath();for(const[a,b,r]of[[-70,-260,80],[70,-270,80],[0,-350,95]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.stroke();c.fill()});c.strokeStyle='#d9534f';c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(60,FLR);c.lineTo(110,FLR-300);c.lineTo(160,FLR);c.moveTo(330,FLR);c.lineTo(280,FLR-300);c.lineTo(230,FLR);c.moveTo(110,FLR-300);c.lineTo(280,FLR-300);c.stroke();c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.moveTo(170,FLR-300);c.lineTo(170,FLR-110);c.moveTo(222,FLR-300);c.lineTo(222,FLR-110);c.stroke();box(158,FLR-116,76,18,6,'#a5683a',INK,6)}
const ghost=(x,y,s,a)=>fade(a,()=>at(x,y,s,()=>{c.strokeStyle='#fff';c.lineWidth=7;c.setLineDash([20,16]);c.beginPath();c.arc(0,-70,68,0,7);c.stroke();c.beginPath();c.roundRect(-55,0,110,175,40);c.stroke();c.setLineDash([])}));
play(t=>{const tk=talk(t,'client'),cr=eio(pr(t,TM.clear+.15,TM.clear+1.1)),bl=pr(t,TM.are+.05,TM.are+.55),X=600,Y=FLR-272;
 if(on(t,5)){night();const x=540,y=700,R=250;tx('あなたの め',x,y-R-60,64,WH);c.strokeStyle='#cfeaff';c.lineWidth=12;c.setLineDash([28,20]);c.beginPath();c.arc(x,y,R,0,7);c.stroke();c.beginPath();c.ellipse(x-R+42,y,44,104,0,0,7);c.stroke();c.setLineDash([]);c.strokeStyle='#ff8fa8';c.lineWidth=20;c.setLineDash([26,18]);c.beginPath();c.arc(x,y,R-22,-.8,.8);c.stroke();c.setLineDash([]);
  const u=(t-S[5]-.7)*620;for(const d of[-80,0,80]){if(u>0){const e=Math.min(1040,40+u);arrow(40,y+d,e,y+d*(e>x+60?.9:1),YE,16)}}if(t>=S[5]+2.3)at(840,y+200,back(pr(t,S[5]+2.3,S[5]+2.55)),()=>tx('スルー',0,0,110,RE,{f:DG}),-.1)}
 else if(t<S[7]&&t>=TM.are){park();ghost(X,Y,1.08,.8);fade(bl,()=>{c.fillStyle='#05070f';c.fillRect(-60,206,W+120,H)});if(bl>=1){tx('いま 見えている景色',CX,700,60,'#5b6b8c',{sw:0})}}
 else{park();const seen=t>=TM.eyes+.1,k=back(pr(t,TM.eyes+.1,TM.eyes+.4));
  if(!seen){fade(1-cr,()=>cust(X,Y,1.08,t<TM.clear?'angry':'ok',{talk:tk}));if(cr>0)ghost(X,Y-(on(t,3)?Math.abs(Math.sin(t*8))*26:0),1.08,cr*.8)}
  // オニ: 左から来て、通りすぎて、止まって、ふり返る
  const o=TM.oni,on1=t>=o;let ox=-150,ph=null,om='flat',jump=0;if(on1){const a=pr(t,o+.05,o+1.25),b=pr(t,o+1.85,o+2.35);ox=mix(-140,385,a);if(a<1)ph=-t*12;if(t>=o+1.25)om='flat';if(b>0)ox=mix(385,420,b);if(b>0&&b<1)ph=-t*10;if(t>=o+3.0){om='wow';jump=1}}
  const bob=t>=S[8]&&t<S[9]?-Math.abs(Math.sin(t*8))*24:0,shy=on1&&t<S[10]?Math.sin(t*50)*2:0;
  let lk=[0,0];if(on1){const d=Math.max(-1,(ox-X)/260);lk=[14*Math.max(-1,d),0];if(t>=o+1.35&&t<o+2.9)lk=[Math.sin((t-o)*5.5)>0?12:-12,-6*(t<o+2.1)];if(t>=o+2.4)lk=[-14,0]}
  if(seen)at(X+shy,Y+bob+0,1.08*k,()=>EY(t,lk));if(on(t,10)&&tk)at(X,Y,1.08,()=>{});
  if(on1)cust(ox,Y,1.08,om,{shirt:'#e5484d',face:'#ffb9a0',ph,on:oniK,arm:jump?1:null,talk:jump&&t<S[10]?undefined:false});
  if(t>=o+1.3&&t<o+3.0){const u=(t-o-1.3);tx('じーっ',ox-30,Y-250,76,WH,{f:DG})}
  if(t>=S[10])at(X,Y-280,back(pr(t,S[10],S[10]+.2)),()=>tx('！？',0,0,110,RE,{f:DG}))}
 header();pop2(t,'スゥ……',TM.clear+.3,S[3],X,560,120,{col:WH});pop2(t,'ポンッ',TM.eyes+.1,TM.eyes+.9,X,620,120);pop2(t,'みーつけた！',TM.oni+3.0,S[10],CX,470,140,{col:RE});pop2(t,'テクテク',TM.oni+.1,TM.oni+1.2,260,700,76,{col:WH});
 clerkIn(t,150,1130)},()=>[[TM.clear+.2,S[3]],[TM.eyes+.2,S[8]],[TM.oni+.2,S[10]]]);
