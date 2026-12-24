const big=(s,x,y,z,col,r=0)=>at(x,y,1,()=>{sh(24,12,.7);tx(s,0,0,z,'#15131c',{f:DG,sw:z*.24,st:'#15131c'});c.shadowColor='transparent';tx(s,0,0,z,col,{f:DG})},r);
const uchu=()=>{fuchi(0,760);still(()=>asi(300,560,1120,1.1));still(()=>asi(1250,690,1120,1.1));toi(-80,440,1980,790,200,{f:P=>{men(P(.36)[0],P(0)[1]-14,460,170,{id:2})}})};
window.THUMB=[
()=>{t2x=0;uchu();c.save();c.translate(1560,0);c.scale(-1,1);dollH(0,1180,2.0,{m:'wow',aL:.5,aR:1.15},{h:1.2});c.restore();finish(.35);big('流しそうめんで',690,130,175,'#fff',-.02);big('地球 1周',560,900,250,'#ffd84a',-.02)},
()=>{t2x=0;fill('#04060f');c.drawImage(IM.starN,0,-60,W,1200);wa(0,1330,560,350,1,{p:.10,mo:{ft:2.2}});dollH(430,1130,1.9,{m:'angry',aL:.5,aR:.6},{h:.7});finish(.35);big('流しそうめん',680,150,200,'#fff',-.02);big('地球 1周',1330,900,210,'#ffd84a',-.02)},
()=>{t2x=0;uchu();fieldS(1500,300,1.35);dollH(1500,1240,1.9,{m:'wow',aL:.6,aR:.5},{h:-.7});finish(.35);big('地球1周',470,150,230,'#ffd84a',-.02);big('流しそうめん',760,930,220,'#fff',-.02)}];
