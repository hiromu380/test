// No.006「光が遅い」 太陽まで1億4960万km ÷ 秒速30万km ≒ 499秒 = 8分19秒
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const rem=t=>t<TM.off?0:t<TM.run?499-(t-TM.off):t<TM.dark?mix(499-(TM.run-TM.off),0,eio(pr(t,TM.run,TM.dark))):t<TM.on?0:499-(t-TM.on);
play(t=>{const lit=t<TM.dark,gone=pr(t,TM.dark,TM.dark+.15),fz=pr(t,TM.ice,TM.ice+1),bad=t>=S[8]+.3;
 sky(200);cloud(170,860,.6,.85);cloud(560,730,.5,.85);grass();if(fz)fade(fz,()=>{c.fillStyle='#eef5ff';c.fillRect(0,FLR,W,H)});
 if(lit)sunF(850,840,105,t<S[2]+.5?'ok':t<TM.off?'wow':t>=TM.soro?'wow':'zz',t);
 const cold=t>=TM.ice,m=t<TM.off?'ok':t<S[3]?'flat':t<S[4]?'flat':t<S[5]?'flat':t<S[6]?'wow':t<TM.dark?'flat':t<S[9]?'wow':t<S[10]?'angry':t<S[11]?'flat':'angry';
 if(gone)fade(gone*.86,()=>{c.fillStyle='#050a20';c.fillRect(0,206,W,H)});if(gone&&t>=TM.dark)for(let i=0;i<40;i++){c.fillStyle=WH;c.globalAlpha=.7*gone;c.beginPath();c.arc(hash(i+40)*W,640+hash(i+9)*500,2+2*hash(i),0,7);c.fill()}c.globalAlpha=1;
 if(cold)snow(t,.8*fz);
 cust(430+(cold?Math.sin(t*62)*4:0),FLR-280,1.1,m,{up:t>=S[7]&&t<S[8]||t>=S[9]&&t<S[10]||t>=S[13]?.7+.2*Math.sin(t*16):0,talk:talk(t,'client'),face:cold?'#b9d0f0':null});
 header();
 // 太陽から地球へ向かう光の列
 if(t>=S[2]+.4){box(110,246,860,300,36,INK,'#6f83c4',5);const r=rem(t),off=t>=TM.off&&t<TM.on,u=t<TM.off?0:off?1-r/499:1-r/499;tx(t>=TM.on?'次の光が届くまで':'最後の光が届くまで',150,300,44,'#b8c7e6',{sw:0,al:'left'});if(t>=TM.off)tx(t>=TM.dark&&t<TM.on?'0:00':mmss(r),930,304,78,YE,{sw:0,al:'right'});
  const x0=255,x1=835,y=440;for(let i=0;i<30;i++){const q=((i/30+t*.05)%1);if(t<TM.on?q>=u:q<=u){c.fillStyle=YE;c.beginPath();c.arc(mix(x0,x1,q),y+Math.sin(q*40)*9,8,0,7);c.fill()}}
  sunF(190,y,46,off?'zz':'ok',off?0:t,off?'#7b8296':'#ffcf33');globeF(890,y,46,t*.6);tx('太陽',190,y+82,34,WH,{sw:0});tx('地球',890,y+82,34,WH,{sw:0})}
 pop2(t,'カチッ',TM.off-.1,TM.off+.75,CX,680,130);pop2(t,'カチッ',TM.on-.1,TM.on+.7,CX,680,130);dots(t,TM.off+1,S[3],430,730);dots(t,TM.on+.9,S[11],430,730);
 pop2(t,'氷点下',TM.ice+.2,S[9],760,820,120,{col:'#bfe9ff'});clerkIn(t,150,1140);
 if(t>=TM.run&&t<TM.dark)foot('※時間は早送りしています');if(t>=S[8]&&t<S[9])foot('※1週間後の気温は推定です')});
