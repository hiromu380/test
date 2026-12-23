const big=(s,x,y,z,col,r=0)=>at(x,y,1,()=>{sh(24,12,.7);tx(s,0,0,z,'#15131c',{f:DG,sw:z*.24,st:'#15131c'});c.shadowColor='transparent';tx(s,0,0,z,col,{f:DG})},r);
const deepB=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);[[0,'#49b9e4'],[.22,'#1566b0'],[.55,'#0b2a66'],[1,'#02040f']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fillRect(0,0,W,H)};
window.THUMB=[
()=>{t2x=0;deepB();glow(1180,900,620,.55,'255,236,190');ebi(1530,880,1.8,{});coin(1090,900,190,.45,-.2);pod(0,500,700,1.2,{lt:0,d:{m:'wow',aL:2.5,aR:2.5}});finish(.35);big('500円を追って',760,140,170,'#fff',-.03);big('1万m',1450,380,300,YE,-.03)},
()=>{t2x=0;deepB();glow(960,860,900,.5,'255,236,190');ebi(1330,820,2.3,{});coin(820,900,170,.5,.2);doll(400,1130,1.9,{m:'wow',aL:.3,aR:2.2});finish(.35);big('海の底まで',760,140,190,'#fff',-.03);big('1万900m',1230,370,250,YE,-.03)}];
