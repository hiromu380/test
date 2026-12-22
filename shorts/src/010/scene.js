// No.010「お湯がすぐ冷める」 人の発熱 約100W、体重60kg・比熱3.5kJ/(kg・℃) → 1時間に約1.7℃上がる。36.5 + 1.71×3 ≒ 41.6℃
const loss=t=>1-eio(pr(t,TM.off+.1,TM.off+.7)),hrs=t=>t<TM.up3?0:3*eio(pr(t,TM.up3+.2,S[10]-.2)),body=t=>36.5+1.714*hrs(t);
function kitchen(){c.fillStyle='#f4dcb4';c.fillRect(0,206,W,FLR);c.fillStyle='rgba(200,140,80,.22)';for(let i=0;i<12;i++)c.fillRect(i*90+20,206,34,FLR);c.fillStyle='#c98b4a';c.fillRect(0,FLR,W,H);c.fillStyle='rgba(20,33,61,.15)';for(let i=1;i<6;i++)c.fillRect(0,FLR+i*i*26,W,6);c.fillStyle=INK;c.fillRect(0,FLR-4,W,9);
 box(90,620,240,230,16,'#9fd6ff',INK,9);c.fillStyle=INK;c.fillRect(205,620,9,230);c.fillRect(90,731,240,9)}
function steam(t,x,y,k){c.save();c.strokeStyle=WH;c.lineCap='round';c.lineWidth=11;for(let i=-1;i<2;i++){c.globalAlpha=.8*k;c.beginPath();for(let j=0;j<=9;j++)c.lineTo(x+i*38+Math.sin(j*.8+t*4+i)*13,y-20-j*13);c.stroke()}c.restore()}
function cup(t,x,y,r=0){steam(t,x,y-60,1);at(x,y,1,()=>{c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.arc(74,0,30,-1.3,1.3);c.stroke();c.strokeStyle=WH;c.lineWidth=8;c.stroke();box(-75,-58,150,116,22,WH,INK,8);c.fillStyle='#69b765';c.fillRect(-60,-44,120,18)},r)}
const col=k=>`rgb(255,${Math.round(mix(224,92,k))},${Math.round(mix(194,70,k))})`;
play(t=>{kitchen();const hot=pr(body(t),36.6,41.4),sip=t>=S[3]&&t<TM.hot?eio(pr(t,TM.sip-.5,TM.sip)):t>=TM.hot?1-eio(pr(t,TM.hot,TM.hot+.25)):0,ouch=t>=TM.hot&&t<S[4];
 c.fillStyle='#b98550';c.strokeStyle=INK;c.lineWidth=8;for(const x of[690,960]){c.fillRect(x,FLR-190,34,190);c.strokeRect(x,FLR-190,34,190)}box(640,FLR-215,400,38,12,'#b98550',INK,8);
 const blow=t>=S[5]&&t<S[6],m=ouch?'wow':t<TM.off+.4?'angry':t<TM.hot?'ok':t<S[5]?'flat':blow?'angry':t<S[8]?'flat':t<TM.up3?'flat':'wow';
 cust(400+(ouch?Math.sin(t*60)*7:hot>.5?Math.sin(t*40)*4:blow?40:0),FLR-280,1.1,m,{up:t>=S[3]&&t<TM.sip-.5||ouch?.9:t>=S[10]?.7+.25*Math.sin(t*14):0,face:ouch?col(.6):hot?col(hot):null,talk:talk(t,'client')});
 cup(t,mix(820,520,sip),mix(FLR-275,905,sip),-.35*sip);
 if(blow&&t<S[5]+1)for(let i=0;i<3;i++){const u=((t*2+i/3)%1);fade(1-u,()=>{c.strokeStyle='#8ecbff';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(540+u*140,858+i*22);c.lineTo(600+u*140,862+i*24);c.stroke()})}
 if(hot>.3)for(let i=0;i<5;i++){const u=((t*1.1+hash(i))%1);fade((1-u)*Math.min(1,hot*1.4),()=>{c.fillStyle='#6fc7ff';c.strokeStyle=INK;c.lineWidth=4;const x=400+(i-2)*52,y=850+u*170;c.beginPath();c.moveTo(x,y-20);c.quadraticCurveTo(x+18,y+6,x,y+12);c.quadraticCurveTo(x-18,y+6,x,y-20);c.fill();c.stroke()})}if(hot>.5)steam(t,400,800,hot);
 header();meter('熱の逃げやすさ',loss(t),Math.round(loss(t)*100)+'%');
 if(t>=S[3]&&t<S[7])card(t>=S[4]?'お湯（1時間後）':'お湯','100℃',710,488,t>=S[4]?540:400);
 if(t>=S[7]+.6)card(t<TM.up3?'体温':`体温（${hrs(t).toFixed(1)}時間後）`,body(t).toFixed(1)+'℃',t<TM.up3?745:670,488,t<TM.up3?430:620);
 pop2(t,'あちっ！',TM.hot,S[4],640,680,120);dots(t,TM.b3+.2,S[8],400,740);
 if(t>=S[9]&&t<TM.up3)at(820,690,.8*back(pr(t,S[9]+.6,S[9]+.9)),()=>{c.fillStyle='rgba(255,220,90,.45)';c.beginPath();c.arc(0,-20,130,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=8;c.fillStyle=YE;c.beginPath();c.arc(0,-20,72,0,7);c.fill();c.stroke();box(-32,48,64,58,10,'#c9d2cf',INK,8);tx('約100W',0,160,64,YE)});
 clerkIn(t,150,1130);if(t>=TM.up3&&t<S[10])foot('※安静時の発熱100W、体重60kgとして計算')},()=>[[TM.b3+.3,S[8]]]);
