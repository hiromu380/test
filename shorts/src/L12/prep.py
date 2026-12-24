"""第12号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L12/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L12')
if 'pick' in sys.argv:
    n=['donut6','donut11','donut3','catsit11','catsit4','desert5','toilet0','tent0'];o=Image.new('RGB',(2000,1000))
    for i,k in enumerate(n):im=A.photo(k,'');print(k,im.size);im.thumbnail((490,490));o.paste(im,(i%4*500,i//4*500))
    o.save('build/L12/pick.jpg');sys.exit()
d=rz(A.cut('donut3','ドーナツ',(.375,.33,.77,.70)),760);a=np.asarray(d).copy();h,w=a.shape[:2];Y,X=np.mgrid[:h,:w];r,b=a[...,0].astype(int),a[...,2].astype(int)
q=(((X/w-.525)/.24)**2+((Y/h-.45)/.21)**2<1)&((r-b<70)|(r<95));from scipy import ndimage as nd
q=nd.binary_closing(nd.binary_opening(q,iterations=3),iterations=12);a[...,3]=np.where(q,0,a[...,3]);save(border(Image.fromarray(a)),'donB')
save(border(rz(A.cut('catsit11','すわるネコ'),900)),'nekoS')
save(border(rz(A.cut('catsit4','ねているネコ'),1000)),'nekoZ')
save(border(rz(A.cut('toilet0','仮設トイレ',(.0,.33,.9,.97)),1000)),'toiB')
save(border(rz(clean(A.cut('tent0','テント')),800)),'tentB')
im=A.photo('desert5','広い地面');save(blur(im.crop((0,318,1024,768)).resize((2200,960),L),1),'plnG')
save(fit(A.photo('stadium11','球場'),1200,900),'stad')
A.credits('第12号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX
人・手・箱・地図・テントの前のあかりは自分で描いたもの。使い回し：空・星・富士山など（作者は投稿文に入れる）。
''')
