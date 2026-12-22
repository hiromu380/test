// No.007「1日が短い」 東京の自転の速さ 約1360km/h → 半分にすると差は約680km/h。1年は 365.24÷2 ≒ 183日
const spd=t=>mix(1,.5,eio(pr(t,TM.slow+.1,TM.slow+1)));let WL=1.7;
const rotA=t=>{let a=0;const m=TM.slow+.55;return WL*Math.min(t,m)+WL*.5*Math.max(0,t-m)};
function spin(t){night();const y=940,r=270;globeF(CX,y,r,rotA(t),.41*0);const sx=CX,sy=y-r;const f=t>=S[3]+.5&&t<TM.slow;
 if(f){const q=((t-S[3]-.5)%1.35),u=q<.3?0:(q-.3);cust(sx+u*1500,sy-108-u*260+u*u*160,.42,q<.3?'ok':'wow',{up:u?1:0,rot:u*5});if(u)for(let i=0;i<4;i++){c.strokeStyle=WH;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(sx+u*1500-120-i*20,sy-150+i*34-u*200);c.lineTo(sx+u*1500-300-i*30,sy-140+i*34-u*160);c.stroke()}}
 else cust(sx,sy-108,.42,'ok',{});
 c.strokeStyle=YE;c.lineWidth=16;c.lineCap='round';c.beginPath();c.ellipse(CX,y,r+70,95,0,.25,Math.PI-.25);c.stroke();const a=((t*spd(t)*.6)%1);c.fillStyle=YE;c.beginPath();const px=CX+(r+70)*Math.cos(Math.PI-.25-(Math.PI-.5)*a),py=y+95*Math.sin(Math.PI-.25-(Math.PI-.5)*a);c.arc(px,py,22,0,7);c.fill();
 meter('自転の速さ',spd(t),Math.round(spd(t)*100)+'%');if(t>=TM.slow+.4||t<S[3])card('1日',t<S[2]+1.2?'24時間':'48時間',765,488,410);if(f)pop2(t,'時速680km',S[3]+.9,TM.slow,CX,900,120)}
function land(t){const n=t<S[7]?eio(pr(t,S[4],S[4]+.9)):1-eio(pr(t,S[7]-.1,S[7]+.5));sky(200);cloud(180,760,.6,.8);cloud(700,640,.5,.8);if(n<1)sunF(870,800,85,'ok',t);if(n>0)fade(n,()=>night());if(n>.5){c.save();c.beginPath();c.arc(860,700,72,0,7);c.fillStyle='#ffe08a';c.fill();c.restore()}grass();if(n>0)fade(n*.55,()=>{c.fillStyle='#0c1238';c.fillRect(0,FLR,W,H)});
 if(t<S[7]){const sl=t>=TM.zz-.5&&t<S[6];if(t<TM.zz-.5)cust(CX,FLR-280-Math.abs(Math.sin(t*8))*24,1.1,'ok',{up:.85,talk:talk(t,'client')});
  else{box(300,FLR-60,560,60,20,'#8a5a3a',INK,8);box(310,FLR-110,160,58,26,WH,INK,8);cust(465,FLR-118,.95,sl?'flat':t<S[6]?'flat':'flat',{rot:-Math.PI/2+(t>=S[6]?.0:0),talk:talk(t,'client')});box(470,FLR-212,380,166,40,'#7fb4ff',INK,8);
   if(sl)for(let i=0;i<3;i++){const u=((t*.6+i/3)%1);fade(1-u,()=>tx('Z',330+u*150+i*10,FLR-220-u*210,50+50*u,WH,{f:DG}))}}}
 else{const j=t>=TM.job,m=t<S[8]?'flat':t<S[9]?'wow':t<S[10]?'flat':'angry';cust(CX,FLR-280,1.1,m,{up:t>=S[8]&&t<S[9]?.8:t>=S[10]?.6+.3*Math.sin(t*18):0,talk:talk(t,'client')});
  box(230,FLR-120,620,34,10,'#b98550',INK,8);c.fillStyle='#b98550';for(const x of[265,785]){c.fillRect(x,FLR-86,30,86);c.lineWidth=8;c.strokeStyle=INK;c.strokeRect(x,FLR-86,30,86)}
  const h=j?mix(3,16,out(pr(t,TM.h16-.1,TM.h16+.7))):3;for(const x of[250,700])for(let i=0;i<h;i++){c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=5;const dx=(hash(i+x)-.5)*22;c.fillRect(x+dx,FLR-138-i*21,130,20);c.strokeRect(x+dx,FLR-138-i*21,130,20)}}
 meter('自転の速さ',.5,'50%');if(t>=S[5]&&t<S[6])card('夜','24時間');if(t>=S[7]&&t<TM.job)card('昼','24時間');if(t>=TM.job&&t<S[9])card('お仕事',t<TM.h16?'8時間':'16時間',750,488,440);if(t>=S[9])card('1年',t<S[9]+1.2?'365日':'183日')}
play(t=>{t<S[4]?spin(t):land(t);header();clerkIn(t,150,t<S[4]?1220:1130);if(t>=S[3]&&t<TM.slow)foot('※東京で、自転が一瞬で半分の速さになった場合')});
