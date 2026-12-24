"""第16号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L16/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
import random,math
A=Lib('L16')
save(border(rz(A.cut('eleph22','ゾウ'),900)),'zou')
save(border(rz(A.cut('owlB20','アライグマ'),760)),'arai')
p=A.photo('sakuraT18','春の花');save(blur(rz(p,1400),.6),'haruS')
# 1円玉の山（自分で描いた 1円玉を かさねる）
random.seed(16);W_,H_=1800,1100;S_=2
def coin(r):
    n=int(r*2*S_)+8;im=Image.new('RGBA',(n,n),(0,0,0,0));d=ImageDraw.Draw(im);q=n/2;R=r*S_
    d.ellipse((q-R,q-R,q+R,q+R),fill=(112,118,128,255))
    for i in range(24):
        k=1-.05-i*.002;v=205+int(i*.8);d.ellipse((q-R*k,q-R*k,q+R*k,q+R*k),fill=(v,v+3,v+8,255))
    d.ellipse((q-R*.86,q-R*.86,q+R*.86,q+R*.86),outline=(150,156,166,255),width=max(1,int(R*.05)))
    w=R*.13;d.rounded_rectangle((q-w,q-R*.5,q+w,q+R*.5),w*.4,fill=(138,144,155,255));d.polygon([(q-w,q-R*.5),(q-w*2.6,q-R*.24),(q-w,q-R*.24)],fill=(138,144,155,255))
    return im
base=coin(46);o=Image.new('RGBA',(W_,H_),(120,126,136,255))
for i in range(2600):
    im=base.rotate(random.uniform(0,360),resample=Image.BICUBIC);e=random.uniform(.45,1);n=im.width/S_;im=im.resize((int(n),max(8,int(n*e))),L).rotate(random.uniform(-40,40),expand=True,resample=Image.BICUBIC)
    v=random.uniform(.78,1.06);a=im.split();im=Image.merge('RGBA',[c.point(lambda z:min(255,int(z*v))) for c in a[:3]]+[a[3]])
    x,y=random.randint(-60,W_-20),random.randint(-60,H_-20)
    sh_=Image.new('RGBA',im.size,(30,34,44,0));sh_.putalpha(a[3].point(lambda z:int(z*.45)));o.alpha_composite(sh_,(max(0,x+3),max(0,y+6)));o.alpha_composite(im,(max(0,x),max(0,y)))
save(o.convert('RGB'),'koinT')
A.credits('第16号','''
## そのほか
地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio　楽器の音：FluidR3 GM　声：VOICEVOX
1円玉・お店・アイス・ぎんこう・ブラックホールなどは自分で描いたもの。使い回し：ペンギン・ダンプカー・町・雪・富士山・家など（作者は投稿文に入れる）。
''')
