// 第25号「重力を へらしたい」の時間割。KEY は行の名前 → 絵
const NAMES=[['シロクマ',690,232,'h4','#cfe0fa'],['もしも',420,560,'a1','#ffe0a0'],['黒井',1775,440,'a2','#fbf7ec',.04],['サテ',470,860,'a8','#cfe0fa']];
const HB=[['#d9a03a','#e2ac4a'],['#2f7f86','#3b8e95'],['#4a7a3a','#588a46'],['#3a4a8a','#475898'],['#7a4a2a','#885636'],['#8a3f52','#9a4c60']];
const HBP=[116,138,126,96,108,132];
const HOLD=(t,n,u)=>holdCard(t,u,HB[n-1],['冷蔵庫を 見あげて います','足を きたえて います','つばさを ためして います','木の 高さを はかって います','つかまる 所を さがして います','ふとんを しいて います'][n-1],b=>{const y=b*20;
 if(n==1){kan_(1400,380-y,2.1,Math.sin(u*6)*.05);fig(1400,1150,1.4,{m:'ok',aL:2.7,aR:2.7})}
 if(n==2)walk(1400,900,1.7,u*1.6,{m:'worry'});
 if(n==3){niwa(1400,820-y,2.0,{fly:1,w:Math.sin(u*9)*.8})}
 if(n==4){kiX(1250,900,760);niwa(1610,900,1.1,{wk:u*8});}
 if(n==5)at(1400,480,1,()=>fig(0,260,1.5,{m:'wow',aL:1.6+Math.sin(u*7)*.6,aR:1.6-Math.sin(u*7)*.6,wk:Math.sin(u*7)*.3}),u*.7-1);
 if(n==6)at(1400,720-y,.9,()=>futonS(0,0,1,{kara:1}))},{bp:HBP[n-1]});
const kaC=(t,k,f,b='cream',x=480,y=480,z=.95)=>ck(t,b,f,x,y,z);
const Q=(t,k,a,d=.25)=>back(pr(t,v_(k)+a,v_(k)+a+d));
const KX=1250;
// 台所で とぶ もしも
const tobu=(t,u,g,a,o={})=>{const[h,air]=hopN(u,g,a,o.gap??.5,o.n??9),cy=o.cy??540;kit(t,()=>{const y=FY-Math.min(h,1.41)*PX;if(air)shd(KX,FY+6,150,.25);const near=a>0&&u<a&&u>a-.25;fig(KX,y+(near?10:0),.8,{m:o.m||(air?'wow':'ok'),aL:air?2.5:.3,aR:air?2.6:.3,wk:air?.12:0,lean:near?.03:0});if(o.f)o.f(h)},o)};
const Y6=u=>{const w=u;if(w<0)return 0;if(w<1.02)return jH(w,1/6);return Math.max(0,1.41-.8175*(w-1.02)**2)};
const futa=(t,u)=>{};
// ニワトリが とぶ 空
const tori=(t,u,o={})=>{const X=u*420;sora(X);matiB(X*.8,o.y??720,1);niwa(960+Math.sin(u*1.3)*70,(o.ny??720)+Math.sin(u*2.1)*46,o.k??1.75,{fly:1,r:-.08+Math.sin(u*2.1)*.06,big:1})};
const yaneS=(t,f,o={})=>{sora(200,0,{n:4});cam(o.x??960,o.y??540,o.z||1,()=>{kiX(150,1200,900);ie(1160,1130,1.5);if(!o.nc)kan_(930,322,1);if(f)f()});if(o.rm)rim('kraft',918)};
const wide=(t,f)=>{sora(0,0,{n:5});rim('lawn',900);ie(560,935,.4);kiX(1130,945,800);niwa(1100,152,.2,{});kan_(1150,150,.2);fig(860,945,.115,{m:'ok'});if(f)f()};
const kaze=(u,n=9,v=1500)=>spdV(u,n,v);
const ukiL=(u,f)=>{const L=[[300,640,.4,-.3,(x,y,r)=>{ftn(x,y,.85,r);at(x,y,1,()=>{},0)}]];};
// うく 町
const machiU=(t,u,q=0)=>{sora(0,q);matiB(120,800+u*8,1);const g=(x,y,v,r,f)=>at(x+Math.sin(u*.7+x)*14,y-u*v,1,f,r*u*.35+r);
 g(440,720,24,-.10,()=>{ftn(0,30,1.0);bearX(0,-22,300,{hap:1})});g(960,330,20,.5,()=>kuru(0,60,.95));g(1390,560,24,-.3,()=>post(0,80,1.0));g(1660,400,30,.4,()=>inu(0,130,.62,{u:u*5}));g(860,690,22,.3,()=>{for(let i=0;i<6;i++){c.fillStyle=['#e2543f','#fff','#f2c14a','#fff','#5f9ac0','#fff'][i];if(!i)disc(0,0,66,'#fff',12);c.fillStyle=['#e2543f','#fff','#f2c14a','#fff','#5f9ac0','#fff'][i];c.beginPath();c.moveTo(0,0);c.arc(0,0,64,i*P2/6,(i+1)*P2/6);c.fill()}disc(0,0,12,'#fff',0)});g(1180,720,34,.14,()=>kan0(0,0));g(1640,760,18,-.25,()=>panF(0,0,.95))};
const kan0=(x,y)=>at(x,y,1,()=>{paper(()=>{c.moveTo(-52,-60);c.lineTo(52,-60);c.lineTo(74,40);c.lineTo(-74,40);c.closePath()},'#f7dc8a',8);paper(()=>{c.moveTo(-50,-66);c.lineTo(50,-66);c.lineTo(60,-34);c.quadraticCurveTo(44,-22,34,-36);c.quadraticCurveTo(14,-14,-4,-34);c.quadraticCurveTo(-30,-16,-60,-34);c.closePath()},'#8a4a22',5);paper(()=>c.ellipse(0,46,116,15,0,0,7),'#dfe9f2',7)});
const naku=(t,u,r)=>{sora(300);cam(960,540,1.02,()=>{fig(960,1270,2.2,{m:'worry',aL:.3+Math.sin(u)*.1,aR:.3-Math.sin(u)*.1});for(const e of[-1,1])mizu(960+e*66,520+Math.sin(u*2+e)*3,Math.max(1,r*(e<0?1:.86)),e*2)});rim('kraft',918)};
const holdS=(t,k,col,m,ex,dq)=>{col[0]=='#'?fill(col):bg(col);if(ex)rays('#fff6d8');const q=back(pr(t,v_(k)-.12,v_(k)+.12)),y=mix(1500,1020,ex?q:1),j=ex&&t<e_(k)?Math.sin(t*46)*5:0;mochi(960+j,y,1.8,{m},0,ex?Math.sin(t*20)*.03:0);if(dq)tumaS(960+j,y,1.8,dq);rim(col=='kraft'?'navy':'kraft',918)};
const KEY={
 o0(t){const u=Z('o0');const X=u*420;sora(X);matiB(X*.8,720,1);niwa(mix(-500,980,eio(pr(u,.1,1.9)))+Math.sin(u*1.3)*40,740+Math.sin(u*2.4)*46,1.9,{fly:1,r:-.1+Math.sin(u*2.1)*.06,big:1})},
 o1(t){const u=Z('o1');sora(900+u*200);niwa(mix(-300,2300,pr(u,0,1.9)),340,.85,{fly:1,r:-.12});fig(960,1190,1.7,{m:'wow',aL:.4,aR:2.4});rim('lawn',930)},
 o2(t){kaC(t,'o2',()=>{const u=t-v_('o2');tuma(1360,500,1.35,mix(0,3,back(pr(u,.2,.9))),.03)},'navy')},
 ttl(t){const u=Z('ttl'),X=u*300;sora(X);matiB(X,800,1);
  const ti=(s,x,y,z,col,i0)=>[...s].forEach((h,i)=>at(x+i*z*1.02,y,back(pr(u,.1+(i+i0)*.1,.34+(i+i0)*.1)),()=>{sh(22,10,.5);tx(h,0,0,z,col,{f:DG,sw:z*.19,st:'#15131c'})},-.05));
  niwa(1420,860+Math.sin(u*3)*30,1.15,{fly:1,r:-.08});tuba(620,1050+Math.sin(u*2.4)*26,.86,1.5+Math.sin(u*9)*.55,{r:.12});ti('重力を',330,190,240,'#fff',0);ti('へらしたい',880,330,205,YE,3)},
 // ---- 1. とどかない ----
 a0(t){const u=Z('a0'),w=pr(u,.2,2.3),[h,air]=hopN(u,1,2.9,.55,5);kit(t,()=>{const x=mix(-160,KX,w);if(w<1)walk(x,FY,.8,u);else fig(KX,FY-h*PX,.8,{m:air?'wow':u>5.4?'worry':'ok',aL:air?2.5:.3,aR:air||u>2.6?2.6:.3,wk:air?.1:0})})},
 a1(t){kit(t,()=>fig(KX,FY,.8,{m:'worry',aL:.3,aR:2.65}),{x:1330,y:500,z:1.6});rim('kraft',918)},
 a2(t){const u=Z('a2');tobu(t,u,1,.3,{gap:.5,f:()=>monos(1020,.25,'25cm',Q(t,'a2',.9))});kuro(t,1780,240,.42)},
 a3(t){sk(t,'a3',{m:'angry'})},
 a4(t){ck(t,'cream')},
 a5(t){up(t,'a5','kraft',{m:'flat',aL:.3,aR:.3})},
 a6(t){const u=Z('a6');bg('navy');STAR(110);c.save();c.translate(960,930);c.rotate(-.2);c.drawImage(IM.earth,-450,-450,900,900);c.restore();const[h]=hopN(u,1,.5,.5,9);fig(960,488-h*170,.6,{m:h?'wow':'ok',aL:h?2.4:.3,aR:h?2.4:.3});for(const e of[-1,1]){const q=(u*1.3)%1,X=960+e*250;at(X,250+q*70,1,()=>{paper(()=>{c.moveTo(-26,-80);c.lineTo(26,-80);c.lineTo(26,20);c.lineTo(66,20);c.lineTo(0,96);c.lineTo(-66,20);c.lineTo(-26,20);c.closePath()},RE,12)},e*.12)}kuro(t,1650,300,.6)},
 a7(t){sk(t,'a7',{m:'angry',aL:1.2,aR:2.5})},
 a8(t){const u=Z('a8');bg('kraft');rays('#fff6d8');fieldS(480,480,1.25);tuma(1370,mix(-400,520,back(pr(u,.1,.45))),1.35,0,.04)},
 a9(t){const u=Z('a9');if(u<2.9)dial(t,u,0,1);else{const w=u-2.9;kit(t,()=>{const[h,air]=hopN(w,.5,.5,.4,3);fig(KX-380,FY-h*PX*.5,.8,{m:air?'wow':'ok',aL:1.1+Math.sin(w*5)*.4,aR:1.1-Math.sin(w*5)*.4})});gfuda(1,back(pr(w,.1,.4)))}},
 a10(t){kaC(t,'a10',()=>cardN(1350,500,Q(t,'a10',.5),'半分',{z:260,col:RE}),'cream')},
 // ---- 2. 半分 ----
 b0(t){const u=Z('b0');tobu(t,u,.5,.7,{gap:.45});gfuda(1)},
 b1(t){const u=Z('b1');up(t,'b1','#f2b51f',{m:'wow',aL:1.4+Math.sin(u*6)*.5,aR:1.4-Math.sin(u*6)*.5})},
 b2(t){const u=Z('b2');tobu(t,u,.5,.2,{gap:.4,f:()=>{monos(790,.25,'25cm',pr(u,.2,.4),INK);monos(1030,.5,'50cm',Q(t,'b2',1.2))}});gfuda(1);kuro(t,1780,240,.42)},
 b3(t){kit(t,()=>fig(KX,FY,.8,{m:'worry',aL:.3,aR:2.65}),{x:1330,y:500,z:1.6});rim('kraft',918)},
 b4(t){const u=Z('b4');fill('#f4e0b4');c.fillStyle='rgba(214,168,96,.16)';for(let i=0;i<16;i++)c.fillRect(i*130,0,58,1080);const til=eio(pr(u,.4,1.1))*(1-eio(pr(u,6.3,6.9))),kx=560,a=1.57+.35;fig(kx,1020,1.55,{m:u>2?'wow':'ok',aL:.3,aR:a});rim('wood',880);const[hx,hy]=handR(kx,1020,1.55,a),fq=pr(u,1.6,6.6),gx=1185,sx=hx+212*Math.sin(til)*.86+80,sy=hy-40+til*70;
  if(til>.6)for(let i=0;i<34;i++){const f=((u*1.25+i/34)%1),sT=1.05+f/1.25;if(u<sT)continue;const y=sy+f*f*(866-fq*150-sy);if(y<866-fq*150){c.fillStyle='#fffdf6';c.strokeStyle='rgba(150,150,170,.35)';c.lineWidth=2;c.beginPath();c.ellipse(mix(sx,gx,Math.min(1,f*1.5)),y,17-f*4,26,0,0,7);c.fill()}}
  at(gx,884,1,()=>{c.fillStyle='rgba(200,226,236,.55)';c.beginPath();c.moveTo(-86,-250);c.lineTo(86,-250);c.lineTo(70,0);c.lineTo(-70,0);c.closePath();c.fill();if(fq>0){c.fillStyle='#fffdf6';const y=-12-fq*170;c.beginPath();c.moveTo(-72+y*.05,y);c.lineTo(72-y*.05,y);c.lineTo(68,-8);c.lineTo(-68,-8);c.fill()}c.lineWidth=9;c.strokeStyle='#faf7ee';c.beginPath();c.moveTo(-86,-250);c.lineTo(-70,0);c.lineTo(70,0);c.lineTo(86,-250);c.stroke()});
  at(hx+66,hy,1,()=>{paper(()=>{c.moveTo(-70,130);c.lineTo(-70,-130);c.lineTo(0,-200);c.lineTo(70,-130);c.lineTo(70,130);c.closePath()},'#f7f4ea',12);c.fillStyle='#5f9ac0';c.fillRect(-70,-20,140,110);tx('牛乳',14,38,50,'#fff',{f:DG});line([[-70,-130],[70,-130]],5,'#cfd6da')},til*1.25);hand(hx,hy,30);gfuda(1)},
 b6(t){const u=Z('b6');bg('kraft');narabe(u,.5,(y,q,i)=>at(0,y,1,()=>{disc(0,-34,58,'#d8463a',9);line([[0,-92],[10,-122]],9,'#6b4a2a')}));clerkS(960,440,.62)},
 b7(t){up(t,'b7','navy',{m:'ok',aL:.3,aR:1.9})},
 b8(t){const u=Z('b8'),T1=1.5,T2=3.1,f=pr(u,T1,T2),r=f<=0?eio(pr(u,1.1,T1))*.35:mix(.35,Math.PI,f),x=f<=0?mix(1330,1052,eio(pr(u,.3,1.2))):mix(1052,985,f),y=f<=0?512+r*40:mix(528,846,f*f*.8+f*.2),z=1+.5*eio(pr(u,3.6,5));cam(mix(960,985,(z-1)*2),mix(540,700,(z-1)*2),z,()=>{fill('#f4e0b4');c.fillStyle='rgba(214,168,96,.16)';for(let i=0;i<16;i++)c.fillRect(i*130,0,58,1080);rim('floorW',868);tab(1430,900,800,344);const p=eio(pr(u,1.7,2.9));u<1.7?fig(420,900,1.05,{m:'ok',aL:.3,aR:1.2}):fig(mix(420,690,p),900,1.05,{m:u>T2?'worry':'wow',aL:.6,aR:mix(1.2,.85,p),lean:p<1?.12:.05});pan(x,y,1.5,r);if(u>T2&&u<T2+.4)for(let i=0;i<7;i++)disc(985+(i-3)*46*(1+(u-T2)*3),850-hash(i)*70*Math.sin((u-T2)/.4*Math.PI),7,'#d99a4e',3)});if(u<3.6)gfuda(1)},
 b10(t){const u=Z('b10');bg('kraft');narabe(u,.5,(y,q,i)=>pan(0,y-6,1.25,q*Math.PI));clerkS(960,440,.62)},
 b11(t){tuki();const u=Z('b11');pan(1330,mix(300,845,pr(u,.2,1.9)**2),1.9,pr(u,.2,1.9)*Math.PI);c.drawImage(IM.earth,1560,90,170,170);clerkS(480,470,.95)},
 b12(t){sk(t,'b12',{m:'angry'})},
 // ---- 3. 3分の1 ----
 c0(t){dial(t,Z('c0'),1,2)},
 c1(t){kaC(t,'c1',()=>{STAR(90);at(1360,470,Q(t,'c1',1.2),()=>{disc(0,0,270,'#c9683c',16);c.save();c.beginPath();c.arc(0,0,262,0,7);c.clip();for(let i=0;i<9;i++){c.fillStyle=i%2?'rgba(120,50,24,.28)':'rgba(255,190,130,.25)';c.beginPath();c.ellipse(-190+hash(i)*380,-200+hash(i+5)*400,60+hash(i+2)*90,18+hash(i+3)*26,.2,0,7);c.fill()}c.fillStyle='#fdf6ee';c.beginPath();c.ellipse(0,-258,90,26,0,0,7);c.fill();c.restore();tx('火星',0,8,120,'#fff',{f:DG,sw:22,st:'#6b2c14'})})},'navy')},
 c2(t){const u=Z('c2'),a=.6,w=jT(1/3),b=a+w+.55,ap=b+w/2,k=u>ap-.02?Math.max(0,1-(u-ap)/1.4):0;tobu(t,u,1/3,a,{gap:.55,n:2,can:0,back:()=>{},f:()=>{}});kan_(mix(FX-60,FX+60,eio(pr(u,ap,ap+.3)))+Math.sin((u-ap)*22)*9*k,FT_,1,Math.sin((u-ap)*22)*.07*k);if(k>0)for(const e of[-1,1])for(const j of[0,1])line([[FX+60+e*(124+j*30),FT_-90],[FX+60+e*(136+j*34),FT_-30]],9,RE);gfuda(2)},
 c3(t){sk(t,'c3',{m:'wow'})},
 c4(t){const u=Z('c4');tobu(t,u,1/3,.15,{gap:.4,f:()=>monos(1010,.75,'75cm',Q(t,'c4',.1))});gfuda(2);kuro(t,1780,240,.42)},
 c5(t){const u=Z('c5');fill('#2f7f86');rays('#fbf0cf');const s=(u*1.4)%1<.45?Math.sin(u*48)*.06:0;kan_(960,720,4.0,s)},
 c6(t){ck(t,'navy',0,960,500,1.35)},
 c7(t){const u=Z('c7'),[h,air]=hopN(u,1/3,.1,.25,6);miti(u*190,()=>{fig(960,940-h*230,.8,{m:'ok',aL:air?1.5:.4,aR:air?1.5:.4,wk:air?.3:0})});gfuda(2)},
 c8(t){ck(t,'cream')},
 c9(t){up(t,'c9','navy',{m:'worry',aL:.2,aR:.2})},
 c10(t){const u=Z('c10');bg('navy');STAR(140);c.drawImage(IM.earth,-330,560,900,900);sute(820+u*14,430,1.25,-.12);cc(t,1500,560,v_('c10')+.5,()=>nezu(Math.sin(u*1.4)*24,30+Math.sin(u*2)*14,1.0,{v:1,r:u*.5}),'#cfe2ea',250);kuro(t,300,260,.5)},
 c11(t){const u=Z('c11');fill('#26345e');for(let i=0;i<3;i++){const X=370+i*590,q=back(pr(u,.1+i*.5,.35+i*.5));if(q<=0)continue;at(X,400,q,()=>{panel(0,0,530,460,['#cfd6e6','#f6d9b8','#cfe6c8'][i],()=>{if(i==0)nezu(Math.sin(u*1.3)*30,20+Math.sin(u*1.7)*30,1.15,{v:1,r:u*.6});else{const g=i==1?1/3:2/3;c.save();c.lineWidth=16;c.strokeStyle='#8a93a4';c.beginPath();c.arc(0,20,190,0,7);c.stroke();c.lineWidth=5;for(let j=0;j<12;j++){const a=j*P2/12+u*(1.2+g*2);c.beginPath();c.moveTo(Math.cos(a)*172,20+Math.sin(a)*172);c.lineTo(Math.cos(a)*196,20+Math.sin(a)*196);c.stroke()}c.restore();nezu(0,196-Math.abs(Math.sin(u*(5+g*5)))*(i==1?34:12),1.0,{v:1})}});note(['重力 ゼロ','3分の1','3分の2'][i],0,-262,64,{tape:0,bg:WH})})}
  const m=pr(t,s_('c12'),s_('c12')+.3);for(let i=0;i<3;i++){const X=370+i*590,w=[.42,.62,1][i],q=eio(pr(u,2.6+i*.4,3.4+i*.4));if(q>0){tx('筋肉の力',X-196,722,40,'#fff',{f:DG});c.save();sh(10,6,.35);c.fillStyle='#faf7ee';c.beginPath();c.roundRect(X-104,692,372,62,31);c.fill();c.restore();c.fillStyle=i==2?'#6fb04a':'#e2705a';c.beginPath();c.roundRect(X-94,702,Math.max(42,352*w*q),42,21);c.fill()}}if(m>0)maru(960+590,722,286,72,pr(t,v_('c12')+1.9,v_('c12')+2.4),YE)},
 c13(t){kaC(t,'c13',()=>cardN(1350,480,Q(t,'c13',.2),'2026年',{z:190,col:RE}),'cream')},
 c14(t){const u=Z('c14');const x=960+Math.sin(u*1.7)*430,l=Math.cos(u*1.7)<0;kit(t,()=>{shd(x,FY+6,180,.25);fig(x,FY-Math.abs(Math.sin(u*9))*34,.8,{m:'angry',wk:Math.sin(u*18)*.6,aL:.6+Math.sin(u*18)*.6,aR:.6-Math.sin(u*18)*.6,lean:l?-.1:.1});for(let i=0;i<3;i++)mizu(x+(l?1:-1)*(80+i*42),FY-300-((u*2+i/3)%1)*70,8)});gfuda(2)},
 c15(t){sk(t,'c15',{m:'ok'})},
 // ---- 4. 月 ----
 d0(t){const u=Z('d0');if(u<2.7){dial(t,u,2,3);return}const w=u-3.3,h=Y6(w);kit(t,()=>{const air=h>0,b=w>1.02;if(air)shd(KX,FY+6,140,.22);fig(KX,FY-h*PX,.8,{m:b?'worry':air?'wow':'ok',aL:air&&!b?2.5:b&&air?1.9:.3,aR:air&&!b?2.6:b&&air?1.9:.3,wk:air?.15:0});if(w>1.02&&w<1.5)for(let i=0;i<8;i++){const A=Math.PI*(i+.5)/8,R=70+(w-1.02)*160;line([[KX+Math.cos(A)*R,62+Math.sin(A)*R*.7],[KX+Math.cos(A)*(R+44),62+Math.sin(A)*(R+44)*.7]],12,YE)}if(w>1.2)hosi(KX,FY-h*PX-390,u)});gfuda(3)},
 d1(t){const u=Z('d1');up(t,'d1','kraft',{m:'worry',aL:.2,aR:.2},()=>at(960,300,1.9,()=>hosi(0,0,u)))},
 d2(t){kaC(t,'d2',()=>{STAR(100);at(1370,470,Q(t,'d2',1.1),()=>{moonD(0,0,260);tx('月',0,10,170,'#fff',{f:DG,sw:26,st:'#39466e'})})},'navy')},
 d3(t){const u=Z('d3'),h=Math.min(1.41,Y6(u-.2));kit(t,()=>{monos(950,1.5,'1.5m',Q(t,'d3',.9));shd(KX,FY+6,140,.22);fig(KX,FY-h*PX,.8,{m:h?'wow':'ok',aL:h?1.6:.3,aR:h?1.6:.3})});gfuda(3);kuro(t,1780,240,.42)},
 d4(t){up(t,'d4','#f2b51f',{m:'ok',aL:.4,aR:2.4})},
 d5(t){const u=Z('d5'),w=u-.7,h=Y6(w),hit=.7+.42,f=u-hit;const KR=1745;const P=q=>[mix(FX+60,720,q),mix(FT_,430,q)-Math.sin(q*Math.PI)*150];kit(t,()=>{if(f<1.9&&f>0){const q=f/1.9,[x,y]=P(q);kan_(x,y,mix(1,.62,q),-f*3.2)}else if(f<=0)kan_(FX+60,FT_,1);const wx=pr(u,3.7,6.2),x=mix(KR,1120,eio(wx));if(h>0)shd(KR,FY+6,140,.22);if(wx>0&&wx<1)walk(x,FY,.8,u,{m:'wow'});else fig(x,FY-h*PX,.8,{m:u>hit?'wow':'ok',aL:h>0?(f<0?mix(1.2,2.62,pr(f,-.42,0)):2.62):u>3.6?1.2:.3,aR:h>0?1.4:.3});if(f>0&&f<.3)for(let i=0;i<7;i++){const A=i*P2/7,R=90+f*260;line([[FX+110+Math.cos(A)*R,FT_-40+Math.sin(A)*R],[FX+110+Math.cos(A)*(R+40),FT_-40+Math.sin(A)*(R+40)]],11,YE)}},{can:0,sora:()=>{if(f>=1.9){const q=(f-1.9)/1.5;if(q<1)kan_(mix(720,470,q),mix(430,300,q)-Math.sin(q*Math.PI)*60,mix(.62,.3,q),-f*3.2)}}});gfuda(3)},
 d6(t){sk(t,'d6',{m:'wow',aL:.6,aR:2.5})},
 d7(t){const u=Z('d7');bg('cream');rim('lawn',800);const X0=330,D=215;const arc=(n,h,col,q)=>{const P=[];for(let i=0;i<=40*q;i++){const f=i/40;P.push([X0+D*n*f,800-Math.sin(0)*0-4*h*f*(1-f)])}if(P.length>1)line(P,13,col);if(q>0){const f=q;kan_(X0+D*n*f,800-4*h*f*(1-f),.7,f*P2*(n>1?3:1))}};arc(1,70,INK,pr(u,.2,.65));arc(6,420,RE,pr(u,.8,3.1));note('いつも',X0+D,900,60,{tape:0,k:back(pr(u,.65,.85))});note('月と 同じ',X0+D*6,900,60,{tape:0,bg:YE,k:back(pr(u,3.1,3.3))});for(let i=1;i<7;i++)line([[X0+D*i,790],[X0+D*i,830]],8,INK);clerkS(330,330,.66)},
 d8(t){const u=Z('d8');niw(t,()=>{kiX(330,1000,900);ie(1230,985,1.1);const A=pr(u,.3,1.5),B=pr(u,1.55,3.3),b2=pr(u,3.3,3.7);let x,y,r=0;if(A<=0)return;if(B<=0){x=mix(1015,560,A);y=mix(800,430,A)-Math.sin(A*Math.PI)*60;r=-A*4}else if(B<1){x=mix(560,1120,B);y=mix(430,391,B)-Math.sin(B*Math.PI)*260;r=-4+B*4}else{x=1120;y=391-Math.sin(b2*Math.PI)*34}kan_(x,y,.85,r);if(u>1.5&&u<1.8)for(let i=0;i<6;i++)disc(520-(i-3)*20,400+(i%3)*30+(u-1.5)*300,14,'#6fa04a',4)})},
 d9(t){const u=Z('d9');niw(t,()=>{kiX(330,1000,900);ie(1230,985,1.1);kan_(1120,391,.85);fig(720,925,.8,{m:'worry',aL:.2,aR:.2,lean:-.04})})},
 // ---- 5. 月と同じ 町 ----
 e0(t){const u=Z('e0'),[h,air]=hopN(u,1/6,.2,.28,9),[h2]=hopN(u,1/6,1.5,.28,9),X=u*300;miti(X,()=>{shd(720,952,190-h*60,.3);fig(720,950-h*300,.8,{m:air?'wow':'ok',aL:air?1.7+Math.sin(u*2)*.2:.4,aR:air?1.7-Math.sin(u*2)*.2:.4,wk:air?.42:0});at(1290,956-h2*250,.82,()=>{c.scale(-1,1);inu(0,0,1,{u:u*3})})});gfuda(3)},
 e2(t){const u=Z('e2');tuki();c.drawImage(IM.earth,1420,110,230,230);const X=(u*190);for(let i=0;i<3;i++){}const[h,air]=hopN(u,1/6,.1,.2,5);shd(600+X,908,220,.35);uchu(600+X,905-h*190,.95,{wk:air?.3:0,r:.05});kuro(t,330,280,.6)},
 e3(t){const u=Z('e3');arte(t,mix(0,.5,pr(u,.5,5)));cardN(560,190,Q(t,'e3',.1),'2026年 4月',{z:110,col:RE});kuro(t,1660,770,.5)},
 e4(t){up(t,'e4','#2f7f86',{m:'ok',aL:.4,aR:2.2})},
 e5(t){const u=Z('e5');arte(t,mix(.5,.98,pr(u,.1,2.2)));kuro(t,1660,770,.5)},
 e6(t){up(t,'e6','kraft',{m:'flat',aL:.2,aR:.2})},
 e7(t){const u=Z('e7'),a=.5*Math.cos(u*P2/6.9);pic('parkB',0,-60);rim('lawn',850);shd(960,930,300,.3);bura(940,300,1.12,a,{m:u>2.5?'flat':'ok'});if(u>4)zzz(1180,500,u);gfuda(3)},
 e9(t){KEY.e7(t);kuro(t,1660,270,.55)},
 e10(t){const u=Z('e10'),f=pr(u,2.4,5.8),w=pr(u,.1,1.6);niw(t,()=>{koya(1500,900,.72);const x=f>0?mix(1080,1420,f):mix(1500,1080,w),y=f>0?960-eio(f)*760:960;if(f<=0)shd(1080,964,240,.25);niwa(x,y,mix(1.15,.8,f),{fl:f<=0&&w<1,wk:w<1?u*10:0,fly:u>1.7,sp:15,r:f>0?-.2:0});fig(480,1000,1.05,{m:f>.1?'wow':'ok',aL:f>.1?1.4:.3,aR:f>.1?1.5:.3,lean:f>.1?.06:0})});gfuda(3)},
 e11(t){sk(t,'e11',{m:'wow'})},
 e12(t){tori(t,Z('e12'))},
 e13(t){const u=Z('e13'),q=pr(t,v_('e13')+1.5,v_('e13')+2.2);bg('kraft');rim('wood',860);at(1180,900,1,()=>{paper(()=>c.roundRect(-300,-150,600,150,26),'#dfe4ea',16);paper(()=>c.roundRect(-330,-196,660,54,20),'#8a93a4',12);c.fillStyle='#20324a';c.beginPath();c.roundRect(-190,-122,380,96,14);c.fill();tx(q<=0?'3kg':q<1?Math.round(mix(3000,500,q)/10)*10+'g':'500g',0,-70,78,YE,{f:DG})});niwa(1180,706,1.35,{fly:q>0,w:q>0?Math.sin(u*14)*.7:undefined});clerkS(430,440,.85)},
 e14(t){ck(t,'cream')},
 e15(t){up(t,'e15','#f2b51f',{m:'ok',aL:1.6+Math.sin(Z('e15')*12)*.4,aR:1.6+Math.sin(Z('e15')*12)*.4})},
 e16(t){const u=Z('e16');bg('kraft');rays('#fff6d8');fieldS(430,480,1.15);at(1330,mix(-500,330,back(pr(u,.1,.45))),1.15,()=>{for(const e of[-1,1])at(e*40,0,1,()=>{c.scale(-e,1);turn(0,0,.75,()=>{for(let i=7;i>=0;i--)turn(6,24+i*44,-.16-i*.05,()=>paper(()=>c.ellipse(-66-i*3,14,78+i*3,25,0,0,7),['#fff7e2','#ffd66b','#fff7e2','#f3a64e'][i%4],9));paper(()=>{c.moveTo(18,-12);c.quadraticCurveTo(30,190,-12,392);c.quadraticCurveTo(-46,300,-44,-8);c.closePath()},'#fffaf0',9)})})})},
 // ---- 6. 空をとぶ ----
 f0(t){const u=Z('f0'),L=3.4,f=pr(u,L,6),X=u*mix(330,520,pr(u,0,3));miti(X,()=>{const y=950-(f>0?eio(f)*620:Math.abs(Math.sin(u*7))*16);if(f<.5)shd(760,952,240*(1-f),.3);tuba(mix(560,900,pr(u,0,6)),y,.86,1.45+Math.sin(u*(9+pr(u,1,3)*7))*.55,{r:.1+f*.12,d:{m:f>0?'wow':'angry',wk:f>0?.15:Math.sin(u*15)*.6}});if(u>.4&&u<L)for(let i=0;i<4;i++){const q=(u*3+i/4)%1;fade(1-q,()=>puff(560-q*240+i*20,950-q*30,26,i))}})},
 f1(t){const u=Z('f1'),X=1200+u*560,r=Math.sin(u*.9)*.06;cam(960,540,1.08,()=>{sora(X);matiB(X*.8,700+Math.sin(u*.9)*60,1);const x=mix(-200,900,eio(pr(u,0,1.8)))+Math.sin(u*1.1)*110,y=830+Math.sin(u*1.5)*120;niwa(x+520+Math.sin(u*1.7)*60,mix(300,560,.5+.5*Math.sin(u*1.2)),.95,{fly:1,r:-.06});at(x,y,1,()=>tuba(0,0,1.0,1.5+Math.sin(u*7.5)*.5,{r:.18+Math.cos(u*1.5)*.14,d:{m:'ok'}}))},r)},
 f2(t){const u=Z('f2');sora(2200+u*600);rays('#fff6d8');tuba(960,1130,1.45,1.95+Math.sin(u*9)*.3,{d:{m:'wow'}});rim('kraft',918)},
 f3(t){const u=Z('f3'),X=3300+u*520;sora(X);matiB(X*.8,720,1);tuba(1180+Math.sin(u)*60,900+Math.sin(u*1.7)*60,1.0,1.5+Math.sin(u*7.5)*.5,{r:.14});niwa(1660,430+Math.sin(u*2)*40,.7,{fly:1});kuro(t,400,300,.7)},
 f4(t){const u=Z('f4'),f=eio(pr(u,.3,3.4));yaneS(t,()=>{const x=mix(-260,1240,f),y=mix(330,322,f)-Math.sin(f*Math.PI)*130-(1-f)*50*Math.sin(u*3);tuba(x,y+(f<1?0:0),.62,f<1?1.5+Math.sin(u*9)*.5:mix(1.5,.75,pr(u,3.4,4)),{r:f<1?.14*(1-f):0,d:{m:u>3.8?'wow':'ok'}})},{z:1+.0*u,y:mix(400,470,f)})},
 f5(t){yaneS(t,()=>tuba(1240,322,.62,.75,{d:{m:'wow'}}),{x:1100,y:230,z:1.75,rm:1})},
 f6(t){const u=Z('f6');const s=Math.sin(u*7);yaneS(t,()=>{kan_(1080+Math.sin(u*3.2)*34,322-Math.max(0,Math.sin(u*5.2))*26,1,Math.sin(u*3.2)*.22);tuba(1210,322,.62,1.1+s*.45,{r:s*.06,d:{m:'angry'}})},{x:1140,y:230,z:1.75,nc:1})},
 f7(t){yaneS(t,()=>tuba(1240,322,.62,.55,{d:{m:'flat'}}),{x:1100,y:215,z:1.9,rm:1})},
 f8(t){const u=Z('f8'),a=eio(pr(u,.1,1.3)),b=eio(pr(u,1.5,4.6)),up=Math.sin(Math.PI*Math.pow(b,.55)),cx=mix(1050,2560,b),cy=mix(110,-60,b)-up*335,lp=eio(pr(u,4.7,5.1));sora(cx*.5,0,{n:5});cam(cx,cy,1.15,()=>{ie(1160,1130,1.5);kiX(2620,1500,1560);const hold=u>1.35,x=b>0?mix(930,2690,b):mix(2200,930,a),y=(b>0?mix(238,-124,b)-up*380:mix(-200,238,a));if(!hold)kan_(938,322,1);else if(b<1)kan_(x+8,y+84,1);else kan_(2690,-40,1);if(b<1)niwa(x,y,1.1,{fly:1,fl:!hold,nt:1,lg:hold||u>1?.05:undefined});else niwa(mix(2690,2530,lp),mix(-124,-36,lp)-Math.sin(lp*Math.PI)*60,1.1,{fly:lp<1,nt:1,lg:.05,pk:lp<1?0:Math.max(0,Math.sin((u-5.1)*6))*.4});tuba(1240,322,.62,hold?1.3:.55,{d:{m:hold?'wow':'flat'}})})},
 f9(t){sk(t,'f9',{m:'angry'})},
 f10(t){const u=Z('f10');wide(t,()=>{const q=pr(u,.6,1.8),x=1450,y=mix(945,150,q);line([[x-30,945],[x+30,945]],9,INK);line([[x,945],[x,y]],9,INK);line([[x-30,y],[x+30,y]],9,INK);cardN(1640,540,Q(t,'f10',2.2),'25m',{z:120,col:RE})});kuro(t,300,300,.6)},
 f11(t){up(t,'f11','navy',{m:'angry',aL:2.2,aR:2.2})},
 // ---- 7. 100分の1 ----
 g0(t){dial(t,Z('g0')*.95,3,4,{niwa:1})},
 g1(t){const u=Z('g1');wide(t,()=>{const q=pr(u,1.4,3),y=mix(900,190,q);if(q>0){line([[860,880],[860,y]],12,RE);if(q>.95)line([[830,y+44],[860,y],[890,y+44]],12,RE)}cardN(640,430,Q(t,'g1',2.2),'25m',{z:120,col:RE})});gfuda(4);kuro(t,1600,320,.6)},
 g2(t){const u=Z('g2');up(t,'g2','#f2b51f',{m:'ok',aL:2.3,aR:2.3})},
 g3(t){const u=t-s_('g3')-.7,h=u<0?0:HT(u);taka(t,h,y=>{fig(700,y+(u<0&&u>-.35?14:0),.8,{m:'wow',aL:u<0?.4:2.4,aR:u<0?.4:2.4,wk:u<0?0:.12});tumaK(700,y,.8)});if(u<2)gfuda(4)},
 g4(t){const u=t-s_('g3')-.7,h=HT(u);taka(t,h,y=>{fig(700,y,.8,{m:'flat',aL:mix(2.4,.4,pr(u,5.8,6.6)),aR:mix(2.4,.4,pr(u,5.8,6.6))});tumaK(700,y,.8)});byou(1040,170,Math.floor(u));kuro(t,1600,300,.55)},
 g6(t){const u=Z('g6'),q=mix(13,20.5,pr(u,0,8.5)),h=HT(q);taka(t,h,y=>{const a=u<2.2?0:u<4.4?1:2,r=a==1?eio(pr(u,2.2,2.8))*1.5:a==2?mix(1.5,3.14,eio(pr(u,4.4,5.2))):0;at(700,y-180,1,()=>{fig(0,180,.8,{m:'flat',aL:a==1?2.6:.4,aR:a==1?2.6:a==2?.8:.4,wk:a==2?Math.sin(u*2)*.15:0});tumaK(0,180,.8)},r);if(u>1)at(mix(1500,-200,pr(u,1,6)),y-430,1,()=>{for(const e of[0,1,2])pen([[e*70-26,e*22-12],[e*70,e*22],[e*70+26,e*22-12]],7,INK,1,60+e)})});byou(1040,170,Math.floor(q))},
 g8(t){const u=Z('g8'),q=mix(20.8,22.58,pr(u,0,3)),h=HT(q);taka(t,h,y=>{const g=eio(pr(u,2.2,3.0));const X=mix(960,1175,pr(u,0,2.6));niwa(1560,-4112,.95,{big:u>2});kan_(1352,-4126,.95,0);fig(X,y,.8,{m:u>2?'wow':'ok',aL:.4,aR:mix(.4,.78,g)});tumaK(X,y,.8)},{dy:0});byou(1040-500,170,Math.min(23,Math.round(q)))},
 g9(t){holdS(t,'g9','#2f7f86','wow',1,4)},
 g10(t){const u=Z('g10'),h=HT(22.6+u*.3);taka(t,h,y=>{at(700,y,1,()=>{mochi(0,0,.8,{m:'ok'});tumaS(0,0,.8,4)});niwa(1560,-4112,.95,{big:1})});kuro(t,1600,820,.5)},
 g11(t){holdS(t,'g11','kraft','ok',0,4)},
 g12(t){const u=Z('g12'),w=u-2.8,z=1+eio(pr(u,2.2,2.8))*1.05,q=mix(4,5,back(pr(w,.5,.72))),n=Math.sin(u*(9+Math.min(u,2.3)*5))*(1-pr(u,2.2,2.7)),s=w<.5?eio(pr(w,.1,.5)):1-eio(pr(w,.95,1.4)),X=960+s*54;sora(300);cam(mix(960,1130,pr(z,1,2.05)),mix(540,850,pr(z,1,2.05)),z,()=>{fig(X,1130,1.7,{m:w>.5?'wow':'angry',aL:.36+n*.05,aR:.36-n*.05});for(const e of[-1,1])line([[X+e*50,680],[1185+e*36,830]],14,'#7a3a2a');tuma(1185,940,.46,q,n*.04+(w>.5&&w<.9?Math.sin(w*60)*.03:0));kan_(X,969,1.56,n*.07);if(w>.5&&w<1.0)fade(1-pr(w,.6,1),()=>{for(let i=0;i<9;i++){const A=i*P2/9,R=70+pr(w,.5,.9)*70;line([[1185+Math.cos(A)*R,968+Math.sin(A)*R],[1185+Math.cos(A)*(R+34),968+Math.sin(A)*(R+34)]],9,YE)}})})},
 g13(t){holdS(t,'g13','navy','worry',0,5)},
 g14(t){kaC(t,'g14',()=>cardN(1370,500,Q(t,'g14',.1),'0',{z:330,col:RE}),'navy')},
 // ---- 8. ゼロ ----
 h0(t){const u=Z('h0');sora(300,0,{Y:0});matiB(300,860+u*14,1);kiX(1560,1700,1240);niwa(1500,470-u*9,.8,{fly:u%2.2<.5,r:u*.05,big:1});const r=u*.22;at(720,470-u*7,1,()=>{fig(0,190,1.0,{m:u>1?'wow':'ok',aL:1.6+Math.sin(u*4)*.6,aR:1.6-Math.sin(u*4)*.6,wk:Math.sin(u*4)*.35})},r);kan_(1010+u*9,470-u*10,.95,u*.3);at(1170+u*13,700-u*8,1,()=>{for(const e of[-1,1])curve([[e*34,-92],[e*50-30,-150-e*14],[e*34-90,-176+e*26],[e*60-150,-150]],10,'#7a3a2a');tuma(0,0,.36,5)},-u*.25);gfuda(5)},
 h2(t){ck(t,'cream')},
 h3(t){machiU(t,Z('h3'));gfuda(5)},
 h5(t){const u=Z('h5'),d=pr(u,.4,7);bg('navy');STAR(130);const w=u*.5;c.save();c.translate(700,640);c.rotate(-w);c.drawImage(IM.earth,-330,-330,660,660);c.restore();const go=(a,s,f)=>{const px=700+Math.cos(a)*352,py=640+Math.sin(a)*352,D=Math.min(400,Math.max(0,u-.5-s)*62);at(px+Math.sin(a)*D,py-Math.cos(a)*D,1,f,a+1.57-D*.002)};go(-1.85,0,()=>fig(0,0,.42,{m:'wow',aL:1.7,aR:1.7}));go(-1.22,.3,()=>kuru(0,0,.5));go(-.62,.5,()=>post(0,0,.55));go(-.08,.7,()=>niwa(0,0,.45,{fly:1}));
  {const A=i=>3.42-i*.09,p=i=>[700+Math.cos(A(i))*430,640+Math.sin(A(i))*430];curve([...Array(9).keys()].map(p),14,YE);at(...p(8),1,()=>{c.fillStyle=YE;c.beginPath();c.moveTo(-14,-34);c.lineTo(44,2);c.lineTo(-14,34);c.fill()},A(8)-1.6)}
  if(t>s_('h6'))cardN(1520,720,Q(t,'h6',.7),'1分で 約40m',{z:96,col:RE});kuro(t,1600,300,.62)},
 h7(t){const u=Z('h7');sora(300);at(960+Math.sin(u)*20,560,1,()=>fig(0,560,1.95,{m:'worry',aL:.12,aR:.12}),Math.sin(u*2)*.08);rim('kraft',918)},
 h8(t){const u=Z('h8');bg('navy');STAR(90);toire(1240,540,1.5,u,{kaze:1});clerkS(420,440,.85)},
 h9(t){const u=Z('h9');bg('navy');STAR(90);toire(1240,540,1.5,u,{ng:1});fieldS(420,520,1.0)},
 h10(t){const u=Z('h10');bg('navy');STAR(140);moonD(1560,240,130);fune(1080+u*10,480,1.75,-.12);clerkS(400,400,.75)},
 h11(t){const u=Z('h11');sora(300);at(960,560,1,()=>fig(0,560,1.95,{m:'flat',aL:.12,aR:.12}),.06);rim('kraft',918)},
 h12(t){const u=Z('h12');naku(t,u,mix(0,46,pr(u,.8,5.5))*.86)},
 h14(t){const u=Z('h14');naku(t,u,40+u*5);kuro(t,1600,300,.6)},
 i0(t){const u=Z('i0'),q=pr(u,.5,5.6);fade(1,()=>{sora(300,q,{n:6});c.save();c.translate(0,0);matiB(300,900+u*8,1);if(q>0)mul('#3a4476',q*.75);c.restore()});for(let i=0;i<11;i++){const s=pr(u,.6+i*.35,7.5+i*.4),x=140+i*170+Math.sin(u+i)*20;if(s>0)mizu(x,1080-s*(560+hash(i)*520),26+hash(i+4)*64,i)}for(let i=0;i<5;i++)fade((1-q)*.9,()=>puff(200+i*400,500-u*70+hash(i)*240,60+u*16,i));at(960,430,1,()=>fig(0,170,.8,{m:'wow',aL:1.7+Math.sin(u*3)*.3,aR:1.7-Math.sin(u*3)*.3}),Math.sin(u*.5)*.4)},
 i1(t){const u=Z('i1');bg('starN'in IM?'starN':'navy');STAR(120);at(960,560,1,()=>fig(0,620,2.1,{m:'worry',aL:.3,aR:.3}),-.05);rim('kraft',918)},
 i2(t){const u=Z('i2');bg('navy');STAR(130);c.save();c.translate(1130,560);c.rotate(u*.06);c.drawImage(IM.earth,-300,-300,600,600);c.restore();for(let i=0;i<16;i++){const a=i*P2/16+.2,q=(u*.28+hash(i))%1,R=310+q*330;fade(Math.min(1,q*5)*(1-q),()=>{if(i%2)puff(1130+Math.cos(a)*R,560+Math.sin(a)*R,34+q*40,i);else mizu(1130+Math.cos(a)*R,560+Math.sin(a)*R,16+hash(i)*18,i)})}kuro(t,400,330,.8)},
 i3(t){sk(t,'i3',{m:'worry'})},
 i4(t){const u=Z('i4');uchi(t,u,()=>{at(640,520,1,()=>fig(0,220,1.05,{m:'worry',aL:1.6+Math.sin(u*9)*.8,aR:1.6-Math.sin(u*9)*.8,wk:Math.sin(u*9)*.5}),.12);at(1330,470,1,()=>tuma(0,0,.75,5),.2+Math.sin(u*.6)*.06)})},
 i5(t){const u=Z('i5');uchi(t,u+5.4,()=>{at(700,520,1,()=>fig(0,240,1.15,{m:'worry',aL:.4,aR:1.75}),.05);at(1330,470,1,()=>tuma(0,0,.75,5),.2+Math.sin(u*.6)*.06)})},
 i6(t){const u=Z('i6');uchi(t,u+9,()=>{at(560,360,1,()=>fig(0,200,.9,{m:u>2.4?'wow':'sad',aL:.5,aR:1.6}),.05);at(1390,470,1,()=>tuma(0,0,.75,5),.2);const f=pr(u,1.2,7.8);niwa(mix(-260,1010,f),mix(1160,905,f)+Math.sin(u*1.2)*20,1.15,{fly:1,sp:18,r:-.15+Math.sin(u*1.7)*.1,big:1})})},
 i7(t){sk(t,'i7',{m:'wow'})},
 i8(t){const u=Z('i8');const p=[[.5,.75],[1.4,1.65],[2.5,2.72]];let pk=0;for(const[a,b]of p)pk=Math.max(pk,Math.sin(pr(u,a,b+.25)*Math.PI));const q=5-eio(pr(u,2.7,3.5))*5;uchi(t,u+17,()=>{tuma(1220,500,1.45,q,.06+Math.sin(u*30)*.01*pk);niwa(690+pk*70,1050+Math.sin(u*2)*8,1.7,{fly:1,nt:1,w:.3+Math.sin(u*12)*.4,pk,big:1})},1-pr(u,2.7,3.6))},
 i9(t){ck(t,'cream')},
 i10(t){sora(300);const u=Z('i10');fig(960,1190,2.0,{m:'worry',aL:1.3,aR:1.3});rim('kraft',918)},
 i11(t){const u=Z('i11'),L=4.3;if(u<L-.5){sora(300,0,{Y:-u*0});kaze(u,16,2600);const j=Math.sin(u*31)*5;at(760+j,560,1,()=>fig(0,220,1.05,{m:'worry',aL:2.3+Math.sin(u*20)*.2,aR:2.3-Math.sin(u*20)*.2,wk:.3}),Math.sin(u*2.1)*.4);niwa(1190,900+Math.sin(u*3)*50,1.0,{fly:1,sp:22,big:1});at(1610,430+j,1,()=>{ftn(0,30,.8);bearX(0,-16,250,{as:1})},.1);kan_(330,480,.95,u*2.2);at(300,820,1,()=>pan(0,0,1.1,u*3))}else{const w=u-(L-.5),d=pr(w,0,.5),b=pr(w,.5,.9);niw(t,()=>{koya(1560,890,.7);at(820,985,1,()=>futonS(0,mix(-1100,0,Math.min(1,d*1.6)),1.0,{kara:1}));const y=d<1?mix(-300,760,d*d):760-Math.sin(b*Math.PI)*70;at(820,y,1,()=>fig(0,130,.95,{m:d<1?'sad':'worry',aL:d<1?2.4:.9,aR:d<1?2.4:.9}),d<1?.3:mix(.3,-1.45,eio(pr(w,.5,1.1))));if(w>.5&&w<1.3)for(let i=0;i<8;i++)fade(1-pr(w,.5,1.3),()=>puff(820+(i-3.5)*150*(1+(w-.5)),900-Math.abs(i-3.5)*0-(w-.5)*60,40,i));const n=pr(w,1.0,2.2);niwa(1330,mix(-200,985,n),.95,{fly:n<1,sp:20});const bq=pr(w,1.5,2.0);at(225,mix(-600,985,bq*bq)-Math.sin(pr(w,2,2.4)*Math.PI)*40,1,()=>{ftn(0,0,.64);bearX(20,-50,230,{hap:bq>=1,as:bq<1})})})}},
 // ---- 9. いす ----
 j0(t){const u=Z('j0');niw(t,()=>{koya(1560,890,.7);const l=u>1.6&&u<3.4?Math.sin(pr(u,1.6,3.4)*Math.PI):0;at(820,985,1,()=>futonS(0,0,1,{kara:1}));at(820,700-l*46,1,()=>fig(0,130,.95,{m:l>.2?'angry':'flat',aL:.5+l*1.0,aR:.5+l*1.0}),-1.45+l*.22);niwa(1330,985,.95,{pk:Math.max(0,Math.sin(u*5))*.9});at(225,985,1,()=>{ftn(0,0,.64);bearX(20,-50,230)})});gfuda(0)},
 j1(t){up(t,'j1','kraft',{m:'flat',aL:.1,aR:.1})},
 j2(t){ck(t,'cream')},
 j3(t){up(t,'j3','#2f7f86',{m:'ok',aL:.3,aR:1.9})},
 j4(t){const u=Z('j4'),a=pr(u,.7,1.5),b=pr(u,1.5,2.7),w=u>2.7?Math.max(0,1-(u-2.7)/1.1):0;kit(t,()=>{if(b>0){if(b<1)kan_(mix(960,FX-60,b),mix(616,FT_,b)-Math.sin(b*Math.PI)*230,1,b*P2);else kan_(FX-60,FT_-Math.abs(Math.sin((u-2.7)*8))*26*w,1,Math.sin((u-2.7)*16)*.12*w)}else if(a>0)kan_(mix(760,960,a),mix(330,616,a*a),mix(.55,1,a),-3*(1-a));const x=pr(u,4.0,5.8);if(x>0)x<1?walk(mix(-160,900,x),FY,.8,u,{m:'ok'}):fig(900,FY,.8,{m:'worry',aL:.3,aR:.3})},{can:0});gfuda(0)},
 j5(t){kit(t,()=>fig(900,FY,.8,{m:'flat',aL:.2,aR:.2}),{x:1200,y:520,z:1.42})},
 j6(t){const u=Z('j6');kit(t,()=>fig(900,FY,.8,{m:'flat',aL:.2,aR:.2}),{x:mix(960,545,eio(pr(u,.2,1.3))),y:mix(540,620,eio(pr(u,.2,1.3))),z:mix(1,1.7,eio(pr(u,.2,1.3)))});kuro(t,960,270,.55)},
 j7(t){up(t,'j7','navy',{m:'wow',aL:.3,aR:.3})},
 j8(t){ck(t,'cream')},
 k0(t){const u=Z('k0'),p=eio(pr(u,.4,2.6)),cl=pr(u,2.7,3.4),ix=mix(220,1224,p),sy=FY+16-252;kit(t,()=>{const x=cl>0?mix(1040,1246,cl):mix(60,1040,p),y=cl>0?mix(FY,sy,cl)-Math.sin(cl*Math.PI)*50:FY;const g=pr(u,3.7,4.2);if(cl<=0)walk(x,y,.8,u,{aL:1.2,aR:1.45,lean:.06});else{c.save();c.translate(x,y);c.scale(1,1+g*.09);fig(0,0,.8,{m:u>4.2?'wow':'ok',aL:g>0?mix(.4,.9,g):.8,aR:mix(.8,2.62,g),wk:cl<1?.2:0});c.restore()}},{ix,cx:-60})},
 k1(t){holdS(t,'k1','#f2b51f','wow',1)},
 k2(t){const u=Z('k2'),q=eio(pr(u,1.3,2.6));bg('wood'in IM?'wood':'kraft');hako(960,500,1.0);const X=mix(960,2500,q),r=u<1.3?Math.sin(u*30)*.03*pr(u,.2,.4):q*2;at(X,500,1,()=>{paper(()=>c.arc(0,0,418,0,7),'#4a7fd0',18);c.strokeStyle='#e8bf4a';c.lineWidth=14;c.beginPath();c.arc(0,0,376,0,7);c.stroke();paper(()=>c.ellipse(0,0,310,120,0,0,7),'#fff6dc',4);tx('クッキー',0,4,130,RE,{f:DG});for(let i=0;i<6;i++){const a=i*P2/6+.52;kuk(Math.cos(a)*250,Math.sin(a)*262,44,i)}},r)},
 k3(t){up(t,'k3','kraft',{m:'flat',aL:.2,aR:.2})},
 k4(t){const u=Z('k4');bg('cream');hako(1370,500,.92);clerkS(460,480,.95)},
 k5(t){up(t,'k5','navy',{m:'worry',aL:.3,aR:.3})},
 k6(t){ticket2(t,s_('k6'),[['クッキーを',-190,140,INK],['食べた人',-40,150,INK]],'あなたです',TM.stampT||e_('k6')+.4)},
 // ---- おまけ ----
 m0(t){const u=Z('m0');bg('wood');at(960,560,1,()=>{sha(0,0,2,3);const n=Math.floor(u/.55),up=n%2?1-(u/.55)%1:(u/.55)%1,q=u<4.2?up:1,x=150+q*150,y=20-q*170;c.lineCap='round';for(const[w,col]of[[13,'#faf7ee'],[7,RE]]){c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(70,70-q*50,x-58,y+58);c.stroke()}at(x,y,1,()=>{line([[-62,62],[90,-90]],20,'#faf7ee');line([[-62,62],[90,-90]],11,'#aeb8c4');line([[-56,56],[-40,40]],4,INK)});for(const e of[-1,1])line([[-16,-16*e],[16,16*e]],8,RE)},-.03)},
 m1(t){bg('kraft');fig(960,980,1.5,{m:'ok',aL:1.42,aR:1.42});sha(960,852,1.2,3);for(const e of[-1,1])hand(960+e*240,634,30);rim('navy',918)},
 m2(t){ck(t,'cream')},
 m3(t){const u=Z('m3');bg('kraft');rays('#fff6d8');fieldS(480,480,1.25);hukK(1370,mix(-200,800,back(pr(u,.1,.45))),2.3)},
 m4(t){const u=Z('m4');niw(t,()=>{koya(1560,890,.7);tab(860,985,620,220);hukK(760,752,.55);for(let i=0;i<5-Math.min(3,Math.floor(u/1.4));i++)kuk(900+i*46,738,24,i);const c1=(u%1.4)/1.4;fig(420,1000,1.0,{m:'ok',aL:.3,aR:c1<.5?1.5:2.4});niwa(1230,985,1.0,{fl:1,pk:Math.max(0,Math.sin(u*5))*.8});bearX(1620,1010,300,{hap:u%2.8<1.2})});mul('#ffb870',.35)},
 m5(t){const u=Z('m5');niw(t,()=>{koya(1690,890,.68);tab(1010,985,280,200);tuma(1010,634,.55,0);fig(560,930,1.0,{m:'ok',aL:.3,aR:1.3});niwa(1400,930,1.15,{fl:1})});mul('#ffb870',.5)},
 m6(t){const u=Z('m6'),pk=Math.max(Math.sin(pr(u,.5,.95)*Math.PI),Math.sin(pr(u,1.2,1.65)*Math.PI)),q=eio(pr(u,1.4,2.0))*3,f=eio(pr(u,2.3,4.6));niw(t,()=>{koya(1690,890,.68);tab(1010,985,280,200);tuma(1010,634,.55,q);fig(560,930-f*380,1.0,{m:f>0?'wow':'ok',aL:f>0?1.6:.3,aR:f>0?1.6:1.3});niwa(1330-pk*30,955-f*530,1.15,{fl:1,pk:pk,fly:f>0,sp:12})});mul('#ffb870',.5)},
 fin(t){const u=Z('fin'),a=.42*Math.cos(u*P2/6.9),n=pr(u,2,14);cam(960,mix(560,470,eio(pr(u,0,14))),mix(1.12,1,eio(pr(u,0,14))),()=>{c.drawImage(IM.skye,0,IM.skye.height*.2,IM.skye.width,IM.skye.height*.8,-200,-140,2320,1244);fade(n*.85,()=>{c.drawImage(IM.starN,-200,-140,2320,1244)});if(n>.3)fade(pr(n,.3,1),()=>STAR(120));kiX(150,900,560);ie(1690,960,.8);rim('lawn',880);c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.25+n*.3;c.fillStyle='#5a5a9a';c.fillRect(-300,-300,W+600,H+600);c.restore();bura(940,330,1.12,a,{m:u>8?'flat':'ok'});niwa(968,292,.42,{bl:u>9});at(330,970,1,()=>{ftn(0,0,.9);bearX(0,-52,280,{})});if(u>9){zzz(1180,560,u,2)}});c.fillStyle=`rgba(10,10,24,${.95*pr(u,20.4,22)})`;c.fillRect(0,0,W,H)}};
// 空の 上（重力 ゼロ）。q: 黒さ
function uchi(t,u,f,q=1){sora(300,q,{n:5});c.save();matiB(300,930,1);mul('#3a4476',.75*q);c.restore();for(let i=0;i<8;i++)if(q>.05)fade(q,()=>mizu(100+i*250+Math.sin(u*.6+i)*24,(hash(i)*900+1500-u*26)%1100,18+hash(i+4)*44,i));f()}
const CUT={};{const c_=['cream','kraft','navy'],big='b0 c0 d0 e0 f0 g0 h0 j0 m0'.split(' ');let i=0;const w='a0 a6 a8 b4 b8 c2 c7 c10 d8 e2 e7 e10 e13 f4 f8 g3 h3 h8 h12 i0 i2 i4 j4 k0 k2 m4 fin'.split(' ');CUT.ttl='w:navy';for(const k of big)CUT[k]='i:960:560';for(const k of w)CUT[k]='w:'+c_[i++%3]}
