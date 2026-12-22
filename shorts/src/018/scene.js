// No.018「昨日に戻れない」 地球の公転: 秒速約29.8km × 86400秒 ≒ 257万km/日、時速 約10万7000km（太陽から見た動きで計算）
function floaty(t,x,y,s,m,o={}){at(x+Math.sin(t*.9)*16,y+Math.cos(t*1.2)*20,s,()=>{cust(0,-30,1,m,{up:.35+.12*Math.sin(t*2),...o});c.fillStyle='rgba(190,230,255,.22)';c.strokeStyle='#cfeaff';c.lineWidth=9;c.beginPath();c.arc(0,-100,108,0,7);c.fill();c.stroke()},Math.sin(t*.6)*.14)}
play(t=>{const w=t-TM.warp,sp=t>=TM.warp+.65;
 if(!sp){sky(200);cloud(230,520,.6,.9);cloud(850,620,.45,.9);grass();house(860,FLR+4,.9);at(210,FLR,1,()=>{box(-9,-170,18,170,4,'#a5683a',INK,6);box(-105,-290,210,130,14,WH,INK,8);tx('今日',0,-223,74,RE,{sw:0})});cust(520,FLR-272,1.08,w>0?'wow':'angry',{up:w>0?.9:0,talk:talk(t,'client')});
  if(w>0){const u=pr(w,0,.6);c.save();c.lineWidth=36;for(let i=0;i<7;i++){c.strokeStyle=i%2?'#7d5cff':'#c8b8ff';c.globalAlpha=Math.min(1,u*2);c.beginPath();c.arc(520,900,Math.max(1,(1-u)*900+i*120-u*200),t*6+i,t*6+i+4.6);c.stroke()}c.restore();fade(pr(w,.35,.62),()=>{c.fillStyle='#0c1238';c.fillRect(0,206,W,H)})}}
 else{night();const dia=t>=S[6]&&t<S[7],cm=t-TM.come;
  if(dia){c.save();c.translate(0,-110);sunF(CX,470,86,'ok',t);const u=eio(pr(t,S[6]+1.2,S[6]+2.6));c.strokeStyle='#8ea2e6';c.lineWidth=6;c.setLineDash([18,16]);c.beginPath();c.arc(CX,-250,1230,Math.PI*.30,Math.PI*.70);c.stroke();c.setLineDash([]);
   globeF(190,925,82,t*.5);tx('昨日の地球',215,1050,44,WH);cust(900,870,.28,'flat');tx('今日 いた場所',850,1010,44,WH);if(u>0)arrow(300,955,mix(320,800,u),955+Math.sin(u*Math.PI)*24,YE,16);if(u>.5)tx('1日で 約257万km',CX,810,72,YE);c.restore()}
  else{const near=cm>0?Math.pow(pr(t,TM.come+.1,S[11]),2.2):0,r=cm>0?mix(8,560,near):7,ex=mix(170,330,near),ey=mix(520,560,near),k=near>.05?16*near:0;
   quake(t,k,()=>{if(k){c.fillStyle='#0c1238';c.fillRect(-60,190,W+120,60)}if(t>=S[4])globeF(ex,ey,r,t*.4);
    if(t>=TM.mada&&t<S[5]){arrow(330,640,205,545,YE,12);tx('地球（まだ遠い）',262,690,46,YE)}
    if(near>.02)for(let i=0;i<8;i++){const a=2.6+i*.17;c.strokeStyle='#ffb347';c.lineWidth=12;c.lineCap='round';fade(Math.min(.9,near*6),()=>{c.beginPath();c.moveTo(ex+Math.cos(a)*(r+30),ey+Math.sin(a)*-(r+30));c.lineTo(ex+Math.cos(a)*(r+90+80*near),ey+Math.sin(a)*-(r+90+80*near));c.stroke()})}
    const m=t<S[4]?'flat':t<S[5]?'flat':t<S[8]?'wow':t<S[9]?'flat':near>.03||t>=S[10]?'wow':'flat';floaty(t,mix(600,780,near),mix(860,950,near),mix(1.05,.95,near),m,{talk:talk(t,'client'),up:t>=S[10]?.9+.1*Math.sin(t*16):.35+.12*Math.sin(t*2)})})}}
 header();dots(t,TM.warp+1,S[3],600,560);if(on(t,8)||t>=TM.wait&&t<S[9]){const a=TM.wait,h=t<a?0:Math.floor((t-a)/.5);card('到着まで',`あと ${24-Math.min(3,h)}時間`,CX,340,640)}
 pop2(t,'カチ…カチ…',TM.wait+.3,S[9],262,670,62,{col:WH});if(t>=TM.come-1.2&&t<S[10]||on(t,9))card('地球の速さ','時速 約10万7000km',CX,340,900);pop2(t,'ゴゴゴゴ',TM.come+.7,S[10],760,560,120);
 clerkIn(t,150,1130);if(on(t,6))foot('※太陽から見た動きで計算')},()=>[[TM.warp+.6,S[3]],[TM.wait+.4,S[9]],[TM.come+.7,S[10]]]);
