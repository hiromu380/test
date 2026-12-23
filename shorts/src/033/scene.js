// No.033「電池がすぐ切れる」 スマホの電池 5000mAh×3.85V＝約19Wh を毎日1回。80年ぶんで約560kWh。1kgあたり250Whとして約2.2トン。家のコンセント(1500W)で約375時間＝約16日。1%は約4時間
function batt(x,y,s,lv,k=1){at(x,y,s,()=>{box(-80,-690,160,60,16,'#8d99ae',INK,12);box(-210,-640,420,640,46,'#2f8f83',INK,14);box(-160,-560,320,330,24,'#14213d',INK,10);if(lv>0){const h=Math.max(12,310*lv);box(-150,-240-h,300,h,8,lv<.2?RE:'#7ee081',INK,0)}tx('80年ぶん',0,-140,78,WH);tx(k?'約2.2トン':'？？トン',0,-55,60,YE)})}
function phone(x,y,s,rot=0){at(x,y,s,()=>{box(-46,-84,92,168,16,'#22304f',INK,8);box(-36,-68,72,130,6,'#0b1020',INK,0);c.strokeStyle=RE;c.lineWidth=7;c.strokeRect(-24,-14,42,24);c.fillStyle=RE;c.fillRect(20,-8,6,12);c.fillRect(-20,-10,6,16)},rot)}
function cord(x0,y0,x1,y1,sag){c.lineCap='round';for(const[w,q]of[[20,INK],[10,'#f4f4f4']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+sag,x1,y1);c.stroke()}}
play(t=>{const tk=talk(t,'client'),hit=TM.bat+.28,in1=t>=TM.bat,pl=t>=S[5]&&t<TM.pull+.45,hrs=t>=TM.wait?4*eio(pr(t,TM.wait+.15,TM.wait+1.9)):0;
 quake(t,shake(t,hit,.6,36),()=>{room();box(790,330,220,250,10,'#bfe6ff',INK,10);c.lineWidth=8;c.beginPath();c.moveTo(900,330);c.lineTo(900,580);c.stroke();
  // コンセント
  if(t>=S[6]){box(36,850,110,150,18,WH,INK,9);for(const e of[-18,18])box(91+e-6,890,12,40,4,INK,INK,0);if(t>=S[6]+.5){box(64,880,60,64,12,'#f4f4f4',INK,8);cord(94,944,560,1130,130)}}
  if(in1)batt(735,mix(-200,FLR,Math.pow(pr(t,TM.bat,hit),2)),1.0,t<TM.wait?0:.012,t>=S[4]?1:0);
  let x=300,m='angry',o={talk:tk};if(t<TM.bat){m=t<S[2]+1?'angry':'flat';o.arm=1}else if(t<S[4]){m='wow';o.up=t<S[3]+.8?.7:0}else if(on(t,4))m='flat';
  if(on(t,4)&&t>=TM.poke){o.arm=1}
  if(pl){m='angry';o.rot=-.3+Math.sin(t*40)*.02;x=330;o.arm=1}else if(on(t,5)){m='ok';o.up=t>=TM.demo?.8:0}
  if(on(t,6)){m=t<TM.d16?'ok':t<TM.wait?'wow':'flat';if(t>=TM.d16&&t<TM.d16+1.2)o.up=.5}if(t>=S[7])m='flat';
  const wt=t>=TM.wait&&t<S[7];if(wt)o.rot=Math.sin(t*2.4)*.05;
  if(pl)cord(x+99,FLR-371,560,FLR-330,-6);cust(x,FLR-272,1.08,m,o);
  if(t<TM.bat){phone(x+134,FLR-350,.8,.1)}else if(on(t,4)&&t>=TM.poke)phone(x+134,FLR-350,.8,.1);
  if(pl)for(let i=0;i<4;i++){const u=(t*1.6+i/4)%1;fade(1-u,()=>{c.fillStyle='#6cc3ff';c.beginPath();c.arc(x-120-u*70,FLR-400+i*16-u*40,8,0,7);c.fill()})}
  if(in1&&t<hit+.8)for(let i=0;i<10;i++){const u=pr(t,hit,hit+.8),e=i%2?1:-1;if(u>0)fade(1-u,()=>{c.fillStyle='#f6e8cf';c.beginPath();c.arc(735+e*(210+u*(80+hash(i)*150)),FLR-20-hash(i+4)*80*u,28,0,7);c.fill()})}});
 header();pop2(t,'0%',S[2]+.1,TM.bat,480,560,120,{col:RE});pop2(t,'ドスーン！！',hit,S[3]+.3,CX,480,140,{col:RE});pop2(t,'ぐぐぐ……',S[5]+.3,TM.pull+.45,300,560,110,{col:WH});pop2(t,'ブーン……',TM.wait+.2,S[7],300,600,92,{col:WH});
 if(on(t,4))card('80年ぶんの 電池','約2.2トン',CX,330,820);if(t>=TM.d16&&t<TM.wait+.1)card('充電に かかる時間','約16日',CX,330,820);if(t>=TM.wait+.1)card('ここまでの 充電',hrs<.95?Math.round(hrs*60/10)*10+'分':'約'+Math.round(hrs)+'時間',CX,330,820);dots(t,TM.hush+.25,S[8],300,600);
 clerkIn(t,150,1130)},()=>[[TM.bat+.05,S[3]],[TM.wait+.2,S[7]]]);
