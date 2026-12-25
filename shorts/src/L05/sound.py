import sys;sys.path.insert(0,R+'/src/L05');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.42:bgm(v(k)-.1,of,g,cut=to,fade=.08)
call=lambda k,n=3,g=.05:[slide(v(k)+.05+j*.5,.45,700+80*j,1500+80*j,g) for j in range(n)]      # 電波の声
fly=lambda k,g=.05:[ding(v(k)+.8+j*.28,1318+j*90,g) for j in range(4)]                          # 札が飛ぶ
jet=lambda a,z,g=.3:(rumble(a,z,g),whoosh(a,z-a,g*.8))
got=lambda k:(ding(v(k)-.06,1568,.07),boom(v(k)-.12,.16))
# 先出し
M_(tu.edge,.1,1.5,v('o3')-.1,v('o3')+1,fade=.5);call('o1',5,.06);hei('o2');cut_('o3','o4');boom(v('o3')-.05,.5);whoosh(s('o4'),1.2,.5);[tap(s('o4')+.2+q*.22,.2,700) for q in range(int((s('ttl')-s('o4')-.3)/.22))]
cut_('ttl');bgm(s('ttl')+.2,music.sting(b+'st'),.9,cut=s('a1')-.05,fade=.3);whoosh(s('ttl')+.3,2.6,.35)
for j in range(8):tap(s('ttl')+.36+j*.1,.55-.04*j,150+j*70,-.4+j*.12)
# 1 家
M_(tu.hide,s('a1')+.1,.6,v('a3')-.4,6,fade=.2);cut_('a1','a2');creak(s('a2')+.3,.3,.12);creak(v('a3')-.35,.45,.3);thud(v('a3')-.1,.3);cut_('a4');boom(v('a4')-.05,.7)
M_(tu.hide,s('a5')+.05,.7,e('a5')+.3,5,2,fade=.05)
for q in(v('a5'),m['a5b'],m['a5c']):whoosh(q-.1,.3,.3);ding(q-.02,1760,.07)
cut_('a5');tap(m['a5b']-.35,.6,300);tap(m['a5c']-.35,.6,300);cut_('a6');M_(tu.lonely,v('a6')-.2,.5,s('a7'),2);cut_('a7');ring(s('a7')+.1);ring(s('a7')+.95);tap(v('a7')-.12,.6,220,.2);off('a7',v('a8')-.05,.5)
cut_('a8');boom(v('a8')-.05,.6);cut_('a9');off('a9',v('a10')-.05);cut_('a10');boom(v('a10')-.05,.8);sparkle(v('a10')+.2,6,.05);cut_('a11');off('a11',v('a12')-.05);cut_('a12');boom(v('a12')-.05,.9)
cut_('a13');slide(s('a13')+.1,.5,900,200,.12);thud(s('a13')+.6,1.0);M_(tu.hide,v('a13')-.1,.42,v('a16')-.15,8);cut_('a14');pop(v('a14')+.3,300);cut_('a15');creak(s('a15')+.1,.3,.25);pop(s('a15')+.5)
cut_('a16');pop(v('a16')-.1,400);ding(v('a16')+.6,1568,.06);slide(m['a16b'],e('a16')-m['a16b'],500,900,.05);cut_('a17');M_(tu.hide,v('a17')-.1,.42,v('a18')-.1,3,2);cut_('a18')
M_(tu.blast,v('a18')-.1,.6,s('b0')-.02,s('b0')-v('a18')+.1);jet(m['p1'],s('b0'),.55);boom(m['p1'],.9)
# 2 月
jet(s('b0'),s('b0')+1.7,.25);thud(s('b0')+1.75,.9);M_(tu.moon,s('b0')+.4,.8,v('b1')-.1,4,fade=.5);cut_('b1');M_(tu.moon,v('b1')-.1,.42,v('b4')-.1,8,fade=.1);steps(v('b1'),e('b1'),.39,.25,140);cut_('b2');call('b2');cut_('b3')
[ding(s('b3')+.15+j*.26,1318+j*120,.06) for j in range(5)];thud(s('b3')+1.45,.6);cut_('b4');got('b4');cut_('b5');boom(v('b5')-.05,.6);cut_('b6');off('b6',v('b7')-.05);pen(m['b6b'],.6);cut_('b7');boom(v('b7')-.05,.6)
M_(tu.moon,s('b8')+.05,.8,v('b9')-.1,3,5);jet(s('b8')+.3,s('b8')+2.6,.2);cut_('b8','b9');call('b9',4)
cut_('b10');cut_('b11');off('b11',v('b12')-.05);[tap(v('b11')+.2+j*.45,.35,300) for j in range(3)];beep(v('b11')+1.1,330,.25,.08);cut_('b12');boom(v('b12')-.05,.7);sparkle(v('b12'),7,.06);bgm(v('b12')-.05,music.tag(b+'tg'),.6,cut=s('b13'),fade=.03)
cut_('b13');off('b13',v('b14')-.05,.35);cut_('b14');boom(v('b14')-.05,.8);cut_('b15');M_(tu.moon,v('b15')-.1,.42,v('b16')-.1,3);[ding(s('b15')+.1+j*.33,1200+j*80,.05) for j in range(7)];cut_('b16');got('b16');cut_('b17');boom(v('b17')-.05,.9)
# 3 火星
cut_('c0');jet(s('c0'),nx('c0'),.35);cut_('c1');boom(v('c1')-.05,.7);wind(s('c1'),v('c7')-.1,.05);M_(tu.mars,v('c1')-.1,.45,v('c4')-.1,10,fade=.05);cut_('c2');call('c2');cut_('c3');hei('c3');fly('c3');thud(v('c3')+.7,.5);cut_('c4');boom(v('c4')-.05,.7)
cut_('c5');[tap(s('c5')+.3+j*.5,.3,1100) for j in range(6)];M_(tu.blue,s('c5')+.6,1.0,v('c10')-.15,fade=1.2);cut_('c7');pop(m['c7b']-.1,300);slide(m['c7b'],1.6,400,1100,.05)
q=s('c9');[beep(q+.4+j*.4,900+80*(j%2),.07,.04) for j in range(6)];rumble(q+.2,q+2.6,.14);cut_('c10');boom(v('c10')-.05,.4);hei('c11');beep(v('c11')-.1,1200,.08,.05);cut_('c12');tap(s('c12')+.05,.8,1500);beep(s('c12')+.05,1800,.06,.08)
wind(s('c10'),s('c13'),.05);cut_('c13');slide(v('c13'),1.6,500,1200,.05);cut_('c14');M_(tu.hide,s('c14')+.05,.5,v('c15')-.05,3,4);got('c14');pop(s('c14')+.2);cut_('c15');boom(v('c15')-.05,.9)
# 4 木星
cut_('j0');M_(tu.jupiter,s('j0')+.05,.8,v('j1')-.1,5,fade=.3);jet(s('j0'),nx('j0'),.2);cut_('j1');boom(v('j1')-.05,1.);M_(tu.jupiter,v('j2')-.15,.42,v('j4')-.4,14);cut_('j2');hei('j2');[pop(v('j2')+1.2+j*.127,400+45*j,.12) for j in range(11)]
cut_('j3');jet(s('j3'),s('j3')+1.2,.2);puffs=[whoosh(s('j3')+.8,.8,.3)];cut_('j4');wind(s('j4'),v('j6')-.1,.10);hei('j5');cut_('j6');boom(v('j6')-.05,.8)
cut_('j7');off('j7',m['j7b']-.1);slide(m['j7b'],1.9,1300,220,.09);cut_('j8');wind(s('j8'),s('j9'),.22);M_(tu.fall,v('j8')-.1,.42,v('j9')-.1,2.6);cut_('j9');hei('j9');fly('j9');thud(v('j9')+.7,.5)
cut_('j10');wind(s('j10'),e('j11')+.3,.22);M_(tu.fall,v('j10')-.1,.42,v('j11')-.05,3);cut_('j11');thud(v('j11')-.1,.3);slide(e('j11'),1.3,300,1300,.10);cut_('j12');wind(s('j12'),v('j12')-.1,.10);tap(v('j12')-.1,.5,300);got('j12')
# 5 海王星
cut_('d0');M_(tu.nept,s('d0')+.1,.95,v('d1')-.1,3,fade=.4);jet(s('d0'),s('d0')+2.4,.15);cut_('d1');boom(v('d1')-.05,.6);cut_('d2');hei('d2');M_(tu.nept,v('d2')-.2,.45,v('d8')-.1,10,fade=.3);cut_('d3');pen(v('d4'),.6);hei('d4');cut_('d5','d6');call('d6');cut_('d7');hei('d7');fly('d7');thud(v('d7')+.7,.5);cut_('d8');boom(v('d8')-.05,.8)
cut_('d9');creak(s('d9')+.3,.3,.1);tap(s('d10'),.5,300);whoosh(s('d10')+.1,1.,.35);M_(tu.hide,s('d10')+1.1,.35,s('d11'),2);cut_('d11','d12');off('d12',v('d13')-.05,.38);slide(s('d12')+.2,e('d12')-s('d12'),400,900,.04);cut_('d13');boom(v('d13')-.05,.7)
cut_('d14');M_(tu.nept,v('d14')-.1,.45,v('d15')-.1,3,3);[(pop(v('d14')+.1+j*.6,380+90*j),ding(v('d14')+.12+j*.6,1175+130*j,.05)) for j in range(4)];cut_('d15')
q=s('d16');cut_('d16')
for j in range(2):add(fx,q+.4+j*1.5,nz(1.1,120,700)*np.sin(np.pi*tt(1.1)/1.1)**2,.5)
M_(tu.home,q+.05,.4,v('d17')-.05,1,-3);cut_('d17');boom(v('d17')-.05,.9);call('d17',2);cut_('d18');off('d18',nx('d18')-.1);thud(v('d18')+.7,.5)
# 6 いちばん遠い機械
cut_('e0');M_(tu.alone,s('e0')+.2,1.0,v('e3')-.1,v('e3')-s('e0'),fade=.6);cut_('e2');[beep(s('e2')+1.2+j*.7,1400,.09,.035) for j in range(3)];cut_('e3');boom(v('e3')-.05,.6);cut_('e4');M_(tu.hello,v('e4')-.15,.42,v('e5')-.05,9);hei('e4');pop(v('e4')+.15,420);pen(m['e4b'],1.5);pop(m['e4b']+.1,300);cut_('e4q');cut_('e4r');hei('e4r');slide(v('e4r')+.2,m['e4rb']-v('e4r')-.4,600,1300,.05);ding(m['e4rb']+.9,1568,.07);cut_('e5');boom(v('e5')-.05,.6);cut_('e5c');M_(tu.hello,v('e5c')-.15,.42,v('e5d')-.05,3);hei('e5c');pop(v('e5c')+1.0,300);cut_('e5d');call('e5d');cut_('e5e');hei('e5e');fly('e5e');thud(v('e5e')+.7,.5);cut_('e5f');boom(v('e5f')-.05,.7)
cut_('e6');M_(tu.hello,v('e6')-.15,.48,v('e7b')+.95,6,fade=.05);cut_('e7a');cut_('e7b');hei('e7b');[beep(v('e7b')-.4+j*.29,1400,.09,.05) for j in range(4)];thud(v('e7b')+1.0,.6);[beep(m['e7bb']+j*.29,1400,.09,.05) for j in range(7)];sparkle(m['e7bb']+.2,8,.05);M_(tu.hello,m['e7bb']-.05,.48,s('e7p')+1.,4,fade=.2);cut_('e7c');boom(v('e7c')-.05,.5);[pop(v('e6')+.5+j*.28,420+60*j,.12) for j in range(6)];cut_('e7');beep(e('e7')+.7,1400,.09,.05);beep(e('e7')+.95,1400,.09,.05)
cut_('e7p');M_(tu.alone,s('e7p')+.5,.7,s('e8'),s('e8')-s('e7p'),fade=.6);pen(v('e7p')+1.1,.6);pop(v('e7r'),400);cut_('e8','e9');off('e9',v('e10')-.05);hei('e9');pop(v('e9')+1.1,250);cut_('e10');boom(v('e10')-.05,.7);jet(e('e10')+.1,nx('e10')+.1,.5)
cut_('e11');hei('e11');pop(v('e11')+1.1,420);pen(m['e11_b'],1.4);M_(tu.suns,s('e11')+.3,.42,v('e14')-.1,28,fade=.3);cut_('e11a');cut_('e11b');hei('e11b');pop(v('e11b')+.5,300);pop(v('e11b')+1.0,420);pen(m['e11bb']+.1,.5);pop(m['e11bb']+1.0,500);cut_('e11c');cut_('e11p');boom(v('e11p')-.05,.7);hei('e11q');pen(v('e11q')+.1,.5);pen(m['e11qb'],.5);cut_('e13');hei('e13');fly('e13');thud(v('e13')+.7,.5);cut_('e14');slide(s('e14')+.1,.8,120,400,.14);boom(v('e14')-.05,1.)
# 7 黒い穴
cut_('k0');M_(tu.abyss,s('k0')+.05,1.1,v('k1')-.1,4,fade=.4);rumble(s('k0')+1.,v('k1'),.3);cut_('k1');boom(v('k1')-.05,.6);cut_('k2');whoosh(v('k2')-.2,.3,.4);thud(v('k2')-.1,.3);slide(m['k2b']+.1,1.4,900,90,.09);boom(m['k2b']+1.5,.6);M_(tu.cousin,v('k2')-.1,.55,v('k5')-.1,12,fade=.05);cut_('k3','k4');slide(v('k4')+.1,2.0,900,150,.06);cut_('k5');boom(v('k5')-.05,.8);steps(e('k5')+.1,s('k6')-.15,.12,.4,170)
q=s('k6');creak(q-.25,.25,.3);M_(tu.abyss,q-.1,1.0,s('k8'),s('k8')-q,fade=.1);hei('k7');[tap(s('k8')+.15+j*.24,.4,260) for j in range(5)];cut_('k9');hei('k9');M_(tu.cousin,v('k9')-.15,.45,nx('k10')-.05,5,fin=.6);[drip(v('k9')+.4+j*.7) for j in range(3)];cut_('k10');jet(s('k10')+.6,nx('k10'),.25)
# 8 銀河
cut_('f0');M_(tu.galaxy,s('f0')+.1,1.1,v('f2')-.15,fade=.3);rumble(s('f0')+.4,s('f0')+4.5,.3);M_(tu.whirl,v('f2')-.2,.5,v('f7')-.1,10,fade=.4);hei('f2');sparkle(m['f2b'],10,.04);cut_('f3');hei('f4');pen(v('f4'),.6);cut_('f5');whoosh(s('f5'),.9,.35);cut_('f6');hei('f6');tap(v('f6')+.2,.5,300);cut_('f7');boom(v('f7')-.05,.8);bgm(v('f7')-.05,music.tag(b+'t2'),.6,cut=nx('f7'),fade=.03);wind(v('f7'),nx('f7'),.06)
cut_('f8');jet(e('f8')+.15,nx('f8')+.1,.5);cut_('f9');creak(s('f9')+.4,.3,.1);tap(s('f10'),.5,300);whoosh(s('f10')+.2,2.,.4);q=s('f10')+2.3;M_(tu.dino,q,.85,v('f11')-.1,3,fade=.1);[thud(q+.35+j*.42,1.0) for j in range(4)];cut_('f11');boom(v('f11')-.05,1.)
cut_('f12');off('f12',v('f13')-.05);slide(s('f12')+.2,2.6,350,900,.04);cut_('f13');boom(v('f13')-.05,.7);cut_('f14');M_(tu.dino,s('f14')+.02,.45,s('f15')+.9,3)
def roar(at,d=1.5,g=.6):q=tt(d);f=95-35*q/d+9*np.sin(q*60);x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.6+nz(d,80,1400);add(fx,at,bp(x,70,1500)*np.minimum(1,q*9)*np.minimum(1,(d-q)*3),g)
[thud(s('f15')+j*.4,.9) for j in range(2)];roar(s('f15')+1.05,1.35,.55);cut_('f16');boom(v('f16')-.05,.9);cut_('f17');off('f17',nx('f17')-.05,.35)
# 9 はて
cut_('g0');M_(tu.hide,v('g0')-.1,.35,s('g1'),3,7);jet(s('g1'),s('g1')+4.2,.4);M_(tu.galaxy,s('g1')+.1,.8,v('g2')-.1,fade=.4);cut_('g2');boom(v('g2')-.05,1.);M_(tu.edge,e('g2')+.2,1.5,v('g6')-.1,v('g6')-e('g2'),fade=.6);tap(e('g4')+.05,.0001,300);[tap(v('g4')+.5+j*.18,.0001,300) for j in range(2)];cut_('g6');boom(v('g6')-.05,.7)
cut_('g7');off('g7',v('g8')-.1);hei('g7');pen(v('g7')+.2,1.4);pop(m['g7b']);cut_('g8','g9');hei('g9');pen(v('g9')-.4,1.);pop(v('g9')+.75,400);cut_('g10');boom(v('g10')-.05,1.);cut_('g11');off('g11',v('g12')-.1,.38);hei('g11');sparkle(v('g11')+.2,8,.04)
cut_('g12','g13');M_(tu.edge,v('g13')+.6,1.7,v('g17')-.2,v('g17')-v('g13'),fade=.8);call('g13',5,.06);cut_('g14');hei('g14');slide(m['g14b'],2.2,600,240,.05);cut_('g15');M_(tu.lonely,v('g17')-.2,1.1,v('g20')-.25,4,fade=.5);cut_('g20');boom(v('g20')-.05,.9)
# 10 家
cut_('h0');slide(s('h0')+.1,.55,1200,240,.10);thud(s('h0')+.7,1.);creak(s('h0')+1.5,.45,.25);tap(s('h0')+2.0,.7,250);cut_('h1');M_(tu.hide,v('h1')-.1,.42,v('h3')-.4,4);cut_('h2');creak(v('h3')-.3,.4,.3);thud(v('h3')-.1,.25);got('h3');M_(tu.home,e('h3')+.1,.7,s('h5')+.3,3,fade=.2)
cut_('h5');thud(m['stamp0'],.0001);cues['stampT']=e('h5')+.25;thud(e('h5')+.25,1.1)
cut_('h6');M_(tu.hide,v('h6')-.1,.45,v('h7')-.2,3);cut_('h7');[tap(e('h7')+.2+j*.42,.2,1100) for j in range(3)];slide(v('h8')-.1,.4,1500,700,.05);cut_('h9');boom(v('h9')-.05,.9)
M_(tu.home,s('fin')+.15,1.05,T-.3,7,0,fade=.5,fin=2.4);crickets(s('fin')+.2,T-.6,.010);sparkle(s('fin')+3.2,6,.03,2093)
eyecatch(8,lambda k:tu.hold(b+f'h{k}x',k))
