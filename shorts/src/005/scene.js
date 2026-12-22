// No.005「冬が寒い」 近日点は1月上旬（約1億4710万km）、遠日点は7月上旬（約1億5210万km）。東京の昼の太陽高度: 冬至31度、春分54度
const DEG=Math.PI/180,tilt=t=>23.4*(1-eio(pr(t,TM.zero+.1,TM.zero+.8)));
function orbit(t){night();const ox=540,oy=800,rx=375,ry=300,sx=485;c.strokeStyle='#8fa3d6';c.lineWidth=6;c.setLineDash([20,16]);c.beginPath();c.ellipse(ox,oy,rx,ry,0,0,7);c.stroke();c.setLineDash([]);
 const a=1.5*(1-eio(pr(t,S[2],TM.b2-.2))),ex=ox-rx*Math.cos(a),ey=oy+ry*Math.sin(a);
 if(t>=S[4]+.2){const u=out(pr(t,S[4]+.2,S[4]+.8));c.lineWidth=12;c.lineCap='round';c.strokeStyle=YE;c.beginPath();c.moveTo(sx-120,oy);c.lineTo(mix(sx-120,ex+66,u),oy);c.stroke();
  const v=out(pr(t,TM.km5,TM.km5+.6));if(v){c.strokeStyle='#7fb4ff';c.beginPath();c.moveTo(sx+120,oy);c.lineTo(mix(sx+120,ox+rx-66,v),oy);c.stroke();fade(v*.75,()=>globeF(ox+rx,oy,54,3));tx('7月',ox+rx,oy-100,60,'#9cc4ff')}}
 sunF(sx,oy,88,t>=TM.b2-.2&&t<S[4]?'wow':'ok',t);globeF(ex,ey,54,t);tx('1月',ex,ey-100,64,YE);
 if(t>=S[4])pop2(t,'近い！',S[4]+.7,S[6],220,1010,84);if(t>=TM.km5)card('7月との差','約500万km',540,340,700)}
// 傾いた地球に、左から日が当たる
function rays(t){night();const T=tilt(t),r=225,x=620,y=885,l=(35.7+T)*DEG,jx=x-Math.cos(l)*r,jy=y-Math.sin(l)*r;c.strokeStyle='#ffd95a';c.lineCap='round';
 for(let i=-2;i<=2;i++){const yy=y+i*95;c.lineWidth=10;c.globalAlpha=.5;const q=(t*140)%60,xe=x-Math.sqrt(r*r-(i*95)**2)-30;c.setLineDash([36,24]);c.lineDashOffset=-q;c.beginPath();c.moveTo(20,yy);c.lineTo(xe,yy);c.stroke()}c.globalAlpha=1;c.setLineDash([]);
 globeF(x,y,r,1.2+.0*t,T*DEG,true);
 c.strokeStyle=YE;c.lineWidth=26;c.globalAlpha=.9;c.beginPath();c.moveTo(20,jy);c.lineTo(jx-12,jy);c.stroke();c.globalAlpha=1;
 const s=.34,d=250*s+4,cold=T>12;cust(jx-Math.cos(l)*d+(cold?Math.sin(t*60)*2:0),jy-Math.sin(l)*d,s,cold?'flat':'ok',{rot:-(Math.PI/2-l),up:cold?0:.8,face:cold?'#c9dcf5':null});
 c.fillStyle=RE;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(jx,jy,13,0,7);c.fill();c.stroke();tx('日本',jx+92,jy+38,48,WH);tx('太陽の光',150,jy-52,46,YE);
 meter('地軸の傾き',T/23.4,T.toFixed(T>23.3?1:0)+'°');if(t>=TM.nana)card('昼の太陽の高さ',Math.round(54.3-T)+'°',CX,470,600)}
function tree(x,y,s){at(x,y,s,()=>{c.fillStyle='#8a5a3a';c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.rect(-20,-150,40,150);c.fill();c.stroke();c.fillStyle='#ffb3cf';c.beginPath();for(const[a,b,r]of[[-85,-190,75],[85,-190,75],[0,-260,100],[0,-165,80]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.fill()})}
function yard5(t){sky(250);cloud(200,760,.6,.8);cloud(900,700,.5,.8);grass();tree(170,FLR+10,1.15);tree(920,FLR+10,1.3);const w=1-pr(t,S[9],S[9]+.7);if(w>0){fade(w,()=>{c.fillStyle='#eef5ff';c.fillRect(0,FLR,W,H)});snow(t,w)}
 for(let i=0;i<22;i++){const x=(hash(i)*W+t*50+Math.sin(t*2+i)*30)%W,y=650+(hash(i+30)*560+t*110)%(560);c.fillStyle='#ffc4da';c.beginPath();c.ellipse(x,y,10,6,t*2+i,0,7);c.fill()}
 const hap=t<S[10],bad=t>=TM.natsu;cust(CX,FLR-280-(hap?Math.abs(Math.sin(t*8))*24:0),1.1,hap?'ok':bad?'wow':'flat',{up:hap?.8:t>=S[11]+.5?.8:0,talk:talk(t,'client')});
 meter('地軸の傾き',0,'0°');['春','夏','秋','冬'].forEach((s,i)=>{const x=165+i*250,k=back(pr(t,S[9]+.3+i*.07,S[9]+.6+i*.07)),o=i==3?S[9]+1:i==1?TM.natsu-.3:1e9;at(x,540,k,()=>{box(-95,-95,190,190,30,['#ffd3e2','#bfe9ff','#ffd9a0','#e6eefc'][i],INK,8);tx(s,0,6,120,INK,{sw:0,f:DG});const u=pr(t,o,o+.18);if(u>0){c.strokeStyle=RE;c.lineWidth=24;c.lineCap='round';c.beginPath();c.moveTo(-85,-85);c.lineTo(-85+170*Math.min(1,u*2),-85+170*Math.min(1,u*2));if(u>.5){c.moveTo(85,-85);c.lineTo(85-170*(u*2-1),-85+170*(u*2-1))}c.stroke()}})})}
play(t=>{if(t<S[6]){orbit(t);header();pop2(t,'もう 近い',TM.b2-.5,S[3],CX,330,120);side(t,t<S[5]?'wow':'angry',{up:t>=S[5]?.6:0});clerkIn(t,150,1180)}
 else if(t<S[9]){rays(t);header();side(t,'angry',{up:.7});clerkIn(t,150,1200);if(t>=TM.zero+.3)foot('※公転の向きや距離は、今のままとして計算')}
 else{yard5(t);header();clerkIn(t);if(t>=S[10]&&t<S[11])foot('※東京の昼の太陽の高さが、1年じゅう約54度')}});
