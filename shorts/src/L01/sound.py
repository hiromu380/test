m=M;b=B
surf(0,S[3],.16);crickets(0,S[2],.02)
bgm(.2,music.night(b+'m0'),.95,cut=m['v1']-.15,fade=.5,fin=1.)
paper(S[2]-.1);paper(S[3]-.05,.5)
bgm(S[3]+.25,music.sting(b+'m1'),.95)
for k,d in enumerate((.25,.5,.75,1.25)):tap(S[3]+d,.5)
surf(S[4]-.2,S[5],.15);crickets(S[4]-.2,S[5],.03);paper(S[4]-.1,.5)
st=music.stroll(b+'m2');bgm(S[4]-.1,st,.6,cut=m['v5']-.3,fade=.12)
shutter(m['e4']+.45);cues['shot1']=m['e4']+.45
paper(S[5]-.08,.4);paper(m['e5']+.05,.35,.4);pen(m['e5']+.3,.5)
paper(S[6]-.08,.5);ring(S[6]+.1);ring(S[6]+.95);tap(m['v6']-.12,.6,220,-.2)
of=music.office(b+'m3');bgm(m['v6'],of,.62,cut=m['e10']-.35,fade=.08)
paper(S[7]-.08,.45,.5);paper(S[8]-.08,.45);pen(m['km']+.6,.7)
cues['rowT']=m['row']+.5
for k in range(30):tap(cues['rowT']+k*.075,.22,300+k*16,-.8+k*.055)
bgm(S[11],of,.55,cut=S[12]+.1,fade=.1);paper(S[11]-.08,.4);paper(S[12]-.1,.5);whoosh(S[12],.6,.4,.4)
# 引っぱる: 「せーのっ」の終わりで一拍止め、動き出す
go=m['pull']+.55;hit=S[16]+.35;cues['go']=go;cues['hit']=hit
n=(hit-S[12]-.35)*138/60;bgm(S[12]+.35,music.heist(b+'m4',n,(go-S[12]-.35)*138/60),.72,cut=None)
creak(m['pull']-.2,.8,.2);creak(go,hit-go-.2,.4);whoosh(go,1.2,.5);whoosh(go+1.,1.5,.7,.3);boom(go,.7);tap(m['v13']-.1,.4)
boom(hit,1.1);rv=music.reveal(b+'m5');rq=np.arange(len(rv))/SR+hit;rv*=np.interp(rq,[m['v17']-.3,m['v17'],S[18]-.2,S[18]+.1],[1,.6,.6,.36])[:,None];bgm(hit,rv,.95,cut=S[19]+.2,fade=1.2)
surf(S[16],S[20],.2);paper(S[16]-.05,.5)
shutter(m['e19']+.4);cues['shot2']=m['e19']+.4
bgm(S[19]-.05,music.stroll(b+'m6',4,2,1),.5,cut=m['v20']-.3,fade=.12);paper(S[20]-.08,.4)
paper(S[21]-.08,.4);surf(S[21],m['where']+.3,.2);x=nz(2.6,200,2600);q=tt(2.6);add(fx,S[21]+.1,x*np.sin(np.pi*q/2.6)**2*(1-q/3.4),.32,-.3)   # 海が引く音
for k,d in enumerate((.5,.95,1.5)):paper(m['e21']+d-.4,.25,[-.6,.1,.6][k])
bgm(m['e21']+.5,music.dread(b+'m7',S[26]-m['e21']-.3),1.25,cut=S[26]-.02,fade=.02)
paper(S[22]-.05,.3);pen(m['v22']+.5,.8);pen(m['ebb'],.5);paper(S[24]-.05,.25)
q=tt(S[26]-S[25]);add(fx,S[25],nz(len(q)/SR,25,260)*(q/q[-1])**2.2,1.0);surf(S[25]+.5,S[26]-.02,.3,3)
paper(S[26]-.02,.5,.4);paper(S[27]-.03,.4);
# ==== 後半。s/v/e: 行の始まり・声の始まり・声の終わり ====
s=lambda k:S[ID[k]]
v=lambda k:M[f'v{ID[k]}']
e=lambda k:M[f'e{ID[k]}']
nx=lambda k:S[ID[k]+1]
def cut_(k,g=.45):paper(s(k)-.06,g)      # 場面の変わり目
def crack(at,g=.7):
    for _ in range(7):q=tt(.06);add(fx,at+rnd.uniform(0,.35),nz(.06,900,7000)*np.exp(-q*70),g*rnd.uniform(.4,1),rnd.uniform(-.5,.5))
    q=tt(.7);add(fx,at,np.sin(2*np.pi*(95*q-30*q*q))*np.exp(-q*7),g*.8)
def bubble(a,b):
    for _ in range(int((b-a)*5)):d=rnd.uniform(.05,.12);q=tt(d);f=rnd.uniform(300,900);add(fx,rnd.uniform(a,b),np.sin(2*np.pi*(f*q+f*3*q*q))*np.sin(np.pi*q/d),.12,rnd.uniform(-.7,.7))
def pull(kv,mk,hitk,nm,g):   # せーので引く
    a=v(kv);go=m[mk]+.45;hit=s(hitk)+.3;cues[mk+'go']=go;cues[mk+'hit']=hit
    n=(hit-a+.6)*138/60;bgm(a-.6,music.heist(b+nm,n,(go-a+.6)*138/60),.72,cut=None);creak(go,hit-go-.2,.4);whoosh(go,1.2,.5);whoosh(go+1.,1.4,.7,.3);boom(go,.7);boom(hit,1.1);return hit
bgm(s('flood')+.1,music.tag(b+'n0'),.6);cut_('flood',.6);surf(s('flood'),s('ec2'),.24)
bgm(v('f1')-.1,music.shanty(b+'n1',24),.5,cut=m['b3b']-.05,fade=.1)
creak(v('f6')+1.0,1.2,.2);tap(e('f6')+.5,.6,90);cut_('b1');creak(s('b1')+.3,1.4,.18)
cut_('q1');cut_('q2');h2=pull('q2','pull2','q3','n2',1);bgm(h2,music.reveal(b+'n3'),1.0,cut=s('q6'),fade=1.);surf(s('q3'),s('q7'),.2);cut_('q3')
bgm(s('q6')-.1,music.stroll(b+'n4',8,3),.5,cut=v('q10')-.1,fade=.15);paper(s('q6'),.3);cut_('q7');pen(v('q7')+.3,1.2);pen(v('q9'),.6);cut_('q10')
surf(s('q10'),v('d1'),.2);x=nz(3.,200,2600);q=tt(3.);add(fx,v('d1')+.3,x*np.sin(np.pi*q/3.)**2,.34,-.3);bgm(v('d1'),music.dread(b+'n5',e('d1')-v('d1')+1.5),1.0,cut=s('e1'),fade=.3)
cut_('e1');bgm(s('e1')+.1,music.office(b+'n6'),.5,cut=e('e3')+.1,fade=.08)
for k in range(64):tap(m['e2b']+(k<4)*k*.08+(4<=k<16)*(.75+k*.03)+(k>=16)*(1.55+(k-16)*.016),.2 if k<16 else .12,260+k*9,rnd.uniform(-.4,.4))
tap(v('e4')+.1,.5);cut_('d2');bgm(s('d2')+.1,music.stroll(b+'n7',4,5),.5,cut=s('d4'),fade=.2);paper(v('d3')+.2,.2)
for k in range(9):tap(v('d5')+.1+k*.17,.35,170,-.2+k*.08)
bgm(v('d5')-.2,music.rise(b+'n8',nx('r1')-v('d5')+.2),.8,cut=None);add(fx,s('r1')-.6,nz(4.2,40,900)*np.sin(np.pi*tt(4.2)/4.2)**.7,.6);surf(s('r1'),s('p1'),.26);creak(s('r1')+.3,2.4,.25)
shutter(e('r3')+.45);cues['shot3']=e('r3')+.45;cut_('p1');tap(e('p1')+.05,.7,120,.4);cut_('p3');boom(s('p3')+.02,.4)
cut_('s1');bgm(s('s1')+.2,music.night(b+'n9'),.8,cut=v('s5')-.05,fade=.5);cut_('s2');pen(v('s2')+.2,.9);tap(m['put']-.28,.7,190,.4);add(fx,m['put']-.2,(lambda q:np.sin(2*np.pi*1568*q)*np.exp(-q*5))(tt(1.)),.12,.4)
cut_('s6');surf(s('s6')-.3,s('s6')+1.5,.16);bgm(v('s7')-.4,music.still(b+'na'),.9,cut=v('g1')-.2,fade=.8,fin=1.2);cut_('s8')
cut_('g1');bgm(v('g1')+.6,music.office(b+'nb',12),.45,cut=v('g6')-.12,fade=.05);whoosh(v('g4')-.1,.5,.4,.3);cut_('h1');bgm(s('h1')+.1,music.still(b+'nc'),.8,cut=v('s12')-.1,fade=.4,fin=.6)
bgm(v('s12'),music.tag(b+'nd'),.9,cut=v('s13')-.05,fade=.05);whoosh(e('s14')+.3,1.3,.4);bubble(e('s14')+.8,s('s15')+.2);surf(e('s14')+2.,s('s15')+.3,.07);bgm(e('s14')+.5,music.deep(b+'ne'),1.1,cut=s('s15')+.4,fade=.5)
shutter(e('s16')+.45);cues['shot4']=e('s16')+.45;cut_('s17');bgm(m[f"v{ID['s17']}"]+.9,music.reveal(b+'nf'),1.05,cut=nx('end1')-.02,fade=.03)
cut_('end1');cues['done']=v('end1')-.35;thud=lambda at,g=1.:(boom(at,g),tap(at,g,120));thud(cues['done'],1.)
for k in range(2):ring(s('c1')+.05+k*.85)
for k in range(6):ring(s('c1')+.5+k*.33+rnd.uniform(0,.1))
tap(v('c1')-.1,.6,220,-.2);bgm(v('c1'),music.office(b+'ng',12),.55,cut=s('c4')-.03,fade=.04)
for k in('c2','c3','c3b'):cut_(k,.5);tap(s(k)+.12,.5,220)
bubble(s('c3b'),nx('c3b'));cut_('c4');cut_('c4b');tap(s('c4b')+.12,.5,220);cut_('c5');bgm(v('c7')-.1,music.stroll(b+'nh',4),.45,cut=s('ec4')-.05,fade=.1);cut_('c7');cut_('c9')
cut_('x1');h3=pull('x3','pull3','w1','ni',1);cut_('w1');bgm(h3,music.west(b+'nj'),1.05,cut=v('w6')-.3,fade=.5);surf(s('w1'),s('w6'),.3);cut_('w4');cut_('w5');cut_('w5b');bubble(s('w5b'),nx('w5b'));cut_('w6')
surf(s('w6'),s('m1'),.45);whoosh(s('w8')+.2,1.5,.7);whoosh(s('w8')+1.4,1.3,.7,.4);bgm(e('w7')+.3,music.dread(b+'nk',s('m1')-e('w7')-.2),1.1,cut=s('m1')-.35,fade=.05)
crack(s('m1')-.3,.9);bgm(s('m2'),music.dread(b+'nl',s('brk')-s('m2')+.4),1.1,cut=s('brk')+.35,fade=.05);cut_('m2');creak(m['m4b'],1.4,.35);crack(e('m3')+.1,.6);crack(m['m4b']+.6,.8);cut_('m5');creak(v('m5'),1.2,.2)
bk=s('brk')+2.1;cues['brkT']=bk
for k in range(3):crack(s('brk')+.4+k*.25,.9)
boom(bk,1.5);boom(bk+.35,1.1);add(fx,bk,nz(3.5,30,900)*np.exp(-tt(3.5)*1.3),.9);bgm(bk+.5,music.lament(b+'nm'),1.0,cut=v('k2')-.2,fade=.8,fin=.3)
cut_('k1',.3);bgm(v('k2')-.1,music.stroll(b+'nn',8,2),.45,cut=v('k6')-.05,fade=.1)
for k in range(24):q=tt(.5);add(fx,s('k2')+k*.44+rnd.uniform(0,.3),nz(.5,1500,7000)*np.exp(-q*9),.16,rnd.uniform(-.8,.8))
cut_('k7');cut_('z1',.3);surf(s('z1'),s('z10'),.16);bgm(s('z1')+.3,music.night(b+'no'),.95,cut=v('z2')-.15,fade=.5,fin=1.)
bgm(v('z5')-.3,music.still(b+'np'),.75,cut=v('z8')-.1,fade=.3,fin=.5);cut_('z10');thud(m['stamp']-.05,1.2)
cut_('z11',.4);shutter(s('z11')+.5);cut_('y1');cut_('y3');cut_('y4');paper(s('z11')+1.2,.4);[(tap(s('z11')+2.+k*.95,.55,170,(k-2)*.2),paper(s('z11')+1.85+k*.95,.2)) for k in range(5)];bgm(s('z11')+.9,music.night(b+'nq'),.95,cut=s('z12')+.1,fade=.4,fin=.5);cut_('z12',.35);cut_('fin',.5);bgm(s('fin')+.15,music.finale(b+'nr'),.95);surf(s('fin'),s('fin')+12.4,.14);ring(s('fin')+9.4);ring(s('fin')+10.25)

def dip(a,z,g):   # 声のあいだだけ曲を下げる
    A,Z=int((v(a)-.15)*SR),int((e(z)+.15)*SR);k=int(.15*SR);w=np.full(Z-A,g);w[:k]=np.linspace(1,g,k);w[-k:]=np.linspace(g,1,k);bg[A:Z]*=w[:,None]
dip('q4','q5',.5);dip('s12','s12',.75);dip('end1','end1',.42);dip('w2','w3',.3)
# 完全な無音にしない: 間のところに、かすかな波
surf(e('r3')+.5,v('p1')+.3,.09);surf(s('s6')+.6,v('s7')+.4,.10);surf(e('s16')+.6,v('s17')+.4,.09);surf(e('z11')+.2,v('z12')+.3,.10)

# アイキャッチ「保留中」
for n in range(1,6):
    a=s(f'ec{n}');bgm(a+.12,music.hold(b+f'h{n}',n),.95,cut=nx(f'ec{n}')+.35,fade=.3);paper(a-.06,.5)
    for k in range(3):tap(a+.12+k*.2,.45,150+k*40,-.3)
    tap(a+.95,.4,120,.2)
whoosh(v('b1')-3.4,1.,.35,.3);tap(v('b1')-1.5,.7,70,.4);add(fx,v('b1')-1.5,nz(1.2,300,5000)*np.exp(-tt(1.2)*4),.4,.3)     # クジラの尾
dip('c3','c3',.75);dip('w4','w5',.7)
