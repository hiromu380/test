// No.036「カギが見つからない」 磁石につくのは鉄・ニッケル・コバルトなど。家のカギの多くは銅の合金（真ちゅう・洋白）で、磁石につかない
function panF(x,y,s,r){at(x,y,s,()=>{box(88,-16,150,32,14,'#7a4a24',INK,9);c.fillStyle='#4b556e';c.strokeStyle=INK;c.lineWidth=11;c.beginPath();c.arc(0,0,96,0,7);c.fill();c.stroke();c.fillStyle='#69758f';c.beginPath();c.arc(0,0,70,0,7);c.fill()},r)}
function ladle(x,y,s,r){at(x,y,s,()=>{c.strokeStyle=INK;c.lineCap='round';c.lineWidth=26;c.beginPath();c.moveTo(0,0);c.lineTo(0,-170);c.stroke();c.strokeStyle='#cfd6e2';c.lineWidth=12;c.stroke();c.fillStyle='#cfd6e2';c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.arc(0,24,46,0,Math.PI);c.closePath();c.fill();c.stroke()},r)}
function canF(x,y,s,r){at(x,y,s,()=>{box(-40,-60,80,120,14,'#e5484d',INK,9);c.fillStyle='#cfd6e2';c.fillRect(-36,-52,72,14);tx('缶',0,14,50,WH,{sw:0})},r)}
function bike(x,y,s,r){at(x,y,s,()=>{c.strokeStyle=INK;c.lineCap=c.lineJoin='round';for(const e of[-120,120]){c.lineWidth=20;c.beginPath();c.arc(e,0,84,0,7);c.stroke();c.lineWidth=5;for(let i=0;i<4;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(e-Math.cos(a)*80,-Math.sin(a)*80);c.lineTo(e+Math.cos(a)*80,Math.sin(a)*80);c.stroke()}}for(const[w,q]of[[32,INK],[16,'#1f8fff']]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(-120,0);c.lineTo(-50,-130);c.lineTo(80,-130);c.lineTo(0,0);c.lineTo(-120,0);c.moveTo(0,0);c.lineTo(-50,-130);c.lineTo(-62,-170);c.moveTo(120,0);c.lineTo(70,-190);c.stroke()}box(-110,-190,90,26,13,INK,INK,0);c.strokeStyle=INK;c.lineWidth=16;c.beginPath();c.moveTo(70,-190);c.lineTo(120,-206);c.stroke()},r)}
function keyF(x,y,s,r=0){at(x,y,s,()=>{c.fillStyle='#e8b84a';c.strokeStyle=INK;c.lineWidth=10;c.lineJoin='round';c.beginPath();c.moveTo(30,-16);c.lineTo(170,-16);c.lineTo(170,16);c.lineTo(150,16);c.lineTo(150,36);c.lineTo(126,36);c.lineTo(126,16);c.lineTo(104,16);c.lineTo(104,30);c.lineTo(82,30);c.lineTo(82,16);c.lineTo(30,16);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(0,0,52,0,7);c.fill();c.stroke();c.fillStyle='#ffeccc';c.beginPath();c.arc(-12,0,16,0,7);c.fill();c.stroke()},r)}
play(t=>{const tk=talk(t,'client'),X=520,Y=FLR-272,mg=t>=TM.mag+.15,hitP=TM.pan+.45,hitB=S[5]-.12,hitC=TM.car+.75;
 const fly=(h,d,x0,y0,x1,y1)=>{const u=pr(t,h-d,h),v=u*u;return[mix(x0,x1,v),mix(y0,y1,v),u]};
 quake(t,Math.max(shake(t,hitP,.35,14),shake(t,hitB,.4,20),shake(t,hitC,.6,38)),()=>{room();box(70,330,250,250,10,'#bfe6ff',INK,10);c.lineWidth=8;c.beginPath();c.moveTo(195,330);c.lineTo(195,580);c.moveTo(70,455);c.lineTo(320,455);c.stroke();box(760,520,250,26,8,'#a5683a',INK,8);
  // 車は体の後ろ側に張りつく
  let m='angry',o={talk:tk};const[cx,cy,cu]=fly(hitC,.55,1500,FLR-60,X+300,FLR-30);
  if(t<TM.mag){if(on(t,2))m='flat'}else if(t<TM.pan)m='ok';else if(t<S[5])m='wow';else if(t<S[7])m='wow';else m=t<S[8]?'flat':'angry';
  if(t<TM.mag+.15&&t<S[2]+.1)o.up=0;if(mg&&t<hitP)o.up=.9;if(t>=hitP&&t<hitB)o.up=.5;if(t>=S[9]&&t<S[10])o.up=.25;
  o.rot=t>=hitC?-.12:t>=hitB?.06:0;
  o.on=mg?()=>{c.save();c.beginPath();c.roundRect(-51,4,102,167,36);c.clip();c.fillStyle='#e5484d';c.fillRect(-60,0,60,180);c.fillStyle='#3f74d6';c.fillRect(0,0,60,180);c.restore();tx('N',-26,86,50,WH,{sw:0});tx('S',27,86,50,WH,{sw:0});c.strokeStyle=YE;c.lineWidth=9;c.lineCap='round';if(t<TM.key)for(let i=0;i<3;i++){const u=(t*1.3+i/3)%1;c.globalAlpha=1-u;c.beginPath();c.arc(0,40,200*(1-u)+80,-.5,.5);c.stroke();c.beginPath();c.arc(0,40,200*(1-u)+80,Math.PI-.5,Math.PI+.5);c.stroke()}c.globalAlpha=1}:null;
  if(cu>0)carF(cx,cy,.78,'#ff9f1c',{rot:t>=hitC?.05:-.1});cust(X,Y,1.08,m,o);
  if(mg){const st=[[ladle,.95,TM.pan+.7,1200,300,X+92,Y+70,.5],[canF,.95,TM.pan+.95,-150,500,X-96,Y+150,-.3],[canF,.8,TM.pan+1.15,1200,700,X+74,Y+190,.4]];
   const[px,py,pu]=fly(hitP,.4,-200,420,X-118,Y+10);if(pu>0)panF(px,py,.95,pu<1?t*9:.3+Math.PI);
   for(const[f,s,h,x0,y0,x1,y1,r]of st){const[a,b,u]=fly(h,.4,x0,y0,x1,y1);if(u>0)f(a,b,s,u<1?t*10:r)}
   const[bx,by,bu]=fly(hitB,.45,-350,FLR-300,X-215,FLR-190);if(bu>0)bike(bx,by,.82,bu<1?-t*7:-.35)}
  if(t>=TM.key-.02||t>=S[8]){keyF(440,FLR+44,.8,.05);if(t<S[10]+.1){const b=Math.sin(t*7)*12;arrow(800+b,FLR+48,630+b,FLR+48,RE,18)}}
  if(t>=S[10]-.0)at(CX,560,back(pr(t,S[10]+.1,S[10]+.4)),()=>{box(-380,-170,760,340,40,WH,INK,11);keyF(-250,-20,1.05);tx('カギ',150,-70,84,INK,{sw:0});tx('銅の 仲間',150,50,92,'#c07a1c',{sw:0})})});
 header();pop2(t,'ビビビッ',TM.mag+.15,TM.pan,CX+230,620,120);pop2(t,'カーン！',hitP,S[4],320,440,150,{col:RE});pop2(t,'ガシャーン！',hitB,S[5]+.75,CX,440,140,{col:RE});pop2(t,'ドーーン！！',hitC,S[6],CX,440,160,{col:RE});dots(t,TM.key+.5,S[9],CX-20,600);
 clerkIn(t,150,1130)},()=>[[TM.mag+.1,S[3]],[TM.pan+.2,S[4]],[TM.car+.3,S[6]],[TM.key+.1,S[9]]]);
