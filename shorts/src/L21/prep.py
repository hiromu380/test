"""第21号の写真を「紙の切り貼り」にする。build/venv/bin/python src/L21/prep.py"""
import sys;sys.path.insert(0,'src/long')
from cutlib import *
from scipy import ndimage as nd
A=Lib('L21');NA=M+'nasa/'
def big(im):
    a=np.asarray(im).copy();l,n=nd.label(a[...,3]>60);z=nd.sum(a[...,3]>60,l,range(1,n+1));a[...,3]=np.where(nd.binary_dilation(l==1+int(np.argmax(z)),iterations=1),a[...,3],0);q=Image.fromarray(a);return q.crop(q.getbbox())
om=np.asarray(rz(big(A.cut('omu2','オムライス')),760)).copy();h,w=om.shape[:2];yy,xx=np.mgrid[0:h,0:w];om[...,3]=np.where((np.abs((xx-w*.5)/(w*.49))**2.3+np.abs((yy-h*.60)/(h*.385))**2.3)<1,om[...,3],0);save(border(big(Image.fromarray(om)),8),'omu')
save(border(rz(big(A.cut('kuki6','クッキー')),420),8),'kuki')
rd=np.random.default_rng(21)
def noise(h,w,cy,cx):return np.asarray(Image.fromarray((rd.random((cy,cx))*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255-.5
def smap(im,y,x):return np.stack([nd.map_coordinates(im[...,k],[np.clip(y,0,im.shape[0]-1),x],order=1,mode='grid-wrap') for k in range(3)],-1)
# 球: 経度・緯度の地図を まるく はる。sq: つぶれ、limb: ふちの かげ
def ball(name,D,lon0,sq=1,sat=1.15,br=1.15,limb=.55,det=0,tilt=0):
    m=ImageEnhance.Color(Image.open(NA+name+'.jpg').convert('RGB')).enhance(sat);m=m.resize((D*2,D),L);m=np.asarray(m).astype(float)
    y,x=np.mgrid[0:D,0:D];X=(x-D/2)/(D/2);Y=(y-D/2)/(D/2)/sq;ct,st=np.cos(tilt),np.sin(tilt);X,Y=X*ct+Y*st,-X*st+Y*ct;r2=X*X+Y*Y;Z=np.sqrt(np.clip(1-r2,0,1));lat=np.arcsin(np.clip(Y,-1,1));lon=np.arctan2(X,Z)+lon0
    yy=(lat/np.pi+.5)*D;xx=(lon/(2*np.pi)%1)*2*D
    if det:n=noise(D,D,D//14,D//44)*det+noise(D,D,D//7,D//20)*det*.6;yy=yy+n*np.cos(lat)
    q=smap(m,yy,xx)*(1-limb+limb*np.clip(Z*1.25+.10*(-X-Y),0,1)**.65)[...,None]*br;al=np.clip((1-np.sqrt(r2))*D/2,0,1)*255
    return Image.fromarray(np.dstack([np.clip(q,0,255),al]).astype('uint8'))
G=2*np.pi*(122/600)+.0      # 大赤斑の 経度
jp=ball('Jupiter',1500,G-.15,.935,.58,1.42,.6,7,.05);save(border(jp,9),'jupD',88);save(border(rz(jp,420),7),'jupS')
save(border(ball('Jupiter',700,G+2.4,.935,.58,1.42,.6,4,.05),8),'jupB')
save(border(ball('Mars',900,2.2,1,1.05,1.3,.6),8),'marsD')
s=ball('Saturn',560,1.0,.90,.62,1.0,.6);save(border(s,7),'satD')
# 大赤斑と まわりの しま: 流れに そって 色を はこぶ
def flow(w,h,vort,steps=70,seed=3,pal=None,jets=1.0,ky=5.2):
    global rd;rd=np.random.default_rng(seed);y,x=np.mgrid[0:h,0:w].astype(float);py,px=y.copy(),x.copy()
    P=np.array(pal or [(226,205,172),(178,112,66),(238,224,198),(146,82,48),(214,176,128),(244,234,212),(190,128,80),(232,210,176)],float);n1,n2=noise(h,w,7,9),noise(h,w,16,26)
    ph=noise(h,w,30,40)
    cu=[(noise(h,w,cy,cx)*a) for cy,cx,a in((8,14,900),(18,32,300),(40,72,90))];psi=sum(cu);gy,gx=np.gradient(psi)
    for _ in range(steps):
        iy=np.clip(py,0,h-1).astype(int);ix=(px%w).astype(int)
        u=jets*4.2*np.sin(py/h*np.pi*ky)+gy[iy,ix]*1.0;v=-gx[iy,ix]*1.0
        for cx,cy,a,b_,s in vort:
            dx,dy=(px-cx)/a,(py-cy)/b_;r=np.sqrt(dx*dx+dy*dy);k=s*np.exp(-np.clip(r-1,0,9)**2*3.0)*np.minimum(1,r*1.6);fade_=np.exp(-r**2*.5);u=u*(1-fade_)-dy*k*6*(a/b_)**.5;v=v*(1-fade_)+dx*k*6*(b_/a)**.5
        px-=u;py-=v
    q=np.clip(py/h+n1[np.clip(py,0,h-1).astype(int),(px%w).astype(int)]*.03,0,.999)*(len(P)*1.0);i=q.astype(int)%len(P);f=(q%1)**2*(3-2*(q%1));c=P[i]*(1-f)[...,None]+P[(i+1)%len(P)]*f[...,None]
    t=n2[np.clip(py,0,h-1).astype(int),(px%w).astype(int)]+ph[np.clip(py,0,h-1).astype(int),(px%w).astype(int)]*.8;c=c*(1+.42*t)[...,None]
    for cx,cy,a,b_,s in vort:
        r=np.sqrt(((x-cx)/a)**2+((y-cy)/b_)**2);k=np.clip((1.02-r)*5,0,1)[...,None];sp=np.sin(np.arctan2((y-cy)/b_,(x-cx)/a)*1.0+r*13+ph*2.2)*.5+.5;red=np.array([188,74,40])*(.84+.34*sp)[...,None]*(1-.20*np.clip(1-r*1.4,0,1))[...,None]+np.array([22,14,8]);c=c*(1-k)+(.80*red+.20*c)*k
        ring=np.exp(-((r-1.10)/.055)**2)[...,None]*.45;c=c*(1-ring)+np.array([246,232,206])*ring
    return Image.fromarray(np.clip(c,0,255).astype('uint8'))
save(flow(2100,1180,[(1080,600,500,300,1)]),'akaS',84)
save(flow(2100,1180,[],60,8,ky=7),'simaJ',84)
jj=np.asarray(rz(ImageEnhance.Color(Image.open(M+'../../src/long/mat/cldT.webp').convert('RGB')).enhance(.2),2100).crop((0,0,2100,1180))).astype(float)
for n,m,a in(('kumoB',(1.02,.72,.42),(6,2,0)),('kumoC',(.72,.82,1.02),(14,18,26))):save(Image.fromarray(np.clip(jj*np.array(m)+np.array(a),0,255).astype('uint8')),n,82)
A.credits('第21号','''
## そのほか
木星・火星・土星の表面：NASA 3D Resources（著作権なし。球にはって、細かい模様を足した）　地球：NASA Blue Marble　月：NASA's Scientific Visualization Studio
楽器の音：FluidR3 GM　声：VOICEVOX
大赤斑の大きい絵・探査機・ダイヤ・はた・うちゅう服などは自分で描いたもの（計算で作った模様をふくむ）。使い回し：雲・砂・部屋・プリンなど（作者は投稿文に入れる）。
''')
