// No.012「恐竜を返して」 絶滅は約6600万年前。ティラノサウルス: 体重約8トン、最高速度は秒速約7.7m（時速約27km）という試算（2017年の研究。骨への負担から、走らず早歩きだったとされる。諸説あり）
function park(scr){sky(200);for(let i=-1;i<4;i++)cloud(((i*420+scr*.15)%1680+1680)%1680-200,540+(i%2)*130,.6,.85);const n=Math.floor(-scr*.5/300)-1;for(let i=n;i<n+7;i++){const x=i*300+scr*.5+100,h=1+.5*hash(i+99);c.fillStyle='#8a5a3a';c.fillRect(x-14,FLR-140,28,140);c.fillStyle='#48a957';c.beginPath();c.arc(x,FLR-120-90*h,85*h,0,7);c.fill()}grass();c.fillStyle='#3f9a4d';const m=Math.floor(-scr/160)-1;for(let i=m;i<m+10;i++)c.fillRect(i*160+scr,FLR+36+60*hash(i+200),64,9)}
play(t=>{const ch=t>=TM.chase,go=ch?t-TM.chase:0,scr=go*900,fall=t-TM.rex-.1,land=TM.rex+.42,k=Math.max(shake(t,land,.55,26),ch?5:0);
 c.save();c.translate(Math.sin(t*95)*k,Math.cos(t*80)*k);if(k){c.translate(CX,960);c.scale(1.05,1.05);c.translate(-CX,-960)}park(scr);
 const rx=t>=TM.rex+.1,ry=rx?FLR+mix(-1500,0,pr(fall,0,.32)**2):0;
 if(ch){rexD(mix(760,740+Math.sin(t*2.1)*60,Math.min(1,go)),FLR+10-Math.abs(Math.sin(t*9))*22,.96,{ph:t*9,j:.5+.5*Math.sin(t*9),look:-12});hen(mix(500,120,eio(pr(go,0,.8)))+Math.sin(t*3)*20,FLR+20,.62,t,true)}
 else if(rx){rexD(760,ry,.96,{j:t<S[6]+0?0:t<S[7]+.8?.9*Math.abs(Math.sin(t*6)):t>=TM.look+.3?.5*pr(t,TM.look+.9,TM.look+1.2):0,look:t<TM.look+.3?14:-12});hen(500,FLR+12,.62,t,false)}
 else if(t>=TM.bird-.15)at(790,FLR,back(pr(t,TM.bird-.15,TM.bird+.1)),()=>hen(0,0,1.5,t,false));
 const x=ch?330+Math.sin(t*2.6)*26:330,m=t<TM.bird?'angry':t<S[5]?'flat':t<TM.rex+.1?'angry':t<land?'wow':t<S[8]?'ok':t<S[10]?'flat':t<TM.look+.9?'flat':'wow';
 cust(x,FLR-262-(ch?Math.abs(Math.sin(t*19))*14:0),1.0,m,{up:ch?.85+.15*Math.sin(t*22):t>=S[7]&&t<S[8]?.85:t>=S[5]&&t<TM.rex?.5:0,ph:ch?-t*19:null,rot:ch?-.14:0,talk:talk(t,'client')});c.restore();
 header();pop2(t,'コケッ',TM.bird-.1,S[3],760,730,120);pop2(t,'ドシーン！',land,S[7],CX,350,150);dots(t,TM.look+.5,TM.chase,x,730);
 if(t>=S[8]&&t<TM.v27)card('体重','約8トン',330,330,480);if(t>=TM.v27&&t<TM.look)card('ティラノ','時速27km',330,330,520);if(t>=S[10]&&t<TM.look+.3)card('お客様','時速20km',330,470,520,BL);
 if(t<TM.chase)clerkIn(t,150,1290-120);if(t>=S[8]&&t<S[9])foot('※体重と速さは推定です。諸説あります')},()=>[[TM.look+.4,TM.chase],[TM.run+.4,TM.kae]]);
