const SUB2={22:'ebb'},SK={b3:'b3b',e2:'e2b',g3:'g3b',h2:'h2b',c9:'c9b',m4:'m4b'};
// 海辺の舞台。eb: 引き具合、sg: 押し寄せ、mr: 月の半径、my: 月の高さ、lt: 月の明るさ、ring: 輪
const CH=[...Array(620).keys()].map(i=>[hash(i)*Math.PI*2,hash(i+900),hash(i+1800),hash(i+2700)]);
function ringSky(t){const a0=t*.012;for(const[k,w,a]of[[1,70,.20],[.93,46,.34],[.86,64,.24],[.79,26,.14]]){c.save();c.strokeStyle=`rgba(232,222,198,${a})`;c.lineWidth=w;c.beginPath();c.ellipse(CX,1010,1500*k,860*k,0,Math.PI,2*Math.PI);c.stroke();c.restore()}
 const m=IM.moon;for(const[p,q,r,s]of CH){const an=Math.PI+(((p+a0*(1.6-q))%(Math.PI*2))/(Math.PI*2))*Math.PI,k=mix(.77,1.03,q),x=CX+Math.cos(an)*1500*k,y=1010+Math.sin(an)*860*k,z=6+r*r*r*40;if(x<-40||x>W+40||y>700)continue;c.save();c.translate(x,y);c.rotate(s*6+t*.1*(s-.5));c.beginPath();for(let i=0;i<6;i++){const h=.62+.38*hash(i+s*99);c.lineTo(Math.cos(i*1.047)*z*h,Math.sin(i*1.047)*z*h)}c.closePath();c.fillStyle=r>.86?'#fffaf0':'#d9d2c0';c.fill();if(z>14){c.clip();c.drawImage(m,200+s*500,200+r*400,140,140,-z,-z,z*2,z*2)}c.restore()}}
function shore(t,o){const{x=0,y=0,z=1,eb=0,sg=0,mr=0,mx=1240,my=300,lt=.2,ring}=o,b=n=>Math.sin(t2*1.25+n*1.7);
 lay(.15,x,y,z,()=>{c.drawImage(IM.sky,-90,-60,2100,1066);c.fillStyle=`rgba(20,34,86,${.42+lt*.18})`;c.fillRect(-300,-300,2600,1700);if(ring){ringSky(t);glow(CX,250,1300,.20)}});
 lay(.22,x,y,z,()=>{if(mr){glow(mx,my,mr*(3.4+lt*2),.25+lt*.55);pen([[mx-6,-60],[mx-2,my-mr]],3,'rgba(240,234,214,.75)',1,2);spr('moon',mx,my,mr*2.06,{ay:.5,r:Math.sin(t2*.9)*.012,id:9})}});
 const sy=i=>mix(604+i*92,600+i*26,eb),st=i=>lay(.42+i*.13,x,y,z,()=>{strip('sea'+i,-40+b(i)*(16+i*9)+i*-30,sy(i)+b(i+2)*(3+i*2),1.05);if(mr){c.save();c.globalCompositeOperation='screen';for(let k=0;k<7;k++){const w=(40+hash(k+i*9)*90)*(1+mr/160),q=jit(k+i*20,26);c.fillStyle=`rgba(255,244,206,${(.22+lt*.5)*(1-eb*.75)*(1-k*.09)})`;c.beginPath();c.ellipse(mx+q,sy(i)+24+k*11,w*(1-k*.05),3.4,0,0,7);c.fill()}c.restore()}});
 // 砂地の紙は、潮が引くほど上へ出てくる。船は浮いているあいだは海の紙の後ろ、引いたら砂の上
 const ys=mix(1010,662,eb),BT=[['boatC',985,320,1,.13,752],['boatB',560,330,1,-.1,742],['boatA',1420,430,2,-.07,852]],bt=(q,on)=>{const[n,px,w,i,r,yy]=q,f=eio(pr(ys,yy+30,yy-50));if((ys<yy)==on)lay(.5+i*.1,x,y,z,()=>spr(n,px,mix(sy(i)+44+b(i+5)*7,yy,f),w,{r:mix(b(i+3)*.035,r,f),id:px}))};
 st(0);bt(BT[0],false);bt(BT[1],false);st(1);bt(BT[2],false);st(2);st(3);
 if(o.wv)lay(.45,x,y,z,()=>{const h=o.wv;c.save();sh(34,-8,.75);c.drawImage(IM.wave,0,30,2048,520,-260+b(1)*22,640-h,2440,h*1.7+40);c.restore()});
 if(eb>.13)lay(.55,x,y,z,()=>{c.save();sh(20,-5,.35);c.drawImage(IM.sand,-190,ys-30,2300,760);c.restore();c.save();c.globalCompositeOperation='screen';for(let i=0;i<9;i++){const w=90+hash(i)*170;c.fillStyle=`rgba(150,190,240,${.16*eb})`;c.beginPath();c.ellipse(hash(i+4)*1900,ys+50+i*30,w,5+i*1.6,0,0,7);c.fill()}if(mr){c.fillStyle=`rgba(255,244,206,${.13*eb})`;for(let k=0;k<6;k++){c.beginPath();c.ellipse(mx+jit(k,20),ys+34+k*30,60+k*26,5+k,0,0,7);c.fill()}}c.restore()});
 for(const q of BT)bt(q,true);if(o.life)o.life();
 lay(.92,x,y,z,()=>{strip('hill2',-170,806,1.05);spr('light',212,850,250,{id:77});const a=t*.9%6.283,k=Math.cos(a);if(k>-.2){c.save();c.globalCompositeOperation='screen';c.translate(206,522);const g=c.createLinearGradient(0,0,1300*Math.sin(a),0);g.addColorStop(0,'rgba(255,240,180,.5)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.beginPath();const q=1300*Math.sin(a);c.moveTo(0,-8);c.lineTo(q,-90);c.lineTo(q,60);c.lineTo(0,8);c.fill();c.restore();glow(206,522,90+k*70,.7)}});
 lay(1.12,x,y,z,()=>{strip('hill',-150,o.hy||856,1.06)});if(lt>.3)fade((lt-.3)*.22,()=>{c.save();c.globalCompositeOperation='screen';c.fillStyle='#ffeec2';c.fillRect(0,0,W,H);c.restore()})}
const act=(x,y,z,f)=>lay(1.12,x,y,z,f);
// 写真を拡大して見る場面。n: 米つぶの数
function photo(t,i,n){const a=S[i],u=eio(pr(t,a+.7,a+1.6)),z=mix(1,5.5,u);bg('kraft');for(const[x,y,r,s]of[[130,170,-.2,.7]])at(x,y,s,()=>spr('ropeP',0,0,380,{ay:.5}),r);
 at(680,480,1,()=>{c.save();sh(34,18,.55);c.fillStyle='#faf7ee';c.beginPath();c.roundRect(-502,-302,1004,604,64);c.fill();c.restore();c.fillStyle='#22232b';c.beginPath();c.roundRect(-488,-288,976,576,54);c.fill();c.save();c.beginPath();c.roundRect(-436,-256,872,512,18);c.clip();c.fillStyle='#050506';c.fillRect(-436,-256,872,512);const q=IM.snap,k=.78*z*(n==1?1:1),cx=q.width*.567,cy=q.height*.5;c.imageSmoothingEnabled=z<2.2;const d=Math.max(1,z/1.6);
   const draw=(dx)=>{const w=q.width,h=q.height,sw=872/k,shh=512/k;const tmp=IM.tmp||(IM.tmp=document.createElement('canvas'));tmp.width=Math.max(8,sw/d*1|0);tmp.height=Math.max(8,shh/d|0);const g=tmp.getContext('2d');g.fillStyle='#050506';g.fillRect(0,0,tmp.width,tmp.height);const s2=n==1?1:2,vx=mix(w/2,cx,u),vy=mix(h/2,cy,u);g.setTransform(tmp.width/sw,0,0,tmp.height/shh,0,0);g.translate(sw/2,shh/2);g.scale(s2,s2);g.drawImage(q,-(s2>1?mix(w/2/2+cx/2,cx,u):vx),-vy);g.setTransform(1,0,0,1,0,0);c.drawImage(tmp,-436,-256,872,512)};draw(0);c.restore();
   if(t>a+.45&&t<a+1.7)for(const e of[-1,1])at(e*mix(50,190,u),mix(120,190,u)*e*.5+60,1,()=>{c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(0,0,40,0,7);c.fill()});
   tx(['','今夜の月','今夜の月 その2'][n],-408,-224,30,'#fff',{al:'left'})},-.035+jit(2,.004));
 const v=TM['v'+i],e=pr(t,TM['e'+i]+(n==1?.05:-.9),TM['e'+i]+(n==1?.3:-.65));if(e>0){spr('rice',1500,mix(1500,920,back(e)),560,{r:.03});const p=TM['e'+i]+(n==1?.32:-.55);pen(oval(n==1?1452:1470,n==1?560:556,n==1?26:44,20),7,RE,pr(t,p,p+.3),41);if(t>p+.15)note(n==1?'これの 1つぶ':'これの 2つぶ',1560,400,54,{k:back(pr(t,p+.15,p+.35)),r:.05})}
 }
// 相談室
function office(t,o={}){bg('kraft');const sw=Math.sin(t2*1.1)*.01;['001','002','005','008','012','004'].forEach((n,i)=>{const q=IM['th'+n];if(!q)return;const x=250+(i%3)*250+(i>2?1000:0)-(i>2?0:0),y=210+(i%2)*46;at(x>1900?x-60:x,y,1,()=>{c.save();sh(12,7);c.fillStyle='#fff';c.fillRect(-84,-146,168,292);c.restore();c.drawImage(q,-78,-140,156,277);tape(0,-146,80,.08)},(hash(i+3)-.5)*.16+sw)});
 at(960,120,1,()=>{c.save();sh(12,7);c.fillStyle='#2f6f62';c.fillRect(-330,-52,660,104);c.restore();tx('物理法則お客様相談室',0,2,52,'#f3ead2',{f:DG})},-.012);glow(960,500,760,.35,'255,214,150');
 clerkS(o.cx||960,560,.98);strip('desk',-150,770,1.05);const rg=o.rg??(t>=S[6]&&t<TM.v6-.1&&(t-S[6])%.85<.62);spr('phone',o.cx?o.cx+470:1440,930+(rg?-8:0),430,{r:rg?Math.sin(t*90)*.035:0,id:6});
 if(rg)for(const e of[-1,1])pen([[1440+e*250,690],[1440+e*300,640]],9,RE,1,60+e);note(['お問い合わせ票','特別対応 第1号'],480,880,44,{r:-.05,tape:0});c.save();c.translate(760,905);c.rotate(.6);sh(8,5);c.fillStyle='#d7261e';c.fillRect(-90,-9,170,18);c.fillStyle='#f0d9b0';c.beginPath();c.moveTo(80,-9);c.lineTo(112,0);c.lineTo(80,9);c.fill();c.restore()}
// 右から差し込む客の紙
function inset(t,a,f,n='navy'){const u=out(pr(t,a-.05,a+.25));if(u<=0)return;c.save();c.translate((1-u)*1100,0);c.beginPath();c.moveTo(1130,-20);for(let i=0;i<=22;i++)c.lineTo(1130-i*9+hash(i*5)*34,i*51-20);c.lineTo(2100,1120);c.lineTo(2100,-20);c.closePath();c.save();sh(40,0,.7);c.fillStyle='#f6f0e0';c.fill();c.restore();c.clip();c.translate(20,0);c.drawImage(IM[n],0,0,W+80,H);f();c.restore()}
function dist(t){bg('navy');for(let i=0;i<110;i++){c.fillStyle=`rgba(255,250,230,${.25+.6*hash(i)})`;c.beginPath();c.arc(hash(i+7)*W,hash(i+99)*H,1+hash(i+50)*2.6,0,7);c.fill()}
 const u=eio(pr(t,S[8]+.5,TM.km+1.3)),z=Math.exp(mix(Math.log(12),0,u)),ex=150,dx=30.17*52;const f=(1/z-1/12)/(1-1/12);cam(mix(150,960,f),mix(480,540,f),z,()=>{const y=480;c.save();if(z>3)sh(4,2);c.drawImage(IM.earth,ex-27,y-27,54,54);c.restore();c.drawImage(IM.moon,ex+dx-7.3,y-7.3,14.6,14.6);
  if(t>=TM.rowT)for(let k=1;k<=30;k++){const s=back(pr(t,TM.rowT+(k-1)*.075,TM.rowT+(k-1)*.075+.16));if(k<30)at(ex+k*52,y,s,()=>{c.drawImage(IM.earth,-26,-26,52,52)},k*.4)}
  });
 if(u>=1){const q=pr(t,TM.km+1.3,TM.km+1.9);pen([[ex,570],[ex+dx,570]],7,YE,q,70);if(q>=1){pen([[ex,552],[ex,590]],7,YE,1,71);pen([[ex+dx,552],[ex+dx,590]],7,YE,1,72)}note('約38万km',960,660,76,{k:back(pr(t,TM.km+1.6,TM.km+1.85)),r:-.02});tx('地球',ex,400,40,WH,{f:HW});tx('月',ex+dx+44,440,40,WH,{f:HW});arrow([ex+dx+30,350],[ex+dx+6,462],6,RE,pr(t,TM.km+1.35,TM.km+1.65),73);
  if(t>=TM.rowT){const n=Math.min(30,Math.floor((t-TM.rowT)/.075)+1);at(960,270,n==30?1+.18*(1-pr(t,TM.rowT+2.2,TM.rowT+2.5)):1,()=>tx(n+'個',0,0,150,YE,{f:DG,sw:26,st:'#15131c'}),jit(8,.02))}}
 if(t>=S[10])doll(1560,1010+(1-back(pr(t,S[10],S[10]+.25)))*500,1.15,{m:'wow',aL:2.4,aR:2.4,lean:.04})}
// 宇宙の現場。月にロープをかけて引く
function space(t,o){const O=o||{p:TM.go,hit:TM.hit,pull:TM.pull,sa:S[13],er:[170,340],km:[38.4,19.2],R:330},p=O.p,HT=O.hit,PL=O.pull,u=eio(pr(t,p,HT)),tug=t>PL-.25&&t<p,v=t>p?pr(t,p,p+.5)*(1-pr(t,HT-.25,HT)):0,sx=Math.sin(t*70)*v*7;c.save();c.translate(sx,Math.cos(t*61)*v*5);bg('navy');
 for(let i=0;i<150;i++){const d=.3+hash(i+31),x=((hash(i+7)*2300+u*2600*d)%2300)-190,y=hash(i+99)*H;c.strokeStyle=c.fillStyle=`rgba(255,250,230,${.25+.6*hash(i)})`;if(v>.05){c.lineWidth=2+d*2;c.beginPath();c.moveTo(x,y);c.lineTo(x-150*v*d,y);c.stroke()}else{c.beginPath();c.arc(x,y,1+hash(i+50)*2.6,0,7);c.fill()}}
 glow(210,820,420,.25,'120,170,255');spr('earth',mix(200,240,u),mix(790,770,u),mix(O.er[0],O.er[1],u),{ay:.5,id:12});
 const zz=1+.06*eio(pr(t,O.sa,o?p:S[15]))+(t>p?.05*pr(t,p,HT):0);cam(CX+30*(zz-1)*8,540,zz,()=>{const mx=1430,my=470,R=O.R;glow(mx,my,760,.3);spr('moon',mx,my,R*2.05,{ay:.5,id:13});const st=tug?6:0,wr=(dy,b)=>{const P=[];for(let i=0;i<=22;i++){const a=Math.PI-(i/22)*Math.PI,w=Math.sqrt(R*R-dy*dy);P.push([mx+Math.cos(a)*w,my+dy+Math.sin(a)*b])}return P};ropeL(wr(-70,46),32);ropeL(wr(0,64),32);ropeL(wr(74,46),32);
  const fx=mix(700,590,pr(t,p,p+.6)),fy=470+(v?Math.sin(t*40)*8:0),sag=t<PL-.3?90:tug?18:4,Q=[];for(let i=0;i<=16;i++){const k=i/16;Q.push([mix(fx+110,mx-R+2,k),fy+20+Math.sin(k*Math.PI)*sag+jit(i,3)])}ropeL(Q,30);spr('ropeP',mx-R+6,my+64,120,{ay:.5,id:14});
  if(v>0||tug)for(let i=0;i<9;i++){const k=(t*3+i/9)%1;c.fillStyle=['#ffd84a','#ff9a2e','#f3ecdb'][i%3];at(fx-40-k*230,fy+80+Math.sin(i*2.1+t*20)*26+k*40,(1-k)*1.2,()=>{c.beginPath();for(let j=0;j<6;j++)c.lineTo(Math.cos(j*1.05)*34*(.7+.3*hash(i+j)),Math.sin(j*1.05)*34);c.fill()},i)}
  fieldS(fx,fy,.86,{r:tug?-.22:t>p?-.16:0})});
 const kv=mix(...O.km,u),kt=u<=0||u>=1?O.km[u<=0?0:1]:kv,lab=kt>=10?Math.floor(kt)+'万km':Math.floor(kt)+'万'+(Math.round(kt*10)%10?Math.round(kt*10)%10+'000':'')+'km';note(['地球と月の距離','約'+lab],430,150,54,{r:-.03,col:u>0?RE:INK});c.restore();
 const cc=(x,a,f,col)=>{const s=back(pr(t,a-.05,a+.2));at(x,840,s,()=>{c.save();sh(20,10,.6);c.fillStyle='#faf7ee';c.beginPath();c.arc(0,0,168,0,7);c.fill();c.restore();c.save();c.beginPath();c.arc(0,0,154,0,7);c.clip();c.fillStyle=col;c.fillRect(-170,-170,340,340);f();c.restore()},jit(5,.02))};
 if(O.cl&&t>=s_(O.cl)&&t<s_(O.cl)+1.7)cc(1650,s_(O.cl),()=>clerkS(0,10,.52),'#cba06a');if(!o&&t>=S[13]&&t<S[14])cc(1650,S[13],()=>doll(0,330,1.05,{m:'wow'}),'#5a7fb5');if(!o&&t>=S[14]&&t<S[15]+.1)cc(1650,S[14],()=>clerkS(0,10,.52),'#cba06a');
 if(t>p&&t<HT)at(1000,230,1,()=>tx('ググググ……',0,0,110,YE,{f:DG,sw:24,st:'#15131c'}),-.06+jit(9,.03))}
function title(t){const a=S[3];bg('cream');for(let i=0;i<18;i++){c.save();c.translate(CX,560);c.rotate(i*Math.PI/9+t2*.03);c.fillStyle='rgba(47,111,98,.10)';c.beginPath();c.moveTo(0,0);c.lineTo(1300,-110);c.lineTo(1300,110);c.fill();c.restore()}
 const u=back(pr(t,a+.2,a+.5));spr('moon',1520,mix(-400,470,u),620,{ay:.5});pen([[1516,-20],[1520,mix(-700,165,u)]],4,'#6b6455',1,3);
 at(240,215,back(pr(t,a+.2,a+.42)),()=>{c.save();sh(10,6);c.fillStyle='#2f6f62';c.fillRect(-150,-46,430,92);c.restore();tx('特別対応 第1号',65,2,50,'#f3ead2',{f:SM})},-.04);
 [['月を',.45,400,430,230,INK],['もっと',.7,560,650,190,INK],['近づけて',1.2,650,880,270,RE]].forEach(([s,d,x,y,z,col],i)=>at(x,y,back(pr(t,a+d,a+d+.2)),()=>{tx(s,0,0,z,col,{f:DG,sw:34,st:'#faf7ee'})},[-.03,.02,-.02][i]+jit(i+20,.008)));if(t>a+1.25)clerkS(1500,890+(1-back(pr(t,a+1.25,a+1.5)))*400,.62)}
window.render=t=>{t2=Math.floor(t*12)/12;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);const A=i=>t<S[i];
 if(A(2)){const u=eio(pr(t,0,3.2)),z=1.02+.05*u+.28*eio(pr(t,S[1]+.2,S[1]+2.2)),y=mix(-210,0,u),q=t>=TM.v1-.2;shore(t,{y,z,ring:1,lt:.1,eb:.12});act(0,y,z,()=>{doll(1060,948,.98,{back:!q,m:'flat',aL:.2,aR:q?.5:.15,lean:0});if(q)phoneS(...handR(1060,948,.98,.5),.85,.25)})}
 else if(A(3)){office(t)}
 else if(A(4))title(t);
 else if(A(5)){const s=TM.shot1,z=1.03+.05*eio(pr(t,S[4],S[5]));shore(t,{z,x:-30+30*pr(t,S[4],S[5]),mr:46,lt:.3,my:270});act(0,0,z,()=>{const p=t>TM.v4+1.3;doll(980,948,.98,{m:'ok',aL:p?.4:1.9+Math.sin(t2*9)*.2,aR:p?2.35:.3,lean:p?.05:0});if(p)phoneS(...handR(980,948,.98,2.35),.9,.12,1)});if(t>=s&&t<s+.16)fade(.42*(1-pr(t,s,s+.16)),()=>{c.fillStyle='#fff';c.fillRect(0,0,W,H)})}
 else if(A(6))photo(t,5,1);
 else if(A(8)){office(t,t>=S[7]?{cx:mix(960,620,eio(pr(t,S[7]-.1,S[7]+.3)))}:{});if(t>=S[7]-.05)inset(t,S[7],()=>{glow(1560,420,620,.35);const k=t>=TM.more,b=k?1.12+.03*Math.sin(t*30)*(talk('client')?1:0):1;doll(1530,1060,1.55*b,{m:'angry',aL:k?2.5+Math.sin(t2*14)*.2:.4,aR:2.5,front:1,lean:k?-.04:0});phoneS(...handR(1530,1060,1.55,2.5),1.35,.2)})}
 else if(A(11))dist(t);
 else if(A(12))office(t);
 else if(t<TM.hit)space(t);
 else if(A(20)){const a=TM.hit,r=out(pr(t,a,a+2.2)),z=1.16-.13*eio(pr(t,a,a+2.6))+(t>=S[19]?.05*pr(t,S[19],S[20]):0),k=t<a+.5?10*(1-pr(t,a,a+.5)):0,s=TM.shot2;c.save();c.translate(Math.sin(t*90)*k,Math.cos(t*77)*k);const o={z,y:mix(-70,0,eio(pr(t,a,a+2.4))),mr:mix(46,92,r),my:mix(620,280,r),lt:mix(.3,1,r)};shore(t,o);act(0,o.y,z,()=>{const wow=t<E[17],p=t>TM.v19+.9;doll(980,948,.98,{back:t<S[17]-.2,m:wow?'wow':'ok',aL:wow?2.3:.35,aR:wow?2.3:p?2.35:.35,lean:wow?-.05:0});if(p)phoneS(...handR(980,948,.98,2.35),.9,.12,1)});c.restore();
  if(t>=S[18]&&t<S[19]){clerkS(300,250,.42)}
  if(t>=s&&t<s+.16)fade(.42*(1-pr(t,s,s+.16)),()=>{c.fillStyle='#fff';c.fillRect(0,0,W,H)})}
 else if(A(21))photo(t,20,2);
 else if(A(26)){const eb=eio(pr(t,S[21]+.2,TM.where+.7)),d=eio(pr(t,TM.v25+1.2,S[26])),z=1.05+.12*eio(pr(t,S[21]+.3,TM.e21+.6))-.06*eio(pr(t,S[22],S[22]+.8))+.45*d*d,sg=0,li=TM.e21;
  shore(t,{z,x:60*eio(pr(t,S[21],E[21])),y:-60*d,eb,mr:92,my:280,mx:1240,lt:mix(1,.55,d),wv:d>0?mix(10,330,d*d):0,life:()=>{const g=(n,px,py,w,a,o)=>{const s=back(pr(t,a,a+.2));if(s>0)lay(.8,0,0,z,()=>spr(n,px,py,w*s,o))};g('gull',1230,850,150,li+.1,{id:31,fl:1});g('crab',640+Math.floor(t2*2)%4*16,868,150,li+.55,{id:32});g('gull',1660,800,110,li+1.1,{id:33})}});
  if(d>0){c.fillStyle=`rgba(4,6,22,${.28*d})`;c.fillRect(0,0,W,H)}
  act(60,-60*d,z,()=>{const m=t<TM.where?'ok':t<S[23]?'flat':'worry';doll(990,948,.98,{back:t>=TM.where&&t<TM.e21+1.3||t>TM.e25+.6,m,aL:t<TM.where?.3:t>=S[25]?.1:.35,aR:t<TM.where?2.2:.3})});
  if(t>=S[22]&&t<S[23]){clerkS(300,250,.42);const q=TM.v22+.5,X=1640;at(1585,430,back(pr(t,q-.2,q)),()=>{c.save();sh(24,12,.5);c.fillStyle='#f6f0e0';c.beginPath();c.moveTo(-255,-342);c.lineTo(250,-350);c.lineTo(256,346);c.lineTo(-250,352);c.closePath();c.fill();c.restore();tape(0,-346,150,.04);tx('東京の海の高さの差',0,-270,46,INK,{f:HW});
    pen([[-200,190],[205,190]],5,INK,1,80);if(t>q)pen([[-105,176],[-105,120]],62,'#4d9be6',pr(t,q,q+.3),81);tx('いつも 約2m',-110,232,38,INK,{f:HW});if(t>q+.4)pen([[105,176],[105,-160]],62,RE,pr(t,q+.4,q+1.2),82);if(t>q+1.1){tx('いま 約12m',112,232,42,RE,{f:HW})}},.015);
   if(t>=TM.ebb)arrow([1000,700],[1120,610],10,YE,pr(t,TM.ebb,TM.ebb+.4),84);}
  if(t>=S[24]&&t<S[25])clerkS(300,250,.42)}
 else if(A(27)){shore(t,{z:1.5,y:-60,eb:1,mr:92,my:280,lt:.35});fade(.5,()=>{c.fillStyle='#040616';c.fillRect(0,0,W,H)});const u=back(pr(t,S[26],S[26]+.22));glow(960,480,900,.35,'255,230,170');fieldS(960,mix(-300,470,u),1.45);ropeL([[960+120,-20],[960+60,mix(-300,470,u)-240]],26)}
 else if(A(28)){bg('kraft');for(let i=0;i<24;i++){const a=i*.2618+jit(i,.02);pen([[CX+Math.cos(a)*620,520+Math.sin(a)*420],[CX+Math.cos(a)*1150,520+Math.sin(a)*820]],12,RE,1,90+i)}doll(960,1220,2.35*(1+.03*Math.sin(t*34)),{m:'angry',aL:2.6,aR:2.6,front:1})}
 else part2(t);
 name(t,'もしも',1290,610,TM.v4+.1,TM.shot1,'#ffe0a0');name(t,'黒井',520,600,TM.v6+.1,TM.e6+.22,'#fbf7ec',-.04);name(t,'サテ',700,770,TM.v12+.1,S[13],'#cfe0fa');
 finish();for(const[i,n]of[[2,'kraft'],[3,'cream'],[4,'navy'],[5,'cream'],[6,'kraft'],[8,'navy'],[11,'kraft'],[12,'navy'],[20,'cream'],[21,'navy']])wipe(t,S[i],n);for(const[k,n]of WP)wipe(t,s_(k),n);if(!SUB2.ok){for(const k in SK)SUB2[TM.id[k]]=SK[k];SUB2.ok=1}sub(t)};
