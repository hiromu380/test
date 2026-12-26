// 第8号「もっと寒くして」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1400,470,'a1','#ffe0a0'],['黒井',1330,430,'a4','#fbf7ec',-.04],['サテ',760,170,'a10','#cfe0fa'],['カピバラ',560,330,'b6','#e6d2b4'],['ペンギン',1225,480,'d14','#ffe58a'],['シロクマ',430,800,'e5','#cfe0fa']];
const CUT={a0:'i:960:500',a4:'w:kraft',a6:'w:cream',a7:'w:kraft',a8:'w:cream',a10:'w:kraft',a12:'w:cream',b0:'i:960:560',b4:'w:navy',b8:'w:kraft',b11:'w:navy',b13:'w:cream',b14:'w:kraft',b16:'w:cream',c0:'i:960:560',c3:'w:navy',c7:'w:kraft',c11:'w:navy',c14:'w:cream',c15:'w:kraft',c18:'w:cream',d1:'i:960:560',d3:'w:cream',d5:'w:navy',d6:'w:kraft',d10:'w:navy',d13:'w:kraft',e0:'i:760:560',e4:'w:navy',e9:'w:navy',e10:'w:kraft',e14:'w:navy',e16:'w:cream',e17:'w:navy',e21:'w:cream',f0:'i:960:300',f4:'w:cream',f7:'w:navy',f12:'w:navy',f17:'w:cream',g0:'i:960:300',g5:'w:navy',g6:'w:cream',g8:'w:navy',g12:'w:cream',g13:'w:navy',h0:'i:960:560',h5:'w:navy',h10:'w:navy',h13:'w:cream',h15:'w:kraft',h16:'w:cream',h18:'w:navy',j0:'i:960:560',j2:'w:kraft',j9:'w:cream',j14:'w:cream',j15:'w:kraft',k1:'w:kraft',fin:'i:960:560'};
const HB=[['#3b6ea8','#4b7fba'],['#c0504a','#d0645c'],['#2f6f62','#3c8475'],['#46598f','#566ba4'],['#a8542c','#bb6538'],['#22386e','#2e4785'],['#15203f','#1f2d55'],['#e0913a','#eaa354']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['つぎは 雪','つぎは きらきら','つぎは 学校休み？','つぎは 地球の記録','空気が ふる','空気の 雪','つぎは いちばん下','もとに もどす'][n-1],b=>{const y=940-b*20;
 if(n==1){still(()=>spr('mikan',1560,900,330));kota(t2,1330,1010-b*8,.62,{g:[],d:{m:'ok'}})}
 if(n==2){spr('capS',1430,y,680,{id:900})}
 if(n==3){banana(1420,560-b*20,1.5,.2+b*.1)}
 if(n==4){spr('pengK',1300,y,330,{id:901});spr('inuS',1620,960-b*8,330,{id:902,fl:1})}
 if(n==5){spr('bear',1450,y,720,{id:903})}
 if(n==6){yunomi(1430,900-b*24,2.2,{col:'#9fd4ff'})}
 if(n==7){spr('nekoB',1430,900-b*10,700,{id:904})}
 if(n==8){tsumami(1430,600,220,-1.6+b*.25)}},{bp:[126,132,120,112,100,92,80,126][n-1]});
const ALL=['capy','inu','peng','bear'];
const go=(t,g,d,o={})=>{const z0=o.z0||1,z1=o.z1||z0,u=o.u??0,z=mix(z0,z1,u);cam(o.cx??960,o.cy??540,z,()=>wide(t,g,d,{...o,m:0}));if(o.m!==0)kei(t);if(o.fg)o.fg()};
const near=(t,g,d,o={})=>go(t,g,d,{cy:640,z0:1.45,...o});
const face2=(t,k,n,d,o={})=>face(t,n,d,{a:s_(k),...o});
const mu=(t,bgc='cream')=>{bg(bgc);clerkS(960,540,1.25)};
const zigu=(x,y,w='トントン')=>{const j=(t2*3.3%1)<.5?1:1.08;at(x+60,y-24,j,()=>big_(w,0,0,96,'#fff',{sw:24,st:INK}),-.08)};
const dots=(x,y)=>{for(let i=0;i<3;i++){c.fillStyle='#fff';c.beginPath();c.arc(x+i*44,y,12,0,7);c.fill()}};
const kesho=(x,y,r,col,w=8,a0=0)=>{for(let i=0;i<6;i++){const a=i*P2/6+a0;line([[x,y],[x+Math.cos(a)*r,y+Math.sin(a)*r]],w,col);for(const e of[-1,1])line([[x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6],[x+Math.cos(a+e*.42)*r*.86,y+Math.sin(a+e*.42)*r*.86]],w*.8,col)}};
const heart=(x,y,k,r=0)=>at(x,y,k,()=>paper(()=>{c.moveTo(0,60);c.bezierCurveTo(-110,-20,-60,-100,0,-44);c.bezierCurveTo(60,-100,110,-20,0,60)},'#e2566a',12),r);
const uotachi=(t,o={})=>{soto(t,{ie:0,f:()=>{for(const[x,h,r,i]of[[620,640,-1.5,0],[960,700,-1.62,1],[1290,620,-1.54,2]]){c.save();c.translate(x,930);c.rotate(r+Math.sin(t*1.2+i)*.004);sh(20,12,.4);c.drawImage(IM.maguro,0,-h*.14,h,h*.295);c.restore()}paper(()=>c.rect(480,820,960,150),'#c48a52',14);big_('さかな',960,898,92,'#fff6e2')}});kei(t)};
const gurafu=(t,k,col,s,x,v)=>at(x,470,k,()=>{card(0,0,560,620,'#fffdf4',0,{f:()=>{big_(s,0,-210,84,INK);big_(ondoS(v),0,60,132,col)}})});
const KEY={
 // ---- 先出し ----
 o1(t){near(t,[],{m:'flat',aL:.3,aR:.3},{cy:600,z1:1.62,u:len('o1'),m:0,lit:0,ko:{gap:0}})},
 o2(t){near(t,[],{m:'worry',aL:.3,aR:.3},{cy:600,z0:1.62,m:0,lit:0,ko:{gap:0}});kuro(t,1560,300,.52)},
 o3(t){face2(t,'o3','kraft',{m:'wow',aL:.3,aR:.3},{ray:RE,rim:'navy'})},
 o4(t){wide(t,[],{m:'worry'},{m:0,lit:0,ko:{gap:0}});cardN(430,230,back(pr(t,v_('o4')+.35,v_('o4')+.6)),'−220度',{z:170,col:'#1d5f9a'});kuro(t,1640,330,.46)},
 o5(t){shout(t,{aL:2.6,aR:2.6})},
 ttl(t){const u=t-s_('ttl');soto(t,{T:mix(-6,-230,eio(pr(u,.9,3.3))),y:1,ie:0,sun:0,gy:860});[...'もっと寒く'].forEach((q,i)=>at(400+i*230,310,back(pr(u,.1+i*.09,.35+i*.09)),()=>{sh(20,10,.6);tx(q,0,0,215,'#fff',{f:DG,sw:38,st:'#15131c'})},(hash(i+5)-.5)*.12));at(960,650,back(pr(u,1.15,1.35)),()=>{sh(24,12,.6);tx('して',0,0,330,'#8fd4ff',{f:DG,sw:56,st:'#15131c'})},-.02);furu(t,.9,60,160)},
 // ---- 1. 雨 ----
 a0(t){const u=eio(len('a0'));cam(960,mix(380,540,u),mix(1.5,1,u),()=>heya(t,{d:{m:'flat',back:u<.0}}))},
 a1(t){cam(960,640,1.35,()=>heya(t,{d:{m:'ok',aL:.3,aR:.3,lean:.04}}))},
 a2(t){cam(960,640,1.35+.06*len('a2'),()=>heya(t,{d:{m:'worry',aL:.3,aR:.3}}))},
 a3(t){shout(t,{aL:2.8,aR:2.8})},
 a4(t){office2(t,{rg:ringing(t,s_('a4'),v_('a4')-.35)})},
 a5(t){face2(t,'a5','kraft',{m:'angry',aL:.3,aR:.3},{ray:RE,rim:'navy'})},
 a6(t){bg('cream');clerkS(560,500,.95);cardN(1330,440,back(pr(t,v_('a6')+.25,v_('a6')+.45)),'5度',{z:230,col:RE})},
 a7(t){cam(960,640,1.35,()=>heya(t,{d:{m:'worry',aL:.3,aR:1.7}}))},
 a8(t){bg('cream');clerkS(560,500,.95);const u=back(pr(t,v_('a8')+.3,v_('a8')+.5));cardN(1330,430,u,'2度',{z:230,col:'#1d5f9a'});at(1330,730,u,()=>{for(const i of[-1,0,1])kesho(i*170,0,58,'#7db4e0',10,i*.3+t2*.2)})},
 a9(t){shout(t,{aL:.4,aR:2.7})},
 a10(t){const u=back(pr(t,s_('a10')+.1,s_('a10')+.6));heya(t,{ko:{},d:{m:'wow',aL:.3,aR:.3},f:()=>{const y=mix(-500,470,u);tsumami(430,y,190,-.6+Math.sin(t*2)*.04);fieldS(430,y-250,.62)},x:1130})},
 a11(t){face2(t,'a11','navy',{m:'wow',aL:.3,aR:.3},{ray:YE,rim:'kraft'})},
 a12(t){bg('cream');clerkS(1560,300,.6);const u=back(pr(t,v_('a12')+.5,v_('a12')+.75));at(820,830,1,()=>{fade(.5*cl(u),()=>{c.fillStyle='#ffb866';c.beginPath();c.ellipse(0,-150,700,420,0,Math.PI,P2);c.lineTo(700,20);c.lineTo(-700,20);c.fill()})});kota(t,820,850,.92,{g:[],d:{m:'ok'}});cardN(1370,640,u,'20度',{z:150,col:RE})},
 a13(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 // ---- 2. 雪 ----
 b0(t){const u=t-s_('b0');if(u<2.1)mawasu(t,s_('b0')+.4,s_('b0')+1.7,5,2);else heya(t,{yk:1,d:{m:'wow',aL:.3,aR:.3}})},
 b1(t){shout(t,{aL:2.9,aR:2.9,m:'ok'})},
 b2(t){cam(960,600,1.3,()=>heya(t,{yk:1,d:{m:'ok',aL:.3,aR:2.0,lean:.05}}))},
 b3(t){heya(t,{yk:1,x:1080,d:{m:'ok',aL:.4,aR:.4},f:()=>{fieldS(260,520,.75);ropeL([[330,560],[470,680],[600,740]],20)}})},
 b4(t){const u=eio(pr(t,s_('b4')+.1,s_('b4')+2.4)),x=mix(-700,960,u);soto(t,{f:()=>{for(let i=0;i<2;i++)line([[-100,948+i*30],[x-300,950+i*30]],12,'rgba(120,150,180,.5)');ropeL([[x+520,760],[x+640,690],[x+760,560]],18);fieldS(x+800,480,.6);kota(t,x,960,1,{g:[],d:{m:'ok',aL:u<1?1.6:.3,aR:u<1?1.6:.3,lean:u<1?-.08:0}})},f2:()=>kei(t)})},
 b5(t){go(t,[],{m:'worry',aL:.3,aR:.3},{x:1060,fg:()=>{const u=eio(pr(t,s_('b5')+1.2,s_('b5')+1.6));spr('capS',mix(-420,130,u),990,560,{fl:1,id:820,wk:u<1?t*13:undefined});zigu(330,560)}})},
 b6(t){soto(t,{f:()=>{kota(t,1250,960,1,{g:[],d:{m:'ok',aL:.3,aR:.3}});guest('capy',400,1000,{w:720,fl:1})},f2:()=>kei(t)})},
 b7(t){const u=back(pr(t,s_('b7')+.3,s_('b7')+.7));go(t,['capy'],{m:'ok',aL:2.2,aR:2.2},{z0:1.12,cy:600,ko:{gy:{capy:mix(420,0,u)}}})},
 b8(t){takujo(t,{m:'ok',aL:2.3,aR:2.3},()=>{yukiD(500,930,1.35*back(pr(t,v_('b8')-.05,v_('b8')+.2)));mikago(1430,970,1.6)})},
 b9(t){const u=len('b9');takujo(t,{m:'worry',aL:.3,aR:.3},()=>{c.fillStyle='rgba(150,205,240,.7)';c.beginPath();c.ellipse(500,940,120+190*u,16+22*u,0,0,7);c.fill();yukiD(500,930,1.35,{u});mikago(1430,970,1.6)})},
 b10(t){shout(t,{aL:.4,aR:2.7})},
 b11(t){wide(t,['capy'],{m:'ok'});kuro(t,1620,310,.48)},
 b12(t){const w=v_('b12')+1.1;takujo(t,{m:t>w?'wow':'ok',aL:.9,aR:.9},()=>{const n=60;for(let i=0;i<n;i++){const u=((t*.9+hash(i))%1),x=960+(hash(i+9)-.5)*360*(.4+u);c.fillStyle='#fff';c.beginPath();c.arc(x,mix(660,930,u*u),6+hash(i+3)*8,0,7);c.fill()}c.fillStyle='#fbfdff';c.beginPath();c.moveTo(640,950);c.quadraticCurveTo(960,820,1280,950);c.fill()})},
 b13(t){const b=t>TM.b13b-.1;bg('cream');for(const[x,D,s]of[[560,0,'0度くらい'],[1360,1,'−10度']]){panel(x,430,620,580,D?'#5c8fc4':'#8fbbe0',()=>{for(let i=0;i<5;i++){const X=[-160,20,180,-80,110][i],Y=[-110,-170,-40,90,130][i];if(!D)fade(.85,()=>{c.fillStyle=b?'#2f7fd0':'#4f95d8';c.beginPath();c.arc(X,Y,b?104:92,0,7);c.fill()});kesho(X+(D&&b?Math.sin(t*5+i*2)*14:0),Y+(D&&b?Math.cos(t*4+i)*14:0),68,'#fff',13,i*.5)}});cardN(x,120,1,s,{z:62,col:D?'#1d5f9a':RE,r:0});}clerkS(960,470,.42);if(b)note('水',250,250,70,{bg:'#cfe6ff',r:-.08,k:back(pr(t,TM.b13b,TM.b13b+.25))})},
 b14(t){takujo(t,{m:'flat',aL:.9,aR:.9},()=>{for(let i=0;i<50;i++){const u=((t*.5+hash(i))%1),x=960+(hash(i+9)-.5)*300*(.4+u);c.fillStyle='#fff';c.beginPath();c.arc(x,mix(660,930,u*u),6+hash(i+3)*8,0,7);c.fill()}c.fillStyle='#fbfdff';c.beginPath();c.moveTo(560,960);c.quadraticCurveTo(960,790,1360,960);c.fill()})},
 b15(t){near(t,['capy'],{m:'worry',aL:.3,aR:1.8},{cx:1000})},
 b16(t){mu(t)},
 b17(t){shout(t,{aL:2.7,aR:2.7,m:'ok'})},
 // ---- 3. きらきら ----
 c0(t){const u=len('c0');cam(960,mix(420,540,eio(u)),mix(1.25,1,eio(u)),()=>juk(t,()=>kota(t,960,980,.92,{g:['capy'],d:{m:'wow',aL:.3,aR:.3}})));kei(t)},
 c1(t){cam(960,640,1.5,()=>juk(t,()=>kota(t,960,980,.92,{g:['capy'],d:{m:'ok',aL:.3,aR:.3}})))},
 c2(t){juk(t,()=>kota(t,960,980,.92,{g:['capy'],d:{m:'ok',aL:.3,aR:.3}}));kei(t);kuro(t,1620,310,.48)},
 c3(t){fill('#1b3a6e');glow(960,480,900,.4,'160,200,255');const u=pr(t,v_('c3')+.5,v_('c3')+1.6);for(let i=0;i<14;i++){const x=250+(i%7)*240+Math.sin(t+i)*14,y=260+Math.floor(i/7)*380+Math.cos(t*1.2+i)*14,q=cl(u*2-hash(i));if(q<1){c.fillStyle=`rgba(120,190,255,${1-q})`;c.beginPath();c.arc(x,y,40*(1-q*.3),0,7);c.fill()}if(q>0)at(x,y,back(q),()=>{kesho(0,0,74,'#fff',11,t2*.6+i)})}kuro(t,960,470,.5)},
 c4(t){face2(t,'c4','#9cc4e6',{m:'ok',aL:.3,aR:.3},{rim:'navy'});shimoF(.5);matsu(t)},
 c5(t){bg('cream');clerkS(960,520,1.2)},
 c6(t){shout(t,{aL:2.8,aR:2.8,m:'angry'},()=>0)},
 c7(t){const u=t-s_('c7'),x=mix(-300,560,eio(pr(u,0,1.3)));soto(t,{f:()=>{kota(t,1270,960,1,{g:['capy'],w:470,d:{m:u>1.3?'wow':'ok',aL:.3,aR:.3},gx:{capy:40}});spr('inuS',x,955-(u<1.3?Math.abs(Math.sin(u*11))*70:0)+(u>1.3?0:0),400,u>1.3?{id:822,sad:1,r:Math.sin(t*46)*.012}:{id:822,fl:1,wk:u*14})},f2:()=>kei(t)});if(u>1.3){shiver(560,985,1.5);zigu(820,290,'ブルブル')}},
 c8(t){inuK(t,{m:'worry',aL:1.6,aR:.3})},
 c9(t){inuK(t,{m:'flat',aL:.3,aR:.3});kuro(t,1560,290,.46)},
 c10(t){shout(t,{aL:2.5,aR:2.5,m:'ok'})},
 c11(t){soto(t,{f:()=>kota(t,1240,960,1,{g:['capy','inu'],d:{m:'ok',aL:.3,aR:.3}}),f2:()=>kei(t)});fieldS(400,430,.8);kakeyu(400,860,1,Math.sin(t*2)*.05)},
 c12(t){const u=pr(t,s_('c12')+.35,nx_('c12')-.3);soto(t,{ie:0,f:()=>{kakeyu(330,mix(760,700,eio(pr(u,0,.2))),1.1,mix(0,.75,eio(pr(u,0,.18))));for(let i=0;i<30;i++){const v=pr(u,.10+hash(i)*.22,.62+hash(i)*.3);if(v<=0||v>=1)continue;const a=-.15-hash(i+9)*1.0,sp=(620+hash(i+5)*620)*out(v),x=560+Math.cos(a)*sp,y=640+Math.sin(a)*sp*.8+240*v*v,q=cl((v-.12)*5);if(q<1)fade(1-q,()=>{c.fillStyle='#b98a3c';c.beginPath();c.arc(x,y,17,0,7);c.fill()});if(q>0)fade(Math.min(q,(1-v)*2.4),()=>puff(x,y,40+150*v,i+20))}},f2:()=>{kei(t);if(u>.4)kira(t,pr(u,.4,.7),80)}});fieldS(300,mix(420,360,eio(pr(u,0,.2))),.66)},
 c13(t){face2(t,'c13','navy',{m:'wow',aL:2.4,aR:2.4},{ray:YE,rim:'kraft'})},
 c14(t){bg('cream');clerkS(380,480,.8);panel(1190,450,1040,620,'#2b5f9e',()=>{const u=pr(t,v_('c14')+.4,v_('c14')+1.3);for(let i=0;i<60;i++){const x=(hash(i)-.5)*1000,y=(hash(i+60)-.5)*580;if(i<9&&u<1)fade(1-u,()=>{c.fillStyle='#d9b26a';c.beginPath();c.arc((i%3-1)*300,(Math.floor(i/3)-1)*180,60,0,7);c.fill()});if(u>0)at(x*mix(.4,1,u),y*mix(.4,1,u),u,()=>kesho(0,0,16+hash(i)*14,'#fff',5,i+t2*.4))}})},
 c15(t){takujo(t,{m:'ok',aL:.3,aR:2.0},()=>{banana(1290,520,1.15,-.5+Math.sin(t*3)*.03);mikago(1430,970,1.6)})},
 c16(t){const u=t-s_('c16'),h=u>.75;cam(960+(h?Math.sin(t*60)*8*(1-pr(u,.75,1.2)):0),540,1,()=>{takujo(t,{m:h?'wow':'ok',aL:.3,aR:.3},()=>{{const by=mix(760,600,eio(pr(u,.1,.7)));banana(1000,by,1.15,-.15);hand(1150,by+16,30);};if(h)for(let i=0;i<8;i++){const a=i*P2/8+.3;line([[1000+Math.cos(a)*280,560+Math.sin(a)*170],[1000+Math.cos(a)*380,560+Math.sin(a)*240]],14,RE)}mikago(1430,970,1.6)},{m:0})});if(h)cardN(1540,330,back(pr(u,.75,.95)),'カチッ',{z:120,r:.06})},
 c17(t){face2(t,'c17','navy',{m:'worry',aL:.3,aR:.3},{rim:'kraft'});for(const e of[-1,1]){c.fillStyle='#9fd4ff';c.beginPath();c.ellipse(960+e*120,560+((t*160)%160),18,28,0,0,7);c.fill()}},
 c18(t){bg('cream');clerkS(480,430,.82);const n=[.2,.75,1.3].map(q=>e_('c18')+q),d=n.filter(q=>t>q).length,p=n.map(q=>pr(t,q-.22,q)).find((q,i)=>q<1&&t>n[i]-.22),L=p===undefined?0:p;c.save();sh(18,-4,.35);c.drawImage(IM.wood,820,800,1000,400);c.restore();c.fillStyle='#8c93a1';const y=640+d*46;c.fillRect(1296,y,18,840-y);c.fillRect(1272,y-14,66,18);c.fillStyle='#b88a52';c.fillRect(1290,806,30,60);banana(1330+50*0,mix(y-300,y-130,L*L)+(t>n[2]?-80*pr(t,n[2],n[2]+.4):0),1.15,-.12);if(d&&t-n[d-1]<.14)for(let i=0;i<6;i++){const a=i*P2/6;line([[1305+Math.cos(a)*110,y+Math.sin(a)*70],[1305+Math.cos(a)*190,y+Math.sin(a)*120]],14,YE)}},
 c19(t){shout(t,{aL:2.8,aR:2.8})},
 // ---- 4. −40度 ----
 d1(t){wide(t,['capy','inu'],{m:'flat',aL:.3,aR:.3});shimoF(.35);kei(t);kuro(t,1620,310,.48)},
 d2(t){near(t,['capy','inu'],{m:'worry',aL:.3,aR:1.8},{cx:1000})},
 d3(t){const b=t>TM.d3b-.1;bg('cream');if(!b){const u=back(pr(t,v_('d3')+.05,v_('d3')+.3)),v=back(pr(t,v_('d3')+.35,v_('d3')+.6));gurafu(t,u,RE,'日本',560,-40);gurafu(t,v,'#1d5f9a','アメリカ',1360,-40);clerkS(960,190,.4);return}
  const u=eio(pr(t,TM.d3b,TM.d3b+1.5)),X=q=>mix(420,1500,q),A=q=>mix(300,640,q),B=q=>mix(110,830,q),q0=.5,cr=(300-110)/((830-110)-(640-300));card(960,470,1330,820,'#fffdf4',0,{f:()=>{}});
  line([[X(0),A(0)],[X(u),A(u)]],20,RE);line([[X(0),B(0)],[X(u),B(u)]],20,'#1d5f9a');note('アメリカ',X(0)+250,B(0)+20,56,{bg:'#cfe0fa',tape:0,r:-.02});note('日本',X(0)+20,A(0)+92,56,{bg:'#ffd9d0',tape:0,r:.02});
  const h=back(pr(t,TM.d3b+.95,TM.d3b+1.2));if(h>0){at(X(cr),A(cr),h,()=>disc(0,0,30,INK));cardN(X(cr)+250,A(cr)-120,h*.8,'−40度',{z:110,col:INK});heart(X(cr),A(cr)-120-Math.abs(Math.sin(t*4))*16,.7*h)}},
 d4(t){shout(t,{aL:2.4,aR:2.4,m:'ok'},()=>{for(let i=0;i<7;i++)heart(200+i*260+(i%2)*20,200+Math.sin(t*3+i)*30+(i%2)*130,.8+hash(i)*.6,Math.sin(t*2+i)*.2)})},
 d5(t){near(t,['capy','inu'],{m:'ok',aL:2.2,aR:2.2},{cx:1000})},
 d6(t){const b=t>TM.d6b-.1;muraS(t);if(b)cardN(960,860,back(pr(t,TM.d6b+.1,TM.d6b+.35)),'−55度から 休み',{z:110,col:'#1d5f9a'});kuro(t,1640,300,.46)},
 d7(t){face2(t,'d7','kraft',{m:'worry',aL:.3,aR:1.9},{rim:'navy'})},
 d8(t){mu(t)},
 d9(t){face2(t,'d9','navy',{m:'flat',aL:.3,aR:.3},{rim:'kraft'})},
 d10(t){muraS(t);const b=t>TM.d10b-.1;cardN(960,860,back(pr(t,v_('d10')+.2,v_('d10')+.4)),'−67度',{z:150,col:'#1d5f9a'});if(b)note('人がくらす所の記録',420,330,64,{r:-.05,bg:'#ffe58a',k:back(pr(t,TM.d10b,TM.d10b+.25))});kuro(t,1640,300,.46)},
 d11(t){uotachi(t)},
 d12(t){uotachi(t);kuro(t,1640,330,.5)},
 d13(t){go(t,['capy','inu'],{m:'worry',aL:.3,aR:.3},{x:860,fg:()=>{const u=eio(pr(t,s_('d13')+1.1,s_('d13')+1.5));spr('pengK',mix(2150,1750,u),1000,330,{id:823,wk:u<1?t*14:undefined,r:u<1?Math.sin(t*14)*.08:0});zigu(1460,330)}})},
 d14(t){soto(t,{f:()=>{kota(t,560,960,1,{g:['capy','inu'],d:{m:'wow',aL:.3,aR:.3}});guest('peng',1530,1000,{w:380})},f2:()=>kei(t)})},
 d15(t){face2(t,'d15','kraft',{m:'wow',aL:.3,aR:.3},{ray:RE,rim:'navy'})},
 d16(t){cam(960,600,1.3,()=>soto(t,{ie:0,f:()=>{guest('peng',960,1080,{w:400,r:Math.sin(t*40)*.006});shiver(960,960,1.6)}}));kei(t)},
 d17(t){const u=back(pr(t,v_('d17')+.9,v_('d17')+1.2));wide(t,['capy','inu','peng'],{m:'worry',aL:.3,aR:.3},{k:.94,x:1010,ko:{w:mix(690,620,u),gx:{peng:mix(0,50,u),capy:mix(0,40,u)}}})},
 // ---- 5. 地球の記録 ----
 e0(t){mawasu(t,s_('e0')+.3,s_('e0')+2,-67,-89,{bg:'navy'})},
 e1(t){const b=t>TM.e1b-.1;nan(t);cardN(960,440,back(pr(t,v_('e1')+.2,v_('e1')+.4)),'−89度',{z:220,col:'#1d5f9a'});if(b)note('地球の記録',960,680,90,{bg:'#ffe58a',r:.03,k:back(pr(t,TM.e1b,TM.e1b+.25))});kuro(t,1640,310,.46)},
 e2(t){near(t,['capy','inu','peng'],{m:'worry',aL:.3,aR:1.7},{x:990,k:.94,cx:990})},
 e3(t){nan(t);cardN(960,560,back(pr(t,v_('e3')+.05,v_('e3')+.25)),'南極',{z:240});kuro(t,1640,310,.46)},
 e4(t){go(t,['capy','inu','peng'],{m:'worry',aL:.3,aR:.3},{x:1130,k:.94,fg:()=>{const u=eio(pr(t,s_('e4')+1.1,s_('e4')+1.5));spr('bear',mix(-420,60,u),1010,640,{id:824});zigu(300,300)}})},
 e5(t){soto(t,{f:()=>{kota(t,1420,960,.94,{g:['capy','inu','peng'],d:{m:'wow',aL:.3,aR:.3}});guest('bear',380,1010,{w:760})},f2:()=>kei(t)})},
 e6(t){near(t,['capy','inu','peng'],{m:'worry',aL:1.8,aR:.3},{x:990,k:.94,cx:990})},
 e7(t){cam(700,560,1.3,()=>soto(t,{ie:0,f:()=>guest('bear',700,1080,{w:900})}));kei(t)},
 e8(t){const u=t-v_('e8');if(u<.9)shout(t,{aL:.6,aR:.6,m:'angry'});else go(t,ALL,{m:'angry',aL:2.8,aR:2.8},{k:.94,ko:{gx:{bear:-60,peng:-20,inu:-40+Math.sin(t*20)*4,capy:40}}})},
 e9(t){fill('#050a1c');STAR(90);globe(1330,470,250,t*.12,{});clerkS(620,500,1.05)},
 e10(t){kor(t,0,{m:'ok',aL:2.3,aR:2.3})},
 e11(t){const u=t-s_('e11'),q=pr(u,.5,.75);kor(t,q*46+(u>.5&&u<2?Math.sin(t*50)*3:0),{m:u>1.3?'flat':'ok',aL:u>1.3?.3:1.7,aR:u>1.3?.3:1.7,lean:u>.5&&u<1.2?.1:0},1)},
 e12(t){cam(960,640,1.4,()=>kor(t,46,{m:'flat',aL:.3,aR:.3},0,1));kei(t)},
 e13(t){kor(t,46,{m:'flat',aL:.3,aR:.3});cardN(960,240,back(pr(t,v_('e13')+.1,v_('e13')+.35)),'−100度',{z:130,col:'#1d5f9a'});kuro(t,1640,310,.46)},
 e14(t){const w=TM['v'+TM.id.e14]+.5;soto(t,{ie:0,f:()=>0});fieldS(1480,440,1.0);c.save();c.translate(-60,250);c.scale(2.1,2.1);if(t<w)kei(t,mix(-100,-114,pr(t,s_('e14'),w)));else kei(t);c.restore()},
 e15(t){face2(t,'e15','#7fa8d8',{m:'wow',aL:.3,aR:.3},{rim:'navy'});shimoF(.55);kei(t)},
 e16(t){bg('cream');clerkS(480,480,.9);ondokei(1330,150,t)},
 e17(t){wide(t,ALL,{m:'wow',aL:.3,aR:.3},{k:.94,lit:t>v_('e17')+.9?0:1});fieldS(960,240,.62)},
 e18(t){const u=t-s_('e18');wide(t,ALL,{m:'wow',aL:.3,aR:.3},{k:.94,lit:u<.5&&(u*12|0)%2==0?1:0});dark(.35*pr(u,.4,.9),'4,6,24')},
 e19(t){near(t,ALL,{m:'wow',aL:.3,aR:.3},{k:.94,lit:0});dark(.32,'4,6,24')},
 e20(t){naka(t,ALL,{m:'ok',aL:.3,aR:.3},{lit:0})},
 e21(t){const b=t>TM.e21b-.1;bg('cream');const u=b?back(pr(t,TM.e21b,TM.e21b+.3)):0;[['doll',330],['capS',690],['inuS',1010],['pengK',1290],['bear',1580]].forEach(([n,x],i)=>{fade(.55*cl(u),()=>{for(const q of[230,180,130]){c.fillStyle='rgba(255,140,60,.4)';c.beginPath();c.arc(x,570,q*(1+.04*Math.sin(t*6+i)),0,7);c.fill()}});if(n=='doll')doll(x,760,1.05,{m:'ok'});else spr(n,x,760,{capS:360,inuS:190,pengK:170,bear:370}[n],{id:850+i,fl:i==1?1:0});const k=back(pr(t,v_('e21')+.9+i*.12,v_('e21')+1.15+i*.12));at(x,n=='doll'?150:230,k*(n=='doll'?.8:1),()=>{glow(0,0,190,.7,'255,220,120');spr('bulb',0,0,150,{ay:.5,id:860+i});c.save();c.globalCompositeOperation='screen';const bg2=c.createRadialGradient(0,-26,4,0,-26,74);bg2.addColorStop(0,'rgba(255,246,190,1)');bg2.addColorStop(.6,'rgba(255,214,90,.85)');bg2.addColorStop(1,'rgba(255,190,60,0)');c.fillStyle=bg2;c.beginPath();c.arc(0,-26,74,0,7);c.fill();c.restore()})});kuro(t,1800,170,.29)},
 e22(t){const u=eio(pr(t,v_('e22')+.9,v_('e22')+1.6));naka(t,ALL,{m:'ok',aL:1.3,aR:1.3},{lit:0,sq:90*u})},
 // ---- 6. 空気の雨 ----
 f0(t){const u=len('f0');go(t,ALL,{m:t>s_('f0')+3?'wow':'flat',aL:.3,aR:.3},{k:.94,lit:0,cy:mix(380,540,eio(u)),z0:1.2,z1:1,u:eio(u)})},
 f1(t){near(t,ALL,{m:'worry',aL:.3,aR:1.9},{k:.94,lit:0})},
 f2(t){wide(t,ALL,{m:'wow',aL:.3,aR:.3},{k:.94,lit:0});kuro(t,1640,310,.46)},
 f3(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 f4(t){const b=t>TM.f4b-.1,u=b?eio(pr(t,TM.f4b,TM.f4b+1.2)):0;bg('cream');clerkS(330,430,.62);panel(1130,470,1140,680,'#14306a',()=>{for(let i=0;i<70;i++){const x0=(hash(i)-.5)*1080,y0=(hash(i+70)-.5)*620,x=mix(x0+Math.sin(t*3+i)*26,(i%18-8.5)*60,u),y=mix(y0+Math.cos(t*2.6+i*2)*26,300-Math.floor(i/18)*46,u);c.fillStyle=i%5==0?'#8fd0ff':'#e6eefb';c.beginPath();c.arc(x,y,20,0,7);c.fill()}if(u>0)fade(u*.4,()=>{c.fillStyle='#8fd0ff';c.fillRect(-570,120,1140,240)})});cardN(1130,130,back(pr(t,v_('f4')+.2,v_('f4')+.4)),'−190度',{z:80,col:'#1d5f9a'})},
 f5(t){takujo(t,{m:'worry',aL:.3,aR:.3},()=>{yunomi(520,960,1.5,{col:'#9fd4ff',st:1});mikago(1430,970,1.6)})},
 f6(t){takujo(t,{m:'flat',aL:.3,aR:.3},()=>{yunomi(520,960,1.5,{col:'#9fd4ff',st:1});mikago(1430,970,1.6)});kuro(t,1640,310,.46)},
 f7(t){face2(t,'f7','navy',{m:'worry',aL:.3,aR:.3},{rim:'kraft'})},
 f8(t){wide(t,ALL,{m:'wow',aL:.3,aR:.3},{k:.94,lit:0,f2:()=>{const u=back(pr(t,v_('f8')+.1,v_('f8')+.4));c.save();c.globalAlpha=.9*cl(u);c.strokeStyle='#ffe58a';c.lineWidth=12;c.setLineDash([36,24]);c.beginPath();c.ellipse(960,960,860*u,330*u,0,Math.PI,P2);c.stroke();c.restore()}});kuro(t,1640,310,.42)},
 f9(t){shout(t,{aL:2.9,aR:2.9,m:'wow'})},
 f10(t){const u=pr(t,s_('f10')+.1,s_('f10')+.7);naka(t,ALL,{m:'wow',aL:.6,aR:.6},{lit:0,sq:90});if(u<1)for(let i=0;i<5;i++)puff(300+i*330,mix(200,-300,u),130*(1-u*.4),i+40)},
 f11(t){cam(1130,664,1.25,()=>naka(t,ALL,{m:'flat',aL:.2,aR:.2},{lit:0,sq:120}))},
 f12(t){const u=back(pr(t,s_('f12')+.1,s_('f12')+.5));wide(t,ALL,{m:'ok',aL:2.2,aR:2.2},{k:.94,lit:0});at(960,mix(-300,0,u),1,()=>{fieldS(0,250,.72);for(const e of[-1,1])bonbe(e*300,430,.8,e*.12)})},
 f13(t){const u=len('f13');go(t,ALL,{m:'flat',aL:.3,aR:.3},{k:.94,lit:0,z0:1.25,z1:1.02,u})},
 f14(t){near(t,ALL,{m:'ok',aL:.3,aR:.3},{k:.94,lit:0})},
 f15(t){const u=t-s_('f15'),y=u%1.25<.85;fill('#0c1b46');c.save();c.globalAlpha=.6;c.drawImage(IM.starN,0,0,W,H);c.restore();doll(960,1220,2.35*(1+(y?.03*Math.sin(t*34):0)),{aL:y?2.7:2.2,aR:y?2.7:2.2,front:1,m:y?'wow':'worry'})},
 f16(t){fill('#0c1b46');c.save();c.globalAlpha=.6;c.drawImage(IM.starN,0,0,W,H);c.restore();clerkS(960,520,1.2)},
 f17(t){const b=t>TM.f17b-.1,q=b?pr(t,TM.f17b,TM.f17b+.5):0;bg('cream');const u=t*1.6;for(let i=0;i<40;i++){const x=560+(i%10)*88,y=300+Math.floor(i/10)*100;fade(1-q,()=>{c.fillStyle='#5aa0dc';c.beginPath();c.arc(x+Math.sin(u*3-(i%10)*.9)*26,y,17,0,7);c.fill()})}doll(360,900,1.5,{m:'wow',aL:.3,aR:.3});spr('inuS',1600,900,330,{id:821});if(b){for(const e of[0,1])line([[830+e*220,330],[1050-e*220,550]],26,RE)}kuro(t,960,820,.36)},
 // ---- 7. 空気の雪 ----
 g0(t){const u=len('g0');go(t,ALL,{m:'flat',aL:.3,aR:.3},{k:.94,lit:0,cy:mix(300,540,eio(u)),z0:1.3,z1:1,u:eio(u)})},
 g1(t){near(t,ALL,{m:'ok',aL:.3,aR:.3},{k:.94,lit:0,z1:1.55,u:len('g1')})},
 g2(t){wide(t,ALL,{m:'flat',aL:.3,aR:.3},{k:.94,lit:0});kuro(t,1640,310,.46)},
 g3(t){cam(960,mix(420,380,len('g3')),1.0,()=>soto(t,{gy:1180,ie:0,sx:1240,sy:330,f:()=>doll(640,1200,1.5,{back:1,aL:.3,aR:2.4})}));rim('navy',928)},
 g4(t){bg('cream');clerkS(960,330,.5);for(const[x,D,s]of[[520,0,'空気がある'],[1400,1,'空気がない']]){panel(x,560,640,520,D?'#04060f':'#6db3ea',()=>{if(D)c.drawImage(IM.starN,-400,-300,900,700);sunD(120,-60,64,0,{gl:2})});cardN(x,250,1,s,{z:60,r:0,col:D?INK:'#1d5f9a'})}},
 g5(t){near(t,ALL,{m:'worry',aL:.3,aR:1.8},{k:.94,lit:0})},
 g6(t){const u=eio(pr(t,v_('g6')+.2,v_('g6')+1.4));bg('cream');clerkS(1600,300,.52);const Y=880,h=560;for(let i=0;i<3;i++)card(1120,Y-93-i*187,420,176,'#e8d6b0',0,{f:()=>{for(const e of[-1,0,1])card(e*120,0,76,92,'#8fc0e6')}});c.save();sh(20,-6,.35);c.fillStyle='#fff';c.beginPath();c.moveTo(240,Y);const y=Y-h*u;c.lineTo(240,y);for(let i=0;i<=12;i++)c.lineTo(240+i*46,y+hash(i)*14);c.lineTo(792,Y);c.closePath();c.fill();c.restore();c.save();c.beginPath();c.rect(248,y+16,536,h*u);c.clip();c.drawImage(IM.yuki,200,240,1500,700);c.restore();line([[170,Y],[1420,Y]],14,INK);if(u>.05){line([[860,Y],[860,y]],10,RE);for(const q of[Y,y])line([[836,q],[884,q]],10,RE)}cardN(516,560,back(pr(t,v_('g6')+1.0,v_('g6')+1.25)),'約10m',{z:120,col:RE})},
 g7(t){shout(t,{aL:2.5,aR:2.5,m:'wow'})},
 g8(t){near(t,ALL,{m:'ok',aL:.3,aR:2.1},{k:.94,lit:0})},
 g9(t){soto(t,{ie:0,f:()=>{kota(t,1330,960,.8,{g:ALL,lit:0,d:{m:'ok',aL:.3,aR:.3}})},f2:()=>kei(t)});const u=eio(pr(t,v_('g9'),v_('g9')+.7));fieldS(420,540,.62);yunomi(420,mix(720,900,u),.9,{col:'#fff'});fade(u,()=>{c.fillStyle='#fff';c.beginPath();c.arc(420,mix(720,900,u)-170,66,Math.PI,P2);c.fill()})},
 g10(t){const D=nx_('g10')-s_('g10'),u=t-s_('g10'),B=D-1.0;if(u<B){naka(t,ALL,{m:u>1.6?'worry':'ok',aL:.6,aR:.6},{lit:0,neko:0,f:()=>{const z=u/B,j=z>.5?Math.sin(t*50)*7*(z-.5)*2:0;yunomi(760+j,1010,1.5,{col:'#fff'});c.fillStyle='#fff';c.beginPath();c.arc(760+j,1010-255,96*(1-z*.5),Math.PI,P2);c.fill();for(let i=0;i<4+z*12;i++){const q=(t*(.8+z)+hash(i))%1;puff(760+(hash(i+3)-.5)*260*q*2,750-q*300,(30+70*q)*(.5+z),i+60)}}})}else{const v=u-B,q=out(pr(v,0,.7));soto(t,{ie:0,f:()=>{for(let i=0;i<14;i++){const a=i/14*P2;puff(960+Math.cos(a)*700*q,620+Math.sin(a)*420*q,90+150*q,i+80)}const f=(n,x,y,w,r)=>spr(n,960+x*q,700+y*q+260*v*v*1.2,w,{r:r*q,ay:.5,as:1});f('capS',-640,-320,420,-1.2);f('inuS',560,-420,230,1.0);f('pengK',-300,-480,210,.8);f('bear',720,-60,460,.6);f('nekoB',-760,60,300,-.7);at(960,620-420*q+300*v*v,1,()=>doll(0,200,1.25,{m:'wow',aL:2.7,aR:2.7}),q*.5);kota(t,960,1000-120*Math.sin(cl(v)*Math.PI),.8,{g:[],d:null,lit:0,mi:0,gap:0})}});if(v<.12)fade(.45*(1-v/.12),()=>{c.fillStyle='#fff6d8';c.beginPath();c.arc(960,620,620,0,7);c.fill()})}},
 g11(t){shout(t,{aL:2.8,aR:2.8,m:'wow'})},
 g12(t){bg('cream');clerkS(420,430,.72);const u=eio(pr(t,v_('g12')+.7,v_('g12')+1.7));at(1240,560,1,()=>{const r=mix(44,330,u);c.save();c.globalAlpha=.85;disc(0,0,r,u>.05?'#cfe8fb':'#fff',14);c.restore();for(let i=0;i<44;i++){const a=hash(i)*P2,q=Math.sqrt(hash(i+50))*(r-24);c.fillStyle='#4f95d8';c.beginPath();c.arc(Math.cos(a+t*.3)*q,Math.sin(a+t*.3)*q,9,0,7);c.fill()}});cardN(1240,560,back(pr(t,v_('g12')+1.1,v_('g12')+1.35)),'約700倍',{z:140,col:RE})},
 g13(t){cam(960,560,1.3,()=>soto(t,{ie:0,f:()=>{guest('peng',960,1090,{w:470,r:.22});for(let i=0;i<5;i++)line([[820+i*60,330-hash(i)*40],[800+i*66,270-hash(i+2)*70]],10,'#22242e');puff(620,900,60,3);puff(1330,960,70,4)}}));kei(t)},
 // ---- 8. いちばん下 ----
 h0(t){const u=eio(len('h0'));go(t,ALL,{m:'flat',aL:.3,aR:.3},{k:.94,lit:0,z0:1.25,z1:1,u})},
 h1(t){wide(t,ALL,{m:'flat',aL:.3,aR:.3},{k:.94,lit:0});kuro(t,1640,310,.46)},
 h2(t){fill('#02030a');c.drawImage(IM.starN,0,0,W,H);globe(700,500,260,t*.1,{});clerkS(1380,500,.85)},
 h3(t){near(t,ALL,{m:'ok',aL:.3,aR:1.8},{k:.94,lit:0})},
 h4(t){fill('#02030a');clerkS(960,520,mix(1.0,.86,len('h4')))},
 h5(t){const u=t-s_('h5');go(t,ALL,{m:u>1.2?'wow':'flat',aL:.3,aR:.3},{k:.94,lit:0,z0:.9,cy:560});if(u>1.2)zigu(1600,330)},
 h6(t){near(t,ALL,{m:'worry',aL:.3,aR:.3},{k:.94,lit:0})},
 h7(t){const u=eio(pr(t,s_('h7'),s_('h7')+.35));cam(1250,600,1.2,()=>soto(t,{ie:0,f:()=>{kota(t,560,1040,.94,{g:ALL,lit:0,d:{m:'wow',aL:.3,aR:.3}});at(mix(2200,1480,u)+Math.sin(t*44)*4,600,1,()=>{clerkS(0,0,.95);c.save();paper(()=>{const Q=i=>Math.PI*(1.2+i/6*.6);c.moveTo(Math.cos(Q(0))*200,Math.sin(Q(0))*200-14);c.quadraticCurveTo(0,-300,Math.cos(Q(6))*200,Math.sin(Q(6))*200-14);for(let i=6;i>0;i--){const a=Q(i),b=Q(i-1),m=(a+b)/2,r=[150,128,158,132,160,134][i-1];c.quadraticCurveTo(Math.cos(m)*r*.86,Math.sin(m)*r*.86-14,Math.cos(b)*(i==1?200:166),Math.sin(b)*(i==1?200:166)-14)}},'#fff',8);c.restore()});shiver(1480,900,2)}}))},
 h8(t){face2(t,'h8','kraft',{m:'wow',aL:2.4,aR:2.4},{ray:RE,rim:'navy'})},
 h9(t){go(t,[...ALL,'kuroi'],{m:'worry',aL:.3,aR:.3},{k:.94,lit:0,ko:{dx:-60}})},
 h10(t){const b=t>TM.h10b-.1;kurN(t);cardN(960,190,back(pr(t,v_('h10')+.2,v_('h10')+.45)),b?'おわり':'−273.15度',{z:130,col:b?RE:'#1d5f9a'})},
 h11(t){face2(t,'h11','navy',{m:'worry',aL:.3,aR:1.9},{rim:'kraft'})},
 h12(t){kurN(t)},
 h13(t){const b=t>TM.h13b-.1,a=b?mix(34,5,eio(pr(t,TM.h13b+.2,E[TM.id.h13]))):34;bg('cream');panel(960,470,1240,680,b?`rgb(${[mix(244,190,pr(t,TM.h13b,E[TM.id.h13])),mix(206,216,pr(t,TM.h13b,E[TM.id.h13])),mix(170,240,pr(t,TM.h13b,E[TM.id.h13]))].map(Math.round)})`:'#f4ceaa',()=>tsubu(0,0,1160,620,8,4,a,b?`rgb(${[mix(232,60,pr(t,TM.h13b,E[TM.id.h13])),mix(116,120,pr(t,TM.h13b,E[TM.id.h13])),mix(42,200,pr(t,TM.h13b,E[TM.id.h13]))].map(Math.round)})`:'#e8742a'))},
 h14(t){const a=mix(5,.6,pr(t,s_('h14'),v_('h14')+1.2));bg('cream');panel(960,470,1240,680,'#bed8f0',()=>tsubu(0,0,1160,620,8,4,a,'#3c78c8'));cardN(960,470,back(pr(t,v_('h14')+1.3,v_('h14')+1.55)),'これより 下は なし',{z:110,col:RE})},
 h15(t){face2(t,'h15','kraft',{m:'worry',aL:.3,aR:2.7},{rim:'navy'})},
 h16(t){const u=eio(pr(t,v_('h16')+.1,v_('h16')+1.5));memori(t,u);clerkS(1330,520,.9)},
 h17(t){memori(t,1);doll(1330,930,1.5,{m:'angry',aL:2.2,aR:.4});},
 h18(t){go(t,[...ALL,'kuroi'],{m:'flat',aL:.3,aR:.3},{k:.94,lit:0,ko:{dx:-60},z0:1.0,z1:.88,u:len('h18')})},
 h19(t){near(t,[...ALL,'kuroi'],{m:'ok',aL:.3,aR:.3},{k:.94,lit:0,ko:{dx:-60,gap:0},cx:900,cy:500,z0:1.2});const u=back(pr(t,v_('h19')+.5,v_('h19')+.8));at(870,160,u*.72,()=>{for(const[x,y,r]of[[170,195,22],[208,245,13]])disc(x,y,r,'#fff',6);paper(()=>c.ellipse(0,0,300,190,0,0,7),'#a9c4da',14);c.save();c.beginPath();c.ellipse(0,0,300,190,0,0,7);c.clip();c.drawImage(IM.yuki,-320,60,700,320);yukiD(0,150,.95);for(let i=0;i<22;i++){c.fillStyle='#fff';c.beginPath();c.arc((hash(i)-.5)*580,((hash(i+4)*400+t*60)%400)-200,7+hash(i)*5,0,7);c.fill()}c.restore()})},
 h20(t){shout(t,{aL:2.8,aR:2.8})},
 // ---- 9. もどる ----
 j0(t){const u=t-s_('j0');if(u<1.5)mawasu(t,s_('j0')+.1,s_('j0')+1.4,-273,ondo(s_('j0')+1.5),{bg:'navy'});else{const T=ondo(t);go(t,[...ALL,'kuroi'],{m:u>4?'wow':'flat',aL:.3,aR:.3},{k:.94,ko:{dx:-60},lit:u>4.6?1:0,z0:1.1,z1:1,u:pr(u,1.5,6),f2:()=>{const a=cl((T+225)/20)*cl((-60-T)/60);if(a>0)fade(a,()=>{for(let i=0;i<22;i++){const q=(t*.75+hash(i))%1;puff(hash(i+7)*2000-40,mix(960,60,q),40+130*q,i+100)}})}})}},
 j1(t){shout(t,{aL:2.9,aR:2.9,m:'ok'})},
 j2(t){const u=pr(t,s_('j2'),s_('j2')+3);kaeri(t,['capy','inu','peng','kuroi'],()=>spr('bear',mix(1500,1900,u),1000-Math.abs(Math.sin(t*6))*16,560,{id:824,wk:Math.sin(t*6),aL:2.3+Math.sin(t*9)*.3,aR:.42+Math.sin(t*6)*.3}))},
 j3(t){const u=pr(t,s_('j3'),s_('j3')+2.6);kaeri(t,['capy','inu','kuroi'],()=>{const x=mix(215,-90,u);spr('pengK',x,1000-Math.abs(Math.sin(t*7))*10,250,{id:823,wk:t*7,r:Math.sin(t*7)*.07})})},
 j4(t){const u=pr(t,s_('j4'),nx_('j4'));kaeri(t,['kuroi'],()=>{spr('capS',mix(420,-300,u),1000-Math.abs(Math.sin(t*6))*12,520,{id:820,wk:t*9});spr('inuS',mix(1300,2200,u*u),1000-Math.abs(Math.sin(t*12))*50,330,{id:822,fl:1,wk:t*13})})},
 j5(t){near(t,['kuroi'],{m:'ok',aL:1.6,aR:.5},{ko:{dx:-120,kx:90},cy:620,z0:1.35})},
 j6(t){wide(t,['kuroi'],{m:'ok',aL:.3,aR:.3},{ko:{dx:-120,kx:90}})},
 j7(t){near(t,['kuroi'],{m:'angry',aL:.3,aR:.3},{ko:{dx:-120,kx:90},cy:620,z0:1.35})},
 j8(t){shout(t,{aL:.4,aR:2.7})},
 j9(t){const u=pr(t,v_('j9')+.2,e_('j9')-.6);bg('cream');const T=mix(5,2,u);tsumami(760,560,300,tsuA(5)-.18*u+Math.sin(t*9)*.008);const q=tsuA(5)-.18*u-Math.PI/2;fieldS(760+Math.cos(q)*250,560+Math.sin(q)*250-40,.62);cardN(1430,520,1,Math.ceil(T-.01)+'度',{z:200,col:RE})},
 j10(t){const u=len('j10');go(t,['kuroi'],{m:'ok',aL:.3,aR:.3},{ko:{dx:-120,kx:90},cy:mix(330,540,eio(u)),z0:1.3,z1:1,u:eio(u),m:0})},
 j11(t){near(t,['kuroi'],{m:'ok',aL:.3,aR:.3},{ko:{dx:-120,kx:90},cy:620,z0:1.3,z1:1.4,u:len('j11'),m:0})},
 j12(t){wide(t,['kuroi'],{m:'flat',aL:.3,aR:.3},{ko:{dx:-120,kx:90},m:0})},
 j13(t){const u=eio(pr(t,s_('j13')+.2,s_('j13')+.9));near(t,['kuroi'],{m:'flat',aL:.2,aR:.2},{ko:{dx:-120,kx:90,dy:150*u},cy:620,z0:1.4,m:0})},
 j14(t){ticket2(t,s_('j14'),[['雪が',-210,92,INK],['見たい',-90,92,INK]],'見るだけ',TM.stampT||e_('j14')+.3)},
 j15(t){near(t,['kuroi'],{m:'worry',aL:.3,aR:1.5},{ko:{dx:-120,kx:90,dy:60},cy:620,z0:1.35,m:0})},
 j16(t){cam(1150,470,2.0,()=>wide(t,['kuroi'],{m:'worry',aL:.3,aR:.3},{ko:{dx:-120,kx:90,dy:60},m:0}))},
 // ---- 10. トントン ----
 k1(t){wide(t,['kuroi'],{m:t>s_('k1')+1.2?'wow':'ok',aL:.3,aR:.3},{x:1130,ko:{dx:-120,kx:90,dy:60},m:0});zigu(430,600)},
 k2(t){soto(t,{f:()=>{kota(t,1330,960,1,{g:['kuroi'],d:{m:'wow',aL:.3,aR:.3},dx:-120,kx:90});const u=back(pr(t,s_('k2'),s_('k2')+.3));yukiD(480,mix(1500,1000,u),1.9,{mi:1,wv:1})}})},
 k3(t){shout(t,{aL:2.8,aR:2.8,m:'wow'})},
 fin(t){const u=t-s_('fin'),q=eio(pr(u,0,8));cam(960,mix(600,480,q),mix(1.12,.86,q),()=>soto(t,{f:()=>{kota(t,1130,960,.86,{g:['kuroi'],d:{m:'ok',aL:.3,aR:u<4?2.2+Math.sin(t2*8)*.3:.3},dx:-120,kx:90});yukiD(420,1000,1.35,{mi:1});const a=pr(u,1.2,2.6),b=pr(u,2.0,3.4);if(a>0)spr('inuS',mix(-300,150,eio(a)),1010-(a<1?Math.abs(Math.sin(u*11))*50:0),260,a<1?{id:822,fl:1,wk:u*13}:{id:822,hap:1});if(b>0)spr('capS',mix(2300,1790,eio(b)),1010,430,{id:820,wk:b<1?t*9:undefined})}}));if(u>8.2)dark(pr(u,8.2,9.4),'5,7,20')}
};
const nx_=k=>S[TM.id[k]+1]??T;
const shimoF=a=>{c.save();c.globalCompositeOperation='screen';c.globalAlpha=a;c.drawImage(IM.shimo,0,0,W,H);c.restore()};
const juk=(t,f)=>{c.drawImage(IM.juhy,-140,-150,2200,1180);mul('#cfe2f6',.8);sunD(1290,190,80,0);c.save();sh(24,-8,.3);c.fillStyle='#f6f3ea';c.beginPath();c.moveTo(-60,850);for(let i=0;i<=44;i++)c.lineTo(-60+i*48,850+hash(i+17)*14);c.lineTo(2060,1300);c.lineTo(-60,1300);c.closePath();c.fill();c.clip();c.drawImage(IM.yuki,-100,850,2200,900);c.restore();f();kira(t,1,90)};
const matsu=t=>{const y=1533-285*3-66*3;for(const e of[-1,1]){const x=960+e*78;for(let i=0;i<5;i++){const a=-Math.PI/2+e*.25+(i-2)*.32;line([[x+Math.cos(a)*38,y+Math.sin(a)*44],[x+Math.cos(a)*78,y+Math.sin(a)*86]],9,'#fff')}}c.fillStyle='#dff2ff';c.strokeStyle='#8fc4ec';c.lineWidth=5;c.beginPath();c.moveTo(968,1533-285*3-128);c.lineTo(1000,1533-285*3-128);c.lineTo(986,1533-285*3-88);c.closePath();c.fill();c.stroke();kira(t,.8,30)};
const inuK=(t,d)=>soto(t,{f:()=>{kota(t,1270,960,1,{g:['capy'],w:470,d,gx:{capy:40}});spr('inuS',560,955,400,{id:822,sad:1,r:Math.sin(t*46)*.012});shiver(560,985,1.5)},f2:()=>kei(t)});
const muraS=t=>{const u=len('d6')+len('d10');fill('#5f86b4');cam(960,540,1.02+.03*u,()=>{c.drawImage(IM.mura,-60,-260,2040,1530)});mul('#a8c4ee',.6);furu(t,.8,90,80);shimoF(.3);kei(t)};
const nan=t=>{c.drawImage(IM.nanky,-140,-60,2200,1180);furu(t,.6,40,260);shimoF(.12);kei(t)};
const kor=(t,dx,d,push,nk)=>{c.drawImage(IM.kori,-140,-200,2200,1180);c.save();c.translate(0,0);c.restore();c.drawImage(IM.kori,0,760,2200,420,-140,900,2200,300);kota(t,960+dx,960,.94,{g:ALL,d});fieldS(150+dx,620,.62);if(!nk)kei(t)};
function ondokei(x,y,t){at(x,y+300,1,()=>{paper(()=>c.roundRect(-150,-330,300,760,60),'#fffdf4',16);for(let i=0;i<=10;i++)line([[60,-260+i*46],[i%5?90:112,-260+i*46]],7,INK);c.fillStyle='#d9dee6';c.beginPath();c.roundRect(-26,-280,52,560,26);c.fill();c.fillStyle='#d8432f';c.beginPath();c.arc(0,320,62,0,7);c.fill();c.fillRect(-14,130,28,170);const u=eio(pr(t,v_('e16')+1.2,v_('e16')+2.0));if(u>0)fade(u*.8,()=>{c.fillStyle='#bfe4fb';c.beginPath();c.arc(0,320,78,0,7);c.fill();c.fillRect(-28,110,56,200);for(const[a,b]of[[0,320],[0,200],[-30,290]])kesho(a,b,44,'#fff',8,a)})});cardN(x-330,y+560,back(pr(t,v_('e16')+.2,v_('e16')+.45)),'−114度',{z:92,col:'#1d5f9a'})}
const kurN=t=>{cam(1150,470,2.0,()=>wide(t,[...ALL,'kuroi'],{m:'flat',aL:.3,aR:.3},{k:.94,lit:0,ko:{dx:-60},m:0}))};
function memori(t,u){bg('cream');const x=560,Y=860;c.save();c.beginPath();c.rect(0,0,W,H);line([[x,Y],[x,mix(Y-120,-60,u)]],20,INK);for(let i=0;i<14;i++){const y=Y-i*70;if(y>mix(Y-120,-60,u))line([[x-26,y],[x+26,y]],8,INK)}c.restore();line([[x-70,Y],[x+70,Y]],22,RE);note('−273度',x-250,Y,72,{bg:'#cfe6ff',tape:0,r:-.03});note('いま',x+190,Y-104,58,{bg:'#fff',tape:0,r:.03});if(u>.45)note('太陽 6000度',x-270,mix(Y,430,1),62,{bg:'#ffd08a',tape:0,r:-.03,k:back(pr(u,.45,.6))});if(u>.8){note('何兆度',x-240,150,84,{bg:'#ff9a7a',tape:0,r:-.03,k:back(pr(u,.8,.98))});for(let i=0;i<3;i++)pen([[x+90,190-i*56],[x+130,140-i*56],[x+170,190-i*56]],14,RE,1,880+i)}}
const kaeri=(t,g,f)=>soto(t,{f:()=>{f();kota(t,960,960,1,{g,w:540,d:{m:'ok',aL:.3,aR:2.2+Math.sin(t2*9)*.3},dx:-60,kx:20})},f2:()=>kei(t)});
