// 第18号「地球を 四角に」の部品
window.MATX='gloB niwaT imoP boshi ballS heyaR menA skyd skye skyn town1 town2 cityN hillD hillE lawn soil soilD sabE dune sand sea1 sea2 starN mway earth earthN moonL moonG house floorW wood mikan1 hikoki cldN bear pengK inuS nekoT aptP plantP cake clock futon fuji boatR cake ramen'.split(' ');
const EPNO='第18号',SK={};
const SHM='o1 o3 a3 a5 a7 a14 a18 b12 c10 c13 d13 e3 f4 f9 g0 g7 x7 x9';
const SU=()=>t2x>=s_('x10')+1.0&&t2x<s_('g10')+3.4;
const Z=k=>t2x-s_(k),kuro=(t,x=1560,y=300,k=.5)=>{const i=S.findIndex((s,n)=>t>=s&&t<E[n]);if(i>=0&&LN[i][0]=='clerk'&&t>=TM['v'+i]-.12)clerkS(x,y-(1-back(pr(t,TM['v'+i]-.12,TM['v'+i]+.12)))*520,k)};
const cardN=(x,y,k,s,o={})=>at(x,y,k,()=>{c.save();sh(16,9,.45);c.fillStyle=o.bg||WH;const z=o.z||110;c.font=`400 ${z}px ${DG}`;const w=c.measureText(s).width+90;c.fillRect(-w/2,-z*.75,w,z*1.5);c.restore();big_(s,0,4,z,o.col||INK)},o.r??-.02);
const paper=(f,col,w=16)=>{c.save();sh(16,9,.4);c.beginPath();f();c.lineWidth=w;c.lineJoin=c.lineCap='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#faf7ee';c.fill();c.restore();c.beginPath();f();c.fillStyle=col;c.fill()};
const disc=(x,y,r,col,w=12)=>paper(()=>c.arc(x,y,r,0,7),col,w);
const poly=P=>P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));
const star4=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?r*.3:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()};
const lerpC=(a,b,u)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(mix(v,B[i],u)).toString(16).padStart(2,'0')).join('')};
function suit(x,y,k,ln,f){at(x,y-285*k,k,f,ln)}
function fig(x,y,k,d={},o={}){const s=o.s??SU(),ln=(d.lean||0)+jit(7,.012),dd={m:'ok',aL:.2,aR:.2,...d};if(s)suit(x,y,k,ln,()=>paper(()=>c.roundRect(-104,22,208,150,26),'#e8ebf0',14));doll(x,y,k,dd);if(s)helm(x,y,k,ln)}
function helm(x,y,k,ln=0){suit(x,y,k,ln,()=>{c.save();c.lineWidth=17;c.strokeStyle='#faf7ee';sh(10,5,.3);c.beginPath();c.arc(0,-78,134,0,7);c.stroke();c.restore();c.lineWidth=8;c.strokeStyle='#9fb4cc';c.beginPath();c.arc(0,-78,132,0,7);c.stroke();c.fillStyle='rgba(190,225,255,.13)';c.beginPath();c.arc(0,-78,128,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=11;c.lineCap='round';c.beginPath();c.arc(0,-78,106,3.5,4.3);c.stroke()})}
function sk(t,k,d={},f){const n=shout.m[TM.id[k]]??0,q=back(pr(t,v_(k)-.12,v_(k)+.12)),B=['navy','kraft','#f2b51f','#2f7f86'][n];if(B[0]=='#')fill(B);else bg(B);rays([YE,RE,'#fff6d8','#fbf0cf'][n]);const j=t<e_(k)?Math.sin(t*46)*5:0,z=SU()?[2.15,2.35,2.05,2.4][n]:[2.35,2.7,2.25,2.9][n];at(960+j,mix(1800,SU()?[1250,1310,1230,1320][n]:[1220,1300,1190,1330][n],q),1,()=>fig(0,0,z,{m:'wow',aL:2.5,aR:2.5,...d}),[0,-.05,.04,.06][n]);if(f)f();rim(['kraft','navy','cream','navy'][n],918)}
function up(t,k,col,d={},f){if(IM[col])bg(col);else fill(col);cam(960,540,1+.03*len(k),()=>fig(960,1270,2.2,{m:'flat',...d}));if(f)f();rim(col=='kraft'?'navy':'kraft',918)}
function uchu(t,o={}){fill('#05060f');const u=((t*(o.v||6))%2200);c.save();c.globalAlpha=.9;for(const e of[0,1])c.drawImage(IM.starN,-140-u+e*2200,-60,2202,1180);c.restore();fade(.22,()=>c.drawImage(IM.mway,-240,-160,2400,1400));for(let i=0;i<34;i++){const x=((hash(i*3)*2100-t*(o.v||6)*2)%2100+2100)%2100-90,y=hash(i*3+1)*H,r=2+hash(i*3+2)**3*7;star4(x,y,r*(1+.2*Math.sin(t2*3+i)),'#fffaeb')}}
const chi=(x,y,R)=>{glow(x,y,R*2.1,.32,'120,170,255');at(x,y,1,()=>c.drawImage(IM.earth,-R*1.04,-R*1.04,R*2.08,R*2.08),Math.sin(t2*.5)*.02)};
const tuki=(x,y,R)=>{glow(x,y,R*2.2,.22,'255,240,200');moonD(x,y,R)};
const gl=(x,y,R,ro=0,o={})=>{c.save();c.translate(x,y);c.rotate(ro);if(o.s!==0)sh(16,9);c.drawImage(IM.gloB,-R*1.06,-R*1.06,R*2.12,R*2.12);c.restore()};
// 地球儀の 台。mi: 上に みかん
function dai(x,y,k,o={}){at(x,y,k,()=>{paper(()=>{c.moveTo(-105,0);c.quadraticCurveTo(-96,-30,-52,-40);c.lineTo(-40,-70);c.quadraticCurveTo(-74,-84,-84,-112);c.lineTo(84,-112);c.quadraticCurveTo(74,-84,40,-70);c.lineTo(52,-40);c.quadraticCurveTo(96,-30,105,0);c.closePath()},'#6b4226',14);c.fillStyle='#d9a437';c.fillRect(-84,-112,168,12);c.fillRect(-44,-62,88,9);if(o.mi)spr('mikan1',0,-102,92,{id:61})},o.r||0)}
// 台の上に のった 地球儀
const daiG=(x,y,k,ro=0)=>{gl(x,y-112*k-126*k,136*k,ro);dai(x,y,k)};
// 四角い みかん
function smi(x,y,s,i=0){at(x,y,1,()=>{paper(()=>c.roundRect(-s/2,-s,s,s,s*.14),'#f08a1e',9);c.save();c.beginPath();c.roundRect(-s/2,-s,s,s,s*.14);c.clip();c.drawImage(IM.mikan1,46,44,124,118,-s/2,-s,s,s);c.restore();const g=c.createLinearGradient(-s/2,-s,s/2,0);g.addColorStop(0,'rgba(255,224,150,.5)');g.addColorStop(.55,'rgba(255,170,60,0)');g.addColorStop(1,'rgba(150,60,0,.3)');c.fillStyle=g;c.beginPath();c.roundRect(-s/2,-s,s,s,s*.14);c.fill();c.fillStyle='#5f8a3c';c.beginPath();c.ellipse(0,-s*.93,s*.12,s*.05,0,0,7);c.fill()},(hash(i+3)-.5)*.05)}
// ---- 四角い 地球 ----。R: 面の 半分の長さ。ay: 横のまわり、ax: かたむき。sun: 光の来る向き（なければ いつも明るい）
function cube(x,y,R,ay,ax=-.42,o={}){const sy=Math.sin(ay),cy=Math.cos(ay),sx=Math.sin(ax),cx=Math.cos(ax),rot=([a,b,d])=>{const X=a*cy+d*sy,Z=-a*sy+d*cy;return[X,b*cx-Z*sx,b*sx+Z*cx]};
 const FC=[[[0,0,1],[1,0,0],[0,-1,0]],[[0,0,-1],[-1,0,0],[0,-1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[-1,0,0],[0,0,1],[0,-1,0]],[[0,1,0],[1,0,0],[0,0,1]],[[0,-1,0],[1,0,0],[0,0,-1]]].map(([n,u,v])=>({n:rot(n),n0:n,u:rot(u),v:rot(v)})).filter(f=>f.n[2]>.012);
 if(o.gl!==0)glow(x,y,R*3,.3,'120,170,255');const P=(f,a,b)=>[x+R*(f.n[0]+a*f.u[0]+b*f.v[0]),y-R*(f.n[1]+a*f.u[1]+b*f.v[1])],path=f=>{c.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.lineTo(...P(f,a,b));c.closePath()};
 c.save();sh(24,12,.5);c.lineJoin='round';c.lineWidth=Math.max(10,R*.055);c.strokeStyle='#faf7ee';for(const f of FC){path(f);c.stroke()}c.restore();
 for(const f of FC){const p=P(f,-1,-1),q=P(f,1,-1),r=P(f,-1,1),N=IM.menA.width;c.save();c.transform((q[0]-p[0])/N,(q[1]-p[1])/N,(r[0]-p[0])/N,(r[1]-p[1])/N,p[0],p[1]);c.drawImage(IM.menA,-1,-1,N+2,N+2);c.restore();
  // 空気の ふくらみ
  if(o.air!==0){const m=P(f,0,0),e=(u,v)=>[u[0]*R,-u[1]*R];c.save();c.transform(f.u[0]*R,-f.u[1]*R,f.v[0]*R,-f.v[1]*R,m[0]+f.n[0]*R*.03,m[1]-f.n[1]*R*.03);const g=c.createRadialGradient(0,0,.2,0,0,.62);g.addColorStop(0,'rgba(170,220,255,.34)');g.addColorStop(.6,'rgba(170,220,255,.20)');g.addColorStop(1,'rgba(170,220,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,.62,0,7);c.fill();c.restore()}
  let sd;if(o.sun){const s=o.sun,d=s[0]*f.n0[0]+s[1]*f.n0[1]+s[2]*f.n0[2];sd=d>.02?0:.8}else sd=cl(.52-(f.n[0]*-.35+f.n[1]*.55+f.n[2]*.55)*.62,0,.55);if(sd>0){path(f);c.fillStyle=`rgba(8,10,34,${sd})`;c.fill()}if(o.f)o.f(f,P)}
 c.save();c.lineJoin='round';c.lineWidth=Math.max(2,R*.012);c.strokeStyle='rgba(255,250,235,.55)';for(const f of FC){path(f);c.stroke()}c.restore()}
// 丸 → 四角 の とちゅう。q: 0 丸 1 四角
const supP=(R,q)=>{const n=2+q*q*26,k=mix(1,.89,q);c.beginPath();for(let i=0;i<=120;i++){const a=i/120*P2,C=Math.cos(a),S_=Math.sin(a),r=Math.pow(Math.pow(Math.abs(C),n)+Math.pow(Math.abs(S_),n),-1/n)*R*k;c.lineTo(C*r,S_*r)}c.closePath()};
function maru(x,y,R,q,r=0){glow(x,y,R*2.2,.3,'120,170,255');at(x,y,1,()=>{c.save();sh(24,12,.5);supP(R,q);c.lineWidth=R*.07;c.lineJoin='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#234';c.fill();c.restore();c.save();supP(R,q);c.clip();const s=R*mix(1.045,1.42,q);c.drawImage(IM.earthN,-s,-s,s*2,s*2);c.restore()},r)}
// ---- 切り口の図 ----。a: 1辺の半分（画面）。o.ar: 矢印 0〜1
function kiri(x,y,a,o={}){at(x,y,1,()=>{for(let s=0;s<4;s++){c.save();c.rotate(s*Math.PI/2);if(o.air!==0){c.fillStyle='rgba(140,200,245,.45)';c.beginPath();c.moveTo(-a*.44,-a);c.quadraticCurveTo(0,-a*1.24,a*.44,-a);c.fill()}c.restore()}
 paper(()=>c.rect(-a,-a,a*2,a*2),'#a5764c',18);c.save();c.beginPath();c.rect(-a,-a,a*2,a*2);c.clip();c.globalAlpha=.5;c.drawImage(IM.soilD,-a*1.1,-a*1.1,a*2.2,a*2.2);c.globalAlpha=1;for(const[r,col]of[[.82,'rgba(196,92,40,.55)'],[.52,'rgba(232,130,50,.7)'],[.28,'rgba(255,196,84,.95)']]){c.fillStyle=col;c.beginPath();c.arc(0,0,a*r,0,7);c.fill()}c.restore();
 for(let s=0;s<4;s++){c.save();c.rotate(s*Math.PI/2);if(o.umi!==0)paper(()=>{c.moveTo(-a*.25,-a);c.quadraticCurveTo(0,-a*1.10,a*.25,-a);c.closePath()},'#2f86cc',7);c.restore()}if(o.f)o.f(a)},o.r||0)}
const hako=(x,y,s,col)=>paper(()=>c.rect(x-s/2,y-s,s,s),col,8);
// ---- 坂 ----。右が のぼり。gy(x)=地面の高さ
const GY=(x,o)=>(o.y??760)-Math.tan((o.deg??11)*Math.PI/180)*(x-960);
function saka(t,o={},f){const sp=o.sp||0,d=o.deg??11,g=x=>GY(x,o),sc=o.sc||0;c.drawImage(IM[o.sky||'skyd'],-260-(sc*.03)%80,-140,2500,1360);if(sp>0){fade(sp,()=>{c.fillStyle='#05060f';c.fillRect(-300,-300,W+600,H+600);for(let i=0;i<90;i++){const x=hash(i*3)*W,y=hash(i*3+1)*900;star4(x,y,(2+hash(i*3+2)**3*8)*(1+.2*Math.sin(t2*3+i)),'#fffaeb')}});const G=c.createLinearGradient(0,300,0,900);G.addColorStop(0,'rgba(90,170,255,0)');G.addColorStop(1,`rgba(90,170,255,${.5*Math.sin(Math.min(1,sp*1.15)*Math.PI*.86)})`);c.fillStyle=G;c.fillRect(-300,-300,W+600,H+600)}
 if(o.far!==0){c.save();c.beginPath();c.moveTo(-60,g(-60)-40);c.lineTo(500,g(500)-90);c.quadraticCurveTo(1300,g(1300)-250,2000,g(2000)-520);c.lineTo(2000,1200);c.lineTo(-60,1200);c.closePath();c.clip();c.fillStyle=sp>.5?'#6f6058':lerpC('#a7c3a4','#8f8a7c',cl(sp*2));c.fillRect(-300,-300,2600,1900);c.globalAlpha=.16;c.drawImage(IM.soilD,-100,-100,2200,1300);c.restore()}
 if(o.b)o.b(g);const n=o.tex||'lawn',p=(j=0)=>{c.beginPath();c.moveTo(-60,g(-60)+j);for(let i=0;i<=44;i++){const x=-60+i*47;c.lineTo(x,g(x)+j+hash(i+17+Math.floor(sc/47))*8)}c.lineTo(2040,1400);c.lineTo(-60,1400);c.closePath()};c.save();sh(26,-8,.4);p();c.fillStyle='#f3ecdb';c.fill();c.restore();c.save();p(10);c.clip();c.translate(960,o.y??760);c.rotate(-d*Math.PI/180);const w=2600,X=((sc%w)+w)%w;for(const e of[-1,0,1]){c.save();c.translate(e*w-X*1,0);if(o.tex2){}c.drawImage(IM[n],-w/2,-20,w+2,o.th||900);c.restore()}c.restore();if(sp>0||o.dk){c.save();p(10);c.clip();c.fillStyle=`rgba(20,22,44,${o.dk??sp*.35})`;c.fillRect(0,0,W,H);c.restore()}
 if(f)f(g)}
// 坂の 小さい町。u: ずらし
function ieS(g,L){for(const[x,w,i]of L){const y=g(x);c.save();sh(10,6,.4);c.fillStyle='#d9cfb8';c.beginPath();c.moveTo(x-w*.46,g(x-w*.46)+14);c.lineTo(x-w*.46,y-w*.07);c.lineTo(x+w*.46,y-w*.07);c.lineTo(x+w*.46,g(x+w*.46)+14);c.closePath();c.fill();c.restore();spr('house',x,y+w*.02,w,{id:i+500})}}
// ころがる もの
const koro=(n,x,g,w,t,i=0)=>{const r=w*.45,y=g(x)-r+8-Math.abs(Math.sin(x*.018+i*2))*26;if(n=='g')gl(x,y,r,x/r);else{c.save();c.translate(x,y);c.rotate(x/r);sh(14,8);const m=IM[n],h=w*m.height/m.width;c.drawImage(m,-w/2,-h/2,w,h);c.restore()}};
// ---- へや ----。r: 家ごと かたむく
function tuk(x,y,w,h=265){paper(()=>c.rect(x-w/2,y,w,34),'#c98d4e',14);for(const e of[-1,1])paper(()=>c.rect(x+e*(w/2-40)-15,y+34,30,h-34),'#a8703c',9)}
function heya(t,f,o={}){cam(o.x??960,o.cy??540,(o.z||1)*(o.r?1.14:1),()=>{c.drawImage(IM.heyaR,-160,-330,2240,1487);c.fillStyle='rgba(255,246,226,.20)';c.fillRect(-300,-400,2600,1900);if(o.yo)mul(o.yo===1?'#38427c':o.yo,.78);c.save();c.translate(-240,0);c.scale(1.25,1);rim('floorW',868);c.restore();if(o.yo){c.save();c.beginPath();c.rect(0,862,W,400);c.clip();mul('#4a4f86',.7);c.restore();glow(960,120,1000,.42,'255,206,130')}if(f)f()},o.r||0)}
const TX=1230,TY=640;       // つくえ
const tukue=()=>tuk(TX,TY,900);
// ---- 海 ----。y: 岸の水ぎわ、h: まん中の もり上がり
function umi(t,o={}){const y=o.y??700,h=o.h??190,x=o.x??740,w=o.w??1500;c.drawImage(IM[o.sky||'skyd'],-420,-140,2800,1300);const p=()=>{c.beginPath();c.moveTo(-80,1200);for(let i=0;i<=60;i++){const X=-80+i*35,u=(X-x)/w;c.lineTo(X,y-h*Math.max(-.6,1-u*u)+Math.sin(i*.8+t2*2.1)*3)}c.lineTo(2040,1200);c.closePath()};c.save();sh(20,-6,.35);p();c.fillStyle='#faf7ee';c.lineWidth=10;c.strokeStyle='#faf7ee';c.stroke();c.fill();c.restore();c.save();p();c.clip();c.drawImage(IM.sea2,-140,y-h-170,2300,1080);const G=c.createLinearGradient(0,y-h,0,y+200);G.addColorStop(0,'rgba(16,60,130,.25)');G.addColorStop(1,'rgba(70,190,210,.28)');c.fillStyle=G;c.fillRect(0,0,W,H);for(let i=0;i<26;i++){const X=((hash(i)*2200-t*26*(1+hash(i+4)))%2200+2200)%2200-100,Y=y-h+50+hash(i+30)*(h+240),q=60+hash(i+9)*120;line([[X,Y],[X+q,Y]],4,'rgba(255,255,255,.42)')}c.restore();if(o.b)o.b();
 const P=()=>{c.beginPath();c.moveTo(-60,o.sa??780);for(let i=0;i<=40;i++){const X=-60+i*52;c.lineTo(X,(o.sa??780)+130*Math.pow(cl((1720-X)/1600),1.5)+hash(i+7)*8)}c.lineTo(2040,1200);c.lineTo(-60,1200);c.closePath()};c.save();sh(24,-8,.35);P();c.fillStyle='#faf7ee';c.fill();c.restore();c.save();c.translate(0,9);P();c.clip();c.drawImage(IM.dune,0,760,2100,420,-160,700,2400,520);c.fillStyle='rgba(255,240,205,.35)';c.fillRect(-200,700,2400,600);c.restore();if(o.f)o.f()}
const saY=x=>780+130*Math.pow(cl((1720-x)/1600),1.5)+22;
// 上から見た 1つの面。z: 寄り
function men(x,y,s,f){c.save();c.translate(x,y);sh(24,12,.5);c.fillStyle='#faf7ee';c.fillRect(-s-10,-s-10,s*2+20,s*2+20);c.shadowColor='transparent';c.beginPath();c.rect(-s,-s,s*2,s*2);c.clip();c.drawImage(IM.menA,-s,-s,s*2,s*2);if(f)f(s);c.restore()}
// ゴール
function goal(x,y,k,fl=1){at(x,y,k,()=>{c.scale(fl,1);for(let i=0;i<=6;i++){line([[-150+i*25,-230],[-190+i*32,0]],3,'rgba(255,255,255,.75)');line([[-150-i*6,-230+i*38],[0,-230+i*38]],3,'rgba(255,255,255,.75)')}for(const[a,b]of[[[0,0],[0,-235]],[[0,-235],[-150,-235]],[[-150,-235],[-190,0]]]){line([a,b],22,'#8a919c');line([a,b],16,'#fff')}})}
// ロープウェイの 箱
function gon(x,y,k,o={}){at(x,y,k,()=>{line([[0,-250],[0,-150]],26,'#faf7ee');line([[0,-250],[0,-150]],14,'#5b6472');paper(()=>c.roundRect(-34,-276,68,36,14),'#5b6472',9);paper(()=>c.roundRect(-190,-160,380,330,46),'#d9493a',16);c.save();c.beginPath();c.roundRect(-150,-126,300,176,24);c.fillStyle='#cfe8f6';c.fill();c.clip();if(o.in)o.in();c.restore();c.lineWidth=10;c.strokeStyle='#fff6e0';c.beginPath();c.roundRect(-150,-126,300,176,24);c.stroke();c.fillStyle='#fff6e0';c.fillRect(-190,84,380,22);tx('はしっこ行き',0,134,40,'#fff6e0',{f:DG})},o.r||0)}
const hatena=(x,y,z,col=YE)=>tx('？',x,y,z,col,{f:DG,sw:z*.2,st:'#15131c'});

// もしもが 地球儀を かかえる
function figG(x,y,k,d={}){const D={aL:.3,aR:1.15,...d},[a,b]=handR(x,y,k,D.aR);fig(x,y,k,D);gl(a+30*k,b-34*k,72*k,.3);hand(a,b+10*k,20*k)}
// とんがり（角のてっぺん）。切り口を ななめに置く
const YA=430,YX=960,YY=470;
function yane(t,f,o={}){uchu(t,{v:3});kiri(YX,YY+YA*1.4142,YA,{r:Math.PI/4,...o});if(f)f((q,e=1)=>[YX+e*q*.7071,YY+q*.7071])}
// 空気の つぶ
function bin(x,y,k,n,lab){at(x,y,k,()=>{c.save();sh(16,9,.35);c.fillStyle='rgba(214,236,250,.9)';c.strokeStyle='#faf7ee';c.lineWidth=16;c.beginPath();c.roundRect(-170,-230,340,460,60);c.stroke();c.fill();c.restore();for(let i=0;i<n;i++){const a=(hash(i*7)*280+(t2*18+90)*(hash(i)+.2))%280-140,b=(hash(i*7+3)*400+(t2*16+70)*(hash(i+5)+.2))%400-200;c.fillStyle='#4f9fd6';c.beginPath();c.arc(a,b,13,0,7);c.fill()}note(lab,0,300,64,{f:DG,tape:0})})}

// 岩（紙）
const iwa=(x,y,s,i=0)=>at(x,y,s/100,()=>{const q=j=>(hash(i*9+j)-.5)*22,P=[[-60,10],[-54+q(1),-38+q(2)],[-20+q(3),-70+q(4)],[24+q(5),-62+q(6)],[52+q(7),-28+q(8)],[62,10]];paper(()=>{P.forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p));c.closePath()},['#8c7c70','#7d6f66','#99897a'][i%3],9);c.fillStyle='rgba(255,255,255,.13)';c.beginPath();c.moveTo(...P[1]);c.lineTo(...P[2]);c.lineTo(-6,-26);c.closePath();c.fill();c.fillStyle='rgba(20,10,20,.16)';c.beginPath();c.moveTo(...P[3]);c.lineTo(...P[4]);c.lineTo(...P[5]);c.lineTo(4,4);c.closePath();c.fill()});
// 飛行機。a: 進む向き（右=0、上=マイナス）
const hiko=(x,y,w,a)=>spr('hikoki',x,y,w,{ay:.5,id:91,fl:1,r:a-.82});
// 太陽は まぶしい 白っぽい 黄色と 光の線（プリンや ボールに 見えないように）
function sunD(x,y,R,q=0,o={}){hiru(x,y,R*.92,q*.8)}
