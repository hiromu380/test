import sys;sys.path.insert(0,R+'/src/L11');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.38:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.7)
def onr(at,d=.75,g=.5,f0=118,f1=74,w=22):   # おなら「ぷっ／ぷ〜」。計算で作る
    q=tt(d);u=q/d;f=f0+(f1-f0)*u**.7+7*np.sin(2*np.pi*9*q);ph=2*np.pi*np.cumsum(f)/SR
    x=np.sign(np.sin(ph))*.35+np.sin(ph)*.7+.45*np.sin(2*ph+.4)+.3*np.sin(3*ph);x=np.tanh(x*1.6)
    x=x*(.62+.38*np.sign(np.sin(2*np.pi*(w+6*u)*q)))*np.minimum(1,q*60)*np.minimum(1,(d-q)*16)*(1-.35*u);add(fx,at,bp(x,90,2600),g)
def gas(at,d=.7,g=.14):   # 「シューーッ」
    q=tt(d);add(fx,at,nz(d,900,8500)*np.minimum(1,q*24)*np.minimum(1,(d-q)*9),g)
def clink(at,g=.10):   # 500円玉
    for f,w in((2637,1),(3951,.6),(5274,.35)):q=tt(.9);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*7)*w,g)
def up(at,d=.6,g=.10,f=320):slide(at,d,f,f*2.4,g)
def guu(at,g=.18):slide(at,.5,95,170,g);slide(at+.5,.7,170,80,g)
# 先出し
M_(tu.tooku,s('o0')+.1,.85,s('o0')+2.15,3,fade=.12);cut_('o1');onr(s('o0')+2.25,.6,.62);cut_('o2');thud(v('o2')+.72,.45);shut('o3')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[plop(s('ttl')+.12+j*.1,260+j*50,.25) for j in range(5)];thud(s('ttl')+1.05,.9);slide(s('ttl')+1.6,1.6,500,260,.05)
# 1 船
M_(tu.yakiimo,s('a0')+.1,.95,v('a1')-.1,3);rumble(s('a0'),s('a0')+2.4,.14);cut_('a1');M_(tu.yakiimo,e('a1')+.05,.44,v('a4')-.1,4);cut_('a2');cut_('a3');cut_('a4');thud(v('a4')+.12,.32);cut_('a4a');M_(tu.yakiimo,v('a4a')-.1,.36,e('a4b')+.3,4);clink(v('a4a')+.7,.06);clink(e('a4b')-.1,.08)
cut_('a5');M_(tu.yakiimo,v('a5')-.1,.42,s('a6')+.4,3);cut_('a6');slide(s('a6')+.45,1.3,420,1100,.09);whoosh(s('a6')+1.75,.8,.25);cut_('a7');boom(v('a7')-.05,.6);whoosh(s('a7')+.05,.5,.35)
cut_('a8');M_(tu.iku,s('a8')+.05,.75,v('a9')-.1,3);shut('a9');clink(v('a9')+.05,.05);cut_('a10');creak(s('a10')+.75,.35,.14);thud(s('a10')+.85,.4);plop(s('a10')+1.55,420,.4);slide(s('a10')+1.7,.9,520,240,.05)
cut_('a11');cut_('a12');M_(tu.puka,v('a12')-.1,.50,s('a13')+.1,3);cut_('a13');M_(tu.puka,s('a13')+.05,.85,v('a14')-.1,3,140);[whoosh(s('a13')+.1+j*.45,.35,.12) for j in range(6)];shut('a14')
cut_('a15');ring(s('a15')+.02);thud(v('a15')+.12,.4);scrib(v('a15')+.8,v('a15')+1.25,.15,.3);cut_('a16');off('a16',v('a18')-.1);steps(s('a16')+.05,e('a16')+.2,.48,.12);cut_('a17');bubbles(v('a17')+.1,e('a17'),.05)
cut_('a18');M_(tu.tooku,v('a18')-.1,.5,v('a20')-.1,2);cut_('a19');cut_('a20');slide(v('a20')+.1,.5,300,700,.05);shut('a21');cut_('a22');[tap(v('a22')+j*.5,.6,1500,.08) for j in range(3)]
# 2 投げれば すすむ
M_(tu.puka,s('b1')+.05,.42,v('b2')-.1,3);cut_('b2');off('b2',s('b3')-.02);whoosh(v('b2')+.2,.4,.12);cut_('b3');M_(tu.iku,s('b3')+.05,.62,v('b3a')-.1,3);whoosh(s('b3')+.95,.4,.35);rumble(s('b3')+1.0,s('b3')+3.4,.08);cut_('b3a');off('b3a',v('b4')-.1);rumble(s('b3a')+.05,e('b3a')+.3,.12)
cut_('b4');cut_('b5');thud(v('b5')+.0,.3);shut('b6');cut_('b7');thud(v('b7')+.92,.45);shut('b8');cut_('b9');guu(s('b9')+.9,.26);cut_('b10');cut_('b11');[plop(v('b11')-.05+j*.16,300+j*50,.22) for j in range(5)];thud(v('b11')+.92,.4);cut_('b12');cut_('b13')
# 3 おなら
cut_('c0');M_(tu.onara,s('c0')+.05,.60,s('c0')+1.28,2,fade=.03);onr(s('c0')+1.35,.9,.55,105,68,17);squeak(s('c0')+1.4,.3,420,.06);shut('c1');cut_('c2');off('c2',v('c4')-.1);cut_('c3');cut_('c4');M_(tu.onara,v('c4')-.1,.40,s('c5')+.02,3);whoosh(v('c4')+.4,.8,.18)
cut_('c5');pop(s('c5')+.4,520,.4);thud(s('c5')+.4,.5);cut_('c6');cut_('c7');M_(tu.tooku,s('c7')+.05,.7,s('c7')+1.1,2,fade=.05);onr(s('c7')+1.2,.55,.62);cut_('c8');thud(v('c8')+.72,.45);cut_('c9');off('c9',v('c10')-.1);slide(v('c9')+.1,1.8,300,520,.04);shut('c10')
cut_('c11');cut_('c12');cut_('c13');off('c13',v('c14')-.1);rumble(s('c13')+.1,s('c13')+1.6,.07);cut_('c14');boom(v('c14')-.05,.7);shut('c15')
cut_('c16');M_(tu.nemuri,s('c16')+.05,.95,v('c17')-.1,5,120);[paper(s('c16')+j*1.4,.5) for j in range(3)];cut_('c16a');paper(s('c16a'),.5);cut_('c16b');paper(s('c16b'),.5);squeak(v('c16b')+1.2,.2,700,.05)
cut_('c17');guu(e('c17')+.05,.12);cut_('c18');shut('c19');cut_('c20');boom(v('c20')-.05,.5);cut_('c21');thud(v('c21')+.42,.45);cut_('c22');rumble(s('c22')+.3,s('c22')+2.4,.16);slide(s('c22')+.3,2.1,160,420,.10);onr(s('c22')+2.6,.16,.20,210,170,40);cut_('c23')
# 4 光
cut_('d1');M_(tu.puka,v('d1')-.1,.40,v('d2')-.1,3);cut_('d2');sparkle(v('d2')-.05,6,.06);boom(v('d2')-.05,.4);cut_('d3');cut_('d4');cut_('d5');off('d5',s('d6')+.05);cut_('d6');tap(s('d6')+.7,.9,1200,.4);M_(tu.tooku,s('d6')+.8,.9,v('d8')-.1,2);cut_('d7');cut_('d8');boom(v('d8')-.05,.6);shut('d9')
cut_('d10');off('d10',s('d11')+.02);cut_('d11');[tap(s('d11')+.8+j*.17,.5,2600,.12) for j in range(7)];slide(s('d11')+1.9,.6,500,120,.10);cut_('d12');cut_('d13')
# 5 くつ
shut('e1');cut_('e2');cut_('e3');slide(v('e3')+.1,.8,200,420,.06);whoosh(e('e3')-.25,.4,.4);cut_('e4');M_(tu.iku,s('e4')+.05,.95,v('e5')-.1,4);whoosh(s('e4')+.02,.7,.3);shut('e5');cut_('e6');M_(tu.iku,v('e6')-.1,.42,e('e7')-.35,6,fade=.05);cut_('e6a');cut_('e7')
cut_('e8');M_(tu.mawaru,s('e8')+.05,.85,v('e9')-.1,5);shut('e9');[whoosh(s('e9')+.2+j*.5,.4,.12) for j in range(4)];cut_('e10');off('e10',v('e11')-.1);whoosh(v('e10')+.7,.5,.2);shut('e11');cut_('e12')
cut_('e13');M_(tu.mawaru,s('e13')+.05,.85,v('e14')-.1,7);cut_('e14');whoosh(s('e14')+.3,1.2,.12);cut_('e15');shut('e16');cut_('e17');cut_('e18');boom(v('e18')-.05,.5);whoosh(v('e18')+1.3,.5,.4);cut_('e19');thud(v('e19')+.0,.35);shut('e20')
# 6 ネコ
cut_('f1');off('f1',v('f2')-.1);plop(v('f1'),420,.3);cut_('f2');cut_('f3');cut_('f4');off('f4',s('f5')+.05);slide(v('f4')+.4,2.2,800,300,.05);cut_('f5');[shutter(s('f5')+.1+j*.6) for j in range(3)];cut_('f5a');boom(v('f5a')-.05,.4);thud(s('f5a')+.05,.3);cut_('f6');off('f6',v('f7')-.1)
cut_('f7');M_(tu.mawaru,s('f7')+.05,.50,v('f8')-.1,6);[whoosh(s('f7')+.1+j*.36,.3,.12) for j in range(6)];shut('f8');[whoosh(e('f8')+j*.36,.3,.12) for j in range(2)];cut_('f9');slide(v('f9')-.5,.6,300,900,.08);boom(v('f9')-.05,.6);cut_('f10');shut('f11')
# 7 しょうか器
cut_('g1');M_(tu.iku,v('g1')-.1,.36,s('g2')+.02,3);whoosh(v('g1')+1.2,.5,.3);cut_('g2');whoosh(s('g2')+.05,1.4,.25);thud(s('g2')+1.5,.9);squeak(s('g2')+1.55,.2,300,.08);shut('g3');cut_('g4');[clink(v('g4')-.05+j*.12,.05) for j in range(4)];thud(v('g4')+.52,.35)
cut_('g5');M_(tu.iku,v('g5')-.1,.40,e('g5')+.1,3);tap(e('g5')+.25,.9,900,.4);cut_('g6');gas(s('g6')+.5,2.9,.30);M_(tu.tobu,s('g6')+.55,.85,v('g7')-.1,4);shut('g7');cut_('g8');off('g8',v('g9')-.1);gas(s('g8')+.05,1.4,.05);shut('g9');cut_('g10');thud(v('g10')+.52,.4)
cut_('g11');M_(tu.tobu,s('g11')+.05,.95,e('g11')-1.6,6,fade=1.4);wind(s('g11'),e('g11')-.8,.06)
# 8 とおく（ほとんど無音）
M_(tu.tooku,s('h0')+1.0,1.15,v('h1')-.4,3,fade=1.0);cut_('h1');cut_('h2');cut_('h3');cut_('h4');M_(tu.tooku,v('h4')-.1,.75,v('h4a')-.1,2);cut_('h4a');cut_('h4b');cut_('h4c');cut_('h4d');M_(tu.yakiimo,v('h4d')-.1,.42,v('h4e')-.1,2);shut('h4e')
cut_('h5');sparkle(v('h5')+.5,4,.03);cut_('h6');slide(s('h6')+.1,1.9,900,420,.05);M_(tu.puka,s('h6')+.05,.7,v('h7')-.1,3);shut('h7');cut_('h8');off('h8',v('h9')-.1);cut_('h9');[squeak(v('h9')+j*.75,.2,600,.04) for j in range(2)];boom(e('h9')-.9,.3)
cut_('h10');M_(tu.baibai,v('h10')-.1,.62,v('h11')-.1,4);cut_('h11');cut_('h12');plop(v('h12')+.1,700,.12);shut('h13');cut_('h14');cut_('h15');cut_('h16');off('h16',v('h19')-.1);[thud(v('h16')+a,.3) for a in(.25,(e('h16')-v('h16'))*.5)];cut_('h17');cut_('h18');thud(v('h18')+.1,.3);shut('h19')
cut_('h20');gas(s('h20')+.4,1.1,.24);gas(s('h20')+2.2,1.2,.26);M_(tu.kaeru,s('h20')+2.3,1.05,v('h21')-.1,5,fade=.12);wind(s('h20')+3.2,s('h20')+7.5,.06);shut('h21');cut_('h22');gas(s('h22')+.02,1.45,.30);plop(s('h22')+1.6,360,.3);slide(s('h22')+1.7,.8,400,200,.05);shut('h23');cut_('h24');slide(v('h24')+.1,.5,300,700,.05);shut('h25')
# 9 なにもしない
cut_('j1');slide(v('j1')+.2,1.6,360,180,.03);cut_('j2');thud(v('j2')+.32,.3);cut_('j3');crickets(s('j3')+.2,s('j3')+2.8,.03);cut_('j4');cut_('j5');cut_('j6')
cut_('j7');M_(tu.nemuri,s('j7')+.1,1.25,s('j7')+9.35,6,fade=.12);[tap(s('j7')+.6+j*.5,.6,1700+(j%2)*200,.05) for j in range(17)];cut_('j8');thud(s('j8')+.02,1.0);clink(s('j8')+.02,.12);cut_('j9');cut_('j10');boom(v('j10')-.05,.6);cut_('j11');boom(v('j11')-.05,.7);cut_('j12');off('j12',v('j13a')-.1);cut_('j12a');cut_('j12b');cut_('j13');thud(v('j13')+.0,.3);cut_('j13a');clink(v('j13a')+.1,.06);cut_('j13b');clink(e('j13b')+.1,.08)
cut_('j14');cut_('j15');thud(v('j15')+.42,.6);cut_('j16');M_(tu.puka,s('j16')+.05,.95,v('j17')-.12,5);[shutter(s('j16')+.02+j*2.5) for j in range(3)];onr(s('j16')+.7,.45,.40);[whoosh(s('j16')+2.7+j*.5,.4,.12) for j in range(4)];gas(s('j16')+5.1,2.2,.16);shut('j17');cut_('j18');cues['stampT']=e('j18')+.3;thud(e('j18')+.3,1.2);M_(tu.yakiimo,e('j18')+.45,.6,s('k0')-.02,2)
# 10 やきいも
cut_('k0');M_(tu.yakiimo,s('k0')+.05,.9,v('k1')-.1,2);cut_('k1');M_(tu.yakiimo,v('k1')-.1,.42,e('k1')+.1,3,fade=.03);clink(e('k1')+.25,.16);tap(e('k1')+.25,1,2400,.5);shut('k2');cut_('k3');[drip(v('k3')+.9+j*.4,.10) for j in range(3)];cut_('k4');M_(tu.yakiimo,v('k4')-.1,.40,v('k5')-.1,3);gas(v('k4')+1.2,1.0,.07);shut('k5')
cut_('k5a');M_(tu.puka,s('k5a')+.05,.9,v('k6')-.15,3,104);cut_('k6');cut_('k7');[squeak(v('k7')+j*.45,.2,640,.04) for j in range(2)];cut_('k8');onr(s('k8')+2.1,.6,.62)
cut_('fin');M_(tu.kusu,s('fin')+.25,1.55,T-.2,8,fade=.4,fin=1.6);sparkle(s('fin')+4.5,7,.03,2093)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
