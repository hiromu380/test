const big=(s,x,y,z,col,r=0)=>at(x,y,1,()=>{sh(24,12,.7);tx(s,0,0,z,'#15131c',{f:DG,sw:z*.24,st:'#15131c'});c.shadowColor='transparent';tx(s,0,0,z,col,{f:DG})},r);
const BGT=n=>{blurD(6,()=>pic(n,0,-140,1.1));c.save();sh(30,-10,.35);c.drawImage(IM.wood,-200,840,2320,600);c.restore()};
window.THUMB=[
()=>{BGT('living');spr('antA',1370,1190,1900,{id:4,s:0,r:.02});doll(430,1062,1.05,{m:'wow',aL:2.4,aR:2.4,lean:-.1});finish(.4);big('身長',330,140,190,'#fff',-.04);big('1cm',560,350,280,YE,-.03)},
()=>{BGT('hall');biteS(1500,1420,330);spr('antA',1050,1130,1050,{id:4,s:0,r:.02});doll(330,1040,1.05,{m:'wow',aL:2.4,aR:2.4,lean:-.1});finish(.4);big('身長 1cmに',560,150,170,'#fff',-.03);big('なった結果',540,345,170,YE,-.03)}];
