// 第9号「もっと大きいプリン」の時間割。KEY は行の名前 → 絵
const NAMES=[['もしも',600,300,'a1','#ffe0a0'],['シロクマ',1690,170,'a2','#cfe0fa',-.03],['黒井',1330,430,'a7','#fbf7ec',-.04],['サテ',1670,330,'a11','#cfe0fa'],['カピバラ',560,330,'c11','#e6d2b4'],['ニワトリ',330,330,'e10','#ffd9c0']];
const CUT={a0:'i:960:560',a0a:'w:cream',a7:'w:kraft',a8:'w:cream',a9:'w:kraft',a11:'w:cream',b0:'i:960:560',b2:'w:cream',b6:'w:cream',b9:'w:kraft',b12:'w:cream',b13:'w:kraft',c0:'i:960:560',c2:'w:cream',c3:'w:kraft',c4:'w:cream',c7:'w:kraft',c10:'w:cream',d0:'i:960:560',d2:'w:kraft',d6:'w:kraft',d8:'w:cream',d12:'w:cream',d14:'w:kraft',d17:'w:cream',e0:'i:960:560',e4:'w:kraft',e7a:'w:cream',e7d:'w:cream',e8:'w:kraft',e10:'w:cream',e12:'w:navy',e14:'w:cream',e19:'w:kraft',e21:'w:cream',e23:'w:navy',f0:'i:960:480',f2:'w:cream',f4:'w:navy',f7:'w:kraft',f12:'w:navy',g0:'i:960:480',g1b:'w:cream',g4:'w:cream',g5:'w:navy',g11:'w:cream',g12:'w:navy',g16:'w:cream',g17:'w:navy',j0:'i:960:560',j2:'w:cream',j13:'w:cream',k0:'i:960:480'};
const HB=[['#d99a30','#e6ad48'],['#3b6ea8','#4b7fba'],['#c0504a','#d0645c'],['#2f6f62','#3c8475'],['#46598f','#566ba4'],['#15203f','#1f2d55'],['#a8542c','#bb6538']];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['つぎは 10倍','つぎは 家サイズ','つぎは ビルサイズ','つぎは 富士山サイズ','つぎは 地球サイズ','つぎは 太陽サイズ','もとに もどす'][n-1],b=>{const w=(b-.5)*.12;
 if(n==1){flat('plate',1430,900,560,.22);pudd(1430,890,360,270-b*20,{wb:w,id:3})}
 if(n==2){pudd(1430,920,520,470-b*30,{wb:w,id:4});supu(1000,840,1.5,.1+b*.06)}
 if(n==3){spr('capS',1430,930-b*20,660,{id:900})}
 if(n==4){spr('bldA',1180,930,200,{b:12});spr('bldB',1700,930,200,{b:12});pudd(1440,930,420,560-b*24,{wb:w*.6,id:5})}
 if(n==5){still(()=>spr('fuji',1420,930,900));pudd(1420,930,620,300-b*14,{wb:w*.4,fz:.8,id:6})}
 if(n==6){pudS(1430,560-b*20,290,mix(.2,1,b),{})}
 if(n==7){hikaP(1430,560,230+b*14)}},{bp:[126,120,116,96,108,92,126][n-1]});
const go=(z0,z1,u,cy,f,cx=960)=>cam(cx,mix(cy,540,z1<z0?u:0),mix(z0,z1,u),f);
const dollB=(q,d)=>{const a=mix(.9,1.6,q),x=250,y=940,k=.95;doll(x,y,k,{aL:.4,aR:a,front:1,...d});const[X,Y]=handR(x,y,k,a),h=mix(.12,1.5,q),l=300;supu(X+Math.sin(h)*l,Y-Math.cos(h)*l,.95,h+Math.PI);hand(X,Y,22*k)};
const eat=(a,B,mo)=>{const h=handR(960,1230,2,a),X=mix(h[0]-255,B[0],mo),Y=mix(h[1]-6,B[1],mo),dx=h[0]-X,dy=h[1]-Y;supu(X,Y,Math.hypot(dx,dy)/330,Math.atan2(dx,-dy));hand(h[0],h[1],44);return[X,Y]};
const zigu=(x,y,k)=>{for(let i=0;i<3;i++)pen([[x+i*50,y],[x+i*50+22*k,y-46]],10,INK,1,870+i)};
const plateP=(x,y,w,f)=>{flat('plate',x,y,w,.22);f()};
const p5=(t,o={})=>{plateP(960,892,440,()=>futi(()=>pudd(960,884,250,185,{sd:0,wb:Math.sin(t*9)*.035,...o})))};    // 5cm
const p50=(t,o={})=>pudd(1180,918,560,420,{wb:Math.sin(t*6)*.03,id:2,...o});                            // 50cm
const p500=(t,x,o={})=>pudd(x,905,1040,720,{wb:Math.sin(t*3.2)*.018,id:7,...o});                        // 5m
const pS=(t,a)=>{const u=t-a;return u<0?0:.16*Math.exp(-u*.32)*Math.sin(u*2.1)};                        // 50m: ゆっくりゆれる
const p50m=(t,o={})=>pudd(960,900,960,760,{id:8,...o});
const RYU=(t,x,y,k)=>doll(x,y,k,{m:'ok',aL:.3,aR:.3});
const asa=(t,q,d,f,o={})=>teppen(t,q,()=>{dollP(960,TY(960)+8,1.0,d,o.bt);if(f)f()},o);
const KEY={
 // ---- 先出し ----
 o1(t){const u=eio(pr(t,s_('o1')+.7,s_('o1')+2.6));cam(mix(960,1240,u),mix(540,250,u),mix(1,2.7,u),()=>{const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'#4a84c4');g.addColorStop(.6,'#fabe82');g.addColorStop(1,'#ffdea0');c.fillStyle=g;c.fillRect(-900,-900,3800,2800);hiru(760,360,100,.8);still(()=>spr('fuji',430,980,1200,{b:14}));pudd(1240,960,1130,620,{id:6,fz:.8,wb:Math.sin(t*1.2)*.006});kumo(t,900,1,1,.8);kumo(t,1000,1,3,1);const v=t>v_('o1')-.2;doll(1240,352,.34,{m:'ok',aL:v?2.5:.4,aR:v?2.6:1.2});const[X,Y]=handR(1240,352,.34,v?2.6:1.2);supu(X+(v?12:22),Y-(v?24:2),.13,v?Math.PI+.4:-1.2)})},
 o2(t){cam(860,610,1.5,()=>asa(t,1,{m:'ok',aL:.3,aR:1.4}));kuro(t,1560,300,.52);cardN(480,190,back(pr(t,v_('o2')+.7,v_('o2')+.95)),'約4000億年',{z:104,col:RE})},
 o3(t){face(t,'kraft',{m:'flat',aL:.3,aR:.3},{a:s_('o3'),rim:'navy'})},
 o4(t){uchu();for(let i=0;i<30;i++){const x=(i%10)*176+170,y=250+Math.floor(i/10)*210,k=back(pr(t,v_('o4')+.5+i*.045,v_('o4')+.7+i*.045));at(x,y,k,()=>{glow(0,0,96,.5,'190,170,255');c.fillStyle=['#5a4aa0','#3f5fae','#7a4a90'][i%3];c.beginPath();c.arc(0,0,58,0,7);c.fill();for(let j=0;j<9;j++){c.fillStyle='#fff';c.beginPath();c.arc((hash(i*9+j)-.5)*84,(hash(i*7+j+3)-.5)*84,2+hash(j)*3,0,7);c.fill()}})}kuro(t,960,480,.62)},
 o5(t){cam(960,610,1.5,()=>asa(t,1,{m:'worry',aL:1.7,aR:.6}))},
 ttl(t){const u=t-s_('ttl');uchu();const R=mix(120,980,eio(pr(u,.7,3.4)));pudS(960,mix(640,1330,eio(pr(u,.7,3.4))),R,0,{lw:16});[...'もっと大きい'].forEach((q,i)=>at(340+i*248,210,back(pr(u,.1+i*.09,.35+i*.09)),()=>{sh(20,10,.6);tx(q,0,0,205,'#fff',{f:DG,sw:38,st:'#15131c'})},(hash(i+5)-.5)*.12));at(960,520,back(pr(u,1.15,1.35)),()=>{sh(24,12,.6);tx('プリン',0,0,330,YE,{f:DG,sw:56,st:'#15131c'})},-.02)},
 // ---- 1. ふつうのプリン ----
 a0(t){const u=eio(len('a0'));cam(960,mix(800,560,u),mix(2.2,1.05,u),()=>taku(t,{m:'ok',aL:.6,aR:.6},()=>{binC(1330,900,1);p5(t)}))},
 a0a(t){const u=t-s_('a0a'),q=eio(pr(u,.05,.5)),a=mix(1.3,2.15,q),[X,Y]=handR(960,1230,2,a),sw=u>.5?Math.sin(u*22)*14:0;cam(1010,640,1.25,()=>taku(t,{m:u>1.3?'flat':'worry',aL:.5,aR:a},()=>{p5(t);binC(X-20,Y-76+sw,1,Math.PI);hand(X,Y+sw,44)}))},
 a1(t){const j=Math.abs(Math.sin(t*8))*22;taku(t,{m:'ok',aL:1.5+Math.sin(t*16)*.5,aR:1.5-Math.sin(t*16)*.5},()=>p5(t,{wb:Math.sin(t*16)*.06}));},
 a2(t){taku(t,{m:'worry',aL:.6,aR:.6},()=>p5(t),{bk:()=>kuma(1530,1030,820)})},
 a3(t){shout(t,{aL:.6,aR:.6,m:'angry'})},
 a4(t){const u=t-s_('a4'),n=Math.min(4,Math.floor(u/.85)),f=(u%.85)/.85,nb=Math.min(4,Math.floor(u/.85+.6)),P=[[1052,728],[912,716],[1030,800],[930,836]],B=[[.34,.92,.34],[-.24,1.02,.36],[.36,.36,.37]].slice(0,nb),q=n>3?0:f<.4?eio(f/.4):1-eio((f-.4)/.6),a=mix(2.05,1.25,q);taku(t,{m:f<.3&&n<4?'wow':'ok',aL:.5,aR:a},()=>{plateP(960,892,440,()=>{if(nb<4)futi(()=>pudd(960,884,250,185,{sd:0,wb:Math.sin(t*20)*.05*(1-f),bt:B}));else for(let i=0;i<4;i++)kakera(890+i*44,886+hash(i)*10,.2+hash(i+2)*.12,0,i)});const[X,Y]=eat(a,P[Math.min(n,3)],q);if(n<4&&f>=.4&&f<.93)kakera(X,Y-8,1.05,0,.1);if(n<4&&f>=.4)hand(...handR(960,1230,2,a),44)})},
 a5(t){taku(t,{m:'flat',aL:.4,aR:.4},()=>plateP(960,892,440,()=>{for(let i=0;i<4;i++)kakera(890+i*44,886+hash(i)*10,.2+hash(i+2)*.12,0,i)}))},
 a6(t){shout(t,{aL:2.8,aR:2.8})},
 a7(t){office2(t,{rg:ringing(t,s_('a7'),v_('a7')-.35)})},
 a8(t){face(t,'kraft',{m:'angry',aL:.3,aR:.3},{a:s_('a8'),ray:RE,rim:'navy'})},
 a9(t){bg('cream');clerkS(960,520,1.2)},
 a10(t){shout(t,{aL:.4,aR:2.8,m:'ok'})},
 a11(t){const u=back(pr(t,s_('a11')+.1,s_('a11')+.5));taku(t,{m:'wow',aL:.4,aR:.4},()=>{plateP(560,930,400,()=>pudd(560,922,230,170,{wb:Math.sin(t*9)*.03}));ponp(1330,mix(1500,950,u),.95,1)},{dx:560})},
 a12(t){const u=puU(t,v_('a12')+.2,1,1.0);taku(t,{m:'wow',aL:.4,aR:.4},()=>{ponp(1330,950,.95,u,{to:[-760,-40]});plateP(560,930,400,()=>pudd(560,922,230,170,{wb:Math.sin(t*9)*.03}))},{dx:560})},
 a13(t){cam(690,700,1.42,()=>taku(t,{m:'worry',aL:.4,aR:1.5},()=>{ponp(1330,950,.95,1,{to:[-760,-40]});plateP(560,930,400,()=>futi(()=>pudd(560,922,230,170,{sd:0,wb:Math.sin(t*9)*.02})))},{dx:560}))},
 a14(t){cam(1400,430,1.7,()=>taku(t,{m:'worry',aL:.4,aR:.4},()=>ponp(1330,950,.95,1,{to:[-760,-40]}),{dx:560}))},
 // ---- 2. 50cm ----
 b0(t){const u=t-s_('b0'),g=back(pr(u,.9,1.7));taku(t,{m:u>1?'wow':'ok',aL:.4,aR:.4},()=>{if(u<2.2)ponp(1720,950,.8,puU(t,s_('b0')+.3,1,.9),{to:[-560,-20]});pudd(1180,918,mix(130,560,g),mix(98,420,g),{wb:Math.sin(t*9)*.09*Math.exp(-Math.max(0,u-1.6)*1.3),id:2})},{dx:520})},
 b1(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 b2(t){const b=t>TM.b2b-.1;taku(t,{m:'ok',aL:.4,aR:.4},()=>{p50(t);const q=pr(t,v_('b2')+.2,v_('b2')+.7);if(q>0){line([[1510,918],[1510,mix(918,498,q)]],12,RE);for(const y of[918,mix(918,498,q)])line([[1486,y],[1534,y]],12,RE);cardN(1680,730,back(pr(q,.7,1)),'50cm',{z:100,col:RE})}},{dx:520});kuro(t,1640,250,.46)},
 b3(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 b3a(t){{const a=1.75+Math.sin(t*5)*.25,[X,Y]=handR(520,1230,2,a);taku(t,{m:'ok',aL:.6,aR:a},()=>{p50(t);supu(X+Math.sin(a)*150,Y+Math.cos(a)*150,.62,-a);hand(X,Y,44)},{dx:520})}},
 b4(t){const u=t-s_('b4'),q=eio(pr(u,1.3,1.9));cam(960+(u>1.3&&u<2.2?Math.sin(t*50)*7*(1-pr(u,1.6,2.2)):0),540,1,()=>taku(t,{m:u>1.2?'wow':'ok',aL:.6,aR:.6},()=>{pudd(1180,918,560,420,{wb:u<1.3?Math.sin(u*9)*.05*u:0,sq:q+(u<1.3?.05*u:0),id:2});if(u>1.5&&u<2.5)for(let i=0;i<12;i++){const a=-Math.PI*(i+.5)/12,v=pr(u,1.5,2.5),r=420+300*v;kakera(1180+Math.cos(a)*r,900+Math.sin(a)*r*.6+300*v*v,.6*(1-v*.5),0,a*3+v*4)}},{dx:520}))},
 b5(t){cam(900,620,1.3,()=>taku(t,{m:'flat',aL:.3,aR:.3},()=>pudd(1180,918,560,420,{sq:1,id:2}),{dx:520,m:0}));meta(t)},
 b6(t){const b=t>TM.b6b-.1;bg('cream');clerkS(880,270,.46);pudd(480,760,150,112,{id:1});pudd(1400,760,620,470,{id:2,sq:.12});arrow([620,640],[mix(620,1000,pr(t,v_('b6'),v_('b6')+.5)),640],18,RE,1,71);cardN(1400,440,back(pr(t,v_('b6')+.3,v_('b6')+.55)),'重さ 1000倍',{z:92,col:RE});if(b)at(1400,mix(700,790,0),back(pr(t,TM.b6b+.1,TM.b6b+.35)),()=>{c.save();c.scale(1,.22);c.fillStyle='rgba(60,120,200,.55)';c.beginPath();c.arc(0,-90,320,0,7);c.fill();c.restore();});if(b)cardN(1400,680,back(pr(t,TM.b6b+.2,TM.b6b+.45)),'底 100倍',{z:92,col:'#1d5f9a'})},
 b7(t){face(t,'kraft',{m:'worry',aL:.3,aR:1.7},{a:s_('b7'),rim:'navy'})},
 b8(t){bg('cream');clerkS(560,480,.9);pudd(1330,860,600,440,{sq:.35+.04*Math.sin(t*7),id:2});for(let i=0;i<3;i++)arrow([1130+i*200,250+Math.sin(t*6)*14],[1130+i*200,440+Math.sin(t*6)*14],16,RE,1,60+i);pen([[1190,700],[1230,720],[1190,740]],10,INK,1,81);pen([[1450,700],[1410,720],[1450,740]],10,INK,1,82);pen([[1270,790],[1320,770],[1370,790]],10,INK,1,83)},
 b9(t){kumas(t,1)},
 b10(t){kumas(t,1,1)},
 b11(t){shout(t,{aL:2.8,aR:2.8})},
 b12(t){bg('cream');clerkS(560,480,.9);cardN(1330,480,back(pr(t,v_('b12')+.3,v_('b12')+.55)),'かたさ 10倍',{z:130,col:'#1d5f9a'})},
 b13(t){const u=t-s_('b13'),q=1-back(pr(u,.4,.9));taku(t,{m:u>.6?'wow':'worry',aL:.5,aR:.5},()=>pudd(1180,918,560,420,{sq:Math.max(-.12,q),wb:u>.6?Math.sin((u-.6)*16)*.10*Math.exp(-(u-.6)*2.4):0,id:2}),{dx:520})},
 b14(t){taku(t,{m:'ok',aL:2.6,aR:2.6},()=>p50(t),{dx:520})},
 b15(t){taku(t,{m:'worry',aL:.5,aR:.5},()=>pudd(1060,918,480,360,{wb:Math.sin(t*6)*.03,id:2}),{dx:470,bk:()=>kuma(1600,1030,860)})},
 b16(t){taku(t,{m:'angry',aL:.3,aR:1.7,front:1},()=>pudd(1060,918,480,360,{wb:Math.sin(t*6)*.03,id:2}),{dx:640,bk:()=>kuma(1600,1030,860)})},
 b17(t){shout(t,{aL:2.8,aR:2.8})},
 // ---- 3. 5m ----
 c0(t){const u=t-s_('c0'),g=back(pr(u,1.0,2.0));niwa(t,()=>{pudd(1000,905,mix(105,1040,g),mix(72,720,g),{wb:Math.sin(t*6)*.05*Math.exp(-Math.max(0,u-1.9)*1.2),id:7});if(u<2.6)ponp(260,930,.55,puU(t,s_('c0')+.35,1,.9),{to:[1100,-30]});doll(200+(u>2?0:0),1000,.55,{m:u>1.2?'wow':'ok',aL:.4,aR:.4})})},
 c1(t){niwa(t,()=>{p500(t,1000);doll(330,1010,.95,{m:'wow',aL:2.6,aR:2.6})});meta(t)},
 c2(t){bg('cream');clerkS(420,380,.62);still(()=>spr('house',500,900,330));pudd(1250,900,900,620,{wb:Math.sin(t*3)*.015,id:7});doll(740,905,.36,{m:'ok'});cardN(1250,560,back(pr(t,v_('c2')+.2,v_('c2')+.45)),'100トン',{z:150,col:RE});meta(t)},
 c3(t){niwa(t,()=>{p500(t,1080);dollP(430,1010,.95,{m:'ok',aL:.4,aR:1.5})});meta(t)},
 c4(t){const u=t-s_('c4');cam(960,560,mix(1.0,1.18,eio(pr(u,0,3.6))),()=>naka9(t,()=>{},{g:()=>{const f=(u*1.5)%1,q=Math.sin(f*Math.PI),a=mix(.8,2.2,eio(q)),[X,Y]=handR(900,960,1.25,a);dollP(900,960,1.25,{m:f>.35&&f<.6?'wow':'ok',back:0,aL:.6,aR:a},f>.12&&f<.6?1.7:0);for(let i=0;i<3;i++){const v=pr(f,.12+i*.05,.55+i*.05);if(v>0&&v<1)kakera(X+90+i*34,Y+20+v*v*260,.26+.06*i,0,v*4+i)}}}));meta(t)},
 c5(t){naka9(t,()=>{},{g:()=>dollP(900,922,1.2,{m:'ok',aL:.4,aR:.7})});meta(t)},
 c5a(t){naka9(t,()=>{},{ho:back(pr(t,s_('c5a')+.5,s_('c5a')+.8)),g:()=>dollP(860,922,1.2,{m:'ok',aL:.4,aR:t<s_('c5a')+.9?2.0+Math.sin(t*22)*.2:.8})})},
 c5b(t){naka9(t,()=>{},{ho:1,g:()=>dollP(860,922,1.2,{m:'ok',aL:2.6,aR:2.6})})},
 c5c(t){naka9(t,()=>{},{ho:1,hf:()=>kuma(-30,mix(700,520,eio(pr(t,s_('c5c')-.1,s_('c5c')+.25))),560),g:()=>dollP(860,922,1.2,{m:'worry',aL:.4,aR:.7})})},
 c5d(t){const u=back(pr(t,v_('c5d')+.35,v_('c5d')+.55));naka9(t,()=>{},{ho:1,hf:()=>kuma(-30,520,560),g:()=>{at(1330,400,u,()=>{pudS(0,0,215,1,{lw:0,b:0})});dollP(900,922,1.2,{m:'angry',aL:.4,aR:2.2,front:1})}});meta(t)},
 c6(t){face(t,'#ffb861',{m:'wow',aL:2.4,aR:2.4},{a:s_('c6'),ray:RE,rim:'kraft'});steam(420,420,.8,t);steam(1500,420,.8,t,3)},
 c7(t){const b=t>TM.c7b-.1;bg('cream');at(1200,520,1,()=>{pudd(0,340,1060,700,{id:7});for(const[r,a]of[[330,.35],[230,.5],[130,.8]]){c.fillStyle=`rgba(255,110,40,${a*(.85+.15*Math.sin(t*5+r))})`;c.beginPath();c.ellipse(0,40,r*1.1,r*.8,0,0,7);c.fill()}});steam(1200,150,.8,t);clerkS(380,470,.78);if(b)cardN(1200,560,back(pr(t,TM.c7b+.2,TM.c7b+.45)),'1年いじょう',{z:140,col:RE})},
 c8(t){face(t,'kraft',{m:'worry',aL:.3,aR:1.8},{a:s_('c8'),rim:'navy'})},
 c9(t){bg('cream');clerkS(560,250,.46);const u=eio(pr(t,v_('c9')+.1,v_('c9')+.9));pudd(420,730,120,82,{id:1});cardN(420,850,1,'1時間',{z:80});pudd(1300,800,mix(120,960,u),mix(82,560,u),{id:7});cardN(1300,560,back(pr(t,v_('c9')+1.9,v_('c9')+2.15)),'1万倍',{z:180,col:RE})},
 c10(t){shout(t,{aL:2.8,aR:2.8,m:'worry'})},
 c11(t){ofuro(t,{m:'worry',aL:.3,aR:.3})},
 c12(t){ofuro(t,{m:'wow',aL:1.6,aR:.4})},
 c13(t){cam(700,600,1.5,()=>ofuro(t,{m:'flat',aL:.3,aR:.3},0));meta(t)},
 c14(t){ofuro(t,{m:'worry',aL:1.7,aR:.3})},
 c15(t){ofuro(t,{m:'worry',aL:.3,aR:.3},1,()=>fieldS(960,mix(-200,230,back(pr(t,s_('c15'),s_('c15')+.4))),.78))},
 // ---- 4. 50m ----
 d0(t){const u=t-s_('d0'),g=back(pr(u,1.1,2.4));machi(t,()=>{pudd(960,900,mix(96,960,g),mix(76,760,g),{id:8,wb:u>2.3?pS(t,s_('d0')+2.3)*.5:0});if(u<2.6)ponp(230,960,.55,puU(t,s_('d0')+.35,1,1.0),{to:[1150,-60]});doll(130,1010,.36,{m:u>1.4?'wow':'ok',aL:.4,aR:.4})})},
 d1(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 d2(t){machi(t,()=>{p50m(t);const q=pr(t,v_('d2')+.1,v_('d2')+.8);line([[1500,900],[1500,mix(900,140,q)]],12,RE);cardN(1500,520,back(pr(q,.7,1)),'50m',{z:120,col:RE});doll(330,1010,.36,{m:'ok'})});kuro(t,1690,260,.42);meta(t)},
 d2p(t){machi(t,()=>{p50m(t);const y=mix(-500,0,back(pr(t,s_('d2p')+.1,s_('d2p')+.7)));supu(470,900+y,1.45,0);fieldS(470,330+y,.7);doll(230,1010,.42,{m:'wow',aL:.4,aR:.4})});meta(t)},
 d2q(t){shout(t,{aL:.5,aR:.5,m:'wow'},()=>supu(1560,760,2.0,.12))},
 d3(t){machi(t,()=>{p50m(t);dollB(eio(pr(t,v_('d3')-.1,v_('d3')+.1)),{m:'ok'})});meta(t)},
 d4(t){const a=s_('d4');machi(t,()=>{p50m(t,{wb:pS(t,a)});dollB(1-eio(pr(t,a+.3,a+.6)),{m:t<a+1?'ok':'flat'})});const q=Math.floor((t-a)/1.25);[...'ぷるん'].forEach((s,i)=>{const k=back(pr(t,a+.5+i*1.5,a+.9+i*1.5));if(k>0)at([620,960,1300][i],[330,200,330][i],k,()=>{sh(18,10,.5);tx(s,0,0,190,'#fff',{f:DG,sw:34,st:'#15131c'})},pS(t,a)*2)});meta(t)},
 d5(t){machi(t,()=>{p50m(t,{wb:pS(t,s_('d4'))});dollB(0,{m:'flat'})});meta(t)},
 d6(t){bg('cream');clerkS(960,250,.46);pudd(460,800,180,130,{wb:Math.sin(t*17)*.13,id:1});pudd(1330,800,760,560,{wb:Math.sin(t*2.6)*.10,id:8})},
 d7(t){machi(t,()=>{p50m(t,{wb:pS(t,s_('d4'))});dollB(0,{m:'worry'})});meta(t)},
 d8(t){bg('cream');clerkS(560,480,.95);at(1330,480,back(pr(t,v_('d8')-.05,v_('d8')+.2)),()=>{c.save();sh(18,10,.4);c.fillStyle='#fffdf6';c.fillRect(-230,-270,460,540);c.restore();c.fillStyle=RE;c.fillRect(-230,-270,460,120);tx('食べられるのは',0,-208,52,'#fff',{f:DG});big_('あした',0,30,140,INK);big_('まで',0,180,90,INK)},.03)},
 d9(t){shout(t,{aL:2.8,aR:2.8,m:'wow'})},
 d10(t){bg('cream');clerkS(960,520,1.2)},
 d11(t){shout(t,{aL:1.9,aR:1.9,m:'worry'})},
 d12(t){bg('cream');clerkS(400,400,.72);const k=i=>back(pr(t,v_('d12')+1.3+i*.09,v_('d12')+1.55+i*.09));doll(780,900,1.35,{m:'ok',aL:.3,aR:.3});for(let i=0;i<8;i++)at(1090+(i%4)*190,[600,860][Math.floor(i/4)],k(i),()=>pudd(0,0,130,98,{wb:Math.sin(t*9+i)*.05,id:i,lw:9}));cardN(1370,280,back(pr(t,v_('d12')+1.2,v_('d12')+1.45)),'1人 8個',{z:120,col:RE})},
 d13(t){face(t,'navy',{m:'worry',aL:.3,aR:.3},{a:s_('d13'),rim:'kraft'})},
 d14(t){const u=t-s_('d14');machi(t,()=>{p50m(t,{wb:pS(t,s_('d14')-3)*.6});const z=(n,x0,x1,y,w,d,o={})=>{const v=eio(pr(u,d,d+1.0)),X=mix(x0,x1,v),Y=y-(v<1?Math.abs(Math.sin(t*9+d*5))*22:0);if(o.te){const[a,b]=paw(X,Y,w,1,o.aR);supu(a+6,b-150,.52,Math.PI+.12)}spr(n,X,Y,w,{...o,wk:v<1&&v>0?(n=='bear'?Math.sin(t*9+d*5):t*11+d*5):undefined})};z('capS',-400,190,1010,370,.1,{fl:1,id:820,sp:SPN});z('pengK',2300,1055,1020,190,.6,{id:823,sp:SPN,aR:2.0+Math.sin(t*5)*.1});z('inuS',2300,1365,1010,240,.3,{id:822,sp:u>1.3?SPN:0});z('hen',-300,625,1020,230,.7,{id:826,sp:SPN});z('bear',2500,1695,1020,450,.2,{id:824,te:1,aR:2.05+Math.sin(t*5)*.08})});meta(t)},
 d15(t){const a=2.05+Math.sin(t*6)*.08;cam(1230,722,1.2,()=>machi(t,()=>{p50m(t);const[X,Y]=paw(1450,1040,600,1,a);supu(X+6,Y-190,.66,Math.PI+.12);kuma(1450,1040,600,{aR:a,aL:.9});doll(970,1010,1.0,{m:'worry',aL:.3,aR:.3})}))},
 d16(t){shout(t,{aL:.6,aR:.6})},
 d17(t){bg('cream');clerkS(330,420,.66);at(790,900,1,()=>{paper(()=>c.roundRect(-150,-560,300,560,20),'#dfe6ee',14);line([[-140,-370],[140,-370]],6,'#aab2c0');c.fillStyle='#8c93a1';c.fillRect(104,-330,16,120);c.fillRect(104,-480,16,70)});pudd(1430,900,860,660,{id:8,wb:Math.sin(t*2.4)*.03});},
 d18(t){machi(t,()=>{p50m(t);const q=eio(pr(t,v_('d18')+1.0,v_('d18')+1.7));if(q>0)arrow([1530,760],[1530,mix(740,150,q)],30,RE,1,60);dollP(400,940,.95,{m:'ok',aL:.4,aR:2.8})});meta(t)},
 // ---- 5. 富士山 ----
 e0(t){fujiS(t,back(pr(t,s_('e0')+1.1,s_('e0')+3.6)),t<s_('e0')+3.4)},
 e1(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 e2(t){fujiS(t,1);const q=pr(t,v_('e2')+.1,v_('e2')+.9);cardN(1090,260,back(pr(q,.5,.8)),'3776m',{z:150,col:RE});kuro(t,1690,230,.42);meta(t)},
 e3(t){fujiS(t,1,0,()=>{});rim('lawn',900);doll(960,935,1.05,{m:'ok',aL:.4,aR:2.7});meta(t)},
 e4(t){saka9(t,()=>{const x=mix(420,1050,len('e4')),y=SY(x)+14,k=1.05,a=2.2,b=Math.abs(Math.sin(t*6.5))*9*k,[hx,hy]=handR(0,0,k,a),L=.16,ox=hx,oy=hy+285*k,X=x+ox*Math.cos(L)-oy*Math.sin(L),Y=y-b-285*k+ox*Math.sin(L)+oy*Math.cos(L);walkD(t,x,y,k,{lean:L,aR:a});supu(X+10,Y-92,.36,Math.PI+.12);hand(X,Y,20*k);for(const[n,d,w,q]of[['pengK',-260,170,1],['inuS',-530,230,2]])spr(n,x+d,SY(x+d)+10-Math.abs(Math.sin(t*7+q))*34,w,{id:820+q,fl:n=='inuS'?1:0,wk:t*7+q,r:n=='pengK'?Math.sin(t*7)*.08:-.1})});meta(t)},
 e5(t){cam(960,540,1.15,()=>saka9(s_('e5'),()=>{doll(960,SY(960)+14,1.25,{m:'worry',lean:.22,aL:.2,aR:.2});for(const e of[0,1])puff(1150+e*60+((t*60)%60),430-e*24,20+e*10,70+e)}));meta(t)},
 e6(t){const f=((t-s_('e6'))*1.6)%1;cam(960,540,1.15,()=>saka9(s_('e5'),()=>{dollP(900,SY(900)+14,1.25,{m:f<.4?'wow':'ok',lean:.05,aL:.3,aR:mix(.8,2.2,Math.sin(f*Math.PI))},1);},[1130,80]));meta(t)},
 e7(t){saka9(s_('e5'),()=>{const x=900;doll(x,SY(x)+14,.62,{m:'flat',lean:.05,aL:.3,aR:.3})});meta(t)},
 e7a(t){saka9(t,()=>{puff(1180,390,190,31);puff(1500,350,90,33);doll(560,SY(560)+14,1.15,{m:'ok',aL:.4,aR:2.4,front:1})});meta(t)},
 e7b(t){const u=t-s_('e7b'),f=(u/1.25)%1,n=Math.min(1,Math.floor(u/1.25)),k=u>2.5?0:eio(pr(f,.15,.6)),a=mix(1.05,2.35,k),X0=900,Y0=SY(900)+14;cam(1010,470,1.3,()=>saka9(s_('e7a'),()=>{const[hx,hy]=handR(X0,Y0,1.15,a),w=k>0&&k<1?1:0;for(const[i,dx,dy,z]of[[0,-96,34,96],[1,12,-18,132],[2,128,22,104]]){const d=Math.exp(-((1180+dx-hx-70)**2)/26000)*(w?1:.35)*(u>.3?1:0);puff(1180+dx+d*46,390+dy-d*22+Math.sin(t*1.5+i)*5,z*(1-d*.12),31+i)}dollP(X0,Y0,1.15,{m:u<2.2?(w?'wow':'ok'):'worry',aL:.4,aR:a});if(k>.6||n>0)for(let i=0;i<4;i++){const v=(t*1.1+i*.27)%1,sx=hx+Math.sin(a)*80,sy=hy+Math.cos(a)*80;fade(1-v,()=>siz(sx-24+i*16,sy+14+v*120,7))}}))},
 e7c(t){cam(1010,470,1.3,()=>saka9(s_('e7a'),()=>{for(const[i,dx,dy,z]of[[0,20,20,96],[1,130,-34,128],[2,250,16,100]])puff(1180+dx,390+dy+Math.sin(t*1.5+i)*5,z,31+i);const Y0=SY(900)+14,a=1.75,[hx,hy]=handR(900,Y0,1.15,a);dollP(900,Y0,1.15,{m:'flat',aL:.4,aR:a});for(let i=0;i<3;i++){const v=(t*.9+i*.33)%1;fade(1-v,()=>siz(hx+66+i*14,hy+10+v*120,7))}}))},
 e7d(t){bg('cream');clerkS(430,470,.85);puff(1290,520,250,31);const q=back(pr(t,v_('e7d')+.35,v_('e7d')+.65));at(1290,470,q,()=>{c.save();sh(18,8,.35);c.beginPath();c.arc(0,0,196,0,7);c.fillStyle='#d6ecfa';c.fill();c.restore();c.lineWidth=20;c.strokeStyle='#2b2f3a';c.beginPath();c.arc(0,0,196,0,7);c.stroke();line([[142,142],[250,250]],38,'#2b2f3a');c.save();c.beginPath();c.arc(0,0,186,0,7);c.clip();for(let i=0;i<17;i++){const x=(hash(i)-.5)*330,y=(hash(i+30)-.5)*330;siz(x+Math.sin(t*1.3+i)*9,y+Math.cos(t*1.1+i*2)*9,13+hash(i+9)*9,1)}c.restore()})},
 e7e(t){face(t,'#8fc4e8',{m:'flat',aL:.3,aR:.3},{a:s_('e7e'),rim:'navy',f:()=>{for(const[i,x,y]of[[0,742,470],[1,1186,560],[2,770,690],[3,1150,745],[4,840,860],[5,1080,875]]){const v=(t*.55+i*.31)%1;siz(x,y+v*70,17*(1-.25*v))}}})},
 e8(t){saka9(s_('e5'),()=>{doll(860,SY(860)+14,1.15,{m:'worry',aL:.3,aR:1.7})});meta(t)},
 e9(t){bg('cream');clerkS(380,400,.68);for(let j=0;j<7;j++)for(let i=0;i<=j;i++){const k=back(pr(t,v_('e9')+.2+(6-j)*.12,v_('e9')+.4+(6-j)*.12));at(1240+(i-j/2)*118,250+j*100,k,()=>paper(()=>c.ellipse(0,0,44,56,0,0,7),(i+j)%3?'#fbf0e0':'#e8c39a',9))}cardN(1240,560,back(pr(t,v_('e9')+1.2,v_('e9')+1.45)),'100年ぶん いじょう',{z:104,col:RE})},
 e10(t){face(t,'#c8553a',{m:'wow'},{a:s_('e10')});fill('#c8553a');rays(YE);const b=talk('hen')?Math.abs(Math.sin(t*20))*26:0;spr('hen',960,1010-b,820,{id:826,r:Math.sin(t*22)*.02});rim('lawn',905)},
 e11(t){saka9(s_('e5'),()=>{doll(860,SY(860)+14,1.15,{m:'worry',aL:.2,aR:.2,lean:.3})});meta(t)},
 e12(t){const u=t-s_('e12');teppen(t,0,()=>{const x=mix(-60,900,eio(pr(u,.1,2.8)));walkD(u<2.8?t:0,x,TY(x)+8,.95,{lean:.08});});meta(t)},
 e13(t){face(t,'navy',{m:'wow',aL:.9,aR:.9},{a:s_('e13'),rim:'kraft'});fade(.9,()=>shiver(960,1160,2.4));for(let i=0;i<40;i++){c.fillStyle='#fff';c.beginPath();c.arc((hash(i)*2200+t*500)%2200-100,hash(i+9)*900+Math.sin(t*4+i)*20,5+hash(i+4)*6,0,7);c.fill()}},
 e14(t){bg('cream');clerkS(480,470,.85);pudd(1270,870,860,560,{fz:1,id:6});cardN(1270,600,back(pr(t,v_('e14')+.5,v_('e14')+.75)),'約−6度',{z:130,col:'#1d5f9a'})},
 e15(t){cam(960,650,1.5,()=>asa(t,0,{m:'ok',aL:.5,aR:1.4},null,{bt:1}));meta(t)},
 e16(t){const u=len('e16');cam(960,mix(560,540,u),mix(1.12,1,eio(u)),()=>teppen(t,eio(pr(u,.05,1)),()=>{doll(700,TY(700)+8,.95,{back:1,aL:.3,aR:.3});spr('pengK',860,TY(860)+8,150,{id:823});spr('inuS',520,TY(520)+8,190,{id:822,fl:1})}))},
 e17(t){cam(960,610,1.5,()=>asa(t,1,{m:'ok',aL:2.5,aR:2.6}));meta(t)},
 e18(t){cam(960,610,1.5,()=>asa(t,1,{m:'ok',aL:.4,aR:t<v_('e18')-.1?2.3:.6}))},
 e19(t){const q=Math.sin(t*44)*9;cam(960+q,560+q*.6,1.05,()=>asa(t,1,{m:'wow',aL:1.4,aR:1.4}))},
 e20(t){const u=len('e20');cam(960+Math.sin(t*30)*3,mix(560,520,u),1.05,()=>asa(t,1,{m:'worry',aL:1.0,aR:1.0},null,{ty:mix(700,760,u)}))},
 e21(t){const b=t>TM.e21b-.1;bg('cream');if(!b){const q=eio(pr(t,v_('e21'),v_('e21')+1.0));pudd(1200,860,900,560,{sq:.45*q,fz:.8,id:6});for(const e of[-1,1])arrow([1200+e*470,760],[1200+e*(520+80*q),800],18,RE,1,60+e);clerkS(360,430,.72)}else{still(()=>spr('fuji',1250,860,760));const q=pr(t,TM.e21b+.3,TM.e21b+1.0);line([[720,mix(860,240,q)],[1780,mix(860,240,q)]],12,RE);cardN(1250,200,back(pr(q,.6,1)),'限界 約10km',{z:110,col:RE});clerkS(360,430,.72)}},
 e22(t){cam(960,610,1.3,()=>asa(t,1,{m:'worry',aL:.3,aR:1.7},null,{ty:740}))},
 e23(t){uchu();clerkS(960,520,1.2)},
 e24(t){shout(t,{aL:2.8,aR:2.8})},
 // ---- 6. 地球サイズ ----
 f0(t){const u=t-s_('f0'),g=back(pr(u,1.0,2.6)),m=eio(pr(u,3.0,5.6));uchu();globe(470,560,250,t*.1,{pin:0});at(1330,560,1,()=>pudS(0,0,mix(26,mix(220,265,m),g),m,{wv:m<1?2:0}));if(u<2.8)ponp(960,1010,.5,puU(t,s_('f0')+.3,1,1.0),{to:[620,-560]})},
 f1(t){uchu();globe(470,560,250,t*.1,{pin:0});pudS(1330,560,265,1);doll(900,930,.95,{m:'worry',aL:.3,aR:1.8})},
 f2(t){const b=t>TM.f2b-.1;if(!b){bg('cream');clerkS(960,200,.42);for(const[x,R,m,d]of[[330,90,0,0],[800,190,.45,.7],[1430,290,1,1.4]])at(x,620,back(pr(t,v_('f2')+d,v_('f2')+d+.3)),()=>{pudS(0,0,R,m);if(m>0)for(let i=0;i<6;i++){if(i==1)continue;const a=i*P2/6+.5;arrow([Math.cos(a)*(R+90),Math.sin(a)*(R+90)],[Math.cos(a)*(R+26),Math.sin(a)*(R+26)],10,RE,1,60+i)}})}else{uchu();[['earthN',420,330],['marsG',830,250],['moon',1170,170]].forEach(([n,x,w],i)=>at(x,540,back(pr(t,TM.f2b+i*.18,TM.f2b+.25+i*.18)),()=>{if(n=='earthN')c.drawImage(IM[n],-w/2,-w/2,w,w);else if(n=='moon')moonD(0,0,w/2);else{disc(0,0,w/2,'#c8653a',10);c.save();c.beginPath();c.arc(0,0,w/2,0,7);c.clip();fade(.55,()=>c.drawImage(IM.marsG,-w,-w,w*2.6,w*2));c.restore()}}));at(1530,540,back(pr(t,TM.f2b+.55,TM.f2b+.8)),()=>pudS(0,0,165,1));kuro(t,960,190,.4)}},
 f3(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 f4(t){hosi(t,()=>{const J=(x,h,d,p)=>HY(x)+tobi(t,h,d,p);doll(960,J(960,300,2.1,.3),.95,{m:'ok',aL:2.4,aR:2.4,wk:.2});spr('inuS',560,J(560,250,1.8,1.0),240,{id:822,fl:1});spr('pengK',1330,J(1330,310,2.0,.1),180,{id:823});spr('capS',1640,J(1640,250,1.9,.7)+20,400,{id:820})},{b:()=>{}})},
 f5(t){hosi(t,()=>{doll(960,HY(960)+tobi(t,290,2.1,1.0),1.2,{m:'ok',aL:2.6,aR:2.6,wk:.25})})},
 f6(t){const q=-.085+Math.sin(t*1.5)*.012,u=back(pr(t,s_('f6')+.05,s_('f6')+.4));uchu();c.fillStyle='#d9dfe8';c.beginPath();c.moveTo(960,800);c.lineTo(885,930);c.lineTo(1035,930);c.fill();c.save();c.translate(960,800);c.rotate(q*u);line([[-600,0],[600,0]],24,'#d9dfe8');at(-430,-222,1,()=>{c.drawImage(IM.earthN,-215,-215,430,430)});pudS(430,-222,210,1);c.restore();kuro(t,960,280,.5)},
 f6a(t){hosi(t,()=>{doll(560,HY(560)+6,1.05,{back:1,aL:.3,aR:2.5});const u=len('f6a');at(1200,mix(330,210,u),1,()=>kuma(0,240,520),Math.sin(t*1.4)*.2+.15);at(1200,mix(330,210,u),1,()=>0)})},
 f7(t){hosi(t,()=>{doll(960,HY(960)+6,1.25,{m:'worry',aL:.3,aR:.9,lean:.14})})},
 f8(t){bg('kraft');dan(t,pr(t,v_('f8')+.4,v_('f8')+.7),0);clerkS(420,460,.8)},
 f9(t){face(t,'navy',{m:'worry',aL:.3,aR:1.7},{a:s_('f9'),rim:'kraft'})},
 f10(t){const b=t>TM.f10b-.1;bg('kraft');dan(t,1,b?1:.0,1);clerkS(420,460,.8);if(!b)cardN(1240,480,back(pr(t,v_('f10')+.1,v_('f10')+.3)),'あつい',{z:130,col:RE})},
 f11(t){shout(t,{aL:2.8,aR:2.8,m:'wow'})},
 f12(t){hosi(t,()=>{doll(960,HY(960)+6,1.25,{m:'worry',aL:.3,aR:1.7})})},
 f13(t){hosi(t,()=>{doll(960,HY(960)+6,1.25,{m:'flat',aL:.3,aR:.3});fieldS(1430,mix(-200,330,back(pr(t,s_('f13'),s_('f13')+.4))),.85)})},
 f14(t){shout(t,{aL:2.8,aR:2.8})},
 f15(t){uchu();clerkS(960,520,1.2)},
 f16(t){shout(t,{aL:.4,aR:2.8})},
 // ---- 7. 太陽サイズ ----
 g0(t){const u=t-s_('g0'),g=back(pr(u,1.2,3.8));uchu();taiyo9(1500,500,290);at(560,500,1,()=>pudS(0,0,mix(8,292,g),1));if(u<1.6||g<.3)fade(1-pr(u,1.4,2.4),()=>{c.drawImage(IM.earthN,500,460,12,12)});if(u<3.6)ponp(1030,1020,.5,puU(t,s_('g0')+.3,2,1.1),{to:[-720,-640]});cardN(1500,905,1,'太陽',{z:74,r:0});cardN(560,905,back(pr(u,3.7,4)),'プリン',{z:74,r:0})},
 g1(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 g1a(t){uchu();pudS(1480,900,980,1);c.drawImage(IM.earthN,360,386,18,18);pen(oval(369,395,60,60),8,YE,1,41);doll(300,1010,.9,{m:'wow',aL:.3,aR:2.6})},
 g1b(t){bg('cream');clerkS(400,430,.72);const n=Math.floor(260*pr(t,v_('g1b')+.3,v_('g1b')+1.9));pudS(1240,520,390,1,{f:R=>{for(let i=0;i<n;i++){const a=i*2.39996,r=Math.sqrt(i/260)*R*.93;c.drawImage(IM.earthN,Math.cos(a)*r-21,Math.sin(a)*r-21,42,42)}}});cardN(1240,520,back(pr(t,v_('g1b')+1.4,v_('g1b')+1.65)),'約130万こ',{z:130,col:RE})},
 g2(t){uchu();pudS(1330,560,360,1);clerkS(560,480,.95);meta(t)},
 g3(t){uchu();const u=len('g3');pudS(1240,540,mix(360,320,u),1);doll(420,1010,1.3,{m:'worry',aL:.3,aR:1.7});meta(t)},
 g4(t){const b=t>TM.g4b-.1;bg('cream');clerkS(380,430,.72);const u=eio(pr(t,v_('g4')+.2,v_('g4')+1.5)),R=mix(360,250,u),h=b?eio(pr(t,TM.g4b,TM.g4b+1)):0;at(1240,520,1,()=>{pudS(0,0,R,1,{f:r=>{if(h>0)for(const[k,a]of[[.8,.3],[.55,.45],[.3,.8]]){c.fillStyle=`rgba(255,96,40,${a*h})`;c.beginPath();c.arc(0,0,r*k,0,7);c.fill()}}});for(let i=0;i<8;i++){const a=i*P2/8+.4;arrow([Math.cos(a)*(R+130),Math.sin(a)*(R+130)],[Math.cos(a)*(R+40),Math.sin(a)*(R+40)],16,RE,1,60+i)}})},
 g5(t){uchu();const u=eio(len('g5'));pudS(960,540,mix(330,290,u),1,{col:mixC(u*.7)});meta(t)},
 g6(t){uchu();const u=mix(.7,1,len('g6'));pudS(1240,540,285,1,{col:mixC(u)});doll(420,1010,1.3,{m:'worry',aL:.3,aR:1.6})},
 g7(t){uchu();pudS(1240,540,280,1,{col:mixC(1)});clerkS(520,480,.95)},
 g8(t){shout(t,{aL:2.9,aR:2.9,m:'ok'})},
 g9(t){uchu();pudS(1330,560,275,1,{col:mixC(1)});fieldS(560,mix(-200,470,back(pr(t,s_('g9'),s_('g9')+.4))),1.2)},
 g10(t){const b=t>v_('g10')+1.15;uchu();glow(1240,540,700,.4,'255,110,40');pudS(1240,540,270,1,{col:['#ffb45a','#c8481c','#6a1c0c']});dollP(560,b?900:930,1.2,b?{m:'wow',aL:2.7,aR:2.7,lean:-.2}:{m:'ok',aL:.4,aR:1.5});if(b){steam(560,360,.8,t);for(let i=0;i<8;i++){const a=i*P2/8;pen([[800+Math.cos(a)*50,560+Math.sin(a)*50],[800+Math.cos(a)*100,560+Math.sin(a)*100]],12,YE,1,61+i)}}},
 g11(t){bg('cream');clerkS(380,430,.72);at(1240,520,1,()=>{pudS(0,0,330,1,{col:['#ffb45a','#c8481c','#6a1c0c'],f:r=>{for(const[k,a]of[[.7,.5],[.45,.7],[.22,1]]){c.fillStyle=`rgba(255,${k<.3?240:180},${k<.3?190:70},${a*(.85+.15*Math.sin(t*9))})`;c.beginPath();c.arc(0,0,r*k,0,7);c.fill()}}});});cardN(1240,520,back(pr(t,v_('g11')+.5,v_('g11')+.75)),'1000万度',{z:140,col:RE})},
 g12(t){const u=t-s_('g12');uchu(mix(.8,.35,pr(u,1.4,2.6)));const q=eio(pr(u,1.3,2.8));if(q<1)pudS(960,540,mix(255,240,pr(u,0,1.3)),1,{col:['#ffb45a','#c8481c','#6a1c0c']});if(q>0)fade(q,()=>hikaP(960,540,mix(240,330,q)));if(q>0)glow(960,540,1500*q,.30*q,'255,150,60')},
 g13(t){uchu(.35);hikaP(1330,430,300);glow(1330,430,1300,.22,'255,150,60');doll(560,1010,1.35,{m:'flat',aL:.3,aR:2.5,front:1})},
 g14(t){uchu(.35);hikaP(1300,520,320);clerkS(520,480,.95)},
 g15(t){shout(t,{aL:.4,aR:2.7,m:'wow'})},
 g16(t){const b=t>TM.g16b-.1;bg('cream');clerkS(960,220,.42);pudd(520,860,560,420,{id:3});at(520,860,1,()=>{const h=300*eio(pr(t,v_('g16')+.4,v_('g16')+1.2));c.save();c.beginPath();c.moveTo(-196,-420);c.lineTo(196,-420);c.lineTo(280,0);c.lineTo(-280,0);c.clip();c.fillStyle='rgba(70,150,225,.72)';c.beginPath();c.moveTo(-300,30);for(let i=0;i<=30;i++)c.lineTo(-300+i*20,-h+Math.sin(i*.8+t*4)*7);c.lineTo(300,30);c.fill();c.restore();if(h>200)big_('水',0,-140,150,'#fff')});if(b){const q=pr(t,TM.g16b,TM.g16b+.6);arrow([860,650],[mix(860,1090,q),650],20,RE,1,60);at(1430,620,back(pr(t,TM.g16b+.4,TM.g16b+.7)),()=>{taiyo9(0,0,210);for(let i=0;i<12;i++){const a=i*2.4,r=40+i*13;disc(Math.cos(a+t*.6)*r,Math.sin(a+t*.6)*r,15,'#4f95d8',6)}})}},
 g17(t){const u=eio(len('g17'));asaP(t,u)},
 g18(t){uchu(.35);hikaP(1330,430,300);glow(1330,430,1200,.2,'255,150,60');dollP(560,935,1.25,{m:'worry',aL:.3,aR:.5})},
 g19(t){uchu(.35);hikaP(1500,560,250);clerkS(720,500,1.15)},
 g20(t){shout(t,{aL:2.0,aR:2.0,m:'worry'})},
 // ---- 8. もとの大きさ ----
 j0(t){const u=t-s_('j0'),q=eio(pr(u,.2,2.2));if(u<2.3){cam(960,540,1,()=>{uchu(.8);hikaP(960,430,mix(330,14,q))});const g=eio(pr(u,.9,2.2));globe(960,mix(1700,900,g),mix(420,700,g),t*.1,{pin:0,gl:0})}else{const z=mix(1.5,1.05,eio(pr(u,2.3,3.5)));cam(960,700,z,()=>taku(t,{m:'wow',aL:.5,aR:.5},()=>real(t)))}},
 j1(t){cam(960,640,1.15,()=>taku(t,{m:'flat',aL:.5,aR:.5},()=>real(t)))},
 j2(t){bg('cream');spr('pud',1200,900,900,{id:830,r:Math.sin(t*5)*.008});clerkS(400,420,.72)},
 j3(t){shout(t,{aL:2.8,aR:2.8,m:'ok'})},
 j4(t){taku(t,{m:'ok',aL:.5,aR:1.6},()=>{real(t);eat(1.6,[1000,778],0)})},
 j5(t){const u=t-s_('j5'),q=eio(pr(u,.2,.8)),r=eio(pr(u,1.0,1.8)),a=mix(mix(1.6,1.25,q),2.05,r);cam(960,700,1.35,()=>taku(t,{m:r>.6?(u>2.3?'ok':'flat'):'wow',aL:.5,aR:a},()=>{real(t,u>.8?1:0);const[X,Y]=eat(a,[1026,836],q*(1-r));if(u>.8&&u<1.75)kakera(X,Y-8,1.15,1,.1)}))},
 j6(t){face(t,'#ffd98a',{m:'ok',aL:.6,aR:.6},{a:s_('j6'),rim:'kraft'})},
 j7(t){taku(t,{m:'flat',aL:.5,aR:.5},()=>real(t,1),{bk:()=>kuma(1530,1030,820)})},
 j8(t){taku(t,{m:'worry',aL:.5,aR:.9},()=>real(t,1,mix(0,190,eio(pr(t,v_('j8')+.6,v_('j8')+1.1)))),{bk:()=>kuma(1530,1030,820)})},
 j9(t){const u=t-s_('j9'),d=eio(pr(u,.5,.9))-eio(pr(u,1.2,1.7)),g=u>.95;taku(t,{m:u>1?'wow':'worry',aL:.5,aR:.5},()=>{if(!g)real(t,1,190);else sara(1150);if(d>0)at(1530,1030,1,()=>0)},{bk:()=>{if(d<=.02)kuma(1530,1030,820)}});if(d>.02){at(mix(1530,1330,d),mix(1030,1120,d),1,()=>{spr('bear',0,0,mix(820,980,d),{id:824,r:-.22*d})});if(u>.9&&u<1.3)cardN(470,230,back(pr(u,.9,1.05)),'ぱくっ',{z:170,r:-.08,col:RE})}},
 j10(t){taku(t,{m:'flat',aL:.4,aR:.4},()=>sara(1150),{bk:()=>kuma(1530,1030,820)})},
 j11(t){cam(860,650,1.2,()=>taku(t,{m:'flat',aL:.3,aR:.3},()=>sara(1150),{bk:()=>kuma(1530,1030,820)}))},
 j12(t){shout(t,{aL:2.8,aR:2.8})},
 j13(t){ticket2(t,s_('j13'),[['プリンが',-210,92,INK],['小さい',-90,92,INK]],'おかわり',TM.stampT||e_('j13')+.3)},
 // ---- 9. 夜 ----
 k0(t){const u=eio(len('k0'));cam(960,mix(480,540,u),mix(1.2,1,u),()=>yoru(t))},
 k1(t){yoru(t,{aR:2.5})},
 k2(t){yoru(t);kuro(t,1500,400,.46)},
 k2a(t){yoru(t);clerkS(1500,400,.46)},
 k3(t){cam(900,560,1.12,()=>yoru(t))},
 fin(t){const u=t-s_('fin'),q=eio(pr(u,.4,7));cam(mix(960,1240,q),mix(540,250,q),mix(1,2.4,q),()=>yoru(t));if(u>8.4)dark(pr(u,8.4,9.7),'3,5,18')}
};
// しずく
const siz=(x,y,r,p=0)=>{c.save();if(!p)sh(4,2,.25);c.beginPath();c.moveTo(x,y-r*1.7);c.bezierCurveTo(x+r*.5,y-r*.8,x+r,y-r*.3,x+r,y+r*.15);c.arc(x,y+r*.15,r,0,Math.PI);c.bezierCurveTo(x-r,y-r*.3,x-r*.5,y-r*.8,x,y-r*1.7);c.fillStyle='#5fb0ea';c.fill();c.lineWidth=Math.max(2,r*.22);c.strokeStyle='#faf7ee';c.stroke();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.ellipse(x-r*.35,y,r*.18,r*.34,.3,0,7);c.fill();c.restore()};
const mixC=u=>{const A=[[255,233,166],[247,203,88],[221,159,53]],B=[[214,130,52],[150,72,22],[84,34,10]];return A.map((a,i)=>`rgb(${a.map((v,j)=>Math.round(mix(v,B[i][j],u)))})`)};
// 本物のプリン（カラメルつき）
const sara=x=>flat('plate',x,884,440,.35);
const real=(t,b=0,dx=0)=>{sara(960+dx);spr('pud',960+dx,944,300,{id:830,r:Math.sin(t*7)*.012,bt:b?2:0})};
// シロクマの上に、シロクマ9ひき
function kumas(t,q,p){bg('kraft');const s=Math.sin(t*5)*.012;for(let i=9;i>=1;i--)spr('bear',960+Math.sin(i*2.1)*26+s*i*70,960-150-i*74,300,{id:840+i,r:Math.sin(i*3.3)*.06,b:10});c.save();c.translate(960,965);c.scale(p?1.18:1.1,p?.72:.82);spr('bear',0,0,470,{id:824});c.restore();for(const e of[-1,1])pen([[960+e*330,760],[960+e*400,740]],10,INK,1,90+e);if(p)for(const e of[-1,1])for(let i=0;i<3;i++){const v=(t*1.4+i*.33)%1;c.fillStyle='#8fc7ee';c.beginPath();c.ellipse(960+e*(170+v*130),700+v*v*160-i*20,9,14,0,0,7);c.fill()}}
// プリンの中の、カピバラぶろ
function ofuro(t,d,m=1,f){naka9(t,()=>{},{hot:1,g:()=>{const bob=Math.sin(t*1.8)*6;c.save();c.beginPath();c.ellipse(620,860,430,96,0,0,7);c.fillStyle='#fff3c8';c.fill();c.beginPath();c.ellipse(620,866,404,82,0,0,7);c.fillStyle='#ffa23e';c.fill();c.restore();c.save();c.beginPath();c.rect(0,0,W,858+bob*.4);c.clip();spr('capS',620,960+bob-(talk('capy')?Math.abs(Math.sin(t*13))*8:0),560,{fl:1,id:820});c.restore();c.fillStyle='rgba(255,190,100,.55)';c.beginPath();c.ellipse(620,880,330,40,0,0,7);c.fill();steam(420,560,.7,t);steam(860,600,.7,t,2);doll(1340,922,1.2,d);if(f)f()}});if(m)meta(t)}
// 富士山とならべる
function fujiS(t,g,pu,f){c.drawImage(IM.skyd,-140,-160,2200,1300);hiru(260,190,62);still(()=>spr('fuji',1440,900,1080,{b:14}));if(g>0)pudd(520,900,820*g,406*g,{id:6,fz:g>.95?.8:0,wb:Math.sin(t*1.2)*.008});kumo(t,690,.95,3,.62);if(f)f();else{rim('lawn',885);if(pu)ponp(980,1010,.5,puU(t,s_('e0')+.4,2,1.1),{to:[-740,-150]});doll(1160,945,.6,{m:g>.3?'wow':'ok',aL:.4,aR:.4})}}
// 地球サイズのプリンの断面
function dan(t,k,h,z){at(1240,520,1,()=>{pudS(0,0,400,1,{f:R=>{at(0,0,k,()=>{const r=R*.5;const g=c.createRadialGradient(0,0,10,0,0,r);g.addColorStop(0,z?'#ffd0b8':'#ffffff');g.addColorStop(.5,'#d8f0ff');g.addColorStop(1,'#8ec9ee');c.fillStyle=g;c.beginPath();for(let i=0;i<=18;i++){const a=i/18*P2;c.lineTo(Math.cos(a)*r*(i%2?.94:1.04),Math.sin(a)*r*(i%2?.94:1.04))}c.fill();kori9(r);if(!z)big_('氷',0,6,150,'#1d5f9a')})}});if(h)for(let i=0;i<8;i++){const a=i*P2/8+.4,q=Math.sin(t*6)*10;arrow([Math.cos(a)*(330+q),Math.sin(a)*(330+q)],[Math.cos(a)*(228+q),Math.sin(a)*(228+q)],15,RE,1,60+i)}});if(z&&h){big_('氷',1240,526,150,'#1d5f9a');steam(1240,300,.8,t)}}
// プリンで朝が来る
function asaP(t,u){const g=c.createLinearGradient(0,0,0,900),m=(a,b)=>`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],u)))})`;g.addColorStop(0,m([10,14,44],[92,152,214]));g.addColorStop(1,m([50,44,92],[255,226,160]));c.fillStyle=g;c.fillRect(0,0,W,H);hikaP(1180,mix(900,420,u),200);c.save();sh(18,-8,.3);c.drawImage(IM.hillD,-240,600,2400,470);c.restore();rim('lawn',860);spr('house',1640,900,330,{id:811});spr('hen',330,960-Math.abs(Math.sin(t*3))*8,190,{id:826,fl:0});if(u<1)night(.7*(1-u));doll(720,930,1.05,{back:1,aL:.3,aR:.3})}
// 夜の庭。右上に、プリンの星
function yoru(t,o={}){fill('#0a1030');c.drawImage(IM.starN,-300,-260,2520,1300);c.save();sh(18,-8,.3);c.drawImage(IM.hillD,-240,640,2400,470);c.restore();rim('lawn',850);spr('house',1650,900,360,{id:811});night(.62);const k=1+.14*Math.sin(t*3);glow(1240,250,120*k,.7,'255,190,80');at(1240,250,1,()=>{for(let i=0;i<4;i++){const a=i*Math.PI/2;c.fillStyle='rgba(255,220,130,.8)';c.beginPath();c.moveTo(Math.cos(a+.3)*9,Math.sin(a+.3)*9);c.lineTo(Math.cos(a)*52*k,Math.sin(a)*52*k);c.lineTo(Math.cos(a-.3)*9,Math.sin(a-.3)*9);c.fill()}});pudS(1240,250,17,.35,{lw:3,b:0,col:['#fff6cf','#ffd765','#f59a26']});kuma(960,935,560,{back:1});spr('capS',330,935,380,{id:820,fl:1});doll(620,935,1.2,{back:1,aL:.3,aR:o.aR??.3});plY(1370,900,t)}
const plY=(x,y,t)=>{flat('plate',x,y-26,200,.35);spr('pud',x,y,136,{id:831})};
