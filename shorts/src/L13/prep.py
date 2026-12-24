"""第13号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L13/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
A=Lib('L13')
if 'pick' in sys.argv:
    n=['yard10','forest15','spag23','andes8','desert5','parcel8','bamboo7','bamboo2'];o=Image.new('RGB',(2000,1000))
    for i,k in enumerate(n):im=A.photo(k,'');print(k,im.size);im.thumbnail((490,490));o.paste(im,(i%4*500,i//4*500))
    o.save('build/L13/pick.jpg');sys.exit()
im=A.photo('yard10','にわと家');save(blur(fit(im,2200,1240),.8),'niwJ')
save(fit(A.photo('forest15','竹やぶ'),2200,1300),'takeF')
im=A.photo('spag23','めんの もよう');g=np.asarray(im.crop((0,260,768,1010)).convert('L')).astype(float);g=np.clip((g-60)/170,0,1)**.8;save(Image.fromarray(np.stack([170+85*g,150+100*g,112+128*g],-1).clip(0,255).astype('uint8')).resize((900,879),L),'menT')
save(blur(fit(A.photo('andes8','雪の山'),2200,1300),.8),'snwM')
save(blur(fit(A.photo('desert5','さばく'),2200,1300),.8),'sabE')
# 竹1本をまっすぐにして横に寝かせる
im=A.photo('bamboo7','流しそうめんの竹');W_,H_=im.size
q=im.transform((150,H_),Image.QUAD,(.365*W_,0,.492*W_,H_,.635*W_,H_,.523*W_,0),Image.BICUBIC).rotate(90,expand=True)
save(grade(q,(1.12,1.15,.95),(14,18,4),.95).convert('RGB').resize((1400,205),L),'takT')
im=A.photo('parcel8','ダンボール箱')
a=A.cut('parcel8','ダンボール箱');save(border(rz(a,700)),'hakoD')
A.credits('第13号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX
そうめん・はし・うつわ・流しそうめん機・町の人は自分で描いたもの。使い回し：ラクダ・海・富士山・地球など（作者は投稿文に入れる）。
''')
