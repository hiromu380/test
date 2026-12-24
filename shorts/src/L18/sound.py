import sys;sys.path.insert(0,R+'/src/L18');sys.modules.pop('tunes',None);import tunes as tu
exec(open(R+'/src/long/sfx.py').read())
_c=[0]
def bk():_c[0]+=1;return f'{b}{_c[0]:02d}'
def M_(f,at,g,cut,*a,fade=.2,fin=0,**k):bgm(at,f(bk(),*a,**k),g,cut=cut,fade=fade,fin=fin)
of=music.office(b+'of');off=lambda k,to,g=.36:bgm(v(k)-.1,of,g,cut=to,fade=.08)
def shut(*ks):
    for k in ks:cut_(k);boom(v(k)-.05,.7)
def nami(a,z,g=.03):   # 岸の ちゃぷちゃぷ
    d=z-a;q=tt(d);x=nz(d,200,1500)*(.5+.5*np.sin(q*2.3+np.sin(q*.9)))**2;add(fx,a,x*np.minimum(1,np.minimum(q/.4,(d-q)/.4)),g)
    [plop(a+.5+j*.83+.2*np.sin(j*2.1),360+(j*97)%200,g*.9,((j*3)%5-2)*.12) for j in range(int((d-.8)/.83))]
def basya(at,g=.4,d=1.1):   # ばしゃーん
    q=tt(d);add(fx,at,nz(d,300,5200)*np.exp(-q*4.2)*np.minimum(1,q*60),g*.55);plop(at,170,g);[plop(at+.12+j*.09,480+(j*170)%500,g*.25*(1-j*.1),((j*3)%5-2)*.15) for j in range(7)]
def pisha(at,g=.14):q=tt(.14);add(fx,at,nz(.14,900,6000)*np.exp(-q*26),g);plop(at,420,g*.7)
def hashiri(a,z,d=.14,g=.13):[pisha(a+j*d,g*(1 if j%2 else .8)) for j in range(int((z-a)/d))]
def tori(a,z,g=.02):   # 小鳥
    [squeak(a+j*1.7+k*.13+.4*np.sin(j),.09,3600+500*np.sin(j*2+k),g) for j in range(int((z-a)/1.7)) for k in range(3)]
def poko(at,g=.3,f=230):plop(at,f,g);tap(at,g*.4,500,.05)
def jet(a,z,g=.08):d=z-a;q=tt(d);x=nz(d,140,1600)*(.75+.25*np.sin(2*np.pi*23*q));add(fx,a,x*np.minimum(1,np.minimum(q/.12,(d-q)/.2)),g)
def awa(a,z,g=.06):[plop(a+j*.06,240+(j*137)%420,g*(1+((j*5)%4)/3),((j*3)%7-3)*.1) for j in range(int((z-a)/.06))]
def tyapu(at,g=.2):plop(at,300,g);pisha(at+.03,g*.4)
def kane(at,g=.10):ding(at,1568,g);ding(at+.09,2093,g*.9)
def moeru(a,z,g=.03):d=z-a;q=tt(d);x=nz(d,60,420)*(.8+.2*np.sin(q*5.1+np.sin(q*2.3)));add(fx,a,x*np.minimum(1,np.minimum(q/.3,(d-q)/.3)),g)   # 太陽の ごうごう
def jyu(at,d=1.2,g=.16):q=tt(d);add(fx,at,nz(d,1800,9000)*np.exp(-q*3/d)*np.minimum(1,q*50),g)   # じゅわー
def kachi(a,z,d=.5,g=.09):[tap(a+j*d,g*(1 if j%2 else .7),1900,.02) for j in range(int((z-a)/d))]
def furu(a,z,g=.02):[tap(a+j*.055,g,2600,.02) for j in range(int((z-a)/.055))]   # ふるえ
def koin_(at,g=.06,p=0):   # 1円玉「ちりん」
    q=tt(.4);k=1+.06*np.sin(at*37);add(fx,at,(np.sin(2*np.pi*3150*k*q)+.6*np.sin(2*np.pi*4720*k*q)+.35*np.sin(2*np.pi*6900*k*q))*np.exp(-q*16),g,p)
def jara(a,z,g=.05,d=.045):   # じゃらじゃら
    [koin_(a+j*d+.02*np.sin(j*7.1),g*(.5+.5*abs(np.sin(j*3.7))),((j*5)%7-3)*.13) for j in range(int((z-a)/d))];q=tt(z-a);add(fx,a,nz(z-a,2500,9000)*(.6+.4*np.sin(q*31)*np.sin(q*7.3))*np.minimum(1,np.minimum(q/.15,(z-a-q)/.25)),g*.55)
def deru(a,z,g=.10):q=tt(z-a);x=nz(z-a,50,260)*(.6+.4*np.sin(2*np.pi*19*q));add(fx,a,x*np.minimum(1,np.minimum(q/.2,(z-a-q)/.25)),g)   # エンジン
def aruku(a,z,d=.39,g=.10):[tap(a+j*d,g*3,190 if j%2 else 230,.10) for j in range(int((z-a)/d))]
def nobori(a,z,d=.26,g=.09):[tap(a+j*d,g*3,(210,250)[j%2]+j%8*6,.09) for j in range(int((z-a)/d))]   # 木の階段
def haa(a,z,g=.035,d=.9):   # 宇宙服の いき
    for j in range(int((z-a)/d)):q=tt(d*.8);add(fx,a+j*d,nz(d*.8,500,2600)*np.sin(np.pi*q/(d*.8))**2,g*(1 if j%2 else .7))
def jizz(at,d=.8,g=.05):q=tt(d);add(fx,at,nz(d,2600,8000)*(.5+.5*np.sign(np.sin(q*170)))*np.minimum(1,(d-q)*8),g)   # 日ざし
def hibana(a,z,g=.07):q=tt(z-a);add(fx,a,nz(z-a,1500,9000)*(.6+.4*np.sin(q*83))*np.exp(-q*.7)*np.minimum(1,np.minimum(q/.05,(z-a-q)/.3)),g)   # ブレーキ
def goro(a,z,g=.10,f=95):d=z-a;q=tt(d);x=nz(d,60,420)*(.55+.45*np.sin(2*np.pi*(5*q+2*q*q/max(d,1))));add(fx,a,x*np.minimum(1,np.minimum(q/.1,(d-q)/.12)),g)   # ごろごろ
def koro_(a,z,d=.17,g=.10):[tap(a+j*d,g*3*(1 if j%3 else 1.5),520+j%3*90,.05) for j in range(int((z-a)/d))]   # ころころ
def kokeko(at,g=.10):
    for t0,d,a,z in((0,.16,620,760),(.20,.14,760,900),(.38,.62,980,700)):q=tt(d);f=a*(z/a)**(q/d);x=np.sin(2*np.pi*np.cumsum(f)/SR);add(fx,at+t0,(np.sign(x)*.4+x*.6+.3*np.sin(3*2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*np.minimum(1,q/d))**.5,g)
def don_(at,g=.5):boom(at,g);tap(at,g*.8,140,.12)

# 先出し
M_(tu.kaku,s('o0')+.02,.75,v('o1')-.08,2,138,fade=.05);slide(s('o0')+.2,1.8,280,760,.07);boom(s('o0')+2.6,.8);shut('o1');cut_('o2');boom(v('o2')+.12,.28);shut('o3');goro(s('o3'),e('o3')+.2,.10)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.0,.9)
# 1 へや
M_(tu.heya,s('a0')+.05,1.0,s('a0')+3.0,2,92);koro_(s('a0')+1.4,s('a0')+2.7,.16,.07);slide(s('a0')+2.7,.33,700,240,.08);thud(s('a0')+3.05,.55);koro_(s('a0')+3.6,s('a0')+5.0,.18,.07);cut_('a1')
cut_('a2');M_(tu.heya,s('a2')+.02,.8,s('a2')+1.0,1,104);koro_(s('a2')+1.05,s('a2')+2.55,.13,.07);knock(s('a2')+2.62,.35);shut('a3');cut_('a4');off('a4',v('a5')-.1);cut_('a5');boom(v('a5')-.05,.4);cut_('a6');[tap(v('a6')+.1+j*.12,.3,900,.04) for j in range(4)];cut_('a7');shut('a8')
cut_('a9');M_(tu.kaku,s('a9')+3.45,1.0,s('a10')+.2,2,132,fade=.05);rumble(s('a9')+1.2,s('a9')+3.4,.35);[squeak(s('a9')+1.4+j*.42,.35,260+j*60,.05) for j in range(5)];thud(s('a9')+3.42,1.3);sparkle(s('a9')+3.5,9,.05)
cut_('a10');rumble(s('a10'),s('a10')+1.3,.4);slide(s('a10')+.5,.8,500,220,.06);goro(s('a10')+.6,s('a10')+2.4,.09);cut_('a11');[tap(v('a11')+j*.17,.35,220,.07) for j in range(6)];shut('a12');cut_('a13');boom(v('a13')-.05,.4);shut('a14');cut_('a15');off('a15',v('a16')-.1);cut_('a16');pop(v('a16')+1.0,420,.14);cut_('a17');shut('a18')
# 2 さかみち
cut_('b0');M_(tu.noboru,s('b0')+.05,1.0,v('b1')-.1,3,116);aruku(s('b0')+.1,e('b0')-.2,.45,.10);cut_('b1')
cut_('b2');tap(s('b2')+.72,.4,300,.05);goro(s('b2')+.8,s('b2')+2.7,.10);koro_(s('b2')+.9,s('b2')+2.7,.14,.05);shut('b3');hashiri(s('b3'),e('b3')+.1,.17,.06)
cut_('b4');M_(tu.korogari,s('b4')+.02,.95,v('b5')-.08,4,180);[pop(s('b4')+.5+j*.6,420+j*70,.10) for j in range(5)];goro(s('b4')+.2,e('b4'),.05);aruku(s('b4'),e('b4'),.18,.05);shut('b5')
cut_('b5a');off('b5a',v('b5b')-.1);cut_('b5b');cut_('b5c');slide(v('b5c')-.02,.5,500,800,.05);thud(v('b5c')+.5,.25);shut('b6');cut_('b7');off('b7',v('b10')-.1);[slide(v('b7')+.9+j*.07,.4,700,300,.02) for j in range(6)];cut_('b8');cut_('b9');slide(v('b9')+.2,1.5,400,620,.05);cut_('b10');cut_('b11');boom(v('b11')+.05,.35);shut('b12');cut_('b13');slide(v('b13')+.2,1.4,300,900,.05);cut_('b14')
# 3 海
cut_('c0');goro(s('c0'),s('c0')+2.5,.08);hashiri(s('c0'),s('c0')+2.2,.18,.06);M_(tu.umi,s('c0')+2.2,1.0,v('c1')-.08,2,84,fade=.3);nami(s('c0')+.3,e('c1'),.03);shut('c1')
cut_('c2');M_(tu.umi,s('c2')+.02,1.1,v('c3')-.08,2,92);slide(s('c2')+.3,2.4,220,440,.05);nami(s('c2'),e('c3'),.03);shut('c3');cut_('c4');off('c4',s('c5a')-.05);awa(v('c4')+.3,v('c4')+1.6,.02);cut_('c5');thud(v('c5')+.22,.3)
cut_('c5a');nami(s('c5a'),e('c5b'),.025);cut_('c5b');cut_('c5c');off('c5c',v('c6')-.1);slide(v('c5c')+.2,.8,500,700,.03);cut_('c6');cut_('c7');thud(v('c7')-.03,.35);cut_('c8');cut_('c9');off('c9',v('c10')-.1);slide(v('c9')+.4,1.6,600,120,.07);awa(v('c9')+.5,v('c9')+2.0,.03);thud(v('c9')+2.0,.35);shut('c10')
cut_('c11');nami(s('c11'),e('c11'),.025);cut_('c12');cut_('c13');boom(v('c13')-.05,.4);cut_('c14');slide(v('c14')-.1,.45,900,300,.07);plop(v('c14')+.36,200,.35);cut_('c15')
cut_('c16');nami(s('c16'),e('c16'),.02);cut_('c17');off('c17',s('c18')-.02);[pop(v('c17')+.3+j*.08,500+j*25,.05) for j in range(14)];thud(v('c17')+1.4,.3)
cut_('c18');M_(tu.umi,s('c18')+.02,.9,s('c18')+1.65,1,84,fade=.04);[whoosh(s('c18')+.05+j*.6,.55,.12) for j in range(3)];nami(s('c18'),e('c19'),.025);slide(s('c18')+1.7,.45,300,900,.08);thud(e('c18')-.15,.6);shut('c19')
# 4 わっか
cut_('d0');off('d0',s('d1')-.02);slide(v('d0')+1.2,1.0,500,1000,.05);thud(v('d0')+1.6,.3);cut_('d1');M_(tu.wakka,s('d1')+.02,.72,v('d3')-.1,4,132);whoosh(s('d1')+.2,1.6,.10);cut_('d2');cut_('d3');off('d3',s('d6')-.02);cut_('d4');cut_('d5');thud(v('d5')+.5,.3);thud(v('d5')+1.9,.45)
cut_('d6');M_(tu.wakka,s('d6')+.02,.9,v('d7')-.08,2,156);[pop(s('d6')+.1+j*.09,330+j*22,.11) for j in range(17)];[pop(s('d6')+1.7+j*.08,620,.09) for j in range(6)];shut('d7')
cut_('d7a');awa(s('d7a')+.1,e('d7a'),.03);[drip(s('d7a')+.6+j*.9,.14) for j in range(3)];shut('d7b');cut_('d7c');slide(v('d7c')+.2,.6,700,700,.04);off('d7c',s('d8')-.02);cut_('d8');slide(s('d8')+.3,.7,400,240,.07);thud(s('d8')+1.1,.7);sparkle(s('d8')+1.2,6,.04);shut('d9')
cut_('d10');M_(tu.shiai,s('d10')+.02,.9,v('d11')-.08,4,160);[(tap(s('d10')+.3+i*.55,.7,190,.06),goro(s('d10')+.4+i*.55,s('d10')+1.3+i*.55,.04),thud(s('d10')+1.45+i*.55,.3),beep(s('d10')+1.5+i*.55,2300,.12,.03)) for i in range(6)];shut('d11');cut_('d12');thud(v('d12')-.05,.5);shut('d13');cut_('d14');off('d14',v('d15')-.1);cut_('d15')
cut_('d16');M_(tu.shiai,s('d16')+.02,.9,v('d17')-.08,4,160,2);[(tap(s('d16')+.3+i*.55,.7,190,.06),goro(s('d16')+.4+i*.55,s('d16')+1.3+i*.55,.04),thud(s('d16')+1.45+i*.55,.3),beep(s('d16')+1.5+i*.55,2300,.12,.03)) for i in range(6)];cut_('d17');cut_('d18');thud(v('d18')-.05,.5);cut_('d19')
# 5 朝と 月
cut_('e0');crickets(s('e0')+.1,s('e0')+2.65,.025);M_(tu.yoru,s('e0')+.05,.8,s('e0')+2.66,1,70,fade=.05);boom(s('e0')+2.7,.9);jizz(s('e0')+2.7,.9,.05);kokeko(s('e0')+3.05,.11);shut('e1')
cut_('e2');M_(tu.yoru,s('e2')+.05,.9,v('e3')-.08,1,88);slide(s('e2')+.3,2.2,300,520,.05);shut('e3');[(squeak(v('e3')+.4,.2,900,.05),bark(v('e3')+.65,.25),squeak(v('e3')+.95,.25,700,.05))];cut_('e4');off('e4',v('e5')-.1);cut_('e5');tori(s('e5'),e('e5'),.015);cut_('e6');crickets(v('e6'),e('e6')+.4,.02)
shut('e6a');cut_('e6b');[[beep(s('e6b')+.1+j*.9+i*.07,1180 if i%2 else 1480,.06,.05) for i in range(8)] for j in range(3)];crickets(s('e6b'),e('e6b'),.018);cut_('e6c')
cut_('e7');M_(tu.yoru,s('e7')+.05,1.1,v('e8')-.08,2,72);crickets(s('e7')+.2,e('e7'),.018);crunch(s('e7')+1.0,8,.42,.16,.1);shut('e8');cut_('e9');off('e9',v('e10')-.1);shut('e10');cut_('e11');cut_('e12');off('e12',s('e13')-.02)
cut_('e13');M_(tu.heya,s('e13')+.02,1.0,s('e13')+1.88,1,108,fade=.03);crunch(s('e13')+.3,5,.3,.14,.1);thud(s('e13')+1.9,.9);powerdown(s('e13')+1.9,.8,.12);shut('e14');tap(e('e14'),.5,1500,.05)
# 6a 歩いて行ける宇宙
cut_('x0');cut_('x1');jet(s('x1'),e('x1')+.2,.05)
cut_('x2');M_(tu.maru,s('x2')+.02,.9,s('x2')+2.75,1,104,fade=.05);jet(s('x2'),s('x2')+1.7,.12);[jet(s('x2')+1.75+j*.3,s('x2')+1.93+j*.3,.10) for j in range(4)];powerdown(s('x2')+2.7,.7,.14);slide(s('x2')+3.05,1.55,900,400,.07);goro(s('x2')+4.4,s('x2')+4.95,.05);thud(s('x2')+4.55,.35);cut_('x3');cut_('x4');off('x4',v('x6')-.1);cut_('x5');cut_('x6');boom(v('x6')+.1,.3);shut('x7');cut_('x8');slide(v('x8')+.2,1.3,300,700,.04);thud(v('x8')+.8,.3);off('x8',v('x9')-.1);shut('x9')
cut_('x10');M_(tu.sora,s('x10')+.05,1.15,v('x11')-.2,3,88,fade=.6);nobori(s('x10')+.1,s('x10')+4.0,.45,.10);nobori(s('x10')+4.0,e('x10'),.5,.05);wind(s('x10'),s('x10')+4.4,.07);haa(s('x10')+1.6,e('x10'),.03);sparkle(s('x10')+6.0,9,.03);cut_('x11');haa(e('x11')-.9,e('x11')+.8,.03);cut_('x12');cut_('x13')
# 6 はしっこ
cut_('f0');haa(s('f0'),v('f0')+.1,.02);cut_('f1');slide(v('f1')+.1,.8,300,900,.05);thud(v('f1')+.3,.3);cut_('f2');cut_('f3');off('f3',v('f4')-.1);slide(v('f3')+.3,1.4,200,1200,.07);thud(v('f3')+1.6,.4);shut('f4');cut_('f4a');cut_('f4b');off('f4b',v('f4c')-.1);thud(v('f4b'),.35);cut_('f4c');cut_('f5');ding(v('f5')-.1,1568,.06)
cut_('f6');M_(tu.rope,s('f6')+.05,1.0,v('f7')-.1,4,136);hum(s('f6'),e('f7'),.03,110);[tap(s('f6')+.4+j*.7,.25,700,.05) for j in range(7)];slide(s('f6')+2.6,2.4,260,420,.03);cut_('f7');cut_('f8');slide(v('f8')+.1,.8,300,600,.05);thud(v('f8')+.7,.4);shut('f9')
cut_('f10');beep(s('f10')+.05,1400,.12,.06);beep(s('f10')+.25,1400,.12,.06);jet(s('f10')+.2,e('f10'),.07);shut('f11');cut_('f12');slide(v('f12')+.1,2.2,700,900,.03);thud(v('f12')+2.4,.4);sparkle(v('f12')+2.4,5,.04);cut_('f13');jet(s('f13'),e('f13')+.1,.08)
cut_('f14');whoosh(s('f14')+.1,1.7,.30);slide(s('f14')+.15,1.7,900,300,.06);M_(tu.rope,s('f14')+2.3,.9,v('f15')-.1,3,130,fade=.05);hum(s('f14')+2.3,e('f14')-.3,.03,110);ding(e('f14')-.4,1568,.07);shut('f15');cut_('f16');wind(s('f16'),e('f16'),.03);cut_('f17');off('f17',v('f18')-.1);cut_('f18')
cut_('f19');M_(tu.togari,s('f19')+.02,1.0,v('f20')-.35,2,84);[tap(s('f19')+.4+j*.46,.3,1300,.03) for j in range(6)];cut_('f20');sparkle(v('f20'),6,.05);cut_('f21');[squeak(s('f21')+.1,.3,900,.04)];goro(s('f21')+.5,s('f21')+2.5,.10);slide(s('f21')+.6,1.9,900,200,.08);shut('f22');cut_('f23');off('f23',v('f23a')-.1);goro(v('f23')+.1,v('f23')+1.8,.05);plop(v('f23')+1.85,220,.4);cut_('f23a');cut_('f23b');slide(v('f23b'),.6,700,300,.04);cut_('f24')
# 7 まるく
shut('g0');cut_('g1');off('g1',v('g2')-.1);slide(v('g1')+.7,.9,500,900,.04);cut_('g2');cut_('g3');thud(v('g3')+.3,.25);off('g3',s('g4')-.02);cut_('g4');M_(tu.hoshi,s('g4')+.02,1.1,s('g4')+3.0,2,100,fade=.1);[tap(s('g4')+.6+j*.075,.35,180+(j*53)%140,.08) for j in range(32)];rumble(s('g4')+.3,s('g4')+3.0,.2);boom(s('g4')+3.0,.8);sparkle(s('g4')+3.1,8,.04)
cut_('g5');cut_('g6');off('g6',v('g7')-.1);shut('g7');cut_('g8');off('g8',v('g8b')-.1);cut_('g8a');slide(v('g8a')+1.0,.9,300,900,.05);slide(v('g8a')+2.0,.4,900,500,.05);thud(v('g8a')+1.95,.35);cut_('g8b');cut_('g8c');boom(v('g8c')+.05,.35);cut_('g9')
cut_('g10');rumble(s('g10')+.9,s('g10')+2.3,.3);[squeak(s('g10')+1.0+j*.4,.33,460-j*60,.04) for j in range(3)];thud(s('g10')+2.3,.9);sparkle(s('g10')+2.35,10,.05);M_(tu.maru,s('g10')+2.4,1.15,v('g11')-.1,2,84,fade=.2);aruku(s('g10')+3.6,s('g10')+6.4,.45,.08);tori(s('g10')+3.8,e('g11'),.018);cut_('g11');cut_('g12');off('g12',v('g13')-.1);cut_('g13');tori(s('g13'),e('g13'),.015);cut_('g14')
# 8 うち
cut_('h0');M_(tu.heya,s('h0')+.05,.9,s('h0')+1.3,1,92,fade=.05);[knock(s('h0')+1.45+j*.28,.5) for j in range(3)];cut_('h1');jet(s('h1'),e('h1'),.03);[drip(s('h1')+.6+j*.5,.10) for j in range(3)];shut('h2')
cut_('h3');M_(tu.heya,s('h3')+.05,1.0,s('h3')+2.2,2,100,fade=.05);aruku(s('h3')+.1,s('h3')+1.0,.28,.09);tap(s('h3')+1.42,.4,300,.06);koro_(s('h3')+2.25,s('h3')+4.0,.18,.07);slide(s('h3')+4.0,.35,700,240,.07);thud(s('h3')+4.35,.6);cut_('h4');cut_('h5');cut_('h6');cues['stampT']=e('h6')+.4;thud(e('h6')+.4,1.2);M_(tu.wakka,e('h6')+.6,.9,s('m0')-.02,2,128)
# おまけ
cut_('m0');slide(s('m0')+.2,.68,900,400,.05);tap(s('m0')+.9,1.0,1700,.04);ding(s('m0')+.92,1568,.09);M_(tu.heya,s('m0')+.95,1.0,s('m0')+3.55,2,100,fade=.05);koro_(s('m0')+2.05,s('m0')+3.6,.15,.06);slide(s('m0')+3.6,.35,700,260,.06);tap(s('m0')+3.95,.8,260,.09);shut('m1');cut_('m2');cut_('m3')
cut_('fin');M_(tu.owari,s('fin')+.1,1.4,T-.2,5,76,fade=.4,fin=1.8);[tap(s('fin')+.6+j*1.15+.52,.6,240+j*12,.09) for j in range(9)];crickets(s('fin')+1.0,T-1.5,.015);tap(s('fin')+12.3,.4,420,.06);koro_(s('fin')+13.1,s('fin')+14.5,.14,.05);tap(s('fin')+14.75,.6,250,.09)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
