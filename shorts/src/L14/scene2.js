// 第14号「水の上を 歩きたい」の部品
window.MATX='tokaR ikeJ ikeM ikeT ikeW ikeMW ikeA koriT kamoS tokage chiS dumpY sakR ballY lawn wood town2 parkB bldA bldB bldC bldD trainF sea1 seaE1 skyd skye dawn starN moonG moonL earthN leafO leafY leafG hill snowD cldT rope'.split(' ');
const EPNO='第14号',SK={};
const SHM='o1 o3 a8 a13 a17 b2 b6 b9 b15 c4 c8 c17 x7 x9 x14 d3 d10 d15 d17 e1 e13 e15 f3 f12 f16 g12 g16 h12b h14';
const Z=k=>t2x-s_(k),kuro=(t,x=1560,y=300,k=.5)=>{const i=S.findIndex((s,n)=>t>=s&&t<E[n]);if(i>=0&&LN[i][0]=='clerk'&&t>=TM['v'+i]-.12)clerkS(x,y-(1-back(pr(t,TM['v'+i]-.12,TM['v'+i]+.12)))*520,k)};
const cardN=(x,y,k,s,o={})=>at(x,y,k,()=>{c.save();sh(16,9,.45);c.fillStyle=o.bg||WH;const z=o.z||110;c.font=`400 ${z}px ${DG}`;const w=c.measureText(s).width+90;c.fillRect(-w/2,-z*.75,w,z*1.5);c.restore();big_(s,0,4,z,o.col||INK)},o.r??-.02);
const paper=(f,col,w=16)=>{c.save();sh(16,9,.4);c.beginPath();f();c.lineWidth=w;c.lineJoin=c.lineCap='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#faf7ee';c.fill();c.restore();c.beginPath();f();c.fillStyle=col;c.fill()};
const disc=(x,y,r,col,w=12)=>paper(()=>c.arc(x,y,r,0,7),col,w);
const star4=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?r*.3:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()};
const still=f=>{const q=t2;t2=0;f();t2=q};
function te(g,x,y,k,s,r=0,o={}){g.save();g.translate(x,y);g.rotate(r);g.scale(o.fl?-k:k,k);g.lineCap=g.lineJoin='round';const sk=o.sk||'#f4cfa9',dk=o.dk||'#d79f72',F=s==3?[[-34,-78,-52,-142,22],[-11,-86,-17,-164,23],[13,-84,19,-160,23],[35,-74,53,-132,21]]:s==2?[[-15,-80,-36,-168,24],[13,-80,30,-170,24]]:[];
 const shp=q=>{const L=(a,b,x2,y2,w)=>{g.beginPath();g.moveTo(a,b);g.lineTo(x2,y2);g.lineWidth=w+(q?18:0);g.strokeStyle=q?'#faf7ee':sk;g.stroke()};L(0,34,0,-10,44);for(const f of F)L(...f);if(s==3)L(34,-22,74,-66,24);g.beginPath();g.roundRect(-46,-92,92,88,32);if(q){g.lineWidth=18;g.strokeStyle='#faf7ee';g.stroke()}g.fillStyle=q?'#faf7ee':sk;g.fill()};
 g.save();if(o.sh!==0){g.shadowColor='rgba(8,8,20,.4)';g.shadowBlur=14;g.shadowOffsetY=8}shp(1);g.restore();shp(0);g.strokeStyle=dk;g.lineWidth=5;const l=(a,b,c1,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c1,d);g.stroke()};
 if(s==1){for(const e of[-22,0,22])l(e,-86,e,-52);g.beginPath();g.moveTo(-40,-46);g.quadraticCurveTo(0,-34,34,-46);g.stroke()}
 if(s==2){l(0,-78,0,-96);for(const e of[12,30])l(e,-52,e-2,-30);g.beginPath();g.moveTo(-36,-46);g.quadraticCurveTo(-6,-20,22,-42);g.stroke()}
 if(s==3){g.beginPath();g.moveTo(26,-14);g.quadraticCurveTo(-4,-40,-34,-46);g.stroke()}g.restore()}
const TE=(x,y,k,s,r=0,o={})=>te(c,x,y,k,s,r,o);
const spd=(t,n,col='rgba(255,255,255,.5)',y0=120,y1=900,v=3600)=>{for(let i=0;i<n;i++){const x=W+300-((hash(i)*2600+t*v*(.7+hash(i+3)*.6))%2700),y=mix(y0,y1,hash(i+30));line([[x,y],[x+160+hash(i)*240,y]],3+hash(i+8)*5,col)}};
// 走る・歩く もしも。hz: 足の速さ
function haku(x,y,k,o={}){const f=o.hz??7,q=Math.sin(t2x*f),run=o.run?1.5:1;doll(x,y-Math.abs(Math.cos(t2x*f))*(o.bo??10)*k,k,{m:'ok',aL:.35+q*.5*run,aR:.35-q*.5*run,wk:q*.42*run,lean:o.run?.12:.02,...o})}
const wan=(x,y,r,a=.6)=>{c.save();c.strokeStyle=`rgba(255,255,255,${a})`;c.lineWidth=5;c.beginPath();c.ellipse(x,y,r,r*.17,0,0,7);c.stroke();c.restore()};
// 水しぶき。u: 0〜1
function bsya(x,y,u,k=1,col='#cfe9fb'){if(u<=0||u>=1)return;for(let i=0;i<16;i++){const a=-Math.PI*(.12+.76*hash(i+3)),v=(190+hash(i)*260)*k,X=x+Math.cos(a)*v*u,Y=y+Math.sin(a)*v*u*1.5+480*k*u*u;if(Y<y+30)disc(X,Y,(15-9*u)*k*(.6+hash(i+7)),col,6)}wan(x,y,60*k+260*k*u,(1-u)*.8);wan(x,y,30*k+150*k*u,(1-u)*.8)}
const ball=(x,y,r,o={})=>at(x,y,1,()=>{c.save();sh(14,8,.4);c.drawImage(IM.ballY,-r*1.05,-r*1.05,r*2.1,r*2.1);c.restore()},o.ro||0);
// 橋。(x,y) は中央の水面、w: はば。o.f: 橋の上の人（てすりの前に描く前）
function hasiB(x,y,w,o={}){const h=w*.15,P=u=>[(u-.5)*w,-w*.05-h*(1-(2*u-1)**2)],T=(d,a=0,b=1)=>[...Array(25).keys()].map(i=>{const q=P(mix(a,b,i/24));return[q[0],q[1]+d]});at(x,y,1,()=>{c.save();sh(w*.02,w*.008,.4);const L=(p,q,col)=>line(p,q*w,col);
 L(T(-w*.085),.026,'#faf7ee');L(T(-w*.085),.014,'#a83324');for(const u of[.18,.82]){const p=P(u);L([[p[0],p[1]],[p[0],w*.02]],.044,'#faf7ee');L([[p[0],p[1]],[p[0],w*.02]],.028,'#8a2a1e')}c.restore();
 if(o.f)o.f(P);L(T(0),.05,'#faf7ee');L(T(0),.034,'#8e6238');L(T(-w*.008),.008,'#c08e58');const y1=w*.012;for(let i=0;i<=10;i++){const p=P(i/10);L([[p[0],p[1]+y1],[p[0],p[1]-w*.075]],.022,'#faf7ee')}L(T(y1-w*.085),.028,'#faf7ee');for(let i=0;i<=10;i++){const p=P(i/10);L([[p[0],p[1]+y1],[p[0],p[1]-w*.075]],.012,'#c8402e')}L(T(y1-w*.085),.017,'#d94f3a');for(const i of[0,5,10]){const p=P(i/10);disc(p[0],p[1]-w*.1,w*.014,'#e8b23a',w*.008)}})}
// 橋の 両はしの 草の岸。(x,y,w) は hasiB と同じ
function dote(x,y,w,H=300){for(const e of[-1,1]){const p=()=>{const X=u=>x+e*w*u,yy=y-w*.052;c.beginPath();c.moveTo(X(.80),y+H);c.quadraticCurveTo(X(.79),yy+w*.01,X(.74),yy);for(let i=0;i<=8;i++)c.lineTo(X(mix(.72,.455,i/8)),yy+(hash(i+(e>0?20:0))-.5)*w*.006);c.quadraticCurveTo(X(.40),yy+w*.02,X(.385),y+H*.45);c.lineTo(X(.37),y+H);c.closePath()};c.save();sh(14,-4,.35);p();c.fillStyle='#faf7ee';c.lineWidth=Math.max(4,w*.012);c.strokeStyle='#faf7ee';c.stroke();c.fill();c.restore();c.save();p();c.clip();c.fillStyle='#5f8a3c';c.fillRect(x-w,y-w*.1,w*2,H+w*.2);c.drawImage(IM.lawn,x-w*.8,y-w*.09,w*1.6,Math.max(H+w*.1,w*.4));c.restore()}}
const HX=235,HY=566,HWID=330;   // いつも はしっこに ある橋
// 池のきし。s: d 昼 e 夕方 n 夜 a 秋 w 冬 s 春 k 片栗粉のあと
// 画面の外（カメラが横にずれる分）まで 暗くする
const mulW=(col,a=1)=>{c.save();c.globalCompositeOperation='multiply';c.globalAlpha*=a;c.fillStyle=col;c.fillRect(-600,-600,W+1200,H+1200);c.restore()};
const kisiP=()=>{c.moveTo(1120,900);c.quadraticCurveTo(1118,868,1170,862);c.lineTo(2000,838);c.lineTo(2000,1140);c.lineTo(1230,1140);c.quadraticCurveTo(1190,980,1120,900);c.closePath()};
function kishi(t,f,o={}){const s=o.s||'d',n={a:'ikeA',w:'ikeW'}[s]||'ikeJ',G=()=>{pic(n,o.x||0,-60,1.03);
  if(s=='k'||s=='w'){c.save();c.globalAlpha=s=='w'?(o.ice??1)*.72:.86;c.fillStyle=s=='w'?'#e6f0f7':'#f4f0e6';c.beginPath();c.moveTo(-60,566);c.lineTo(1190,566);c.quadraticCurveTo(1300,640,1360,740);c.quadraticCurveTo(1300,860,860,980);c.lineTo(-60,1100);c.closePath();c.fill();c.restore()}
  if(o.br!==0)still(()=>{hasiB(HX+(o.x||0),HY,HWID);dote(HX+(o.x||0),HY,HWID,16)});if(o.kamo)spr('kamoS',o.kamo[0]+Math.sin(t*.7)*14,o.kamo[1]+Math.sin(t*2)*4,150,{id:71});if(o.ball){const[x,y,r=46]=o.ball;ball(x,y-r*.5+Math.sin(t*2.2)*(s=='w'?0:5),r,{ro:s=='w'?0:Math.sin(t*1.4)*.2});if(s!='w')wan(x,y+r*.36,r*1.5,.5)}if(o.b)o.b();
  if(s=='e')mulW('#ffb27a',.55);if(s=='n'){mulW('#33448c',.8);glow(1500,140,420,.35,'200,220,255')}
  rim(s=='w'?'snowD':'lawn',o.gy||868);if(s=='e')mulW('#ffd9b8',.35);if(s=='n'){c.save();c.beginPath();c.rect(-600,(o.gy||868)-4,W+1200,300);c.clip();mulW('#33407c',.75);c.restore()}
  if(s=='s'){c.save();c.beginPath();c.rect(0,0,W,250);c.clip();c.restore();for(let i=0;i<26;i++){const X=((hash(i)*2300-t*(90+hash(i+3)*80))%2200+2200)%2200-120,Y=((hash(i+9)*1100+t*(60+hash(i+5)*50))%1050);at(X,Y,1,()=>{c.fillStyle='#ffd3de';c.beginPath();c.ellipse(0,0,13,8,0,0,7);c.fill()},t*2+i)}}
  if(s=='a')for(let i=0;i<12;i++){const X=((hash(i)*2300-t*(70+hash(i+3)*70))%2200+2200)%2200-120,Y=((hash(i+9)*1100+t*(90+hash(i+5)*60))%1080);spr(['leafO','leafY'][i%2],X,Y,70,{r:t*1.6+i,ay:.5,id:i+300,b:6})}
  if(s=='w')yuki(t);if(f)f()};if(o.z)cam(o.z[0],o.z[1],o.z[2],G);else G()}
function yuki(t,n=46){for(let i=0;i<n;i++){c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.arc(((hash(i)*2100-t*60)%2100+2100)%2100-60,(hash(i+9)*1200+t*110*(.6+hash(i+2)))%1180-40,5+hash(i+4)*8,0,7);c.fill()}}
// 水の上。wy: 水面の高さ。b: 水の後ろ（しずむ人）、f: 水の前
function mizu(t,o={}){const wy=o.wy??820,s=o.s||'d',x=-(((o.sc||0)%400)+400)%400*0;{const q=IM[s=='w'?'ikeMW':'ikeM'],X=(((o.sc||0)*.05)%4600+4600)%4600;for(let i=0;i<3;i++){const x=-140-X+i*2300;if(x<W&&x>-2300){c.save();c.translate(i%2?x+2300:x,0);if(i%2)c.scale(-1,1);c.drawImage(q,-1,-230,2302,1290);c.restore()}}}if(s=='e')mul('#ffb27a',.55);if(o.b)o.b();
 const n=s=='w'?'koriT':'ikeT';c.save();sh(26,-8,.35);const p=()=>{c.beginPath();c.moveTo(-60,wy);for(let i=0;i<=64;i++)c.lineTo(-60+i*32,wy+(s=='w'?0:Math.sin(i*.9+t2*2.2+(o.sc||0)*.02)*6)+hash(i+17)*4);c.lineTo(2040,1200);c.lineTo(-60,1200);c.closePath()};p();c.fillStyle='#f3ecdb';c.fill();c.restore();c.save();c.translate(0,9);p();c.clip();if(s=='k'){c.fillStyle='#f3eee2';c.fillRect(-60,wy-20,2100,500)}else c.drawImage(IM[n],-200,wy-30,2500,1136*.6);
 const X=(o.sc||0)%2400;for(let i=0;i<15;i++){const a=((hash(i+60)*2400-X)%2400+2400)%2400-240,y=wy+40+hash(i+80)*200,w=60+hash(i+90)*150;line([[a,y],[a+w,y]],s=='w'?3:5,s=='k'?'rgba(190,180,160,.55)':s=='w'?'rgba(255,255,255,.95)':'rgba(255,255,255,.38)')}
 if(s=='w')for(let i=0;i<7;i++){const a=((hash(i+160)*2400-X)%2400+2400)%2400-240,y=wy+50+hash(i+8)*170;line([[a,y],[a+70,y+16],[a+150,y-8],[a+210,y+26]],3,'rgba(120,160,190,.5)')}
 if(s=='e')mul('#ffcf9a',.45);c.restore();if(s=='w')yuki(t,o.yu??40);if(o.f)o.f()}
// 紙の台のまわり
const kyo=(t,f)=>{bg('cream');if(f)f()};
// ペットボトル
function petto(x,y,k,r=0){at(x,y,k,()=>{paper(()=>{c.moveTo(-26,-60);c.quadraticCurveTo(-26,-86,-10,-94);c.lineTo(-10,-112);c.lineTo(10,-112);c.lineTo(10,-94);c.quadraticCurveTo(26,-86,26,-60);c.lineTo(26,60);c.quadraticCurveTo(26,70,16,70);c.lineTo(-16,70);c.quadraticCurveTo(-26,70,-26,60);c.closePath()},'#b9e0f3',10);c.fillStyle='rgba(255,255,255,.75)';c.fillRect(-17,-56,8,104);c.fillStyle='rgba(60,130,180,.4)';for(const e of[-30,0,30])c.fillRect(-26,e,52,4);c.fillStyle='#e2572b';c.fillRect(-13,-124,26,16)},r)}
// 15本の くつ。原点は足のうら
function pkutu(x,y,k,r=0){at(x,y,k,()=>{for(let j=2;j>=0;j--)for(let i=0;i<5;i++)petto((i-2)*50,18+j*42,.8,Math.PI/2*0+((i+j)%2?.03:-.03));line([[-128,6],[128,6]],16,'#e9b23a');line([[-128,70],[128,70]],12,'#e9b23a')},r)}
// アメンボ
function amenbo(x,y,k,t,o={}){at(x,y,k,()=>{for(const e of[-1,1])for(const[a,b,d]of[[-40,-170,0],[0,10,1],[40,190,2]]){const q=Math.sin(t*9+d)*(o.go?14:0);line([[a*.5,-46],[a+b*.45+q*.4,-92+(e<0?-6:0)],[a+b+q,e<0?-16:0]],e<0?6:8,e<0?'#5d5040':'#3a3026')}paper(()=>c.ellipse(0,-44,96,15,0,0,7),'#4a3c2c',9);disc(100,-46,13,'#4a3c2c',7);disc(106,-50,4,'#fff',1);for(const v of[-170,10,230])wan(v,2,34,.8)})}
// 1kmの くつ。x0〜x1、y: 足のうら。先がつまさき
function kiro(x0,x1,y,h=64,o={}){paper(()=>{c.moveTo(x0,y-h);c.lineTo(x1-h*1.2,y-h);c.quadraticCurveTo(x1,y-h,x1,y-h*.25);c.lineTo(x1,y);c.lineTo(x0,y);c.closePath()},o.col||'#e2572b',16);c.fillStyle='#fff8e8';c.fillRect(x0,y-h*.2,x1-x0,h*.2);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(x0,y-h*.86,x1-x0-h,h*.12)}
// 15倍ぐつ
const asiX=wk=>[Math.sin(.06+wk)*122,(1-Math.cos(.06+wk))*122];
function bkutu(x,y,k,t,on=1,wk=0){const[ax,ay]=asiX(wk);for(const e of[-1,1])at(x+e*(30+ax)*k,y-ay*k,k,()=>{if(on)for(let i=0;i<4;i++){const q=(t*7+i/4)%1;fade(1-q,()=>disc(-30-q*70,-6+(hash(i)-.5)*20,18-10*q,['#ffb13a','#ff7a2a'][i%2],0.01))}paper(()=>c.roundRect(-34,-34,82,34,14),'#c8402e',9);c.fillStyle='#ffd84a';c.fillRect(-30,-14,72,7)})}
// トカゲが走る
function toka(x,y,k,t){const q=Math.sin(t*22),hx=x-20*k,hy=y-150*k;for(const e of[-1,1])line([[hx,hy],[hx+(40+e*q*70)*k,y-84*k],[hx+(-6+e*q*100)*k,y-10*k]],26*k,e<0?'#3f5a34':'#5f7c42');spr('tokaR',hx-105*k,hy+96*k,640*k,{r:-.10+Math.sin(t*22)*.02,id:31})}
// ボウルの片栗粉。u: てを入れた深さ、m: かたい
function bouru(x,y,k,f){at(x,y,k,()=>{shd(0,150,900,.35);if(f){c.save();c.beginPath();c.rect(-900,-1200,1800,1290);c.clip();f();c.restore()}paper(()=>{c.moveTo(-360,-60);c.quadraticCurveTo(-330,150,-150,160);c.lineTo(150,160);c.quadraticCurveTo(330,150,360,-60);c.closePath()},'#4a7fb0',18);c.fillStyle='#faf7ee';c.beginPath();c.ellipse(0,-60,368,74,0,0,Math.PI);c.fill();c.fillStyle='#e9e2d2';c.beginPath();c.ellipse(0,-62,340,58,0,0,Math.PI);c.fill();c.fillStyle='#4a7fb0';c.beginPath();c.moveTo(-352,-50);c.quadraticCurveTo(0,80,352,-50);c.quadraticCurveTo(320,40,0,60);c.quadraticCurveTo(-320,40,-352,-50);c.fill()})}
// 月の上の 池とドーム
function tuki(t,o={}){fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);if(o.e!==0)globe(o.ex??1560,o.ey??240,o.er??120,.3+t*.01,{pin:0});const wy=o.wy??800;c.save();c.strokeStyle='rgba(200,228,255,.5)';c.lineWidth=12;c.beginPath();c.ellipse(960,wy+60,1040,wy+10,0,Math.PI,0);c.stroke();c.fillStyle='rgba(130,180,240,.07)';c.fill();c.restore();if(o.b)o.b();rim('moonG',wy-18);c.save();const p=()=>{c.beginPath();c.moveTo(-60,wy+18);for(let i=0;i<=64;i++)c.lineTo(-60+i*32,wy+18+Math.sin(i*.8+t2*1.1)*9);c.lineTo(2040,1200);c.lineTo(-60,1200);c.closePath()};p();c.clip();c.drawImage(IM.ikeT,-200,wy-30,2500,682);const X=(o.sc||0)%2400;for(let i=0;i<13;i++){const a=((hash(i+60)*2400-X)%2400+2400)%2400-240,y=wy+56+hash(i+80)*180;line([[a,y],[a+60+hash(i)*130,y]],5,'rgba(255,255,255,.35)')}c.restore();if(o.f)o.f()}
function hire(x,y,k,q=0,wk=0){const[ax,ay]=asiX(wk);for(const e of[-1,1])at(x+e*(32+ax*1.2)*k,y-e*q*20*k-ay*1.2*k,k,()=>paper(()=>{c.moveTo(-18,-14);c.lineTo(20,-14);c.lineTo(74,14);c.lineTo(-22,14);c.closePath()},'#2fa39a',9))}
const meto=(x,y,k)=>{c.save();c.beginPath();c.arc(x,y-352*k,122*k,0,7);c.fillStyle='rgba(190,220,255,.26)';c.fill();c.lineWidth=12*k;c.strokeStyle='#e8eef6';c.stroke();c.restore()};
