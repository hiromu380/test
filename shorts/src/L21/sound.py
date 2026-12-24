import sys;sys.path.insert(0,R+'/src/L21');sys.modules.pop('tunes',None);import tunes as tu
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

def kaze(a,z,g=.06,f0=300,f1=1800):   # 落ちる 風
    if z-a<.3:return
    d=z-a;q=tt(d);x=nz(d,f0,f1)*(.75+.25*np.sin(q*3.1+np.sin(q*1.3)));add(fx,a,x*np.minimum(1,np.minimum(q/.12,(d-q)/.15)),g)
def ukeru(a,z,g=.05):   # あらしの うなり
    d=z-a;q=tt(d);x=nz(d,60,500)*(.5+.5*np.sin(q*1.6+np.sin(q*.7)*2))**2;add(fx,a,x*np.minimum(1,np.minimum(q/.4,(d-q)/.3)),g)
def iki(a,z,g=.022,d=2.2):haa(a,z,g,d)
def ame_(a,z,g=.035):
    d=z-a;q=tt(d);add(fx,a,nz(d,1800,8000)*np.minimum(1,np.minimum(q/.2,(d-q)/.2)),g);[tap(a+j*.071,g*2.2*(.4+.6*abs(np.sin(j*3.1))),1500+(j*317)%900,.02) for j in range(int(d/.071))]
def toro_(a,z,g=.10):[plop(a+j*.9+.3*np.sin(j*2.3),95+(j*37)%60,g*(.7+.3*np.sin(j)),((j*3)%5-2)*.15) for j in range(int((z-a)/.9))]
def yuru(a,z,g=.05):d=z-a;q=tt(d);add(fx,a,nz(d,40,180)*(.6+.4*np.sin(q*1.1))*np.minimum(1,np.minimum(q/.4,(d-q)/.3)),g)
def batabata(a,z,g=.05,d=.09):[add(fx,a+j*d,nz(.06,300,2200)*np.exp(-tt(.06)*45),g*(.5+.5*abs(np.sin(j*1.7)))) for j in range(int((z-a)/d))]   # 旗が はためく
def kaminari(at,g=.6):q=tt(2.6);add(fx,at,nz(2.6,900,7000)*np.exp(-q*14),g*.7);add(fx,at+.05,nz(2.6,35,320)*np.exp(-q*1.7)*(.7+.3*np.sin(q*19)),g)
MS=lambda f,k,g=1.,z=None,n=2,bp=84,**o:M_(f,s(k)+.03,g,z,n,bp,**o)
# 先出し
MS(tu.otiru,'o0',.95,v('o1')-.08,2,152,fade=.05);kaze(s('o0'),e('o0'),.10);batabata(s('o0'),e('o0'));shut('o1');cut_('o2');boom(v('o2')-.03,.4)
cut_('ttl');bgm(s('ttl')+.05,music.sting(b+'st'),.9,cut=s('a0')-.02,fade=.3);thud(s('ttl')+.7,.9);tap(s('ttl')+1.5,.5,300,.08)
# 1 はた
MS(tu.gohan,'a0',1.0,v('a1')-.05,3,104);tap(s('a0')+4.2,.3,700,.05);pop(s('a0')+4.4,520,.25);shut('a1');sparkle(v('a1')+.1,6,.04)
cut_('a2');MS(tu.tateru,'a2',1.0,v('a3')-.1,2,116);tori(s('a2')+.1,e('a2'),.012);thud(s('a2')+1.55,.7);tap(s('a2')+1.55,.4,160,.1);cut_('a3')
cut_('a4');MS(tu.tateru,'a4',1.05,v('a5')-.1,3,128);thud(s('a4')+.3,.4);whoosh(s('a4')+2.25,.4,.18);thud(s('a4')+2.6,.4);shut('a5');cut_('a6');off('a6',v('a7')-.1);boom(v('a6')+2.6,.5)
cut_('a7');[pop(v('a7')+.5+j*.12,360+j*45,.13) for j in range(11)];off('a7',v('a8')-.1);thud(v('a7')+2.35,.4);shut('a8');cut_('a9');tap(v('a9')-.06,.35,700,.05);cut_('a10');sparkle(v('a10'),7,.04)
cut_('a11');MS(tu.uchu,'a11',1.1,e('a11')-.1,3,92,fade=.4);jet(s('a11')+.2,e('a11')-.2,.05);whoosh(s('a11')+.2,1.4,.25)
# 2 とおい
cut_('b0');MS(tu.uchu,'b0',1.0,v('b1')-.1,2,84,fade=.3);jet(s('b0')+.1,e('b0'),.028);[tap(s('b0')+q,.3,520,.05) for q in(1.2,3.2)];cut_('b1');iki(s('b1'),e('b1')+.2)
cut_('b2');off('b2',v('b3')-.1);slide(v('b2')+.6,2.8,260,620,.04);thud(v('b2')+2.95,.45);shut('b3');cut_('b4');iki(s('b4'),e('b4')+.4,.03,2.6)
cut_('b5');MS(tu.dekai,'b5',1.1,v('b6')-.1,3,72,fade=.2);kachi(s('b5')+.4,s('b5')+2.8,.2,.07);boom(s('b5')+5.6,.5);shut('b6');cut_('b7');off('b7',v('b8')-.1);slide(v('b7')+1.6,.8,520,380,.05);pop(v('b7')+2.35,300,.2)
cut_('b8');iki(s('b8'),e('b8'));cut_('b9');tap(v('b9')-.05,.35,600,.05);cut_('b10');MS(tu.medama,'b10',1.15,v('b11')-.05,2,72);ukeru(s('b10')+1.5,e('b11')+.2,.12);cut_('b11');ukeru(s('b11'),e('b11')+.2,.10)
cut_('b12');off('b12',v('b13')-.2);pop(v('b12')+1.15,300,.2);cut_('b13');M_(tu.medama,s('b13')+.05,.55,v('b14')-.1,2,72);ukeru(s('b13'),e('b14')+.3,.09);cut_('b14');tap(s('b14')+.45,.3,240,.1)
# 3 ちゃくりく
cut_('c0');MS(tu.otiru,'c0',1.0,v('c1')-.05,3,150);whoosh(s('c0')+1.3,.8,.25);kaze(s('c0')+1.6,e('c0'),.10);shut('c1');cut_('c2');puff_=lambda at:add(fx,at,nz(.5,200,2400)*np.exp(-tt(.5)*8),.30);puff_(s('c2')+.65);whoosh(s('c2')+.6,.9,.16);slide(s('c2')+1.2,2.2,420,150,.06)
cut_('c3');kaze(s('c3'),e('c3')+.2,.07);cut_('c4');kaze(s('c4'),e('c4')+.3,.08);cut_('c5');boom(v('c5')-.03,.5);shut('c6');cut_('c7');off('c7',v('c8')-.2);pop(v('c7')+1.05,330,.2);tap(v('c7')+2.35,.35,240,.08)
cut_('c8');kaze(s('c8'),e('c8')+.2,.075);cut_('c9');cut_('c10');kaze(s('c10'),e('c10')+.4,.10);batabata(s('c10'),e('c10')+.3,.03)
cut_('c11');MS(tu.otiru,'c11',1.1,v('c12')-.15,5,164);kaze(s('c11'),e('c11'),.12);batabata(s('c11'),e('c11'),.05);[whoosh(s('c11')+q,1.4,.32) for q in(1.5,1.9)];cut_('c12');off('c12',v('c13')-.2);thud(v('c12')+.3,.5);[tap(v('c12')+2.05+j*.12,.3,500,.05) for j in range(2)]
cut_('c13');kaze(s('c13'),e('c13')+.2,.07);slide(v('c13')-.1,.9,300,160,.06);cut_('c14');off('c14',v('c15')-.1);thud(v('c14')+.05,.35);thud(v('c14')+1.45,.5);shut('c15')
# 4 くも
cut_('d0');MS(tu.kumo,'d0',1.05,v('d0a')-.1,2,112);kaze(s('d0'),e('d0'),.06);cut_('d0a');kaze(s('d0a'),e('d0a')+.2,.04);cut_('d0b');creak(s('d0b')-.1,.5,.12);whoosh(s('d0b')+.3,1.3,.14);kaze(s('d0b'),e('d0b'),.05);shut('d1')
cut_('d2');off('d2',v('d3')-.1);pop(v('d2')+.05,420,.2);tap(v('d2')+1.05,.35,300,.06);cut_('d3');kaze(s('d3'),e('d3')+.2,.04);cut_('d3a');M_(lambda p:music.office(p),s('d3a')+.02,.34,v('d3b')-.15,fade=.08);pop(v('d3a')+.95,400,.18);pop(v('d3a')+1.55,560,.18);cut_('d3e');[squeak(v('d3e')+.2+j*.16,.10,900+j*220,.05) for j in range(3)]
shut('d3b');beep(v('d3b')+.0,1400,.05,.03);cut_('d3c');cut_('d3d');kaze(s('d3d'),e('d3d')+.3,.04);cut_('d4');MS(tu.kumo,'d4',1.1,v('d5')-.1,2,104,fade=.05);kaze(s('d4'),e('d4'),.06);shut('d5');cut_('d6');off('d6',v('d6a')-.1);pop(v('d6')+.05,420,.2);plop(v('d6')+1.25,180,.3)
cut_('d6a');tap(v('d6a')+.0,.5,300,.06);tap(v('d6a')+.38,.5,520,.05);cut_('d7');MS(tu.ame,'d7',1.15,v('d9')-.1,2,92);kaze(s('d7'),e('d7'),.06);cut_('d9');off('d9',v('d10')-.1);pop(v('d9')+.05,420,.2);cut_('d10');ame_(s('d10'),e('d10')+.3)
cut_('d11');ame_(s('d11'),e('d11')+.0,.045);goro(s('d11')+.3,s('d11')+1.8,.16,60);kaminari(s('d11')+1.9,.75);shut('d12');kaminari(v('d12')-.05,.4)
cut_('d13');MS(tu.nagi,'d13',1.1,v('d14')-.1,2,84,fade=.2);kaze(s('d13'),e('d13'),.035);cut_('d14');M_(tu.nagi,s('d14')+.05,.6,v('d15')-.1,1,80);cut_('d15');off('d15',v('d16')-.1);slide(v('d15')+.2,.8,300,520,.05);thud(v('d15')+.85,.4);shut('d16');sparkle(v('d16'),6,.04);cut_('d17');boom(v('d17')-.03,.4)
cut_('d18');off('d18',v('d19')-.2);[creak(v('d18')+.6+j*.9,.5,.10) for j in range(3)];cut_('d19');iki(s('d19'),e('d19')+.3,.03,2.4);yuru(s('d19'),e('d19')+.3,.05)
# 5 まっくら
cut_('e0');M_(tu.kura,s('e0')+.1,1.15,e('e1')+.2,2,58,fade=.4);kaze(s('e0'),e('e0'),.05,150,900);tap(s('e0')+3.3,.45,1300,.03);cut_('e1');kaze(s('e1'),e('e1')+.2,.03,150,900)
cut_('e2');off('e2',v('e2')+3.2,.3);[beep(v('e2')+3.35+j*.45,1500,.10,.035/(1+j*.8)) for j in range(4)];cut_('e3');M_(tu.otukare,s('e3')+.2,1.2,e('e4')+.5,3,66,fade=1.0);cut_('e4')
cut_('e5');MS(tu.kura,'e5',1.1,v('e6')-.1,2,62,fade=.4);kaze(s('e5'),s('e5')+2.6,.08,200,1400);kaze(s('e5')+2.5,e('e5'),.03,120,600);slide(s('e5')+.3,3.4,300,130,.05);cut_('e6');yuru(s('e6'),e('e6')+.2,.05)
cut_('e7');off('e7',v('e8')-.1);slide(v('e7')+.1,.4,300,700,.05);pop(v('e7')+1.75,240,.2);cut_('e8');yuru(s('e8'),e('e8')+.2,.06);cut_('e9');off('e9',v('e10')-.3);slide(v('e9')+.2,.9,420,360,.04);thud(v('e9')+3.05,.55);cut_('e10');yuru(s('e10'),e('e10')+.3,.05);crunch(v('e10')+1.0,2,.2,.16)
cut_('e10a');off('e10a',v('e10b')-.1);slide(v('e10a')+.4,.8,300,900,.05);jyu(v('e10a')+1.0,.9,.08);shut('e10b');cut_('e10c');sparkle(v('e10c'),7,.04)
cut_('e11');MS(tu.oyatu,'e11',1.1,s('e11')+3.2,3,138,fade=.05);crunch(s('e11')+.8,3,.22,.18);slide(s('e11')+3.2,2.6,420,900,.06);iki(s('e11')+4.4,e('e11'),.03,2);shut('e12');cut_('e13');MS(tu.hima,'e13',1.2,v('e14')-.2,2,60,fade=.3);[whoosh(s('e13')+.4+j*2.2,1.2,.06) for j in range(2)];cut_('e14');yuru(s('e14'),e('e14')+.3,.05)
cut_('e15');off('e15',v('e16')-.1);tap(v('e15')+.12,.4,320,.06);tap(v('e15')+4.42,.4,320,.06);pop(v('e15')+1.65,420,.15);shut('e16');[pop(v('e16')+.2+j*.07,400+j*60,.12) for j in range(9)];cut_('e17');tap(v('e17')-.06,.35,700,.05)
cut_('e18');MS(tu.kira,'e18',1.15,v('e19')+.0,2,100,fade=.2);[ding(s('e18')+.3+j*.37,1800+(j*431)%1400,.035) for j in range(11)];cut_('e19');[ding(s('e19')+.2+j*.4,1900+(j*431)%1300,.03) for j in range(3)];cut_('e20');off('e20',v('e21')-.1);ding(v('e20')+.05,2093,.10);pop(v('e20')+2.25,360,.15);shut('e21')
cut_('e22');MS(tu.kira,'e22',1.2,e('e22')-.5,3,124,fade=.1);[whoosh(s('e22')+q,.35,.16) for q in(.6,1.1,1.7,2.3,2.8)];[squeak(s('e22')+q+.35,.08,2300,.035) for q in(.6,1.7,2.8)];cut_('e23');boom(v('e23')-.03,.35);cut_('e24');yuru(s('e24'),e('e24')+.4,.05)
# 6 とまる
cut_('f0');MS(tu.toro,'f0',1.15,v('f1')-.05,2,56,fade=.3);toro_(s('f0')+.3,e('f0'));cut_('f1');toro_(s('f1'),e('f1')+.2,.08);cut_('f2');off('f2',v('f3')-.2);slide(v('f2')+.4,3.8,520,160,.05);cut_('f3');toro_(s('f3'),e('f3')+.2,.08);cut_('f4');boom(v('f4')-.03,.4)
cut_('f5');MS(tu.toro,'f5',1.2,s('f5')+4.6,2,56,fade=1.2);toro_(s('f5'),s('f5')+4.4,.10);slide(s('f5')+.6,4.0,210,90,.07);boom(s('f5')+4.6,.45);yuru(s('f5')+4.6,e('f5'),.06);cut_('f6');yuru(s('f6'),e('f6')+.4,.05);cut_('f7');yuru(s('f7'),e('f7')+.5,.05);cut_('f8')
cut_('f9');off('f9',v('f10')-.1);creak(v('f9')+1.6,1.0,.12);thud(v('f9')+2.3,.4);cut_('f10');off('f10',v('f11')-.1);thud(v('f10')+.15,.45);thud(v('f10')+2.35,.5);cut_('f11');yuru(s('f11'),e('f11')+.2,.05);cut_('f12');M_(tu.kura,s('f12')+.05,.7,v('f13')-.2,2,58);cut_('f13');yuru(s('f13'),e('f13')+.3,.05)
cut_('f14');MS(tu.hata,'f14',1.15,v('f15')-.1,2,88,fade=.05);plop(s('f14')+2.9,140,.3);thud(s('f14')+2.9,.3);shut('f15');sparkle(v('f15'),6,.03);cut_('f16');slide(v('f16')+.2,3.6,200,620,.06);toro_(s('f16')+.5,e('f16'),.05);cut_('f17');yuru(s('f17'),e('f17')+.8,.05)
# 7 かえる
cut_('g0');yuru(s('g0'),e('g0')+.3,.05);cut_('g1');cut_('g2');yuru(s('g2'),s('g2')+1.0,.05);slide(s('g2')+.05,.6,700,400,.05);tap(s('g2')+.7,.7,900,.05);creak(s('g2')+.9,.3,.2);M_(tu.hiku,s('g2')+1.0,1.05,v('g3')-.06,4,160,fade=.05);kaze(s('g2')+1.1,e('g2'),.08,150,1200);shut('g3')
cut_('g4');slide(s('g4')+.1,.5,300,140,.10);yuru(s('g4'),e('g4'),.05);M_(tu.tatta,s('g4')+1.6,1.0,e('g5')+.6,3,66,fade=.9);cut_('g5');cut_('g6');off('g6',v('g6a')-.1);pop(v('g6')+.55,360,.15);pop(v('g6')+1.25,500,.15);cut_('g6a');thud(v('g6a')+.3,.4);cut_('g7');yuru(s('g7'),e('g7')+.4,.05);cut_('g8');cut_('g9');yuru(s('g9'),e('g9')+.5,.05)
cut_('g10');MS(tu.tatta,'g10',1.15,e('g10')-.1,3,72,fade=.8);whoosh(s('g10')+3.9,.6,.14);jet(s('g10')+4.2,e('g10')-.3,.03)
# 8 うち
cut_('h0');MS(tu.yoru,'h0',1.05,v('h1')-.1,2,78,fade=.4);crickets(s('h0'),e('h2')+.4,.012);aruku(s('h0')+.3,s('h0')+2.6,.42,.06);cut_('h1');cut_('h2');ding(v('h2')+1.0,1760,.08);cut_('h3');M_(tu.yoru,s('h3')+.05,.95,v('h4')-.1,1,76);tap(s('h3')+.1,.3,900,.04);crickets(s('h3'),e('h4')+.3,.010);cut_('h4');cut_('h5');cut_('h6');crickets(s('h6'),e('h6')+.7,.014)
cut_('h7');off('h7',e('h7')+.36,.3);cues['stampT']=e('h7')+.4;boom(e('h7')+.4,.9);thud(e('h7')+.4,.9)
# おまけ
cut_('m0');MS(tu.tateru,'m0',1.0,v('ma')-.08,3,120);aruku(s('m0')+.3,s('m0')+2.4,.42,.10);shut('ma');cut_('mb');thud(v('mb')+.2,.5);cut_('mc');cut_('md');thud(v('md')+.2,.36);cut_('me');cut_('mf');thud(v('mf')+.2,.36)
cut_('mg');MS(tu.gohan,'mg',.95,s('mg')+2.5,2,104,fade=.05);tap(s('mg')+2.5,.6,200,.1);cut_('m1');cut_('m2');boom(v('m2')-.03,.35);cut_('m3')
cut_('fin');M_(tu.owari,s('fin')+.2,1.25,T,6,66,fade=1.8);yuru(s('fin')+.1,s('fin')+8.8,.03);whoosh(s('fin')+8.9,.6,.12);whoosh(s('fin')+14.5,.5,.12);iki(s('fin')+15.4,s('fin')+22,.02,2.6)
eyecatch(6,lambda k:tu.hold(b+f'h{k}x',k))
