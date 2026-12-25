import sys;sys.path.insert(0,R+'/src/L07');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.38:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def sonar(at,g=.07,f=1180):    # 船の「ポーン」
    q=tt(2.2);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*2.4)*np.minimum(1,q*60),g,.2);add(fx,at+.7,np.sin(2*np.pi*f*q)*np.exp(-q*3)*np.minimum(1,q*60),g*.35,-.3)
def splash(at,g=.5):q=tt(.9);add(fx,at,nz(.9,400,6000)*np.exp(-q*5)*np.minimum(1,q*60),g);plop(at+.05,180,g*.9);bubbles(at+.15,at+1.6,g*.35)
def clink(at,g=.10):   # 500円玉
    for f,w in((2637,1),(3951,.6),(5274,.35)):q=tt(.9);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*7)*w,g)
def shut(*ks):    # さけぶ行
    for k in ks:cut_(k);boom(v(k)-.05,.8)
def kn(*ks):
    for k in ks:hei(k)
deepR=lambda a,z,g=.16:rumble(a,z,g)
# 先出し
sonar(.4,.06);cut_('o2');kn('o2');deepR(.1,v('o4'),.10);cut_('o3');cut_('o4');kn('o4');clink(s('o4')+.15);shut('o5')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.2,1.0);slide(s('ttl')+.1,3.2,1300,120,.05);bubbles(s('ttl')+.1,s('a0')-.2,.10)
# 1 海の上
surf(s('a0'),s('a6')-.1,.10);M_(tu.shore,s('a0')+.1,.70,v('a1')-.15,3);M_(tu.shore,v('a1')-.15,.36,v('a2')-.1,4,fade=.1);shut('a2');clink(v('a2')+.1)
cut_('a3');M_(tu.shore,s('a3')+.05,.55,s('a3')+.75,1,fade=.05);q=s('a3');whoosh(q+.5,.5,.3);[clink(q+.55+j*.22,.05) for j in range(4)];splash(q+.62*(nx('a3')-q),.6)
shut('a5');cut_('a6');ring(s('a6')+.1);ring(s('a6')+.95);tap(v('a6')-.12,.6,220,.2);off('a6',v('a7')-.05,.5);shut('a7')
cut_('a8');kn('a8');bubbles(s('a8')+.1,e('a8'),.12);off('a8',v('a9')-.1);cut_('a9');surf(s('a9'),nx('a9'),.10);cut_('a10');thud(v('a10')+.55,.4);shut('a11');cut_('a12');off('a12',v('a13')-.1);thud(v('a12')+.65,.6);shut('a13')
# 2 もぐる
splash(s('b0')+.4,1.0);bubbles(s('b0')+1.2,s('b0')+3.2,.22);M_(tu.dive,s('b0')+.9,.75,v('b1')-.1,2);M_(tu.dive,v('b1')-.1,.36,s('b3'),4,fade=.1);sparkle(v('b1'),4,.05);bubbles(s('b2'),e('b2'),.12)
cut_('b3');kn('b3');off('b3',v('b4')-.1);pop(v('b3')+.5,520);shut('b4');cut_('b5');thud(v('b5')+.5,.42);cut_('b6');bubbles(v('b6'),e('b6')+.5,.08)
cut_('b7');M_(tu.dive,s('b7')+.05,.38,s('b8'),3,-2);cut_('b8');kn('b8');off('b8',v('b9')-.1);[pop(s('b8')+.55+j*.18,700-j*90,.08) for j in range(3)];[pop(m['b8b']+j*.25,440-j*70,.10) for j in range(3)];cut_('b9');boom(v('b9')-.05,.6);cut_('b10');thud(v('b10')-.05,.45)
cut_('b10a');M_(tu.dive,v('b10a')-.1,.45,s('b11'),2,-2);cut_('b11');squeak(v('b11')-.1,.9,3100,.03);shut('b12');bubbles(v('b12'),e('b12')+.2,.25);cut_('b13');M_(tu.chase,s('b13')+.05,.36,s('ec2')-.1,4);whoosh(s('b13'),1.0,.5);sonar(e('b13')-.2,.06)
# 3 まるい船
sonar(s('c0')+.3);M_(tu.dive,s('c0')+.1,.75,v('c1')-.1,3,-3);M_(tu.dive,v('c1')-.1,.34,s('c2'),2,-3,fade=.1);cut_('c2');kn('c2');off('c2',e('c2')+.4);[tap(s('c2')+.4+j*.55,.35,150) for j in range(4)];creak(m['c2b']+.2,.8,.3);thud(m['c2b']+1.1,.5);ding(m['c2b']+1.2,1760,.07)
cut_('c3');M_(tu.dive,s('c3')+.05,.55,s('c5')-.05,6,-3);shutv=[boom(v(k)-.05,.5) for k in('c3','c4')];sparkle(s('c4')+.1,5,.04);cut_('c5');M_(tu.trench,s('c5')+.05,.7,s('c6'),1);cut_('c6');M_(tu.dive,e('c6')-.5,.36,s('c7'),2,-3);clink(v('c6')+1.0,.06)
cut_('c7');sonar(s('c7')+.05);kn('c7','c8');deepR(s('c7')+.4,e('c8')+.3,.12);thud(v('c8')+.6,.35);shut('c9');cut_('c10');cut_('c11');thud(v('c11')+.5,.38);slide(v('c11'),.9,900,160,.06);cut_('c12')
# 4 くらい海
M_(tu.low,s('d0')+.1,.85,v('d1')-.1,2,-4);sonar(s('d0')+.4);M_(tu.low,v('d1')-.1,.46,s('d2'),2,-4,fade=.1);cut_('d2');deepR(s('d2')+.2,s('d3'),.22);M_(tu.trench,s('d2')+.05,.55,v('d3')-.1,1)
cut_('d3');boom(v('d3')-.05,.9);M_(tu.dive,v('d3')+.1,.34,s('d5'),4,-5);[squeak(s('d3')+.3+j*.25,.12,2400,.04) for j in range(3)];kn('d4');cut_('d5');boom(v('d5')-.05,.7)
cut_('d6');sonar(s('d6')+.05);kn('d6','d7');deepR(s('d6')+.4,s('d8')+1.0,.12);powerdown(s('d8')+1.0,.8,.28);pop(s('d8')+1.7,300,.10)
ding(v('d10')+.25,2093,.05);M_(tu.glowS,s('d11')+.1,1.05,v('d12')-.2,3,fade=.4);sparkle(s('d11')+1.6,6,.03,2093);sparkle(s('d11')+2.6,6,.03,1760);M_(tu.glowS,v('d12')-.2,.62,v('d13')-.1,2,fade=.3)
cut_('d13');kn('d13','d14');M_(tu.glowS,v('d13')-.1,.40,v('d14')+1.0,2);thud(v('d14')+1.1,.55);bubbles(v('d14')+1.1,e('d14')+.6,.10);cut_('d15')
cut_('d16');sonar(s('d16')+.1);deepR(s('d16')+.9,s('d18'),.25);cut_('d17');cut_('d18');boom(v('d18')-.05,1.);M_(tu.whale,s('d18')+.05,.80,v('d19')-.1,2,fade=.3);M_(tu.whale,v('d19')-.1,.46,v('d20')-.1,2,fade=.2);kn('d19');pop(v('d19')+.3,480)
cut_('d20');q0=v('d20')+1.3;pop(q0,300,.12);[tap(q0+j*(s('d21')-q0)/6,.35,1300+(j%2)*200,.2) for j in range(6)];shut('d21');wind(v('d21')-.05,e('d21')+.3,.25);cut_('d22');thud(v('d22')-.05,.7)
# 5 カップめん
growl=lambda at:(rumble(at,at+.7,.5),creak(at+.1,.5,.10))
growl(s('e1')+.1);cut_('e2');M_(tu.chase,v('e2')-.1,.30,v('e4')-.1,4);sparkle(v('e2'),5,.05);shut('e3');cut_('e4','e5');M_(tu.dive,v('e5')-.1,.32,s('e6'),2,-5);creak(s('e5')+.1,.4,.2)
cut_('e6');M_(tu.low,s('e6')+.05,.8,v('e7')-.1,2,-5);[creak(s('e6')+.5+j*.7,.5,.18) for j in range(4)];slide(s('e6')+.4,2.8,900,420,.05);cut_('e7');boom(v('e7')-.05,.8)
cut_('e8');kn('e8');off('e8',v('e9')-.3);[pop(s('e8')+.2+j*.1,500+j*20,.05) for j in range(6)];creak(m['e8b'],1.,.28);cut_('e9','e10');kn('e10');thud(v('e10')+.5,.3);cut_('e11');clink(s('e11')+.15,.06);cut_('e12');off('e12',v('e13')-.1);[tap(s('e12')+.4+j*.6,.5,700) for j in range(3)];shut('e13');clink(v('e13')+.5)
# 5b えんとつ
fz=lambda a,z,g=.14:(rumble(a,z,g*1.6),wind(a,z,g*.7))
fz(s('m0')+.1,s('m2'),.2);M_(tu.low,s('m0')+.1,.9,v('m1')-.1,2,-6);sonar(s('m0')+.4,.05);cut_('m1');boom(v('m1')-.05,.7);cut_('m2');fz(s('m2'),s('m4'),.09);kn('m2','m3');thud(v('m3')+.5,.4);cut_('m4');cut_('m5');kn('m5');off('m5',v('m6')-.1);bubbles(s('m5')+.2,m['m5b'],.10);[thud(m['m5b']+j*.16,.25) for j in range(5)]
cut_('m6');boom(v('m6')-.05,.7);M_(tu.chase,v('m6')-.05,.34,v('m7')-.05,4,-2);shut('m7');cut_('m8');thud(v('m8')-.05,.5);cut_('m9');M_(tu.low,s('m9')+.1,.42,s('ec9')-.1,1,-6)
# 6 雪
M_(tu.snow,s('f0')+.1,1.05,v('f1')-.2,3,-4,fade=.4);M_(tu.snow,v('f1')-.2,.55,v('f4')+1.6,8,-4,fade=.06);kn('f2','f4');cut_('f4');plop(v('f4')+1.75,240,.3);cut_('f5')
cut_('f6');boom(v('f6')-.05,.7);thud(v('f6')+.5,.5);cut_('f7');boom(v('f7')-.05,.6);clink(s('f7')+.1);cut_('f8');kn('f8');off('f8',v('f9')-.1);cut_('f9','f10');kn('f10')
q=s('f11');cut_('f11');rumble(q+.3,q+4.2,.30);wind(q+.3,q+3.6,.22);whoosh(q+.75,1.5,.30);clink(q+1.0,.05);bubbles(q+1.0,q+2.4,.07);slide(q+2.4,1.9,1300,120,.09);shut('f12')
# 7 がけの下
M_(tu.trench,s('g0')+.1,1.1,v('g1')-.1,1,fade=.3);deepR(s('g0')+.1,s('g3'),.16);cut_('g1');M_(tu.trench,v('g1')-.1,.7,s('g3'),2,fade=.3);sonar(s('g2')+.3,.07)
cut_('g3');boom(v('g3')-.05,.6);cut_('g4');kn('g4');M_(tu.snow,v('g4')-.1,.5,s('g8'),8,-7);cut_('g6');bubbles(e('g6')+.35,e('g6')+1.2,.12);whoosh(v('g7')+.6,.7,.15)
cut_('g8');off('g8',v('g10')-.1);whoosh(v('g9')+.2,1.8,.4);thud(v('g9')+2.05,.6);pen(m['g9b'],.5);pop(m['g9b']+.4,500);shut('g10')
# 8 いちばん下
deepR(s('h0')+.1,s('h2'),.2);M_(tu.trench,s('h0')+.1,1.0,s('h0')+3.0,1,-2,fade=.3);thud(s('h0')+3.15,1.2);bubbles(s('h0')+3.2,nx('h0'),.10);cut_('h1');kn('h1');hum(s('h2')+.2,v('h2')-.2,.012,55);sonar(e('h2')+.4,.05,900)
shut('h2a');cut_('h2b');kn('h2b');[sonar(v('h2b')+.2+j*.75,.05-.005*j,880+j*70) for j in range(6)];cut_('h2c');surf(s('h2c'),nx('h2c'),.12);M_(tu.shore,s('h2c')+.05,.22,nx('h2c'),2)
cut_('h3','h4');off('h4',v('h5')-.2);whoosh(v('h4')+.8,.3,.3);thud(v('h4')+1.12,.75);cut_('h5')
cut_('h6');boom(v('h6')-.05,.8);clink(v('h6')+.5);sparkle(s('h6')+.1,5,.05);cut_('h7');patter(s('h7')+.1,v('h7')-.05,.2);cut_('h8');kn('h8');off('h8',v('h9')-.1);shut('h9')
mot=lambda a,z:(hum(a,z,.03,140),creak(a,.2,.12))
cut_('h9a');M_(tu.chase,v('h9a')-.1,.40,s('h10'),2,-4);mot(v('h9a')+.2,nx('h9a'));M_(tu.chase,s('h10'),.62,v('h10a')-.05,3,-4,fade=.05);mot(s('h10')+.3,s('h10')+1.6);tap(s('h10')+1.8,.8,900);patter(s('h10')+1.9,nx('h10'),.25)
cut_('h10a');mot(v('h10a'),e('h10a')-.4);q=e('h10a')-.05;tap(q,.9,900);patter(q+.1,q+1.0,.25);cut_('h10b');shut('h10c');cut_('h10d');M_(tu.chase,v('h10d')-.05,.42,e('h10d')+.1,2,-4);M_(tu.chase,e('h10d')+.1,.66,nx('h10d'),3,-2,fade=.05)
D=nx('h10d')-s('h10d')
for j in range(3):q=s('h10d')+D*(j+.5)/3;tap(q,.8,850);patter(q+.12,q+.12+D*.09,.25);mot(q-D*.12,q)
cut_('h10e');mot(e('h10e')-.6,nx('h10e')-.9);q=s('h10e')+.75*(nx('h10e')-s('h10e'));tap(q,.6,900);clink(q+.05);shut('h11');bgm(v('h11')-.05,music.tag(b+'tg'),.7,cut=nx('h11'),fade=.05);clink(v('h11')+.2)
cut_('h12');cut_('h13');kn('h13');crunch(s('h13')+.1,2,.2,.1,.2);cut_('h14','h15');cut_('h16');M_(tu.low,s('h16')+.1,.55,s('ec8')-.1,2,-7);mot(s('h16')+.2,s('h16')+1.6)
# 9 うかぶ
q=s('j0');thud(q+1.0,.7);thud(q+1.15,.6);deepR(q+1.1,q+3.6,.2);M_(tu.up_,q+1.2,.7,v('j0a')-.1,2,-7);shut('j0a');cut_('j0b');M_(tu.chase,v('j0b')-.1,.32,s('j0c'),3);sparkle(v('j0b'),5,.05)
cut_('j0c');off('j0c',v('j0e')+1.0);[pop(v(k)+.1,480) for k in('j0c','j0d')];thud(v('j0e')+1.2,.8);cut_('j0f')
cut_('j0g');M_(tu.up_,s('j0g')+.05,.95,v('j1')-.3,5,-7,fade=.4);[whoosh(s('j0g')+a,.9,.25) for a in(.4,1.6,3.6,4.6,5.7)];bubbles(s('j0g'),s('j1'),.08)
cut_('j1');M_(tu.glowS,s('j1')+.05,.6,s('j2')-.05,2,5,fade=.3);cut_('j2');M_(tu.up_,s('j2')+.02,1.1,v('j3')-.1,3,2,fade=.2);bubbles(s('j2'),s('j3'),.10);boom(v('j3')-.05,.6);sparkle(v('j3'),8,.05);M_(tu.up_,v('j3')-.05,.40,s('j4'),2,5,fade=.1)
cut_('j4');splash(s('j4')+.1,.9);surf(s('j4'),s('j8'),.10);M_(tu.sunset,s('j4')+.3,.50,v('j7')-.15,8);shut('j5');clink(v('j5')+.9);cut_('j6');cut_('j7');surf(s('j9'),nx('j9'),.10)
cut_('j8','j9');cut_('j10');thud(m['stamp0'],.0001);cues['stampT']=e('j10')+.3;thud(e('j10')+.3,1.2);shut('j11')
# 10 はんぶんこ
surf(s('k1'),s('fin')+.1,.09);cut_('k1');M_(tu.guitar,v('k1')-.1,.55,s('k2'),2);cut_('k2');M_(tu.guitar,s('k2')+.2,.42,s('k3'),2);cut_('k3');[pop(s('k3')+.25+j*.35,460+j*50,.10) for j in range(2)];M_(tu.sunset,s('k3')+.05,.55,v('k4')-.1,3);M_(tu.guitar,v('k4')-.1,.44,v('k5')+1.4,3,fade=.03);clink(v('k4')+.6,.06)
q=v('k5')+1.5;clink(q,.08);plop(q+.55,220,.6)
bubbles(s('fin')+.1,s('fin')+3.4,.12);slide(s('fin')+.2,3.0,900,180,.05);surf(s('fin')+3.6,T-.3,.12);M_(tu.sunset,s('fin')+5.2,.95,T-.2,3,fade=.5,fin=1.4)
eyecatch(9,lambda k:tu.hold(b+f'h{k}x',k))
