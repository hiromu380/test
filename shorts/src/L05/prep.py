"""第5号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L05/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L05')
def disc(q,w,h,sx=1.0,g=1.6):      # 銀河を、まわりが黒くとけた1枚にする（光として重ねる）
    q=fit(q,w,h);y,x=np.mgrid[0:h,0:w];r=np.hypot((x-w/2)/(w/2*sx),(y-h/2)/(h/2));m=np.clip((1.0-r)*g*1.6,0,1)[...,None];a=np.asarray(q).astype(float);a=np.clip(a-14,0,255)*m;return Image.fromarray(a.astype('uint8'))
save(disc(A.photo('galaxy4','天の川銀河の想像図'),1600,900),'galM',90)
save(disc(A.photo('galaxy13','銀河'),1100,820,.86,1.9),'galA',88)
save(disc(A.photo('galaxy22','銀河'),900,900),'galB',88)
save(disc(A.photo('galaxy2','銀河'),1100,560),'galC',88)
save(disc(A.photo('galaxy11','銀河'),900,900),'galD',88)
save(border(rz(clean(A.cut('telescope2','望遠鏡')),760)),'tele')
save(border(rz(clean(A.cut('antenna9','アンテナ')),900)),'dishA')
q=A.crop(A.photo('mars16','赤い砂漠'),(0,.22,1,1));save(grade(fit(q,2200,900,centering=(.5,.6)),(1.22,.82,.66),(8,0,0),.95).convert('RGB'),'marsG')
save(grade(fit(A.photo('mars4','赤い岩'),2200,1180,centering=(.5,1)),(1.2,.85,.7),(6,0,0),.95).convert('RGB'),'marsR')
save(border(rz(clean(A.cut('dino3','恐竜')),1300)),'trex')
save(border(rz(clean(A.cut('dino18','恐竜の顔')),900)),'trexF')
save(blur(fit(A.photo('fernforest5','シダの森'),2200,1180),1.5),'fern')
save(fit(A.photo('fernforest9','シダの森'),2200,1180),'fern2')
save(grade(fit(A.photo('cloudp5','雲'),1600,1180),(1,1,1),(0,0,0),.0).convert('RGB'),'cldT')
save(grade(fit(A.crop(A.photo('cloudp2','雲'),(0,.14,.9,1)),2200,1180),(1.12,.96,.76),(10,0,0),.7).convert('RGB'),'cldJ')
save(grade(fit(A.photo('cloudp9','雲'),2200,1180),(.8,1.0,1.35),(0,0,10),.8).convert('RGB'),'cldN')
save(grade(fit(A.photo('grey2','砂利'),2200,900),(.9,.92,1.0),(0,0,0),.05).convert('RGB'),'moonG')
A.credits('第5号','''
## そのほか
月：NASA's Scientific Visualization Studio　地球：NASA Blue Marble　楽器の音：FluidR3 GM　声：VOICEVOX
火星・木星・海王星・探査機は、紙の切り絵として自分で描いたもの。
部屋・天の川・星空・シロクマなど、前の号で使った写真の作者は `src/long/素材.md`・`src/L03/素材.md`・`src/L04/素材.md` にある。
''')
