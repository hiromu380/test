# 水の上を走る トカゲ（バシリスク）。枝を消して、写真に入っていない しっぽを 描きたす
import sys;sys.path.insert(0,'src/long')
from cutlib import *
def basil(A):
    a=A.cut('basil0','トカゲ（バシリスク）');k=np.asarray(a).copy();m=Image.new('L',a.size,255);d=ImageDraw.Draw(m)
    d.polygon([(0,120),(428,120),(428,236),(400,262),(388,300),(376,336),(330,366),(318,400),(262,446),(196,484),(196,567),(0,567)],fill=0)
    k[...,3]=np.minimum(k[...,3],np.asarray(m.filter(ImageFilter.GaussianBlur(1))));a=Image.fromarray(k)
    for nm,run in(('tokage',0),('tokaR',1)):
        b=a.copy();q=ImageDraw.Draw(b)
        if run:q.polygon([(424,440),(484,432),(560,470),(560,567),(424,567)],fill=(0,0,0,0));q.polygon([(345,452),(430,440),(430,480),(345,480)],fill=(0,0,0,0))
        q.ellipse((352,434,424,464),fill=(94,112,58,255))
        W=1216;o=Image.new('RGBA',(W,640));t=Image.new('RGBA',(W*2,1280));e=ImageDraw.Draw(t)
        for i in range(260):       # しっぽ: 根もとから 細くなる
            u=i/259;x=760-u*700;y=440+60*u-90*u*u+18*np.sin(u*5);r=(1-u)**.8*32+3;c=(int(78+26*u),int(104+6*u),int(58+10*u),255) if (i//9)%4 else (56,76,46,255);e.ellipse(((x-r)*2,(y-r)*2,(x+r)*2,(y+r)*2),fill=c)
        o.alpha_composite(t.resize((W,640),L));o.alpha_composite(b,(380,0));x=grade(o,(1.35,1.32,1.2),(16,16,10),.95);x=x.crop(x.getbbox());save(border(rz(x,900)),nm)
