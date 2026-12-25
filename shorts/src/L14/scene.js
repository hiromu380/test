// 第14号「水の上を 歩きたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['サテ',880,545,'a2','#cfe0fa'],['もしも',1330,330,'a4','#ffe0a0'],['黒井',250,640,'a7','#fbf7ec',.04]];
const CUT={a0:'i:960:560',a14:'w:cream',a15:'w:kraft',a17:'w:navy',b1:'w:cream',b4:'w:kraft',b11:'w:cream',b13:'w:kraft',c1:'i:960:560',c2:'w:cream',c5:'w:kraft',c7:'w:cream',c10:'w:kraft',c14:'w:cream',c15:'w:navy',x1:'i:960:560',x4:'w:cream',x8:'w:kraft',x11:'w:navy',d1:'i:960:560',d2:'w:navy',d4:'w:cream',d6:'w:navy',d9:'w:cream',d11:'w:cream',d12:'w:kraft',d14:'w:navy',d18:'w:cream',d18b:'w:cream',d19:'w:navy',e2:'w:cream',e3:'w:kraft',e4:'w:cream',e7:'w:kraft',e8:'w:cream',e9:'w:kraft',e12:'w:cream',e14:'w:cream',e22:'w:navy',f1:'i:960:560',f2:'w:cream',f4:'w:navy',f6:'w:cream',f7:'w:navy',f8:'w:cream',f9:'w:navy',f13:'w:navy',g0:'i:1100:560',g3a:'w:kraft',g8:'w:cream',g10:'w:navy',g13:'w:cream',g15:'w:navy',h0:'i:960:560',h11:'w:kraft',h12a:'w:cream',h13:'w:kraft',h15:'w:cream',k0:'w:cream',k2:'w:kraft'};
const HB=[['#2f7fb0','#3a8ec0'],['#5f8f3a','#6d9e47'],['#c8862c','#d6983e'],['#b8452f','#c9583f'],['#8a7a5c','#998969'],['#1c2450','#28316a'],['#46598f','#566ba4']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['うきます','1歩 1km','水を けります','はしります','まぜます','月へ いきます','お待ちください'][n-1],b=>{const y=b*24;
 if(n==1){pkutu(1240,560-y,1.25,-.05);pkutu(1620,600-(24-y),1.25,.05)}
 if(n==2){amenbo(1420,470-y,1.35,t,{go:1});kiro(1000,1900,820,90)}
 if(n==3){const q=(u*.55)%1;for(const e of[0,1,2])wan(1080+e*300,760,70,.6);ball(0,0,0);at(mix(980,1900,q),720-Math.abs(Math.sin(q*Math.PI*3))*(300-150*q),1,()=>paper(()=>c.ellipse(0,0,92,30,0,0,7),'#8a8f9a',14),-.2)}
 if(n==4)toka(1420,880-y,1.25,t);
 if(n==5){bouru(1420,620,1.0,()=>ude(-90-Math.abs(Math.sin(u*6))*150,1.5,1))}
 if(n==6){c.drawImage(IM.moonL,1090,130,680,680);doll(1430,300-y+60,.62,{m:'wow',aL:1.8,aR:1.8})}
 if(n==7){for(const[f,x,Y,k]of[['leafO',1180,430,250],['leafY',1600,340,230]])spr(f,x,Y+y+100,k,{r:Math.sin(u*2)*.2,ay:.5});at(1430,800,1,()=>{for(let j=0;j<6;j++){c.save();c.rotate(j*Math.PI/3+u*.4);line([[0,0],[0,-150]],20,'#fff');line([[0,-100],[-38,-138]],14,'#fff');line([[0,-100],[38,-138]],14,'#fff');c.restore()}})}},{bp:[132,120,138,150,112,84,72][n-1]});
const kao=(t,k,d,f)=>shout(t,d,f);
const DX=1320,DY=912;
const mo=(x,y,k,o)=>doll(x??DX,y??DY,k??1.2,o);
// 走る場面
function hasi_(t,u,o={}){mizu(t,{sc:u*(o.v||1700),s:o.s,f:()=>{const x=o.x??900;for(let i=0;i<5;i++){const q=((u*3.4+i/5)%1);bsya(x-60-q*160,850,q,.62*(o.sp??1),o.s=='k'?'#f6f1e6':undefined)}if(o.ln!==0)spd(t,12,'rgba(255,255,255,.5)',160,780,3000);haku(x,846,1.25,{hz:o.hz||22,run:1,m:o.m||'wow',bo:16});if(o.b!==0)bkutu(x,858,1.25,t,1,Math.sin(t2x*(o.hz||22))*.63);if(o.f)o.f()}})}
// しずむ人。u: 0〜1、d: 深さ
function sizu(t,x,u,d,o={}){mizu(t,{s:o.s,b:()=>doll(x,850+d*u,1.25,{m:'wow',aL:1.0+u*1.4,aR:1.0+u*1.4,...o.d}),f:()=>{if(o.f)o.f()}})}
const HY1=846;
const KEY={
 // ---- 先出し ----
 o0(t){hasi_(t,Z('o0'),{x:mix(-200,900,eio(pr(Z('o0'),0,1.1)))})},
 o1(t){kao(t,'o1',{aL:2.6,aR:2.6,m:'wow'},()=>{for(const e of[250,1670])bsya(e,860,(t*1.7+(e>900?.4:0))%1,1.1)})},
 o2(t){hasi_(t,Z('o0'),{x:900,f:()=>{kuro(t,1530,330,.75)}})},
 o3(t){kao(t,'o3',{aL:2.0+Math.sin(t*22)*.5,aR:2.0-Math.sin(t*22)*.5,m:'wow'})},
 ttl(t){const u=Z('ttl');mizu(t,{wy:840,f:()=>{haku(mix(-150,2100,pr(u,.0,3.8)),868,.62,{hz:13,run:1});}});[...'水の上を'].forEach((q,i)=>at(510+i*300,170,back(pr(u,.1+i*.09,.32+i*.09)),()=>{c.save();sh(18,10,.45);c.fillStyle=WH;c.fillRect(-134,-124,268,248);c.restore();big_(q,0,8,200,INK)},jit(i+40,.05)));cardN(960,395,back(pr(u,.9,1.15)),'歩きたい',{z:180,col:RE,r:-.03})},
 // ---- 1. ボール ----
 a0(t){const u=Z('a0'),q=pr(u,1.6,2.7),k=pr(u,1.25,1.6);kishi(t,()=>{mo(DX,DY,1.2,{m:u>2.6?'wow':'ok',aL:.6,aR:u>1.5?1.6:.6,wk:u>1.2&&u<2.0?-.7*Math.sin(k*Math.PI):0,lean:u<1.6?.04:0});if(q<=0)ball(1210+0*k,884-Math.abs(Math.sin(u*5))*(u<1.2?70:0),46,{ro:u*2});else if(q<1)ball(mix(1210,720,q),mix(870,690,q)-Math.sin(q*Math.PI)*430,46,{ro:-u*9})},{b:()=>{if(q>=1){ball(720,668+Math.sin(t*2.2)*5,46,{ro:Math.sin(t*1.4)*.2});bsya(720,700,pr(u,2.7,3.7),.9);wan(720,694,70,.5)}},kamo:[1000,640]})},
 a1(t){cam(1220,640,1.3,()=>kishi(t,()=>mo(DX,DY,1.2,{m:'wow',aL:.3,aR:.3}),{ball:[720,700]}))},
 a2(t){kishi(t,()=>{mo(DX,DY,1.2,{m:'wow',aL:.3,aR:.3});fieldS(880,330,.75)},{ball:[720,700],kamo:[1000,640]})},
 a3(t){const u=Z('a3'),a=eio(pr(u,.0,.8)),b=eio(pr(u,1.0,2.0));const X=mix(mix(880,730,a),1030,b),Y=mix(mix(330,520,a),500,b);kishi(t,()=>{if(u>.85)ball(X,Y+128,46);fieldS(X,Y,.7);mo(DX,DY,1.2,{m:u>1.6?'angry':'wow',aL:.3,aR:.3});if(u<.95&&u>.8)bsya(720,700,(u-.8)*4,.4)},{ball:u<.85?[720,700]:0,kamo:[1000,640]})},
 a4(t){kishi(t,()=>{ball(1030,610,46);fieldS(1030,500,.7);mo(DX,DY,1.2,{m:'angry',aL:1.5,aR:.5})},{kamo:[1000,640]})},
 a5(t){cam(1260,620,1.25,()=>kishi(t,()=>{fieldS(960,470,.6);const h=handR(DX,DY,1.2,1.5);mo(DX,DY,1.2,{m:'angry',aL:.6,aR:1.5});ball(h[0]+44,h[1]-10,46)}))},
 a6(t){const u=Z('a6'),q=pr(u,.35,1.15);kishi(t,()=>{mo(DX,DY,1.2,{m:'ok',aL:mix(2.6,.8,pr(u,.2,.4)),aR:.3});if(q<1)ball(q<=0?mix(1200,1160,pr(u,0,.2)):mix(1160,720,q),q<=0?560:mix(560,690,q)-Math.sin(q*Math.PI)*170,46,{ro:-u*7})},{b:()=>{if(q>=1)ball(720,668,46);bsya(720,700,pr(u,1.15,1.95),.8)}})},
 a7(t){kishi(t,()=>{mo(DX,DY,1.2,{m:'ok',aL:.4,aR:.4});clerkS(400,400,.85)},{ball:[720,700]})},
 a8(t){kao(t,'a8',{aL:.6,aR:2.7,m:'ok'})},
 a9(t){const u=Z('a9'),s=pr(u,1.25,1.9),st=pr(u,.5,1.2);mizu(t,{b:()=>{if(u>=1.25)doll(mix(1180,1080,.8),850+520*s*s,1.25,{m:'wow',aL:1+s*1.7,aR:1+s*1.7})},f:()=>{ball(480,800+Math.sin(t*2)*5,58,{ro:.2});wan(480,840,90,.5);if(u<1.25)doll(mix(1180,1100,st),850-Math.sin(st*Math.PI)*70,1.25,{m:u<.5?'angry':'ok',aL:.9,aR:.9,wk:Math.sin(st*Math.PI)*.8});paper(()=>{kisiP()},'#5f8a3c',16);c.save();c.beginPath();kisiP();c.clip();c.drawImage(IM.lawn,1100,800,1100,500);c.restore();if(u<1.25&&st<.35)doll(mix(1180,1100,st),850-Math.sin(st*Math.PI)*70,1.25,{m:u<.5?'angry':'ok',aL:.9,aR:.9,wk:Math.sin(st*Math.PI)*.8});bsya(1090,850,pr(u,1.35,2.35),1.25);if(u>2)for(let i=0;i<4;i++){const q=((u*1.3+i/4)%1);fade(1-q,()=>{c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=5;c.beginPath();c.arc(1060+i*20,900-q*60,8+i*3,0,7);c.stroke()})}}})},
 a10(t){mizu(t,{f:()=>{ball(480,800+Math.sin(t*2)*5,58,{ro:.2});clerkS(1080,430,.95);const q=(t*1.1)%1;wan(1080,850,40+q*140,1-q)}})},
 a10a(t){nure(t,{m:'worry'})},a11(t){nure(t,{m:'worry',aL:.4,aR:1.2})},
 a12(t){kyo(t,()=>{clerkS(330,360,.62);asi2(t,pr(t,v_('a12')+.6,v_('a12')+1.4),0)})},
 a13(t){kao(t,'a13',{aL:2.5,aR:2.5,m:'ok'})},
 a14(t){kyo(t,()=>{clerkS(330,360,.62);asi2(t,1,pr(t,v_('a14')+.2,v_('a14')+.9));cardN(1500,690,back(pr(t,v_('a14')+.5,v_('a14')+.75)),'100分の1',{z:80,col:RE})})},
 a15(t){kishi(t,()=>mo(DX,DY,1.2,{m:'worry',aL:1.6,aR:.4}),{kamo:[840,690],ball:[560,740]})},
 a16(t){const z=eio(pr(Z('a16'),.2,1.6));cam(960,mix(560,600,z),mix(1,1.12,z),()=>mizu(t,{b:()=>{spr('kamoS',960,890+Math.sin(t*2)*5,900,{id:72});},f:()=>{wan(930,846,470,.55);kuro(t,440,330,.6)}}))},
 a17(t){kao(t,'a17',{aL:1.4,aR:2.6})},
 // ---- 2. うく くつ ----
 b1(t){kyo(t,()=>{clerkS(330,360,.62);const n=Math.floor(15*pr(t,v_('b1')+.1,v_('b1')+1.5));for(let i=0;i<n;i++)petto(720+(i%5)*190,330+Math.floor(i/5)*230,.86,jit(i,.03));})},
 b2(t){kao(t,'b2',{aL:1.8,aR:1.8,m:'ok'})},
 b3(t){kyo(t,()=>{clerkS(960,330,.72);pkutu(560,690,1.15,-.02);pkutu(1360,690,1.15,.02);cardN(960,800,back(pr(t,v_('b3')+.3,v_('b3')+.55)),'2つで 30本',{z:84,col:RE})})},
 b4(t){kishi(t,()=>{doll(980,752,1.1,{m:'wow',aL:.6,aR:.6});pkutu(830,742,.86);pkutu(1070,742,.86);fieldS(1520,330,.85)},{b:()=>0})},
 b5(t){const u=Z('b5'),y=768+Math.sin(t*2.6)*9,k=1-pr(u,.6,2.6);pk(t,y,150,{aL:1.3+Math.sin(t*9)*.7*k,aR:1.3-Math.sin(t*9)*.7*k,m:u<1.8?'worry':'ok',lean:Math.sin(t*4)*.14*k})},
 b6(t){kao(t,'b6',{aL:2.6,aR:2.6,m:'ok'})},
 b7(t){pk(t,768+Math.sin(t*2.6)*9,150,{aL:.6,aR:.6,m:'ok'},()=>kuro(t,1540,300,.8))},
 b8(t){const u=Z('b8'),q=eio(pr(u,.5,3.3));pk(t,768+q*46+Math.sin(t*2.6)*6,150+q*290,{aL:1.2+Math.sin(t*12)*.7,aR:1.2-Math.sin(t*12)*.7,m:u>.9?'wow':'ok'})},
 b9(t){pk(t,804+Math.sin(t*22)*4,470,{aL:1.7+Math.sin(t*24)*.6,aR:1.7-Math.sin(t*24)*.6,m:'wow'})},
 b10(t){const u=Z('b10'),q=pr(u,.1,.55);mizu(t,{b:()=>{if(q<1)doll(960,900+500*q*q,1.25,{m:'wow',aL:2.7,aR:2.7})},f:()=>{pkutu(420-40*q,806,1.0,-.2);pkutu(1500+40*q,806,1.0,.2);bsya(960,850,pr(u,.3,1.4),1.2)}})},
 b11(t){kyo(t,()=>{clerkS(330,360,.62);const s=Math.sin(t*2.4)*26;for(const e of[-1,1]){pkutu(1160+e*(190+s),560,.9,e*.03);arrow([1160+e*(260+s),420],[1160+e*(440+s),420],24,RE,1,60+e)}c.save();c.globalAlpha=.8;c.fillStyle='#6db3e2';c.fillRect(640,700,1060,120);c.restore();line(wavy(640,1700,700,8,150,t),9,'#fff')})},
 b12(t){nure(t,{m:'angry',aL:.5,aR:2.4})},
 b13(t){ninja(t,.0);kuro(t,330,280,.62)},
 b14(t){ninja(t,Z('b14'))},
 b15(t){kao(t,'b15',{aL:1.57,aR:1.57})},
 // ---- 3. アメンボ ----
 c1(t){cam(1200,700,1.5,()=>kishi(t,()=>mo(DX,DY,1.2,{m:'ok',aL:1.35,aR:.4}),{b:()=>{amenbo(900+Math.sin(t*1.4)*40,752,.42,t,{go:1})}}))},
 c2(t){kyo(t,()=>{clerkS(330,360,.62);maku(t,0,pr(t,v_('c2')+.3,v_('c2')+1.4))})},
 c3(t){kyo(t,()=>{clerkS(330,360,.62);maku(t,1,1)})},
 c3a(t){const u=Z('c3a'),q=eio(pr(u,.4,1.5));mizuk(t,()=>{yen(1080,mix(250,560,q),mix(1,1,q),q);if(u<2.3){line([[1236,mix(250,548,q)-10-Math.max(0,u-1.6)*500],[2100,mix(20,260,q)-Math.max(0,u-1.6)*500]],60,'#e9930f');hand(1196,mix(250,548,q)+6-Math.max(0,u-1.6)*500,40)}if(u>1.5)wan(1080,585,170+((u-1.5)*160)%200,.6-((u-1.5)*.5)%.6)})},
 c3b(t){mizuk(t,()=>{yen(1080+Math.sin(t)*14,560,1,1);wan(1080,585,190,.5);kuro(t,400,330,.72)})},
 c3c(t){kao(t,'c3c',{aL:1.9,aR:1.9,m:'ok'})},c4(t){kao(t,'c4',{aL:.5,aR:2.7,m:'ok'})},
 c5(t){kishi(t,()=>{mo(DX,DY,1.2,{m:'ok',aL:.4,aR:.4});clerkS(500,360,.85)},{ball:[720,700]})},
 c6(t){cam(1260,620,1.35,()=>kishi(t,()=>mo(DX,DY,1.2,{m:'ok',aL:.7+Math.sin(t*4)*.1,aR:.7+Math.sin(t*4)*.1}),{}))},
 c7(t){kyo(t,()=>{clerkS(480,430,.85);cardN(1280,480,back(pr(t,v_('c7')+.45,v_('c7')+.7)),'約1km',{z:230,col:RE})})},
 c8(t){kao(t,'c8',{aL:2.8,aR:2.8,m:'wow'})},
 c9(t){kishi(t,()=>{kiro(1240,2400,DY+16,74);mo(DX,DY-46,1.2,{m:'wow',aL:.8,aR:.8});fieldS(700,380,.95)},{br:0})},
 c10(t){tabi(t,Z('c10'))},
 c11(t){kishi(t,()=>{kiro(700,2600,DY+16,74);doll(820,DY-46,1.2,{m:'flat',aL:.4,aR:2.4,lean:.05})},{})},
 c12(t){kishi(t,()=>{kiro(700,2600,DY+16,74);doll(820,DY-46,1.2,{m:'flat',aL:.4,aR:1.2});clerkS(1450,390,.85)},{})},
 c13(t){const u=t-v_('c13'),q=eio(pr(t,v_('c13')+.9,e_('c13')));kishi(t,()=>{at(700,DY+16,1,()=>kiro(0,1900,0,74),-.14*q);doll(820,DY-46-q*30,1.2,{m:'angry',aL:1.4,aR:1.4,lean:-.06*q})},{})},
 c14(t){sora1(t,Z('c14'))},
 c15(t){mizu(t,{f:()=>{kiro(-200,2300,858,74);wan(960,880,900,.4);doll(960,786,1.2,{m:'wow',aL:1.3,aR:1.3})}})},
 c16(t){mizu(t,{f:()=>{kiro(-200,2300,858,74);doll(760,786,1.2,{m:'wow',aL:.4,aR:.4});clerkS(1400,390,.85)}})},
 c17(t){kao(t,'c17',{aL:2.6,aR:2.6})},
 // ---- 4. 水切り ----
 x1(t){const q=pr(t,v_('x1')+.15,e_('x1')+.1);kishi(t,()=>{mo(DX,DY,1.2,{m:'ok',aL:.4,aR:.4});fieldS(930,520,.7);if(q<=0)isi(850,610,1);else isi(mix(850,500,q),mix(610,720,q),mix(1,.7,q),-q*12)},{ball:[420,720],kamo:[620,620]})},
 x2(t){const u=Z('x2');mizu(t,{sc:u*900,f:()=>{const P=[0,.5,.95,1.35,1.7,2.0,2.25,2.45,2.6];let j=P.findIndex((p,i)=>u<(P[i+1]??9));const a=P[j],b=P[j+1]??a+.1,q=pr(u,a,b),h=mix(260,40,j/8);const x=mix(400,1500,pr(u,0,2.8));for(let i=1;i<=j;i++)bsya(mix(400,1500,P[i]/2.8)-(u-P[i])*260,846,pr(u,P[i],P[i]+.7),.6);if(j<8)isi(x,820-Math.sin(q*Math.PI)*h,1.2,-u*14)}})},
 x3(t){kao(t,'x3',{aL:.6,aR:2.0,m:'wow'})},
 x4(t){kyo(t,()=>{clerkS(330,360,.62);const u=(t-v_('x4'))%1.7,q=pr(u,.0,1.5);c.fillStyle='#6db3e2';c.fillRect(620,680,1120,150);line(wavy(620,1740,680,8,160,t),9,'#fff');const y=q<.45?mix(300,650,q/.45):mix(650,360,(q-.45)/.55),x=mix(700,1650,q);isi(x,y,1.5,-t*12);bsya(1130,680,pr(u,.66,1.4),.8);if(u>.7)arrow([1130,660],[1130,470],22,RE,1,61)})},
 x5(t){kishi(t,()=>{mo(DX,DY,1.2,{m:'ok',aL:.4,aR:2.0});fieldS(880,400,.7)},{ball:[420,720]})},
 x6(t){kyo(t,()=>{clerkS(400,430,.78);cardN(1240,480,back(pr(t,v_('x6')+.6,v_('x6')+.85)),'88回',{z:260,col:RE})})},
 x7(t){kao(t,'x7',{aL:1.5,aR:2.4,m:'ok'})},
 x8(t){kishi(t,()=>{mo(DX,DY,1.2,{m:'ok',aL:.4,aR:.4});clerkS(560,400,.95)},{})},
 x9(t){kao(t,'x9',{aL:.4,aR:2.9,m:'ok'})},
 x10(t){const q=Math.max(0,t-v_('x10'));kishi(t,()=>{const a=q*q*7;at(1050,500,1,()=>{fieldS(0,0,1.0);},Math.sin(t*16)*.05);mawa(760,640,.85,a)},{ball:[420,720]})},
 x11(t){const u=Z('x11'),P=[0,1.1,2.1,2.9,3.4];mizu(t,{sc:u<3.4?u*700:2380,b:()=>{if(u>=2.9){const q=pr(u,2.9,4.6);if(q<1)at(1290,790+q*330,1,()=>mawaB(.95,u*11),0)}},f:()=>{const X=T=>mix(380,1290,pr(T,0,2.9));for(let i=1;i<4;i++)bsya(X(P[i])-(i<3?(u-P[i])*180:0),846,pr(u,P[i],P[i]+1),i==3?1.35:1);if(u<2.9){const j=u<1.1?0:u<2.1?1:2,q=pr(u,P[j],P[j+1]);mawa(X(u),770-Math.sin(q*Math.PI)*[330,250,150][j],.95,u*11)}for(let i=1;i<4;i++)if(u>P[i])cardN(520+i*220,190,back(pr(u,P[i],P[i]+.2)),i+'',{z:130,col:RE,r:.02*(i-2)})}})},
 x12(t){mizu(t,{f:()=>{clerkS(960,420,1.0);const q=(t*1.1)%1;wan(1290,850,40+q*140,1-q);kamoF(t,480,870,300)}})},
 x13(t){nure(t,{m:'flat',aL:.5+Math.sin(t*5)*.3,aR:.5-Math.sin(t*5)*.3,lean:Math.sin(t*4)*.16},()=>{for(let i=0;i<4;i++){const a=t*4+i*1.57;star4(960+Math.cos(a)*150,330+Math.sin(a)*34,30,'#ffd84a')}})},
 x14(t){kao(t,'x14',{aL:1.5,aR:2.7})},
 // ---- 5. はしる ----
 d1(t){kyo(t,()=>{clerkS(400,400,.72);shd(1360,852,420,.3);toka(1390,859,1.28,.02+Math.sin(t*3)*.004)})},
 d2(t){const u=Z('d2');mizu(t,{sc:u*1100,f:()=>{const x=mix(-250,2150,pr(u,.1,3.3));for(let i=0;i<4;i++){const q=(u*4+i/4)%1;bsya(x-40-q*120,846,q,.5)}toka(x,850,1.1,t)}})},
 d3(t){kao(t,'d3',{aL:1.9,aR:1.9,m:'wow'})},
 d4(t){kyo(t,()=>{clerkS(330,360,.62);c.fillStyle='#6db3e2';c.fillRect(620,700,1120,130);const u=Math.max(0,t-v_('d4')),n=Math.floor(u/.45);for(let i=Math.max(0,n-2);i<=n;i++){const a=u-i*.45,x=760+(i%6)*170,s=pr(a,.12,.9);if(s<1)kutu1(x,mix(560,705,pr(a,0,.12))+s*110,1.15,i%2)}c.save();c.globalAlpha=.75;c.fillStyle='#6db3e2';c.fillRect(620,712,1120,118);c.restore();line(wavy(620,1740,704,7,160,t),9,'#fff')})},
 d5(t){kao(t,'d5',{aL:1.0+Math.sin(t*16)*.9,aR:1.0-Math.sin(t*16)*.9,m:'ok'})},
 d6(t){const u=Z('d6'),x=mix(-150,880,pr(u,0,1.25)),s=pr(u,1.0,1.9);mizu(t,{sc:0,b:()=>{if(u>=1.25&&s<1)doll(x,846+520*(s-.28),1.25,{m:'wow',aL:2.4,aR:2.4})},f:()=>{if(u<1.25)haku(x,846+(u>1?60*(u-1):0),1.25,{hz:20,run:1,m:'angry'});for(const a of[.4,.8,1.1])bsya(mix(-150,880,a/1.25),846,pr(u,a,a+.7),.7);bsya(880,850,pr(u,1.25,2.4),1.3)}})},
 d7(t){mizu(t,{f:()=>{clerkS(1080,430,.95);const q=(t*1.1)%1;wan(880,850,40+q*140,1-q)}})},
 d8(t){nure(t,{m:'worry',aL:.4,aR:1.3})},
 d9(t){kyo(t,()=>{clerkS(480,420,.8);cardN(1300,480,back(pr(t,v_('d9')+.8,v_('d9')+1.05)),'100km',{z:200,col:RE});cardN(1130,270,back(pr(t,v_('d9')+.4,v_('d9')+.6)),'時速 約',{z:90})})},
 d10(t){kao(t,'d10',{aL:.5,aR:1.6,m:'wow'},()=>spr('chiS',340,900,470,{fl:1}))},
 d10a(t){const u=t-v_('d10a'),q=pr(u,.5,1.9);mizu(t,{b:()=>{spr('chiS',900,880+q*260,560,{id:77})},f:()=>{wan(900,846,240+q*80,.6);kuro(t,1520,330,.75)}})},
 d11(t){kyo(t,()=>{clerkS(330,360,.62);const u=t-v_('d11'),n=Math.floor(15*pr(u,1.0,2.0));for(let i=0;i<15;i++)if(i<n)asi1(700+(i%5)*160,420+Math.floor(i/5)*190,.62);cardN(1600,300,back(pr(u,2.0,2.2)),'×15',{z:170,col:RE})})},
 d12(t){kishi(t,()=>{mo(DX,DY-10,1.2,{m:'wow',aL:.6,aR:.6});bkutu(DX,DY+6,1.2,t,Math.sin(t*20)>0);fieldS(830,420,1.0)},{})},
 d13(t){const z=pr(t,v_('d13'),e_('d13'));cam(1300,mix(600,720,z),mix(1.2,1.5,z),()=>kishi(t,()=>{haku(DX,DY-8,1.2,{m:'angry',hz:3+z*22,run:1,bo:4});bkutu(DX,DY+6,1.2,t,1,Math.sin(t2x*(3+z*22))*.63)},{br:1}))},
 d14(t){const u=Z('d14');hasi_(t,u,{x:mix(-250,980,eio(pr(u,.1,1.3)))+Math.sin(u*2)*60,m:u>2?'ok':'wow',v:2200,f:()=>{if(u>2.4)cardN(1560,220,back(pr(u,2.4,2.6)),'時速 100km',{z:92,col:RE})}})},
 d15(t){kao(t,'d15',{aL:2.6,aR:2.6,m:'wow'})},
 d16(t){const u=t-v_('d16'),X=mix(2100,-200,pr(u,.45,1.05));hasi_(t,Z('d14'),{x:820,m:u>.8?'wow':'ok',v:2200,f:()=>{ball(X,800,58,{ro:u*6});wan(X,842,90,.6)}})},
 d17(t){kao(t,'d17',{aL:2.0+Math.sin(t*22)*.6,aR:2.0-Math.sin(t*22)*.6,m:'wow'})},
 d18(t){tobi(t,Z('d18'))},
 d18a(t){tobi(t,9);},
 d18b(t){kyo(t,()=>{clerkS(480,420,.8);line([[820,700],[1660,700]],12,INK);ball(860,640,54);doll(1640,680,.5,{m:'wow',aL:1.4,aR:1.4});cardN(1250,470,back(pr(t,v_('d18b')+.2,v_('d18b')+.45)),'3km',{z:200,col:RE})})},
 d19(t){const u=t-v_('d19'),q=pr(t,v_('d19')+.7,e_('d19')+.6);sea(t,{b:()=>doll(1080,850+q*q*520,1.25,{m:u>.6?'wow':'worry',aL:mix(.3,2.6,q),aR:mix(.3,2.6,q)}),f:()=>{kuro(t,420,340,.75);wan(1080,850,120+q*200,.6);bsya(1080,850,pr(q,.75,1)*.99,.7)}})},
 // ---- 6. 片栗粉 ----
 e1(t){kao(t,'e1',{aL:1.5,aR:1.5})},
 e2(t){kyo(t,()=>clerkS(960,480,1.05))},
 e3(t){cam(1260,640,1.5,()=>kishi(t,()=>mo(DX,DY,1.2,{m:'wow',aL:.3,aR:.3}),{ball:[720,700]}))},
 e4(t){kyo(t,()=>{clerkS(330,360,.62);fukuro(1180,560,1.35)})},
 e5(t){const u=Z('e5');kyo(t,()=>{if(u<1.9){const n=u/.45%1,y=mix(230,0,Math.min(1,n<.4?eio(n/.4):1-(n-.4)/.6));bouru(960,560,1.15,()=>ude(-76-y,1.6,1));if(u%.45>.17&&u%.45<.3)for(const e of[-1,1])pen([[960+e*150,430],[960+e*230,370]],12,RE,1,40+e)}else{const q=eio(pr(u,1.9,3.4));bouru(960,560,1.15,()=>ude(mix(-230,90,q),1.6,3))}})},
 e6(t){kyo(t,()=>{clerkS(330,360,.62);const n=((t-v_('e6'))/.55)%1;bouru(1200,600,.95,()=>ude(-76-220*(n<.35?1-n/.35:(n-.35)/.65),1.5,1))})},
 e7(t){kishi(t,()=>mo(DX,DY,1.2,{m:'ok',aL:1.2,aR:.4}),{ball:[720,700]})},
 e8(t){kyo(t,()=>{clerkS(320,330,.56);const n=Math.floor(50*pr(t,v_('e8')+.5,v_('e8')+2.4));for(let i=0;i<n;i++)spr('dumpY',640+(i%10)*122,400+Math.floor(i/10)*112,128,{id:i,b:5});cardN(1180,250,back(pr(t,v_('e8')+1.6,v_('e8')+1.85)),'約250台',{z:120,col:RE})})},
 e9(t){kishi(t,()=>{spr('dumpY',1420,930,560,{fl:1});fieldS(700,380,.95)},{ball:[620,720]})},
 e10(t){const u=Z('e10'),a=pr(u,.2,.9),w=pr(u,1.0,3.6);kishi(t,()=>{for(let i=0;i<26;i++){const q=(u*1.3+hash(i))%1;if(u>.8&&u<3.6)puff(mix(1180,900,q)-hash(i+2)*90,mix(560,760,q*q),26+hash(i)*34,i)}at(1500,930,1,()=>spr('dumpY',0,0,640,{fl:1,r:-.34*a}));fieldS(1200,300,.7)},{b:()=>{c.save();c.globalAlpha=.9*w;c.fillStyle='#f4f0e6';c.beginPath();c.ellipse(720,700,900*w,170*w,0,0,7);c.fill();c.restore()},ball:[520,mix(720,712,w)]})},
 e11(t){kishi(t,()=>{haku(DX,DY,1.2,{m:'angry',hz:14,run:1,bo:5})},{s:'k',ball:[620,712]})},
 e12(t){const u=Z('e12');hasi_(t,u,{s:'k',x:mix(-200,860,eio(pr(u,.1,1.1))),v:900,b:0,hz:15,sp:.55,ln:0,m:u>1.6?'ok':'worry'})},
 e13(t){kao(t,'e13',{aL:2.6,aR:2.6,m:'ok'})},
 e14(t){const u=Z('e14'),q=eio(pr(u,0,2.2));hasi_(t,u,{s:'k',x:mix(520,1080,q),v:600*(1-q*.5),b:0,hz:15,sp:.55,ln:0,m:'ok',f:()=>ball(mix(2100,1330,q),800,58)})},
 e15(t){const z=1.35+.10*back(pr(t,v_('e15')-.05,v_('e15')+.25));cam(1000,600,z,()=>naka(t,0,{m:'wow',aL:2.6,aR:2.35}))},
 e16(t){naka(t,mix(0,90,pr(t,v_('e16')+.3,e_('e16')+.9)),{m:'ok'},()=>kuro(t,1540,330,.75))},
 e17(t){naka(t,mix(90,170,pr(t,s_('e17'),e_('e17'))),{m:'flat'})},
 e18(t){const u=Z('e18');cam(960,mix(600,690,pr(u,0,2)),mix(1.1,1.35,eio(pr(u,0,2.4))),()=>naka(t,mix(170,330,pr(u,.2,3.2)),{m:u>1?'wow':'worry'}))},
 e19(t){naka(t,330,{m:'worry'},()=>fieldS(1480,420,1.0))},
 e20(t){naka(t,330+Math.sin(t*18)*6,{m:'angry',lean:Math.sin(t*10)*.08})},
 e21(t){const u=Z('e21'),q=u<2.6?0:pr(u,2.6,3.5),y=u<2.6?330+Math.sin(t*20)*8-u*14:mix(294,-620,q*q*.55+q*.45),Y=850+y-285*1.25-130,D=()=>doll(960,850+y,1.25,{m:q>0?'wow':'angry',aL:2.9,aR:2.9,front:1});mizu(t,{s:'k',b:()=>{if(y>-6)D()},f:()=>{ropeL([[960,Y],[960,Y-420]],26);if(y<=-6)D();if(q>.25)bsya(960,846,pr(q,.25,1),.9,'#f6f1e6');fieldS(960,Y-484,.85);if(u<2.6)for(const e of[-1,1])pen([[960+e*190,240],[960+e*240,190]],10,RE,1,50+e)}})},
 e22(t){kishi(t,()=>{doll(DX,DY,1.2,{m:'flat',aL:.15,aR:.15,lean:-.04})},{s:'k',ball:[620,712]})},
 e23(t){const w=1-pr(t,v_('e23')-.1,v_('e23')+1.2);kishi(t,()=>{mo(DX,DY,1.2,{m:'flat',aL:.15,aR:.15});fieldS(820,400,.95)},{ball:[620,720],kamo:[1010,640],b:()=>{if(w>0)fade(w,()=>{c.fillStyle='rgba(244,240,230,.86)';c.fillRect(-60,570,1500,330)})}})},
 // ---- 7. 月 ----
 f1(t){kishi(t,()=>mo(DX,DY,1.2,{m:'ok',aL:.4,aR:2.5}),{ball:[620,720],s:'e'})},
 f2(t){kyo(t,()=>{clerkS(330,360,.62);c.save();sh(22,12,.4);c.drawImage(IM.moonL,900,240,560,560);c.restore();cardN(1500,300,back(pr(t,v_('f2')+1.0,v_('f2')+1.25)),'6分の1',{z:130,col:RE})})},
 f3(t){kao(t,'f3',{aL:2.7,aR:2.7,m:'ok'})},
 f4(t){const u=Z('f4'),q=eio(pr(u,.2,4.6));fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);globe(mix(420,-160,q),mix(980,1260,q),mix(620,330,q),.31,{pin:0});const m=mix(150,900,q);c.drawImage(IM.moonL,1500-m*.5,mix(230,330,q)-m*.5,m,m);const X=mix(620,1080,q),Y=mix(640,520,q);line([[X+170,Y-40],[X+20,Y+20]],9,'#fff');fieldS(X+230,Y-70,.62,{r:-.2});doll(X-40,Y+230,.72,{m:'wow',aL:.6,aR:2.0,lean:-.3+Math.sin(t*3)*.08});meto(X-40+Math.sin(.3)*0,Y+230,.72)},
 f5(t){tuki(t,{f:()=>{fieldS(960,420,1.1);note('空気の ドーム',400,330,70,{k:back(pr(t,v_('f5')+.5,v_('f5')+.75)),r:-.04})}})},
 f6(t){kyo(t,()=>{clerkS(330,360,.62);kutu1(1160,520,2.1,1);const q=back(pr(t,v_('f6')+.8,v_('f6')+1.2));at(mix(2100,1160,q),545,2.3,()=>paper(()=>{c.moveTo(-28,-10);c.lineTo(26,-10);c.lineTo(96,18);c.lineTo(-34,18);c.closePath()},'#2fa39a',7))})},
 f6a(t){kyo(t,()=>{clerkS(330,360,.62);for(const[x,m]of[[860,0],[1430,1]]){const q=Math.sin((t-v_('f6a'))*5);c.fillStyle='#6db3e2';c.fillRect(x-240,640,480,170);line(wavy(x-240,x+240,640,7,140,t),9,'#fff');kutu1(x,632+q*10,1.2,1);arrow([x+110,620],[x+110,470],20,RE,1,60+m);if(m){c.save();sh(10,6,.4);c.drawImage(IM.moonL,x-60,210,120,120);c.restore()}else globe(x,270,60,.31,{pin:0,gl:0})}cardN(1145,440,back(pr(t,v_('f6a')+1.6,v_('f6a')+1.85)),'同じ',{z:100,col:RE})})},
 f7(t){tuki(t,{f:()=>{doll(960,818,1.2,{m:'worry',aL:.4,aR:1.2});hire(960,824,1.0)}})},
 f8(t){kyo(t,()=>{clerkS(330,360,.62);jikken(t)})},
 f9(t){const z=pr(t,v_('f9'),e_('f9'));cam(960,mix(560,640,z),mix(1.05,1.35,z),()=>tuki(t,{f:()=>{doll(960,818,1.2,{m:'angry',aL:.9,aR:.9});hire(960,824,1.0)}}))},
 f10(t){moon_(t,Z('f10'),0)},f11(t){moon_(t,Z('f10'),1)},
 f12(t){kao(t,'f12',{aL:2.7,aR:2.7,m:'ok'},()=>globe(330,260,110,.31,{pin:0}))},
 f13(t){const u=Z('f13');if(u<3.2)moon_(t,u,2);else if(u<5.6){tuki(t,{wy:700,sc:u*420,ex:960,ey:300,er:210,f:()=>{const q=(u*1.25)%1,j=Math.floor(u*1.25);at(0,0,1,()=>0);const X=960,Y=720-Math.sin(q*Math.PI)*170;doll(X,Y,.85,{m:'ok',back:j%2?0:0,aL:1.2+Math.sin(t*5)*.8,aR:1.2-Math.sin(t*5)*.8,wk:Math.sin(u*7.8)*.5});hire(X,Y+4,.72,0,Math.sin(u*7.8)*.5);bsya(X,735,q*.9,.7)}})}else{const q=pr(u,5.6,8.6);cam(960,560,mix(1.0,1.18,eio(q)),()=>tuki(t,{sc:u*500,f:()=>{const w=u*5,s=Math.sin(w);const X=mix(500,1300,q),Y=822-Math.abs(Math.cos(w/2))*110;doll(X,Y,1.2,{m:'ok',aL:2.6,aR:2.6,wk:s*.45});hire(X,Y+6,1.0,0,s*.45);bsya(X-40,836,(u*.8)%1,.8)}}));wipe(t,s_('f13')+5.6,'navy',.4)}if(u>=3.0&&u<3.5)wipe(t,s_('f13')+3.2,'navy',.4)},
 f14(t){tuki(t,{f:()=>{doll(960,818,1.25,{m:'wow',aL:1.4,aR:1.4});hire(960,824,1.05)}})},
 f15(t){const z=eio(pr(t,v_('f15'),e_('f15')+.9));cam(mix(960,1300,z),mix(540,420,z),mix(1,1.5,z),()=>tuki(t,{f:()=>{doll(700,818,1.25,{m:'wow',aL:.4,aR:2.2});hire(700,824,1.05);clerkS(1130,400,.72)},ex:1540,ey:300,er:150}))},
 f16(t){kao(t,'f16',{aL:2.8,aR:2.8,m:'wow'})},
 // ---- 8. 冬 ----
 g0(t){const u=len('g0');cam(mix(1100,960,eio(u)),mix(640,540,eio(u)),mix(1.3,1.0,eio(u)),()=>kishi(t,()=>suwari(t,{m:'flat'}),{s:'n',ball:[700,700]}))},
 g1(t){cam(1220,680,1.4,()=>kishi(t,()=>suwari(t,{m:'worry'}),{s:'n',ball:[700,700]}))},
 g2(t){kishi(t,()=>{suwari(t,{m:'worry'});clerkS(560,380,.95)},{s:'n',ball:[700,700]})},
 g3(t){cam(1220,680,1.4,()=>kishi(t,()=>suwari(t,{m:'flat',aL:.9}),{s:'n',ball:[700,700]}))},
 g3a(t){kishi(t,()=>suwari(t,{m:'flat'},1),{s:'a',ball:[700,700],kamo:[980,640]})},
 g3b(t){cam(1220,680,1.4,()=>kishi(t,()=>suwari(t,{m:'worry'},1),{s:'a',ball:[700,700]}))},
 g3c(t){kishi(t,()=>{suwari(t,{m:'flat'},1);kuro(t,560,370,.9)},{s:'a',ball:[700,700]})},
 g4(t){const u=Z('g4'),W1=3.0;if(u<W1)kishi(t,()=>suwari(t,{m:'flat'},1+u),{s:'a',ball:[700,700]});else{const q=pr(u,W1,9);cam(mix(960,1080,eio(q)),mix(540,600,eio(q)),mix(1,1.18,eio(q)),()=>kishi(t,()=>suwari(t,{m:u%2.4<1.5?'flat':'worry'},0,pr(u,W1+.3,8)),{s:'w',ice:pr(u,W1+1,8),ball:[700,700]}))}wipe(t,s_('g4')+W1,'cream',.5)},
 g5(t){cam(1220,680,1.4,()=>kishi(t,()=>{suwari(t,{m:'worry',aL:.8,aR:.8},0,1);shiver(DX-90,DY-20,1.0)},{s:'w'}))},
 g6(t){kishi(t,()=>{suwari(t,{m:'flat'},0,1);clerkS(560,380,.95)},{s:'w',ball:[700,700]})},
 g7(t){mizu(t,{s:'w',f:()=>{doll(1200,850,1.25,{m:'wow',aL:.4,aR:.4});ball(560,806,58)}})},
 g8(t){kyo(t,()=>{clerkS(330,360,.62);kooriK(t,pr(t,v_('g8')+.3,v_('g8')+1.6))})},
 g9(t){kyo(t,()=>{clerkS(330,360,.62);atusa(t,pr(t,v_('g9')+.2,v_('g9')+.9),t>e_('g9')-.9)})},
 g10(t){const u=Z('g10');if(u<3.4)cam(980,mix(700,740,pr(u,0,3)),1.75,()=>mizu(t,{s:'w',f:()=>{const st=u<.6?0:u<1.5?eio(pr(u,.6,1.5))*.75:u<2.4?.75+.02*Math.sin(t*20):mix(.75,1,pr(u,2.4,2.7));line([[1186,790],[1176,300]],66,'#2c3e66');kutuL(1180,846,1.3);const X=mix(1100,960,st),Y=846-Math.sin(Math.min(1,st)*Math.PI)*90-(st<1?18*(st>.7?1:0):0);line([[X+8,Y-56],[mix(X,1172,.62),Math.min(500,Y-290)],[1170,300]],66,'#2c3e66');kutuL(X,Y,1.3);if(u>2.7)wan(960,856,40+(u-2.7)*240,1-(u-2.7)*1.3>0?1-(u-2.7)*1.3:0)}}));else{const v=u-3.4,q=pr(v,.2,2.6);mizu(t,{s:'w',f:()=>{doll(mix(1180,860,q),850-Math.abs(Math.sin(v*4))*6,1.25,{m:v>1.6?'wow':'worry',aL:1.4+Math.sin(t*6)*.2,aR:1.4-Math.sin(t*6)*.2,wk:Math.sin(v*4)*.3*(q<1?1:0)})}})}},
 g11(t){cam(860,640,1.35,()=>mizu(t,{s:'w',f:()=>doll(860,850,1.25,{m:'wow',aL:.5,aR:.5})}))},
 g12(t){kao(t,'g12',{aL:2.7,aR:2.7,m:'ok'},()=>yuki(t,30))},
 g13(t){const u=Z('g13');if(u<3.3)mizu(t,{s:'w',sc:u*230,f:()=>haku(mix(500,1300,u/3.3),850,1.25,{m:'ok',hz:7})});else if(u<6.4){const v=u-3.3,q=v/3.1,a=v*2.6;mizu(t,{s:'w',f:()=>{const X=mix(1750,250,q);line([[X+60,868],[X+460,874]],5,'rgba(255,255,255,.95)');at(X,850,1.25,()=>doll(0,0,1,{m:'ok',aL:1.57,aR:1.57,wk:.5}),-.10+Math.sin(a)*.08);kutu1(X,850,.01,1)}})}else{const v=u-6.4;mizu(t,{s:'w',yu:60,f:()=>{const a=v*7;at(700,850,1,()=>{c.scale(Math.cos(a)*.9+.0001*1,1);doll(0,0,1.25,{m:'ok',aL:2.6,aR:2.6})});kamoP(t,mix(2050,1240,pr(v,.2,3.2)),866,.8)}})}for(const a of[3.3,6.4])wipe(t,s_('g13')+a,'navy',.4)},
 g13a(t){mizu(t,{s:'w',f:()=>{doll(560,850,1.25,{m:'wow',aL:.4,aR:1.5});kamoP(t,1240-Z('g13a')*70,866,.8)}})},
 g14(t){kao(t,'g14',{aL:.5,aR:1.7,m:'ok'})},
 g15(t){const u=Z('g15');koriB(t,u<.7?0:1,u)},
 g16(t){koriB(t,1,Z('g16')+4)},
 g17(t){koriB(t,2,0,()=>kuro(t,460,340,.8))},
 // ---- 9. 春 ----
 h0(t){const u=Z('h0');if(u<2.2){c.drawImage(IM.sakR,-120-20*u,-110,2200,1300);for(let i=0;i<22;i++){const X=((hash(i)*2300-t*(120+hash(i+3)*90))%2200+2200)%2200-120,Y=((hash(i+9)*1100+t*(80+hash(i+5)*60))%1150);at(X,Y,1,()=>{c.fillStyle='#ffe1e8';c.beginPath();c.ellipse(0,0,18,11,0,0,7);c.fill()},t*2+i)}}else{const q=eio(pr(u,2.5,5.9));kishi(t,()=>{doll(DX,DY,1.2,{m:u>5?'wow':'flat',aL:.25,aR:.25});for(let i=0;i<5;i++){const a=((t*.8+i/5)%1);line(wavy(1700-a*1700-160,1700-a*1700,360+i*70,10,120,0),5,`rgba(255,255,255,${.6*Math.sin(a*Math.PI)})`)}},{s:'s',ball:[mix(520,1090,q),mix(700,820,q),mix(40,50,q)],kamo:[mix(400,980,q),mix(670,770,q)]})}wipe(t,s_('h0')+2.2,'cream',.45)},
 h1(t){cam(1220,700,1.4,()=>kishi(t,()=>doll(DX,DY,1.2,{m:'wow',aL:.6,aR:.3}),{s:'s',ball:[1090,820,50],kamo:[960,770]}))},
 h2(t){kishi(t,()=>{doll(DX,DY,1.2,{m:'wow',aL:.4,aR:.3});clerkS(560,370,.95)},{s:'s',ball:[1090,820,50],kamo:[960,770]})},
 h3(t){motu(t,{m:'worry'})},
 h4(t){motu(t,{m:'worry'},()=>clerkS(560,370,.95))},
 h5(t){const u=Z('h5'),a=pr(u,.3,1.1),q=pr(u,1.25,2.1);kishi(t,()=>{doll(DX,DY,1.2,{m:u>1.5?'wow':'ok',aL:u<.3?1.2:u<1.2?.5:1.6,aR:u<.3?.9:u<1.2?.5:1.6,wk:u>1.1&&u<1.6?-.6:0});if(u<.3)ball(DX-150,690,48);else if(u<1.25)ball(mix(DX-150,DX-100,a),mix(690,880,Math.abs(1-((a*2.2)%1)*2)<1?a*a:1),48,{ro:-u*3});else if(q<1)ball(mix(DX-100,700,q),mix(880,690,q)-Math.sin(q*Math.PI)*330,48,{ro:-u*8})},{s:'s',b:()=>{if(q>=1){ball(700,668+Math.sin(t*2.2)*5,46);bsya(700,700,pr(u,2.1,2.95),.9)}}})},
 h6(t){cam(1240,680,1.5,()=>kishi(t,()=>doll(DX,DY,1.2,{m:'flat',aL:.2,aR:.2}),{s:'s'}))},
 h7(t){kishi(t,()=>doll(DX,DY,1.2,{m:'worry',aL:.3,aR:.3}),{s:'s',ball:[700,700],kamo:[960,650]})},
 h8(t){kishi(t,()=>{doll(DX,DY,1.2,{m:'worry',aL:.3,aR:.3});clerkS(760,360,.95)},{s:'s',ball:[700,700]})},
 h9(t){const u=Z('h9'),q=eio(pr(u,.4,2.8)),z=mix(1,3.1,q);cam(mix(960,315,q),mix(540,520,q),z,()=>kishi(t,()=>doll(DX,DY,1.2,{m:'worry',aL:.3,aR:.3}),{s:'s',ball:[700,700]}))},
 h10(t){cam(1260,640,1.5,()=>kishi(t,()=>doll(DX,DY,1.2,{m:'flat',aL:1.4,aR:.3}),{s:'s'}))},
 h11(t){kao(t,'h11',{aL:.5,aR:1.8,m:'wow'})},
 h12(t){hasiS(t,{f:()=>{clerkS(960,300,.85)}})},
 h12a(t){const u=Z('h12a');fill('#33415f');const L=[['d',560,300],['k',1360,300],['n',560,780],['a',1360,780],['w',960,540]];L.forEach(([s,x,y],i)=>{const a=.1+i*1.05,p=back(pr(u,a,a+.25));if(p>0)at(x,y,p*(i==4?.52:.42),()=>{c.save();sh(40,20,.5);c.fillStyle='#faf7ee';c.fillRect(-990,-570,1980,1140);c.restore();c.save();c.beginPath();c.rect(-960,-540,1920,1080);c.clip();c.translate(-960,-540);const g=mul0;kishiP(t,s);c.restore();if(u>a+.4)pen(oval(HX-960+20,HY-540-30,250,170),26,RE,pr(u,a+.4,a+.75),70+i)},(i%2?.02:-.02))})},
 h12b(t){kao(t,'h12b',{aL:2.7,aR:2.7,m:'wow'})},
 h13(t){const u=Z('h13'),q=pr(u,.3,5.4);hasiS(t,{who:P=>{const p=P(mix(.04,.56,q));return p},m:u>3?'wow':'ok',wk:1})},
 h14(t){kao(t,'h14',{aL:2.0,aR:2.0,m:'wow'})},
 h15(t){ticket2(t,s_('h15'),[['水の上を',-210,96,INK],['歩きたい',-90,96,INK]],'橋で どうぞ',TM.stampT||e_('h15')+.3)},
 // ---- おまけ ----
 k0(t){const u=Z('k0'),q=pr(u,.2,5.5);hasiS(t,{who:P=>P(.62),m:'ok',d:P=>{const p=P(mix(.02,.46,q));kamoP(t,p[0],p[1]-110,.55,1)},b:1})},
 k1(t){const u=Z('k1')+4.2,q=pr(u,.2,5.5);cam(1010,520,1.25,()=>hasiS(t,{who:P=>P(.62),m:'ok',al:1.2,d:P=>{const p=P(mix(.02,.46,q));kamoP(t,p[0],p[1]-110,.55,1)},b:1}))},
 k2(t){hasiS(t,{who:P=>P(.62),m:'wow',d:P=>{const p=P(.46);kamoP(t,p[0],p[1]-110,.55,1)},b:1,f:()=>{const s=t*5;fieldS(560,270,.85);}})},
 k3(t){cam(1060,540,1.35,()=>hasiS(t,{who:P=>P(.62),m:'flat',d:P=>{const p=P(.46);kamoP(t,p[0],p[1]-110,.55,1)},b:1}))},
 fin(t){const u=Z('fin'),q=eio(pr(u,.3,9));cam(960,mix(560,520,q),mix(1.3,1,q),()=>hasiS(t,{s:'e',who:P=>P(.56),back:1,bx:mix(620,1440,eio(pr(u,.4,9.2))),d:P=>{const a=P(.38),b=P(.70);kamoP(t,b[0],b[1]-110,.55,1);clerkS(a[0]-10,a[1]-120,.32)},f:()=>{fieldS(1270,200,.4)}}));if(u>10.2)dark(pr(u,10.2,11.8),'3,5,18')}
};
const mul0=0;
// ぬれた もしも（きし）
function nure(t,d,f){kishi(t,()=>{doll(960,DY,1.25,d);for(let i=0;i<7;i++){const q=(t*1.2+hash(i))%1,x=960+(hash(i+4)-.5)*230;c.fillStyle='#8fcbf0';c.beginPath();c.ellipse(x,mix(560,890,q*q),7,12,0,0,7);c.fill()}shd(960,DY+6,330,.35);if(f)f()},{ball:[480,700]})}
// 水に入った足。u: 足を入れる、k: 体重の矢印
function asi2(t,u,k){c.fillStyle='#6db3e2';c.fillRect(700,560,960,260);const Y=mix(360,660,eio(u));line([[1180,Y-60],[1180,Y-460]],90,'#faf7ee');line([[1180,Y-60],[1180,Y-460]],70,'#2c3e66');kutu1(1180,Y,2.0,1);c.save();c.globalAlpha=.5;c.fillStyle='#6db3e2';c.fillRect(700,566,960,254);c.restore();line(wavy(700,1660,562,7,150,t),9,'#fff');if(u>=1){arrow([1180,812],[1180,690],15,'#1d5f9a',1,60)}if(k>0)arrow([960,210],[960,210+330*k],34,RE,1,61)}
const kutuL=(x,y,k)=>{c.save();c.translate(x,y);c.scale(-1,1);kutu1(0,0,k,1);c.restore()};
function kutu1(x,y,k,w){at(x,y,k,()=>paper(()=>{c.moveTo(-34,-34);c.lineTo(6,-34);c.quadraticCurveTo(44,-26,46,0);c.lineTo(-34,0);c.closePath()},'#fff',10));at(x,y,k,()=>{line([[-30,-6],[42,-6]],5,'#c9c3b4')})}
function asi1(x,y,k){at(x,y,k,()=>{line([[0,-30],[0,-170]],58,'#faf7ee');line([[0,-30],[0,-170]],42,'#2c3e66');kutu1(4,6,1.1,1)})}
// ペットボトルで 立つ
function pk(t,y,d,o,f){mizu(t,{b:()=>0,f:()=>{const X=960;for(const e of[-1,1])line([[X+e*34,y-150-(d>200?-(d-150)*.1:0)],[X+e*d,y+4]],50,'#faf7ee');for(const e of[-1,1])line([[X+e*34,y-150-(d>200?-(d-150)*.1:0)],[X+e*d,y+4]],36,'#2c3e66');const s=Math.min(1,(d-150)/280);{const Y=y+30+s*70;c.save();c.beginPath();c.rect(0,0,W,Y-126);c.clip();doll(X,Y,1.25,{...o});c.restore()}for(const e of[-1,1]){pkutu(X+e*d,y+8,.92,e*(.02+s*.10));kutu1(X+e*d,y+8,1.1,1);wan(X+e*d,868,150,.5)}if(f)f()}})}
// 忍者の 水グモ（うきわ）
function ninja(t,u){mizu(t,{sc:u*500,b:()=>0,f:()=>{const x=1080,y=790+Math.sin(t*2.4)*8;paper(()=>c.ellipse(x,y+30,330,66,0,0,7),'#a8763e',16);c.fillStyle='#7d5226';c.beginPath();c.ellipse(x,y+20,250,40,0,0,7);c.fill();fieldS(x,y-150,1.0);c.save();c.translate(x,y-150+Math.sin(t2*3)*6);paper(()=>c.roundRect(-108,-86,216,34,14),'#2a2f45',8);paper(()=>{c.moveTo(100,-76);c.lineTo(190,-110);c.lineTo(170,-66);c.closePath()},'#2a2f45',8);c.restore();paper(()=>c.ellipse(x,y+48,330,56,0,0,Math.PI),'#a8763e',10);wan(x,y+80,400,.5);if(u>0){const q=Math.sin(t*5);line([[x-240,y-120],[x-330+q*60,y+70]],18,'#e2c277')}}})}
// 水の まくのような力
function maku(t,a,u){c.fillStyle='#7dbde8';c.fillRect(640,600,1120,230);const d=a?1:0,P=[];for(let i=0;i<=56;i++){const x=640+i*20;let y=600;if(d)for(const e of[960,1200,1440])y+=34*Math.exp(-(((x-e)/46)**2));P.push([x,y+Math.sin(i*.5+t*2)*2])}c.save();c.beginPath();c.moveTo(640,560);P.forEach(p=>c.lineTo(...p));c.lineTo(1760,560);c.closePath();c.fillStyle='#efe6d2';c.fill();c.restore();line(P.slice(0,Math.max(2,Math.round(57*u))),20,'#fff');line(P.slice(0,Math.max(2,Math.round(57*u))),10,'#1d5f9a');if(d)at(1200,634,1.5,()=>amenboS(t))}
function amenboS(t){for(const[a,b]of[[-30,-160],[0,0],[30,160]])line([[a,-60],[a+b*.5,-110],[a+b,-2]],8,'#3a3026');paper(()=>c.ellipse(0,-62,96,16,0,0,7),'#4a3c2c',9);disc(102,-64,13,'#4a3c2c',7);disc(107,-68,4,'#fff',1)}
// 水の近く（1円玉）
function mizuk(t,f){c.drawImage(IM.ikeT,-100,-60,2200,1300);for(let i=0;i<9;i++)line(wavy(hash(i)*1700-100,hash(i)*1700+260,180+i*100,6,120,t+i),5,'rgba(255,255,255,.35)');f()}
function yen(x,y,k,q){at(x,y,k,()=>{c.scale(1,mix(.9,.42,q));disc(0,0,130,'#d9dde2',14);c.lineWidth=6;c.strokeStyle='#aab1ba';c.beginPath();c.arc(0,0,108,0,7);c.stroke();big_('1',0,8,150,'#8f98a3')})}
// 1kmのくつを、かかとから つまさきまで たどる
function tabi(t,u){const q=eio(pr(u,.7,7.2)),X=q*9200,G=905,m=Math.round(q*1000/10)*10;const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#5fb0e8');sky.addColorStop(1,'#d9eefb');c.fillStyle=sky;c.fillRect(0,0,W,H);for(let i=0;i<9;i++)puff(((i*430-X*.12)%3900+3900)%3900-300,170+hash(i)*150,80+hash(i+3)*40,i);const hx=-X*.35;c.save();for(let i=0;i<4;i++)strip('hill',hx+i*2100,640,1);c.restore();
 const P=(x,f)=>{const a=x-X;if(a>-1300&&a<3200)f(a)};P(500,a=>{c.save();sh(20,10,.4);c.drawImage(IM.ikeJ,a+200,470,900,440);c.restore();still(()=>hasiB(a+430,690,170))});P(2300,a=>{c.save();sh(20,8,.4);c.fillStyle='#faf7ee';c.fillRect(a-314,416,1328,548);c.restore();c.drawImage(IM.parkB,a-300,430,1300,520)});[['bldA',3900],['bldC',4350],['bldB',4800],['bldD',5300],['bldA',6900],['bldB',7300],['bldC',7750]].forEach(([n,x],i)=>P(x,a=>still(()=>spr(n,a,G+20,300,{id:i+90}))));P(6100,a=>eki0(a));P(9700,a=>eki(a,t));rim('lawn',G-20);kiro(520-X,10240-X,G+34,78);P(560,a=>doll(a+70,G-30,1.0,{m:'wow',aL:.6,aR:.6}));cardN(1560,190,1,m+'m',{z:130,col:RE,r:0})}
const eki0=a=>0;
function eki(a,t){card(a+100,650,900,30,'#b04a3a');for(const x of[-280,480])card(a+x,780,30,260,'#d9d2c2');card(a+100,880,1000,60,'#cfc8b8');note('となりの駅',a+100,560,76,{});spr('trainF',a-480,880,560,{id:97})}
// 空から見た 1歩
function sora1(t,u){c.save();const z=1.05;c.drawImage(IM.town2,-60,-240,2060,1602);c.restore();const px=760,py=560;paper(()=>c.ellipse(px,py,120,84,0,0,7),'#3f86c0',12);ball(px+30,py-6,10);const q=eio(pr(u,1.0,3.6)),lift=Math.sin(q*Math.PI);const Y=mix(860,560,q);c.save();c.shadowColor='rgba(8,8,20,.5)';c.shadowBlur=20+40*lift;c.shadowOffsetY=12+70*lift;c.fillStyle='#faf7ee';c.beginPath();c.roundRect(560-9,Y-39,2200,78,39);c.fill();c.restore();c.fillStyle='#e2572b';c.beginPath();c.roundRect(560,Y-30,2200,60,30);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(620,Y-18,1500,9);at(620,Y,.30,()=>{disc(0,0,86,'#2b2430',16);line([[-60,0],[-150,-20]],40,'#e9930f');line([[60,0],[150,-20]],40,'#e9930f')});if(q>=1)for(let i=0;i<2;i++)wan(px,py,130+((u-3.6)*200+i*90)%200,.6);note('池',px-10,py-190,80,{});}
// 石
function isi(x,y,k,r=0){at(x,y,k,()=>{c.scale(1,.42+.06*Math.sin(r));paper(()=>{c.ellipse(0,0,64,56,r,0,7)},'#8a8f9a',12);c.save();c.rotate(r);c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-20,-16,20,10,0,0,7);c.fill();c.restore()})}
// 横になって まわる もしも
function mawaB(k,a){c.scale(1,.5);c.rotate(a);doll(0,250*k,k,{m:'wow',aL:1.57,aR:1.57,wk:.35})}
function mawa(x,y,k,a){at(x,y,1,()=>mawaB(k,a))}
const kamoF=(t,x,y,w)=>spr('kamoS',x+Math.sin(t*.8)*12,y+Math.sin(t*2)*4,w,{id:73});
// 歩くカモ。r: 右むき
function kamoP(t,x,y,k,r=0){const w=430*k,q=Math.sin(t*9);for(const e of[-1,1]){const X=x-(r?1:-1)*0+e*16*k,sw=e*q*26*k;for(const[l,cl]of[[20,'#faf7ee'],[10,'#e8892b']]){line([[X,y-62*k],[X+sw,y-4*k],[X+sw+(r?1:-1)*24*k,y-4*k]],l*k,cl)}}spr('kamoS',x,y-46*k-Math.abs(q)*5*k,w,{fl:!r,r:q*.03,id:74})}
// 海まで行ってしまう
function sea(t,o){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5fb0e8');g.addColorStop(1,'#d9eefb');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<4;i++)puff(260+i*480,200+hash(i)*90,80,i+5);strip('sea1',-60+Math.sin(t)*20,640,1.05);if(o.b)o.b();strip('seaE1' in IM&&0?'seaE1':'sea1',-160-Math.sin(t)*20,820,1.1);if(o.f)o.f()}
function tobi(t,u){const c1=1.35,c2=2.7,x=900,R=()=>{spd(t,14,'rgba(255,255,255,.6)',160,850,3600);haku(x,905,1.2,{hz:24,run:1,m:'wow',bo:16});bkutu(x,918,1.2,t,1,Math.sin(t2x*24)*.63)};if(u<c1){c.drawImage(IM.parkB,-u*500-60,-60,2900,1300);rim('lawn',880);R()}else if(u<c2){fill('#9fd0f2');for(let i=0;i<9;i++){const X=((i*420-u*2600)%3700+3700)%3700-400;still(()=>spr(['bldA','bldC','bldB','bldD'][i%4],X,890,330,{id:i+90}))}rim('lawn',870);R()}else sea(t,{f:()=>{const v=u>8?t:u;for(let i=0;i<4;i++){const q=(t*3+i/4)%1;bsya(x-50-q*140,860,q,.7)}spd(t,12,'rgba(255,255,255,.6)',160,800,3400);haku(x,856,1.2,{hz:24,run:1,m:'wow',bo:16});bkutu(x,868,1.2,t,1,Math.sin(t2x*24)*.63)}});for(const a of[c1,c2])if(u<8)wipe(t,s_('d18')+a,'cream',.36)}
function fukuro(x,y,k){at(x,y,k,()=>{paper(()=>{c.moveTo(-150,-190);c.lineTo(150,-190);c.quadraticCurveTo(170,0,160,200);c.lineTo(-160,200);c.quadraticCurveTo(-170,0,-150,-190);c.closePath()},'#f6f1e6',16);c.fillStyle='#2f7f86';c.fillRect(-156,-70,312,150);big_('片栗粉',0,8,88,'#fff');c.fillStyle='#d9ccb0';c.fillRect(-150,-196,300,22)},-.03)}
// 白い池に しずむ
function naka(t,d,o,f){const D={aL:.7,aR:1.75,...o,front:1},[hx,hy]=handR(960,850+d,1.25,D.aR),q=pr(d,190,330);mizu(t,{s:'k',b:()=>{doll(960,850+d,1.25,D)},f:()=>{wan(960,858,150+d*.2,.8);if(d<190){ball(hx+34,hy-44,60,{ro:.2});hand(hx,hy,25)}else ball(mix(hx+34,1400,eio(q)),mix(hy-44,806,Math.min(1,q*2.2)),60,{ro:.2+q*2.5});if(f)f()}})}
// 実験の絵: つって 軽くした人が、水の上で足ぶみ
function jikken(t){line([[820,240],[820,820]],22,'#8a8f9a');line([[1560,240],[1560,820]],22,'#8a8f9a');line([[800,240],[1580,240]],26,'#8a8f9a');const y=708-Math.abs(Math.sin(t*9))*10;ropeL([[1190,250],[1190,y-300]],20);doll(1190,y,.8,{m:'angry',aL:.6+Math.sin(t*9)*.5,aR:.6-Math.sin(t*9)*.5,wk:Math.sin(t*9)*.3});hire(1190,y+4,.62,Math.sin(t*9)*.8);paper(()=>c.roundRect(900,720,580,120,24),'#4a7fb0',14);c.fillStyle='#8ccbf0';c.beginPath();c.ellipse(1190,722,276,24,0,0,7);c.fill();hire(1190,y+4,.62,Math.sin(t*9)*.8);bsya(1130,722,(t*1.8)%1,.35);bsya(1250,722,(t*1.8+.5)%1,.35)}
// 月で 走る。n: 0 出だし 1 ゆっくり 2 つづき
function moon_(t,u,n){const go=n==0?eio(pr(u,.6,2.0)):1,w=u*6.4,s=Math.sin(w)*go;tuki(t,{sc:n==0?Math.max(0,u-.8)*330:u*330,f:()=>{const X=n==0?mix(560,960,go):960,Y=820-Math.abs(Math.cos(w/2))*86*go;doll(X,Y,1.2,{m:n==0?(u>2.4?'wow':'worry'):n==1?'wow':'ok',aL:.7+s*.8,aR:.7-s*.8,wk:s*.5,lean:.08*go});hire(X,Y+6,1.0,0,s*.5);if(go>.2){bsya(X-30,836,(u*1.02)%1,.8);bsya(X+30,836,(u*1.02+.5)%1,.8)}}})}
// きしに すわる。lf: かれ葉のつもり具合、sn: 雪
function suwari(t,d,lf=0,sn=0){c.save();c.beginPath();c.rect(0,0,W,DY-60);c.clip();doll(DX,DY+74,1.2,{aL:.5,aR:.5,...d});c.restore();const col='#2c3e66';for(const e of[-1,1]){line([[DX+e*26,DY-40],[DX+e*96,DY-8]],56,'#faf7ee');line([[DX+e*26,DY-40],[DX+e*96,DY-8]],40,col);kutu1(DX+e*112,DY+8,1.05,1)}if(lf)for(let i=0;i<Math.min(9,2+lf*2);i++)spr(['leafO','leafY'][i%2],DX-190+hash(i+3)*380,DY+22+hash(i)*16,62,{ay:.5,r:hash(i)*6,id:i+320,b:5});if(sn>0){const y=DY+74-285*1.2-196;at(DX,y+34,sn,()=>paper(()=>{c.moveTo(-84,40);c.quadraticCurveTo(-70,-40,0,-46);c.quadraticCurveTo(70,-40,84,40);c.quadraticCurveTo(0,18,-84,40);c.closePath()},'#fff',6));for(const e of[-1,1])at(DX+e*70,y+205,sn,()=>paper(()=>c.ellipse(0,0,36,14,e*.3,0,7),'#fff',5))}}
function kooriK(t,u){koppu2(1180,840,1.55);at(1180,840-300*1.55*.62-30+Math.sin(t*2.6)*7+(1-u)*180,1,()=>{for(const[a,b,r]of[[-64,10,.2],[58,-4,-.25]])at(a,b,1,()=>{paper(()=>c.roundRect(-58,-52,116,104,16),'#d9f0fb',10);c.fillStyle='rgba(255,255,255,.8)';c.fillRect(-40,-36,24,62)},r)});c.save();c.globalAlpha=.35;c.fillStyle='#6db3e2';c.beginPath();c.moveTo(1180-104*1.4,840-196*1.55);c.lineTo(1180-86*1.55,836);c.lineTo(1180+86*1.55,836);c.lineTo(1180+104*1.4,840-196*1.55);c.fill();c.restore()}
function koppu2(x,y,k){at(x,y,k,()=>{shd(0,6,330,.3);c.save();c.beginPath();c.moveTo(-112,-300);c.lineTo(-88,0);c.lineTo(88,0);c.lineTo(112,-300);c.closePath();sh(18,10,.3);c.fillStyle='rgba(255,255,255,.75)';c.fill();c.restore();c.fillStyle='#8ccbf0';c.beginPath();c.moveTo(-104,-210);c.lineTo(-84,-8);c.lineTo(84,-8);c.lineTo(104,-210);c.closePath();c.fill();line([[-112,-300],[-88,0],[88,0],[112,-300]],8,'#dfeaf2')})}
function atusa(t,u,ok){c.fillStyle='#6db3e2';c.fillRect(660,700,1000,130);const h=170*u;c.save();sh(12,-4,.25);c.fillStyle='#e8f4fb';c.fillRect(660,700-h,1000,h);c.restore();for(let i=0;i<6;i++)line([[700+i*170,690-h*.3],[770+i*170,694-h*.7]],4,'#a9cfe4');if(u>.9){line([[1600,700],[1600,530]],10,RE);cardN(1560,380,back(pr(u,.9,1)),'15cm',{z:120,col:RE})}if(ok)doll(1080,526,.72,{m:'ok',aL:1.4,aR:1.4})}
// こおった ボール。n: 0 かけよる 1 引っぱる 2 あきらめ
function koriB(t,n,u,f){const p=n==1?Math.sin(t*9)*10:0;mizu(t,{s:'w',f:()=>{const bx=1080,x=n==0?mix(560,860,eio(pr(u,0,.7))):880-(n==1?14:0);if(n==0)haku(x,850,1.25,{m:'ok',hz:14});else doll(x+p,850,1.25,{m:n==1?'angry':'flat',aL:.4,aR:n==1?1.15:.4,lean:n==1?-.16:0});ball(bx,818,72);c.save();c.beginPath();c.moveTo(bx-130,846);c.quadraticCurveTo(bx,822,bx+130,846);c.lineTo(bx+170,900);c.lineTo(bx-170,900);c.closePath();c.fillStyle='#d8e6ef';c.fill();c.restore();line([[bx-130,846],[bx-60,832],[bx,829],[bx+60,832],[bx+130,846]],5,'#fff');if(n==1){const h=handR(x+p,850,1.25,1.15);hand(h[0]+14,h[1],28);for(const e of[-1.15,-.72,-.3])pen([[bx+Math.cos(e)*98,818+Math.sin(e)*98],[bx+Math.cos(e)*140,818+Math.sin(e)*140]],10,RE,1,50+e)}if(f)f()}})}
function motu(t,d,f){kishi(t,()=>{doll(DX,DY,1.2,{aL:1.0,aR:.4,...d});ball(DX-152,660,50);hand(DX-128,700,26);if(f)f()},{s:'s',kamo:[960,740]})}
// h12a の小さな絵。前に出た場面を、そのまま見せる
function kishiP(t,s){still(()=>{if(s=='d')kishi(t,()=>doll(DX,DY,1.2,{m:'ok',aL:1.3,aR:.3}),{ball:[720,700]});if(s=='k')kishi(t,()=>doll(DX,DY,1.2,{m:'flat',aL:.15,aR:.15}),{s:'k',ball:[620,712]});if(s=='n')kishi(t,()=>suwari(t,{m:'worry'}),{s:'n',ball:[700,700]});if(s=='a')kishi(t,()=>suwari(t,{m:'flat'},1),{s:'a',ball:[700,700]});if(s=='w')kishi(t,()=>suwari(t,{m:'flat'},0,1),{s:'w',ball:[700,700]})})}
// 橋の上。who: 立つ場所、d: ほかの人、b: ボールをうかべる
function hasiS(t,o={}){mizu(t,{wy:800,s:o.s,f:()=>{dote(960,840,1500);{const X=o.bx??(o.b?620:1380);ball(X,802+Math.sin(t*2)*5,50,{ro:X*.02});wan(X,838,80,.45)}const w=1500;hasiB(960,840,w,{f:P=>{if(o.d)o.d(P);if(o.who){const p=o.who(P),D={m:o.m||'ok',aL:.3,aR:.3,back:o.back};if(o.al)D.aL=o.al;if(o.wk){const q=Math.sin(t*7);doll(p[0],p[1]-Math.abs(q)*6,.78,{...D,aL:.3+q*.4,aR:.3-q*.4,wk:q*.36})}else doll(p[0],p[1],.78,D)}}});if(!o.s)for(let i=0;i<16;i++){const X=((hash(i)*2300-t*(90+hash(i+3)*80))%2200+2200)%2200-120,Y=((hash(i+9)*1100+t*(60+hash(i+5)*50))%1050);at(X,Y,1,()=>{c.fillStyle='#ffd3de';c.beginPath();c.ellipse(0,0,13,8,0,0,7);c.fill()},t*2+i)}if(o.f)o.f()}})}
// うでを のばして 下へ向けた手
function ude(y,k,n){line([[0,y-88*k],[0,y-900]],112,'#faf7ee');line([[0,y-88*k],[0,y-900]],90,'#e9930f');TE(0,y,k,n,Math.PI)}
