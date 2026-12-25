// ロング動画の共通部品その2（第4号から）。各号は KEY（行の名前→絵）、CUT（切りかえ）、HOLD（アイキャッチ）、SK・SHM・NAMES を用意する
let t2x=0;const J=(a,b)=>t2x>=s_(a)&&t2x<(S[TM.id[b||a]+1]??T),pu=(k,d=.4,x=0)=>eio(pr(t2x,s_(k)+x,s_(k)+x+d)),pv=(k,d=.25,x=0)=>back(pr(t2x,v_(k)+x,v_(k)+x+d)),len=k=>pr(t2x,s_(k),E[TM.id[k]]);
const blurD=(px,f)=>{c.save();c.filter=`blur(${px}px)`;f();c.restore()};
const pic=(n,x=0,y=0,z=1)=>{if(z==1&&y<0&&y>-80)z=(1144-y)/1180;c.drawImage(IM[n],-140+x-(z-1)*(z<1.03?1100:0),-50+y,2200*z,1180*z)};
const mul=(col,a=1)=>{c.save();c.globalCompositeOperation='multiply';c.globalAlpha*=a;c.fillStyle=col;c.fillRect(0,0,W,H);c.restore()};
const shd=(x,y,w,a=.35)=>{const g=c.createRadialGradient(0,0,0,0,0,w/2);g.addColorStop(0,`rgba(30,14,4,${a})`);g.addColorStop(1,'rgba(30,14,4,0)');c.save();c.translate(x,y);c.scale(1,.16);c.fillStyle=g;c.beginPath();c.arc(0,0,w/2,0,7);c.fill();c.restore()};
const flat=(n,x,y,w,ky,id=1)=>{const i=IM[n];c.save();c.translate(x,y);c.scale(1,ky);sh(26,26,.4);c.drawImage(i,-w/2,-w*i.height/i.width/2,w,w*i.height/i.width);c.restore()};
function curve(P,w,col){c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)c.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.stroke()}
function panel(x,y,w,h,col,f,r=0){at(x,y,1,()=>{c.save();sh(22,12,.4);c.fillStyle='#faf7ee';c.fillRect(-w/2-12,-h/2-12,w+24,h+24);c.restore();c.save();c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();c.fillStyle=col;c.fillRect(-w/2,-h/2,w,h);f();c.restore()},r)}
function puff(x,y,s,id){at(x,y,1,()=>{c.save();sh(20,12,.28);c.fillStyle='#fdfbf4';c.beginPath();for(const[a,b,q]of[[-1.1,0,.5],[-.45,-.32,.68],[.35,-.24,.6],[1.05,.02,.46],[0,.12,.62]]){c.moveTo(a*s+q*s,b*s);c.arc(a*s,b*s,q*s*(1+.06*hash(id)),0,7)}c.fill();c.restore()},jit(id+70,.01))}
function rim(n,y=905,amp=10){c.save();sh(26,-8,.4);const p=()=>{c.beginPath();c.moveTo(-60,y);for(let i=0;i<=40;i++)c.lineTo(-60+i*52,y+hash(i+17)*amp);c.lineTo(2040,1200);c.lineTo(-60,1200);c.closePath()};p();c.fillStyle='#f3ecdb';c.fill();c.restore();c.save();c.translate(0,9);p();c.clip();c.drawImage(IM[n],-60,y-120,2100,900);c.restore()}
function shout(t,d,f){const i=Math.max(0,S.findIndex((q,n)=>t>=q&&t<E[n])),n=shout.m?.[i]??0,[b,l]=[['kraft',RE],['navy',YE],['#f2b51f','#fff6d8'],['#2f7f86','#fbf0cf']][n];if(b[0]=='#'){c.fillStyle=b;c.fillRect(0,0,W,H)}else bg(b);for(let i=0;i<24;i++){const a=i*.2618+jit(i,.02);pen([[CX+Math.cos(a)*620,520+Math.sin(a)*420],[CX+Math.cos(a)*1150,520+Math.sin(a)*820]],[12,9,20,14][n],l,1,90+i)}cam(CX,540,1,()=>doll(960,[1220,1300,1190,1330][n],[2.35,2.7,2.25,2.9][n]*(1+.03*Math.sin(t*34)*(talk('client')?1:0)),{aL:2.6,aR:2.6,front:1,m:'angry',...d}),[0,-.045,.03,.05][n]);rim(['navy','kraft','navy','cream'][n],912);if(f)f()}
function face(t,n,d={},o={}){if(n[0]=='#'){c.fillStyle=n;c.fillRect(0,0,W,H)}else{const g=IM[n];c.drawImage(g,-60,-40,2040,1160)}if(o.f0)o.f0();if(o.ray)rays(o.ray);const z=(o.z||1)*(1+.02*pr(t,o.a||t,(o.a||t)+2.5));cam(CX,520,z,()=>doll(o.x||960,1533,3,{m:'flat',aL:.2,aR:.2,...d}),o.r||0);if(o.f)o.f();rim(o.rim||'kraft',908)}
function rays(l){for(let i=0;i<24;i++){const a=i*.2618+jit(i,.02);pen([[CX+Math.cos(a)*640,480+Math.sin(a)*430],[CX+Math.cos(a)*1200,480+Math.sin(a)*850]],13,l,1,90+i)}}
const sway=(t,f=2,a=.03)=>Math.sin(t*f)*a;
const wavy=(x0,x1,y,A,L,t=0,v=6)=>{const n=Math.max(12,Math.round((x1-x0)/L*10)),P=[];for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n);P.push([x,y+Math.sin((x/L)*P2-t*v)*A])}return P};
const line=(P,w,col)=>{c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore()};
const steam=(x,y,a,t,id=0)=>{for(let i=0;i<3;i++)fade(a,()=>curve([...Array(6).keys()].map(k=>[x+(i-1)*46+Math.sin(k*1.3+t*2.2+i+id)*16,y-k*34-10]),15,'rgba(255,255,255,.75)'))};
const shiver=(x,y,k)=>{for(const e of[-1,1])for(const j of[0,1])pen([[x+e*(130+j*34)*k,y-360*k],[x+e*(142+j*34)*k,y-320*k],[x+e*(128+j*34)*k,y-280*k],[x+e*(142+j*34)*k,y-240*k]],7,'#4a78c8',1,2700+e+j*3)};
const eyes=(x,y,k,o={})=>at(x,y,k,()=>{const bl=t2%2.9<.14;for(const e of[-1,1]){c.fillStyle='#fff';c.beginPath();c.ellipse(e*46,0,30,bl?3:38,0,0,7);c.fill();if(!bl){c.fillStyle='#111';c.beginPath();c.arc(e*46+(o.dx||0),o.dy||0,15,0,7);c.fill()}}});
const chalk=(P,w=9,u=1,id=1,col='#fff6dc')=>pen(P,w,col,u,id);
const cel=(x,y,rx,ry,col,id)=>{const P=[...Array(38).keys()].map(i=>{const a=i/36*P2;return[x+Math.cos(a)*rx+jit(id+i,2),y+Math.sin(a)*ry+jit(id+i+40,2)]});c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill();for(let i=0;i<7;i++){const u=i/3.5-.86,h=Math.sqrt(1-u*u)*ry*.86;c.strokeStyle=i%2?'rgba(255,255,255,.20)':'rgba(0,0,0,.10)';c.lineWidth=rx*.13;c.lineCap='round';c.beginPath();c.moveTo(x+u*rx-3,y-h+jit(id+i,5));c.lineTo(x+u*rx+4,y+h);c.stroke()}};
const hand=(x,y,r=24)=>{c.fillStyle='#f4cfa9';c.strokeStyle='#faf7ee';c.lineWidth=8;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.fill()};
const cray=(P,col,w=16,id=1600)=>pen(P,w,col,1,id),big_=(s,x,y,z,col=INK,o={})=>tx(s,x,y,z,col,{f:DG,...o});
const fill=(col)=>{c.fillStyle=col;c.fillRect(0,0,W,H)};
const pat=(n,x,y,w,h,k=1)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(IM[n],x,y,Math.max(w,h*1.86)*k,Math.max(w,h*1.86)*k/1.86);c.restore()};
// 縁が白い、紙の四角。tex: 写真の名前か色
function card(x,y,w,h,tex,r=0,o={}){at(x,y,1,()=>{c.save();sh(o.b||16,9,.4);c.fillStyle='#faf7ee';c.fillRect(-w/2-8,-h/2-8,w+16,h+16);c.restore();if(tex[0]=='#'){c.fillStyle=tex;c.fillRect(-w/2,-h/2,w,h)}else pat(tex,-w/2,-h/2,w,h);if(o.f)o.f()},r)}
// 夜の色をかける。a: 濃さ
const night=(a=.6,col='#27305e')=>mul(col,a);
// 黒い写真（ろうそくなど）を光として重ねる
function lite(n,x,y,w,a=1){const i=IM[n],h=w*i.height/i.width;c.save();c.globalCompositeOperation='screen';c.globalAlpha=a;c.drawImage(i,x-w/2,y-h,w,h);c.restore()}
// アイキャッチの札。u: 始まってからの秒
function holdCard(t,u,B,label,f,o={}){fill(B[0]);for(let i=0;i<14;i++){c.save();c.translate(1330,470);c.rotate(i*P2/14+t2*.25);c.fillStyle=B[1];c.beginPath();c.moveTo(0,0);c.lineTo(2300,-250);c.lineTo(2300,250);c.fill();c.restore()}f(Math.abs(Math.sin(u/(60/(o.bp||132))*Math.PI)));
 [...'保留中'].forEach((q,i)=>at(250+i*215,330+(i==1?20:0)-(u%1<.12?6:0),back(pr(u,.08+i*.2,.26+i*.2)),()=>{c.save();sh(16,9,.45);c.fillStyle=WH;c.fillRect(-98,-104,196,208);c.restore();tx(q,0,6,160,i==2?RE:INK,{f:DG})},[-.07,.04,-.03][i]+jit(i+1300,.02)));
 if(label)at(465,600,back(pr(u,.9,1.1)),()=>{c.save();sh(12,7,.4);c.fillStyle=YE;c.fillRect(-320,-62,640,124);c.restore();{let z=76;c.font=`400 ${z}px ${DG}`;z=Math.min(z,z*590/c.measureText(label).width);tx(label,0,4,z,INK,{f:DG})}},-.02)}
// 共通の再生。KEY の、いちばん新しく始まった行の絵を出す
const SUB2={};
window.render=t=>{t2=Math.floor(t*12)/12;t2x=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.clearRect(0,0,W,H);
 if(!SUB2.ok){for(const k in SK)SUB2[TM.id[k]]=SK[k];SUB2.ok=1;shout.m={};SHM.split(' ').forEach((k,n)=>shout.m[TM.id[k]]=[2,1,0,3,2,1,0,3][n%8]);render.k=Object.keys(KEY).map(k=>{if(!(k in TM.id))throw Error('行がない '+k);return[s_(k),k]}).sort((a,b)=>a[0]-b[0])}
 let k=null;for(const[a,q]of render.k)if(t>=a-.001)k=q;let h=0;for(let n=1;n<12;n++)if(('ec'+n)in TM.id&&J('ec'+n))h=n;if(h)HOLD(t,h,t-s_('ec'+h));else KEY[k](t);
 for(const[n,x,y,q,col,r]of NAMES)name(t,n,x,y,v_(q)+.1,e_(q)+.3,col,r);finish(window.GR??1);
 for(const q in CUT){const v=CUT[q];if(window.VS0!==undefined&&Math.abs(s_(q)-VS0)<.5)continue;if(v[0]=='w')wipe(t,s_(q),v.slice(2),.42);if(v[0]=='i'){const u=pr(t,s_(q),s_(q)+.45),[,x=960,y=560]=v.split(':');if(u<1&&t>=s_(q)){c.fillStyle='#0c0a10';c.beginPath();c.rect(0,0,W,H);c.arc(+x,+y,1900*eio(u)+1,0,P2,true);c.fill()}}}
 if(!window.NOSUB)sub(t)};

// 紙の シロクマ（手・頭・口が 動く）。第7号からは spr('bear',…) と書くと これが 出る。o: sn ねる、as びっくり、hap にっこり、wk 歩く、aL/aR うで、ay・r・s は 写真と同じ
const kumaP=(()=>{const kami=(x,y,k,r,parts,face)=>at(x,y,k,()=>{const go=q=>parts((f,fill,line)=>{c.beginPath();f();if(q){c.lineWidth=26;c.lineJoin='round';c.strokeStyle=c.fillStyle='#faf7ee';c.stroke();c.fill()}else{c.fillStyle=fill;c.fill();if(line){c.lineWidth=4;c.strokeStyle=line;c.stroke()}}},q);c.save();sh(18,10);go(1);c.restore();go(0);if(face)face()},r);
const turn=(x,y,a,f)=>{c.save();c.translate(x,y);c.rotate(a);f();c.restore()};
const omega=(x,y,w,h,l)=>{c.strokeStyle=INK;c.lineWidth=l;c.lineCap='round';c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w,y+h,x,y+h,x,y);c.bezierCurveTo(x,y+h,x+w,y+h,x+w,y);c.stroke()};
const BL='#a9bac6',BW='#eaf1f4';
function draw(x,y,w,o={}){const tk=!o.sn&&!o.as&&!o.mute&&talk('bear'),s=Math.sin,m=t2>0?1:0,br=m*s(t2*2.2)*4,ht=o.sn?-.10:o.as?.10:m*(s(t2*1.3)*.035+(tk?s(t2*9)*.03:0)),hy=o.sn?-16:o.as?26:br+(tk?-Math.abs(s(t2*11))*10:0),
 aL=o.aL??(o.sn?2.15:o.as?.9:o.hap?1.9+m*s(t2*10)*.35:tk?1.0+s(t2*7)*.35:.42+m*s(t2*1.6)*.05),aR=o.aR??(o.sn?2.15:o.as?.9:o.hap?1.9-m*s(t2*10)*.35:tk?.55+s(t2*5+1)*.2:.42-m*s(t2*1.6)*.05),bl=m&&t2%4.1<.12;
 const head=f=>turn(0,-400+hy,ht,f),arm=(P,e,a)=>turn(e*116,-318+br,-e*a,()=>{P(()=>c.roundRect(-40,-34,80,208,40),BW,BL);P(()=>c.ellipse(0,150,45,40,0,0,7),BW,BL)});
 kami(x,y,w/700,o.r??0,(P,q)=>{if(o.wk!=null)for(const e of[-1,1]){const l=Math.max(0,e*o.wk)*46;P(()=>c.roundRect(e*88-54,-90-l,108,136,44),BW,BL)}for(const e of[-1,1])if(!o.front)arm(P,e,e<0?aL:aR);
  P(()=>{c.moveTo(-112,-350);c.bezierCurveTo(-190,-250,-226,-60,-150,-14);c.quadraticCurveTo(0,8,150,-14);c.bezierCurveTo(226,-60,190,-250,112,-350);c.closePath()},BW,BL);if(o.back)P(()=>c.ellipse(0,-70,38,34,0,0,7),'#f9fbfa',BL);else P(()=>c.ellipse(0,-128-br*.5,112,112,0,0,7),'#f9fbfa');
  if(!o.back&&o.wk==null)for(const e of[-1,1]){P(()=>c.ellipse(e*146,-60,74,66,e*.12,0,7),BW,BL);if(!q){P(()=>c.ellipse(e*148,-48,32,25,0,0,7),'#b99a94');for(const d of[-36,0,36])P(()=>c.arc(e*148+d,-93+Math.abs(d)*.22,12,0,7),'#b99a94')}}
  if(o.front||o.sn||o.hap)for(const e of[-1,1])arm(P,e,e<0?aL:aR);
  turn(70,-330,.12+m*s(t2*2)*.05,()=>P(()=>c.roundRect(-30,0,60,146,10),'#1f7f86'));
  P(()=>{c.moveTo(-136,-374);c.quadraticCurveTo(0,-318,136,-374);c.quadraticCurveTo(156,-336,134,-306);c.quadraticCurveTo(0,-246,-134,-306);c.quadraticCurveTo(-156,-336,-136,-374);c.closePath()},'#2b98a0');
  head(()=>{for(const e of[-1,1]){P(()=>c.arc(e*132,-206,48,0,7),BW,BL);if(!q&&!o.back)P(()=>c.arc(e*132,-204,25,0,7),'#d8b7b0')}P(()=>c.ellipse(0,-104,188,150,0,0,7),BW,BL);if(!q&&!o.back)P(()=>c.ellipse(0,-58,92,70,0,0,7),'#fdfefd')})
 },()=>{turn(70,-330,.12+m*s(t2*2)*.05,()=>{c.fillStyle='#f3ead2';c.fillRect(-30,96,60,14);c.fillRect(-30,120,60,8)});if(!o.back)head(()=>{
  for(const e of[-1,1]){const X=e*84,Y=-128;if(o.sn||o.as)pen([[X+e*24,Y-20],[X-e*20,Y],[X+e*24,Y+20]],10,INK,1,840+e);else if(o.hap||bl)pen([[X-19,Y+8],[X,Y-10],[X+19,Y+8]],9,INK,1,842+e);else{c.fillStyle=INK;c.beginPath();c.ellipse(X,Y,13,17,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(X+4,Y-7,5,0,7);c.fill()}c.fillStyle='rgba(235,120,100,.3)';c.beginPath();c.ellipse(e*128,-84,24,15,0,0,7);c.fill()}
  c.fillStyle='#2a2730';c.beginPath();c.ellipse(0,-94,34,23,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-9,-101,10,5,-.3,0,7);c.fill();
  const op=o.sn?34:o.as?44:o.op?20:tk?8+Math.abs(s(t2*13))*18:0;if(op){c.fillStyle='#7c2a2a';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.ellipse(0,-42+op*.35,o.sn?30:26,op,0,0,7);c.fill();c.stroke();c.fillStyle='#e58a86';c.beginPath();c.ellipse(0,-42+op*.95,17,op*.32,0,0,7);c.fill()}else omega(0,-56,27,19,7)})})}
return draw})();
// くまの 手の 位置。e: -1 左／1 右、a: うでの角度（aL・aR と 同じ値）
const paw=(x,y,w,e,a)=>[x+e*(116+150*Math.sin(a))*w/700,y+(150*Math.cos(a)-318)*w/700];
// 紙の カラメルプリン。幅900で 高さ約620。bt: かじった 数
const purinP=(x,y,w,o={})=>at(x,y,w/900,()=>{const so=()=>{for(let i=0;i<=60;i++){const a=i/60*Math.PI*2,k=1+.05*Math.sin(a*3+.6)+.04*Math.sin(a*5+2);c.lineTo(Math.cos(a)*405*k,-150+Math.sin(a)*128*k)}c.closePath()},
 bo=()=>{c.moveTo(-205,-520);c.lineTo(-272,-190);c.quadraticCurveTo(-272,-92,0,-88);c.quadraticCurveTo(272,-92,272,-190);c.lineTo(205,-520);c.quadraticCurveTo(200,-586,0,-588);c.quadraticCurveTo(-200,-586,-205,-520);c.closePath()};
 const B=[[262,-420,92],[285,-268,86]].slice(0,o.bt||0),cut=()=>{for(const[a,b,r]of B){c.beginPath();c.rect(-2000,-2000,4000,4000);c.moveTo(a+r,b);c.arc(a,b,r,0,7);c.clip('evenodd')}};
 c.save();sh(22,12,.4);c.fillStyle=c.strokeStyle='#faf7ee';c.lineJoin='round';c.lineWidth=30;c.beginPath();so();c.stroke();c.fill();c.restore();
 c.save();cut();c.fillStyle=c.strokeStyle='#faf7ee';c.lineJoin='round';c.lineWidth=30;c.beginPath();bo();c.stroke();c.restore();
 c.fillStyle='#b5591c';c.beginPath();so();c.fill();c.save();c.beginPath();so();c.clip();c.fillStyle='#8a3c12';c.beginPath();c.ellipse(0,-132,318,82,0,0,7);c.fill();c.restore();
 c.strokeStyle='rgba(255,226,170,.75)';c.lineWidth=11;c.lineCap='round';c.beginPath();c.ellipse(0,-150,352,96,0,.35,1.0);c.stroke();
 c.save();cut();c.beginPath();bo();const g=c.createLinearGradient(-270,0,270,0);g.addColorStop(0,'#ffe49a');g.addColorStop(.45,'#f9d067');g.addColorStop(1,'#e0a23a');c.fillStyle=g;c.fill();c.save();c.beginPath();bo();c.clip();
 c.fillStyle='#7a2f10';c.beginPath();c.moveTo(-320,-640);c.lineTo(320,-640);c.lineTo(320,-500);for(let i=0;i<=48;i++){const u=1-i/48,X=mix(-262,262,u);c.lineTo(X,-478+34*Math.sqrt(Math.max(0,1-(X/262)**2))+Math.max(0,Math.sin(u*17+1))*42)}c.closePath();c.fill();
 c.fillStyle='#95411a';c.beginPath();c.ellipse(0,-528,186,48,0,0,7);c.fill();c.restore();c.strokeStyle='rgba(255,226,180,.8)';c.lineWidth=11;c.beginPath();c.ellipse(-10,-530,140,30,0,3.5,4.4);c.stroke();c.restore();
 if(B.length){c.save();c.beginPath();bo();c.clip();c.strokeStyle='#ffefb8';c.lineWidth=20;for(const[a,b,r]of B){c.save();for(const q of B)if(q[0]!=a){c.beginPath();c.rect(-2000,-2000,4000,4000);c.moveTo(q[0]+q[2],q[1]);c.arc(q[0],q[1],q[2],0,7);c.clip('evenodd')}c.beginPath();c.arc(a,b,r+9,0,7);c.stroke();c.restore()}c.restore()}},o.r||0);
// 紙の いちご。幅520で 高さ約560
const itigoP=(x,y,w,o={})=>at(x,y,w/520,()=>{paper(()=>{c.moveTo(0,-6);c.bezierCurveTo(-130,-40,-250,-250,-222,-372);c.bezierCurveTo(-200,-462,-70,-462,0,-436);c.bezierCurveTo(70,-462,200,-462,222,-372);c.bezierCurveTo(250,-250,130,-40,0,-6);c.closePath()},'#e23a40',14);
 c.fillStyle='#ffdf8a';for(const[a,b]of[[-140,-350],[-50,-360],[50,-350],[140,-352],[-168,-270],[-88,-282],[0,-280],[90,-280],[166,-268],[-120,-196],[-40,-202],[44,-200],[122,-196],[-74,-122],[4,-124],[78,-122],[-28,-60],[34,-58]]){c.beginPath();c.ellipse(a,b,8,13,a/600,0,7);c.fill()}
 c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=14;c.lineCap='round';c.beginPath();c.arc(-90,-300,112,2.75,3.6);c.stroke();
 paper(()=>{for(let i=0;i<=10;i++){const a=Math.PI*(1-i/10),k=i%2;i?c.quadraticCurveTo(Math.cos(a+.16)*96,-448+Math.sin(a+.16)*30,Math.cos(a)*(k?92:190),-444+Math.sin(a)*(k?30:92)):c.moveTo(-190,-444)}c.quadraticCurveTo(60,-500,18,-478);c.lineTo(26,-548);c.lineTo(-14,-552);c.lineTo(-18,-478);c.quadraticCurveTo(-60,-500,-190,-444);c.closePath()},'#4a9a4a',10)},o.r||0);
if(+location.hash.slice(2)>=7&&location.hash!='#L25'){const spr0=spr;spr=(n,x,y,w,o={})=>{if(n=='pud')return purinP(x,y,w,o);if(n=='berry')return itigoP(x,y,w,o);if(n!='bear')return spr0(n,x,y,w,o);const{ay=1,r=0,fl,id,b,sy,...p}=o;at(x,y,1,()=>kumaP(0,(1-ay)*w*.93,w,p),r+jit(id||w,.008))}}
