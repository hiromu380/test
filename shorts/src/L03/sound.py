import sys;sys.path.insert(0,R+'/src/L03');sys.modules.pop('tunes',None);import tunes as tu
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
def shrink(k,mk,nm,deep=0):   # せーのっ → ダイヤルが回る → ちぢむ
    a=v(k);go=m[mk]+.08;z=nx(k);n=(go-a+.7)*138/60;bgm(a-.7,music.heist(b+nm,n,max(0,n-1.5)),.62,cut=go+.05,fade=.05)
    for j in range(7):tap(go+j*.035,.5,300+j*60,.2)
    boom(go,.9);slide(go+.25,min(1.3,z-go-.2),1500 if not deep else 1900,190 if not deep else 60,.17);whoosh(go+.2,1.1,.6)
    for j in range(10):ding(go+.35+j*.1,2600-j*170,.03)
_boom=boom
def boom(at,g=1.):
    near=any(0<M.get(f'v{i}',-9)-at<.3 for i in range(len(S)));_boom(at,g*(.42 if near else .9))
hei=lambda *ks:[pop(v(k)-.1,430) for k in ks]
thud=lambda at,g=1.:(boom(at,g),tap(at,g,120))
# 先出し
of=music.office(b+'of')
bgm(.1,tu.bug(b+'a0',v('o2')),1.0,cut=v('o2')-.1,fade=.15)
for k in range(5):thud(.35+k*.33,.45+.1*k)
hei('o2');ding(v('o2')+.25,1760,.08);bgm(e('o2')+.3,music.tag(b+'a1'),.6,cut=v('o3')-.1,fade=.1);cut_('o3','o4');whoosh(s('o4'),1.,.5);whoosh(s('o4')+1.1,1.,.35);bgm(s('o4')+.1,tu.tiny(b+'a2',4,-3),.6,cut=s('ttl')-.05,fade=.15)
cut_('ttl');bgm(s('ttl')+.2,music.sting(b+'a3'),.9,cut=s('a1')-.05,fade=.3)
for j in range(7):tap(s('ttl')+.36+j*.12,.55-.05*j,150+j*70,-.4+j*.13)
slide(s('ttl')+1.35,.7,1300,320,.10)
# 1 苦情
cut_('a1');bgm(s('a1')+.15,tu.sweet(b+'b0',8),.8,cut=v('a2')-.05,fade=.1,fin=.3);crunch(s('a1')+.35,4);crunch(e('a1')+.2,3);cut_('a2');boom(v('a2')+.75,.4)
cut_('a3');ring(s('a3')+.1);ring(s('a3')+.95);tap(v('a3')-.12,.6,220,.2);bgm(v('a3'),of,.5,cut=v('a4')-.05,fade=.06);cut_('a4','a5','a6','a7');thud(s('a6')+.02,.5);pop(v('a7')+.4);scrib(v('a7')+.6,v('a7')+1.5)
cut_('a8');slide(v('a8')+.4,max(.6,e('a8')-v('a8')-.4),900,360,.09);pen(e('a8'),.3);bgm(v('a8')-.2,music.dread(b+'b1',v('a9')-v('a8')+.3),.5,cut=v('a9')-.1,fade=.2);boom(v('a9')-.08,.7);cut_('a10')
bgm(v('a9')+.6,tu.tiny(b+'b2',12),.5,cut=v('a13')-.1,fade=.2);creak(s('a10')+.1,.6,.2);thud(s('a10')+.45,.35);cut_('a11');pop(v('a12'),260,.3);cut_('a13');scrib(v('a13')+.5,v('a13')+.9);cut_('a14')
shrink('a14','p1','b3')
# 2 10cm
bgm(s('b0')+.1,music.reveal(b+'c0'),.6,cut=v('b2')-.1,fade=.4);cut_('b2');hei('b2');scrib(v('b2')+.5,v('b2')+1.);pop(v('b2')+1.)
bgm(v('b3')-.15,tu.sweet(b+'c1',16,2),.72,cut=v('b7')-.1,fade=.4,fin=.4);steps(e('b3')-.05,e('b3')+.45,.13,.4);crunch(e('b3')+.5,8,.2,.5,.3)
cut_('b4');q=tt(.5);thud(v('b4')+.6,.35)
for k in range(2):q=tt(.8);add(fx,e('b4')+.35+k*.75,nz(.8,60,420)*np.sin(np.pi*q/.8)**2,.3,.1)
cut_('b5');creak(s('b5')+.1,.6,.3);ding(v('b5')+.35,2350,.06);hei('b6');cut_('b7');thud(s('b7')+.15,.4)
cut_('b8');wind(v('b8')-.3,s('b9')+.2,.14);cut_('b9');bgm(v('b9')-.1,of,.42,cut=v('b10')-.05,fade=.05);pop(m['b9b']+.2);pop(m['b9b']+1.4,300)
cut_('b10','b11');pop(v('b11')+.8,250);bgm(v('b11')-.1,music.stroll(b+'c3',4),.4,cut=v('b12')-.1,fade=.1);cut_('b12');boom(v('b12')-.05,.6)
bgm(s('b13'),tu.sweet(b+'c4',4,4),.75,cut=s('b14')-.02,fade=.2);bgm(s('b14'),tu.sweet(b+'c5',4,0),.6,cut=s('b15')-.02,fade=.2);bgm(s('b15'),tu.sad(b+'c6'),.7,cut=v('b16')-.05,fade=.2)
for k,n,d in(('b13',7,.16),('b14',4,.32),('b15',2,.6)):cut_(k);crunch(s(k)+.15,n,d,.45)
whoosh(v('b16')-.05,.6,.4);thud(v('b16')+.5,.4);cut_('b17');boom(s('b17'),.5);cut_('b18');bgm(v('b18')+.8,tu.tiny(b+'c7',4,2),.55,cut=v('b19')-.1,fade=.15);hei('b19');cut_('b20','b21')
shrink('b21','p2','c8')
# 3 1cm
bgm(s('c0')+.1,tu.mount(b+'d0'),.7,cut=s('c1')+.0,fade=.5)
for k in range(7):squeak(s('c1')+.15+k*.27,.13);squeak(s('c3')+.1+k*.24,.12,6800,.06)
cut_('c2','c3','c4','c5');bgm(v('c5')-.2,tu.tiny(b+'d1',8,5),.42,cut=v('c6')-.1,fade=.1);cut_('c6');bgm(v('c6')-.1,music.stroll(b+'d2',4),.4,cut=s('c7')-.05,fade=.1);pen(v('c6')+.2,.7);pen(v('c6')+1.,.6);slide(m['c6b']+.3,.9,500,2600,.05)
cut_('c7')
for t0,n in((.15,1),(.95,2)):
    for k in range(n):bark(s('c7')+t0+k*.24)
bgm(v('c8')-.1,tu.tiny(b+'d3',8,0),.42,cut=v('c10')-.15,fade=.05);cut_('c9');whoosh(v('c9')+.8,.8,.35);tap(e('c9')+.05,.7,240);boom(v('c10')-.08,.9);cut_('c10','c11')
cut_('c12');bgm(s('c12')+.05,tu.sweet(b+'d4',8,5),.7,cut=v('c14')-.1,fade=.05);hei('c13');pen(v('c13')+.4,.5);pop(v('c13')+.8);pop(v('c13')+1.05)
wind(v('c14')+.2,s('c16')+.2,.26);cut_('c14','c15');slide(v('c15')+1.,max(.8,e('c15')-v('c15')-.9),700,240,.05)
cut_('c16');steps(s('c16'),s('c16')+.8,.12,.35);crunch(s('c16')+.8,14,.17,.5);bgm(s('c16'),tu.gust(b+'d5',nx('c16')-s('c16')),.42,cut=nx('c16')-.2,fade=.2);thud(nx('c16')-.32,.5)
bgm(s('c17')+.2,tu.cozy(b+'d6',12),.9,cut=v('c20')+.3,fade=.8,fin=.8);cut_('c18');hei('c18');paper(m['c18b'],.4);cut_('c19');steps(v('c19')+1.35,m['c19b'],.12,.3);plop(v('c19')+.85,200,.4);
for k in range(int((e('c19')+.2-m['c19b'])/.52)):plop(m['c19b']+.1+k*.52,170,.3)
bgm(v('c21')-.1,of,.4,cut=v('c22')-.1,fade=.1);cut_('c20','c21');hei('c21');pen(v('c21')+.1,.5);paper(m['c21b'],.4);pop(m['c21b']+1.2);cut_('c22');hei('c23')
cut_('c24')
for q in(.2,.45,1.0,1.25):knock(s('c24')+q)
bgm(s('c25')-.1,tu.bug(b+'d7',e('c27')-s('c25')),1.0,cut=e('c27')+.1,fade=.3);cut_('c26');cut_('c27');patter(s('c26')+.3,s('c28'),.10,.11);hei('c28');boom(v('c29')-.05,1.);cut_('c29')
rumble(s('c30')-.2,v('c35')-.2,.34);creak(s('c30')+.1,1.,.2);patter(s('c31'),s('c34'),.16);cut_('c31');bgm(s('c31')-.05,tu.march(b+'d8',8),.68,cut=v('c34')-.1,fade=.1);hei('c31','c33');cut_('c34');whoosh(s('c34'),.5,.6);boom(s('c34')+.3,.7);cut_('c35','c36')
shrink('c36','p3','d9')
# 4 1mm
bgm(s('d0')+.1,tu.bug(b+'e0',v('d2')-s('d0')),.8,cut=v('d2')-.1,fade=.3);patter(s('d0'),s('d3'),.2,.06);rumble(s('d0'),s('d2'),.3)
for k in range(8):thud(s('d0')+.2+k*.42,.25)
cut_('d2');hei('d2');pop(v('d2')+.5);cut_('d3');bgm(s('d3')+.1,tu.tiny(b+'e1',4,-5),.4,cut=v('d4')-.1,fade=.1);creak(v('d4'),.4,.2);slide(v('d4')+.2,.7,900,500,.08)
bgm(v('d5')-.05,tu.down(b+'e2',e('d7')+.25-v('d5')),.72,cut=e('d7')+.3,fade=.05);wind(v('d5')-.2,e('d7')+.4,.45);cut_('d5');hei('d6');pop(v('d6')+.3)
bgm(e('d7')+.6,tu.drift(b+'e3',4,-2),.7,cut=v('d11')-.1,fade=.3);wind(e('d7')+.4,s('d11'),.10);hei('d9');cut_('d11');hei('d11');bgm(v('d11')-.05,music.stroll(b+'e4',4),.4,cut=s('d12')-.05,fade=.1);steps(m['d11b'],e('d11')+.6,.44,.25)
tap(s('d12')+.75,.7,170);plop(s('d12')+.75,150,.3);bgm(v('d13')-.05,music.tag(b+'e5'),.6);cut_('d14');bgm(v('d14')+1.6,tu.sweet(b+'e6',8,0),.6,cut=v('d16')-.1,fade=.2);steps(e('d14')+.2,nx('d14'),.15,.25);cut_('d15');plop(s('d15')+.1,140,.5)
bgm(v('d16')-.1,of,.38,cut=v('d17')-.2,fade=.1);hei('d16');plop(v('d16')+1.5,190,.6);pop(m['d16b']);cut_('d17');plop(e('d17')-.05,520,.4);plop(e('d17')+.38,130,.9);whoosh(e('d17')+.3,.5,.5);bubbles(e('d17')+.6,s('d19'),.2);bgm(e('d17')+.75,tu.down(b+'e7',v('d19')-e('d17')-.8),.55,cut=v('d19')-.1,fade=.1)
cut_('d19');hei('d19');creak(v('d19')+.6,.5,.2);thud(v('d19')+1.1,.35);cut_('d20');bubbles(s('d20'),e('d21')+.5,.2);cut_('d21');paper(v('d21')+.2,.6);whoosh(v('d21')+.2,.8,.4)
q=tt(2.2);add(fx,e('d21')+.5,nz(2.2,300,2600)*np.sin(np.pi*q/2.2)**1.5*(1+.4*np.sin(q*30)),.22);slide(e('d21')+.6,1.9,260,900,.05)
for k in range(6):plop(s('d22')+.2+k*.33,900+60*k,.10)
cut_('d23');cut_('d24',g=.45);bgm(s('d24')+.05,tu.march(b+'e8',4,-2),.4,cut=v('d25')-.05,fade=.1);hei('d24');bgm(v('d25'),tu.march(b+'e9',4,3),.66,cut=v('d26')-.1,fade=.1);steps(e('d25')-.6,s('d26')+1.4,.09,.24,260);hei('d26');cut_('d27');pop(v('d27')+.1,500);cut_('d29','d30')
shrink('d30','p4','e10')
# 5 0.1mm
bgm(s('e0')+.1,tu.drift(b+'f0',8),1.0,cut=v('e3')-.05,fade=.1);wind(s('e0'),s('e3'),.08);hei('e2');pop(v('e2')+.9)
bgm(v('e3')-.05,tu.drift(b+'f1',4,5),.7,cut=v('e4')+.6,fade=.4);bgm(v('e3'),tu.sweet(b+'f2',4,7),.5,cut=v('e4')-.1,fade=.3);wind(v('e3')-.2,s('e6')+.3,.26);whoosh(e('e4')+.1,1.2,.6);boom(v('e5')-.05,.4)
bgm(v('e6')-.1,of,.38,cut=v('e7')-.3,fade=.1);creak(s('e6')+.2,.7,.12);whoosh(s('e7'),.7,.6);thud(v('e7')+.05,.4);hei('e8');bgm(v('e8')-.1,tu.drift(b+'f3',4,-3),.7,cut=v('e11')-.1,fade=.1);hei('e10');pop(v('e10')+.1);boom(v('e11')-.05,.7);cut_('e11','e12');hei('e12');tap(e('e12')+.42,.6,520)
cut_('e13');wind(v('e13')+.2,s('e14')+2.4,.65);bgm(v('e13')+.2,tu.gust(b+'f4',s('e14')+1.8-v('e13')-.2),.75,cut=s('e14')+1.9,fade=.5);slide(s('e14')+.2,1.5,700,2200,.07)
bgm(s('e14')+2.,tu.drift(b+'f5',4,0),.6,cut=v('e16')-.1,fade=.4);tap(nx('e14')-.15,.4,170);hei('e16');bgm(v('e16')+.35,tu.mount(b+'f6'),.62,cut=v('e19')-.1,fade=.8);boom(v('e17')-.05,.8);hei('e18');pop(v('e18')+.9,300,.3)
cut_('e19');bgm(v('e19')-.1,tu.tiny(b+'f7',4,2),.35,cut=v('e20')-.1,fade=.05);boom(v('e19')+1.,.3);hei('e20');cut_('e21');boom(v('e21')-.05,.7);cut_('e22')
shrink('e22','p5','f8',1)
# 6 0.001mm
boom(s('f0')+.02,1.2);pop(s('f0')+1.3,700,.08);hei('f2');slide(v('f2')+.2,1.,300,420,.05);scrib(v('f2')+1.,v('f2')+1.4);boom(v('f3')-.05,.4)
bgm(v('f4')-.1,tu.micro(b+'g0',4),.45,cut=e('f4')-.2,fade=.2);scrib(e('f4')-.2,e('f4')+1.8,.13);bgm(e('f4')+.1,tu.micro(b+'g1',16),.72,cut=v('f9')-.1,fade=.2);pop(e('f4')+1.6)
hei('f6');pop(v('f6')+.4)
r=np.random.default_rng(4);x=s('f7')
while x<s('f9'):tap(x,.16+.1*r.random(),500+400*r.random(),float(r.uniform(-.7,.7)));x+=.09+.08*r.random()
bgm(v('f9')-.1,tu.sweet(b+'g2',4,7),.6,cut=v('f10')-.1,fade=.1);cut_('f10');bgm(v('f10')-.1,tu.tiny(b+'g3',8,4),.5,cut=v('f11')-.1,fade=.1);steps(v('f10')+.2,e('f10')+.1,.13,.2,240);ding(e('f10')+.1,2093,.1)
boom(v('f11')-.05,.6);crunch(e('f11')+.1,7,.18,.5);bgm(v('f12')-.35,tu.sad(b+'g4'),.8);cut_('f13');hei('f13');pop(v('f13')+1.8,280,.3)
for k in range(3):tap(m['f13b']+.2+k*.63,.5,140)
cut_('f14');boom(v('f14')+1.4,.9);bgm(v('f15')-.05,tu.down(b+'g5',v('f16')-v('f15')),.5,cut=v('f16')-.1,fade=.05);pop(v('f16')-.05);cut_('f18');creak(s('f18')+.1,.85,.2)
for k in range(7):tap(s('f18')+.12+k*.12,.3,700+k*40)
thud(s('f18')+.95,.6);slide(e('f18')+.1,.9,300,1700,.14);boom(e('f18')+.1,.7)
# 7 アリの巣
thud(s('g0')+.55,.6);slide(s('g0')+.6,.8,240,520,.06)
for k in range(5):plop(s('g0')+.9+k*.8,1100,.06,.5)
patter(s('g0')+1.2,s('g3'),.05,.16);hei('g2');cut_('g3');boom(v('g3')-.05,.7);cut_('g4');bgm(s('g4')+.05,tu.march(b+'h0',12,0),.6,cut=v('g9')-.25,fade=.6);hei('g4');patter(s('g4'),v('g9')-.3,.13);pop(v('g5b')+.1);pop(v('g6')+.1);pop(s('g7')+.2);steps(e('g8'),e('g8')+1.,.3,.25)
whoosh(s('g9'),.4,.3);thud(s('g9')+.35,.3);creak(v('g9')+.8,.6,.12);crunch(e('g10')+.3,8,.19,.42,0);bgm(v('g11')-.05,tu.sweet(b+'h1',8,5),.9,cut=s('g13')-.1,fade=.4);cut_('g11','g12')
bgm(s('g13')+.05,tu.dream(b+'h2',6),1.15,cut=v('g14')-.05,fade=.4,fin=.3);cut_('g14','g15');boom(v('g15')-.05,.8);rumble(s('g15'),e('g15'),.2);cut_('g16');bgm(s('g16'),tu.march(b+'h3',4,0),.55,cut=nx('g16')-.05,fade=.5);steps(s('g16'),nx('g16'),.26,.2);patter(s('g16'),nx('g16'),.1)
# 8 もとの大きさ
slide(s('h1')+.45,1.1,180,1500,.15);thud(s('h1')+1.5,.9);surf(s('h1'),s('h3'),.10);bgm(v('h1')-.05,music.tag(b+'i0'),.6)
q=tt(1.);add(fx,e('h1')+1.15,lp(np.sign(np.sin(2*np.pi*(70*q+8*np.sin(q*22)))),420)*np.sin(np.pi*q)*(.6+.4*np.sin(q*36)),.45)   # おなかの音
cut_('h3');bgm(v('h3')-.1,of,.42,cut=v('h4')-.4,fade=.1);[tap(v('h3')+1.05+k*.09,.5,900+k*60) for k in range(8)];ding(v('h3')+1.95,2637,.09);cut_('h4');bgm(v('h4')-.2,music.dread(b+'i1',m['h4b']-v('h4')+.2),.6,cut=m['h4b']-.05,fade=.1);boom(m['h4b']-.08,.8);cut_('h5')
thud(m['stamp']-.62,1.1);cues['stampT']=m['stamp']-.62;bgm(e('h5')+.1,music.tag(b+'i2'),.8)
# 9 次の日
cut_('i1');bgm(s('i1')+.1,tu.dream(b+'j0',8),1.05,cut=v('i2')-.1,fade=.3,fin=.3);surf(s('i1'),s('fin'),.10);tap(s('i1')+2.6,.4,130)
cut_('i2');patter(s('i2'),s('fin')+11.,.10);boom(v('i2')-.05,.8);bgm(v('i2')+.0,tu.feast(b+'j1',8),.62,cut=s('fin')+.2,fade=.25);cut_('fin');bgm(s('fin')+.05,tu.feast(b+'j2',10),.95,cut=s('fin')+9.2,fade=.9);surf(s('fin'),s('fin')+11.8,.10);ding(s('fin')+9.4,1568,.08);ding(s('fin')+9.6,2093,.08)
for k in range(1,6):
    a=s(f'ec{k}');bgm(a+.08,tu.hold(b+f'h{k}x',k),.95,cut=nx(f'ec{k}')+.2,fade=.25);paper(a-.06,.5)
    for j in range(3):tap(a+.12+j*.2,.45,150+j*40,-.3)
    tap(a+.95,.4,120,.2)
