"""第14号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L14/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L14')
if 'pick' in sys.argv:
    o=Image.new('RGB',(2000,1400),'#777')
    for i,(k,n) in enumerate((('pond7',0),('duckS14',1),('duckling6',1),('lizard13',1),('lizard20',1),('cheetah11',1),('dump0',1),('spring1',0),('lizard1',1),('duckS9',1),('lizard23',1))):
        im=A.photo(k,'') if not n else A.cut(k,'');print(k,im.size);im=im.convert('RGBA');im.thumbnail((490,440));o.paste(im,(i%4*500,i//4*460),im)
    o.save('build/L14/pick.jpg');sys.exit()
p=A.photo('pond7','池');w,h=p.size
J=p.crop((0,int(h*.06),w,int(h*.06)+int(w*13/22))).resize((2200,1300),L)
Mm=p.crop((0,int(h*.14),int(w*.62),int(h*.14)+int(w*.62*13/22))).resize((2200,1300),L)
save(blur(J,.6),'ikeJ');save(blur(Mm,1.6),'ikeM')
T=p.crop((int(w*.02),int(h*.56),int(w*.42),int(h*.82))).resize((2200,1000),L)
save(blur(T,2),'ikeT')
def fuyu(im):return grade(im,(1.0,1.04,1.1),(52,56,64),.28).convert('RGB')
def aki(im):return grade(im,(1.28,.98,.72),(12,2,-6),.95).convert('RGB')
save(fuyu(blur(J,.6)),'ikeW');save(fuyu(blur(Mm,1.6)),'ikeMW');save(aki(blur(J,.6)),'ikeA')
g=np.asarray(T.convert('L')).astype(float);g=(g-g.mean())/max(1,g.std())*7;save(Image.fromarray(np.stack([214+g,230+g,240+g],-1).clip(0,255).astype('uint8')),'koriT')
save(border(rz(grade(A.cut('duckS14','カモ（およぐ）'),(1.25,1.22,1.15),(16,14,12),.95),620)),'kamoS')
save(border(rz(A.cut('duckling6','カモ（立つ）'),420)),'kamoL')
a=A.cut('lizard13','トカゲ');a=a.crop((int(a.width*.115),0,a.width,int(a.height*.89)));save(border(rz(grade(clean(a),(1.2,1.2,1.1),(14,14,8),.95),760)),'tokage')
save(border(rz(A.cut('cheetah11','チーター'),640)),'chiS')
a=A.cut('dump0','ダンプ');d=ImageDraw.Draw(a);d.rectangle((484,226,572,254),fill=(238,238,232,255));d.polygon(((466,196),(552,204),(552,222),(466,216)),fill=(214,120,16,255));save(border(rz(a,900)),'dumpY')
save(blur(fit(A.photo('spring1','さくら'),2200,1300),.8),'sakR')
A.credits('第14号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX
橋・くつ・ペットボトル・アメンボ・片栗粉・氷・道具は自分で描いたもの。使い回し：ボール・草・月・雪・落ち葉・町など（作者は投稿文に入れる）。
''')
