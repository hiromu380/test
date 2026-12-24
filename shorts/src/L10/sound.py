import sys;sys.path.insert(0,R+'/src/L10');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.38:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.8)
def kn(*ks):
    for k in ks:hei(k)
def pan(at,g=.5):   # 風船がわれる「パンッ」
    q=tt(.16);add(fx,at,nz(.16,500,9000)*np.exp(-q*46),g);thud(at,g*.6)
def pans(a,z,n,g=.3):
    r=np.random.default_rng(int(a*100));[pan(a+(z-a)*(i/n)**.8+r.random()*.05,g*(.6+.5*r.random())) for i in range(n)]
def kyu(at,g=.08,f=900,d=.22):squeak(at,d,f,g)   # ゴムがこすれる
def gas(at,d=.7,g=.14):   # ヘリウム「シューッ」
    q=tt(d);add(fx,at,nz(d,2500,9500)*np.minimum(1,q*20)*np.minimum(1,(d-q)*14),g)
def shiro(k):thud(s(k)+.05,.25)
def up(at,d=.6,g=.10,f=320):slide(at,d,f,f*2.4,g)
# 先出し
M_(tu.takai,s('o1')+.05,.80,v('o1')-.15,3);wind(s('o1'),e('o2'),.08);[pan(s('o1')+x,.5) for x in(.5,1.1,1.5,2.4)];cut_('o2');kn('o2');pans(v('o2')+.6,e('o2')+.8,12,.22);cut_('o3');boom(v('o3')-.05,.7);cut_('o4');kn('o4');thud(v('o4')+.45,.4);pans(s('o4')+.1,e('o4')+.8,10,.14);shut('o5')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[plop(s('ttl')+.12+j*.1,260+j*50,.25) for j in range(4)];thud(s('ttl')+1.05,1.0);up(s('ttl')+.4,2.6,.10,180)
# 1 公園
M_(tu.kouen,s('a0')+.1,.85,v('a1')-.1,3);steps(s('a0')+.05,s('a0')+2.2,.48,.16);cut_('a1');shiro('a1');M_(tu.kouen,v('a1')-.1,.42,v('a3')-.1,4,fade=.06);kyu(v('a1')+.8);cut_('a2');cut_('a3');M_(tu.kouen,v('a3')-.1,.44,s('a4')+.35,4)
cut_('a4');up(s('a4')+.4,1.7,.12,300);kyu(s('a4')+.3,.10);cut_('a5');shut('a6');cut_('a7');ring(s('a7')+.1);off('a7',v('a8')-.1);shut('a8');cut_('a9');off('a9',v('a10')-.1);bubbles(v('a9')+.1,v('a9')+.9,.05);up(v('a9')+.9,1.0,.05);shut('a10');cut_('a11');slide(v('a11'),.7,260,1000,.05);thud(v('a11')+.65,.5)
cut_('a12');wind(s('a12'),nx('a12'),.10);shut('a13')
# 2 ふやす
cut_('b0');whoosh(s('b0')+.1,.6,.35);kyu(s('b0')+.7);M_(tu.fuyasu,s('b0')+.4,.34,v('b1')-.1,5);cut_('b1');M_(tu.fuyasu,v('b1')-.1,.34,v('b2')-.1,3);cut_('b2');off('b2',v('b3')-.1);thud(v('b2')+.55,.4);cut_('b2p');[tap(v('b2p')+i*.09,.7,2100+i*60,.12) for i in range(10)]
shut('b3');cut_('b4');up(v('b4')-.2,1.0,.08,300);M_(tu.fuyasu,s('b4')+.05,.42,v('b5')-.1,3,1);shut('b5');cut_('b6');up(v('b6')-.2,1.0,.08,240);M_(tu.fuyasu,s('b6')+.05,.42,v('b6p')-.1,3,2);cut_('b6p');thud(v('b6p')+.02,.3)
shut('b7');cut_('b8');kyu(s('b8')+.1,.06);cut_('b9');patter(s('b9')+.05,e('b9')+.5,.13,.12);up(s('b9')+.1,1.5,.10,200);M_(tu.fuyasu,s('b9')+.3,.40,v('b10')-.1,4,3);shut('b10');cut_('b11');patter(s('b11')+.05,nx('b11'),.14,.09);M_(tu.fuyasu,s('b11')+.05,.60,v('b12')-.1,4,5);cut_('b12');kn()
shut('b12a');cut_('b12b');cut_('b12c');M_(tu.kumo,s('b12c')+.05,.85,v('b13')-.1,6);up(s('b12c')+.1,2.4,.05,180);cut_('b12d');cut_('b13');cut_('b14');boom(v('b14')-.05,.4);cut_('b15');cut_('b16');thud(v('b16')+.4,.42);shut('b17')
# 3 3000個
cut_('c0');gas(s('c0')+.8,1.3,.12);kyu(s('c0')+2.1,.08,700);bubbles(e('c0')-.8,e('c0')-.5,.06);thud(e('c0')-.75,.25);cut_('c1');off('c1',v('c2')-.1);creak(v('c1')+.2,.5,.08);thud(v('c1')+1.5,.4)
cut_('c2');thud(s('c2')+.05,.8);tap(s('c2')+.1,.7,420,.3);M_(tu.fuyasu,v('c2')-.1,.32,v('c4')-.1,5);cut_('c3');cut_('c4');[tap(v('c4')+j*.25,.6,1500,.10) for j in range(7)];thud(v('c4')+1.85,.6)
cut_('c5');M_(tu.fuyasu,s('c5')+.05,.85,v('c6')-.1,8,0,184);[(gas(s('c5')+.1+j*.4545,.2,.07),kyu(s('c5')+.3+j*.4545,.035,700+(j%4)*120,.1)) for j in range(13)];crickets(s('c5')+2.4,s('c5')+4.6,.05)
cut_('c6');[plop(v('c6')+1.5+j*.75,300+j*40,.25) for j in range(2)];shut('c7');cut_('c8');whoosh(s('c8')+.02,.7,.5);up(s('c8')+.05,2.2,.09,260);M_(tu.tobu,s('c8')+.05,.85,v('c9')-.15,5);slide(s('c8')+2.7,2.1,600,280,.05);plop(s('c8')+5.0,260,.35)
cut_('c9');kn();thud(v('c9')+.65,.45);cut_('c9a');cut_('c9b');M_(tu.dota,s('c9b')+.05,.60,v('c9c')-.1,4);patter(s('c9b')+.05,nx('c9b')-.05,.13,.10);shut('c9c');cut_('c9d');[squeak(v('c9d')+j*.35,.2,1000,.05) for j in range(6)];thud(v('c9d')+.85,.35)
shut('c10');cut_('c11');kyu(v('c11')+1.6,.10);plop(v('c11')+1.75,520,.35)
cut_('c12');rumble(s('c12')+.4,nx('c12'),.10);up(s('c12')+.5,2.0,.09,120);M_(tu.tobu,s('c12')+.55,.85,v('c13')-.12,4,fade=.1);cut_('c13');boom(v('c13')-.05,.7);M_(tu.tobu,v('c13')-.1,.52,s('ec3')-.05,4,fade=.05)
# 4 町の上
cut_('d0');wind(s('d0'),e('d6'),.055);M_(tu.tobu,s('d0')+.05,1.0,v('d1')-.1,6,fade=.4);cut_('d1');M_(tu.machi,v('d1')-.1,.50,v('d3')-.1,6);cut_('d2');cut_('d3');off('d3',v('d4')-.1);[whoosh(v('d3')+j*.5,.4,.08) for j in range(3)];cut_('d4');M_(tu.machi,v('d4')-.1,.42,v('d5')-.1,3);cut_('d5');off('d5',v('d6')-.1);thud(v('d5')+.45,.4)
cut_('d6');M_(tu.machi,e('d6')+.1,.45,s('d6a')+.3,3);cut_('d6a');[bark(v('d6a')+j*.45,.22) for j in range(2)];cut_('d6b');M_(tu.machi,v('d6b')-.1,.40,v('d6c')-.1,3);cut_('d6c');off('d6c',v('d6d')-.1);[pop(v('d6c')+.3+j*.35,340+j*70,.09) for j in range(4)];cut_('d6d');shut('d6e')
cut_('d7');M_(tu.machi,s('d7')+.05,.40,s('d9')+.05,3);[whoosh(s('d7')+.1+j*.45,.3,.10) for j in range(3)];cut_('d8');cut_('d9');plop(v('d9')-.05,240,.4);cut_('d10');M_(tu.dota,s('d10')+.05,.44,v('d11')-.1,4);slide(s('d10')+.05,1.6,900,260,.08);cut_('d11');thud(v('d11')+.65,.5);shut('d12');[whoosh(e('d12')-.2+j*.25,.3,.12) for j in range(2)]
# 5 雲
cut_('e0');M_(tu.tobu,s('e0')+.05,.90,v('e1')-.1,4);shut('e1');cut_('e2');M_(tu.tobu,v('e2')-.1,.38,s('e3')+.05,4);cut_('e3');whoosh(s('e3')+.05,.6,.3);slide(s('e3')+.6,1.0,700,160,.14);wind(s('e3')+1.0,e('e4')+.8,.12);cut_('e4');[drip(s('e4')+.1+j*.42,.25) for j in range(6)];cut_('e5');[drip(v('e5')+.4+j*.12,.2) for j in range(5)];cut_('e6')
cut_('e7');M_(tu.kumo,v('e7')-.1,.62,v('e7a')-.1,2);cut_('e7a');M_(tu.kumo,v('e7a')-.1,.62,v('e7d')-.1,6);cut_('e7b');[whoosh(s('e7b')+.1+j*.45,.35,.25) for j in range(4)];cut_('e7c');cut_('e7d');off('e7d',v('e8')-.1);[drip(v('e7d')+1.65+j*.35,.45) for j in range(2)];thud(v('e7d')+2.05,.35)
cut_('e8');M_(tu.kumo,v('e8')-.1,.55,v('e9')-.1,3);cut_('e9');boom(v('e9')+.95,.55);shut('e10');cut_('e11');boom(v('e11')-.05,.6);cut_('e12');off('e12',v('e13')-.1);slide(m['e12b'],1.2,700,480,.03);thud(m['e12b']+.65,.4);cut_('e13')
cut_('e14');wind(s('e14'),s('e14')+2.5,.10);M_(tu.umi,s('e14')+.25,1.15,v('e15')-.12,5,fade=.5);sparkle(s('e14')+2.6,7,.05,2093);M_(tu.umi,v('e15')-.12,.66,v('e17')-.1,6,fade=.05);cut_('e16');sparkle(v('e16')+1.1,6,.04);shut('e17');cut_('e18');slide(v('e18'),.6,900,400,.04)
cut_('e19');M_(tu.umi,s('e19')+.05,.9,v('e20')-.1,4);M_(tu.umi,v('e20')-.1,.50,s('ec5')-.05,3,fade=.05)
# 6 5000m → 8000m
M_(tu.takai,s('f0')+.05,.60,s('f1')+.02,3);wind(s('f0'),e('f10'),.05);paper(s('f0')+.3,.4)if 'paper' in globals() else 0;cut_('f1');kyu(s('f1')+.05,.10,500,.3);boom(s('f1')+.1,.5);cut_('f2');off('f2',v('f4')-.1);[pop(v('f2')+j*.5,360-j*80,.12) for j in range(2)];cut_('f3');slide(v('f3')+1.4,1.2,240,420,.06);kyu(v('f3')+2.3,.05,600)
cut_('f4');M_(tu.takai,v('f4')-.1,.42,e('f4')+.5,2);[kyu(e('f4')+.5+j*.35,.09,560+j*90) for j in range(3)];cut_('f5');wind(s('f5'),e('f5')+.3,.25);boom(v('f5')-.05,.6);cut_('f6');slide(v('f6')-.1,.7,700,240,.07);thud(v('f6')+.35,.4)
cut_('f7');rumble(s('f7'),e('f7')+.2,.20);whoosh(s('f7')+.05,1.0,.4);M_(tu.takai,v('f7')-.1,.40,v('f8')-.1,3);shut('f8');cut_('f9');M_(tu.takai,s('f9')+.05,.46,v('f9a')-.1,3);rumble(s('f9'),e('f9')+.4,.14);whoosh(e('f9')-.2,.8,.35)
cut_('f9a');[whoosh(s('f9a')+.05+j*.5,.4,.14) for j in range(4)];thud(v('f9a')+.85,.3);cut_('f9b');M_(tu.takai,v('f9b')-.1,.38,v('f9c')-.1,2);cut_('f9c');off('f9c',v('f9d')-.1);cut_('f9d');M_(tu.takai,v('f9d')-.1,.34,s('f10')+.1,2)
cut_('f10');[pan(s('f10')+x,.6) for x in(.6,1.1)];cut_('f11');kn('f11');pans(s('f11'),e('f11')+.5,18,.22);shut('f12');cut_('f13');M_(tu.ochi,s('f13')+.05,.75,v('f14')-.1,5);pans(s('f13'),e('f13')+.2,30,.36);cut_('f14');wind(s('f14'),e('f14')+.4,.12);pans(s('f14'),e('f14')+.4,8,.16);cut_('f15');slide(v('f15'),.5,600,240,.08);thud(v('f15')+.15,.6);shut('f16')
# 7 天気の気球
whoosh(s('g0')+.1,.7,.4);kyu(s('g0')+.8,.10,420,.4);M_(tu.takai,v('g0')-.1,.36,v('g1')-.1,4);shut('g1');cut_('g2');M_(tu.takai,v('g2')-.1,.38,s('g3')+.05,4);thud(v('g2')+.55,.6)
cut_('g3');M_(tu.umi,s('g3')+.05,1.05,s('g3')+7.2,5,fade=.8);up(s('g3')+.1,4.5,.06,160);wind(s('g3'),s('g3')+4,.10);M_(tu.uchu,s('g3')+6.9,.95,v('g5')-.1,3,fade=.8);cut_('g5');cut_('g6');cut_('g7');off('g7',v('g8')-.3);[pop(v('g7')+j*.5,360-j*120,.12) for j in range(2)]
cut_('g8');M_(tu.uchu,s('g8')+.05,.95,v('g10')-.1,5,fade=.3);cut_('g9');cut_('g10');pan(v('g10')+2.0,.8);thud(v('g10')+1.25,.4);cut_('g11');M_(tu.uchu,s('g11')+.05,.95,v('g11b')-.1,4,fade=.3);cut_('g11b');off('g11b',v('g12')-.1);slide(v('g11b')+.3,.9,300,900,.05);thud(v('g11b')+1.1,.4)
cut_('g12');M_(tu.uchu,v('g12')-.1,.66,v('g13')-.1,2);cut_('g13');off('g13',v('g14')-.1);bubbles(v('g13')+.1,v('g13')+1.2,.05);slide(m['g13b']+.5,1.4,700,120,.10);cut_('g14');M_(tu.uchu,v('g14')-.1,.80,s('g15')+.9,4);[kyu(s('g15')+.9+j*.42,.06+j*.03,420+j*70,.34) for j in range(5)];cut_('g16');pan(e('g16')+.25,1.1);boom(e('g16')+.25,1.2)
# 8 おちる
shut('h0');wind(s('h0'),s('h5')+2.2,.26);cut_('h1');M_(tu.ochi,v('h1')-.1,.42,v('h3')-.1,8);whoosh(s('h1')+.05,.4,.3);cut_('h2');whoosh(s('h2')+.05,.35,.4);thud(s('h2')+.3,.45);cut_('h3');shut('h4')
cut_('h5');rumble(s('h5'),s('h5')+2.4,.20);M_(tu.kasa,s('h5')+1.9,1.0,v('h6')-.1,4,fade=.8);cut_('h6');M_(tu.kasa,v('h6')-.1,.50,s('h7')+.05,3,fade=.05);wind(s('h6'),e('h9'),.05);cut_('h7');patter(s('h7'),e('h8'),.15,.06);M_(tu.kasa,s('h7')+.05,.40,v('h9')-.1,5);cut_('h9');shut('h10')
cut_('h11');M_(tu.kasa,s('h11')+.05,.70,s('h12')-.02,3);cut_('h12');crunch(s('h12')+.02,4,.25,.4,.4);patter(s('h12')+.1,s('h12')+.6,.07,.10);thud(s('h12')+.05,.8);creak(s('h12')+1.0,.6,.10)
cut_('j0');creak(s('j0')+.5,.5,.06);M_(tu.oru,s('j0')+1.3,1.0,v('j2')-.1,4,fade=.3);sparkle(s('j0')+3.0,5,.04);cut_('j2');cut_('j3');kn('j3')
cut_('j4');M_(tu.oru,s('j4')+.05,1.0,v('j5')-.12,5);[(shutter(s('j4')+.02+n*2.45),scrib(s('j4')+.7+n*2.45,s('j4')+1.15+n*2.45,.19,.35)) for n in range(3)];shut('j5');cut_('j6');cues['stampT']=e('j6')+.3;thud(e('j6')+.3,1.2);M_(tu.kouen,e('j6')+.45,.55,s('k0')-.05,3)
# 9 夜
crickets(s('k0')+.1,T-1.5,.025);M_(tu.yoru,s('k0')+.2,1.1,v('k1')-.1,3,fade=.3);M_(tu.yoru,v('k1')-.1,.80,s('k2')+.2,3,fade=.05);cut_('k2');M_(tu.yoru,s('k2')+.2,.95,v('k3')-.1,3,fade=.3);slide(s('k2')+.6,3.2,520,200,.05);thud(s('k2')+3.7,.2);cut_('k3');cut_('k4');cut_('k5');shut('k6')
M_(tu.yoru,s('fin')+.1,1.45,T-.2,8,fade=.4,fin=1.6);steps(s('fin')+3.2,s('fin')+4.9,.45,.14);patter(s('fin')+4.2,s('fin')+8.2,.03,.16);kyu(s('fin')+7.0,.05)
eyecatch(7,lambda k:tu.hold(b+f'h{k}x',k))
