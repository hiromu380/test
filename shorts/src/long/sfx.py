# 効果音の部品その2（第4号から共通。sound.py の頭で exec する）
m=M;b=B;s=lambda k:S[ID[k]];v=lambda k:M[f'v{ID[k]}'];e=lambda k:M[f'e{ID[k]}'];nx=lambda k:S[ID[k]+1]
def cut_(*ks,g=.36):
    for k in ks:paper(s(k)-.05,g)
def pop(at,f=520,g=.16,p=0):q=tt(.14);add(fx,at,np.sin(2*np.pi*(f*q+f*2.2*q*q))*np.exp(-q*22),g,p)      # 紙がとび出す
def ding(at,f=1568,g=.10):q=tt(1.);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*5),g)
def slide(at,d,a,z,g=.13):q=tt(d);f=a*(z/a)**(q/d);add(fx,at,(np.sin(2*np.pi*np.cumsum(f)/SR)+.25*np.sin(4*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*q/d)**.4*(1+.12*np.sin(q*42)),g)   # すべり笛
def wind(a,z,g=.3):d=z-a;q=tt(d);n=len(q);x=nz(d,120,900)*(.5+.5*np.sin(q*2.1))+nz(d,500,2400)*(.5+.5*np.sin(q*3.3+1))*.5;f=np.minimum(1,np.minimum(q/.5,(d-q)/.5));add(fx,a,np.stack([x*f,np.roll(x,4000)*f],1),g)
def plop(at,f=300,g=.4,p=0):q=tt(.22);add(fx,at,np.sin(2*np.pi*(f*q+f*3.2*q*q))*np.exp(-q*17),g,p)      # 水
def bark(at,g=.5,p=.1):
    q=tt(.2);f=430-900*(q-.05)**2*20-380*q;x=np.sign(np.sin(2*np.pi*np.cumsum(np.maximum(150,f))/SR))+.7*nz(.2,300,3000);add(fx,at,bp(x,320,2300)*np.minimum(1,q*90)*np.exp(-q*13),g,p)
def knock(at,g=.8):boom(at,g*.35);tap(at,g,190,.3);tap(at+.012,g*.6,310,.3)
def crunch(a,n,d=.2,g=.4,p=.2):   # もぐもぐ
    for k in range(n):q=tt(.09);add(fx,a+k*d,nz(.09,500,3600)*np.exp(-q*38)*(1+.6*np.sin(q*900)),g*(.8+.2*(k%2)),p)
def patter(a,z,g=.13,d=.075):   # アリの足音
    k=0;r=np.random.default_rng(5)
    while a+k*d<z:q=tt(.02);add(fx,a+k*d+r.random()*.02,nz(.02,1600,5200)*np.exp(-q*230),g*(.6+.4*r.random()),float(r.uniform(-.6,.6)));k+=1
def steps(a,z,d=.24,g=.3,f=150):
    k=0
    while a+k*d<z:tap(a+k*d,g,f+(k%2)*25,-.1);k+=1
def bubbles(a,z,g=.13):
    r=np.random.default_rng(8);x=a
    while x<z:plop(x,300+500*r.random(),g*(.5+.5*r.random()),float(r.uniform(-.5,.5)));x+=.07+.16*r.random()
def rumble(a,z,g=.4):d=z-a;q=tt(d);add(fx,a,nz(d,30,220)*np.minimum(1,np.minimum(q/.3,(d-q)/.3))*(.7+.3*np.sin(q*13)),g)
def scrib(a,z,d=.19,g=.8):
    x=a
    while x<z:pen(x,d*.9,);x+=d
def squeak(at,d=.12,f=6200,g=.05):q=tt(d);add(fx,at,np.sin(2*np.pi*(f*q+1800*np.sin(q*70)*.02))*np.sin(np.pi*q/d),g)
_boom=boom
def boom(at,g=1.):
    near=any(0<M.get(f'v{i}',-9)-at<.3 for i in range(len(S)));_boom(at,g*(.42 if near else .9))
hei=lambda *ks:[pop(v(k)-.1,430) for k in ks]
thud=lambda at,g=1.:(boom(at,g),tap(at,g,120))
def hum(a,z,g=.05,f=100):   # 電気の「ブーン」
    q=tt(z-a);x=sum(np.sin(2*np.pi*f*n*q+n)*w for n,w in((1,1),(2,.6),(3,.25),(5,.1)))*(1+.08*np.sin(q*7));add(fx,a,x*np.minimum(1,np.minimum(q/.3,(z-a-q)/.02)),g)
def drip(at,g=.3):plop(at,900,g*.6,.2);plop(at+.09,1300,g*.25,.3)
def moo(at,d=1.6,g=.5):q=tt(d);f=118+38*np.sin(np.pi*np.minimum(1,q/d*1.1))-20*q/d;x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))+.5*nz(d,90,400);add(fx,at,(bp(x,110,900)+.5*bp(x,900,1500))*np.sin(np.pi*q/d)**.35,g,.1)
def beep(at,f=1000,d=.1,g=.12):q=tt(d);add(fx,at,np.sin(2*np.pi*f*q)*np.minimum(1,np.minimum(q*200,(d-q)*200)),g)
def fire(a,z,g=.1):    # ろうそく・たき火のぱちぱち
    r=np.random.default_rng(4);x=a
    while x<z:q=tt(.03);add(fx,x,nz(.03,1500,8000)*np.exp(-q*160),g*(.3+.7*r.random()),float(r.uniform(-.5,.5)));x+=.05+.3*r.random()
def sparkle(at,n=6,g=.05,f=1568):
    for k in range(n):ding(at+k*.07,f*2**([0,4,7,12,16,19,24,28][k%8]/12),g)
def powerdown(at,d=1.2,g=.25):q=tt(d);f=420*(1-q/d)**2+28;p=np.cumsum(f)/SR;add(fx,at,(np.sin(2*np.pi*p)+.4*np.sin(4*np.pi*p)+.2*np.sign(np.sin(2*np.pi*p)))*(1-q/d)**.5,g)
def powerup(at,d=1.2,g=.2):q=tt(d);f=40+380*(q/d)**2;p=np.cumsum(f)/SR;add(fx,at,(np.sin(2*np.pi*p)+.4*np.sin(4*np.pi*p))*np.minimum(1,q*4)*np.minimum(1,(d-q)*8),g)
def eyecatch(n,h,to=.2):    # アイキャッチの紙と文字の音
    for k in range(1,n+1):
        if f'ec{k}' not in ID:continue
        a=s(f'ec{k}');bgm(a+.08,h(k),.95,cut=nx(f'ec{k}')+to,fade=.25);paper(a-.06,.5)
        for j in range(3):tap(a+.12+j*.2,.45,150+j*40,-.3)
        tap(a+.95,.4,120,.2)
