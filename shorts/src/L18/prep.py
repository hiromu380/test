"""第18号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L18/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L18')
# 地球儀: 台を消して 玉だけにする
g=A.cut('globe0','地球儀');R0=270;b=g.crop((0,0,542,542)).copy();a=np.asarray(b).astype(float);yy,xx=np.mgrid[0:542,0:542]
f=np.clip((yy-486)/16,0,1)[...,None];n=np.random.default_rng(3).normal(0,5,(542,542,1));fill=np.array([176,184,186.])+n-((yy-486)[...,None]*.6)
a[...,:3]=a[...,:3]*(1-f)+fill*f;d=np.hypot(xx-270.5,yy-270.5);a[...,3]=np.clip((R0-1-d),0,1)*255
save(border(Image.fromarray(np.clip(a,0,255).astype('uint8')),8),'gloB')
save(border(rz(A.cut('rooster2','ニワトリ'),420)),'niwaT')
save(border(rz(A.cut('potato1','じゃがいも'),560)),'imoP')
save(border(rz(A.cut('hat0','ぼうし'),380)),'boshi')
save(border(rz(A.cut('soccer6','サッカーボール'),300)),'ballS')
p=A.photo('room3','へや');save(blur(rz(p,1500),2.2),'heyaR')
q=A.photo('desert9','谷').crop((0,60,1024,679))
# 四角い地球の 1つの面。まん中が海、まわりに 緑のわっか、外は かわいた地面
N=900;yy,xx=np.mgrid[0:N,0:N];u=(xx-N/2)/(N/2);v=(yy-N/2)/(N/2);r=np.hypot(u,v);rng=np.random.default_rng(18)
def noise(s,k=5):
    z=np.zeros((N,N));w=1;t=0
    for i in range(k):
        m=max(2,int(s*2**i));z+=w*np.asarray(Image.fromarray((rng.random((m,m))*255).astype('uint8')).resize((N,N),Image.BICUBIC))/255.;t+=w;w*=.55
    return z/t
n1,n2,n3=noise(4),noise(9),noise(5)
tx_=np.asarray(ImageOps.fit(q.convert('L'),(N,N),L)).astype(float)/255;rr=r+(n1-.5)*.07
def mixc(a,b,t):return a*(1-t[...,None])+np.array(b)*t[...,None]
st=lambda a,b,x:np.clip((x-a)/(b-a),0,1)
c=np.ones((N,N,3))*np.array([196,158,110.]);c=mixc(c,(150,112,82),st(.35,.65,n2)*.8);c=mixc(c,(170,164,160),st(.72,1.1,r));c*=(.72+.5*tx_)[...,None]
c=mixc(c,(104,140,66),(1-st(.36,.47,rr)));c=mixc(c,(66,112,54),(1-st(.33,.42,rr))*st(.4,.6,n2));c=mixc(c,(232,214,164),1-st(.300,.318,rr))
c=mixc(c,(40,116,178),1-st(.292,.304,rr));c=mixc(c,(18,66,132),(1-st(.05,.27,rr))*.85)
cl=st(.52,.66,n3)*(1-st(.40,.62,r))*.85;c=mixc(c,(250,250,250),cl)
save(Image.fromarray(np.clip(c,0,255).astype('uint8')),'menA',90)
A.credits('第18号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
四角い地球（かわいた地面のもようは「谷」の写真）・地球儀の台・ロープウェイ・サッカーのゴールなどは自分で描いたもの。使い回し：町・空・海・芝・みかん・家・動物・飛行機など（作者は投稿文に入れる）。
''')
