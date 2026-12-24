import sys,math
from PIL import Image,ImageDraw,ImageFilter
# おたまは 自分で描く
S=4;W,H=620*S,250*S;im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
def P(*a):return [(x*S,y*S) for x,y in a]
import math
def grad(box,mask,c0,c1,vert=True):
    g=Image.new('RGBA',(W,H));q=ImageDraw.Draw(g)
    for y in range(int(box[1]*S),int(box[3]*S)):
        u=(y/S-box[1])/(box[3]-box[1]);q.line((0,y,W,y),fill=tuple(int(a+(b-a)*u) for a,b in zip(c0,c1))+(255,))
    im.paste(g,(0,0),mask)
def M():m=Image.new('L',(W,H));return m,ImageDraw.Draw(m)
# 柄（右のはしが かぎ形）→ 皿は左。横から見た 深い皿
m,q=M();pts=[]
for i in range(121):
    u=i/120;x=150+u*400;y=78-26*math.sin(u*math.pi*.9);pts.append((x*S,y*S))
q.line(pts,fill=255,width=17*S,joint='curve')
for a in(pts[0],pts[-1]):q.ellipse((a[0]-8.5*S,a[1]-8.5*S,a[0]+8.5*S,a[1]+8.5*S),fill=255)
hk=[]
for i in range(41):
    a=-math.pi/2+i/40*math.pi*1.15;hk.append((( 552+34*math.cos(a))*S,(104+34*math.sin(a))*S))
q.line(hk,fill=255,width=15*S,joint='curve')
grad((0,40,0,150),m,(236,240,244),(140,150,160))
m,q=M();q.pieslice((20*S,-22*S,216*S,206*S),0,180,fill=255);q.rectangle((0,0,W,92*S),fill=0);q2=None
grad((0,90,0,208),m,(222,228,234),(110,120,132))
d=ImageDraw.Draw(im);d.ellipse((20*S,68*S,216*S,116*S),fill=(238,242,246,255));d.ellipse((32*S,75*S,204*S,111*S),fill=(126,136,148,255));d.ellipse((44*S,90*S,192*S,111*S),fill=(160,170,180,255))
d.arc((46*S,30*S,150*S,186*S),105,165,fill=(255,255,255,230),width=9*S)
im=im.resize((620,250),Image.LANCZOS)
pad=24;o=Image.new('RGBA',(620+2*pad,250+2*pad));o.paste(im,(pad,pad));a=o.split()[3].filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(1));b=Image.new('RGBA',o.size,(250,247,238,255));b.putalpha(a);b.alpha_composite(o);b=b.crop(b.getbbox());sys.path.insert(0,'src/long');import cutlib;cutlib.save(b,'otama');print(b.size)
