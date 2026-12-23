// No.013「影がついてくる」 地球の本影の長さ ≒ 地球の半径6371km × 1億4960万km ÷ (69万6000km − 6371km) ≒ 138万km。全方向から光が来ると影ができず、でこぼこが見えない（ホワイトアウトと同じしくみ）
function shade(x,s,k,ph){fade(k,()=>{c.save();c.translate(x,FLR+4);c.transform(s,0,.9*s,-.42*s,0,0);c.fillStyle=c.strokeStyle='rgba(8,48,28,.55)';c.lineCap='round';c.lineWidth=30;c.beginPath();c.moveTo(-24,85);c.lineTo(-24+ph*30,0);c.moveTo(24,85);c.lineTo(24-ph*30,0);c.moveTo(-45,205);c.lineTo(-70,140);c.moveTo(45,205);c.lineTo(70,140);c.stroke();c.beginPath();c.roundRect(-58,75,116,180,40);c.fill();c.beginPath();c.arc(0,320,72,0,7);c.fill();c.restore()})}
const STEP=[[745,60],[330,48]];
play(t=>{const nk=eio(pr(t,TM.night+.1,TM.night+.9)),w=eio(pr(t,TM.all+.15,TM.all+1.1)),dia=t>=S[4]&&t<S[5];
 const bump=[TM.trip,S[10],TM.t3],kk=Math.max(...bump.map(b=>shake(t,b,.35,20)));
 quake(t,kk,()=>{sky(200);cloud(230,560,.6,.85);sunF(850,520,95,'ok',t);grass();
  if(nk>0)fade(nk*(1-w),()=>{night();c.fillStyle='#1d4a3c';c.fillRect(0,FLR,W,H);c.fillStyle='#163a30';c.fillRect(0,FLR,W,22)});
  if(w>0){fade(w,()=>{c.fillStyle='#f4f8fb';c.fillRect(-50,200,W+100,H)});const a=pr(t,TM.all+.1,TM.all+.4)*(1-pr(t,S[7]+.5,S[7]+1));fade(a,()=>{for(let i=0;i<12;i++){const q=i*Math.PI/6+.26,u=(t*1.3+i*.13)%1;arrow(CX+Math.cos(q)*(640-u*110),960+Math.sin(q)*(640-u*110),CX+Math.cos(q)*(470-u*110),960+Math.sin(q)*(470-u*110),'#ffc21a',16)}})}
  // 客の位置
  let x=540,wk=null,rot=0,dy=0,m='flat',up=0;
  if(t<TM.night){const q=(t-S[2])*1.7,v=Math.cos(q);x=540+Math.sin(q)*170;wk={d:Math.sign(v)*(x-540)+2000,dir:Math.sign(v)||1,k:Math.min(1,Math.abs(v)*3),st:1.15};m='angry'}else if(t<S[3])m='wow';else if(t<S[6])m=t<S[5]?'flat':'angry';else if(t<S[7])m=w>.6?'ok':'flat';
  else{const g0=trav(t,TM.walk-.1,TM.trip,540,670);x=g0.x;wk=g0.wk;m='ok';up=t<TM.walk-.1?.9:0;
   if(t>=TM.trip){m=t<TM.step?'wow':'flat';rot=t<TM.step+.1?.45*back(pr(t,TM.trip,TM.trip+.15)):.45*(1-pr(t,TM.step+.1,TM.step+.4));dy=rot*40}
   if(t>=S[9]-.0){if(t>=S[10]-.5){const g1=trav(t,S[10]-.6,S[10],670,400,{run:1});x=g1.x;wk=g1.wk;m='wow';rot=t<S[10]?0:-.45*back(pr(t,S[10],S[10]+.15))*(1-pr(t,S[10]+.35,S[10]+.5));}
    if(t>=TM.t2){const g2=trav(t,TM.t2,TM.t3,400,670,{run:1});x=g2.x;wk=g2.wk;rot=t<TM.t3?0:.6*back(pr(t,TM.t3,TM.t3+.15))*(1-pr(t,TM.kae-.2,TM.kae));m='wow'}if(t>=TM.kae){m='angry';up=.8+.15*Math.sin(t*14)}}}
  if(!dia){if(t<TM.night+1)shade(x,1.05,1-nk,wk?Math.sin(wk.d/27):0);
   if(t>=S[9]&&t<S[10]-.5)fade(pr(t,S[9]+.3,S[9]+.7),()=>{c.save();c.strokeStyle='#9db4c8';c.lineWidth=8;c.setLineDash([22,18]);for(const[a,h]of STEP){c.beginPath();c.moveTo(a-70,FLR+6);c.lineTo(a-40,FLR+6-h);c.lineTo(a+60,FLR+6-h);c.lineTo(a+90,FLR+6);c.stroke()}c.restore();tx('↑見えないでこぼこ',CX,FLR+62,46,'#6f8ba3',{sw:0})});
   cust(x,FLR-272+dy,1.08,m,{up,wk,rot,talk:talk(t,'client')})}});
 if(dia){night();const k=t>=TM.len?1:.0,L=mix(300,740,eio(pr(t,TM.len-.1,TM.len+.8)));c.fillStyle='rgba(255,214,60,.20)';c.beginPath();c.moveTo(0,420);c.lineTo(1080,560);c.lineTo(1080,960);c.lineTo(0,1080);c.fill();sunF(-10,755,230,'ok',t);
  c.fillStyle='#05081c';c.strokeStyle='#8ea2e6';c.lineWidth=5;c.setLineDash([16,14]);c.beginPath();c.moveTo(430,640);c.lineTo(430+L*.86,755);c.lineTo(430,870);c.closePath();c.fill();c.stroke();c.setLineDash([]);globeF(430,755,116,t*.3);cust(568,745,.2,'flat',{rot:Math.PI/2});tx('夜',650,755,70,WH);
  if(k){arrow(560,940,430+L*.86,940,YE,10);arrow(700,940,430,940,YE,10);tx('約138万km',730,1010,72,YE);tx('※大きさと距離の比率は、実際と違います',CX,1560,38,WH,{sw:9})}}
 header();pop2(t,'いたっ！',TM.trip,TM.step,CX,600,140,{col:RE});pop2(t,'いたっ！',S[10],TM.t2,400,600,120,{col:RE});pop2(t,'いたたたっ！',TM.t3,TM.kae,CX,600,130,{col:RE});
 if(t>=TM.all&&t<S[7])tag('全方向から ライト',CX,330,back(pr(t,TM.all,TM.all+.2)),YE);
 clerkIn(t,150,1130)},()=>[[TM.night+.6,S[3]],[TM.all+.8,S[7]],[TM.trip-1,TM.step-.05]]);
