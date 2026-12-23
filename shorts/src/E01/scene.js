// お見積り E01「月まで歩きたい」 38万4400km ÷（時速4km×8時間）＝1万2012日 ≒ 33年。靴: 800kmで1足・1万円。おにぎり: 1日15個（約2700kcal）・150円。宿: 1泊8000円。道路: 高速道路の目安 1km約50億円。国の予算: 2026年度の一般会計 約122兆円
const RD=640,SP=135,XE=620; // 道の高さ、歩く速さ(px/秒)、道の端の位置
// 道路が流れるのは客が歩いている間だけ。最後の SC 秒は道路を止め、客が道の端まで歩く
const SC=130/SP,halt=t=>on(t,4)||t>=S[7]&&t<S[8]||t>=TM.cliff,ov=(t,a,b)=>Math.max(0,Math.min(t,b)-a);
const road=t=>{const q=Math.min(t,TM.cliff-SC);return SP*(q-S[2]-ov(q,S[4],E[4])-ov(q,S[7],S[8]))};
function trip(t){c.save();c.beginPath();c.rect(0,206,W,534);c.clip();const cf=t>=TM.cliff-.1,scr=road(t),k=pr(t,TM.go,TM.cliff);
 const g=c.createLinearGradient(0,206,0,740);g.addColorStop(0,`rgb(${mix(60,12,k)|0},${mix(150,20,k)|0},${mix(240,64,k)|0})`);g.addColorStop(1,`rgb(${mix(200,60,k)|0},${mix(236,70,k)|0},${mix(255,140,k)|0})`);c.fillStyle=g;c.fillRect(0,206,W,540);
 if(k>.4)fade((k-.4)*1.6,()=>{c.fillStyle=WH;for(let i=0;i<34;i++){c.beginPath();c.arc(hash(i)*W,220+hash(i+9)*360,2+3*hash(i+3),0,7);c.fill()}});else for(let i=0;i<4;i++)cloud(((i*400-scr*.3)%1500+1500)%1500-160,430+(i%2)*80,.4,.85*(1-k*2));
 const mr=mix(48,72,k);c.fillStyle='#fff3b8';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.arc(900,360,mr,0,7);c.fill();c.stroke();c.fillStyle='#e8d68a';for(const[a,b,q]of[[-.35,-.2,.2],[.3,.25,.26]]){c.beginPath();c.arc(900+a*mr,360+b*mr,q*mr,0,7);c.fill()}
 const edge=Math.min(W+60,XE+road(TM.cliff)-scr);c.fillStyle='#5a6172';c.strokeStyle=INK;c.lineWidth=8;c.fillRect(-20,RD,edge+20,120);c.strokeRect(-20,RD,edge+20,120);c.fillStyle=WH;for(let i=-1;i<9;i++){const x=((i*160-scr)%1280+1280)%1280-100;if(x+80<edge-10)c.fillRect(x,RD+44,80,12)}
 const f=t-TM.cliff,wob=cf&&f<1.6,m=t<S[4]?'ok':on(t,4)?'wow':t<S[7]?'flat':t<S[8]?'ok':cf&&f>.2?'wow':'ok';
 if(t>=S[9]){const n=Math.min(5,Math.floor((t-S[9])/.35));for(let i=0;i<n;i++)box(edge+4+i*62,RD-i*16,56,26,4,'#8b93a6',INK,6);at(edge-90,RD,back(pr(t,S[9]+.95,S[9]+1.2)),()=>{c.fillStyle='#ffb020';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.moveTo(0,-92);c.lineTo(34,0);c.lineTo(-34,0);c.closePath();c.fill();c.stroke();c.fillStyle=WH;c.fillRect(-20,-44,40,14)})}
 const bk=pr(t,S[9],S[9]+.9),x=mix(mix(430,XE-60,pr(t,TM.cliff-SC,TM.cliff)),300,trap(bk));cust(x,RD-150,.6,m,{wk:!halt(t)?{d:road(t)+x-430,dir:1}:bk>0&&bk<1?{d:560-x,dir:-1,run:1}:null,rot:wob?Math.sin(t*13)*.22:0,up:wob||t>=TM.ok-1.4&&t<S[8]?.8:0,talk:talk(t,'client')});c.restore();c.fillStyle=K;c.fillRect(0,740,W,9)}
const rows=()=>[[S[3]+.05,'月までの距離','38万4400km'],[TM.walk,'歩く時間','1日8時間'],[TM.yr,'かかる日数','約33年',R],[S[5]+.05,'靴 480足','480万円'],[TM.oni,'おにぎり 18万個','2700万円'],[TM.yado,'宿代 1万2000泊','9600万円'],[TM.subt,'小計','約1億3000万円',R],[S[9]+.05,'道路工事 1km','50億円'],[TM.road,'　× 距離','38万4400km']];
const DIG=['1,9','22,0','00,0','00,0','00,0','00円'];
play(t=>{counter();if(t<TM.print){trip(t);receipt(t,rows())}
 else{const u=eio(pr(t,TM.print,TM.print+.5)),n=Math.min(20,Math.floor(pr(t,TM.print+.3,S[10]-.3)*21)),hit=t>=TM.total2,s='1,922,000,000,000,000円';
  quake(t,Math.max(t<S[10]-.2?6:0,shake(t,TM.total2,.45,24)),()=>{if(u<1)trip(t);c.fillStyle='#fffdf6';c.strokeStyle=K;c.lineWidth=9;zig(70,mix(PY,270,u),PY+60,940);c.fill();c.stroke();c.save();c.beginPath();c.rect(0,mix(PY,214,u),W,H);c.clip();
   if(t<S[12]){tx('道路工事 一式',CX,360,72,K,{sw:0});tx('50億円 × 38万4400km',CX,455,54,'#6b645a',{sw:0});
    const a=s.slice(0,Math.ceil(n/20*s.length)),L3=[a.slice(0,6),a.slice(6,14),a.slice(14)];L3.forEach((q,i)=>tx(q,935,580+i*132,116,i==0?R:K,{sw:0,al:'right',f:DG}));
    if(hit)at(on(t,11)?395:620,1085,(on(t,11)?.74:1)*back(pr(t,TM.total2,TM.total2+.25)),()=>{box(-345,-80,690,160,26,R,K,10);tx('約1900兆円',0,4,104,YE,{f:DG})})}
   else if(t<S[13]){tx('国の予算（1年）約122兆円',CX,350,58,K,{sw:0});for(let i=0;i<16;i++)at(190+(i%4)*233,490+(i/4|0)*165,back(pr(t,S[12]+.1+i*.09,S[12]+.25+i*.09)),()=>{for(let j=0;j<4;j++)box(-88+j*3,30-j*26,176,28,10,j%2?'#ffe08a':YE,K,6);tx((i+1)+'年分',0,-28-28,44,K,{sw:10,st:'#fffdf6'})})}
   else{tx('合計',CX,360,72,K,{sw:0});tx('約1900兆円',CX,480,130,R,{sw:0,f:DG})}c.restore();
   if(on(t,11))cust(870,PY-200,.74,'wow',{up:.9,talk:talk(t,'client')});if(on(t,13))cust(CX,PY-272,1.05,t<S[13]+.9?'flat':'wow',{arm:t>=S[13]+.9?1:0,talk:talk(t,'client')});
   c.fillStyle='#ffc94a';c.fillRect(-60,PY,W+120,H);box(25,PY-10,1030,74,20,'#4a5568',K,9);box(60,PY+4,960,18,9,K,K,0)})}
 header();if(t<TM.print)clerkIn(t,142,1120);else if(t>=S[10])clerkIn(t,142,1130);dots(t,TM.cliff+.7,S[9],430,330);pop2(t,'ガガガガガ！',TM.print+.2,S[10]-.1,CX,1130,110,{col:RE});
 if(t>=S[5]&&t<S[7])foot('※靴1万円、おにぎり150円、1泊8000円として計算');if(t>=S[9]&&t<S[11])foot('※高速道路をつくる費用の目安で計算');if(on(t,12))foot('※2026年度の一般会計予算と比較')},()=>[[TM.cliff+.6,S[9]],[TM.print+.1,S[10]]]);
