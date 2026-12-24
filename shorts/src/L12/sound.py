import sys;sys.path.insert(0,R+'/src/L12');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.36:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.7)
def clink(at,g=.10):
    for f,w in((2637,1),(3951,.6),(5274,.35)):q=tt(.9);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*7)*w,g)
def wa(at,d=2.,g=.2,a=.08):   # 大ぜいの声「わーー」。雑音から作る
    q=tt(d);x=nz(d,260,1500)+.6*nz(d,700,2600);x=x*(.75+.25*np.sin(2*np.pi*3.1*q+np.sin(q*7)))*np.minimum(1,q/a)*np.minimum(1,(d-q)/(d*.6));add(fx,at,x,g)
def zawa(a,z,g=.05):   # ざわざわ
    d=z-a;q=tt(d);x=nz(d,220,900)*(.6+.4*np.sin(2*np.pi*1.7*q)*np.sin(2*np.pi*.43*q+1));add(fx,a,x*np.minimum(1,q/.3)*np.minimum(1,(d-q)/.4),g)
def pon(at,g=.3,f=250):plop(at,f,g);add(fx,at,nz(.12,300,1800)*np.exp(-tt(.12)*30),g*.5)
def up(at,d=.6,g=.10,f=320):slide(at,d,f,f*2.4,g)
def kane(at,g=.10):ding(at,1568,g);ding(at+.09,2093,g*.9)   # 勝った音
def nya(at,g=.0):pass
# 先出し
zawa(s('o1'),v('o2'),.06);M_(tu.tame,s('o1')+.05,.75,v('o2')-.02,2,fade=.03);boom(v('o2')-.02,1.0);pon(v('o2'),.7,300);wa(v('o2'),2.4,.30,.02);[thud(s('o3')+.2+j*.13,.22-.012*j) for j in range(12)];zawa(s('o3'),e('o3'),.07);shut('o4');cut_('o5');thud(v('o5')+.4,0.31);zawa(s('o5'),e('o5')+.8,.035)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);[plop(s('ttl')+.12+j*.09,280+j*45,.25) for j in range(5)];thud(s('ttl')+1.0,.9);wa(s('ttl')+1.05,2.2,.12)
# 1 ドーナツ
M_(tu.tsukue,s('a0')+.1,.95,v('a1')-.1,3);sparkle(s('a0')+.9,6,.05);cut_('a1');M_(tu.tsukue,v('a1')-.1,.40,v('a2')-.1,2);shut('a2');cut_('a3');thud(s('a3')+.12,.5);boom(v('a3')-.05,.5);cut_('a3a');slide(v('a3a')-.1,.5,200,130,.05);cut_('a4');up(v('a4'),.4,.06)
cut_('a5');[tap(v('a5')+j*.33,.8,300,.3) for j in range(3)];cut_('a6');boom(s('a6')+.05,.6);pon(s('a6')+.12,.5,320);kane(s('a6')+.78,.10);shut('a7','a8');cut_('a9');squeak(v('a9')+.55,.2,300,.08);cut_('a10');thud(v('a10')+.6,0.25)
shut('a11');cut_('a12');M_(tu.kinchou,v('a12')-.3,.38,v('a13')-.1,2);shut('a13');cut_('a14');whoosh(e('a14')-.35,.7,.4);cut_('a15');M_(tu.shobu,s('a15')+.05,.8,s('ec1')-.02,3);[plop(s('a15')+.3+j*.21,260+(j*71)%240,.16) for j in range(15)]
# 2 全員集合
M_(tu.matsuri,s('b0')+.05,.95,v('b1')-.1,3);zawa(s('b0')+.6,e('b0'),.08);thud(s('b0')+2.4,.7);shut('b1');[squeak(v('b1')+.3+j*.4,.18,240,.05) for j in range(3)];cut_('b2');off('b2',v('b2a')-.1);[plop(v('b2')+.5+j*.14,300+j*60,.3) for j in range(4)]
cut_('b2a');zawa(s('b2a'),e('b2a'),.03);cut_('b3');off('b3',v('b4')-.1);[tap(v('b3')+.3+j*.06,.3,900+j*20,.05) for j in range(22)];thud(v('b3')+.55,0.25);shut('b4');cut_('b4a');[squeak(v('b4a')+j*.2,.12,520,.03) for j in range(4)];cut_('b4b');[thud(v('b4b')+.1+j*.22,.25) for j in range(6)];thud(v('b4b')+1.32,0.31);shut('b4c')
cut_('b5');[drip(v('b5')+.7+j*.4,.08) for j in range(3)];zawa(s('b5'),e('b5'),.03);cut_('b6');off('b6',v('b8')-.1);cut_('b7');[plop(v('b7')+.2+j*.12,240+j*22,.16) for j in range(7)];cut_('b8');boom(v('b8')-.05,.5);[drip(v('b8')+.8+j*.5,.14) for j in range(3)];shut('b9')
# 3 1回目
cut_('c1');M_(tu.tame,v('c1')-.1,.55,v('c2')-.06,2,fade=.03);cut_('c2');squeak(v('c2')-.05,.3,260,.09);cut_('c3');off('c3',s('c5')-.02);slide(v('c3')+.3,.8,300,700,.05);cut_('c4');[tap(v('c4')+j*.5,.6,1800,.06) for j in range(5)]
cut_('c5');M_(tu.hiroi,s('c5')+.05,.6,v('c6')-.1,2);[pon(s('c5')+.35+j*.42,.30-.02*j,320-j*16) for j in range(10)];cut_('c6');pon(v('c6')+.05,.3);shut('c7');cut_('c8');off('c8',v('c9')-.1);sparkle(v('c8')+.2,6,.05);cut_('c9');ding(e('c9')-.55,2093,.14)
cut_('c10');M_(tu.tsukue,v('c10')-.1,.36,e('c11')+.1,3);cut_('c11');cut_('c12');M_(tu.tame,v('c12')-.1,.6,s('c13')-.01,2,fade=.02);cut_('c13');boom(s('c13')+.02,1.0);pon(s('c13')+.05,.7,300);wa(s('c13')+.04,1.5,.24,.02);kane(s('c13')+.72,.12);shut('c14');cut_('c15');thud(v('c15')+.5,0.22)
cut_('c16');[thud(s('c16')+.3+j*.19,.30-.012*j) for j in range(16)];rumble(s('c16')+.3,s('c16')+4,.14);zawa(s('c16')+.4,e('c16'),.07);shut('c17');cut_('c18');thud(v('c18')+.05,0.25)
cut_('c19');[pon(s('c19')+a,.10,220) for a in(.3,1.1,1.9)];cut_('c20');off('c20',s('c21')-.02);cut_('c21');[pon(s('c21')+.1+a*4.2,.26*(1-a)+.04,240+int(a*997)%90) for a in(.0,.05,.11,.15,.22,.27,.34,.40,.47,.55,.62,.71,.80,.90)];M_(tu.hiroi,s('c21')+.3,.40,v('c22')-.1,2);cut_('c22');boom(v('c22')-.05,.4)
# 4 33回
cut_('d1');cut_('d2');thud(v('d2')+.52,0.43);shut('d3');cut_('d4');off('d4',s('d5')-.02);cut_('d5');M_(tu.tsukue,s('d5')+.05,.62,s('d5')+5.3,3,124)
for j in range(6):
    tap(s('d5')+j*1.0+.42,.9,2400,.35);whoosh(s('d5')+j*1.0+.5,.4,.22);plop(s('d5')+j*1.0+.62,520-j*50,.3)
cut_('d6');off('d6',v('d9')-.1);shutter(v('d6')-.05);cut_('d7');shutter(v('d7')-.05);cut_('d8');shutter(v('d8')-.05);shut('d9','d10');cut_('d11');M_(tu.shobu,s('d11')+.05,.85,v('d12')-.1,7,180)
D11=nx('d11')-s('d11') if 'nx' in globals() else 9.
for j in range(7):
    a=s('d11')+j*D11/7;whoosh(a,.25,.25);pon(a+.14,.5,300+j*14);kane(a+.42,.08)
shut('d12')
# 5 あいこ
cut_('e1');M_(tu.aiko,s('e1')+.05,.48,v('e2')-.1,3);cut_('e2');M_(tu.aiko,v('e2')-.1,.24,v('e4')-.1,4);cut_('e3');cut_('e4');off('e4',s('e5')-.02);cut_('e5');[ding(s('e5')+.3+j*.8,1046+j*262,.10) for j in range(3)];M_(tu.aiko,s('e5')+.05,.55,v('e6')-.1,3);thud(s('e5')+2.5,.4)
cut_('e6');off('e6',v('e8')-.1);zawa(s('e6'),e('e6'),.03);cut_('e7');[tap(v('e7')-.05+j*.075,.28,900+j*50,.08) for j in range(20)];shut('e8');cut_('e9');M_(tu.aiko,s('e9')+.02,.42,v('e10')-.1,2);cut_('e10');cut_('e11');thud(v('e11')+.52,0.37);shut('e12');cut_('e13');cut_('e14');up(v('e14'),.5,.04);cut_('e15');cut_('e16');M_(tu.aiko,s('e16')+.02,.48,s('ec3')-.02,2)
# 6 必勝法
cut_('f1');M_(tu.matsuri,s('f1')+.05,.36,v('f2')-.1,3);cut_('f2');zawa(s('f2'),e('f2'),.03);cut_('f3');sparkle(v('f3')+.3,9,.05);cut_('f4');thud(v('f4')-.02,0.31);cut_('f5');off('f5',v('f7')-.1);[slide(v('f5')+j*.4,.3,260+j*60,360+j*60,.05) for j in range(5)];cut_('f6');[tap(v('f6')+j*.33,.6,1200,.10) for j in range(6)];shut('f7');cut_('f8');M_(tu.kinchou,v('f8')-.1,.36,v('f9')-.1,2)
cut_('f9');off('f9',v('f10')-.1);slide(v('f9')+.2,1.0,220,520,.06);cut_('f10');boom(v('f10')+.55,.28);cut_('f11');off('f11',v('f12')-.1);thud(v('f11')+1.22,0.43);shut('f12');cut_('f13');thud(v('f13')+.85,0.25);cut_('f14');shut('f15')
cut_('f16');M_(tu.shobu,s('f16')+.05,.92,nx('f16')-.35,7,196,fade=.3)
for j in range(11):
    a=s('f16')+(nx('f16')-s('f16')-.5)*((j+.5)/11)**(1/1.45);pon(a,.5,280+j*18);kane(a+.05,.05);whoosh(a+.05,.35,.18)
cut_('f17');steps(s('f17')+.05,s('f17')+.5,.2,.2)
# 7 ひろい
wind(s('g0'),v('g2')-.2,.10);M_(tu.hiroi,s('g0')+.3,.85,v('g1')-.3,3,fade=.6);cut_('g1');cut_('g2');cut_('g2a');cut_('g3');off('g3',v('g4')-.1);slide(v('g3')+.2,.9,300,620,.05);shut('g4');cut_('g5');cut_('g6');M_(tu.aruku,s('g6')+.05,.9,v('g7')-.08,3,116,fade=.05);steps(s('g6')+.1,e('g6'),.45,.18);thud(s('g6')+.32,.4)
cut_('g7');pon(v('g7')-.02,.6,300);boom(v('g7')-.04,.6);kane(v('g7')+.45,.08);cut_('g8');thud(v('g8')+.72,0.22);shut('g9');cut_('g10');off('g10',s('g12')-.02);[plop(v('g10')+j*.1,420-j*9,.10) for j in range(12)];cut_('g11');cut_('g12');M_(tu.hiroi,s('g12')+.05,.7,v('g13')-.1,2);[plop(s('g12')+.1+j*1.03,380-j*50,.3) for j in range(3)]
cut_('g13');crickets(s('g13'),e('g14')+.6,.03);cut_('g14');cut_('g15');M_(tu.aruku,s('g15')+.05,1.0,nx('g15')-.05,6,112,fade=.5);[steps(s('g15')+a+.05,s('g15')+b-.64,.33,.15) for a,b in((0,1.1),(1.1,2.3),(2.3,3.7),(3.7,5.3),(5.3,7.2),(7.2,nx('g15')-s('g15')))]
for a in(0,1.1,2.3,3.7,5.3,7.2):thud(s('g15')+a+.12,.4)
for a in(1.1,2.3,3.7,5.3,7.2,nx('g15')-s('g15')):pon(s('g15')+a-.5,.4,280);kane(s('g15')+a-.38,.07)
crickets(s('g15')+4.3,e('g16')+.6,.03);cut_('g15a');M_(tu.hanbun,v('g15a')-.1,.36,e('g15b')+.3,3);cut_('g15b');sparkle(v('g15b')+.4,5,.03);cut_('g16')
# 8 決勝の あいて
cut_('h1');thud(v('h1')+.42,0.37);shut('h2');cut_('h3');crickets(s('h3'),e('h3')+.4,.03);cut_('h4');slide(v('h4')+.2,.9,300,620,.05);cut_('h5');cut_('h6');thud(v('h6')-.02,0.31);shut('h7');cut_('h8');[slide(v('h8')+.5+j*.7,.5,120,90,.06) for j in range(2)];shut('h8a')
cut_('h9');M_(tu.yoru,s('h9')+.05,1.25,nx('h9')+.2,6,fade=.8);steps(s('h9')+.1,e('h9'),.45,.12);crickets(s('h9'),s('h9')+8,.02);cut_('h10');cut_('h11');slide(s('h11')+.2,1.6,240,420,.04);[slide(s('h11')+.9+j*.8,.5,120,92,.05) for j in range(2)];cut_('h12');shut('h13')
cut_('h14');off('h14',v('h15')-.1);thud(v('h14')+.52,0.31);shut('h15');cut_('h16');plop(v('h16')+.3,260,.4);cut_('h17');ding(v('h17')+.02,1760,.08);shut('h18');cut_('h19');off('h19',v('h20')-.1);[plop(v('h19')+j*.22,300+j*80,.25) for j in range(2)];squeak(v('h19')+.72,.25,300,.09);shut('h20')
# 9 決勝戦
cut_('j1');M_(tu.kinchou,s('j1')+.05,.72,v('j2')-.05,3,fade=.03);wind(s('j1'),e('j1'),.05);shut('j2');cut_('j3');boom(s('j3')+.02,.7);whoosh(s('j3')+.05,.4,.3);plop(s('j3')+.95,200,.6);shut('j4');cut_('j5');cut_('j6');tap(v('j6')+.7,1,300,.3)
cut_('j7');M_(tu.fumi,s('j7')+.05,.95,v('j8')-.1,2);[plop(s('j7')+.3+j*.714,230+(j%2)*70,.22) for j in range(5)];shut('j8');cut_('j9');M_(tu.fumi,v('j9')-.1,.40,e('j9a')+.3,4);cut_('j9a');sparkle(v('j9a')+.7,5,.03);cut_('j10');M_(tu.kinchou,v('j10')-.1,.42,v('j11')-.06,2,fade=.03);[plop(v('j10')+(e('j10')-v('j10'))*a,f,.2) for a,f in((0,200),(.36,300),(.72,200))]
shut('j11');cut_('j12');whoosh(s('j12')+.05,1.9,.22);boom(s('j12')+2.25,1.1);rumble(s('j12')+2.3,s('j12')+3.1,.05);kane(s('j12')+3.25,.12);cut_('j13');wind(s('j13'),e('j13')+.4,.05);cut_('j14');thud(v('j14')+.32,0.37);shut('j15')
cut_('j16');M_(tu.yusho,s('j16')+.02,1.0,s('k0')-.05,4,fade=.4);wa(s('j16')+.02,4.2,.20,.05);[tap(s('j16')+.2+j*.19,.35,1500+(j*137)%900,.05) for j in range(28)]
# 10 ドーナツは だれのもの
cut_('k0');M_(tu.tsukue,s('k0')+.05,.95,v('k1')-.1,2);sparkle(s('k0')+.7,6,.05);cut_('k1');M_(tu.tsukue,v('k1')-.1,.42,v('k2')-.04,2,fade=.02);cut_('k2');squeak(v('k2')-.05,.25,300,.10);cut_('k3');cut_('k4');slide(v('k4')+.6,1.2,130,90,.10);cut_('k5');[tap(v('k5')+j*.42,.8,240,.3) for j in range(3)];cut_('k6');boom(s('k6')+.03,.8);pon(s('k6')+.05,.5,240);slide(s('k6')+.92,.7,420,160,.12);thud(s('k6')+.95,.5)
shut('k7');cut_('k8');cues['stampT']=e('k8')+.4;thud(e('k8')+.4,1.2);M_(tu.tsukue,e('k8')+.6,.6,s('m0')-.02,2)
cut_('m0');slide(s('m0')+.3,1.4,300,190,.04);cut_('m1');tap(v('m1')+.35,.9,1900,.4);whoosh(v('m1')+.4,.7,.2);shut('m2');cut_('m3');M_(tu.hanbun,v('m3')-.1,.38,v('m4')-.1,2);shut('m4');cut_('m5');M_(tu.hanbun,v('m5')-.1,.42,e('m6')+.7,4);cut_('m6');cut_('m7');cut_('m8');thud(v('m8')+.92,0.25)
cut_('m9');M_(tu.hanbun,s('m9')+.1,.75,v('m10')-.1,2);crickets(s('m9'),T-1,.02);cut_('m10')
cut_('fin');M_(tu.owari,s('fin')+.2,1.4,T-.2,7,fade=.4,fin=1.6);sparkle(s('fin')+5,7,.03,2093)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
