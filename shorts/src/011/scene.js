// No.011「アリが弱い」 体長5mm→1.7m で340倍。力は断面積（2乗）で約12万倍、体重は体積（3乗）で約3930万倍 → 50倍持てたアリが、体重の0.15倍しか支えられない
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
