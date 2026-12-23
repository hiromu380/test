// No.040「3分待てない」 重い天体の近くほど時間はゆっくり進む（一般相対性理論）。1秒＝3分なら約180倍の差で、ブラックホールの表面ぎりぎりの話。10秒いると外では30分
function ramen(x,y,s,t,o){at(x,y,s,()=>{const n=o.no||0; // no: 0〜1 のび具合
 if(n>0){c.lineCap='round';for(let i=0;i<14;i++){const e=(i-6.5)/6.5,L=n*(150+hash(i)*170);for(const[w,q]of[[24,INK],[13,'#ffd87a']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(e*110,-200);c.quadraticCurveTo(e*150,-240-n*70,e*(165+n*30),-200+L*.4);c.lineTo(e*(168+n*34)+Math.sin(i*2+t*2)*8,Math.min(-6,-200+L));c.stroke()}}}
 c.lineJoin='round';c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.moveTo(-135,-210);c.lineTo(-100,0);c.lineTo(100,0);c.lineTo(135,-210);c.closePath();c.fill();c.stroke();c.fillStyle='#e5484d';c.beginPath();c.moveTo(-124,-150);c.lineTo(-108,-50);c.lineTo(108,-50);c.lineTo(124,-150);c.closePath();c.fill();c.stroke();tx('ラーメン',0,-100,46,WH,{sw:0});
 if(n>0){c.fillStyle='#ffd87a';c.beginPath();c.ellipse(0,-212-n*26,138,30+n*42,0,0,7);c.fill();c.stroke();c.lineWidth=6;for(let i=0;i<5;i++){c.beginPath();c.arc(-80+i*40,-214-n*30,22,.2,2.9);c.stroke()}}
 else if(o.open){c.fillStyle='#ffb347';c.beginPath();c.ellipse(0,-212,135,26,0,0,7);c.fill();c.stroke()}else{c.fillStyle='#ffd60a';c.beginPath();c.roundRect(-150,-236,300,34,12);c.fill();c.stroke()}
 if(o.st)for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;fade((1-u)*.9,()=>{c.strokeStyle='#fff';c.lineWidth=13;c.beginPath();c.moveTo(-60+i*60,-260-u*130);c.quadraticCurveTo(-30+i*60,-300-u*130,-60+i*60,-340-u*130);c.stroke()})}})}
function clockF(x,y,r,min,col=WH){c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;c.lineWidth=6;c.beginPath();c.moveTo(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8);c.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9);c.stroke()}c.lineCap='round';const a=min/60*2*Math.PI-Math.PI/2;c.strokeStyle=RE;c.lineWidth=12;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72);c.stroke();c.fillStyle=INK;c.beginPath();c.arc(x,y,12,0,7);c.fill()}
play(t=>{const tk=talk(t,'client'),nr=eio(pr(t,TM.near+.15,TM.near+1.0));
 // 外の分：いち で 0→3、そのあと話のあいだ 3→33
 const A=S[5]+.1,B=TM.done+.3,min=t<S[5]?(t<S[4]?0:0):t<S[7]?3*pr(t,A,B):3+30*pr(t,S[7]+.2,S[8]+.2),no=Math.pow(pr(t,TM.koko,S[8]+.4),.9);
 room();c.save();c.globalAlpha=nr;const g=c.createRadialGradient(215,700,120,215,700,520);g.addColorStop(0,'#1a1140');g.addColorStop(.75,'rgba(58,40,120,.9)');g.addColorStop(1,'rgba(58,40,120,0)');c.fillStyle=g;c.fillRect(-60,206,800,FLR-206);c.strokeStyle='rgba(190,160,255,.8)';c.lineWidth=7;for(let i=0;i<3;i++){const u=1-(t*.35+i/3)%1;c.globalAlpha=nr*(1-u)*.9;c.beginPath();c.arc(215,640,170+u*330,0,7);c.stroke()}c.restore();
 box(640,FLR-250,420,34,10,'#a5683a',INK,11);box(680,FLR-216,28,216,4,'#8a5a30',INK,9);box(990,FLR-216,28,216,4,'#8a5a30',INK,9);
 const open=t>=TM.done+.3;ramen(850,FLR-250,1,t,{open,st:open,no:no>.02?no:0});
 if(nr>0)cl0(t,215,mix(-300,610,nr),.95,true);
 let x=mix(400,430,nr),m='angry',o={talk:tk};if(t<S[3])m=t<TM.near?'angry':'wow';else if(on(t,3))m='wow';else if(on(t,4))m='flat';else if(t>=S[5]&&t<S[7])m='ok';else if(t<TM.b10)m='flat';else m=t<S[8]?'flat':'angry';
 if(on(t,6))o.up=.6;if(on(t,5)&&t<TM.done)o.arm=1;if(t>=TM.koko&&t<S[8])o.arm=1;if(t>=S[8])o.up=.5+.3*Math.sin(t*15);if(t>=S[7]&&t<S[8]&&Math.floor(t*1.3)%2)o.rot=.05;
 const w=trav(t,TM.near+.2,TM.near+.85,520,430);cust(t<TM.near+.2?520:w.x,FLR-272,1.02,m,{...o,wk:w.wk});
 if(t>=S[4]){const k=back(pr(t,S[4]+.1,S[4]+.35));at(850,520,k,()=>{clockF(0,0,118,min);tx('外',0,58,54,INK,{sw:0})});}
 header();if(on(t,4)&&t>=TM.s1)card('ここの 1秒','外の 3分',690,300,640);if(t>=S[7]+.4&&t<S[9])card('外で たった時間','約'+Math.max(1,Math.round(min-3))+'分',690,300,640);pop2(t,'ズズズズズ……',TM.near+.1,S[3],CX+140,330,110,{col:'#c9b4ff'});pop2(t,'3分！',TM.done+.3,S[6],850,300,120)},()=>[[TM.near+.1,S[3]],[TM.done+.1,S[6]]]);
