// No.003「月をもう1個くれ」
// 潮汐力は距離の3乗に反比例: 半分の距離で 2^3 = 8倍。流体のロッシュ限界 ≒ 2.44R(ρ地球/ρ月)^(1/3) ≒ 1.8万km（地球の中心から）
function moon(x,y,r,face,sx=1,crack=0){c.save();c.translate(x,y);c.scale(sx,1/Math.sqrt(sx));c.lineWidth=Math.max(5,r*.07);c.strokeStyle=INK;c.fillStyle='#ffe08a';c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke();
 c.fillStyle='#e6bd57';for(const[a,b,q]of[[-.45,-.42,.17],[.5,.38,.22],[.32,-.6,.1],[-.55,.42,.11]]){c.beginPath();c.arc(a*r,b*r,q*r,0,7);c.fill()}
 c.strokeStyle=INK;c.fillStyle=INK;c.lineCap='round';c.lineWidth=Math.max(4,r*.06);
 for(const e of[-1,1]){c.beginPath();if(face=='zz'){c.moveTo(e*r*.32,-r*.02);c.lineTo(e*r*.14,-r*.02);c.stroke()}else{c.arc(e*r*.23,-r*.04,r*(face=='wow'?.085:.06),0,7);c.fill()}}
 c.beginPath();if(face=='wow'){c.ellipse(0,r*.27,r*.09,r*.13,0,0,7);c.fill()}else{c.arc(0,r*.12,r*.14,.15*Math.PI,.85*Math.PI);c.stroke()}
 if(crack>0){c.lineWidth=r*.05;c.beginPath();for(const p of[[[-.1,-1],[.08,-.6],[-.06,-.3],[.05,-.15]],[[.95,.1],[.6,.02],[.4,.2]],[[-.9,-.2],[-.6,-.1],[-.45,.15]],[[.1,.98],[-.02,.7],[.12,.5]]]){const n=Math.max(1,Math.ceil(crack*(p.length-1)));c.moveTo(p[0][0]*r,p[0][1]*r);for(let i=1;i<=n&&i<p.length;i++)c.lineTo(p[i][0]*r,p[i][1]*r)}c.stroke()}c.restore()}
function glow(x,y,r,a){const g=c.createRadialGradient(x,y,r*.9,x,y,r*2.6);g.addColorStop(0,`rgba(255,230,150,${a})`);g.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.6,0,7);c.fill()}
// 夜の海辺。sea: 海面の高さ（y座標）、light: 明るさ 0〜1
function beach(t,sea,light,sky2){night();fade(.18*light,()=>{c.fillStyle='#9fc0ff';c.fillRect(0,0,W,H)});if(sky2)sky2();
 const w=(o,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=30)c.lineTo(x,sea+o+Math.sin(x*.012+t*3+o)*16);c.lineTo(W,H);c.fill()};
 w(-34,'#2b78d6');return()=>{w(60,'#1f62b8');w(190,'#174f9a')}}
// 沈んでいる間の泡と、浮上の水しぶき
function bubbles(t){const d=t-TM.beat2;if(d<1.3||d>3.3)return;c.lineWidth=6;c.strokeStyle='#dff1ff';
 if(d<2.55)for(let i=0;i<9;i++){const u=((d*1.1+hash(i))%1),x=CX+(hash(i+3)-.5)*130+Math.sin(d*6+i)*8,y=1270-190*u;c.globalAlpha=Math.min(1,(d-1.3)*4)*(1-u*u);c.beginPath();c.arc(x,y,8+13*hash(i+7),0,7);c.stroke()}
 const s=d-2.5;if(s>0&&s<.75){c.globalAlpha=1-s/.75;c.fillStyle='#bfe3ff';for(let i=0;i<18;i++){const a=-Math.PI*(.12+.76*hash(i+11)),v=480+420*hash(i+13);c.beginPath();c.arc(CX+Math.cos(a)*v*s,1060+Math.sin(a)*v*s+1300*s*s,8+13*hash(i+17),0,7);c.fill()}}c.globalAlpha=1}
function sand(){c.fillStyle=`#c9a86a`;c.strokeStyle=INK;c.lineWidth=9;c.beginPath();c.ellipse(CX,1330,390,150,0,0,7);c.fill();c.stroke()}
function pop(s,x,y,z,a,b,t,col=YE,r=-.05){if(t>=a&&t<b)at(x,y,back(pr(t,a,a+.28)),()=>tx(s,0,0,z,col),r)}
// 宇宙から見た図
const QX=360,QY=790,QR=135,RL=QR*18400/6371; // ロッシュ限界の半径も地球と同じ縮尺
function globe(){glow(QX,QY,QR,.0);c.fillStyle=BL;c.beginPath();c.arc(QX,QY,QR,0,7);c.fill();c.save();c.clip();c.fillStyle='#58c46a';for(const[a,b,p,q,r]of[[-70,-60,62,44,.4],[50,-20,56,72,-.3],[-30,70,70,36,.2],[95,85,40,30,0]]){c.beginPath();c.ellipse(QX+a,QY+b,p,q,r,0,7);c.fill()}c.restore();c.lineWidth=8;c.strokeStyle=INK;c.beginPath();c.arc(QX,QY,QR,0,7);c.stroke()}
const TILT=.3,frag=i=>({a0:(hash(i)-.5)*.32,r:RL*(.84+.32*hash(i+200)),w:.55+.5*hash(i+400),z:7+19*hash(i+600)});
// 破片。u: 0 砕けた直後 → 1 輪になった状態
function frags(t,u,back_){const d=t-TM.brk;for(let i=0;i<170;i++){const f=frag(i),spread=(hash(i+900)-.5)*2*Math.PI*u,a=f.a0+spread+d*f.w*.55,ti=mix(1,TILT,u),burst=(1-u)*Math.min(1,d*2.2);
 const x=QX+Math.cos(a)*mix(RL,f.r,u)+(hash(i+31)-.5)*330*burst,y=QY+Math.sin(a)*mix(RL,f.r,u)*ti+(hash(i+77)-.5)*330*burst;if((Math.sin(a)<0)!=back_)continue;
 c.fillStyle=i%4?'#ffe08a':'#e6bd57';c.strokeStyle=INK;c.lineWidth=3;c.save();c.translate(x,y);c.rotate(i+d*2);const z=f.z*mix(1.25,.75,u);c.beginPath();c.moveTo(-z,-z*.4);c.lineTo(z*.2,-z);c.lineTo(z,z*.1);c.lineTo(z*.1,z*.9);c.closePath();c.fill();c.stroke();c.restore()}}
function dist(km){box(110,246,860,150,36,INK,'#6f83c4',5);tx('2個目の月まで',150,324,44,'#b8c7e6',{sw:0,al:'left'});const m=Math.round(km/1000)/10;tx((m>=10?m.toFixed(0):m.toFixed(1))+'万km',930,323,96,YE,{sw:0,al:'right'})}
// 無言の浮き沈み。0 浮いている → 1 頭まで沈む
function sink(t){const d=t-TM.beat2,k=[[0,0],[.55,.42],[1.05,.02],[1.65,1],[2.5,1],[2.78,-.16],[3.1,0]];if(d<=0||d>=3.1)return 0;for(let i=1;i<k.length;i++)if(d<k[i][0])return mix(k[i-1][1],k[i][1],easeIO(pr(d,k[i-1][0],k[i][0])));return 0}
window.render=t=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 if(t<S[2])intro(t);
 else if(t<S[7]){ // 海辺: 2個目を置く → 近づける → 海が来る
  const on=pr(t,TM.sw-.18,TM.sw),near=out(pr(t,TM.half+.1,TM.half+.8)),surge=out(pr(t,TM.x8,TM.x8+1.3)),k=t>=TM.sw&&t<TM.sw+.3?14*(1-pr(t,TM.sw,TM.sw+.3)):0;
  c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k);
  const r2=mix(88,176,near),sea=mix(1330,1040,surge),x2=mix(790,745,near),y2=mix(500,600,near);
  const front=beach(t,sea,on,()=>{const l=.35+.35*(t>=TM.b2?1:0);glow(270,500,88,l);moon(270,500,88,t>=TM.sw&&t<TM.sw+1||t>=TM.beat2+1.5&&t<TM.beat2+2.6?'wow':'zz');if(on>0){const y=mix(-150,y2,on);glow(x2,y,r2,l);moon(x2,y,r2,t<S[3]||t>=TM.half&&t<TM.pull?'wow':'ok')}});
  sand();const wet=t>=TM.x8+.3,hap=t>=S[4]&&t<S[5]||t>=TM.again||t>=TM.sw&&t<S[4];
  const up=t>=S[4]&&t<S[5]||t>=TM.again||t>=S[6]&&t<TM.beat2?.75+.25*Math.sin(t*16):0;
  client(CX,985+(wet?(1-Math.abs(sink(t)))*Math.sin(t*5)*12-60*surge+345*sink(t):up?-Math.abs(Math.sin(t*8))*22:0),1.05,t>=S[6]&&t<TM.beat2+2.5||wet&&t<S[6]?'wow':'ok',up);
  front();bubbles(t);c.restore();header();
  if(t<S[5]){pop('ドン！',540,420,130,TM.sw,TM.sw+.95,t);pop('明るさ 約2倍',CX,335,104,TM.b2,E[3],t,YE,-.03)}
  else if(t<S[6]){dist(mix(384400,192200,near));pop('引っぱる力 8倍',640,1195,92,TM.x8,E[5],t,YE,-.04)}
  if(t>=TM.beat2+1.75&&t<TM.beat2+2.5)at(CX,930,back(pr(t,TM.beat2+1.75,TM.beat2+1.95)),()=>tx('……',0,0,120,WH,{f:DG}));
  if(t<S[6]&&!(t>=S[4]&&t<S[5]))cl0(t,150,1130,.4,true);
  if(t>=S[5]&&t<S[6])tx('※1個目の月が海を引っぱる力（潮汐力）との比較',CX,1560,36,WH,{sw:9});
 }else if(t<S[8]||t>=S[9]&&t<S[10]){ // 宇宙: 引きのばされて砕ける → 輪
  night();const go=easeIO(pr(t,S[7]+.4,TM.str-.1)),st=pr(t,TM.str,TM.hold),bk=t>=TM.brk,u=t<S[9]?0:easeIO(pr(t,S[9]+.1,TM.ring+.3));
  c.save();c.translate(180*u,0);if(bk&&t<TM.brk+.5){const k=24*(1-pr(t,TM.brk,TM.brk+.5));c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k)}
  if(t<S[9]){c.setLineDash([22,18]);c.lineWidth=6;c.strokeStyle='#ff8a94';c.beginPath();c.arc(QX,QY,RL,-1.35,1.35);c.stroke();c.setLineDash([]);if(!bk)tx('これ以上は危険',QX+RL*.36,QY+RL*1.03,42,'#ffb3ba')}
  if(bk)frags(t,u,true);globe();if(bk)frags(t,u,false);
  else{const x=mix(1220,QX+RL,go),shake=t>=TM.str?6*st:0;moon(x+Math.sin(t*70)*shake,QY+Math.cos(t*63)*shake,88,t>=TM.str?'wow':'ok',1+.5*st*st,st);
   if(t>=TM.str)for(const e of[-1,1]){const l=22+22*st;c.strokeStyle=RE;c.fillStyle=RE;c.lineWidth=14;c.lineCap='round';const a=QX+RL+e*(118+45*st);if(a+e*l>W-20)continue;c.beginPath();c.moveTo(a,QY);c.lineTo(a+e*l,QY);c.stroke();c.beginPath();c.moveTo(a+e*(l+26),QY);c.lineTo(a+e*l,QY-22);c.lineTo(a+e*l,QY+22);c.fill()}}
  c.restore();header();if(t<S[9])dist(mix(192200,18400,go));
  pop('輪、完成。',CX,440,120,TM.ring+.35,E[9],t,YE,-.03);
  tx(t<S[9]?'※距離は地球の中心から。月の大きさはイメージ':'※輪になるまでの時間は省略しています',CX,1560,36,WH,{sw:9});cl0(t,150,1130,.4,true);
 }else if(t<S[11]){ // 地上: 「……あ。」 / 「新しいのちょうだい！」
  const ring=t>=S[10],front=beach(t,1070,.8,()=>{glow(230,480,80,.4);moon(230,480,80,'wow');
   if(ring){c.save();c.lineWidth=5;for(let i=0;i<260;i++){const a=Math.PI*(1.03+.94*hash(i)),r=700+110*hash(i+40),z=4+11*hash(i+90);c.fillStyle=i%4?'#ffe08a':'#e6bd57';c.beginPath();c.arc(CX+Math.cos(a+Math.sin(t*.3)*.01)*r*1.05,1190+Math.sin(a)*r,z,0,7);c.fill()}c.restore()}
   else for(let i=0;i<34;i++){const a=hash(i)*6.28,r=(40+170*hash(i+4))*(1+.12*(t-S[8])),z=9+26*hash(i+8);c.save();c.translate(740+Math.cos(a)*r,570+Math.sin(a)*r);c.rotate(i+t*.6);c.fillStyle=i%4?'#ffe08a':'#e6bd57';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(-z,-z*.4);c.lineTo(z*.2,-z);c.lineTo(z,z*.1);c.lineTo(z*.1,z*.9);c.closePath();c.fill();c.stroke();c.restore()}});
  client(CX,930+Math.sin(t*5)*10,1.15,ring&&t<TM.hush?'ok':ring?'ok':'wow',ring?.75+.25*Math.sin(t*16)*(t<TM.hush?1:0):0);front();header();
 }else outro(t);
 if(t<TM.beat2+1.3||t>=TM.again)sub(t)};
function easeIO(u){return u*u*(3-2*u)}
