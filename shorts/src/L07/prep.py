"""第7号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L07/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L07')
save(fit(A.photo('surf2','浅い海の底'),2200,1180),'shal')
save(blur(fit(A.photo('under3','サンゴ'),2200,1180),1.5),'reef')
q=grade(fit(A.crop(A.photo('seafloor11','海の底の砂'),(.56,.02,1,.42)),2200,1000),(.62,.70,.86),(0,0,6),.35).convert('RGB');save(q,'botm')
q=grade(fit(A.photo('rock6','岩のかべ'),1400,1500),(.50,.58,.78),(0,0,0),.25).convert('RGB');save(q,'rockA')
q=grade(fit(A.crop(A.photo('rock2','岩のかべ'),(0,.16,1,.9)),1400,1500),(.46,.54,.74),(0,0,0),.25).convert('RGB');save(q,'rockB')
save(border(rz(clean(A.cut('turtle0','カメ')),900)),'turt')
save(border(rz(clean(A.cut('jelly9','クラゲ')),520)),'jel')
save(border(rz(clean(A.cut('shark1','サメ')),1000)),'shk')
save(fit(A.photo('pengw0','ペンギン'),1200,760),'penw')
save(border(rz(clean(A.cut('fish1','マンボウ')),620)),'mola')
q=rz(clean(A.cut('boat9','ボート')),1300);b=q.filter(ImageFilter.GaussianBlur(26));m=Image.new('L',q.size,0);ImageDraw.Draw(m).polygon([(185,250),(450,290),(440,352),(190,318)],fill=255);m=m.filter(ImageFilter.GaussianBlur(7));al=q.split()[3];q=Image.composite(b,q,m);q.putalpha(al);save(border(q),'boatR')
q=rz(clean(A.cut('icec10','ソフトクリーム')),420);save(border(q.crop((0,0,420,int(q.height*.80)))),'soft')
def fuchi(im):
    import numpy as np
    a=np.asarray(im.convert('RGB')).astype(float);h,w=a.shape[:2];Y,X=np.mgrid[0:h,0:w];r=np.hypot((X-w/2)/(w/2),(Y-h/2)/(h/2));return Image.fromarray((a*np.clip((1-r)/.3,0,1)[...,None]).astype('uint8'))
save(fuchi(fit(A.crop(A.photo('jelly0','光る生き物'),(.3,.2,.9,.85)),900,600)),'glo')
save(fit(A.photo('octo4','イカ'),1100,790).convert('RGB'),'ika')
save(fit(A.photo('fish11','魚のむれ'),2200,1180),'fishB')
save(fit(A.crop(A.photo('mount1','雪山の表面'),(0,.42,1,1)),1200,900),'snowT')
save(fit(A.photo('plastic11','ふくろの表面'),900,560),'plaT')
im=grade(fit(A.photo('smoke2','けむり'),700,700,centering=(.5,.2)),(.85,.85,.95),(0,0,0),.2)
import numpy as np
a=np.asarray(im.convert('RGBA')).astype(float);Y,X=np.mgrid[0:700,0:700];r=np.hypot(X-350,Y-350)/350;an=np.arctan2(Y-350,X-350);e=.88+.05*np.sin(an*5+.6)+.05*np.sin(an*8+2);a[...,3]=np.clip((e-r)/.05,0,1)*255;save(border(rz(Image.fromarray(a.astype('uint8')),420),6),'smk')
A.credits('第7号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX　500円玉・まるい船・マッコウクジラ・チョウチンアンコウ・海溝の魚・ヨコエビ・カップめん・レジぶくろは自分で描いたもの。
シロクマなど、前の号で使った写真の作者は `src/long/素材.md`・`src/L03/素材.md`・`src/L04/素材.md`・`src/L06/素材.md` にある。
''')
