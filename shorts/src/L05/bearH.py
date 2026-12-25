# 手で 目を かくした シロクマ（写真の前足を 持ち上げる）。bear.webp から bearH.webp を 作る
import numpy as np,cv2
from PIL import Image
A=np.array(Image.open('src/long/mat/bear.webp').convert('RGBA')).astype(np.float32);H,W=A.shape[:2]
K=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
raw=cv2.erode((A[...,3]>128).astype(np.uint8),K(10));P=A[...,:3].copy()
gb=lambda m,s:cv2.GaussianBlur(m.astype(np.float32),(0,0),s)
def poly(p):m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],1);return m
# 1. 前足を 取った おなか：胸の毛を 折り返して 使う
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
d=np.maximum(yy-320,0);tri=np.abs(((d+100)%200)-100);sy=np.where(yy>320,320-tri,yy)
sx=365+(xx-365)*(1-.2*np.clip((yy-320)/70,0,1))
fur=cv2.remap(P,sx.astype(np.float32),sy.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
n2=cv2.remap(P,(365+(xx-365)*.6+14*np.sin(yy/23)).astype(np.float32),(262+(yy-420)*.55).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT);k=(np.exp(-((yy-421)/20)**2)+np.exp(-((yy-330)/9)**2)*.0)[...,None];fur=fur-gb(fur,22)+128;n2=n2-gb(n2,22)+128;fur=fur*(1-k)+n2*k;c0=np.zeros_like(fur)+np.array([206,203,190],np.float32);fur=fur-128+c0
low=0;fur=np.clip(fur,0,255)
belly=np.zeros((H,W),np.uint8);cv2.ellipse(belly,(366,392),(166,122),0,0,360,1,-1);belly|=poly([(226,240),(505,240),(518,310),(530,392),(202,392),(212,310)])
dist=cv2.distanceTransform(belly,cv2.DIST_L2,5);sh=np.clip(dist/46,0,1)**.6;sh=.66+.34*sh;sh=1-(1-sh)*np.clip((yy-330)/60,0,1)
top=np.clip((yy-262)/80,0,1);top=top*top*(3-2*top)            # 胸から おなかへ なめらかに
# 2. 右の 後ろ足：左の 後ろ足を 鏡うつし
M=np.float32([[-1,0,596],[0,1,0]])
leg=poly([(0,560),(0,440),(60,400),(120,330),(205,300),(205,470),(150,505),(130,560)])&raw
legR=cv2.warpAffine(leg,M,(W,H));legR[:395]=0;furR=cv2.warpAffine(P,M,(W,H))
haun=poly([(515,300),(596,300),(596,440),(515,440)])&raw
keep=raw.copy();keep[poly([(188,470),(596,440),(596,554),(188,554)])>0]=0;keep|=leg
out=P.copy();a=gb(legR,.8)[...,None];out=out*(1-a)+furR*.93*a
drop=gb(np.roll(belly,4,0),9)[...,None];out*=1-.38*drop*(yy[...,None]>330)
a=(gb(belly,1.6)*top)[...,None];out=out*(1-a)+fur*sh[...,None]*a
mask=((keep|legR|belly)>0).astype(np.uint8)
# 3. 前足を 目まで 持ち上げる（つめは 上。手の甲が こちら向き）
pw=poly([(437,360),(434,330),(434,305),(441,284),(456,270),(477,265),(497,270),(511,284),(517,305),(519,330),(519,400),(526,440),(533,478),(551,503),(549,517),(500,530),(462,524),(434,517),(438,492),(443,470),(437,400)])&raw
def arm(S,cx,cy,ang,flip):
    # 元の 手先(492,508) を (cx,cy) へ
    t=np.deg2rad(ang);f=-1 if flip else 1
    R=np.array([[np.cos(t),-np.sin(t)],[np.sin(t),np.cos(t)]])@np.array([[S*f,0],[0,S]])
    M=np.float32(np.c_[R,np.array([cx,cy])-R@np.array([492,508])])
    fade=1;m=gb(pw,1.0)*fade
    lo=gb(P*pw[...,None],16)/np.maximum(gb(pw,16),.02)[...,None];Q=np.clip((P-lo)*1.35+lo*.45+np.array([222,219,205],np.float32)*.55,0,255)
    return cv2.warpAffine(Q,M,(W,H),flags=cv2.INTER_AREA),cv2.warpAffine(m.astype(np.float32),M,(W,H))
for cx,cy,an,fl in((341,54,180+31,1),(402,54,180-31,0)):
    q,m=arm(.68,cx,cy,an,fl)
    rm=cv2.dilate((m>.35).astype(np.uint8),K(4));fd=1;s=gb(np.roll(rm,5,0),7)*fd;out*=(1-.62*s*(1-m))[...,None];r=(gb(rm,1)*fd)[...,None];out=out*(1-r)+np.array([250,247,238],np.float32)*r
    e=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5);q=np.clip(q*(.72+.2*np.clip(e/14,0,1))[...,None],0,255)
    out=out*(1-m[...,None])+q*m[...,None];mask|=((rm>0)).astype(np.uint8)
# 4. 白い ふち
o=cv2.dilate(mask,K(10));o=gb((gb(o,3)>.5),.8);i=gb(mask,.9)[...,None]
rgb=np.array([250,247,238],np.float32)*(1-i)+out*i
Image.fromarray(np.dstack([np.clip(rgb,0,255),o*255]).astype(np.uint8)).save('src/long/mat/bearH.webp',quality=94)
