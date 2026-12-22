// No.004「重力が重い」
// 跳び出す速さ v=√(2·9.81·0.5m)=3.13m/s。重力が半分なら高さ1m・滞空1.28秒、ゼロなら等速で上がり続けて10分後に約1,880m
const V0=3.13,PM=270,GND=1200,FT=255*1.1; // PM: 1mあたりのpx、FT: 客の中心から足元まで
const easeIO=u=>u*u*(3-2*u);
function grav(t){return t<TM.off+.2?100:t<TM.zero?mix(100,50,easeIO(pr(t,TM.off+.2,TM.off+.7))):t<TM.on?mix(50,0,easeIO(pr(t,TM.zero+.1,TM.zero+.6))):mix(0,100,easeIO(pr(t,TM.on+.05,TM.on+.5)))}
function dial(t){const g=grav(t),k=g/100;box(110,246,860,150,36,INK,'#6f83c4',5);tx('重力',150,324,54,'#b8c7e6',{sw:0,al:'left'});box(300,298,390,46,23,'#33456e',INK,0);if(k>.01)box(300,298,Math.max(46,390*k),46,23,g>75?RE:g>25?YE:'#6fd3ff',INK,0);
 c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.arc(323+344*k,321,35,0,7);c.fill();c.stroke();tx(Math.round(g)+'%',935,324,76,WH,{sw:0,al:'right'})}
const alt=t=>t<TM.alt?V0*Math.max(0,t-TM.jump):mix(V0*(TM.alt-TM.jump),1880,easeIO(pr(t,TM.alt,E[10]-.5)));
function altBox(t){const m=alt(t);box(560,430,410,116,30,WH,INK,7);tx('高さ',590,491,42,INK,{sw:0,al:'left'});tx((m<100?Math.round(m):Math.round(m/10)*10).toLocaleString('en-US')+'m',945,491,62,RE,{sw:0,al:'right'})}
// 体重計。kg は表示の値
function scale(y,kg,x=CX){box(x-150,y-34,300,38,12,'#e9eef7',INK,8);c.strokeStyle=INK;c.lineWidth=20;c.beginPath();c.moveTo(x+140,y-16);c.lineTo(x+250,y-16);c.lineTo(x+250,y-250);c.stroke();box(x+130,y-385,240,150,28,'#e9eef7',INK,9);box(x+150,y-365,200,110,16,'#173b34',INK,0);tx(kg+'kg',x+250,y-308,66,'#7dffb0',{sw:0})}
// 地上。r: カメラが上がった量(px)
function ground(r){sky(Math.min(600,r/4));for(const[x,y,s]of[[190,560,.7],[880,680,.6],[300,-300,.9],[820,-800,.8],[180,-1250,.7],[900,-1700,.9],[240,-2200,.8]])cloud(x,y+r*.85,s,.85);if(r<1700)city(GND+r)}
function jumpY(t){if(t<TM.x2)return 0;const n=Math.floor((t-TM.x2)/1.4),s=TM.x2+n*1.4,d=t-s;if(s+1.28>S[8]||d>1.28)return 0;return(V0*d-.5*4.905*d*d)*PM}
function ruler(t){const u=out(pr(t,S[6]+.1,S[6]+.5));if(!u)return;const b=GND-34;for(const[m,s,col,a]of[[.5,'ふだん 50cm',WH,S[6]+.1],[1,'1m',YE,TM.x2+.55]]){const q=out(pr(t,a,a+.3));if(!q)continue;const y=b-m*PM;c.strokeStyle=INK;c.lineWidth=16;c.lineCap='butt';c.setLineDash([26,16]);c.beginPath();c.moveTo(70,y);c.lineTo(70+560*q,y);c.stroke();c.strokeStyle=col;c.lineWidth=8;c.stroke();c.setLineDash([]);fade(q,()=>tx(s,70,y-40,m==1?76:44,col,{al:'left'}))}}
function dust(t,a,x,y){const d=t-a;if(d<0||d>.8)return;c.save();c.globalAlpha=1-d/.8;c.fillStyle='#e9dcc0';c.strokeStyle=INK;c.lineWidth=5;for(let i=0;i<14;i++){const g=-Math.PI*(.04+.92*hash(i+5)),v=out(d/.8)*(200+230*hash(i+15));c.beginPath();c.arc(x+Math.cos(g)*v,y+Math.sin(g)*v*.75,(26+34*hash(i+25))*(1-d*.6),0,7);c.fill();c.stroke()}c.restore()}
const NOTE='※跳び出す速さは同じ、空気抵抗はなしで計算';
window.render=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(t<S[2])intro(t);
 else if(t<TM.jump){ // 体重計の上
  ground(0);const j=jumpY(t),fl=t>=TM.zero+.1?18*easeIO(pr(t,TM.zero+.2,S[9])):0,hap=t>=S[4]&&t<S[5]||t>=S[7]&&t<S[8],kg=t<TM.w30?60:Math.round(mix(60,30,out(pr(t,TM.w30-.05,TM.w30+.3)))),zero=t>=TM.zero+.1;
  const show=j>2?0:zero?Math.round(30*(1-pr(t,TM.zero+.1,TM.zero+.6))):kg;
  if(t>=S[6]&&t<S[8])ruler(t);scale(GND,show);
  const hop=t>=S[4]&&t<S[5]?Math.abs(Math.sin((t-S[4])*9))*14:0;
  client(CX,GND-34-FT-j-hop-fl,1.1,t<TM.off+.2?'angry':'ok',hap||j>2?.75+.25*Math.sin(t*16):zero?.35:0);
  header();dial(t);cl0(t,150,1175,.42,true);
  if(t>=TM.w30&&t<S[4])at(790,700,back(pr(t,TM.w30,TM.w30+.25)),()=>tx('半分！',0,0,100,YE),.05);
  if(t>=S[5]&&t<S[6])tx('※体の量（質量）は、そのままです',CX,1560,38,WH,{sw:9});
  if(t>=S[6]&&t<S[8])tx('※跳び出す速さは同じとして計算',CX,1560,38,WH,{sw:9});
 }else if(t<TM.fall+.6){ // 上がり続ける
  const m=alt(t),r=m*PM,st=GND-34-FT-18,cam=Math.max(0,r-(st-820)),y=st-r+cam,sp=pr(t,TM.air+.3,E[11]),d=Math.max(0,t-TM.fall-.1);
  if(t<TM.alt){ground(cam);if(cam<1500)scale(GND+cam,0)}
  else{sky(mix(600,2000,pr(t,TM.alt,E[10])));if(sp>0)fade(sp*.93,()=>night());for(let i=0;i<9;i++)cloud(hash(i+2)*W,-300-hash(i+30)*2300+(t-TM.alt)*1900,.6+.6*hash(i+8),.9);
   // 真下に小さく見える街
   const q=pr(t,TM.alt+.9,E[10]);if(q>0)fade(q,()=>{c.fillStyle='#48a957';c.beginPath();c.ellipse(CX,2010,1000,330,0,0,7);c.fill();for(let i=0;i<60;i++){c.fillStyle=['#e9eef7','#93aed6','#6d8abb'][i%3];const a=hash(i)*6.28,z=Math.sqrt(hash(i+50));c.fillRect(CX+Math.cos(a)*z*520,1860+Math.sin(a)*z*100,12+18*hash(i+7),10+20*hash(i+9))}});
   if(sp>0){
    if(t<E[11]+.2)fade(1-pr(t,E[11]-.2,E[11]+.2),()=>{c.strokeStyle='#dff1ff';c.lineCap='round';for(let i=0;i<22;i++){const x=40+hash(i+3)*1000,yy=H-((hash(i+60)*2300+(t-TM.air)*(900+700*hash(i)))%2300);c.globalAlpha=.65;c.lineWidth=7;c.beginPath();for(let k=0;k<=8;k++)c.lineTo(x+Math.sin(k*.9+i+t*5)*16,yy+k*26);c.stroke()}c.globalAlpha=1;for(const[x,o]of[[230,0],[850,.45],[330,.8]]){const u=((t-TM.air-.3)*.55+o)%1;if(t>TM.air+.3)tx('空気',x,mix(1350,480,u),70,'#bfe9ff')}})}}
  const wow=t>=S[12]||t>=TM.air+.9,wave=t<TM.up+.9,up=t>=S[12]&&t<S[13]?.7+.3*Math.sin(t*22):t>=S[14]?.6+.4*Math.sin(t*40):wave?.8+.2*Math.sin(t*14):.12;
  client(CX+(wow?Math.sin(t*33)*3:0),y+Math.sin(t*2.2)*8*pr(t,TM.up,TM.up+1)+3800*d*d,1.1,wow?'wow':'ok',up,.16*Math.sin((t-TM.jump)*1.5)*(1-pr(t,S[13],TM.on)));
  if(d>0)for(const e of[-60,0,60]){c.strokeStyle=WH;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(CX+e,y-150+3800*d*d);c.lineTo(CX+e,y-150+3000*d*d-60);c.stroke()}
  if(t>=TM.up+1.35&&t<TM.nee)at(CX,600,back(pr(t,TM.up+1.35,TM.up+1.6)),()=>tx('……',0,0,120,WH,{f:DG}));
  header();dial(t);altBox(t);if(t>=S[10]&&t<S[12]||t>=S[13]&&t<S[14])cl0(t,150,1130,.42,true);
  if(t>=TM.alt&&t<TM.air)tx(NOTE,CX,1560,38,WH,{sw:9});
 }else if(t<S[16]){ // 落ちてくる → 穴の中から「重い」
  const a=TM.fall+1.15,b=t>=a?26*(1-pr(t,a,a+.45)):0;c.save();c.translate(Math.sin(t*95)*b,Math.cos(t*80)*b);ground(0);
  if(t<a){const u=pr(t,TM.fall+.6,a);client(CX,mix(-200,GND-60,u*u),1.1,'wow',1,Math.PI)}
  else{c.save();c.translate(CX,GND+75);c.scale(1,.42);c.fillStyle='#241a33';c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.arc(0,0,205,0,7);c.fill();c.stroke();c.restore();
   c.strokeStyle=INK;c.lineWidth=8;c.beginPath();for(const[x,y,p,q]of[[-205,75,-330,40],[-170,120,-270,190],[205,75,330,50],[165,125,280,185]]){c.moveTo(CX+x,GND+y);c.lineTo(CX+(x+p)/2,GND+(y+q)/2-14);c.lineTo(CX+p,GND+q)}c.stroke();
   const f=back(pr(t,TM.fall+1.8,TM.fall+2.05));if(f>0){c.save();c.beginPath();c.rect(0,0,W,GND+85);c.clip();const y=GND+120-210*f,w=Math.sin(t*9)*.16;c.translate(CX,y+130);c.rotate(w);c.strokeStyle=INK;c.lineWidth=36;c.lineCap='round';c.beginPath();c.moveTo(0,60);c.lineTo(0,-40);c.stroke();c.fillStyle='#ffe0c2';c.lineWidth=9;c.beginPath();c.arc(0,-60,30,0,7);c.fill();c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(0,-60);c.lineTo(0,-300);c.stroke();c.fillStyle=WH;c.lineWidth=9;c.beginPath();c.moveTo(0,-300);c.quadraticCurveTo(70,-330+Math.sin(t*9)*14,170,-295);c.lineTo(170,-185);c.quadraticCurveTo(70,-215+Math.sin(t*9)*14,0,-185);c.closePath();c.fill();c.stroke();c.restore()}
   dust(t,a,CX,GND+50);if(t<a+.6)at(CX,760,back(pr(t,a,a+.2)),()=>tx('ズドン！',0,0,150,YE,{f:DG}),-.06)}
  c.restore();header();dial(t);
 }else outro(t);
 if(t<TM.up+.5||t>=TM.nee&&t<TM.fall+.3||t>=S[15])sub(t)};
