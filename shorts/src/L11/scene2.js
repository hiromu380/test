// 第11号「宇宙で うごけない」の舞台と小道具
window.MATX='skinI exS spcA spcB hullT panL starN bear nekoB rockA rockB flashl marsG moonG galA tail wood smk'.split(' ');
const EPNO='第11号',SK={};
const SHM='a2 a5 a9 a14 a21 b6 b8 c1 c10 c15 c19 c20 d9 e1 e5 e9 e11 e16 e20 f8 f9 f11 g3 g7 g9 h4e h13 h21 h23 h25 j10 j17 k2 k5';
const kuro=(t,x=1560,y=300,k=.5)=>{const i=S.findIndex((s,n)=>t>=s&&t<E[n]);if(i>=0&&LN[i][0]=='clerk'&&t>=TM['v'+i]-.12)clerkS(x,y-(1-back(pr(t,TM['v'+i]-.12,TM['v'+i]+.12)))*520,k)};
const cardN=(x,y,k,s,o={})=>at(x,y,k,()=>{c.save();sh(16,9,.45);c.fillStyle=o.bg||WH;const z=o.z||110;c.font=`400 ${z}px ${DG}`;const w=c.measureText(s).width+90;c.fillRect(-w/2,-z*.75,w,z*1.5);c.restore();big_(s,0,4,z,o.col||INK)},o.r??-.02);
const walkD=(t,x,y,k,o={})=>doll(x,y-Math.abs(Math.sin(t*6.5))*9*k,k,{m:'ok',wk:Math.sin(t*6.5)*.34,aL:.22+Math.sin(t*6.5)*.24,aR:.22-Math.sin(t*6.5)*.24,...o});
const paper=(f,col,w=16)=>{c.save();sh(16,9,.4);c.beginPath();f();c.lineWidth=w;c.lineJoin=c.lineCap='round';c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='#faf7ee';c.fill();c.restore();c.beginPath();f();c.fillStyle=col;c.fill()};
const poly=P=>P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));
const disc=(x,y,r,col,w=12)=>paper(()=>c.arc(x,y,r,0,7),col,w);
const still=f=>{const q=t2;t2=0;f();t2=q};
const Z=k=>t2x-s_(k),sp=(a,n=12)=>{for(let i=0;i<n;i++)a(i,i/n)};
const clr=(t,x=420,y=490,k=.8)=>{bg('cream');clerkS(x,y,k)};
// ---- 宇宙。v: 横に流れる速さ、n: 写真、dk: 暗さ ----
function sora(t,o={}){const n=o.n||'spcA',u=((t*(o.v||4))%4400+4400)%4400;fill('#07081a');c.save();c.globalAlpha=o.a??.85;for(const e of[-1,0,1,2]){const X=e*2200-u+(o.x||0);if(X>2000||X<-2300)continue;c.save();c.translate(X,-110+(o.y||0));if(e&1){c.translate(2200,0);c.scale(-1,1)}c.drawImage(IM[n],0,0,2200,1300);c.restore()}c.restore();c.fillStyle=`rgba(8,10,38,${o.dk??.42})`;c.fillRect(-900,-900,3800,2900);
 for(let i=0;i<26;i++){const q=.4+hash(i+5),x=((hash(i+20)*2100-t*(o.v||4)*q*3)%2100+2100)%2100-90,y=hash(i+60)*1100,r=(3+hash(i)*6)*(.8+.2*Math.sin(t*2+i));c.fillStyle='#fffdf0';c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,R=j%2?r*.35:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)}c.fill()}}
// ---- さつまいも。f: 顔、cut: 切り口、hot: ゆげ ----
function imo(x,y,k,r=0,o={}){at(x,y,k,()=>{const p=()=>{c.moveTo(-150,6);c.bezierCurveTo(-130,-48,-60,-62,10,-58);c.bezierCurveTo(90,-56,130,-26,168,-4);c.bezierCurveTo(130,34,80,58,10,60);c.bezierCurveTo(-70,62,-130,46,-150,6);c.closePath()};paper(p,'#8a3b52',13);c.save();c.beginPath();p();c.clip();c.drawImage(IM.skinI,1070*0+60,330,560,420,-190,-90,400,200);c.fillStyle='rgba(120,40,40,.28)';c.fillRect(-200,-100,400,200);const g=c.createLinearGradient(0,-60,0,62);g.addColorStop(0,'rgba(255,240,220,.28)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,0,20,.4)');c.fillStyle=g;c.fillRect(-200,-100,400,200);
 if(o.cut){c.fillStyle=o.dry?'#d9c08a':'#ffc93c';c.beginPath();c.moveTo(70,-90);for(let i=0;i<=6;i++)c.lineTo(70+(i%2?16:-6),-66+i*22);c.lineTo(230,90);c.lineTo(230,-90);c.fill()}if(o.ice){c.fillStyle='rgba(200,235,255,.45)';c.fillRect(-200,-100,400,200)}c.restore();
 if(o.f){for(const e of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(e*34+10,-10,17,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(e*34+10+(o.dx??-6),-8,9,0,7);c.fill()}if(o.f==2){c.fillStyle='#7a1f22';c.beginPath();c.ellipse(10,26,13,6+8*Math.abs(Math.sin(t2*9)),0,0,7);c.fill()}else pen([[-2,24],[22,24]],5,INK,1,611)}if(o.ice)for(let i=0;i<5;i++)star4(-110+i*62,-30+(i%2)*44,9,'#fff')},r);if(o.hot)steam(x,y-60*k,.7,t2,3)}
const star4=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,R=j%2?r*.3:r;c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)}c.fill()};
// くつ・スプーン・消火器・懐中電灯
const kutu=(x,y,k,r=0)=>at(x,y,k,()=>{paper(()=>{c.moveTo(-52,-46);c.quadraticCurveTo(-20,-36,0,-50);c.quadraticCurveTo(20,-14,64,-8);c.quadraticCurveTo(82,2,78,26);c.lineTo(-58,26);c.closePath()},'#fff',12);c.fillStyle='#e5342c';c.fillRect(-58,16,136,12);pen([[4,-26],[22,-34]],5,'#8892a8',1,621);pen([[18,-14],[36,-22]],5,'#8892a8',1,622);c.fillStyle='#ffd23f';c.beginPath();c.arc(-30,-10,11,0,7);c.fill()},r);
const spoon=(x,y,k,r=0)=>at(x,y,k,()=>{paper(()=>c.roundRect(-8,0,16,150,8),'#c9ced8',9);paper(()=>c.ellipse(0,-30,30,42,0,0,7),'#d9dde6',9);c.fillStyle='rgba(90,100,120,.35)';c.beginPath();c.ellipse(3,-28,18,28,0,0,7);c.fill()},r);
const shoka=(x,y,k,r=0,o=0)=>at(x,y,k,()=>{const i=IM.exS,w=250,h=w*i.height/i.width;c.save();sh(14,8,.45);if(o){c.beginPath();c.rect(-26,-h,400,h*2);c.clip()}c.drawImage(i,-w*.68,-h/2,w,h);c.restore();c.fillStyle='#e5342c';c.fillRect(-14,-92,70,146);c.fillStyle='#fffdf4';c.fillRect(-12,-66,66,84);big_('消火',21,-38,28,RE);big_('用',21,-4,28,RE)},r);
// ガスのけむり。from→向き a。q: 強さ、col
function gasP(t,x,y,a,q,o={}){if(q<=0)return;const L=o.L||520,n=o.n||16;for(let i=0;i<n;i++){const u=(t*(o.sp||1.6)+i/n)%1;fade((1-u)*q*.95,()=>{const w=a+(hash(i)-.5)*(o.w||.5),d=u*L,r=(16+u*(o.R||80));c.fillStyle=o.col||'#f4f6fa';c.beginPath();c.arc(x+Math.cos(w)*d,y+Math.sin(w)*d,r,0,7);c.fill()})}}
// おなら。a0: 始まり
function ona(t,a0,x,y,a,k=1,n=5){const u=t-a0;if(u<0||u>3.2)return;for(let i=0;i<n;i++){const q=out(Math.min(1,u*1.1)),d=(46+i*40)*q*k+u*16*k,w=a+(i-(n-1)/2)*.16;fade(Math.min(1,u*8)*(1-pr(u,1.6,3.2)),()=>{at(x+Math.cos(w)*d,y+Math.sin(w)*d,k*(.6+1.15*q)*(1-.07*i),()=>{c.save();sh(10,5,.25);c.beginPath();for(const[X,Y,R]of[[-22,4,24],[8,-12,28],[30,8,20],[2,14,22]]){c.moveTo(X+R,Y);c.arc(X,Y,R,0,7)}c.fillStyle='#e6dc74';c.fill();c.restore()},Math.sin(t+i)*.2)})}}
// ---- うちゅう服のもしも。(x,y) は体のまん中。o: r 回転、sh くつの数、imo 左手のいも、pf ふくらみ、hs ホース、ex 消火器、lt 懐中電灯、gas ヘルメットの中 ----
const hL=a=>[-58-Math.sin(a)*112,-24+Math.cos(a)*112],hR=a=>[58+Math.sin(a)*112,-24+Math.cos(a)*112];
function astro(x,y,k,d={},o={}){at(x,y,k,()=>{const n=o.sh??2;let aL=d.aL??.25,aR=d.aR??.25;if(o.imoF&&aL>1.85)aL=1.85+(aL-1.85)*.15;if(o.ex){const L=aL>1,R=aR>1;if(!R)aR=o.nz==1?.8:-.28;if(!L)aL=o.nz==-1?.8:-.42}
 paper(()=>c.roundRect(-98,-34,196,150,26),'#e8ebf0',14);if(o.hs){line([[70,96],[150,120],[190,104]],34,'#faf7ee');line([[70,96],[150,120],[190,104]],20,'#5b6472');line([[178,108],[206,98]],36,'#e8742a')}
 if(o.pf){const q=o.pf;c.save();sh(16,9,.4);c.fillStyle='#faf7ee';c.beginPath();c.ellipse(0,40,88+70*q,104+34*q,0,0,7);c.fill();c.restore()}
 if(o.imo&&!o.imoF)imoH(aL,o);
 doll(0,225,1,{m:'ok',...d,aL,aR});
 if(o.pf){const q=o.pf;c.fillStyle='#ffae1a';c.beginPath();c.ellipse(0,38,72+66*q,92+28*q,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-34-20*q,4,18,34,.4,0,7);c.fill()}
 for(const e of[-1,1])if((e<0?1:2)>n)at(e*30,90,1,()=>{c.fillStyle='#e8574a';c.beginPath();c.roundRect(-21,100,51,34,14);c.fill();c.fillStyle='#fff';c.fillRect(-20,108,48,7);c.fillRect(-20,121,48,7)},e*-.06-e*(d.wk||0)*-1*(e<0?1:1)*0+(e<0?.06+(d.wk||0):-.06-(d.wk||0))-e*-.06);
 c.save();c.lineWidth=17;c.strokeStyle='#faf7ee';sh(10,5,.3);c.beginPath();c.arc(0,-134,132,0,7);c.stroke();c.restore();c.lineWidth=8;c.strokeStyle='#9fb4cc';c.beginPath();c.arc(0,-134,130,0,7);c.stroke();c.fillStyle=o.gas?`rgba(220,205,70,${.42*o.gas})`:'rgba(190,225,255,.13)';c.beginPath();c.arc(0,-134,126,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=11;c.lineCap='round';c.beginPath();c.arc(0,-134,106,-2.75,-2.1);c.stroke();paper(()=>c.roundRect(-66,-34,132,26,12),'#dfe4ec',8);
 if(o.imoF)imoH(aL,o);
 if(o.lt){const[a,b]=hR(aR);at(a,b,1,()=>{paper(()=>c.roundRect(-34,-15,84,30,8),'#3a3f4d',8);paper(()=>poly([[48,-15],[80,-27],[80,27],[48,15]]),'#ffd23f',8)},o.la??0);hand(a,b,20)}
 if(o.shH){const[a,b]=hR(aR);kutu(a+8,b-14,.8,o.kr??.1);hand(a,b,20)}
 if(o.ib)imo(0,66,.62,-.12);if(o.ex){const z=o.nz||0,H=z?[z*138,54]:[-92,150],h=z?[[34,22],[z>0?96:-40,-6],H]:[[20,22],[-70,20],[-96,84],H];imo(-84,66,.5,1.25);shoka(24,104,.82,o.er??0,1);curve(h,20,'#faf7ee');curve(h,12,'#4a5264');at(H[0],H[1],1,()=>{paper(()=>poly([[-6,-9],[46,-19],[46,19],[-6,9]]),'#6b7488',7)},z>0?0:z<0?Math.PI:1.5);for(const[a,b]of[aL<=1&&hL(aL),hR(aR)].filter(Boolean))hand(a,b,20)}},o.r||0)}
const imoH=(aL,o)=>{const[a,b]=hL(aL);imo(a-(o.imoF?24:14),b+4,Math.min(.7,o.ik??.62),o.imoF?1.35:o.ir??-.5,o.io||{});if(o.imoF)hand(a,b,20)};
// 大きなアップ。さけぶ絵と、ふつうの絵
function kao(t,col,d={},o={}){if(IM[col])bg(col);else fill(col);if(o.sora)sora(t,o.sora);if(o.ray)rays(o.ray);if(o.f0)o.f0();cam(960,540,1+.02*pr(t,o.a||t,(o.a||t)+2.5),()=>astro(960+(o.dx||0),o.y??760,2.35,{m:'flat',aL:.2,aR:.2,...d},{r:o.r||0,...o.o}));if(o.f)o.f();rim(o.rim||'kraft',918)}
function saku(t,k,d={},o={}){const n=shout.m[TM.id[k]]??0,q=back(pr(t,v_(k)-.12,v_(k)+.12)),B=['navy','kraft','#d8543a','#2f8f86'][n];if(B[0]=='#')fill(B);else bg(B);rays([YE,RE,'#ffe9b0','#fff6dc'][n]);const j=t<e_(k)?Math.sin(t*46)*5:0;at(960+j,mix(1300,[760,800,740,790][n]+(o.y||0),q),[2.2,2.5,2.1,2.65][n]*(o.k||1),()=>astro(0,0,1,{m:'wow',aL:2.5,aR:2.5,...d},o.o||{}),[0,-.06,.05,.07][n]+(o.r||0));if(o.f)o.f();rim(['kraft','navy','cream','navy'][n],918)}
// ---- やきいもの船。(x,y) まん中。o: bear とびらの人、sg けむり、st 石を見せる、sup くっついた物 ----
function fune(t,x,y,k,o={}){at(x,y+Math.sin(t*.9)*7*k,k,()=>{for(let i=0;i<5;i++){const u=(t*.25+i/5)%1;if(o.sg===1)fade(.8*(1-u),()=>puff(-250-u*120,-300-u*170,46+u*70,40+i))}
 paper(()=>c.roundRect(-300,-330,96,170,14),'#5b6472',14);paper(()=>c.roundRect(-318,-350,132,40,12),'#e8742a',12);
 for(const e of[-1,1])paper(()=>poly([[-420,e*70],[-560,e*70-50],[-560,e*70+50]]),'#8c93a1',14);if(o.fire)for(const e of[-1,1])gasP(t,-560,e*70,Math.PI,o.fire,{L:260,n:9,R:36,col:e<0?'#ffd23f':'#ff9b3a',w:.3});
 const P=()=>c.roundRect(-440,-190,880,380,180);paper(P,'#c8ccd4',18);c.save();c.beginPath();P();c.clip();c.drawImage(IM.hullT,-460,-220,940,560);c.fillStyle='rgba(232,150,70,.20)';c.fillRect(-460,-220,940,560);c.fillStyle='#c2371f';c.fillRect(-460,96,940,46);c.fillStyle='#ffc21f';c.fillRect(-460,142,940,12);c.restore();
 // 石の窓
 paper(()=>c.roundRect(-330,-70,300,140,30),'#2a2020',14);c.save();c.beginPath();c.roundRect(-330,-70,300,140,30);c.clip();for(let i=0;i<15;i++){const X=-320+(i%6)*56+(Math.floor(i/6)%2)*26,Y=62-Math.floor(i/6)*42;c.save();c.beginPath();c.ellipse(X,Y,36,27,hash(i)*2,0,7);c.clip();c.drawImage(IM.rockA,X-90-hash(i)*60,Y-60,240,160);c.fillStyle=`rgba(255,120,40,${.22+.1*Math.sin(t*2+i)})`;c.fillRect(X-90,Y-60,240,160);c.restore()}for(let i=0;i<3;i++)imo(-270+i*92,-42,.32,.1-i*.12);c.restore();
 // とびら
 paper(()=>c.arc(210,0,128,0,7),'#5b6472',14);c.save();c.beginPath();c.arc(210,0,108,0,7);c.fillStyle='#6b3a22';c.fill();c.clip();glow(210,20,190,.9,'255,190,90');if(o.bear)bearX(196+(o.bdx||0),148,250,o.bo||{});if(o.in)o.in();c.restore();
 // のれん
 for(let i=0;i<4;i++){c.save();c.translate(96+i*57,-156);c.rotate(Math.sin(t*1.6+i)*.05);c.fillStyle='#faf7ee';c.fillRect(-2,-2,61,60);c.fillStyle='#c2371f';c.fillRect(2,0,53,54);big_('やき芋屋'[i],28,29,40,'#fff');c.restore()}
 if(o.sup!==0){spoon(-60,150,.62,1.9);spoon(330,120,.55,-2.4);imo(-330,164,.34,.3,{cut:1});c.save();at(20,176,.7,()=>paper(()=>{c.moveTo(-40,-20);c.lineTo(20,-20);c.lineTo(26,20);c.lineTo(-44,16);c.closePath()},'#ffc93c',9),.2);c.restore()}
 if(o.f)o.f()},o.r||0)}
function bearX(x,y,w,o={}){const tk=talk('bear')&&!o.mute,b=tk?Math.abs(Math.sin(t2*13))*w*.012:0;at(x,y-b,1,()=>{spr('bear',0,0,w,{id:900});const X=w*.128,Y=-w*.83;if(tk||o.op){c.fillStyle='#5c2420';c.beginPath();c.ellipse(X,Y+w*.15,w*.024,w*.017+b*.5,0,0,7);c.fill()}if(o.f)o.f(w)},o.r??Math.sin(t2*1.7)*.012)}
// 船の中。石の上のいも
function naka(t,f,o={}){c.drawImage(IM.panL,-60,-120,2100,1240);c.fillStyle='rgba(70,34,14,.45)';c.fillRect(-900,-900,3800,2900);glow(960,760,900,.45,'255,170,80');
 if(o.win!==0){paper(()=>c.arc(300,300,190,0,7),'#5b6472',18);c.save();c.beginPath();c.arc(300,300,164,0,7);c.clip();c.drawImage(IM.spcA,-100,0,1100,650);c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=12;c.beginPath();c.arc(300,300,140,-2.6,-1.9);c.stroke()}
 if(o.bear!==0)bearX(o.bx??1420,890,560,o.bo||{});if(f)f();
 if(o.ishi!==0){paper(()=>{c.moveTo(o.ix??1020,770);c.lineTo(2100,770);c.lineTo(2100,1200);c.lineTo((o.ix??1020)+30,1200);c.closePath()},'#4a3428',18);for(let i=0;i<26;i++){const X=(o.ix??1020)+60+(i%13)*76+(i>12?34:0),Y=i>12?800:762;c.save();sh(8,4,.4);c.beginPath();c.ellipse(X,Y,48,34,hash(i)*2,0,7);c.fillStyle='#5a5048';c.fill();c.restore();c.save();c.beginPath();c.ellipse(X,Y,46,32,hash(i)*2,0,7);c.clip();c.drawImage(IM[i%2?'rockA':'rockB'],X-120-hash(i)*90,Y-90,330,230);c.fillStyle=`rgba(255,110,40,${.2+.1*Math.sin(t*2.2+i)})`;c.fillRect(X-90,Y-60,240,160);c.restore()}for(let i=0;i<(o.n??0);i++)imo((o.ix??1020)+190+i*210,716,.62,(hash(i)-.5)*.4,{hot:1})}
 if(o.f2)o.f2()}
// ---- 船までのきょり ----
const DP=[['a20',10],['e4',10],['e6',9],['e6a',9],['e7',6],['e13',2],['e14',0],['e16',6],['e18',26],['e19',30],['g2',30],['g6',30,.55],['g11',400],['h0',2000],['h7',9000],['h11',10000],['h20',10000,2.4],['h22',14],['h24',10],['j7',10]];
const kyo=t=>{let a=DP[0],b=null;for(const q of DP){if(s_(q[0])+(q[2]||0)<=t)a=q;else{b=q;break}}return b?a[1]*Math.pow((b[1]||.4)/(a[1]||.4),pr(t,s_(a[0])+(a[2]||0),s_(b[0])+(b[2]||0))):a[1]};
const meter=(t,d=kyo(t))=>at(330+(window.VX||0),112,1,()=>{const s=d>=1000?(d/1000).toFixed(d<3000?1:0)+'km':Math.round(d)+'m';c.save();sh(14,8,.45);c.fillStyle=WH;c.fillRect(-250,-60,530,120);c.restore();c.fillStyle='#c2371f';c.fillRect(-250,-60,226,120);big_('船まで',-137,2,58,'#fff');tx(s,262,4,s.length>3?64:80,INK,{f:DG,al:'right'})},-.02);
// 船ともしもの、ならび。L: 船が左、R: 船が右
const A10=[1420,560,.82],F10=[470,560,.80];
function soto(t,f,o={}){sora(t,{v:o.v??3,n:o.n,...o.s});fune(t,o.fx??F10[0],o.fy??F10[1],o.fk??F10[2],{bear:0,...o.fo});if(f)f();if(o.m!==0)meter(t)}
// 引きあう矢印など
const yaj=(a,b,w,col,u=1,id=70)=>arrow(a,b,w,col,u,id);
// 紙のネコ。r: 前半分の回転、q: 後ろ半分の回転（0 上むき〜1 下むき）
function neko(x,y,k,p,q,r=0){at(x,y,k,()=>{const col='#2f2d36',half=(e,u)=>{const f=Math.cos(u*Math.PI);at(e*78,0,1,()=>{for(const z of[-24,24]){const L=[[z,0],[z+e*8,-f*118]];line(L,38,'#faf7ee');line(L,24,col);c.fillStyle='#fff';c.beginPath();c.arc(z+e*8,-f*122,15,0,7);c.fill()}})};half(-1,p);half(1,q);curve([[150,0],[230,-30],[240,-110],[290,-120]],34,'#faf7ee');curve([[150,0],[230,-30],[240,-110],[290,-120]],20,col);paper(()=>c.ellipse(0,0,168,62,0,0,7),col,14);for(let i=0;i<4;i++)line([[-70+i*48,-46],[-64+i*48,-20]],7,'#45424f');
 at(-190,Math.cos(p*Math.PI)*18,1,()=>{const g=Math.cos(p*Math.PI);c.scale(1,g<0?1:-1);for(const e of[-1,1])paper(()=>poly([[e*20,-50],[e*58,-92],[e*64,-28]]),col,10);paper(()=>c.arc(0,0,68,0,7),col,12);for(const e of[-1,1]){c.fillStyle='#ffd23f';c.beginPath();c.ellipse(e*26,-6,14,15,0,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.ellipse(e*26,-6,5,13,0,0,7);c.fill()}c.fillStyle='#e58a8a';c.beginPath();c.arc(0,14,8,0,7);c.fill();for(const e of[-1,1])for(const j of[0,1])line([[e*30,18+j*10],[e*84,12+j*18]],3,'#fff')})},r)}
// ひも。u: たるみ
function himo(t,[a,b],u=1){const m=[mix(a[0],b[0],.5),mix(a[1],b[1],.5)+190*u+Math.sin(t*1.3)*14*u];curve([a,m,b],22,'#faf7ee');curve([a,m,b],11,'#c98a3a')}
const himoK=(x,y,k,q=0)=>at(x,y,k,()=>{if(q<=0){for(const e of[-1,1])paper(()=>c.ellipse(e*22,-6,22,12,e*-.4,0,7),'#c98a3a',7);disc(0,0,9,'#a86d24',5)}else{line([[0,0],[30,-18],[48,6]],20,'#faf7ee');line([[0,0],[30,-18],[48,6]],10,'#c98a3a')}});
const fill2=col=>{c.fillStyle=col;c.fillRect(0,0,W,H)};
// 日めくり
const hiD=(t,n,a,x=960,y=230,k=1)=>at(x,y,k*mix(1.12,1,out(pr(t,a,a+.2))),()=>{c.save();sh(18,10,.5);c.fillStyle='#faf7ee';c.fillRect(-130,-140,260,290);c.restore();c.fillStyle='#c2371f';c.fillRect(-130,-140,260,58);for(const e of[-1,1]){c.fillStyle='#5b6472';c.beginPath();c.arc(e*70,-112,10,0,7);c.fill()}big_(n+'',-30,34,130,INK);tx('日目',74,72,46,INK)},.03);
// かいちゅう電灯の光（右へ）
function hikari(t,x,y,a){if(a<=0)return;c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient(x,0,x+700,0);g.addColorStop(0,`rgba(255,240,170,${.75*a})`);g.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,y-22);c.lineTo(x+760,y-230);c.lineTo(x+760,y+230);c.lineTo(x,y+22);c.fill();c.restore();glow(x,y,150,.6*a)}
// 丸い矢印。s: 向き
function maru(x,y,r,col,q,s,z){if(q<=0)return;const a0=z??(s>0?-2.4:-.7),a=a0+s*q*1.7;c.save();c.lineWidth=20;c.strokeStyle=col;c.lineCap='round';c.beginPath();c.arc(x,y,r,a0,a,s<0);c.stroke();c.restore();if(q>.5)for(const e of[-1,1])line([[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a-s*44/r)*(r+e*42),y+Math.sin(a-s*44/r)*(r+e*42)]],20,col)}
// 消火器の使いみち
function kai3(t,n,q){bg('cream');const A=[['止まる',560],['帰る',960],['船で 止まる',1360]];A.forEach(([s,x],i)=>{panel(x,440,340,480,i<n?'#ffe9b0':'#e3dcc8',()=>{fade(i<n?1:.4,()=>shoka(10,0,1.08))},[-.02,.015,-.015][i]);if(i<n)note(s,x,760,60,{r:.02,tape:0,bg:'#ffd23f'});else if(q&&i==n)big_('？',x,770,120,RE)});clerkS(210,250,.5)}
// 時計。h: 時間
const tokei=(t,x,y,k,h)=>at(x,y,k,()=>{paper(()=>c.arc(0,0,110,0,7),'#fffdf4',18);for(let i=0;i<12;i++)line([[Math.sin(i*P2/12)*84,-Math.cos(i*P2/12)*84],[Math.sin(i*P2/12)*96,-Math.cos(i*P2/12)*96]],7,INK);line([[0,0],[Math.sin(h*P2/12)*54,-Math.cos(h*P2/12)*54]],13,INK);line([[0,0],[Math.sin(h*P2)*80,-Math.cos(h*P2)*80]],8,RE);disc(0,0,8,INK,0)});
// くつしたの人形（船の中。くつは、もうない）
const dollS=(x,y,k,d={})=>{doll(x,y,k,d);at(x,y-285*k,k,()=>{for(const e of[-1,1])at(e*30,150,1,()=>{c.fillStyle='#e8574a';c.beginPath();c.roundRect(-21,100,51,34,14);c.fill();c.fillStyle='#fff';c.fillRect(-20,108,48,7);c.fillRect(-20,121,48,7)},-e*(.06+(d.wk||0)))},d.lean||0)};
const hoshi=(x,y,R,n,a=0)=>{glow(x,y,R*1.7,.25,'255,190,140');disc(x,y,R,'#a0522d',14);c.save();c.beginPath();c.arc(x,y,R,0,7);c.clip();c.translate(x,y);c.rotate(a);c.drawImage(IM[n],-R*1.5,-R*1.1,R*3,R*2.2);c.rotate(-a);const g=c.createRadialGradient(-R*.4,-R*.4,R*.2,0,0,R*1.15);g.addColorStop(0,'rgba(255,240,220,.18)');g.addColorStop(.6,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(6,4,24,.78)');c.fillStyle=g;c.fillRect(-R,-R,R*2,R*2);c.restore()};
