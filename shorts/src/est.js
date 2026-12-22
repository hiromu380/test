// 別シリーズ「物理法則お見積り課」の型（E01〜）。係は、小さいのにやたら重い白色矮星。lib.js の intro / outro / header / clerkIn を差し替える
window.CLERK=(look=0,open=false)=>`${Array.from({length:14},(_,i)=>`<path d="M0-214L16-262L-16-262Z" transform="rotate(${i*360/14+13})" fill="#8fd0ff" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`).join('')}
<circle r="196" fill="#eef7ff" stroke="${K}" stroke-width="12"/><path d="M-150 96A180 180 0 0 0 150 96A196 196 0 0 1-150 96Z" fill="#bfdcf2"/>
<ellipse cy="-22" rx="98" ry="74" fill="#fff" stroke="${K}" stroke-width="10"/><circle cx="${look}" cy="-14" r="42" fill="#1f6fd6"/><circle cx="${look}" cy="-14" r="21" fill="${K}"/><circle cx="${look+13}" cy="-28" r="9" fill="#fff"/>
<circle cy="-20" r="112" fill="none" stroke="${Y}" stroke-width="16"/><circle cy="-20" r="121" fill="none" stroke="${K}" stroke-width="5"/><circle cy="-20" r="103" fill="none" stroke="${K}" stroke-width="5"/><path d="M118 10Q190 60 176 150" fill="none" stroke="${Y}" stroke-width="9"/>
<path d="M-236-92Q0-216 236-92L196-58Q0-148-196-58Z" fill="${G}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>
${open?`<ellipse cy="138" rx="30" ry="22" fill="${R}" stroke="${K}" stroke-width="9"/>`:`<path d="M-30 136h60" stroke="${K}" stroke-width="11" stroke-linecap="round"/>`}
<path d="M0 226L-74 186V268ZM0 226L74 186V268Z" fill="${R}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/><circle cy="226" r="18" fill="${Y}" stroke="${K}" stroke-width="8"/>`;
function zig(x,y0,y1,w,top=true){c.beginPath();const n=18,d=w/n;c.moveTo(x,y0);if(top)for(let i=0;i<n;i++){c.lineTo(x+(i+.5)*d,y0-18);c.lineTo(x+(i+1)*d,y0)}else c.lineTo(x+w,y0);c.lineTo(x+w,y1);for(let i=n;i>0;i--){c.lineTo(x+(i-.5)*d,y1+18);c.lineTo(x+(i-1)*d,y1)}c.closePath()}
function counter(){c.fillStyle='#ffc94a';c.fillRect(0,0,W,H);c.fillStyle='rgba(215,38,30,.10)';for(let i=-2;i<16;i++){c.save();c.translate(i*150,0);c.transform(1,0,-.35,1,0,0);c.fillRect(0,0,70,H*1.2);c.restore()}}
function slip(){counter();c.fillStyle='rgba(23,19,15,.18)';zig(112,78,1268,880);c.fill();c.fillStyle='#fffdf6';c.strokeStyle=K;c.lineWidth=9;zig(100,64,1254,880);c.fill();c.stroke();tx('御見積書',150,150,76,K,{sw:0,al:'left',f:SM});tx('No.'+M.no,930,150,64,R,{sw:0,al:'right',f:SM});c.strokeStyle=K;c.lineWidth=6;c.setLineDash([16,12]);c.beginPath();c.moveTo(140,212);c.lineTo(940,212);c.stroke();c.setLineDash([])}
function headsE(t){const z=s=>Math.min(200,790/s.length);tx(M.q[0],CX,340,z(M.q[0]),K,{sw:0,f:DG});tx(M.q[1],CX,560,z(M.q[1])*(t>=S[1]&&t<TM.beat1?1.03+.03*Math.sin(t*22):1),R,{sw:0,f:DG})}
function header(){c.fillStyle=R;c.fillRect(0,0,W,206);c.fillStyle=Y;c.fillRect(0,206,W,8);tx('お見積り '+M.no,60,150,54,P,{sw:0,al:'left',f:SM});tx('「'+M.title+'」',1020,150,60,P,{sw:0,al:'right',f:DG})}
function intro(t){slip();headsE(t);cl0(t,CX,980,.84,false);if(t<.75)tx('チーン',CX,690,84,R,{f:DG,st:P});
 if(t>=TM.beat1+.15)at(CX,725,back(pr(t,TM.beat1+.15,TM.beat1+.4)),()=>tx('……',0,0,110,K,{f:DG,st:P}));if(t>=S[1]&&t<TM.beat1+.1){const s=back(pr(t,S[1],S[1]+.2));at(225,790,s,()=>tx('？',0,0,130,R,{f:DG,st:P}),-.2);at(860,790,s,()=>tx('？',0,0,130,R,{f:DG,st:P}),.2)}}
function outro(t){const n=S.length-1,h=TM.stamp,k=t>=h&&t<h+.35?18*(1-pr(t,h,h+.35)):0;quake(t,k,()=>{slip();headsE(0);cl0(t,CX,900,.8,false);if(t>=h-.12)stampC(CX,1140,mix(2.6,1.2,pr(t,h-.12,h)),M.stamp);
  if(t>=S[n])at(CX,1480,back(pr(t,S[n]+.1,S[n]+.4)),()=>{box(-440,-120,880,240,30,R,K,10);tx('次のお見積り '+M.next[0],0,-58,50,P,{sw:0,f:SM});tx('「'+M.next[1]+'」',0,40,78,YE,{sw:0,f:DG})});tx(CR,CX,1660,38,K,{sw:0})})}
// レシート。rows: [[出る時刻, 品名, 金額, 色]]。新しい行ほど下、古い行は上へ送られる
const RX=285,RW=735,PY=1216;
function receipt(t,rows){const vis=rows.filter(r=>t>=r[0]),n=vis.length,h0=r=>112,u=n?eio(pr(t,vis[n-1][0],vis[n-1][0]+.4)):0,tot=(n-1+u)*112+50,top=Math.max(772,PY-tot);
 c.save();c.beginPath();c.rect(0,740,W,PY-740);c.clip();c.fillStyle='#fffdf6';c.strokeStyle=K;c.lineWidth=8;if(n){zig(RX,top,PY+60,RW);c.fill();c.stroke()}
 vis.forEach((r,i)=>{const y=PY-70-(n-1-i)*112+(1-u)*112;if(y<800)return;c.font=`800 62px ${F}`;const vw=c.measureText(r[2]).width;c.font=`800 48px ${F}`;const lw=c.measureText(r[1]).width;tx(r[1],RX+34,y,Math.min(48,48*(RW-90-vw)/lw),K,{sw:0,al:'left'});tx(r[2],RX+RW-34,y,62,r[3]||K,{sw:0,al:'right'});c.fillStyle='rgba(23,19,15,.18)';for(let q=0;q<22;q++)c.fillRect(RX+36+q*31,y+52,16,5)});c.restore();
 box(RX-45,PY-10,RW+90,74,20,'#4a5568',K,9);box(RX-10,PY+4,RW+20,18,9,K,K,0);for(const[i,q]of[[0,'#7ee081'],[1,YE],[2,RE]])box(RX+RW-120+i*46,PY+32,30,18,6,q,K,4)}
