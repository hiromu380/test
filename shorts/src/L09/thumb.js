const big=(s,x,y,z,col,r=0)=>at(x,y,1,()=>{sh(24,12,.7);tx(s,0,0,z,'#15131c',{f:DG,sw:z*.24,st:'#15131c'});c.shadowColor='transparent';tx(s,0,0,z,col,{f:DG})},r);
const sora=()=>{const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'#2f7ed0');g.addColorStop(1,'#c4e6fb');c.fillStyle=g;c.fillRect(0,0,W,H);still(()=>spr('fuji',330,1010,1000,{b:14}))};
window.THUMB=[
()=>{t2x=0;sora();pudd(1220,1090,1300,640,{id:6,fz:1});kumo(3,1010,1,1,.8);doll(1220,470,.95,{m:'wow',aL:2.4,aR:2.6});const[X,Y]=handR(1220,470,.95,2.6);supu(X+34,Y-60,.36,Math.PI+.5);finish(.35);big('食べおわるまで',520,150,118,'#fff',-.02);big('約4000億年',540,330,150,'#ffd84a',-.02)},
()=>{t2x=0;uchu(.7);hikaP(1290,560,410);glow(1290,560,1300,.4,'255,200,110');doll(480,1130,1.75,{m:'wow',aL:.4,aR:2.4});finish(.35);big('プリンが',500,150,190,'#ffd84a',-.02);big('光った',500,370,230,'#fff',-.02)}];
