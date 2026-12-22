// 縦動画の組み立て。横長の画面(#c)を行ごとに切り取り、上に題名、下に大きい字幕を置く
window.NOSUB=1;const VW=1080,VH=1920,WY=330,WH_=1200;let V;
window.vplan=(id)=>{const o=SHORTS[id],P=[];for(const[a,x,b,y]of o.seg)P.push([s_(a)+x,s_(b)+y]);const len=P.reduce((q,p)=>q+p[1]-p[0],0);return{segs:P,ec:[s_('ec'+o.ec),s_('ec'+o.ec)+2.7],len,total:len+2.7}};
const vline=t=>{let k=null;for(const n in TM.id)if(t>=S[TM.id[n]]-.001&&t<S[TM.id[n]+1])k=n;return k};
function vtext(p,l,y,z,mw){const ch=[];let hi=0;for(const q of l){if(q=='[')hi=1;else if(q==']')hi=0;else ch.push([q,hi])}
 p.font=`800 ${z}px ${F}`;const wd=[];let w=[];for(const q of ch){if(q[0]==' '){wd.push(w);w=[]}else w.push(q)}wd.push(w);const ww=a=>p.measureText(a.map(q=>q[0]).join('')).width,sp=z*.28,tot=wd.reduce((q,a)=>q+ww(a)+sp,-sp);let L=[wd];if(tot>mw){let best=1e9,bi=1;for(let i=1;i<wd.length;i++){const A=wd.slice(0,i).reduce((q,a)=>q+ww(a)+sp,-sp),B=wd.slice(i).reduce((q,a)=>q+ww(a)+sp,-sp);if(Math.max(A,B)<best){best=Math.max(A,B);bi=i}}L=wd.length>1?[wd.slice(0,bi),wd.slice(bi)]:[wd]}
 const mx=Math.max(...L.map(a=>a.reduce((q,b)=>q+ww(b)+sp,-sp)));if(mx>mw)return vtext(p,l,y,Math.floor(z*mw/mx)-1,mw);
 p.textAlign='left';p.textBaseline='middle';p.lineJoin='round';for(const k of[0,1])L.forEach((a,i)=>{let x=VW/2-a.reduce((q,b)=>q+ww(b)+sp,-sp)/2;const yy=y+(i-(L.length-1)/2)*z*1.28;for(const b of a){for(const[q,h]of b){if(!k){p.lineWidth=z*.32;p.strokeStyle='#15131c';p.strokeText(q,x,yy)}else{p.fillStyle=h?YE:'#fff';p.fillText(q,x,yy)}x+=p.measureText(q).width}x+=sp}})}
window.vrender=(id,u)=>{const o=SHORTS[id],pl=vplan(id);V=V||Object.assign(document.createElement('canvas'),{width:VW,height:VH});const p=V.getContext('2d');let t=null,x=u;for(const[a,b]of pl.segs){if(x<b-a){t=a+x;break}x-=b-a}
 const main=document.getElementById('c');p.setTransform(1,0,0,1,0,0);
 if(t===null){vend(p,o,x);return V}
 const k=vline(t),cm=o.cam[k]||[960],w=cm[1]||720,cx=typeof cm[0]=='function'?cm[0](t):cm[0],sc=VW/w,x0=cl(cx-w/2,0,W-w),TOP=356,room=VH-TOP,full=1080*sc>=1390,h=Math.min(1080,room/sc),dh=h*sc,y0=full?0:(1080-h)/2,dy=full?TOP:Math.max(TOP+30,900-dh/2);window.HX=x0+(full?175:300-x0);render(t);
 // すき間は、同じ場面をぼかして埋める
 const q=vrender.q||(vrender.q=Object.assign(document.createElement('canvas'),{width:27,height:48}));const g=q.getContext('2d');g.drawImage(main,Math.max(0,x0+w/2-304),0,608,1080,0,0,27,48);p.imageSmoothingEnabled=true;p.imageSmoothingQuality='high';p.filter='blur(46px)';p.drawImage(q,-80,-80,VW+160,VH+160);p.filter='none';p.fillStyle='rgba(12,12,34,.38)';p.fillRect(0,0,VW,VH);
 const edge=(yy,s)=>{p.save();p.shadowColor='rgba(8,8,20,.55)';p.shadowBlur=24;p.fillStyle='#f3ecdb';p.beginPath();p.moveTo(-20,yy-s*30);for(let i=0;i<=20;i++)p.lineTo(i*54,yy+s*(9+hash(i+(s>0?9:40))*12));p.lineTo(VW+20,yy-s*30);p.fill();p.restore()};
 if(!full){edge(dy,-1);edge(dy+dh,1)}else if(dy+dh<VH)edge(dy+dh,1);p.drawImage(main,x0,y0,w,h,0,dy,VW,dh);
 // 題名の紙
 edge(TOP,1);p.save();p.beginPath();p.moveTo(0,0);p.lineTo(0,TOP);for(let i=0;i<=20;i++)p.lineTo(i*54,TOP-4+hash(i+9)*8);p.lineTo(VW,0);p.clip();p.drawImage(IM.kraft,0,0,VW,608);p.restore();
 // 題名
 const C0=c;p.save();o.t.forEach((s,i)=>{p.font='400 104px '+DG;const q=i?RE:INK,z=Math.min(104,104*960/p.measureText(s).width);p.save();p.translate(VW/2,150+i*118);p.rotate(i?.008:-.012);p.font=`400 ${z}px ${DG}`;p.textAlign='center';p.textBaseline='middle';p.lineJoin='round';p.lineWidth=26;p.strokeStyle='#fbf7ec';p.strokeText(s,0,0);p.fillStyle=q;p.fillText(s,0,0);p.restore()});p.restore();
 const i=S.findIndex((s,n)=>t>=s&&t<E[n]),all=i>=0?LN[i][1]:[];if(all.length&&t>=TM['v'+i]-.05&&t<=TM['e'+i]+.7){let l=all[0];if(all[1]&&t>=TM[SUB2[i]])l=all[1];vtext(p,l,1400,84,1000)}
 return V};
// 終わり: 保留中 → 本編へ
function vend(p,o,u){t2=Math.floor(u*12)/12;const n=o.n,be=.4;p.fillStyle=o.bg[0];p.fillRect(0,0,VW,VH);for(let i=0;i<14;i++){p.save();p.translate(540,1010);p.rotate(i*P2/14+t2*.22);p.fillStyle=o.bg[1];p.beginPath();p.moveTo(0,0);p.lineTo(2300,-250);p.lineTo(2300,250);p.fill();p.restore()}
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);const R=[0,110,230,290,0,290][n],y=mix(-400,390,back(pr(u,.05,.4)));if(n<5){at(540,-60,1,()=>{ropeL([[0,0],[0,y-R+64]],22);moonD(0,y+60,R)},Math.sin(u*3.1)*.04)}else shards(540,430,300,1.1,.10+.05*u,u);const f=n==5;doll(540,1070,1,{m:f?'flat':'ok',aL:f?.2:2.3+Math.sin(t2*12)*.3,aR:f?2.7:2.3-Math.sin(t2*12)*.3});if(f)umbr(646,460,.95,.05);p.drawImage(document.getElementById('c'),0,0,1080,1080,0,760,1080,1080);
 const card=(q,x,y,s,r,col)=>{if(s<=0)return;p.save();p.translate(x,y);p.rotate(r);p.scale(s,s);p.shadowColor='rgba(8,8,20,.45)';p.shadowBlur=16;p.shadowOffsetY=9;p.fillStyle=WH;p.fillRect(-150,-156,300,312);p.shadowColor='transparent';p.font='400 250px '+DG;p.textAlign='center';p.textBaseline='middle';p.fillStyle=col;p.fillText(q,0,8);p.restore()};[...'保留中'].forEach((q,i)=>card(q,215+i*325,380,back(pr(u,.08+i*.2,.26+i*.2)),[-.07,.04,-.03][i]+jit(i+1300,.02),i==2?RE:INK));
 const s=back(pr(u,.85,1.07));if(s>0){p.save();p.translate(540,655);p.scale(s,s);p.rotate(-.015);p.shadowColor='rgba(8,8,20,.45)';p.shadowBlur=14;p.shadowOffsetY=7;p.fillStyle=YE;p.fillRect(-430,-74,860,148);p.shadowColor='transparent';p.font='400 92px '+DG;p.textAlign='center';p.textBaseline='middle';p.fillStyle=INK;p.fillText('つづきは 本編で',0,4);p.restore()}}
