// 第12号「80億人で じゃんけん」の部品
window.MATX='earth earthN donB nekoT nekoU nekoY toiB tentB plnG stad hall skyd skye dawn starN wood fuji'.split(' ');
const EPNO='第12号',SK={};
const SHM='o2 o4 a2 a7 a8 a13 b4 b4c b8 b9 c7 c14 c17 d3 d9 d10 d12 e8 e12 f7 f12 f15 g4 g9 h2 h7 h8a h13 h15 h18 h20 j15 k7 m2 m4';
const Z=k=>t2x-s_(k),kuro=(t,x=1560,y=300,k=.5)=>{const i=S.findIndex((s,n)=>t>=s&&t<E[n]);if(i>=0&&LN[i][0]=='clerk'&&t>=TM['v'+i]-.12)clerkS(x,y-(1-back(pr(t,TM['v'+i]-.12,TM['v'+i]+.12)))*520,k)};
const cardN=(x,y,k,s,o={})=>at(x,y,k,()=>{c.save();sh(16,9,.45);c.fillStyle=o.bg||WH;const z=o.z||110;c.font=`400 ${z}px ${DG}`;const w=c.measureText(s).width+90;c.fillRect(-w/2,-z*.75,w,z*1.5);c.restore();big_(s,0,4,z,o.col||INK)},o.r??-.02);
const paper=(f,col,w=16)=>{c.save();sh(16,9,.4);c.beginPath();f();c.lineWidth=w;c.lineJoin=c.lineCap='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#faf7ee';c.fill();c.restore();c.beginPath();f();c.fillStyle=col;c.fill()};
const disc=(x,y,r,col,w=12)=>paper(()=>c.arc(x,y,r,0,7),col,w);
const star4=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?r*.3:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()};
// 手。s: 1 グー 2 チョキ 3 パー。原点は手首、上むき、高さは約150
function te(g,x,y,k,s,r=0,o={}){g.save();g.translate(x,y);g.rotate(r);g.scale(o.fl?-k:k,k);g.lineCap=g.lineJoin='round';const sk=o.sk||'#f4cfa9',dk=o.dk||'#d79f72',F=s==3?[[-34,-78,-52,-142,22],[-11,-86,-17,-164,23],[13,-84,19,-160,23],[35,-74,53,-132,21]]:s==2?[[-15,-80,-36,-168,24],[13,-80,30,-170,24]]:[];
 const shp=q=>{const L=(a,b,x2,y2,w)=>{g.beginPath();g.moveTo(a,b);g.lineTo(x2,y2);g.lineWidth=w+(q?18:0);g.strokeStyle=q?'#faf7ee':sk;g.stroke()};L(0,34,0,-10,44);for(const f of F)L(...f);if(s==3)L(34,-22,74,-66,24);g.beginPath();g.roundRect(-46,-92,92,88,32);if(q){g.lineWidth=18;g.strokeStyle='#faf7ee';g.stroke()}g.fillStyle=q?'#faf7ee':sk;g.fill()};
 g.save();if(o.sh!==0){g.shadowColor='rgba(8,8,20,.4)';g.shadowBlur=14;g.shadowOffsetY=8}shp(1);g.restore();shp(0);g.strokeStyle=dk;g.lineWidth=5;const l=(a,b,c1,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c1,d);g.stroke()};
 if(s==1){for(const e of[-22,0,22])l(e,-86,e,-52);g.beginPath();g.moveTo(-40,-46);g.quadraticCurveTo(0,-34,34,-46);g.stroke()}
 if(s==2){l(0,-78,0,-96);for(const e of[12,30])l(e,-52,e-2,-30);g.beginPath();g.moveTo(-36,-46);g.quadraticCurveTo(-6,-20,22,-42);g.stroke()}
 if(s==3){g.beginPath();g.moveTo(26,-14);g.quadraticCurveTo(-4,-40,-34,-46);g.stroke()}g.restore()}
const TE=(x,y,k,s,r=0,o={})=>te(c,x,y,k,s,r,o);
const lose=s=>[0,2,3,1][s];   // s が勝つ相手の手
// 町の人。原点は足もと、身長は約300
const SKN=['#f6d5b2','#eec096','#c98f62','#8f5d3d','#fbe0c6','#dca577'],HRC=['#2b2430','#5a3a24','#1d1a20','#a8703a','#d9b25a','#3b3b46'],CLO=['#c94f3a','#2f7f86','#46598f','#8a9a2c','#d9782e','#7a4f8f','#3a8f5a','#b8456f','#5a7fb5','#d8b23a','#5b5f6b','#e08a9a'];
function hitoP(g,id,o={}){const H=n=>hash(id*13.7+n),sk=o.sk||SKN[Math.floor(H(1)*6)],hr=o.hr||HRC[Math.floor(H(2)*6)],cl_=o.col||CLO[Math.floor(H(3)*12)],st=o.hs??Math.floor(H(4)*5),pt=['#33415f','#5b4a3c','#3c3f4a','#6b7280'][Math.floor(H(5)*4)],si=o.sit,by=si?62:0,h=o.h||0;
 const shp=q=>{const P=(f,col)=>{g.beginPath();f();if(q){g.lineWidth=16;g.lineJoin='round';g.strokeStyle='#faf7ee';g.stroke();g.fillStyle='#faf7ee'}else g.fillStyle=col;g.fill()},Ln=(P2,w,col)=>{g.beginPath();P2.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineCap=g.lineJoin='round';g.lineWidth=w+(q?16:0);g.strokeStyle=q?'#faf7ee':col;g.stroke()};
  if(si)for(const e of[-1,1]){Ln([[e*20,-34],[e*58,-22]],34,pt)}else for(const e of[-1,1]){const w=(o.wk||0)*e;Ln([[e*18,-92],[e*18+w*70,-14]],32,pt);P(()=>g.ellipse(e*20+w*76,-7,22,11,0,0,7),'#fff')}
  if(!h)Ln([[52,-168+by],[si?78:66,-96+by]],24,cl_);else Ln([[50,-166+by],[86,-214+by],[84,-262+by]],24,cl_);Ln([[-52,-168+by],[-(si?78:66),-96+by]],24,cl_);
  if(o.cape)P(()=>{g.moveTo(-50,-186+by);g.lineTo(50,-186+by);g.lineTo(92,-40+by);g.lineTo(-92,-40+by);g.closePath()},'#b3263a');
  P(()=>{g.moveTo(-44,-188+by);g.quadraticCurveTo(0,-204+by,44,-188+by);g.lineTo(58,-84+by);g.quadraticCurveTo(0,-70+by,-58,-84+by);g.closePath()},cl_);
  if(st==1||st==3)P(()=>g.roundRect(-62,-290+by,124,st==3?120:86,40),hr);P(()=>g.ellipse(0,-236+by,52,50,0,0,7),sk);
  if(o.hat!='helm'&&st<5)P(()=>{g.moveTo(-55,-238+by);g.quadraticCurveTo(-58,-296+by,0,-296+by);g.quadraticCurveTo(58,-296+by,55,-238+by);if(st==0)g.quadraticCurveTo(30,-268+by,-10,-262+by);else if(st==2)g.quadraticCurveTo(0,-280+by,-30,-258+by);else if(st==4)g.quadraticCurveTo(0,-262+by,-20,-270+by);else g.quadraticCurveTo(0,-268+by,-20,-262+by);g.closePath()},hr);
  if(st==4&&!o.hat)P(()=>g.arc(0,-306+by,20,0,7),hr);
  const t_=o.hat;if(t_=='chef')P(()=>{g.moveTo(-44,-276+by);g.lineTo(-50,-330+by);g.arc(-30,-346+by,28,2.6,5.2);g.arc(4,-362+by,30,3.6,6);g.arc(34,-342+by,26,4.6,7.6);g.lineTo(44,-276+by);g.closePath()},'#fff');
  if(t_=='crown')P(()=>{g.moveTo(-46,-274+by);g.lineTo(-54,-340+by);g.lineTo(-24,-306+by);g.lineTo(0,-352+by);g.lineTo(24,-306+by);g.lineTo(54,-340+by);g.lineTo(46,-274+by);g.closePath()},'#f2c230');
  if(t_=='straw'){P(()=>g.ellipse(0,-272+by,92,18,0,0,7),'#e2c277');P(()=>g.roundRect(-44,-322+by,88,52,22),'#e2c277')}
  if(t_=='mage')P(()=>g.ellipse(0,-306+by,18,14,0,0,7),'#1d1a20');
  if(t_=='bonnet'){g.save();P(()=>{g.moveTo(-60,-214+by);g.quadraticCurveTo(-72,-304+by,0,-302+by);g.quadraticCurveTo(72,-304+by,60,-214+by);g.quadraticCurveTo(40,-276+by,0,-272+by);g.quadraticCurveTo(-40,-276+by,-60,-214+by)},'#ffd9e2');g.restore()}
  if(t_=='ninja'){P(()=>{g.ellipse(0,-238+by,56,56,0,0,7)},'#2a2f45');if(!q){g.beginPath();g.roundRect(-44,-254+by,88,30,14);g.fillStyle=sk;g.fill()}}
  if(t_=='cap')P(()=>{g.moveTo(-54,-262+by);g.quadraticCurveTo(-50,-312+by,0,-312+by);g.quadraticCurveTo(50,-312+by,54,-262+by);g.lineTo(88,-252+by);g.lineTo(84,-264+by);g.closePath()},'#2f7f86');
  if(o.hige)P(()=>{g.moveTo(-40,-216+by);g.quadraticCurveTo(0,-226+by,40,-216+by);g.quadraticCurveTo(30,-160+by,0,-150+by);g.quadraticCurveTo(-30,-160+by,-40,-216+by)},'#f2efe8');
  if(t_=='helm'&&!q){g.beginPath();g.arc(0,-238+by,72,0,7);g.fillStyle='rgba(190,220,255,.28)';g.fill();g.lineWidth=10;g.strokeStyle='#dfe6f0';g.stroke()}else if(t_=='helm')P(()=>g.arc(0,-238+by,72,0,7),'')};
 g.save();if(o.sd!==0){g.shadowColor='rgba(8,8,20,.38)';g.shadowBlur=o.sb||12;g.shadowOffsetY=6}shp(1);g.restore();shp(0);
 const Y=-236+by,m=o.m||'ok';g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=5;g.lineCap='round';for(const e of[-1,1]){g.beginPath();if(m=='sad'||m=='flat'){g.moveTo(e*19-8,Y);g.lineTo(e*19+8,Y);g.stroke()}else{g.ellipse(e*19,Y,m=='wow'?7:6,m=='wow'?10:8,0,0,7);g.fill()}}
 g.fillStyle='rgba(235,110,90,.35)';for(const e of[-34,34]){g.beginPath();g.ellipse(e,Y+17,10,6,0,0,7);g.fill()}
 if(o.hat!='ninja'){g.beginPath();if(o.tk){g.fillStyle='#a5322b';g.ellipse(0,Y+27,10,6+7*Math.abs(Math.sin(t2*11)),0,0,7);g.fill()}else if(m=='wow'){g.fillStyle='#a5322b';g.ellipse(0,Y+26,8,10,0,0,7);g.fill()}else if(m=='sad'){g.moveTo(-9,Y+29);g.quadraticCurveTo(0,Y+21,9,Y+29);g.stroke()}else{g.moveTo(-10,Y+22);g.quadraticCurveTo(0,Y+31,10,Y+22);g.stroke()}}
 if(h&&h<4)te(g,84,-262+by,.52,h,.04,{sk,dk:'rgba(110,60,30,.45)',sh:0});if(h==4){g.fillStyle=sk;g.beginPath();g.arc(84,-268+by,15,0,7);g.fill()}}
const SPC={};
function hitoS(x,y,k,id,o={}){id=Math.floor(id)%28;const lo=k<.24,key=[id,o.h||0,o.sit?1:0,o.m||'ok',lo].join();let i=SPC[key];if(!i){i=SPC[key]=document.createElement('canvas');const q=lo?.3:1.05;i.width=300*q;i.height=430*q;const g=i.getContext('2d');g.scale(q,q);g.translate(140,408);hitoP(g,id,{...o,sb:lo?2:10});i.q=q}
 c.drawImage(i,x-140*k,y-408*k,300*k,430*k)}
const hitoL=(x,y,k,id,o={})=>at(x,y,k,()=>hitoP(c,id,o),(o.lean||0)+jit(id+9000,.012));
const OJI={hs:5,hige:1,col:'#5b6b4f',sk:'#f6d5b2',hat:0};
const AITE=[[3,{hat:'bonnet',col:'#ffd9e2',k:.62,hs:5}],[5,{hat:'chef',col:'#fff'}],[7,{hat:'crown',cape:1,col:'#6a3f8f',hige:1,hs:5}],[9,{hat:'helm',col:'#e9edf3',hs:0}],[11,{hat:'ninja',col:'#2a2f45',hs:5}],[13,{hat:'mage',col:'#46598f',hs:2,hr:'#1d1a20',k:1.12}],[15,{hat:'straw',col:'#5a7fb5',hs:1}],[17,{hat:'cap',col:'#c94f3a',hs:3}],[19,{hs:4}],[21,{hs:3}],[23,{hs:1}],[25,{hs:0}]];
const aite=(i,x,y,k,o={})=>{const[a,b]=AITE[i%12];hitoL(x,y,k*(b.k||1),a,{...b,...o})};
// ふたご
const futago=(t,x,y,k,o={})=>{const h=o.h??[1,2,3,2,1,3][Math.floor(t*1.25)%6],b=Math.abs(Math.sin(t*3.93))*10;for(const e of[-1,1])at(x+e*118*k,y-(o.still?0:b)*k,k,()=>{c.scale(-e,1);hitoP(c,4,{h,hs:4,hr:'#5a3a24',col:'#e08a9a',sk:'#f6d5b2',tk:talk('twin'),sit:o.sit})},jit(77+e,.01))};
// 空と地面。s: d 昼 e 夕方 n 夜 m 朝
const TIN={d:null,e:['#ffb27a',.55],n:['#39457f',.86],m:['#ffd2c0',.42]};
function hira(t,o={}){const s=o.s||'d',hy=o.hy??430,I={d:'skyd',e:'skye',n:'starN',m:'dawn'}[s];c.drawImage(IM[I],-200-(o.x||0)*.01%120,-60,2500,hy+(s=='d'?230:s=='e'?120:180));if(s=='m')glow(1450,hy,900,.75,'255,190,120');if(s=='n'){glow(960,hy+40,1500,.22,'120,140,230');if(o.tsuki!==0)moonD(1560,170,66)}
 const G=(dx,f)=>{c.save();c.translate(dx,hy-6);if(f){c.translate(2200,0);c.scale(-1,1)}c.drawImage(IM.plnG,0,0,2201,1080-hy+60);c.restore()};c.save();sh(20,-6,.3);c.fillStyle='#b09a6c';c.fillRect(-900,hy,W+1800,900);c.restore();const u=(((o.x||0)%4400)+4400)%4400;for(const e of[-1,0,1,2]){const X=e*2200-u;if(X<2400&&X>-2500)G(X,e&1)}
 {const g=c.createLinearGradient(0,hy-6,0,hy+170),q={d:'225,232,232',e:'255,176,120',n:'60,74,140',m:'255,214,190'}[s];g.addColorStop(0,`rgba(${q},.75)`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(-900,hy-6,W+1800,180)}
 if(TIN[s]){c.save();c.globalCompositeOperation='multiply';c.globalAlpha*=TIN[s][1];c.fillStyle=TIN[s][0];c.fillRect(-900,hy-6,W+1800,1200);c.restore()}}
// 人の海。d: のこっている割合、sit(i,x,j) up(i,x,j) → 手 0〜3
function mure(t,o={}){const R=o.rows||14,hy=o.hy??430,by=o.by??935;for(let j=0;j<R;j++){const q=j/(R-1),k=(.045+.80*q**1.75)*(o.k||1),y=mix(hy+10,by,q**1.95),s=148*k*(o.sp||1),n=Math.ceil(2300/s);
  for(let i=0;i<n;i++){const id=j*997+i;if(o.d!==undefined&&hash(id*3.1)>=o.d)continue;let x=(i-(n-1)/2)*s+(j%2?s/2:0)+(hash(id)-.5)*s*.35+960;if(o.x){const sp=n*s;x=(((x-o.x*k+190)%sp)+sp)%sp-190}if(x<-150||x>W+150)continue;if(o.hole&&y>o.hole[2]&&x>o.hole[0]&&x<o.hole[1])continue;
   const si=o.sit?o.sit(id,x,j):0,h=si?0:o.up?o.up(id,x,j):0,b=si?0:Math.abs(Math.sin(t2*(o.v||3)+id))*(o.b??5)*k;hitoS(x,y-b,k,hash(id*2.3+.7)*28,{sit:si,h,m:si?'sad':h?'wow':'ok'})}
  if(o.mid&&j==(o.mj??R-3))o.mid()}if(o.haze!==0){const g=c.createLinearGradient(0,hy,0,hy+120);g.addColorStop(0,'rgba(225,232,232,.55)');g.addColorStop(1,'rgba(225,232,232,0)');c.fillStyle=g;c.fillRect(0,hy-30,W,150)}}
// のこりの人数の札
const nin=n=>n>=1e8?(n>=1e9?Math.round(n/1e8):(n/1e8).toFixed(1).replace('.0',''))+'億人':n>=1e4?(n<1e5?(n/1e4).toFixed(1).replace('.0',''):Math.round(n/1e4))+'万人':Math.round(n)+'人';
const NK=n=>[8e9,4e9,2e9,1e9,5e8,2.5e8,1.3e8,6.3e7,3.1e7,1.6e7,7.8e6,3.9e6,2e6,1e6,5e5,2.4e5,1.2e5,6.1e4,3.1e4,1.5e4,7600,3800,1900,950,500,250,120,60,30,15,8,4,2,1][n];
const noko=(t,n,o={})=>at(330,112,1,()=>{const s=typeof n=='string'?n:nin(NK(n));c.save();sh(14,8,.45);c.fillStyle=WH;c.fillRect(-250,-60,600,120);c.restore();c.fillStyle='#2f7f86';c.fillRect(-250,-60,206,120);big_('のこり',-147,2,52,'#fff');let z=78;c.font=`400 ${z}px ${DG}`;z=Math.min(z,z*350/c.measureText(s).width);tx(s,332,4,z,INK,{f:DG,al:'right'});if(o.w)note(o.w+'回 勝った',-60,112,56,{r:-.02,tape:0,bg:'#ffe58a'})},-.02);
// もしも＋手
const ate=(x,y,k,s,d={},o={})=>{doll(x,y,k,{aL:.35,aR:2.75,...d});const[a,b]=handR(x,y,k,d.aR??2.75);TE(a,b+18*k,.62*k,s,.12,o)};
// ドーナツ。m: とけぐあい 0〜1
function dona(x,y,k,o={}){at(x,y,k,()=>{const i=IM.donB;c.save();sh(18,10,.45);c.drawImage(i,-190,-173,380,346);c.restore();c.save();const m=o.m||0,p=()=>{c.beginPath();for(let a=0;a<=48;a++){const q=a/48*P2,w=.80+.05*Math.sin(q*7)+.03*Math.sin(q*11+1),dy=(Math.sin(q)>.1?1:0)*m*(40+70*Math.max(0,Math.sin(q*5+1)));c.lineTo(Math.cos(q)*180*w,-12+Math.sin(q)*158*w+dy)}c.closePath();for(let a=0;a<=30;a++){const q=-a/30*P2;const X=12+Math.cos(q)*62,Y=-18+Math.sin(q)*56;a?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath()};p();c.fillStyle='#4a2a1c';c.fill();c.clip();c.lineCap='round';c.strokeStyle='rgba(255,235,220,.30)';c.lineWidth=16;c.beginPath();c.arc(0,-14,122,3.5,4.9);c.stroke();for(let n=0;n<34;n++){const q=hash(n)*P2,R=84+hash(n+50)*44,X=Math.cos(q)*R,Y=-14+Math.sin(q)*R*.88+m*12;c.save();c.translate(X,Y);c.rotate(hash(n+9)*3);c.strokeStyle=['#ff9fb6','#ffe27a','#9fe0c8','#fff','#a9c4ff'][n%5];c.lineWidth=8;c.beginPath();c.moveTo(-8,0);c.lineTo(8,0);c.stroke();c.restore()}c.restore()},o.r||0)}
const hanD=(x,y,k,e,o={})=>at(x,y,k,()=>{c.save();c.beginPath();const P=[];for(let i=0;i<=8;i++)P.push([(i%2?7:-7),-230+i*58]);c.moveTo(P[0][0],P[0][1]);for(const p of P)c.lineTo(...p);c.lineTo(e*320,234);c.lineTo(e*320,-230);c.closePath();c.clip();dona(0,0,1);c.restore()},o.r||0);
const hako=(x,y,k,f)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-300,-150);c.lineTo(-250,-330);c.lineTo(250,-330);c.lineTo(300,-150);c.closePath()},'#f3b8c4');c.fillStyle='#fff';c.font=`400 60px ${DG}`;big_('ドーナツ',0,-286,58,'#fff');paper(()=>c.rect(-300,-150,600,150),'#c98a98');if(f)f();paper(()=>c.rect(-300,-50,600,110),'#f3b8c4')});
// 相談室のつくえ
function tukue(t,f,o={}){pic('hall',0,0,1);mul('#fff0d8',.35);if(f)f();c.save();sh(24,-8,.4);c.fillStyle='#8a5a34';c.fillRect(-60,o.y||800,2040,400);c.drawImage(IM.wood,-60,o.y||800,2040,500);c.restore();c.fillStyle='rgba(50,22,6,.28)';c.fillRect(-60,o.y||800,2040,14);if(o.f)o.f()}
// ネコの うで（前足）。u: 0 グー 1 パー
function ude(x,y,k,u,r=0,L=330){at(x,y,k,()=>{const T=(X,Y,R)=>c.arc(X,Y,R,0,7),q=u,fg='#a08a68';paper(()=>{c.moveTo(-62,L);c.lineTo(-56,20);c.quadraticCurveTo(0,-20,56,20);c.lineTo(62,L);c.closePath()},fg,18);c.save();c.beginPath();c.rect(-64,40,128,L-30);c.clip();c.strokeStyle='#4a3b2a';c.lineWidth=17;for(let i=0;i<(L-50)/56;i++){c.beginPath();c.moveTo(-70,90+i*56);c.quadraticCurveTo(0,64+i*56,70,92+i*56);c.stroke()}c.restore();
 const toe=[[-66,-46],[-24,-86],[24,-86],[66,-46]];paper(()=>{T(0,-6,80);for(const[X,Y]of toe){c.moveTo(X*(.62+q*.62)+34,Y*(.55+q*.75));T(X*(.62+q*.62),Y*(.55+q*.75),30+q*6)}},'#cdb893',18);
 if(q>.5){c.fillStyle='#f0a0a4';c.beginPath();c.moveTo(-40,22);c.quadraticCurveTo(-44,-22,0,-30);c.quadraticCurveTo(44,-22,40,22);c.quadraticCurveTo(0,40,-40,22);c.fill();for(const[X,Y]of toe){c.beginPath();c.ellipse(X*1.2,Y*1.26,15,19,X*.006,0,7);c.fill()}}else{c.strokeStyle='#7d6a4c';c.lineWidth=6;for(const e of[-24,0,24]){c.beginPath();c.moveTo(e,-62);c.lineTo(e,-30);c.stroke()}}},r+jit(8800,.015))}
// 丸い ざぶとん（だ円＋厚み）
const zabu=(a,b,h=26)=>{paper(()=>{c.ellipse(0,0,a,b,0,0,Math.PI);c.lineTo(-a,-h);c.ellipse(0,-h,a,b,0,Math.PI,P2);c.closePath()},'#8f1b2d');c.fillStyle='#c22f45';c.beginPath();c.ellipse(0,-h,a-4,b-3,0,0,P2);c.fill();c.strokeStyle='rgba(255,220,210,.35)';c.lineWidth=5;c.setLineDash([18,14]);c.beginPath();c.ellipse(0,-h,a-26,b-15,0,0,P2);c.stroke();c.setLineDash([])};
// 前足を 上げるときは 写真の 左前足を 消した版（nekoU）を使い、紙の腕は 肩から 出して 体の うしろに 入れる
const nekoA=(t,x,y,k,u,o={})=>{at(x,y,k,()=>{shd(0,40,640,.4);at(0,0,1,()=>zabu(320,58));if(u>=0){const r=-.8+(o.uy||0)*.008+(o.r||0),R=205;ude(-100+Math.sin(r)*R,-245-Math.cos(r)*R,.78,u,r,330)}spr(u>=0?'nekoU':'nekoT',0,20,490,{id:881,fl:o.fl})})};
const NR=-.46;
const neruN=(t,x,y,k)=>at(x,y,k,()=>{shd(0,70,900,.4);at(0,-60,1,()=>zabu(430,130,30));spr("nekoY",10,34,665,{id:882,r:NR+Math.sin(t*1.6)*.008});for(let i=0;i<3;i++){const w=(t*.45+i/3)%1;fade(Math.sin(w*3.14),()=>big_('Z',-250-w*80,-330-w*150,54+w*50,'#fff',{r:.06}))}});
// 上から見た人の点。n: のこりの数
const ten=(n,N=4096,o={})=>{const a=[];for(let i=0;i<N&&a.length<n;i++){const j=(i*1597+331)%4096;a.push([hash(j)*1500+210,hash(j+4100)*760+70,j])}return a};
const onigiri=(x,y,k,r=0)=>at(x,y,k,()=>{paper(()=>{c.moveTo(0,-90);c.quadraticCurveTo(22,-90,34,-64);c.lineTo(94,50);c.quadraticCurveTo(100,80,66,82);c.lineTo(-66,82);c.quadraticCurveTo(-100,80,-94,50);c.lineTo(-34,-64);c.quadraticCurveTo(-22,-90,0,-90)},'#fffdf6',16);c.fillStyle='#20302a';c.fillRect(-34,16,68,68)},r);
const katya=(x,y,k,s='かち')=>cardN(x,y,k,s,{z:120,col:RE,r:-.08});
// 東京都の島をのぞいた形（おおよそ）
const TKY=[[138.94,35.86],[139.02,35.9],[139.16,35.85],[139.3,35.80],[139.41,35.765],[139.55,35.785],[139.68,35.795],[139.8,35.815],[139.88,35.795],[139.91,35.74],[139.89,35.66],[139.84,35.62],[139.77,35.61],[139.79,35.55],[139.74,35.53],[139.68,35.57],[139.61,35.6],[139.55,35.635],[139.48,35.62],[139.47,35.54],[139.4,35.57],[139.36,35.61],[139.25,35.63],[139.13,35.67],[139.03,35.72],[139.01,35.78]].map(([a,b])=>[(a-139.42)*1330,-(b-35.70)*1640]);

// 地球の 東京を さす 赤いピン（先が 東京）。earth.webp は 日本が 正面
function pinJ(x,y,R,h){const r=h*.3;at(x+R*.021,y-R*.163,1,()=>{c.save();sh(8,4,.5);c.fillStyle=RE;c.strokeStyle='#fff';c.lineWidth=h*.06;c.lineJoin='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-r*.25,-h*.4,-r*.86,-h+r*1.5);c.arc(0,-h+r,r,Math.PI*.83,Math.PI*2.17);c.quadraticCurveTo(r*.25,-h*.4,0,0);c.closePath();c.stroke();c.fill();c.restore();c.fillStyle='#fff';c.beginPath();c.arc(0,-h+r,r*.4,0,7);c.fill()})}
