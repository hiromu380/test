import sys;sys.path.insert(0,R+'/src/L09');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.38:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.8)
def kn(*ks):
    for k in ks:hei(k)
def ice(at,g=.10):   # こおる「ピキッ」
    for f,w,o in((3100,1,0),(4300,.7,.03),(5200,.5,.07)):q=tt(.35);add(fx,at+o,np.sin(2*np.pi*f*q)*np.exp(-q*22)*w,g)
def jig(at,g=.22,f=210,n=4,d=.16):   # ぷるぷる
    for i in range(n):plop(at+i*d,f*(1.12 if i%2 else 1),g*.8**i)
def push(at,g=.5):   # 空気入れ「シュコッ」
    q=tt(.42);add(fx,at,nz(.42,700,5000)*np.exp(-q*6)*np.minimum(1,q*60),g*.45);thud(at+.36,g*.7)
def grow(at,d,f0,f1,g=.16):slide(at,d,f0,f1,g*.7);rumble(at,at+d,g*.8)   # ふくらむ
def shiro(k):thud(s(k)+.05,.25)
# 先出し
M_(tu.asa,s('o1')+.05,.95,v('o2')-.1,3,fade=.4);wind(s('o1'),e('o1'),.06);cut_('o2');kn('o2');cut_('o3');boom(v('o3')-.05,.7);cut_('o4');[pop(v('o4')+.5+i*.045,300+i*22,.05) for i in range(30)];cut_('o5');jig(e('o5')+.1,.15)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.2,1.0);grow(s('ttl')+.7,2.6,120,300,.12);jig(s('ttl')+3.3,.4,120)
# 1 ふつう
M_(tu.puri,s('a0')+.1,.72,s('a0a')+.02,2);cut_('a0a');[tap(s('a0a')+.55+j*.28,.5,900,.15) for j in range(3)];[plop(s('a0')+.4+j*.5,260,.12) for j in range(4)];M_(tu.puri,v('a1')-.1,.38,v('a2')-.1,2,fade=.06);cut_('a2');shiro('a2');M_(tu.puri,v('a2')-.05,.34,v('a3')-.1,2);shut('a3')
cut_('a4');M_(tu.koge,s('a4')+.05,.55,s('a4')+3.45,3);[(plop(s('a4')+j*.85+.34,300-j*20,.3),tap(s('a4')+j*.85+.3,.5,1700,.2),crunch(s('a4')+j*.85+.62,1,.18,.22,.1)) for j in range(4)];cut_('a5');shut('a6')
cut_('a7');ring(s('a7')+.1);off('a7',v('a8')-.1);shut('a8');cut_('a9');thud(v('a9')+.1,.4);shut('a10')
cut_('a11');whoosh(s('a11')+.05,.5,.4);thud(s('a11')+.45,.6);M_(tu.puri,v('a11')-.05,.36,v('a13')-.1,5);kn();push(v('a12')+.25,.45);cut_('a13');cut_('a14');kn('a14');boom(m['a14b']-.05,.4)
# 2 50cm
push(s('b0')+.3,.7);grow(s('b0')+.9,.8,200,420,.2);jig(s('b0')+1.65,.42,170,6);M_(tu.deka,s('b0')+1.7,.8,v('b1')-.1,2);shut('b1');cut_('b2');kn('b2');M_(tu.deka,v('b2')-.1,.34,v('b3')-.1,3);slide(v('b2')+.2,.5,300,700,.05);thud(m['b2b']+.2,.5);shut('b3');cut_('b3a');M_(tu.deka,v('b3a')-.1,.38,s('b4')+.3,3)
cut_('b4');[creak(s('b4')+.1+j*.4,.3,.10) for j in range(3)];slide(s('b4')+1.25,.6,420,90,.16);boom(s('b4')+1.7,.9);[plop(s('b4')+1.75+j*.1,160+j*20,.3) for j in range(5)];cut_('b5')
cut_('b6');kn('b6');off('b6',v('b7')-.1);thud(v('b6')+.35,.35);thud(m['b6b']+.25,.35);cut_('b7','b8');[tap(v('b8')+.2+j*.15,.4,300) for j in range(3)];cut_('b9');M_(tu.yuge,v('b9')-.2,.5,s('b11')-.02,3);[thud(s('b9')+.02+j*.03,.13) for j in range(9)];creak(v('b10')+.2,.5,.10);shut('b11');cut_('b12');thud(v('b12')+.4,.5)
cut_('b13');slide(s('b13')+.35,.4,140,640,.16);jig(s('b13')+.75,.45,190,7,.13);shut('b14');cut_('b15');shiro('b15');M_(tu.deka,v('b15')-.1,.32,v('b16')-.1,2);cut_('b16');boom(v('b16')-.05,.5);shut('b17')
# 3 5m
push(s('c0')+.35,.7);grow(s('c0')+1.0,1.0,130,340,.3);jig(s('c0')+1.95,.5,120,6,.22);boom(s('c0')+1.95,.7);M_(tu.ie,s('c0')+2.0,.9,v('c1')-.1,2);cut_('c1');boom(v('c1')-.05,.7);M_(tu.ie,v('c1')+1.0,.34,v('c3')-.05,6);cut_('c2');thud(v('c2')+.3,.7)
cut_('c3');M_(tu.puri,v('c3')-.05,.36,s('c4'),2);cut_('c4');M_(tu.koge,s('c4')+.05,.5,s('c5')+.02,3);[(plop(s('c4')+j*.525+.2,240+(j%3)*40,.28),crunch(s('c4')+j*.525+.3,1,.2,.2,.1)) for j in range(7)];M_(tu.yuge,v('c5')-.1,.6,s('c5a'),3)
[tap(s('c5a')+.1+j*.12,.6,500) for j in range(4)];pop(s('c5a')+.5,360,.3);sparkle(s('c5a')+.65,5,.05);M_(tu.puri,s('c5a')+.6,.55,v('c5c')-.15,3);boom(v('c5b')-.05,.4);cut_('c5c');shiro('c5c');cut_('c5d');boom(v('c5d')-.05,.6);plop(v('c5d')+.4,140,.6)
shut('c6');q9=tt(1.2);add(fx,e('c6')+.02,nz(1.2,2500,9000)*np.exp(-q9*2.4),.10);cut_('c7');kn();off('c7',v('c8')-.1);thud(m['c7b']+.2,.5);cut_('c8','c9');off('c9',v('c10')-.1);slide(v('c9')+.1,.8,200,520,.025);thud(v('c9')+1.9,.6);shut('c10')
cut_('c11');bubbles(s('c11')+.1,e('c14'),.07);M_(tu.yuge,s('c11')+.1,.7,v('c12')-.1,3);cut_('c12');boom(v('c12')-.05,.4);M_(tu.yuge,v('c13')-.1,.55,s('ec3')-.05,6);cut_('c13','c14','c15');whoosh(s('c15')+.05,.35,.25)
# 4 50m
push(s('d0')+.35,.7);grow(s('d0')+1.1,1.3,80,260,.5);boom(s('d0')+2.4,1.1);jig(s('d0')+2.4,.5,90,5,.34);M_(tu.biru,s('d0')+2.4,.95,v('d1')-.1,2);shut('d1');cut_('d2');M_(tu.biru,v('d2')-.1,.34,s('d2p')+.05,4);thud(v('d2')+.5,.6);cut_('d2p');slide(s('d2p')+.05,.35,900,140,.10);boom(e('d2p')+.08,.9);shut('d2q')
cut_('d3');M_(tu.puri,s('d3'),.30,v('d3')-.05,1)if v('d3')-s('d3')>1 else 0;tap(e('d3')-.05,.9,900,.3)
for j,(o,f,g) in enumerate(((.5,150,.5),(2.0,120,.6),(3.5,100,.5))):   # ぷ、る、ん
    slide(s('d4')+o,1.1,f*1.5,f*.7,g*.5);boom(s('d4')+o,.45*g*2)
[slide(s('d4')+4.6+j*.75,.7,100,70,.10/(j+1)) for j in range(2)]
cut_('d5');cut_('d6');off('d6',v('d7')-.1);jig(v('d6')-.0,.10,300,10,.17);cut_('d7');M_(tu.biru,v('d7')-.1,.24,v('d8')-.15,2);cut_('d8');thud(v('d8')-.02,.35);shut('d9');cut_('d10');boom(v('d10')-.05,.5);shut('d11')
cut_('d12');off('d12',v('d13')-.1);[pop(v('d12')+1.3+j*.09,360+j*45,.12) for j in range(8)];cut_('d13');cut_('d14');M_(tu.koge,s('d14')+.05,.75,s('d15')+.0,5);patter(s('d14')+.1,s('d14')+1.7,.28,.09);bark(s('d14')+1.4,.35);[tap(s('d14')+1.1+j*.13,.8,1500,.2) for j in range(6)]
cut_('d15');shiro('d15');M_(tu.koge,v('d15')-.1,.28,v('d16')-.1,3,-5);shut('d16');cut_('d17');thud(v('d17')+.5,.4);cut_('d18');M_(tu.biru,v('d18')-.1,.32,s('ec4')-.05,3);slide(v('d18')+1.0,.8,200,900,.08)
# 5 富士山
push(s('e0')+.4,.6);push(s('e0')+1.5,.6);grow(s('e0')+1.1,2.5,55,220,.8);boom(s('e0')+3.5,1.3);M_(tu.yama,s('e0')+3.5,1.0,v('e1')-.1,2,fade=.1);shut('e1');cut_('e2');kn('e2');M_(tu.yama,v('e2')-.1,.36,v('e3')-.1,4);thud(v('e2')+.6,.7);cut_('e3');M_(tu.yama,v('e3')-.1,.40,s('e4')+.02,2)
cut_('e4');M_(tu.aruku,s('e4')+.05,.72,v('e5')-.1,3);steps(s('e4')+.1,nx('e4'),.48,.22);wind(s('e4'),e('e8'),.07);cut_('e5');M_(tu.aruku,v('e5')-.1,.24,s('e6'),4,84);[(plop(s('e6')+.2+j*.62,280,.3),crunch(s('e6')+.4+j*.62,1,.2,.25,.1)) for j in range(3)];cut_('e7')
cut_('e7a');sparkle(v('e7a')+.05,5,.05);M_(tu.aruku,v('e7a')-.1,.36,s('e7b')+.1,2);[whoosh(s('e7b')+.2+j*1.25,.55,.3) for j in range(2)];[plop(s('e7b')+1.0+j*.42,520+j*40,.10) for j in range(4)];cut_('e7c');cut_('e7d');kn('e7d');cut_('e7e');[plop(v('e7e')-.1+j*.3,560-j*40,.12) for j in range(3)];cut_('e8');M_(tu.aruku,v('e8')-.1,.30,v('e9')-.1,2);cut_('e9');kn('e9');[pop(v('e9')+.2+j*.03,300+(j*53)%300,.03) for j in range(28)];thud(v('e9')+1.2,.35)
shut('e10');patter(s('e10')+.05,e('e10')+.3,.15,.11);cut_('e11');wind(s('e11'),nx('e12'),.10);M_(tu.asa,s('e12')+.4,.40,v('e13')-.05,2,fade=.4);steps(s('e12')+.1,s('e12')+2.8,.48,.18);cut_('e13');wind(s('e13'),e('e13')+.2,.3);boom(v('e13')-.05,.5);cut_('e14');kn('e14');thud(v('e14')+.5,.4);ice(v('e14')+.6,.08)
cut_('e15');wind(s('e15'),e('e15')+.4,.08);ice(v('e15')+.1,.06);plop(v('e15')-.1,280,.25);cut_('e16');M_(tu.asa,s('e16')+.1,1.05,v('e17')-.1,4,fade=.4);M_(tu.asa,v('e17')-.1,.50,s('e19')-.02,5,fade=.06);[crunch(s('e18')+.05+j*.2,1,.18,.2,.1) for j in range(2)]
rumble(s('e19'),v('e20')-.1,.75);boom(s('e19')+.05,1.2);creak(s('e19')+.4,1.0,.3);rumble(v('e20')-.1,e('e20')+.3,.14);cut_('e21');kn('e21');off('e21',v('e22')-.1);slide(v('e21')+.1,.9,300,90,.10);thud(m['e21b']+1.0,.5);cut_('e22');M_(tu.yama,v('e22')-.1,.26,v('e23')-.1,2);cut_('e23');shut('e24')
# 6 地球サイズ
push(s('f0')+.3,.6);grow(s('f0')+1.0,1.6,60,240,.7);boom(s('f0')+2.6,1.0);slide(s('f0')+3.0,2.6,150,330,.09);M_(tu.uchu,s('f0')+2.7,1.0,v('f1')-.1,2,fade=.3);M_(tu.uchu,v('f1')-.1,.50,v('f3')-.1,5,fade=.06);cut_('f2');[pop(v('f2')+j*.7,280+j*60,.15) for j in range(3)];kn('f2');[pop(m['f2b']+j*.18,340+j*60,.12) for j in range(4)];shut('f3')
cut_('f4');M_(tu.fuwa,s('f4')+.05,.85,v('f5')-.1,5);[(slide(s('f4')+.1+j*.55,.4,300+(j%3)*120,700+(j%3)*150,.05),plop(s('f4')+.05+j*.55,200+(j%3)*50,.25)) for j in range(9)];bark(s('f4')+2.0,.3);M_(tu.fuwa,v('f5')-.1,.6,v('f7')-.1,14,fade=.06);cut_('f6');kn('f6');creak(v('f6')+.1,.5,.12);slide(v('f6a'),1.2,300,600,.05)
cut_('f7');M_(tu.uchu,v('f7')-.1,.55,v('f8')-.1,2);cut_('f8');off('f8',v('f9')-.1);ice(v('f8')+.4,.08);cut_('f9','f10');off('f10',v('f11')-.1);boom(v('f10')-.03,.4);[tap(m['f10b']+.1+j*.2,.6,260) for j in range(4)];shut('f11');cut_('f12');M_(tu.uchu,v('f12')-.1,.65,v('f14')-.1,4);whoosh(s('f13')+.05,.35,.25);shut('f14');cut_('f15');shut('f16')
# 7 太陽サイズ
push(s('g0')+.3,.6);push(s('g0')+1.4,.6);grow(s('g0')+1.2,2.6,45,200,.9);boom(s('g0')+3.8,1.5);M_(tu.taiyo,s('g0')+3.8,1.1,v('g1')-.1,3,fade=.1);shut('g1');cut_('g1a');M_(tu.taiyo,v('g1a')-.1,.36,v('g2')-.1,5);cut_('g1b');[pop(v('g1b')+.3+j*.05,260+(j*61)%420,.05) for j in range(32)];cut_('g2')
cut_('g3');rumble(s('g3'),e('g3')+.2,.12);cut_('g4');off('g4',s('g5')-.05);slide(v('g4')+.2,1.3,420,150,.09);slide(m['g4b'],1.2,200,520,.08);cut_('g5');M_(tu.taiyo,s('g5')+.05,.7,v('g6')-.1,2,fade=.3);fire(s('g5')+.2,v('g7')-.1,.12);cut_('g7');kn('g7');thud(m['g7b']-.02,.6)
cut_('g8');boom(v('g8')-.05,.9);M_(tu.puri,v('g8')+1.4,.6,v('g10')-.1,5);cut_('g9');whoosh(s('g9')+.05,.35,.3);cut_('g10');fire(s('g10'),e('g10')+.4,.10);whoosh(v('g10')+1.15,.5,.25);boom(v('g10')+1.15,.4);cut_('g11');thud(v('g11')+.5,.45);rumble(v('g11'),e('g11')+.5,.07)
rumble(s('g12'),s('g12')+1.5,.5);powerup(s('g12')+.3,1.2,.18);boom(s('g12')+1.5,1.6);whoosh(s('g12')+1.45,1.4,.9);M_(tu.hikaru,s('g12')+1.55,1.15,v('g13')-.1,2,fade=.15);M_(tu.hikaru,v('g13')-.1,.46,v('g15')-.1,3,fade=.06);cut_('g14');boom(v('g14')-.04,.4);shut('g15');cut_('g16');off('g16',v('g17')-.2);bubbles(v('g16')+.4,v('g16')+1.3,.10);slide(m['g16b'],.6,300,700,.06)
cut_('g17');M_(tu.asa,s('g17')+.02,.52,s('g18')+.1,3,fade=.5);M_(tu.hikaru,s('g18')+.1,.24,v('g19')-.1,2,fade=.3);cut_('g19');shut('g20')
# 8 もとの大きさ
slide(s('j0')+.2,2.0,900,110,.12);whoosh(s('j0')+.6,1.4,.6);thud(s('j0')+2.3,.5);jig(s('j0')+2.4,.3,330,5,.09);M_(tu.oru,s('j0')+2.5,.95,s('j2')+.02,2);cut_('j2');sparkle(v('j2')+.1,6,.05);shut('j3')
cut_('j4');M_(tu.oru,v('j4')-.1,.75,s('j5')+.05,2);M_(tu.oru,s('j5')+.05,1.0,v('j6')-.2,2);tap(s('j5')+.75,.6,1700,.2);plop(s('j5')+.85,320,.25);crunch(s('j5')+1.85,2,.25,.2,.1);cut_('j6');M_(tu.oru,v('j6')-.2,.75,s('j7')+.0,2);cut_('j7');shiro('j7');cut_('j8');slide(v('j8')+.6,.5,200,300,.05)
whoosh(s('j9')+.45,.45,.5);boom(s('j9')+.92,1.0);crunch(s('j9')+1.3,3,.3,.35,.3);cut_('j11');shut('j12');cut_('j13');cues['stampT']=e('j13')+.3;thud(e('j13')+.3,1.2);M_(tu.puri,e('j13')+.45,.5,s('k0')-.05,2)
# 9 夜
crickets(s('k0')+.1,T-1.5,.03)if 'crickets' in globals() else 0
M_(tu.yoru,s('k0')+.2,1.1,v('k1')-.1,2,fade=.3);M_(tu.yoru,v('k1')-.1,.95,s('fin')+.3,6,fade=.3);kn('k2');sparkle(s('k0')+1.2,5,.03,2093)
M_(tu.yoru,s('fin')+.3,1.5,T-.2,4,fade=.4,fin=1.6);[sparkle(s('fin')+2+j*2.2,5,.025,2093) for j in range(3)];crunch(s('fin')+1.0,1,.2,.12,.1)
eyecatch(7,lambda k:tu.hold(b+f'h{k}x',k))
