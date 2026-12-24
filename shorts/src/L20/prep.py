"""第20号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L20/prep.py。写真を探す言葉は want.json"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
from scipy import ndimage as nd
A=Lib('L20')
def big(im,k=1):    # いちばん大きい かたまり（k番目）だけ
    a=np.asarray(im).copy();l,n=nd.label(a[...,3]>60);z=nd.sum(a[...,3]>60,l,range(1,n+1));o=np.argsort(-z);a[...,3]=np.where(nd.binary_dilation(l==1+o[k-1],iterations=1),a[...,3],0);q=Image.fromarray(a);return q.crop(q.getbbox())
def solid(im):      # 中の あなを うめる
    a=np.asarray(im).copy();f=nd.binary_fill_holes(nd.binary_closing(a[...,3]>60,iterations=6));w=(a[...,3]<200)&f;a[...,3]=np.where(f,255,a[...,3]);return a,w
kb=ImageEnhance.Brightness(big(A.cut('kab16','カブトムシ'))).enhance(1.25);save(border(rz(grade(kb,(1.16,1.0,.9),(10,4,0),1.15),720),8),'kabu')
save(border(rz(grade(kb,(.86,.9,1.02),(4,6,14),.55),720),8),'kabuB')
save(border(rz(ImageEnhance.Brightness(big(A.cut('kab10','カブトムシ'))).enhance(1.2),620),8),'kabuT')
# トンボ: 1枚の 羽を 4枚に
t=A.cut('tonb14','トンボ');w,h=t.size;body=t.crop((int(w*.30),0,w,h));body=big(body).rotate(-28,expand=True,resample=Image.BICUBIC);body=body.crop(body.getbbox());ws=big(t,2).rotate(-34,expand=True,resample=Image.BICUBIC);ws=ws.crop(ws.getbbox());print('body',body.size,'wing',ws.size)
save(border(rz(ImageEnhance.Brightness(body).enhance(1.15),300),9),'tonD');z=np.asarray(rz(ws,760)).copy();z[...,3]=(z[...,3]*.80).astype('uint8');save(Image.fromarray(z),'haneA')
g=big(A.cut('gold16','金魚'));save(border(rz(g,460),8),'kingyo')
save(border(rz(big(A.cut('semi2','セミ')),700),8),'semi')
save(border(rz(A.cut('mosq9','カ'),800),6),'kaA')
save(border(rz(big(A.cut('larv7','カブトムシのなかまの 幼虫')),520),8),'youT')
q=A.cut('appl1','りんご');w,h=q.size;q=np.asarray(q).copy();yy,xx=np.mgrid[0:h,0:w];q[...,3]=np.where((yy<h*(.62-.0))&(xx>w*.462+(yy-h*.28)*.22),0,q[...,3]);hf=big(Image.fromarray(q).crop((0,int(h*.28),int(w*.56),h)));save(border(rz(hf,420),8),'ringoH');x=np.asarray(rz(hf,420)).astype(float);x[...,:3]=x[...,:3]*np.array([.74,.56,.36])+np.array([6,0,0]);save(border(Image.fromarray(np.clip(x,0,255).astype('uint8')),8),'ringoB')
a,m=solid(A.cut('corn0','とうもろこし'));a[...,:3]=np.where(m[...,None],np.array([246,214,92],'uint8'),a[...,:3]);co=Image.fromarray(a).rotate(-22,expand=True,resample=Image.BICUBIC);co=co.crop(co.getbbox());cw,ch=co.size
def cob(im,mul=None,spots=0,seed=1):    # 両はしを 丸くした 1本の とうもろこし
    W_,H_=640,190;s=ImageOps.fit(im.crop((int(cw*.16),int(ch*.22),int(cw*.86),int(ch*.80))).convert('RGB'),(W_,H_),L);b=np.asarray(s).astype(float);X=np.linspace(-1,1,W_);hh=.5*H_*np.minimum(np.clip(1-np.abs((X+.12)/1.12)**3.2,0,1)**.55,np.clip(1-np.clip((-X-.80)/.2,0,1)**2,0,1)**.5*.94+.0);Y=np.abs(np.arange(H_)-H_/2)[:,None];al=(np.clip(hh[None]-Y,0,1)*255);sh_=1-.45*(Y/np.maximum(hh[None],1))**3;b=(b*1.32+np.array([14,4,-6]))*np.clip(sh_,0,1)[...,None]
    if spots:
        r=np.random.default_rng(seed);z=np.asarray(Image.fromarray((r.random((10,34))*255).astype('uint8')).resize((W_,H_),Image.BICUBIC)).astype(float)/255;b*=(1-spots*np.clip((z-.52)*4,0,1))[...,None]*np.array([1,.94,.82])
    if mul is not None:g=b.mean(-1,keepdims=True);b=g*np.array(mul)
    return Image.fromarray(np.dstack([np.clip(b,0,255),al]).astype('uint8'))
save(border(cob(co),8),'morokA');save(border(cob(co,spots=.78),8),'morokB');save(border(cob(co,(.30,.27,.27)),8),'morokC')
save(rz(big(A.cut('stum11','切りかぶ')),760),'kirikA')
p=A.photo('fores1','シダの森');save(blur(rz(grade(p.convert('RGBA'),(.98,1.02,.98),(6,8,10),.85).convert('RGB'),1900),1.2),'moriA',84)
A.credits('第20号','''
## そのほか
楽器の音：FluidR3 GM　声：VOICEVOX　地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio
大きいトンボ（1枚の羽を4枚にして 組み立てた）・酸素のボンベ・すもうの台・火・紙ひこうき・ゼリー・虫かごなどは自分で描いたもの。使い回し：空・部屋・町・動物など（作者は投稿文に入れる）。
''')
