"""第23号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L23/prep.py"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
from scipy import ndimage as nd
A=Lib('L23',[])
for k,i in dict(chi='a131b39e7ac80813',kame='e56e87babc887c21',roadF='36dd6edc436272aa',roadS='b71c7f54edd62911',umi='3117b2118198e955',asi='bff2146ceb62b67f',mame='0fa7c9a018d8b45a',oka='dab53da15f2018f8',fuusya='c61f166a5addf169',truck='607197e2f7bce3fb').items():A.sel[k]=[i]
bd=lambda im,b=8:border(im,b)
def big(im,n=1):
    a=np.asarray(im).copy();l,k=nd.label(a[...,3]>60);z=nd.sum(a[...,3]>60,l,range(1,k+1));o=np.argsort(-z)[:n]+1;a[...,3]=np.where(nd.binary_dilation(np.isin(l,o),iterations=1),a[...,3],0);q=Image.fromarray(a);return q.crop(q.getbbox())
W2=(2200,1180)
save(bd(rz(big(A.cut('chi0','チーター')),760)),'chiA')
save(bd(rz(big(A.cut('kame0','カメ')),560)),'kameL')
for n,k,t in(('roadF0','roadF','まっすぐな道'),('umi0','umiB','砂はま'),('mame0','mameB','畑'),('fuusya0','fuusB','風車のある畑'),('roadS0','roadS','道')):save(fit(A.photo(n,t),*W2),k,84)
save(fit(A.photo('asi0','足あと'),1000,1300),'asiP',84)
A.credits('第23号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX
くつ・おにぎり・旗・テント・音のわ・表彰台などは自分で描いたもの。使い回し：ネコ・カピバラ・ゾウ・新幹線・空・芝生・部屋など（作者は投稿文に入れる）。
''')
