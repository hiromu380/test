// No.009「宇宙が静かすぎる」 1億4960万km ÷ 秒速343m ≒ 13.8年。約100dBは「宇宙が空気で満ちていたら」という研究者の試算
const SX=250,SY=690;
const air=t=>t<TM.hush?eio(pr(t,TM.off+.1,TM.off+.9)):1-eio(pr(t,TM.hush+.05,TM.hush+.6));
play(t=>{const a=air(t),years=t<TM.wait?0:14*eio(pr(t,TM.wait+.1,TM.wait+1.4)),loud=t>=TM.boom&&t<TM.hush+.4,k=loud?(t<S[7]?16:8)*(t>=TM.hush?1-pr(t,TM.hush,TM.hush+.4):1):0;
 c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*83)*k);night();fade(a*.5,()=>{c.fillStyle='#5aa9ea';c.fillRect(-40,206,W+80,H)});
 // 音の波: 14年かけて地球へ
 const dist=1040,front=t<TM.off+1?0:t<TM.wait?90:mix(90,dist,years/14)+(t>=TM.boom?500:0);
 if(a>.05)for(let i=0;i<16;i++){const r=130+((i*90+(t-TM.off)*(t>=TM.wait?500:60))%1440);if(r-130<front)fade(a*Math.min(1,1.25-(r-130)/1500)*.9,()=>{c.strokeStyle=loud?YE:WH;c.lineWidth=loud?16:9;c.beginPath();c.arc(SX,SY,r,-.35,1.45);c.stroke()})}
 sunF(SX,SY,120,loud||t>=S[7]&&t<TM.hush?'wow':'ok',t);
 c.fillStyle='#5cc26a';c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.arc(CX,FLR+1100,1100,0,7);c.fill();c.stroke();
 const h=t-TM.hush,mute=h>.5,m=t<TM.off?'flat':t<TM.off+1?'ok':t<S[4]?'flat':t<S[5]?'flat':t<TM.wait?'wow':t<S[6]?'flat':t<TM.boom?'ok':mute?(Math.sin(t*15)>0?'wow':'angry'):t<S[11]?'wow':'angry';
 const noisy=t>=TM.boom&&!mute;cust(640+(noisy?Math.sin(t*70)*5:0),FLR-272,1.1,m,{up:noisy?.95:mute?.55+.45*Math.sin(t*13):t>=S[5]&&t<TM.wait?.7:0,talk:mute?Math.sin(t*15)>0:talk(t,'client')});
 if(loud)for(const[x,y,z,q]of[[790,655,140,0],[330,1010,110,1.3],[930,830,90,2.4]])at(x+Math.sin(t*60+q)*7,y+Math.cos(t*52+q)*7,1,()=>tx('ゴゴゴ',0,0,z,YE,{f:DG}),-.08);
 c.restore();header();meter('宇宙の空気',a,Math.round(a*100)+'%');
 if(t>=S[4]&&t<TM.boom){const y=t<TM.wait?0:Math.floor(years+.01);card(t<TM.wait?'音が届くまで':'経過',t<TM.wait?'約14年':y+'年',735,488,470)}
 if(t>=S[8]&&t<S[10])card('太陽の音','約100dB',735,488,470);if(t>=S[10]&&t<TM.hush)card('残り','約50億年',735,488,470);
 if(mute&&t<S[13])at(640,735,back(pr(h,.7,.95)),()=>{box(-150,-62,300,124,40,WH,INK,8);c.fillStyle=WH;c.beginPath();c.moveTo(-20,58);c.lineTo(30,58);c.lineTo(0,98);c.fill();tx('（無音）',0,4,56,GY,{sw:0})});
 clerkIn(t,150,1130);if(t>=S[8]&&t<S[9])foot('※宇宙が空気で満ちていた場合の、研究者の試算');if(t>=S[4]&&t<S[5])foot('※音の速さを、秒速343mとして計算')},()=>[[TM.hush+.5,S[13]],[TM.wait+.5,S[6]]]);
