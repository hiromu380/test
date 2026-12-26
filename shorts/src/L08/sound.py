import sys;sys.path.insert(0,R+'/src/L08');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.38:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.8)
def kn(*ks):
    for k in ks:hei(k)
def rain(a,z,g=.10):d=z-a;q=tt(d);add(fx,a,nz(d,900,7000)*np.minimum(1,np.minimum(q/.3,(d-q)/.3)),g)
def ice(at,g=.10):   # こおる「ピキッ」
    for f,w,o in((3100,1,0),(4300,.7,.03),(5200,.5,.07)):q=tt(.35);add(fx,at+o,np.sin(2*np.pi*f*q)*np.exp(-q*22)*w,g)
def dial(a,z,n=8):   # つまみ「カチカチ」
    for i in range(n):tap(a+(z-a)*i/(n-1),.5,1500-i*60,.2)
def tonton(at,g=.8):knock(at,g);knock(at+.24,g*.9)
# 先出し
M_(tu.hoshi,s('o1')+.05,.8,v('o2')-.1,2,fade=.4);cut_('o2');kn('o2');cut_('o3');boom(v('o3')-.05,.7);cut_('o4');kn('o4');thud(v('o4')+.5,.45);shut('o5')
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.2,1.0);slide(s('ttl')+.9,2.4,1500,160,.06);wind(s('ttl')+.8,s('a0')-.2,.22);[ice(s('ttl')+1.6+j*.4,.05) for j in range(4)]
# 1 雨
rain(s('a0'),e('a2')+.7,.09);M_(tu.kota,s('a0')+.1,.70,v('a1')-.15,3);M_(tu.kota,v('a1')-.15,.36,v('a2')-.1,4,fade=.1);shut('a3')
cut_('a4');ring(s('a4')+.1);ring(s('a4')+.95);tap(v('a4')-.12,.6,220,.2);off('a4',v('a5')-.05,.5);shut('a5');cut_('a6');kn('a6');thud(v('a6')+.3,.4);cut_('a7')
off('a7',v('a9')-.1);cut_('a8');sparkle(v('a8')+.35,5,.05);shut('a9');cut_('a10');slide(s('a10')+.1,.5,1200,260,.08);thud(s('a10')+.6,.55);shut('a11');cut_('a12');off('a12',v('a13')-.1);thud(v('a12')+.6,.45);shut('a13')
# 2 雪
dial(s('b0')+.4,s('b0')+1.7);M_(tu.yuki,s('b0')+2.15,.75,v('b1')-.1,2);shut('b1');M_(tu.yuki,v('b1')+1.0,.38,s('b4')-.05,6);kn('b3');cut_('b4');M_(tu.yuki,s('b4')+.02,.72,s('b5'),3);slide(s('b4')+.1,2.2,300,500,.05);[crunch(s('b4')+.2+j*.45,2,.15,.16,.1) for j in range(5)]
cut_('b5');wind(s('b5'),e('b6'),.10);tonton(s('b5')+1.2,.8);kn('b6');M_(tu.kota,v('b7')-.05,.36,s('b8'),4);boom(v('b7')-.05,.5);plop(s('b7')+.5,300,.25)
cut_('b8');M_(tu.yuki,v('b8')-.05,.40,v('b9')-.3,3);pop(v('b8'),420);cut_('b9');[drip(s('b9')+.2+j*.5,.25) for j in range(4)];slide(v('b9'),1.4,700,220,.05);shut('b10');cut_('b11');kn('b11');thud(v('b11')+.2,.5);ice(v('b11')+.7,.06)
cut_('b12');M_(tu.yuki,s('b12')+.05,.32,v('b12')+1.05,2);[whoosh(v('b12')+1.15+j*.2,.2,.2) for j in range(3)];cut_('b13');kn('b13');off('b13',v('b14')-.1);[pop(v('b13')+.2+j*.12,480+j*50,.08) for j in range(5)];cut_('b14');whoosh(v('b14'),1.0,.18);cut_('b15');M_(tu.kira,v('b15')-.1,.36,v('b16')-.1,2);cut_('b16');kn('b16');thud(v('b16')+.6,.35);shut('b17')
# 3 きらきら
M_(tu.kira,s('c0')+.1,1.0,v('c1')-.15,3,fade=.4);sparkle(s('c0')+1.0,7,.04);sparkle(s('c0')+2.8,7,.035,2093);M_(tu.kira,v('c1')-.15,.55,v('c4')-.05,5,fade=.06);kn('c2');[ice(v('c3')+.6+j*.2,.05) for j in range(5)];cut_('c4');sparkle(v('c4')+.1,6,.05,2093);cut_('c5');kn('c5');shut('c6')
cut_('c7');M_(tu.koge,s('c7')+.05,.5,s('c7')+1.25,2);patter(s('c7')+.05,s('c7')+1.25,.25,.11);bark(s('c7')+.35,.4);[squeak(s('c7')+1.45+j*.09,.07,2200,.03) for j in range(9)];cut_('c8');[squeak(v('c8')+.1+j*.12,.07,2000,.012) for j in range(9)];kn('c9');cut_('c10');boom(v('c10')-.05,.5);M_(tu.kota,v('c10')-.05,.34,s('c12'),5);kn('c11');bark(e('c10')+.2,.3)
cut_('c12');whoosh(s('c12')+.35,.8,.5);q=s('c12')+.9;fzz=tt(1.6);add(fx,q,nz(1.6,2500,9000)*np.exp(-fzz*2.4)*np.minimum(1,fzz*20),.30);sparkle(q+.5,8,.05,2093);M_(tu.kira,s('c12')+.9,.7,s('c13')-.05,1,5);shut('c13');cut_('c14');off('c14',v('c15')-.1);[ice(v('c14')+.5+j*.13,.04) for j in range(7)]
cut_('c15');M_(tu.kota,v('c15')-.1,.36,s('c16')+.05,2);cut_('c16');tap(s('c16')+.75,1.2,1500);ice(s('c16')+.76,.12);cut_('c17');cut_('c18');kn('c18');[(tap(e('c18')+a,1.1,900+j*120),thud(e('c18')+a,.5)) for j,a in enumerate((.2,.75,1.3))];shut('c19')
# 4 −40度
wind(s('d1'),e('d2')+.2,.09);cut_('d1');thud(v('d1')+.1,.5);cut_('d3');off('d3',v('d4')-.1);slide(v('d3')+.1,1.1,900,300,.06);ding(m['d3b']+.2,1760,.07);sparkle(m['d3b']+.4,5,.05);shut('d4');bgm(v('d4')-.05,tu.kira(bk(),2,5),.45,cut=nx('d4'),fade=.05)
cut_('d5');M_(tu.kota,v('d5')-.1,.30,s('d6'),3);cut_('d6');wind(s('d6'),v('d7')-.1,.14);kn('d6');thud(m['d6b']+.15,.6);cut_('d7');cut_('d8');thud(v('d8')-.05,.45);cut_('d9','d10');wind(s('d10'),v('d11')-.1,.15);kn('d10');thud(v('d10')+.2,.5);pop(m['d10b']+.1,500);cut_('d11');M_(tu.koge,v('d11')-.05,.26,v('d12')-.1,3,-5);kn('d12')
cut_('d13');wind(s('d13'),e('d14')+.2,.10);tonton(s('d13')+1.1,.8);kn('d14');shut('d15');cut_('d16');[squeak(s('d16')+.15+j*.12,.07,2000,.02) for j in range(12)];cut_('d17');M_(tu.kota,v('d17')-.05,.34,s('ec4')-.1,4);plop(v('d17')+1.0,300,.25)
# 5 地球の記録
dial(s('e0')+.3,s('e0')+2.0,10);wind(s('e0')+1.0,s('e0')+2.8,.18);M_(tu.tai,s('e1')+.05,.62,v('e2')-.1,4,fade=.3);wind(s('e1'),e('e3')+.2,.10);kn('e1');thud(v('e1')+.25,.7);cut_('e2','e3');thud(v('e3')+.1,.25)
cut_('e4');wind(s('e4'),e('e7')+.6,.09);tonton(s('e4')+1.1,1.0);kn('e5');cut_('e6');M_(tu.tai,v('e6')-.1,.35,v('e8')-.1,3,-2);kn('e7');shut('e8');[squeak(v('e8')+.95+j*.13,.09,1500+j*90,.04) for j in range(5)]
cut_('e9');M_(tu.tai,s('e9')+.05,.55,v('e10')-.1,2,-5,fade=.3);rumble(s('e9')+.2,e('e9')+.8,.12);cut_('e10');M_(tu.koge,v('e10')-.05,.34,s('e11')+.5,2);cut_('e11');whoosh(s('e11')+.2,.35,.4);creak(s('e11')+.5,.9,.45);tap(s('e11')+.52,.8,300);cut_('e12');kn('e13');off('e13',v('e14')-.1);creak(v('e13')+1.4,.6,.2)
cut_('e14');kn('e14');[ice(v('e14')+.45+j*.1,.13) for j in range(3)];boom(v('e14')+.5,.5);shut('e15');cut_('e16');off('e16',v('e17')-.1);[ice(v('e16')+1.25+j*.2,.06) for j in range(4)]
hum(s('e14'),v('e17')+.9,.006,100);kn('e17');cut_('e18');[beep(s('e18')+.05+j*.16,120,.07,.10) for j in range(3)];powerdown(s('e18')+.5,1.0,.34);cut_('e19');boom(v('e19')+.3,.5);[squeak(v('n1')-.1+j*.12,.07,2100,.014) for j in range(9)];cut_('n2');kn('n2');slide(s('n2')+.05,.5,900,300,.07);slide(s('n3')+.25,.75,1400,200,.12);thud(s('n3')+1.02,1.3);rumble(s('n3')+1.0,s('n3')+1.6,.4);[ding(s('n3')+2.0+j*.12,1319+j*220,.05) for j in range(3)];cut_('n4');cut_('n5');off('n5',v('n6')-.1);thud(v('n5')+.55,.4);pop(m['n5b']+.1,480);cut_('n6')
cut_('e21');M_(tu.nami,v('e21')-.1,.40,v('e22')-.1,3,fade=.2);[ding(v('e21')+.95+j*.12,1047+j*130,.04) for j in range(5)];[pop(m['e21b']+.05+j*.07,300+j*40,.07) for j in range(5)];cut_('e22');M_(tu.nami,v('e22')-.1,.44,v('e20')-.3,2);M_(tu.nami,v('e20')-.3,.75,s('ec5')-.1,2);[pop(v('e22')+1.0+j*.11,260+j*30,.12) for j in range(4)]
# 6 空気の雨
M_(tu.ao,s('f0')+.1,.95,v('f1')-.1,3,fade=.4);rain(s('f0')+.6,e('f8')+.5,.10);[plop(s('f0')+1.0+j*.33+(j%3)*.07,500+(j*137)%400,.10,(j%5-2)*.2) for j in range(9)];M_(tu.ao,v('f1')-.1,.36,v('f3')-.1,2);kn('f2');shut('f3');cut_('f4');kn('f4');off('f4',v('f5')-.1);slide(m['f4b'],1.2,800,240,.06);plop(m['f4b']+1.1,240,.3)
cut_('f5');M_(tu.ao,v('f5')-.1,.40,v('f7')-.05,3);kn('f6');cut_('f7','f8');kn('f8');thud(v('f8')+.5,.5);shut('f9');cut_('f10');[tap(s('f10')+.4+j*.5,.5,1500-j%2*300,.2) for j in range(4)];whoosh(v('f11')-.05,.35,.35);cut_('f11');[squeak(s('f11')+.1+j*.25,.12,900,.012) for j in range(2)]
cut_('f12');M_(tu.koge,s('f12')+.05,.30,v('f13')-.4,2);[tap(s('f12')+.45+j*.15,.8,520) for j in range(2)]
cut_('f13')   # ここから外は無音
cut_('f17');kn('f16','f17');off('f17',e('f17')+.5);[pop(v('f17')+.3+j*.28,420,.05) for j in range(4)];thud(m['f17b']+.1,.5);cut_('f18');kn('f19');beep(e('f19')+.1,1400,.07,.06);beep(e('f19')+.22,1400,.07,.06)
# 7 空気の雪
M_(tu.hoshi,s('g0')+.1,1.1,v('g1')-.15,2,fade=.5);M_(tu.hoshi,v('g1')-.15,.62,v('g5')-.1,6,fade=.06);kn('g2');cut_('g5');kn('g6');off('g6',v('g7')-.1);slide(v('g6')+.2,1.2,200,620,.08);thud(v('g6')+1.05,.55);shut('g7');cut_('g8');M_(tu.kota,v('g8')-.1,.32,s('g10'),4);cut_('g9');kn('g9');whoosh(s('g9')+.05,.5,.25)
cut_('g10');D=nx('g10')-s('g10')-1.3;bubbles(s('g10')+.2,s('g10')+D*.6,.14);bubbles(s('g10')+D*.5,s('g10')+D,.34);slide(s('g10')+.5,D-.5,180,900,.10);boom(s('g10')+D-.02,1.3);rumble(s('g10')+D,s('g10')+D+1.0,.7);whoosh(s('g10')+D,.9,.9);thud(s('g10')+D+.7,.8);shut('g11');cut_('g12');kn('g12');off('g12',v('g13')-.2);slide(v('g12')+.7,1.0,240,760,.07);cut_('g13');[plop(e('g13')+.35+j*.3,260,.2) for j in range(2)]
# 8 いちばん下
M_(tu.zero,s('h0')+.1,.8,v('h1')-.1,1,fade=.6);kn('h1','h2');thud(v('h1')+.4,.4);[squeak(s('h2')+.2+j*.14,.07,2300,.008) for j in range(12)];cut_('h5','h6');kn('h6');[(squeak(s('h6')+.1+j*.12,.07,2300,.012),tap(s('h7')+.05+j*.13,.35,900+j%2*300,.2)) for j in range(15)];kn('h8');shut('hb');cut_('hc');whoosh(s('hc')+.2,.7,.35);plop(s('hc')+1.35,300,.25);M_(tu.kota,s('hc')+.1,.40,v('h4')-.1,4);cut_('h4');kn('h4')
cut_('h10');kn('h10');thud(v('h10')+.25,.3);thud(m['h10b']+.1,.42);cut_('h11','h12');cut_('h13');kn('h13','h14');off('h13',v('h15')-.1);[pop(v('h13')+.2+j*.12,500+(j*70)%300,.04) for j in range(10)];thud(v('h14')+1.35,.7);cut_('h15');kn('h16');off('h16',v('h17')-.1);slide(v('h16')+.1,1.5,300,2200,.06);cut_('h17');boom(v('h17')-.05,.5)
cut_('h18');M_(tu.nami,s('h19')-.1,.55,v('h20')-.1,3,fade=.4);sparkle(v('h19')+.55,6,.04);shut('h20')
# 9 もどる
dial(s('j0')+.1,s('j0')+1.4,12);M_(tu.modo,s('j0')+1.5,.95,v('j1')-.1,5,fade=.3);bubbles(s('j0')+1.7,s('j0')+4.0,.22);wind(s('j0')+2.2,nx('j0'),.35);powerup(s('j0')+4.2,.9,.16);rain(s('j0')+5.6,e('j8')+.3,.08)
slide(s('j0')+4.7,1.0,300,1300,.09);cut_('j1a');kn('j1a');shut('j1');bark(v('j1')+.9,.3);M_(tu.kota,s('j2')+.05,.40,v('j6')-.1,7);kn('j2','j3','j6');[crunch(s('j2')+.3+j*.5,1,.2,.15,.1) for j in range(5)];patter(s('j4')+.1,nx('j4'),.18,.12);bark(s('j4')+.5,.35);cut_('j6');thud(v('j6')+.1,.4);cut_('j7');boom(v('j7')-.05,.6);shut('j8')
cut_('j9');[tap(v('j9')+.4+j*.42,.35,1500) for j in range(4)];cut_('j10');M_(tu.hatsu,s('j10')+.2,.95,v('j11')-.2,2,fade=.4);sparkle(s('j10')+1.0,6,.03,2093);M_(tu.hatsu,v('j11')-.2,.55,e('j11')+1.5,3,fade=.5)
cut_('j12');kn('j12');cut_('j13');slide(s('j13')+.2,.6,500,240,.05);cut_('j14');cues['stampT']=e('j14')+.3;thud(e('j14')+.3,1.2);kn('j14');cut_('j15');M_(tu.gt,v('j15')-.1,.36,s('k1')+1.0,4);kn('j16')
# 10 トントン
tonton(s('k1')+1.15,.8);cut_('k2');pop(s('k2')+.1,360,.2);kn('k2');shut('k3')
wind(s('fin'),T-.4,.08);M_(tu.hatsu,s('fin')+.2,1.0,T-.2,5,fade=.4,fin=1.4);patter(s('fin')+1.2,s('fin')+2.6,.10,.12);bark(s('fin')+2.8,.25)
eyecatch(8,lambda k:tu.hold(b+f'h{k}x',k))
