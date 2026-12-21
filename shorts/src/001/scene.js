// No.001「雨が痛くない」
// 雨粒キャラ（オリジナル）
function drop(x,y,s,mood,t,sx=1,sy=1){c.save();c.translate(x,y);c.scale(s*sx,s*sy);
 c.beginPath();c.moveTo(0,-125);c.bezierCurveTo(30,-70,82,-35,82,22);c.arc(0,22,82,0,Math.PI);c.bezierCurveTo(-82,-35,-30,-70,0,-125);c.closePath();
 const g=c.createLinearGradient(0,-120,0,100);g.addColorStop(0,'#8fe0ff');g.addColorStop(1,'#1f8fff');c.fillStyle=g;c.fill();c.lineWidth=9;c.strokeStyle=INK;c.stroke();
 c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(-44,-8,11,24,.4,0,7);c.fill();
 c.fillStyle=INK;const bl=((t+1.2)%2.6)<.1?.15:1;for(const e of[-28,28]){c.beginPath();c.ellipse(e,18,mood=='wow'?12:9,(mood=='wow'?15:12)*bl,0,0,7);c.fill()}
 c.beginPath();if(mood=='wow'){c.ellipse(0,56,13,18,0,0,7);c.fill()}else{c.lineWidth=7;c.lineCap='round';c.arc(0,40,16,.15*Math.PI,.85*Math.PI);c.stroke()}
 c.fillStyle='rgba(255,120,140,.6)';for(const e of[-54,54]){c.beginPath();c.ellipse(e,42,11,7,0,0,7);c.fill()}c.restore()}
// 落下の経過秒（計算上の時刻）。落下距離 = 1/2 g τ^2
function tau(t){const k=[[S[4],0],[TM.m3,3],[E[4],4.6],[TM.m9,9],[E[5],11],[IMP,20.2]];if(t<=k[0][0])return 0;
 for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],pr(t,k[i-1][0],k[i][0]));return 20.2}
const PX=8,DY=760; // 1m=8px、雨粒の画面上の高さ
function world(t,alt){sky(alt);const fallen=2000-alt;
 for(let i=0;i<46;i++){const dep=.25+hash(i)*.35,y=1700+i*170-fallen*PX*dep*1.6;if(y>-200&&y<H+200)cloud(hash(i+50)*W,y,.35+dep*.9,.55)}
 const gy=DY+110+alt*PX;
 if(gy<H+5400){ // 街
  city(gy)}
 cloud(540,930-fallen*PX,2.6)}
function lever(x,y,k,u){at(x,y,k,()=>{box(-330,-190,660,380,40,'#c9d2cf',K,12);tx('空気抵抗',0,-125,66,K,{sw:0,f:DG});c.lineWidth=12;box(-190,-55,380,150,75,u>.5?'#777':'#36b37e',K,12);c.beginPath();c.arc(mix(-115,115,1-u),20,62,0,7);c.fillStyle='#fff';c.fill();c.stroke();tx(u>.5?'OFF':'ON',mix(75,-75,1-u),24,60,WH,{sw:0});tx(u>.5?'停止中':'運転中',0,140,46,u>.5?R:G,{sw:0,f:DG})})}
const kmh=q=>9.8*q*3.6;
function gauge(t,q,a){fade(a,()=>{
 box(110,246,860,150,36,INK,INK,0);tx('時速',160,324,46,'#b8c7e6',{sw:0,al:'left'});tx(String(Math.round(kmh(q)/10)*10),560,323,118,YE,{sw:0,al:'right'});tx('km',585,340,54,WH,{sw:0,al:'left'});
 tx(q.toFixed(1)+'秒',930,324,56,WH,{sw:0,al:'right'});
 const x=880,y0=470,y1=1120,v=kmh(q)/760;box(x-20,y0,40,y1-y0,20,'rgba(255,255,255,.85)');
 c.save();c.beginPath();c.roundRect(x-16,y0+4,32,y1-y0-8,16);c.clip();c.fillStyle=RE;c.fillRect(x-20,mix(y1,y0,v),40,H);c.restore();
 for(const[k,n]of[[100,'車'],[320,'新幹線'],[710,'？？？']]){const y=mix(y1,y0,k/760),on=kmh(q)>=k-3;tx(k==710&&on?'710km':n,x-38,y,40,on?YE:WH,{al:'right',sw:11});c.fillStyle=INK;c.fillRect(x-20,y-3,40,6)}})}
function person(x,y,s,pain){at(x,y,s,()=>{c.lineCap='round';c.strokeStyle=INK;c.lineWidth=12;
 c.beginPath();c.moveTo(75,40);c.lineTo(75,-300);c.stroke();
 c.fillStyle='#ffb703';c.beginPath();c.roundRect(-55,0,110,170,40);c.fill();c.lineWidth=9;c.stroke();
 c.lineWidth=20;c.beginPath();c.moveTo(-24,175);c.lineTo(-24,250);c.moveTo(24,175);c.lineTo(24,250);c.moveTo(45,50);c.lineTo(75,30);c.stroke();
 c.fillStyle='#ffe0c2';c.lineWidth=9;c.beginPath();c.arc(0,-70,68,0,7);c.fill();c.stroke();c.fillStyle=INK;for(const e of[-22,22]){c.beginPath();c.arc(e,-72,8,0,7);c.fill()}
 c.beginPath();c.lineWidth=7;if(pain){c.ellipse(0,-36,17,22,0,0,7);c.fill();c.beginPath();c.moveTo(-40,-104);c.lineTo(-12,-92);c.moveTo(40,-104);c.lineTo(12,-92)}else c.arc(0,-52,16,.15*Math.PI,.85*Math.PI);c.stroke();
 c.fillStyle=RE;c.lineWidth=10;c.beginPath();c.arc(60,-220,250,Math.PI,0);for(let i=0;i<4;i++)c.arc(60+187.5-i*125,-220,62.5,0,Math.PI,true);c.closePath();c.fill();c.stroke()})}
function rain(t,sp,len,cover){c.save();c.strokeStyle='#1f8fff';c.lineWidth=9;c.lineCap='round';for(let i=0;i<44;i++){const x=hash(i)*W,y=(hash(i+20)*1500+t*sp)%1500-60;
 if(cover&&x>265&&x<835&&y>640)continue;c.globalAlpha=.75;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+len);c.stroke()}c.restore()}
window.render=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 const q=tau(t),alt=2000*(1-(q/20.2)**2);
 if(t<S[2])intro(t);
 else if(t<S[3]){paper();const u=out(pr(t,TM.sw-.08,TM.sw+.08));lever(CX,500,back(pr(t,S[2],S[2]+.3))*1.15,u);if(u>.5)tx('カチッ',870,790,70,R,{f:DG,st:P});cl0(t,CX,955,.95,false);
 }else if(t<S[7]){ // 落下
  c.save();if(t>=IMP&&t<IMP+.5){const k=22*(1-pr(t,IMP,IMP+.5));c.translate(Math.sin(t*90)*k,Math.cos(t*77)*k)}
  world(t,Math.max(0,alt));const k=q/20.2;if(q>0&&t<IMP)streaks(t,k);
  if(t<IMP)drop(CX,mix(-200,DY,back(pr(t,S[3],S[3]+.5)))+Math.sin(t*(q?45:5))*(q?3+4*k:8),1.25,q>1?'wow':'ok',t,1-.16*k,1+.24*k);
  else{const u=pr(t,IMP,IMP+.8);c.fillStyle='#1f8fff';c.beginPath();c.ellipse(CX,DY+118,60+300*out(u),12+22*out(u),0,0,7);c.fill();
   for(let i=0;i<22;i++){const a=-Math.PI*(.08+.84*hash(i)),v=500+700*hash(i+5),d=t-IMP,x=CX+Math.cos(a)*v*d,y=DY+100+Math.sin(a)*v*d+1300*d*d;if(y<DY+130){c.beginPath();c.arc(x,y,10+18*hash(i+9),0,7);c.fill()}}
   at(CX,600,back(pr(t,IMP+.05,IMP+.3)),()=>tx('時速 約710km',0,0,132,YE),-.05)}
  c.restore();header();
  if(t<S[4])fade(pr(t,S[3]+.3,S[3]+.5),()=>tx('高さ 2000m',CX,470,88));
  gauge(t,q,pr(t,S[4]-.1,S[4]+.15)*(1-pr(t,IMP,IMP+.1)));
  for(const[a,s,e]of[[TM.m3,'車なみ！ 時速100km',E[4]],[TM.m9,'新幹線に並んだ！',E[5]]])if(t>=a&&t<e)at(590,1215,back(pr(t,a,a+.25)),()=>tx(s,0,0,56,WH),-.03);
  cl0(t,170,1130,.43,true);
 }else if(t<S[8]){ // 威力
  paper();header();const s=S[7];tx('当たったときの威力',CX,330,74,K,{sw:0,f:DG});tx('1cm²あたりのエネルギー',CX,410,42,GY,{sw:0});
  const y=1120,g1=out(pr(t,s+.3,s+.9)),g2=out(pr(t,TM.x2-1.3,TM.x2-.2)),b=(x,v,col,g)=>{const h=v*78*g;box(x-120,y-h,240,h,24,col);if(g>.02)tx((v*g).toFixed(1)+'J',x,y-h-52,76,WH)};
  b(320,3.5,'#8fa3c7',g1);b(760,6.5,R,g2);c.fillStyle=INK;c.fillRect(130,y,820,10);tx('準空気銃の基準',320,y+58,48,INK,{sw:0});tx('大粒の雨',760,y+58,54,INK,{sw:0});
  drop(760,y-190*g2,.95*back(pr(t,TM.x2-1.3,TM.x2-.9)),'wow',t);at(325,620,back(pr(t,TM.x2,TM.x2+.3)),()=>tx('約2倍',0,0,130,YE),-.08);
  tx('直径5mm・雲の高さ2000m・空気抵抗なしで計算',CX,1560,34,GY,{sw:0});
 }else if(t<S[9]){ // 客、後悔する
  sky(400);rain(t,2600,240,false);c.fillStyle='#5cc26a';c.fillRect(0,1240,W,H);c.fillStyle='#48a957';c.fillRect(0,1240,W,22);
  c.save();c.translate(Math.sin(t*70)*12,Math.cos(t*55)*6);person(490,930,1.12,true);c.restore();header();
  for(const[x,y,d]of[[190,470,0],[870,430,.5],[180,1080,.25],[880,1040,.75]])at(x,y,1+.25*Math.sin((t+d)*18),()=>tx('痛',0,0,120,R,{f:DG,st:P}),.2*Math.sin(d*9));
 }else if(t<S[10]){ // 空気なし・ありの比較
  c.fillStyle='#ffc9ce';c.fillRect(0,0,CX,H);c.fillStyle='#bfe6ff';c.fillRect(CX,0,CX,H);const d=t-S[9];
  c.save();c.strokeStyle='#fff';c.lineWidth=10;c.lineCap='round';for(let i=0;i<14;i++){const x=60+hash(i)*420,y=1300-((hash(i+4)*1300+d*3200)%1500);c.beginPath();c.moveTo(x,y);c.lineTo(x,y+230);c.stroke()}
  for(let i=0;i<10;i++){const x=600+hash(i+30)*420,y=1300-((hash(i+34)*1300+d*150)%1500);c.beginPath();c.moveTo(x,y);c.lineTo(x,y+30);c.stroke()}c.restore();
  c.fillStyle=INK;c.fillRect(CX-5,0,10,H);header();tx('空気 OFF',270,310,76);tx('空気 ON',810,310,76);
  drop(270,680+Math.sin(t*45)*6,1.15,'wow',t,.86,1.2);drop(810,680+Math.sin(t*4)*14,1.15,'ok',t);
  tx('時速',270,900,44,INK,{sw:0});tx('710km',270,985,104,RE,{st:WH});tx('時速',810,900,44,INK,{sw:0});tx('約30km',810,985,104,BL,{st:WH});
  const m=TM.p500;for(const x of[640,980])at(x,720+Math.sin(t*9)*8,back(pr(t,S[9]+.3,S[9]+.6)),()=>{c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(0,-42);c.lineTo(36,0);c.lineTo(15,0);c.lineTo(15,30);c.lineTo(-15,30);c.lineTo(-15,0);c.lineTo(-36,0);c.closePath();c.fill();c.stroke()});
  at(CX,1165,back(pr(t,m,m+.35)),()=>tx('威力 1/500',0,0,136,YE),-.04);
 }else{ // ハンコ → 次の着信
  outro(t)}
 sub(t)};
