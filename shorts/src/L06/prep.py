"""第6号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L06/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L06')
SUN=(1.22,.90,.62)
save(fit(A.photo('sunset18','夕方の空'),2200,1180),'eve')
# 写真の太陽は消す（紙の太陽を置くため）。町の影は残す
import numpy as np
q=fit(A.crop(A.photo('sunset3','夕方の町と鳥'),(0,.1,1,1)),2200,1180,centering=(.5,1)).convert('RGB');a=np.asarray(q).astype(float);Y,X=np.mgrid[0:1180,0:2200];m=np.exp(-(((X-814)/190)**2+((Y-920)/170)**2)**1.5)*np.clip((a.sum(2)-230)/140,0,1);a=a*(1-m[...,None])+np.array([222,128,84])*m[...,None];save(Image.fromarray(a.astype('uint8')),'eveT')
save(blur(grade(fit(A.photo('street15','道'),2200,1180,centering=(.5,.6)),SUN,(10,0,0),.7),4).convert('RGB'),'evR')
save(blur(grade(fit(A.photo('street1','道'),2200,1180),SUN,(8,0,0),.7),1.5).convert('RGB'),'evS')
save(blur(grade(fit(A.photo('park13','公園'),2200,1180),SUN,(8,0,0),.75),1.2).convert('RGB'),'evP')
save(blur(fit(A.photo('street15','道'),2200,1180,centering=(.5,.6)),4),'dayR')
save(blur(fit(A.photo('park13','公園'),2200,1180),1.2),'dayP')
save(grade(fit(A.photo('street12','アスファルト'),2200,900,centering=(.5,1)),(1.0,.82,.66),(6,0,0),.4).convert('RGB'),'road')
save(border(rz(clean(A.cut('crow8','カラス')),760)),'crow')
save(border(rz(clean(A.cut('birdf8','カモメ')),620)),'birdA')
save(border(rz(clean(A.cut('birdf3','カモメ')),620)),'birdB')
save(border(rz(clean(A.cut('leaf6','落ち葉')),360)),'leafY')
save(border(rz(clean(A.cut('leaf16','落ち葉')),360)),'leafO')
save(border(rz(clean(A.cut('soccer2','ボール')),420)),'ballR')
save(border(rz(clean(A.cut('soccer11','ボール')),420)),'ballY')
save(border(rz(clean(A.cut('cat8','ネコ')),700)),'catJ')
save(border(rz(clean(A.cut('pudding6','プリン')),620)),'pud')
save(border(rz(clean(A.cut('donut0','ドーナツ')),620)),'don')
q=rz(clean(A.cut('tv0','テレビ')),700);d=ImageDraw.Draw(q);d.rectangle((260,int(q.height*.915),480,int(q.height*.965)),fill=(38,42,46,255));save(border(q),'tvO')
save(border(rz(clean(A.cut('fountain3','ふんすい')),1000)),'fount')
save(border(rz(clean(A.cut('dogrun11','イヌ')),760)),'dogR')
save(fit(A.photo('splash7','あわ'),1600,1180),'bub')
A.credits('第6号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX　カレンダー・ランドセル・ろうそくの火は自分で描いたもの。
部屋・ラーメン・ケーキ・シロクマなど、前の号で使った写真の作者は `src/L01/素材.md`・`src/L03/素材.md`・`src/L04/素材.md` にある。
''')
