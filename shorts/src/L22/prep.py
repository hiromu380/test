"""第22号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L22/prep.py"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
from scipy import ndimage as nd
A=Lib('L22',[])
for k,i in dict(ran='4ddef408bf8494eb',tona='71c3c8eb28d9a144',tund='844784e2a7344b19',lup='52f06ef1143df4be',nan='45b82b457a673e3f',tuba='e3c6c216a083f39f',tonb='09eb3a64ff84690a',usi='2fa4d728947841cd',cho='4d3432fbc3383d33',ike='a1fb2184d465f341',hima='93b6e625952f21b0',ikeg='9a161cf742a9961b',oti='3e1e3b414dcd04a0').items():A.sel[k]=[i]
bd=lambda im,b=8:border(im,b)
def big(im,n=1):
    a=np.asarray(im).copy();l,k=nd.label(a[...,3]>60);z=nd.sum(a[...,3]>60,l,range(1,k+1));o=np.argsort(-z)[:n]+1;a[...,3]=np.where(nd.binary_dilation(np.isin(l,o),iterations=1),a[...,3],0);q=Image.fromarray(a);return q.crop(q.getbbox())
W2=(2200,1180)
save(bd(rz(big(A.cut('ran0','蚊が花粉をはこぶランのなかま',(.28,.0,.72,1))),420)),'ranA')
t=rz(big(A.cut('tona0','トナカイ',(.50,.28,.86,.80))),760);save(bd(t),'tona')
a=np.asarray(t).astype(float);h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w].astype(float)
save(fit(A.photo('tund0','北の原っぱ'),*W2,centering=(.5,.2)),'tundB',82)
save(fit(A.photo('lup0','アイスランドの花畑'),*W2),'lupB',84)
save(fit(A.photo('nan0','南極の海'),*W2),'nanB',84)
save(bd(rz(big(A.cut('tuba0','とんでいるツバメ')),620)),'tubaA')
save(bd(rz(big(A.cut('tonb0','トンボ')),620)),'tonbA')
save(fit(A.photo('usi0','牛と うんちの山'),*W2),'usiB',84)
save(bd(rz(big(A.cut('cho0','チョコの箱')),900)),'choA')
save(fit(A.photo('ike0','森の池'),*W2),'ikeF',84)
save(bd(rz(big(A.cut('hima0','ひまわり',(.30,.0,1,1))),620)),'himaA')
im=A.photo('ikeg0','いけがき');im=im.rotate(90,expand=True);save(fit(im,2100,760),'hedge',82)
save(fit(A.photo('oti0','落ち葉'),*W2),'otiB',82)
A.credits('第22号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX
ハンモック・ビン・カカオの花・ヌカカ・かや・チョコなどは自分で描いたもの。使い回し：蚊・扇風機・空・芝生・ペンギン・部屋など（作者は投稿文に入れる）。
''')
