import sys;sys.path.insert(0,R+'/src/L02');import tunes as tu
m=M;b=B;s=lambda k:S[ID[k]];v=lambda k:M[f'v{ID[k]}'];e=lambda k:M[f'e{ID[k]}'];nx=lambda k:S[ID[k]+1]
def cut_(k,g=.42):paper(s(k)-.06,g)
def ding(at,f=1568,g=.12,p=0):q=tt(1.);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*5),g,p)
def tick(a,z,g=.1,d=1.):
    k=0
    while a+k*d<z:q=tt(.03);add(fx,a+k*d,nz(.03,1800,6000)*np.exp(-q*160),g*(1 if k%2 else .7),.3);k+=1
def wind(a,z,g=.3):d=z-a;q=tt(d);n=len(q);x=nz(d,120,900)*(.5+.5*np.sin(q*2.1))+nz(d,500,2400)*(.5+.5*np.sin(q*3.3+1))*.5;f=np.minimum(1,np.minimum(q/.6,(d-q)/.6));add(fx,a,np.stack([x*f,np.roll(x,4000)*f],1),g)
def train(a,z,g=.32):   # 走行音: 低いうなりと、つなぎ目
    d=z-a;q=tt(d);f=np.minimum(1,np.minimum(q/.4,(d-q)/.3));add(fx,a,nz(d,40,320)*f,g);add(fx,a,nz(d,900,3800)*f,g*.16)
    for k in range(int(d/.42)):
        for j in(0,.09):tap(a+k*.42+j,.13,90,.1)
def brake(at,d,g=.12):q=tt(d);f=2300-900*q/d;add(fx,at,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*q/d)*(.7+.3*np.sin(q*70)),g,.2)
def bell(at,n=2):
    for k in range(n):
        for j in range(9):q=tt(.2);add(fx,at+k*.55+j*.035,np.sin(2*np.pi*2500*q)*np.exp(-q*22)+.5*np.sin(2*np.pi*4100*q)*np.exp(-q*30),.07,-.1)
def crow(at,g=.16,p=0):   # カラス
    q=tt(.42);f=620-140*q/.42+30*np.sin(q*160);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR));add(fx,at,bp(x,500,2600)*np.sin(np.pi*q/.42)**.5,g,p)
def cock(at,g=.3):   # ニワトリ
    t0=at
    for d,a,z in((.16,700,900),(.12,900,1000),(.5,1000,1250),(.6,1250,700)):q=tt(d);f=np.linspace(a,z,len(q))+25*np.sin(q*45);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR));add(fx,t0,bp(x,600,3200)*np.sin(np.pi*q/d)**.4,g,.25);t0+=d+.03
def hoot(at,g=.22):
    for d0,d in((0,.25),(.4,.5)):q=tt(d);add(fx,at+d0,np.sin(2*np.pi*(330-30*q)*q)*np.sin(np.pi*q/d),g,-.3)
def pull(kv,mk,hitk,nm,lead=.6):   # せーので引く → ブレーキ
    a=v(kv);go=m[mk]+.4;hit=s(hitk)+.3;cues[mk+'go']=go;cues[mk+'hit']=hit;n=(hit-a+lead)*138/60;bgm(a-lead,music.heist(b+nm,n,(go-a+lead)*138/60),.68);creak(go,hit-go-.2,.35);brake(go+.1,hit-go-.3,.1);whoosh(go,1.2,.5);boom(go,.7);boom(hit,1.);return hit
thud=lambda at,g=1.:(boom(at,g),tap(at,g,120))
# 先出し
surf(0,s('ttl'),.15);bgm(.15,tu.halo(b+'a0',4),.95,cut=v('o4')-.1,fade=.6,fin=.8);crow(1.0,.1,-.4);crow(1.7,.08,-.4);cut_('ttl',.5);bgm(s('ttl')+.25,music.sting(b+'a1'),.95)
for d in(.25,.5,.75,1.25):tap(s('ttl')+d,.5)
# 1
cut_('a1',.5);tick(s('a1'),s('a4'),.07);bgm(s('a1')+.1,tu.lazy(b+'a2'),.75,cut=s('a2')+.25,fade=.04);paper(s('a2')+.3,.5);thud(s('a2')+.55,.35);boom(s('a3')+.02,.5);cut_('a3')
cut_('a4');ring(s('a4')+.1);ring(s('a4')+.92);tap(v('a4')-.12,.6,220,-.2);of=music.office(b+'a3');bgm(v('a4'),of,.55,cut=v('a6')-.05,fade=.08);cut_('a5');cut_('a6')
bgm(v('a8')-.2,music.stroll(b+'a4',4),.45,cut=s('a12')+.2,fade=.15);cut_('a8');pen(v('a8')+.2,.9);whoosh(v('a9'),1.4,.35);cut_('a12');whoosh(s('a12'),.6,.4,.4);tap(v('a12')-.1,.5)
h1=pull('a15','p1','b0','a5',.9)
# 2
bgm(h1,music.reveal(b+'b0'),.85,cut=v('b1')-.1,fade=.6);cut_('b0');bgm(v('b2')-.2,tu.lazy(b+'b1',12),.55,cut=v('b7')-.12,fade=.05);cut_('b3')
for k in range(3):q=tt(.9);add(fx,e('b3')+.7+k*1.1,nz(.9,60,420)*np.sin(np.pi*q/.9)**2,.3,-.1)   # 寝息
cut_('b4');cut_('b6')
for k in range(6):tap(e('b6')+.15+k*.26,.5,200+k*35,-.5+k*.2)
cut_('b7');pen(v('b8')-.6,.4);cut_('b8',.3);tick(e('b8')+.2,s('b9'),.12);bgm(v('b9'),of,.45,cut=m['b9b']-.05,fade=.05);boom(s('b12')+.02,.5);cut_('b12');cut_('b13')
add(fx,s('b13'),nz(e('b16')-s('b13')+1.5,1500,7000)*np.minimum(1,tt(e('b16')-s('b13')+1.5)*2),.10);cut_('b14');cut_('b15');cut_('b16')
q=tt(2.4);add(fx,e('b16')+.1,nz(2.4,60,1600)*np.exp(-q*1.2)*np.minimum(1,q*8),.8);boom(e('b16')+.1,.9);whoosh(e('b16')+.3,1.6,.7,.3);cut_('b17');ding(v('b17')+.9,2093,.1)
# 3
cut_('c1');h2=pull('c2','p2','c3','c0',.5);cut_('c3');bgm(h2+.2,tu.noon(b+'c1',8),.8,cut=v('c7')-.1,fade=.4);cut_('c6')
for k in range(6):q=tt(1.);add(fx,s('c5')+k*1.3,bp(np.sign(np.sin(2*np.pi*4100*q))*(np.sin(2*np.pi*38*q)>0),3000,6500)*np.sin(np.pi*q)**.6,.035,.4)   # 遠い虫の声
cut_('c7');cut_('c9');creak(s('c9')+.3,.5,.2);bgm(v('c10')-.2,of,.45,cut=v('c13')-.1,fade=.05);boom(s('c11')+.02,.4);cut_('c11');cut_('c12');cut_('c15')
bgm(s('c15')+.2,tu.evening(b+'c2',1,0),.8,cut=v('c17')-.05,fade=.05,fin=.6);crow(s('c15')+.7,.12,.4);crow(s('c15')+1.3,.1,.4);cut_('c17');boom(s('c17')+.02,.5);cut_('c18');pen(v('c19')+.3,1.);cut_('c20');boom(s('c20')+.05,.6)
# 4
cut_('d0');ch=tu.chase(b+'d0',s('d4')-s('d0')+1.);bgm(s('d0'),ch,.85,cut=v('d4')-.1,fade=.3);train(s('d0'),s('d5')+.6);whoosh(s('d0')+.1,1.,.6)
ek=[tu.eki(b+f'd{k}',k) for k in(1,3,5,-4)]
bgm(v('d4')-.75,ek[0],.6,cut=v('d5')-.1,fade=.5);brake(v('d4')+.6,1.6);cut_('d6');boom(s('d6')+.02,.4);c2=tu.chase(b+'dx',e('d6')+1.6-e('d6')+.6,2);bgm(e('d6')+.1,c2,.85,cut=v('d7')-.15,fade=.1);train(e('d6'),s('d7')+.3)
bgm(s('d7')-.1,ek[1],.6,cut=e('d8')+.1,fade=.1);brake(s('d7')+.1,.9);c3=tu.chase(b+'dy',2,4);bgm(e('d8')+.05,c3,.85,cut=s('d9')+.02,fade=.05);bgm(s('d9'),ek[2],.6,cut=e('d10')+.1,fade=.1);brake(s('d9')+.05,.8)
bgm(e('d10')+.05,tu.chase(b+'dz',3,5),.85,cut=v('d11')-.35,fade=.1);train(e('d10'),v('d11'));bgm(v('d11')-.5,ek[3],.65,cut=v('d12')+.1,fade=.5);brake(v('d11')+.5,1.7);cut_('d13',.3);surf(s('d13'),s('d14'),.35);cut_('d14');boom(s('d14')+.02,.5);cut_('d15')
h3=pull('d16','p3','e1','d9',.4);cut_('e1');bgm(h3+.2,tu.evening(b+'e0',1,0),.6,cut=v('e2')-.1,fade=.3,fin=.4);bell(e('e2')-.1,2);cut_('e3')
bgm(s('e3')-.1,tu.chase(b+'e1',v('e5')-s('e3')+.8,-3),.8,cut=v('e5')-.1,fade=.4)
for k in range(int((s('e11')-s('e3'))/.36)):tap(s('e3')+k*.36,.11,240+(k%2)*60,.1)   # ペダル
bell(s('e3')+1.2,1);bgm(v('e6'),of,.4,cut=v('e10')-.05,fade=.05);brake(e('e10')+.4,1.,.08);cut_('e11');thud(s('e11')+.5,.6);crow(s('e11')+.2,.1,-.4)
# 5
cut_('f1');bgm(v('f1')+1.,music.still(b+'f0'),.7,cut=s('f6')-.05,fade=.4,fin=.6);cut_('f3');pen(v('f3')+.2,1.4);cut_('f6')
a=v('f7');go=m['p4']+.4;hit=s('f8')+.5;cues['p4go']=go;cues['p4hit']=hit;bgm(v('f6')-.3,music.heist(b+'f1',(go-v('f6')+.3)*138/60,(go-v('f6')+.3)*138/60-1),.7,cut=go,fade=.05);bgm(go,tu.stopm(b+'f2'),1.05,cut=hit+1.2,fade=1.);creak(go,hit-go,.45);brake(go,hit-go,.16);boom(go,.9);boom(hit,1.3)
surf(hit+.6,s('g1'),.12);bgm(hit+1.6,tu.halo(b+'f3',8),1.0,cut=v('f12')-.15,fade=.4,fin=1.);bgm(v('f13')-.05,music.tag(b+'f4'),.9);cut_('f14');cues['done']=v('f14')-.55;thud(cues['done'],1.)
# 6
for k in range(2):ring(s('g1')+.05+k*.85)
for k in range(5):ring(s('g1')+.5+k*.35)
tap(v('g1')-.1,.6,220,-.2)
for k in('g2','g3','g4','g5','g6','g11'):cut_(k,.5);tap(s(k)+.06,.5,220)
cock(s('g2')+.12,.28);hoot(e('g4')+.05,.2);surf(s('g5'),nx('g5'),.3);bgm(v('g1'),music.office(b+'g0',12),.5,cut=v('g7')-.1,fade=.1);cut_('g7');cut_('g8');x=nz(3.,150,1800);q=tt(3.);add(fx,m['g8b']-.2,x*np.sin(np.pi*q/3.)**2,.3);bgm(v('g8')-.2,music.dread(b+'g1',v('g9')-v('g8')+.6),.8,cut=v('g9')-.05,fade=.2);cut_('g10');surf(s('g10')-.2,s('g11'),.16)
wind(s('g11'),s('g12'),.18);cut_('g12');bgm(v('g12')-.1,music.stroll(b+'g2',4,3),.4,cut=v('g13')-.03,fade=.05);cut_('g13')
# 7
cut_('h1');surf(s('h1'),s('h8'),.13);bgm(s('h1')+.1,tu.evening(b+'h0',1,0),.8,cut=v('h2')-.05,fade=.1,fin=.5)
for k in range(12):tap(e('h2')+.1+k*.21,.32+.02*k,95,.5-.05*k)
cut_('h3');boom(s('h3')+.02,.5);bgm(v('h4')-.1,music.stroll(b+'h1',4),.45,cut=v('h5')-.1,fade=.1);cut_('h4');cut_('h5')
for k in range(5):tap(v('h6')+.1+k*.18,.35,110)
boom(s('h7')+.02,.4);cut_('h7');cut_('h8');wind(v('h8')+.5,s('h9')+.8,.5);bgm(v('h8')+.3,tu.cold(b+'h2',s('h9')-v('h8')+.4),.9,cut=s('h9')+.5,fade=.6);cut_('h9',.3);surf(s('h9'),s('j1'),.12);bgm(s('h9')+.2,tu.evening(b+'h3',2,1),.72,cut=v('i3')-.1,fade=.5,fin=.8)
cut_('i2');ding(v('i3')+1.6,2093,.1);boom(m['i2b'],.2);bgm(e('i3')-.2,music.tag(b+'i0'),.7,cut=v('i4')-.05,fade=.1);cut_('j1');pen(s('j1')+.2,.9)
bgm(s('j1')+.05,tu.waltz(b+'j0',16),.95,cut=v('j4')-.05,fade=.1);cut_('j2',.35);pen(s('j2')+.1,.4);cut_('j3',.35);pen(s('j3')+.1,.3)
for k in range(11):at=e('j3')+.35+k*.4;paper(at,.3);pen(at+.1,.22);tap(at+.12,.2,180+k*15)
cues['pg']=e('j3')+.35;cut_('j4');boom(s('j4')-.12,.4);bgm(e('j4')-.3,music.tag(b+'j1'),.8)
# 8
cut_('k1');bgm(s('k1')+.1,music.stroll(b+'k0',4,2),.5,cut=v('k2')-.1,fade=.05);surf(s('k1')+.3,s('k7'),.13);bgm(e('k4')+.4,tu.halo(b+'k1',4),.9,cut=v('k7')-.1,fade=.8,fin=.8);crow(e('k4')+.9,.1,-.4);crow(e('k6')+.7,.1,.4)
cut_('k7');cut_('k8');bgm(v('k9')-.2,music.dread(b+'k2',v('k10')-v('k9')+.6),.9,cut=v('k10')-.1,fade=.2);cut_('k9');cut_('k10');cut_('k11');wind(e('k11')+.2,s('k12'),.1);cut_('k12');boom(s('k12')+.02,.7);cut_('k13');thud(m['stamp']-.3,1.2);cues['stampT']=m['stamp']-.3
cut_('k14',.4);pen(s('k14')+.6,2.4,.12);surf(s('k14'),s('fin'),.13);bgm(s('k14')+.3,tu.waltz(b+'k3',8),.7,cut=v('k15')-.1,fade=.6,fin=.5);cut_('k15');whoosh(e('k15')-.4,1.4,.5,.4);cut_('fin',.5);bgm(s('fin')+.1,tu.evening(b+'k4',1,1),1.0);surf(s('fin'),s('fin')+12.6,.13);crow(s('fin')+10.6,.14,.3);crow(s('fin')+11.3,.12,.3)
def dip(a,z,g):
    A,Z_=int((v(a)-.15)*SR),int((e(z)+.15)*SR);k=int(.15*SR);w=np.full(Z_-A,g);w[:k]=np.linspace(1,g,k);w[-k:]=np.linspace(g,1,k);bg[A:Z_]*=w[:,None]
for k in range(1,6):
    a=s(f'ec{k}');bgm(a+.1,tu.hold(b+f'h{k}x',k),.95,cut=nx(f'ec{k}')+.3,fade=.3);paper(a-.06,.5)
    for j in range(3):tap(a+.12+j*.2,.45,150+j*40,-.3)
    tap(a+.95,.4,120,.2)
