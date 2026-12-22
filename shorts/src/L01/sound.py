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
paper(S[26]-.02,.5,.4);paper(S[27]-.03,.4);boom(S[28]+.02,.5);tap(S[28]+.02,.8);paper(S[28],.5);bgm(S[28]+.45,music.tag(b+'m8'),.95)
