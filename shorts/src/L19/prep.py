"""第19号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L19/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L19');A.sel['pail']=['1c82b82a88c432cb']
A.sel['pail']=['1c82b82a88c432cb'];A.sel['gcan']=['12b5bb7cf22d5b5c'];A.sel['cora']=['7a51c4e69f431f92']
save(border(rz(A.cut('clam2','アサリのかわりの 貝がら'),420)),'asari')
save(border(rz(A.cut('fboat8','小さい船'),760)),'fune')
save(border(rz(A.cut('cship5','コンテナ船'),900)),'conS')
save(border(rz(A.cut('star5','ヒトデ'),300)),'hitode')
save(border(rz(A.cut('udon0','うどん'),520)),'udon')
p=A.photo('gcan0','谷');save(rz(p,1500),'canyA',88)
p=A.photo('cora0','サンゴ');save(rz(p,1500),'coraA',88)
# バケツ: ぎざぎざの底を 丸い底に
b=A.cut('pail0','バケツ');a=np.asarray(b).copy();h,w=a.shape[:2];X=np.arange(w);yb=h-52+18*np.sqrt(np.clip(1-((X-w*.5)/(w*.42))**2,0,1))
a[...,3]=np.where(np.arange(h)[:,None]>yb[None],0,a[...,3]);u=Image.new('RGBA',(w,h));ImageDraw.Draw(u).polygon([(26,330),(38,h-78)]+[(38+i*(w-120)/20,h-78+40*(1-(i/10-1)**2)**.5) for i in range(21)]+[(w-60,330)],fill=(46,150,180,255));u.alpha_composite(b);save(border(rz(u.crop((0,0,w,h-36)),420)),'baketu')
# 水のない地球: 青い所を 茶色の もようにする
for n,o in(('earthN','earthD'),('earth','earthJ')):
    e=np.asarray(Image.open(O+n+'.webp').convert('RGBA')).astype(float);r_,g_,b_=e[...,0],e[...,1],e[...,2];H_,W_=e.shape[:2]
    sea=np.clip((b_-np.maximum(r_,g_*.92)-6)/14,0,1);sea=np.asarray(Image.fromarray((sea*255).astype('uint8')).filter(ImageFilter.GaussianBlur(2))).astype(float)/255
    rng=np.random.default_rng(19);z=np.zeros((H_,W_));w0=1
    for i in range(5):m=6*2**i;z+=w0*np.asarray(Image.fromarray((rng.random((m,m))*255).astype('uint8')).resize((W_,H_),Image.BICUBIC))/255.;w0*=.55
    z=(z-z.min())/(z.max()-z.min());lum=(r_+g_+b_)/3;col=np.stack([150+70*z,118+58*z,84+44*z],-1)*(.62+.0045*lum[...,None]);e[...,:3]=e[...,:3]*(1-sea[...,None])+np.clip(col,0,255)*sea[...,None]
    save(Image.fromarray(np.clip(e,0,255).astype('uint8')),o,90)
# 海の玉の もよう（海の写真を まん中 せまく あわせる）
s=Image.open(O+'sea2.webp').convert('RGB');k=Image.open(O+'cldN.webp') if False else None
s=ImageOps.fit(s.crop((0,int(s.height*.34),s.width,s.height)),(900,900),L);a=np.asarray(blur(s,1.2)).astype(float);yy,xx=np.mgrid[0:900,0:900];d=np.hypot(xx-450,yy-450)/450;l=np.hypot(xx-300,yy-270)/900
col=np.array([[70,178,224.]])[None]*(1-np.clip(l*1.15,0,1))[...,None]+np.array([[10,56,122.]])[None]*np.clip(l*1.15,0,1)[...,None];lu=a.mean(-1,keepdims=True)/a.mean();a=col*(.72+.28*lu)
a=np.concatenate([np.clip(a,0,255),(np.clip((1-d)*450,0,1)*255)[...,None]],-1);save(Image.fromarray(a.astype('uint8')),'tamaA',90)

# 海の底の 砂と どろ
d=Image.open(O+'dune.webp').convert('RGB');d=ImageOps.fit(d.crop((0,int(d.height*.70),d.width,d.height)),(1600,620),L);a=np.asarray(d).astype(float);g=a.mean(-1,keepdims=True);d=Image.fromarray(np.clip((g/g.mean())**1.05*np.array([224,196,152.]),0,255).astype('uint8'));save(d,'sunaA',86)
a=np.asarray(blur(d,1)).astype(float);g=a.mean(-1,keepdims=True);g=(g-g.mean())*.55+178;save(Image.fromarray(np.clip(g*np.array([1.0,.955,.86]),0,255).astype('uint8')),'doroA',86)
A.credits('第19号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
海の玉（海の写真を 丸く切って 水の光を 重ねたもの）・くま手・海底ケーブル・えんとつ・おわんなどは自分で描いたもの。アサリは 二枚貝の写真で 代用した。使い回し：空・海・砂・魚・動物・家・飛行機など（作者は投稿文に入れる）。
''')
