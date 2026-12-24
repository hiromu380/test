import sys;sys.path.insert(0,R+'/src/L20');sys.modules.pop('tunes',None);import tunes as tu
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
def suna(a,z,d=.42,g=.055):[add(fx,a+j*d,nz(.16,500,3200)*np.exp(-tt(.16)*20),g*(1 if j%2 else .8)) for j in range(int((z-a)/d))]   # 足音
def zaku(a,z,d=.84,g=.13):
    for j in range(int((z-a)/d)):q=tt(.30);add(fx,a+j*d,nz(.30,700,5200)*np.exp(-q*9)*np.minimum(1,q*40),g*(1 if j%2 else .8))
def huku(a,z,g=.12):d=z-a;q=tt(d);add(fx,a,nz(d,700,8000)*np.minimum(1,np.minimum(q/.05,(d-q)/.3)),g)   # しゅーっ
def hyo(at,g=.35,n=2):   # ひょうしぎ
    for j in range(n):tap(at+j*.16,g*(1-j*.2),1750,.05);tap(at+j*.16+.004,g*.6,2600,.03)
def gati(a,z,g=.12):   # つのと つの
    for j in range(int((z-a)/.23)):tap(a+j*.23+.05*np.sin(j*2.3),g*(1 if j%3==0 else .55),1250+(j*177)%500,.025)
def semi_(a,z,g=.03,f=4300,m=11):   # セミ
    d=z-a;q=tt(d);x=nz(d,f*.8,f*1.25)*(.55+.45*np.sign(np.sin(2*np.pi*m*q)))+.4*np.sin(2*np.pi*f*q)*(.5+.5*np.sin(2*np.pi*m*4*q));add(fx,a,x*np.minimum(1,np.minimum(q/.15,(d-q)/.2)),g)
def buun(a,z,g=.05,f0=70,f1=95):   # ひくい 羽音
    d=z-a;q=tt(d);f=f0+(f1-f0)*q/d+3*np.sin(q*5);p=2*np.pi*np.cumsum(f)/SR;x=np.sin(p)+.6*np.sin(2*p)+.45*np.sin(3*p)+.3*np.sin(5*p);add(fx,a,x*np.minimum(1,np.minimum(q/.3,(d-q)/.25)),g)
def pata(a,z,d=.08,g=.05):[add(fx,a+j*d,nz(.07,250,2600)*np.exp(-tt(.07)*40),g*(1 if j%2 else .7)) for j in range(int((z-a)/d))]   # トンボの 羽
def gasa(a,z,d=.2,g=.08):[add(fx,a+j*d,nz(.18,900,7000)*np.sin(np.pi*tt(.18)/.18),g*(.5+.5*abs(np.sin(j*2.7)))) for j in range(int((z-a)/d))]   # 草

# 先出し
M_(tu.mori,s('o0')+.02,.8,v('o1')-.08,2,92,fade=.05);pata(s('o0')+.5,e('o0'),.07,.07);wind(s('o0')+.4,e('o0'),.05);shut('o1');cut_('o2');huku(v('o2')+.2,e('o2')+.2,.04)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+1.0,.9)
# 1 すもう
semi_(s('a0'),s('a0')+1.7,.012);hyo(s('a0')+.4,.4);hyo(s('a0')+1.2,.45,3);M_(tu.sumo,s('a0')+1.8,1.0,s('a0')+5.0,3,138,fade=.04);gati(s('a0')+2.95,s('a0')+5.0,.16);thud(s('a0')+2.9,.7);slide(s('a0')+5.0,.7,700,220,.07);thud(s('a0')+5.0,.9);thud(s('a0')+6.1,.35);shut('a1')
cut_('a2');M_(tu.niwa,s('a2')+.02,.7,v('a3')-.1,1,84);tori(s('a2')+.2,e('a2'),.015);tap(s('a2')+1.7,.3,900,.04);cut_('a3');shut('a4')
cut_('a5');cut_('a6');off('a6',v('a7')-.1);[pop(v('a6')+1.2+j*.24,500+j*70,.10) for j in range(5)];cut_('a6a');slide(v('a6a')+.1,.5,300,420,.04);slide(v('a6a')+1.4,.8,300,640,.05);thud(v('a6a')+2.9,.4);cut_('a7');pata(v('a7')-.1,v('a7')+1.4,.07,.05);thud(v('a7')+.4,.4);shut('a8')
cut_('a8a');off('a8a',v('a9')-.1);awa(v('a8a')+.3,v('a8a')+3.2,.018);shut('a9');[pop(v('a9')+.3+j*.1,380+j*160,.16) for j in range(2)];cut_('a10');tap(v('a10')-.06,.35,700,.05)
cut_('a11');M_(tu.tasu,s('a11')+.1,1.05,e('a11')-.1,3,104,fade=.3);huku(s('a11')+1.2,e('a11')-.3,.10);awa(s('a11')+1.6,s('a11')+6.2,.022);cut_('a12');sparkle(v('a12'),8,.04)
cut_('a13');off('a13',v('a14')-.1);thud(v('a13')+.6,.3);[tap(v('a13')+3.1+j*.064,.22,1100+j*60,.02) for j in range(14)];thud(v('a13')+4.0,.45);cut_('a14')
cut_('a15');M_(tu.matu,s('a15')+.1,.9,e('a15')-.7,1,80,fade=.2);tori(s('a15')+.3,e('a15'),.015);cut_('a16');boom(v('a16')-.03,.35)
# 2 げんき
cut_('b0');M_(tu.genki,s('b0')+.05,1.0,v('b1')-.1,4,164);suna(s('b0')+.1,e('b0')-.2,.24,.09);wind(s('b0'),e('b0'),.05);shut('b1');cut_('b2');off('b2',v('b2')+3.6,.32);haa(v('b2')+.2,e('b2')+.2,.05,1.7);thud(v('b2')+1.0,.35)
cut_('b3');M_(tu.genki,s('b3')+.02,1.05,v('b4')-.35,5,176,fade=.1);suna(s('b3')+.1,e('b3')-.2,.22,.09);slide(s('b3')+.2,6.2,220,800,.045);wind(s('b3')+3,e('b3')+.2,.08);cut_('b4');wind(s('b4'),e('b5')+.3,.06);cut_('b5');boom(v('b5')-.03,.4);shut('b6')
cut_('b7');off('b7',v('b8')-.2);pop(v('b7')+1.3,360,.16);cut_('b8');wind(s('b8'),e('b8')+.2,.09);furu(s('b8'),e('b8'),.035);cut_('b9');slide(v('b9')-.1,.8,900,260,.05);thud(v('b9')+.55,.4)
cut_('b10');M_(tu.kami,s('b10')+.05,1.0,v('b11')-.1,2,100);wind(s('b10')+.85,s('b10')+4.2,.05);tap(s('b10')+4.5,.18,1500,.03);cut_('b11');cut_('b12');off('b12',v('b13')-.2);slide(v('b12')+.2,1.0,400,560,.03);slide(v('b12')+1.6,1.4,400,620,.03);ding(v('b12')+2.6,1568,.10);cut_('b13')
cut_('b14');M_(tu.genki,s('b14')+.05,.95,v('b15')-.1,4,172);awa(s('b14'),e('b14'),.03);[pisha(s('b14')+.6+j*.95,.12) for j in range(4)];shut('b15');cut_('b16');off('b16',v('b17')-.2);awa(v('b16'),e('b16'),.015);pop(v('b16')+1.5,520,.16);cut_('b17');[tap(s('b17')+j*.21,.25,240+j%3*60,.08) for j in range(9)]
# 3 ひ
cut_('c0');M_(tu.yaki,s('c0')+.05,1.0,s('c0')+2.28,2,108,fade=.04);kachi(s('c0')+.2,s('c0')+2.2,.31,.05);huku(s('c0')+2.3,s('c0')+3.4,.20);boom(s('c0')+2.3,.7);moeru(s('c0')+2.3,e('c0')+.1,.16);shut('c1');jyu(v('c1')+.5,.8,.06)
cut_('c2');off('c2',v('c2')+4.0,.3);moeru(s('c2'),e('c2')+.3,.045);boom(v('c2')+1.1,.4);cut_('c3');moeru(s('c3'),s('c3')+2.95,.14);M_(tu.nige,s('c3')+.02,.75,s('c3')+2.9,2,168,fade=.03);thud(s('c3')+2.9,1.1);tap(s('c3')+2.9,.5,900,.12);jyu(s('c3')+2.95,1.5,.10);cut_('c3a')
cut_('c4');moeru(s('c4'),v('c4')+.5,.022);thud(v('c4')+.5,.7);shut('c5');sparkle(v('c5')+.1,5,.03);cut_('c6');tap(v('c6')-.05,.35,620,.06);cut_('c7');[crunch(s('c7')+q,1,.2,g) for q,g in((1.0,.35),(1.45,.28))];tori(s('c7')+.2,e('c7'),.012);cut_('c8')
cut_('c9');M_(tu.hatara,s('c9')+.05,.95,v('c10')-.1,2,136);[squeak(s('c9')+1.1+j*.55,.3,520-j*50,.05) for j in range(4)];shut('c10');cut_('c11');off('c11',v('c12')-.2);kachi(v('c11')+.4,v('c11')+3.0,.26,.08);cut_('c12');slide(s('c12')+.2,1.0,700,420,.04);cut_('c13');cut_('c14');[tap(s('c14')+.1+j*.17,.22,1300+(j%4)*170,.03) for j in range(12)]
# 4 カブトは？
cut_('d0');M_(tu.matu,s('d0')+.05,1.0,v('d1')-.2,2,76,fade=.3);kachi(s('d0')+.1,e('d0'),.5,.10);cut_('d1');cut_('d2');off('d2',v('d2')+3.0,.3);[tap(v('d2')+1.3+j*.3,.35,420,.05) for j in range(2)];shut('d3');cut_('d4');cut_('d5');off('d5',v('d6')-.1);[pop(v('d5')+.05+j*.42,420+j*60,.13) for j in range(5)];cut_('d6');cut_('d7');tap(v('d7')-.06,.35,700,.05);shut('d8');cut_('d9');[beep(v('d9')+j*.16,1100+j*90,.06,.03) for j in range(8)]
cut_('d10');M_(tu.toki,s('d10')+.1,1.05,s('d10')+9.05,6,150,fade=.03);[kokeko(s('d10')+q,.05) for q in(.9,2.3)];wind(s('d10')+1,s('d10')+9,.06);kachi(s('d10')+.3,s('d10')+9.0,.13,.05);ding(s('d10')+9.05,1175,.2);thud(s('d10')+9.05,.8)
# 5 10万年後
cut_('e0');M_(tu.mori,s('e0')+.2,1.0,v('e1')-.1,2,84,fade=.3);suna(s('e0')+.2,s('e0')+4.9,.45,.06);tori(s('e0')+.5,e('e0'),.02);crickets(s('e0'),e('e0'),.012);cut_('e1');cut_('e2');boom(v('e2')-.03,.35)
cut_('e3');M_(tu.dekai,s('e3')+.4,1.0,v('e4')-.1,2,84,fade=.05);pata(s('e3')+.7,e('e3'),.065,.12);wind(s('e3')+.6,e('e3'),.12);shut('e4');cut_('e5');off('e5',v('e5')+3.6,.32);thud(v('e5')+1.6,.4);pata(v('e5'),v('e5')+1.2,.07,.03)
cut_('e5a');crickets(s('e5a'),s('e5a')+.65,.012);semi_(s('e5a')+.7,v('e5b')-.05,.17,2100,8);shut('e5b');cut_('e5c');tap(v('e5c')-.06,.35,700,.05)
cut_('e6');M_(tu.kage,s('e6')+.05,1.0,v('e7')+.0,1,66,fade=.3);buun(s('e6')+.7,s('e7'),.12);buun(s('e7'),e('e7')+.2,.075);cut_('e7');cut_('e8');off('e8',v('e8')+4.0,.3);cut_('e9');buun(s('e9'),e('e9')+.2,.05);cut_('e10');shut('e11')
M_(tu.nige,s('e12')+.02,1.05,v('e13')-.35,4,184,fade=.1);buun(s('e12'),e('e12'),.13,95,120);suna(s('e12')+.05,e('e12')-.1,.2,.09);cut_('e13');gasa(s('e13')+.1,e('e13'),.26,.07);cut_('e14');gasa(s('e14')+.1,v('e14')-.1,.2,.06);shut('e15')
cut_('e16');[thud(s('e16')+1.0+j*.62,.35+j*.08) for j in range(7)];gasa(s('e16')+1.0,s('e16')+5.4,.17,.11);rumble(s('e16')+1.0,s('e16')+5.4,.22);M_(tu.kabu,s('e16')+2.4,1.05,v('e17')-.08,2,100,fade=.04);shut('e17')
cut_('e18');off('e18',v('e18')+5.9,.32);pop(v('e18')+.05,300,.2);thud(v('e18')+3.6,.6);cut_('e19');M_(tu.kabu,s('e19')+1.6,.8,v('e20')-.1,1,96,fade=.1);squeak(s('e19')+.8,.7,260,.05);thud(s('e19')+1.7,.4);cut_('e20')
cut_('e21');gasa(s('e21')+.3,s('e21')+2.4,.2,.06);M_(tu.matu,s('e21')+.05,.8,s('e21')+1.4,1,88,fade=.2);[squeak(s('e21')+1.3+j*.5,.42,240-j*18,.08) for j in range(5)];slide(s('e21')+1.3,2.4,520,170,.05);shut('e22');cut_('e23');tap(v('e23')-.06,.35,700,.05)
# 6 しょうぶ
cut_('f0a');M_(tu.mori,s('f0a')+.05,.95,v('f0b')-.2,2,96);[plop(s('f0a')+.4+j*.37,250+(j*67)%140,.16) for j in range(10)];cut_('f0b');cut_('f0c');off('f0c',v('f0c')+3.8,.3);[pop(v('f0c')+1.2+j*.08,420+j*22,.08) for j in range(20)];thud(v('f0c')+2.75,.4);shut('f0d')
cut_('f0');M_(tu.kabu,s('f0')+.05,1.0,v('f1')-.1,2,104);suna(s('f0')+.2,s('f0')+3.5,.45,.07);hyo(s('f0')+3.7,.4);shut('f1');cut_('f2');rumble(s('f2')+2.0,s('f2')+4.6,.35);gasa(s('f2')+2.2,s('f2')+4.6,.2,.10);M_(tu.dekai,s('f2')+2.2,1.15,v('f3')-.1,2,80,fade=.05);shut('f3');cut_('f4');boom(v('f4')-.03,.4)
cut_('f5');hyo(s('f5')+.1,.5,3);M_(tu.sumo,s('f5')+.5,1.1,s('f5')+4.7,3,150,fade=.03);thud(s('f5')+1.1,1.1);gati(s('f5')+1.15,s('f5')+4.7,.18);rumble(s('f5')+1.1,s('f5')+4.7,.18);slide(s('f5')+4.7,.8,600,180,.08);thud(s('f5')+4.7,1.1);thud(s('f5')+5.9,.5);cut_('f6')
cut_('f7');M_(tu.baibai,s('f7')+.3,1.0,v('f8')-.3,2,72,fade=.4);squeak(s('f7')+.4,.3,420,.04);tap(s('f7')+2.4,.3,420,.06);cut_('f8');cut_('f9');haa(s('f9'),e('f9')+.4,.045,1.3);cut_('f10')
cut_('f11');M_(tu.baibai,s('f11')+.05,1.2,e('f12')+.8,2,72,fade=.8);suna(s('f11')+.4,s('f11')+4.6,.5,.03);gasa(s('f11')+4.2,e('f11'),.24,.07);crickets(s('f11'),e('f12')+.6,.012);cut_('f12')
# 7 もどる
cut_('f13');[beep(v('f13')+j*.16,1800-j*90,.06,.03) for j in range(8)];cut_('f14');wind(s('f14')+.1,s('f14')+3.4,.10);kachi(s('f14')+.1,s('f14')+3.4,.09,.06);[beep(s('f14')+.1+j*.11,1700-j*42,.05,.03) for j in range(30)];ding(s('f14')+3.4,880,.2);cut_('g0');M_(tu.heya,s('g0')+.05,1.0,v('g1')-.1,2,84);aruku(s('g0')+.4,s('g0')+3.0,.45,.10);cut_('g1');cut_('g2');cut_('g3');off('g3',v('g3')+4.6,.3);pop(v('g3')+2.4,340,.2);cut_('g4');boom(v('g4')-.05,.4);cut_('g5');off('g5',v('g5')+4.9,.28);tap(v('g5')+.2,.4,500,.06);thud(v('g5')+1.7,.6);shut('g6')
cut_('g7');thud(s('g7')+.9,.9);kachi(s('g7')+1.3,e('g7'),.5,.09);cut_('g8');cut_('g9');boom(v('g9')-.03,.35);shut('g10');cut_('g11');M_(tu.meshi,s('g11')+.05,1.0,v('g12')-.2,3,108);[zaku(s('g11')+.8+j*.6,s('g11')+1.4+j*.6,.5,.09) for j in range(6)];cut_('g12');cut_('g13');huku(s('g13')+.2,e('g13'),.07);slide(s('g13')+.4,1.4,700,300,.04)
cut_('g14');M_(tu.yaki,s('g14')+.05,1.05,v('g15')-.15,3,108);jyu(s('g14')+.2,2.2,.06);moeru(s('g14'),s('g14')+2.6,.03);[crunch(s('g14')+q,1,.2,.3) for q in(3.5,4.0,4.5)];cut_('g15')
# 8 つぎの 夏
cut_('h0');M_(tu.heya,s('h0')+.05,1.0,v('h1')-.1,2,92);zaku(s('h0')+.8,s('h0')+4.4,.6,.08);cut_('h1');[crunch(s('h1')+.1+j*.36,1,.2,.16) for j in range(5)];cut_('h1a');off('h1a',v('h1a')+3.8,.3);thud(v('h1a')+1.0,.4);cut_('h1b');cut_('h1c')
cut_('h2');M_(tu.natu,s('h2')+.05,1.1,v('h3')-.08,3,104,fade=.05);wind(s('h2')+1.4,s('h2')+3.0,.05);tori(s('h2')+3.0,s('h2')+4.4,.03);semi_(s('h2')+4.4,e('h2'),.02);zaku(s('h2')+5.7,s('h2')+6.7,.3,.09);shut('h3');shut('h3a')
cut_('h4');hyo(s('h4')+.3,.45);hyo(s('h4')+1.0,.5,3);semi_(s('h4'),s('h4')+1.4,.012);M_(tu.sumo,s('h4')+1.5,1.1,s('h4')+6.2,4,156,fade=.03);thud(s('h4')+2.6,1.0);gati(s('h4')+2.65,s('h4')+6.2,.18);slide(s('h4')+6.2,.7,300,900,.08);thud(s('h4')+6.2,1.1);thud(s('h4')+7.3,.35);shut('h5');[pop(v('h5')+.1+j*.09,500+(j*170)%500,.08) for j in range(12)]
cut_('h5a');M_(tu.niwa,s('h5a')+.05,.95,v('h6')-.2,2,108);[plop(s('h5a')+.5+j*.42,300+(j*67)%140,.10) for j in range(6)];cut_('h6')
cut_('h7');cues['stampT']=e('h7')+.4;thud(e('h7')+.4,1.2);M_(tu.niwa,e('h7')+.6,.95,s('m0')-.02,2,116)
# おまけ
cut_('m0');M_(tu.meshi,s('m0')+.05,1.0,s('m0')+4.4,2,108,fade=.05);[tap(s('m0')+1.3+j*.315,.28,1500+(j%2)*300,.03) for j in range(10)];tap(s('m0')+4.5,.5,420,.06);shut('m1');cut_('m2');cut_('m3')
cut_('fin');M_(tu.owari,s('fin')+.1,1.4,T-.2,6,74,fade=.4,fin=1.8);crickets(s('fin')+.6,T-1.6,.014);suna(s('fin')+4.2,s('fin')+6.4,.5,.025);[plop(s('fin')+7.2+j*.62,300+(j*67)%140,.07) for j in range(10)];pata(s('fin')+9.6,s('fin')+12,.07,.018);suna(s('fin')+14.2,s('fin')+16.8,.5,.022);haa(s('fin')+4.6,s('fin')+21,.016,1.5)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
