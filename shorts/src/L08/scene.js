// 第8号「もっと寒くして」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',1400,470,'a1','#ffe0a0'],['黒井',1330,430,'a4','#fbf7ec',-.04],['サテ',760,170,'a10','#cfe0fa'],['カピバラ',560,330,'b6','#e6d2b4'],['ペンギン',1225,480,'d14','#ffe58a'],['シロクマ',430,800,'e5','#cfe0fa']];
const CUT={a0:'i:960:500',a4:'w:kraft',a6:'w:cream',a7:'w:kraft',a8:'w:cream',a10:'w:kraft',a12:'w:cream',b0:'i:960:560',b4:'w:navy',b8:'w:kraft',b11:'w:navy',b13:'w:cream',b14:'w:kraft',b16:'w:cream',c0:'i:960:560',c3:'w:navy',c7:'w:kraft',c11:'w:navy',c14:'w:cream',c15:'w:kraft',c18:'w:cream',d1:'i:960:560',d3:'w:cream',d5:'w:navy',d6:'w:kraft',d10:'w:navy',d13:'w:kraft',e0:'i:760:560',e4:'w:navy',e9:'w:navy',e10:'w:kraft',e14:'w:navy',e16:'w:cream',e17:'w:navy',n2:'w:kraft',n4:'w:kraft',n5:'w:cream',n6:'w:kraft',e21:'w:cream',e22:'w:kraft',f0:'i:960:300',f4:'w:cream',f5:'w:navy',f7:'w:navy',f10:'w:kraft',f12:'w:kraft',f17:'w:cream',f18:'w:kraft',g0:'i:960:300',g5:'w:kraft',g6:'w:cream',g8:'w:kraft',g12:'w:cream',g13:'w:kraft',h0:'i:960:560',h5:'w:kraft',h6:'w:navy',hc:'w:kraft',h10:'w:navy',h13:'w:cream',h15:'w:kraft',h16:'w:cream',h18:'w:kraft',j0:'i:960:560',j2:'w:kraft',j9:'w:cream',j14:'w:cream',j15:'w:kraft',k1:'w:kraft',fin:'i:960:560'};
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
 o1(t){cam(mix(960,920,len('o1')),540,mix(1.0,1.08,len('o1')),()=>mado(t,{m:'flat'},{ku:0,m:0}))},
 o2(t){mado(t,{m:'worry'},{m:0,k:{sn:1,sh:0}})},
 o3(t){face2(t,'o3','kraft',{m:'wow',aL:.3,aR:.3},{ray:RE,rim:'navy'})},
 o4(t){mado(t,{m:'worry'},{m:0,k:{sn:1,sh:0}});cardN(1610,820,back(pr(t,v_('o4')+.35,v_('o4')+.6)),'−220度',{z:118,col:'#1d5f9a'})},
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
 b12(t){const w=v_('b12')+1.1;yukiKu(t,{m:t>w?'wow':'ok'},t-w)},
 b13(t){const b=t>TM.b13b-.1;bg('cream');for(const[x,D,s]of[[560,0,'0度くらい'],[1360,1,'−10度']]){panel(x,430,620,580,D?'#5c8fc4':'#8fbbe0',()=>{for(let i=0;i<5;i++){const X=[-160,20,180,-80,110][i],Y=[-110,-170,-40,90,130][i];if(!D)fade(.85,()=>{c.fillStyle=b?'#2f7fd0':'#4f95d8';c.beginPath();c.arc(X,Y,b?104:92,0,7);c.fill()});kesho(X+(D&&b?Math.sin(t*5+i*2)*14:0),Y+(D&&b?Math.cos(t*4+i)*14:0),68,'#fff',13,i*.5)}});cardN(x,120,1,s,{z:62,col:D?'#1d5f9a':RE,r:0});}clerkS(960,470,.42);if(b)note('水',250,250,70,{bg:'#cfe6ff',r:-.08,k:back(pr(t,TM.b13b,TM.b13b+.25))})},
 b14(t){yukiKu(t,{m:'flat'},9)},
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
 n1(t){cam(960,640,1.7,()=>wide(t,ALL,{m:'worry',aL:.9,aR:.9},{k:.94,lit:0,m:0}));dark(.32,'4,6,24');shiver(960,800,2.6);kei(t)},
 n2(t){const u=back(pr(t,s_('n2')+.05,s_('n2')+.5));wide(t,ALL,{m:'wow',aL:.3,aR:.3},{k:.76,lit:0});at(655,mix(-700,-72,u),1,()=>{for(const e of[-1,1])line([[960+e*130,230],[960+e*95,330]],8,'#8d7a5c');fieldS(960,170,.66);dome(960,545,.28,{in:null})})},
 n3(t){const u=t-s_('n3'),q=pr(u,.3,1.0),y=mix(-250,1000,q*q),h=u>1&&u<1.5?Math.sin(u*70)*14*(1.5-u)*2:0,z=mix(1,.86,eio(pr(u,0,.3)));cam(960,540+h,1,()=>soto(t,{ie:0,f:()=>{if(u<1.02)kota(t,960,960,.94,{g:ALL,lit:0,d:{m:'wow',aL:.3,aR:.3}});dome(960,y,1.02,{in:()=>at(0,(1000-y)/1.02,1,uchi(t,{m:u>2?'ok':'wow'}))});if(u>1&&u<2)for(let i=0;i<12;i++){const e=i%2?1:-1,w=(u-1);puff(960+e*(800+hash(i+3)*150+w*150),1000-hash(i+7)*70-w*90*hash(i+5),(60+60*hash(i+11)+50*w)*(1-w*.85),i+20)}}}));kei(t);if(u>1.4)fieldS(1690,250,.6*back(pr(u,1.4,1.8)))},
 n4(t){dnear(t,ALL,{m:'worry',aL:.3,aR:1.8},{ku:0})},
 n5(t){dannetu(t)},
 n6(t){dnear(t,ALL,{m:'worry',aL:1.9,aR:.3},{ku:0})},
 e21(t){const b=t>TM.e21b-.1;bg('cream');const u=b?back(pr(t,TM.e21b,TM.e21b+.3)):0;[['doll',330],['capS',690],['inuS',1010],['pengK',1290],['bear',1580]].forEach(([n,x],i)=>{fade(.55*cl(u),()=>{for(const q of[230,180,130]){c.fillStyle='rgba(255,140,60,.4)';c.beginPath();c.arc(x,570,q*(1+.04*Math.sin(t*6+i)),0,7);c.fill()}});if(n=='doll')doll(x,760,1.05,{m:'ok'});else spr(n,x,760,{capS:360,inuS:190,pengK:170,bear:370}[n],{id:850+i,fl:i==1?1:0});const k=back(pr(t,v_('e21')+.9+i*.12,v_('e21')+1.15+i*.12));at(x,n=='doll'?150:230,k*(n=='doll'?.8:1),()=>{glow(0,0,190,.7,'255,220,120');spr('bulb',0,0,150,{ay:.5,id:860+i});c.save();c.globalCompositeOperation='screen';const bg2=c.createRadialGradient(0,-26,4,0,-26,74);bg2.addColorStop(0,'rgba(255,246,190,1)');bg2.addColorStop(.6,'rgba(255,214,90,.85)');bg2.addColorStop(1,'rgba(255,190,60,0)');c.fillStyle=bg2;c.beginPath();c.arc(0,-26,74,0,7);c.fill();c.restore()})});kuro(t,1800,170,.29)},
 e22(t){const u=eio(pr(t,v_('e22')+.9,v_('e22')+1.6));dgo(t,ALL,{m:'ok',aL:1.3,aR:1.3},{ku:0,ko:{gx:{capy:70*u,inu:-60*u,peng:110*u,bear:-90*u}},z0:1.12,cy:580})},
 e20(t){dgo(t,ALL,{m:'ok',aL:.3,aR:.3},{ku:0,ko:{gx:{capy:70,inu:-60,peng:110,bear:-90}},z0:1.12,z1:1.28,u:len('e20'),cy:590})},
 // ---- 6. 空気の雨 ----
 f0(t){const u=len('f0');cam(960,mix(420,540,eio(u)),mix(1.2,1,eio(u)),()=>dsoto(t,{m:0,d:{m:u>.6?'wow':'flat'}}));kei(t)},
 f1(t){mado(t,{m:'worry',aL:2.2,aR:2.2},{ku:0})},
 f2(t){dgo(t,ALL,{m:'wow',aL:.3,aR:.3})},
 f3(t){shout(t,{aL:2.7,aR:2.7,m:'wow'})},
 f4(t){const b=t>TM.f4b-.1,u=b?eio(pr(t,TM.f4b,TM.f4b+1.2)):0;bg('cream');clerkS(330,430,.62);panel(1130,470,1140,680,'#14306a',()=>{for(let i=0;i<70;i++){const x0=(hash(i)-.5)*1080,y0=(hash(i+70)-.5)*620,x=mix(x0+Math.sin(t*3+i)*26,(i%18-8.5)*60,u),y=mix(y0+Math.cos(t*2.6+i*2)*26,300-Math.floor(i/18)*46,u);c.fillStyle=i%5==0?'#8fd0ff':'#e6eefb';c.beginPath();c.arc(x,y,20,0,7);c.fill()}if(u>0)fade(u*.4,()=>{c.fillStyle='#8fd0ff';c.fillRect(-570,120,1140,240)})});cardN(1130,130,back(pr(t,v_('f4')+.2,v_('f4')+.4)),'−190度',{z:80,col:'#1d5f9a'})},
 f5(t){mado(t,{m:'worry'},{ku:0,f:()=>{c.save();c.beginPath();c.arc(880,560,370,0,7);c.clip();for(let i=0;i<8;i++){const q=(t*.16+hash(i+4))%1,x=[540,585,630,672,1096,1138,1180,1222][i]+Math.sin(q*9+i)*6,y=180+q*780;c.strokeStyle='rgba(110,190,250,.55)';c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(x,y-110);c.lineTo(x,y);c.stroke();c.fillStyle='rgba(110,190,250,.9)';c.beginPath();c.arc(x,y,17,0,7);c.fill()}c.fillStyle='rgba(110,190,250,.6)';c.fillRect(480,870,800,80);c.restore()}})},
 f6(t){mado(t,{m:'flat'},{f:()=>{c.save();c.beginPath();c.arc(880,560,370,0,7);c.clip();for(let i=0;i<8;i++){const q=(t*.16+hash(i+4))%1,x=[540,585,630,672,1096,1138,1180,1222][i]+Math.sin(q*9+i)*6,y=180+q*780;c.strokeStyle='rgba(110,190,250,.55)';c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(x,y-110);c.lineTo(x,y);c.stroke();c.fillStyle='rgba(110,190,250,.9)';c.beginPath();c.arc(x,y,17,0,7);c.fill()}c.fillStyle='rgba(110,190,250,.6)';c.fillRect(480,870,800,80);c.restore()}})},
 f7(t){face2(t,'f7','navy',{m:'worry',aL:.3,aR:.3},{rim:'kraft'})},
 f8(t){dsoto(t,{x:830,k:.8,d:{m:'wow'},f:()=>{kuroC(t,1720,470,.5);const u=back(pr(t,v_('f8')+.1,v_('f8')+.35));note('空気',1240,330,96,{tape:0,bg:'#cfe6ff',r:.03,k:u});if(u>.9)line([[1130,390],[1010,540]],11,RE)}})},
 f9(t){shout(t,{aL:2.9,aR:2.9,m:'wow'})},
 f10(t){const u=t-s_('f10');dgo(t,ALL,{m:'flat',aL:.3,aR:.3},{ku:0,z0:1.12,z1:1.3,u:len('f10'),cy:590,ko:{dy:Math.sin(u*38)*3*pr(u,1,2.4)}})},
 f11(t){dnear(t,ALL,{m:'flat',aL:.2,aR:.2},{ku:0,z0:1.5,cx:1090,cy:640})},
 f12(t){const u=eio(pr(t,s_('f12')+.05,s_('f12')+.55));dgo(t,ALL,{m:'ok',aL:2.2,aR:2.2},{ku:0,f:()=>at(mix(2350,1665,u),0,1,()=>{for(const e of[-1,1])bonbe(e*128,470,.62,e*.08);fieldS(0,230,.62)})})},
 f13(t){dgo(t,ALL,{m:'flat',aL:.3,aR:.3},{z0:1.25,z1:1.05,u:len('f13')})},
 f14(t){sateS(t,t-s_('f15'),{m:'worry',aL:.3,aR:1.9})},
 f15(t){sateS(t,t-s_('f15'),{m:'flat',aL:.3,aR:.3})},
 f16(t){sateS(t,t-s_('f15'),{m:'flat',aL:.3,aR:.3},{ku:1})},
 f17(t){const b=t>TM.f17b-.1,q=b?pr(t,TM.f17b,TM.f17b+.5):0;bg('cream');const u=t*1.6;for(let i=0;i<40;i++){const x=560+(i%10)*88,y=300+Math.floor(i/10)*100;fade(1-q,()=>{c.fillStyle='#5aa0dc';c.beginPath();c.arc(x+Math.sin(u*3-(i%10)*.9)*26,y,17,0,7);c.fill()})}doll(360,900,1.5,{m:'wow',aL:.3,aR:.3});spr('inuS',1600,900,330,{id:821});if(b){for(const e of[0,1])line([[830+e*220,330],[1050-e*220,550]],26,RE)}kuro(t,960,820,.36)},
 f18(t){dnear(t,ALL,{m:'worry',aL:.3,aR:2.4},{cy:520,z0:1.22})},
 f19(t){cam(1215,236,2.3,()=>domeIn(t,ALL,{m:'worry',aL:.3,aR:.3}));},
 // ---- 7. 空気の雪 ----
 g0(t){const u=len('g0');cam(960,mix(330,540,eio(u)),mix(1.3,1,eio(u)),()=>dsoto(t,{m:0,d:{m:'flat'}}));kei(t)},
 g1(t){cam(mix(960,920,len('g1')),540,mix(1.0,1.08,len('g1')),()=>mado(t,{m:'flat'},{ku:0,m:0}));kei(t)},
 g2(t){mado(t,{m:'flat'},{})},
 g3(t){cam(960,mix(420,380,len('g3')),1.0,()=>{soto(t,{gy:1180,ie:0,sx:1240,sy:330});c.save();c.beginPath();c.rect(-300,-300,2600,1700);c.roundRect(90,-120,1740,1130,420);c.clip('evenodd');c.fillStyle='#e3c190';c.fillRect(-300,-300,2600,1700);c.restore();c.lineWidth=40;c.strokeStyle='#8793a8';c.beginPath();c.roundRect(90,-120,1740,1130,420);c.stroke();doll(640,1200,1.5,{back:1,aL:.3,aR:2.4})});rim('navy',928)},
 g4(t){bg('cream');clerkS(960,330,.5);for(const[x,D,s]of[[520,0,'空気がある'],[1400,1,'空気がない']]){panel(x,560,640,520,D?'#04060f':'#6db3ea',()=>{if(D)c.drawImage(IM.starN,-400,-300,900,700);sunD(120,-60,64,0,{gl:2})});cardN(x,250,1,s,{z:60,r:0,col:D?INK:'#1d5f9a'})}},
 g5(t){dnear(t,ALL,{m:'worry',aL:.3,aR:1.8},{ku:0})},
 g6(t){const u=eio(pr(t,v_('g6')+.2,v_('g6')+1.4));bg('cream');clerkS(1600,300,.52);const Y=880,h=560;for(let i=0;i<3;i++)card(1120,Y-93-i*187,420,176,'#e8d6b0',0,{f:()=>{for(const e of[-1,0,1])card(e*120,0,76,92,'#8fc0e6')}});c.save();sh(20,-6,.35);c.fillStyle='#fff';c.beginPath();c.moveTo(240,Y);const y=Y-h*u;c.lineTo(240,y);for(let i=0;i<=12;i++)c.lineTo(240+i*46,y+hash(i)*14);c.lineTo(792,Y);c.closePath();c.fill();c.restore();c.save();c.beginPath();c.rect(248,y+16,536,h*u);c.clip();c.drawImage(IM.yuki,200,240,1500,700);c.restore();line([[170,Y],[1420,Y]],14,INK);if(u>.05){line([[860,Y],[860,y]],10,RE);for(const q of[Y,y])line([[836,q],[884,q]],10,RE)}cardN(516,560,back(pr(t,v_('g6')+1.0,v_('g6')+1.25)),'約10m',{z:120,col:RE})},
 g7(t){shout(t,{aL:2.5,aR:2.5,m:'wow'})},
 g8(t){dnear(t,ALL,{m:'ok',aL:.3,aR:2.1},{ku:0})},
 g9(t){const u=eio(pr(t,s_('g9')+.05,s_('g9')+.5));dgo(t,ALL,{m:'ok',aL:2.2,aR:2.2},{ku:0,f:()=>at(mix(2350,1665,u),-48,1,()=>{fieldS(0,210,.62);yunomi(0,520,.8,{col:'#fff'});c.fillStyle='#fff';c.beginPath();c.arc(0,384,58,Math.PI,P2);c.fill()})})},
 g10(t){const D=nx_('g10')-s_('g10'),u=t-s_('g10'),B=D-1.3;if(u<B){takuD(t,{m:u>1.4?'worry':'ok',aL:.6,aR:.6},()=>{const z=u/B,j=z>.5?Math.sin(t*50)*7*(z-.5)*2:0;mikago(1430,970,1.6);yunomi(400+j,970,1.5,{col:'#fff'});c.fillStyle='#fff';c.beginPath();c.arc(400+j,970-255,96*(1-z*.5),Math.PI,P2);c.fill();for(let i=0;i<4+z*12;i++){const q=(t*(.8+z)+hash(i))%1;puff(400+(hash(i+3)-.5)*200*q*2,710-q*300,(30+70*q)*(.5+z),i+60)}},{ku:0,m:0})}else{const v=u-B,j=Math.abs(Math.sin(cl(v/.7)*Math.PI))*190,k=1+.09*Math.sin(v*22)*Math.exp(-v*2.4);dsoto(t,{y:1000-j,k:.86*k,d:{m:'wow',aL:2.8,aR:2.8},m:0,f:()=>{for(let i=0;i<14;i++){const q=cl(v*1.3)*(.25+.75*i/13);puff(1010+(hash(i+3)-.5)*(90+330*q),340-j-q*360,50+110*q,i+80)}}});if(v<.12)fade(.45*(1-v/.12),()=>{c.fillStyle='#fff6d8';c.beginPath();c.arc(1010,420,560,0,7);c.fill()})}},
 g11(t){shout(t,{aL:2.8,aR:2.8,m:'wow'})},
 g12(t){bg('cream');clerkS(420,430,.72);const u=eio(pr(t,v_('g12')+.7,v_('g12')+1.7));at(1240,560,1,()=>{const r=mix(44,330,u);c.save();c.globalAlpha=.85;disc(0,0,r,u>.05?'#cfe8fb':'#fff',14);c.restore();for(let i=0;i<44;i++){const a=hash(i)*P2,q=Math.sqrt(hash(i+50))*(r-24);c.fillStyle='#4f95d8';c.beginPath();c.arc(Math.cos(a+t*.3)*q,Math.sin(a+t*.3)*q,9,0,7);c.fill()}});cardN(1240,560,back(pr(t,v_('g12')+1.1,v_('g12')+1.35)),'約700倍',{z:140,col:RE})},
 g13(t){cam(960,560,1.3,()=>{kabe(t,{ku:0});c.save();sh(22,-6,.35);c.drawImage(IM.floorW,-60,850,2040,600);c.restore();guest('peng',960,880,{w:330,r:.2});puff(690,850,60,3);puff(1230,870,70,4);puff(760,330+Math.sin(t*2)*8,44,5)});kei(t)},
 // ---- 8. いちばん下 ----
 h0(t){const u=eio(len('h0'));cam(1090,560,mix(1.25,1,u),()=>dsoto(t,{x:760,m:0,d:{m:'flat'},f:()=>kuroC(t,1700,560,.5)}));kei(t)},
 h1(t){dgo(t,ALL,{m:'flat',aL:.3,aR:.3})},
 h2(t){fill('#02030a');c.drawImage(IM.starN,0,0,W,H);globe(700,500,260,t*.1,{});kuroC(t,1380,520,.85)},
 h5(t){dnear(t,ALL,{m:'worry',aL:.3,aR:2.3},{cy:480,z0:1.18})},
 h6(t){madoK(t,1.0)},
 h7(t){madoK(t,mix(1.0,1.18,len('h7')));zigu(1330,110,'ガタガタ')},
 h8(t){madoK(t,1.18)},
 hb(t){shout(t,{aL:2.6,aR:2.6,m:'ok'})},
 hc(t){const u=eio(pr(t,s_('hc')+.2,s_('hc')+1.0)),w=eio(pr(t,s_('hc')+1.1,s_('hc')+1.6));dgo(t,w>.5?[...ALL,'kuroi']:ALL,{m:'ok',aL:.3,aR:.3},{ku:0,ko:{dx:-60*u},f:()=>{if(w<=.5)kuroC(t,mix(2250,1139,u),mix(330,449,u),.42*.94,{sn:1-w*2,sh:1-u})}})},
 h3(t){dnear(t,[...ALL,'kuroi'],{m:'ok',aL:.3,aR:1.8},{ku:0,ko:{dx:-60}})},
 h4(t){kurN(t)},
 h9(t){dgo(t,[...ALL,'kuroi'],{m:'worry',aL:.3,aR:.3},{ku:0,ko:{dx:-60}})},
 h10(t){const b=t>TM.h10b-.1;kurN(t);cardN(960,112,back(pr(t,v_('h10')+.2,v_('h10')+.45)),b?'おわり':'−273.15度',{z:112,col:b?RE:'#1d5f9a'})},
 h11(t){face2(t,'h11','navy',{m:'worry',aL:.3,aR:1.9},{rim:'kraft'})},
 h12(t){kurN(t)},
 h13(t){const b=t>TM.h13b-.1,a=b?mix(34,5,eio(pr(t,TM.h13b+.2,E[TM.id.h13]))):34;bg('cream');panel(960,470,1240,680,b?`rgb(${[mix(244,190,pr(t,TM.h13b,E[TM.id.h13])),mix(206,216,pr(t,TM.h13b,E[TM.id.h13])),mix(170,240,pr(t,TM.h13b,E[TM.id.h13]))].map(Math.round)})`:'#f4ceaa',()=>tsubu(0,0,1160,620,8,4,a,b?`rgb(${[mix(232,60,pr(t,TM.h13b,E[TM.id.h13])),mix(116,120,pr(t,TM.h13b,E[TM.id.h13])),mix(42,200,pr(t,TM.h13b,E[TM.id.h13]))].map(Math.round)})`:'#e8742a'))},
 h14(t){const a=mix(5,.6,pr(t,s_('h14'),v_('h14')+1.2));bg('cream');panel(960,470,1240,680,'#bed8f0',()=>tsubu(0,0,1160,620,8,4,a,'#3c78c8'));cardN(960,470,back(pr(t,v_('h14')+1.3,v_('h14')+1.55)),'これより 下は なし',{z:110,col:RE})},
 h15(t){face2(t,'h15','kraft',{m:'worry',aL:.3,aR:2.7},{rim:'navy'})},
 h16(t){const u=eio(pr(t,v_('h16')+.1,v_('h16')+1.5));memori(t,u);clerkS(1330,520,.9)},
 h17(t){memori(t,1);doll(1330,930,1.5,{m:'angry',aL:2.2,aR:.4});},
 h18(t){dgo(t,[...ALL,'kuroi'],{m:'flat',aL:.3,aR:.3},{ku:0,ko:{dx:-60},z0:1.12,z1:1,u:len('h18')})},
 h19(t){dgo(t,[...ALL,'kuroi'],{m:'ok',aL:.3,aR:.3},{ku:0,ko:{dx:-60,gap:0},cx:900,cy:560,z0:1.2});const u=back(pr(t,v_('h19')+.5,v_('h19')+.8));at(1010,190,u*.72,()=>{for(const[x,y,r]of[[170,195,22],[208,245,13]])disc(x,y,r,'#fff',6);paper(()=>c.ellipse(0,0,300,190,0,0,7),'#a9c4da',14);c.save();c.beginPath();c.ellipse(0,0,300,190,0,0,7);c.clip();c.drawImage(IM.yuki,-320,60,700,320);yukiD(0,150,.95);for(let i=0;i<22;i++){c.fillStyle='#fff';c.beginPath();c.arc((hash(i)-.5)*580,((hash(i+4)*400+t*60)%400)-200,7+hash(i)*5,0,7);c.fill()}c.restore()})},
 h20(t){shout(t,{aL:2.8,aR:2.8})},
 // ---- 9. もどる ----
 j0(t){const u=t-s_('j0');if(u<1.5)mawasu(t,s_('j0')+.1,s_('j0')+1.4,-273,ondo(s_('j0')+1.5),{bg:'navy'});else{const T=ondo(t),r=eio(pr(u,4.7,5.7)),K=[...ALL,'kuroi'];cam(960,540,mix(1.08,1,pr(u,1.5,5)),()=>soto(t,{f:()=>{const y=mix(1000,-420,r);if(u>4.7){c.save();c.beginPath();c.rect(-400,y-10,2800,2400);c.clip();kota(t,960,960,.94,{g:K,dx:-60,d:{m:'wow',aL:.3,aR:.3}});c.restore()}dome(960,y,1.02,{in:()=>at(0,(1000-y)/1.02,1,()=>kota(t,0,0,.94,{g:K,dx:-60,lit:0,d:{m:'wow',aL:.3,aR:.3}})),sn:kSn(t)*(1-pr(u,2.4,3.8))})},f2:()=>{const a=cl((T+225)/20)*cl((-60-T)/60);if(a>0)fade(a,()=>{for(let i=0;i<22;i++){const q=(t*.75+hash(i))%1;puff(hash(i+7)*2000-40,mix(960,60,q),40+130*q,i+100)}})}}));kei(t)}},
 j1a(t){const u=back(pr(t,s_('j1a')+.02,s_('j1a')+.4));go(t,[...ALL,'kuroi'],{m:'wow',aL:.3,aR:.3},{k:.94,ko:{dx:-60},lit:1,fg:()=>fieldS(1560,mix(-200,300,u),.8)})},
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
const kurN=t=>{cam(1150,490,2.0,()=>domeIn(t,[...ALL,'kuroi'],{m:'flat',aL:.3,aR:.3},{ku:0,ko:{dx:-60}}))};
function memori(t,u){bg('cream');const x=560,Y=860;c.save();c.beginPath();c.rect(0,0,W,H);line([[x,Y],[x,mix(Y-120,-60,u)]],20,INK);for(let i=0;i<14;i++){const y=Y-i*70;if(y>mix(Y-120,-60,u))line([[x-26,y],[x+26,y]],8,INK)}c.restore();line([[x-70,Y],[x+70,Y]],22,RE);note('−273度',x-250,Y,72,{bg:'#cfe6ff',tape:0,r:-.03});note('いま',x+190,Y-104,58,{bg:'#fff',tape:0,r:.03});if(u>.45)note('太陽 6000度',x-270,mix(Y,430,1),62,{bg:'#ffd08a',tape:0,r:-.03,k:back(pr(u,.45,.6))});if(u>.8){note('何兆度',x-240,150,84,{bg:'#ff9a7a',tape:0,r:-.03,k:back(pr(u,.8,.98))});for(let i=0;i<3;i++)pen([[x+90,190-i*56],[x+130,140-i*56],[x+170,190-i*56]],14,RE,1,880+i)}}
const kaeri=(t,g,f)=>soto(t,{f:()=>{f();kota(t,960,960,1,{g,w:540,d:{m:'ok',aL:.3,aR:2.2+Math.sin(t2*9)*.3},dx:-60,kx:20})},f2:()=>kei(t)});
// 手の中の雪が くずれて、つくえに 山になる。雪は 顔から はなす
const yukiKu=(t,d,u)=>takujo(t,{aL:1.62,aR:.4,...d},()=>{const X=598,Y=716,k=cl(u/.7);if(u<.7)paper(()=>c.arc(X,Y-40,66*(1-k*.5),0,7),'#fff',8);if(u>0)for(let i=0;i<46;i++){const q=(t*1.1+hash(i))%1;if(u<q*.6)continue;c.fillStyle='#fff';c.beginPath();c.arc(X+(hash(i+9)-.5)*(90+130*q),mix(Y-10,940,q*q),6+hash(i+3)*7,0,7);c.fill()}const h=mix(.15,1,cl(u/1.6));c.fillStyle='#fbfdff';c.beginPath();c.moveTo(X-250,960);c.quadraticCurveTo(X,960-170*h,X+250,960);c.fill();mikago(1430,970,1.6)});
// 断熱のしくみ: かべの中が からっぽ → まほうびんと 同じ
function dannetu(t){const b=t>TM.n5b-.1,u=b?back(pr(t,TM.n5b,TM.n5b+.3)):0,X=mix(1180,540,b?eio(pr(t,TM.n5b-.05,TM.n5b+.35)):0),k=mix(1,.76,cl(u));bg('cream');clerkS(mix(330,1730,cl(u)),mix(420,240,cl(u)),mix(.75,.38,cl(u)));
 at(X,820,k,()=>{const D=(r,col)=>paper(()=>{c.arc(0,0,r,Math.PI,P2);c.closePath()},col,10);D(520,'#c3ccd8');D(480,'#16244e');D(400,'#c3ccd8');D(360,'#f6c987');for(let i=0;i<14;i++){const a=Math.PI*(1.1+hash(i)*.8),q=(t*.7+hash(i+5))%1,r=q<.5?mix(120,325,q*2):mix(325,150,(q-.5)*2);c.fillStyle='#e8622a';c.beginPath();c.arc(Math.cos(a+(q>.5?.12:0))*r,Math.sin(a+(q>.5?.12:0))*r,13,0,7);c.fill()}doll(0,0,.72,{m:'ok'});line([[-560,6],[560,6]],14,INK);const g=back(pr(t,v_('n5')+.5,v_('n5')+.75));at(0,-560,g*.9,()=>note('からっぽ',300,-10,84,{tape:0,bg:'#fff',r:.02}));if(g>0)line([[250,-520],[214,-392]],9,RE)});
 if(b)at(1390,800,u,()=>{const P=(e,h)=>{c.moveTo(-150+e,0);c.lineTo(150-e,0);c.lineTo(150-e,-420+h);c.quadraticCurveTo(150-e,-500+h,80-e*.4,-520+h);c.lineTo(-80+e*.4,-520+h);c.quadraticCurveTo(-150+e,-500+h,-150+e,-420+h);c.closePath()};paper(()=>P(-26,-20),'#4f9a86',12);c.fillStyle='#16244e';c.beginPath();P(0,10);c.fill();c.fillStyle='#c3ccd8';c.beginPath();P(34,40);c.fill();c.fillStyle='#d98a3c';c.beginPath();c.rect(-106,-380,212,350);c.fill();steam(0,-560,.9,t2,3);paper(()=>c.roundRect(-70,-590,140,60,14),'#3b4358',10);note('まほうびん',0,70,66,{tape:0,bg:'#fff',r:0})});if(b)big_('＝',1110,620,170,INK)}
// 音が とどかない: 窓の外の サテが 口だけ 動かす
const sateS=(t,u,d,o={})=>dgo(t,ALL,d,{ku:o.ku||0,kx:190,z0:1.18,cy:470,wf:(x,y)=>{const X=x+(o.ku?250:330),j=Math.abs(Math.sin(u*7))*22;at(X+Math.sin(u*3.5)*(o.ku?20:70),y+165-j,.6,()=>{sh(20,11);c.drawImage(IM['fd'+((u*7|0)%2)],-368,-218)},Math.sin(u*7)*.12)}});
const madoK=(t,z)=>{cam(1430,470,z*1.35,()=>mado(t,{m:'worry'},{m:0,k:{sn:1,sh:1}}));kei(t)};
