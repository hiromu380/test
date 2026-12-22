// No.011「アリが弱い」 体長5mm→1.7m で340倍。力は断面積（2乗）で約12万倍、体重は体積（3乗）で約3930万倍 → 50倍持てたアリが、体重の0.15倍しか支えられない
// アリ。L: 体の長さ(px)、足もとが (x,y)、左向き。f: つぶれ具合 0〜1、ph: 歩く足
function ant(x,y,L,o={}){const f=o.f||0,s=L/400;c.save();c.translate(x,y);c.scale(s,s);const by=mix(-150,-62,f);c.strokeStyle=INK;c.fillStyle='#5b3428';c.lineCap='round';c.lineJoin='round';c.lineWidth=17;
 [-70,0,70].forEach((q,i)=>{for(const e of[0,1]){const w=o.ph!=null?Math.sin(o.ph+i*2+e*3)*22:0,fx=q*1.5+(e?26:-26)+w+(q||(e?40:-40))*f*1.6;c.beginPath();c.moveTo(q*.4,by+10);c.lineTo(q*1.1+(e?22:-22)+q*f,by-mix(26,-10,f));c.lineTo(fx,-6);c.stroke()}});
 c.lineWidth=10;c.beginPath();c.ellipse(125,by-14+14*f,92,66,.15,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(0,by,56,40,0,0,7);c.fill();c.stroke();const hy=by-24+44*f;
 c.lineWidth=12;c.beginPath();c.moveTo(-140,hy-44);c.lineTo(-172,hy-104+70*f);c.lineTo(-226,hy-92+80*f);c.moveTo(-108,hy-48);c.lineTo(-112,hy-116+70*f);c.lineTo(-160,hy-140+90*f);c.stroke();
 c.lineWidth=10;c.beginPath();c.arc(-118,hy,60,0,7);c.fill();c.stroke();c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=6;
 for(const e of[-152,-104]){c.beginPath();c.arc(e,hy-10,19,0,7);c.fill();c.stroke();if(f>.6){c.beginPath();c.moveTo(e-9,hy-19);c.lineTo(e+9,hy-1);c.moveTo(e+9,hy-19);c.lineTo(e-9,hy-1);c.stroke()}else{c.save();c.fillStyle=INK;c.beginPath();c.arc(e-4,hy-9,9,0,7);c.fill();c.restore()}}
 c.lineWidth=6;c.strokeStyle=WH;c.beginPath();if(f>.6)c.arc(-128,hy+38,13,Math.PI*1.1,Math.PI*1.9);else c.arc(-128,hy+20,15,.15*Math.PI,.85*Math.PI);c.stroke();c.restore()}
function candy(x,y,s=1,r=0){at(x,y,s,()=>{c.fillStyle='#ff7ab0';c.strokeStyle=INK;c.lineWidth=6;c.lineJoin='round';for(const e of[-1,1]){c.beginPath();c.moveTo(e*30,0);c.lineTo(e*66,-26);c.lineTo(e*66,26);c.closePath();c.fill();c.stroke()}c.beginPath();c.arc(0,0,38,0,7);c.fill();c.stroke();c.strokeStyle=WH;c.lineWidth=8;c.beginPath();c.arc(0,0,20,.3,3.6);c.stroke()},r)}
play(t=>{sky(200);cloud(200,560,.6,.85);cloud(880,640,.5,.85);grass();const gr=back(pr(t,TM.grow+.1,TM.grow+.55)),bk=eio(pr(t,TM.back+.15,TM.back+.6)),L=t<TM.back?mix(34,460,gr):mix(460,34,bk);
 const wob=t>=TM.fall+.15&&t<TM.fall+.85?Math.sin(t*50)*7:0,f=t<TM.fall+.15?0:t<TM.fall+.85?.25*pr(t,TM.fall+.15,TM.fall+.85):t<TM.back+.3?1:0,k=Math.max(shake(t,TM.grow+.3,.4,16),shake(t,TM.fall+.85,.45,22));
 c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k);if(k){c.translate(CX,960);c.scale(1.05,1.05);c.translate(-CX,-960)}
 const cr=t>=TM.carry,cx=cr?495+Math.max(0,t-TM.carry-.75)*150:495,m=t<TM.grow+.3?(t<S[3]?'flat':'ok'):t<TM.fall+.8?'ok':t<S[8]?(t<S[6]?'flat':'flat'):t<S[12]?'wow':t<TM.oni?(cr?'flat':'ok'):'wow';
 cust(335,FLR-272,1.05,m,{up:t>=S[3]&&t<S[4]||t>=S[5]&&t<TM.fall+.6?.8:t>=TM.oni?.75+.2*Math.sin(t*16):0,talk:talk(t,'client')});
 if(!cr){candy(495,FLR-34,.8);ant(770+wob,FLR+6,L,{f})}
 else{ // 行列がアメ玉を運んでいく
  const go=t-TM.carry;for(let i=0;i<14;i++){const tx0=cx-78+(i%7)*26,ax=Math.max(tx0,1150+i*42-go*1300);ant(ax,FLR+8+(i>6?20:0),52,{ph:t*22+i})}candy(cx,FLR-(go>.75?62:34),.8,Math.sin(t*12)*.05);if(go>.9&&t<TM.oni)tx('えっほ えっほ',Math.min(cx+60,800),FLR-150+Math.sin(t*12)*6,52,WH)}
 c.restore();header();
 if(t>=S[2]&&t<S[4]){const u=back(pr(t,S[2]+.2,S[2]+.5));at(765,700,u,()=>{c.strokeStyle=INK;c.lineWidth=40;c.lineCap='round';c.beginPath();c.moveTo(150,150);c.lineTo(255,255);c.stroke();c.fillStyle='#d6f0ff';c.lineWidth=20;c.beginPath();c.arc(0,0,215,0,7);c.fill();c.save();c.clip();ant(0,150,210,{ph:t*3});const b=Math.sin(t*5)*5;box(-95,-128+b,190,138,18,'#9aa5b8',INK,8);tx('×50',0,-58+b,78,YE);c.restore();c.beginPath();c.arc(0,0,215,0,7);c.stroke()})}
 pop2(t,'ドーン！',TM.grow+.3,S[5],720,560,140);pop2(t,'ぺたん',TM.fall+.88,S[6],770,800,140);dots(t,TM.fall+1.3,S[6],335,740);
 if(t>=TM.tab&&t<S[9]){const r=(y,a,l,v,q)=>at(CX,y,back(pr(t,a,a+.25)),()=>{box(-430,-62,860,124,30,WH,INK,7);tx(l,-395,4,50,INK,{sw:0,al:'left'});tx(v,395,4,74,q,{sw:0,al:'right'})});r(330,TM.tab,'体長','340倍',INK);r(470,TM.tab+1.5,'力','約12万倍',BL);r(610,TM.wt+.3,'体重','約4000万倍',RE)}
 clerkIn(t,150,1170);if(t>=S[2]&&t<S[3])foot('※持ち上げられる重さは、種類によって違います');if(t>=TM.tab&&t<S[8])foot('※体長5mmのアリを1.7mにした場合')},()=>[[TM.fall+.5,S[6]],[TM.carry+.5,TM.oni]]);
