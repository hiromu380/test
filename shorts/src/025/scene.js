// No.025「ボールがすぐ落ちる」 地面すれすれを回り続ける速さ（第一宇宙速度）は秒速 約7.9km、1周 約84分。空気の抵抗がない場合
function ballF(x,y,r=26){c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=r*.28;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.strokeStyle=RE;c.lineWidth=r*.16;for(const e of[-1,1]){c.beginPath();c.arc(x+e*r*1.25,y,r*.85,e>0?2.2:-.95,e>0?4.08:.95);c.stroke()}}
const HAND=[392,FLR-372];
function field(t,sk){sky(200);cloud(260-sk*40,520,.55,.9);cloud(830-sk*60,470,.42,.9)}
play(t=>{const tk=talk(t,'client');const orb=t>=TM.t2+.55&&t<TM.wait+.1;
 if(orb){night();const CXX=540,CY=810,R=290,w=1.55,a=-Math.PI/2-.0+(t-TM.t2-.55)*w;globeF(CXX,CY,R,.9);
  c.save();c.strokeStyle='rgba(255,214,10,.6)';c.lineWidth=8;c.setLineDash([20,14]);c.beginPath();c.arc(CXX,CY,R+46,0,7);c.stroke();c.restore();
  for(let i=1;i<14;i++)fade((1-i/14)*.7,()=>{c.fillStyle=YE;c.beginPath();c.arc(CXX+Math.cos(a-i*.05)*(R+46),CY+Math.sin(a-i*.05)*(R+46),15-i,0,7);c.fill()});const bx=CXX+Math.cos(a)*(R+46),by=CY+Math.sin(a)*(R+46);ballF(bx,by,24);cust(CXX,CY-R-62,.24,'ok',{up:.9});
  if(t>=TM.fall&&t<S[7]){const q=t>=TM.maru?.95:1;for(const d of[-.0]){const ax=Math.cos(a),ay=Math.sin(a);arrow(CXX+ax*(R+8),CY+ay*(R+8),CXX+ax*(R-120),CY+ay*(R-120),RE,16)}}
  if(t>=TM.maru&&t<S[7])fade(pr(t,TM.maru,TM.maru+.3),()=>{c.strokeStyle='#fff';c.lineWidth=14;c.beginPath();c.arc(CXX,CY,R,-Math.PI/2+.25,-Math.PI/2+1.9);c.stroke();const e=-Math.PI/2+1.9;arrow(CXX+Math.cos(e-.05)*R,CY+Math.sin(e-.05)*R,CXX+Math.cos(e+.12)*R,CY+Math.sin(e+.12)*R,WH,14)});
  if(on(t,7))cust(900,1080,.72*back(pr(t,S[7],S[7]+.2)),'ok',{talk:tk,up:t<S[7]+1.2?.8:0})}
 else{const w8=t>=TM.wait,dk=w8?pr(t,TM.wait,TM.wait+2.6):0;field(t,0);const sx=w8?mix(240,860,dk):240,sy=w8?590-Math.sin(dk*Math.PI)*70:520;sunF(sx,sy,80,w8&&dk>.8?'ok':'ok',t);grass();
  at(900,FLR+4,.8,()=>{box(-16,-170,32,170,6,'#a5683a',INK,8);c.fillStyle='#4fae5c';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(0,-220,85,0,7);c.fill();c.stroke()});
  let x=290,m='angry',o={},rot=0;const th=t>=TM.t2-.05&&t<TM.t2+.6?TM.t2:TM.t1,u=t-th;
  if(t<TM.t1-.1||t>=S[3]&&t<TM.t2-.05){ // 構え
   o.arm=null;m=t<S[3]?'angry':t<S[4]?'angry':on(t,5)?'ok':'flat';if(on(t,5)){o.arm=-1;rot=-.18-.05*Math.sin(t*30);ballF(290-120-60,FLR-372,26)}else if(t<S[3])ballF(290+92,FLR-150,26)}
  if(t>=TM.t1-.1&&t<S[3]){const f=pr(u,.05,1.1);o.arm=u<.5?1:null;rot=.14*(1-pr(u,.2,.6));m=f<1?'ok':'flat';if(u<.05)ballF(HAND[0],HAND[1]);else ballF(mix(HAND[0],760,f)+pr(u,1.1,1.6)*50,f<1?HAND[1]-Math.sin(f*Math.PI*.86+.44)*150+64+f*f*330:FLR-26-Math.abs(Math.sin((u-1.1)*9))*60*(1-pr(u,1.1,1.6)))}
  if(t>=S[3]&&t<TM.t2-.05&&!on(t,5))ballF(810,FLR-26);
  if(t>=TM.t2-.05&&t<TM.t2+.6){o.arm=1;rot=.2;m='ok';const f=pr(u,0,.2);c.strokeStyle=YE;c.lineCap='round';c.lineWidth=22;fade(1-pr(u,.2,.6),()=>{c.beginPath();c.moveTo(HAND[0],HAND[1]);c.lineTo(mix(HAND[0],1200,f),HAND[1]-10);c.stroke()});if(f<1)ballF(mix(HAND[0],1200,f),HAND[1]-10)}
  let y=FLR-272;if(w8){x=mix(290,540,0)+250;m='flat';const sit=t<S[9]?0:0;if(t>=TM.wait+1.1&&t<S[9]){m='flat';rot=Math.sin(t*2.2)*.05}
   if(t>=TM.hit){const h=TM.hit+.3,b=pr(t,h-.28,h),q=t-h;if(q<0)ballF(mix(-60,x-100,b),FLR-352);else{const f=pr(q,0,.6);ballF(x-100-f*190,FLR-352+f*f*320-Math.sin(f*Math.PI)*60);rot=q<.25?.42*Math.sin(pr(q,0,.25)*Math.PI*.5):.42*(1-pr(q,.5,.8));m='wow'}}
   if(t>=S[10]){m='angry';rot=0;o.up=.5+.2*Math.sin(t*12);x+=Math.sin(t*3)*14}
   if(t>=TM.hit+.35)at(x+44,FLR-440,back(pr(t,TM.hit+.4,TM.hit+.7)),()=>{c.fillStyle='#ff9f8f';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(-70,14,30,0,7);c.fill();c.stroke()})}
  quake(t,shake(t,(TM.hit||9e9)+.3,.35,18),()=>cust(x,y,1.08,m,{...o,rot,talk:tk}));
  if(w8&&t>=TM.wait+1.3&&t<S[9])for(const q of[0,.5]){const v=(t*.6+q)%1;fade(Math.sin(v*Math.PI),()=>tx('ふぁ〜',x+130+v*50,FLR-430-v*110,56,WH))}}
 header();if(orb&&t<S[7])card('ボールの速さ','秒速7.9km',CX,330,700);if(t>=TM.wait+.1&&t<S[9]){const m=Math.floor(84*eio(pr(t,TM.wait+.2,TM.wait+2.4)));card('待ち時間',m>=60?`1時間${String(m-60).padStart(2,'0')}分`:m+'分',CX,330,720)}
 pop2(t,'ポーン',TM.t1+.1,TM.t1+1.1,560,480,100,{col:WH});pop2(t,'ポテッ',TM.t1+1.15,S[3],760,1010,100,{col:WH});pop2(t,'ビュン！！',TM.t2+.02,TM.t2+.55,640,560,150);pop2(t,'ゴンッ',TM.hit+.3,S[10]+.0,300,620,170,{col:RE});dots(t,TM.wait+1.5,TM.wait+1.5,0,0);
 clerkIn(t,150,1130)},()=>[[TM.t1+.1,S[3]],[TM.t2+.1,TM.fall],[TM.wait+.5,S[9]],[TM.hit+.1,S[10]]]);
