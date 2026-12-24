"""python src/long/audio.py L01 → build/L01/{audio.wav,timing.json,script.json}。声の合成に VOICEVOX が必要（cache: build/tts）"""
import hashlib,io,json,os,sys,urllib.parse,urllib.request,wave,importlib.util
import numpy as np
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');EP=sys.argv[1];sys.path.insert(0,R+'/src/long');import music
sp=importlib.util.spec_from_file_location('s',f'{R}/src/{EP}/script.py');Z=importlib.util.module_from_spec(sp);sp.loader.exec_module(Z)
B=f'{R}/build/{EP}/';CA=R+'/build/tts/';os.makedirs(B,exist_ok=True);os.makedirs(CA,exist_ok=True);SR=48000;H='http://127.0.0.1:50021'
def post(path,body=b''):
    f=CA+hashlib.sha1(path.encode()+b'|'+body).hexdigest()
    if os.path.exists(f):return open(f,'rb').read()
    x=urllib.request.urlopen(urllib.request.Request(H+path,data=body,headers={'Content-Type':'application/json'}),timeout=60).read();open(f,'wb').write(x);return x
def tts(text,sid,o):
    q=json.loads(post(f'/audio_query?speaker={sid}&text={urllib.parse.quote(text)}'))
    if 'k' in o:q['accent_phrases']=json.loads(post(f"/accent_phrases?speaker={sid}&is_kana=true&text={urllib.parse.quote(o['k'])}"))
    if '--kana' in sys.argv:print(text,'→',q['kana'])
    q.update(speedScale=o.get('s',1.1)/o.get('up',1),intonationScale=o.get('i',1.2),pitchScale=o.get('p',0),outputSamplingRate=SR,outputStereo=False)
    with wave.open(io.BytesIO(post(f'/synthesis?speaker={sid}',json.dumps(q).encode()))) as w:x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768
    if 'up' in o:x=np.interp(np.arange(0,len(x)-1,o['up']),np.arange(len(x)),x)     # up: 声を 高くする（ヘリウムの声）
    if o.get('rev'):x=x[::-1]     # rev: さかさまの声
    on=np.where(np.abs(x)>.01)[0];x=x[max(0,on[0]-1200):on[-1]+2400];return x/np.abs(x).max()*o.get('v',1)
S,E,V,M,t=[],[],[],{},0.
ID={}
for who,sub,vo,a,b,*nm in Z.LINES:
    if nm:ID[nm[0]]=len(S)
    S.append(t);t+=a;M[f'v{len(S)-1}']=t
    for text,o in vo:
        x=tts(text,o.get('st',Z.CAST[who]['id']),o)
        if 'mark' in o:M[o['mark']]=t
        V.append((t,x,who));t+=len(x)/SR
        if 'end' in o:M[o['end']]=t
        t+=o.get('gap',0)
    M[f'e{len(S)-1}']=t;t+=b;E.append(t)
T=t;N=int(T*SR)+1;rnd=np.random.default_rng(3);tt=lambda d:np.arange(int(d*SR))/SR
vo,fx,bg=(np.zeros((N,2)) for _ in range(3))
def add(buf,at,x,g=1.,pan=0.):
    pan=max(-.95,min(.95,pan))
    if x.ndim==1:x=np.stack([x*np.sqrt((1-pan)/2)*1.414,x*np.sqrt((1+pan)/2)*1.414],1)
    a=int(at*SR);o=max(0,-a);a=max(0,a);n=min(len(x)-o,N-a)
    if n>0:buf[a:a+n]+=x[o:o+n]*g
def lp(x,f):   # なめらかな低域フィルタ
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*np.exp(-(q/b)**4)*(1-np.exp(-(q/a)**4)),len(x))
nz=lambda d,a,b:(lambda x:x/np.abs(x).max())(bp(rnd.standard_normal(int(d*SR)),a,b))
PAN={'clerk':-.12,'client':.12,'field':.3,'capy':-.3,'peng':.3,'crab':0}
ir=nz(.9,200,5000)*np.exp(-tt(.9)*7)
for a,x,w in V:
    if w not in('clerk','client','field') and not any(abs(M[f'v{ID[k]}']-a)<.01 for k in getattr(Z,'DIRECT',())):x=np.tanh(bp(x,300,3400)*1.8)*.62     # 電話の音
    if w=='field':x=np.tanh(bp(x,350,3200)*2.6)*.55     # 現場は無線の音
    pan=PAN.get(w,{'owl':-.3,'hen':.25,'camel':-.2,'bear':.2}.get(w,0));add(vo,a,x,1,pan)
    r=np.fft.irfft(np.fft.rfft(x,len(x)+len(ir))*np.fft.rfft(ir,len(x)+len(ir)));add(vo,a+.012,r,.012,-pan)
# --- 効果音の部品（すべて自作） ---
def paper(at,g=.3,pan=0):    # 紙がこすれる音
    d=.26;x=nz(d,1500,9000)*(rnd.random(int(d*SR))**3)*np.sin(np.pi*tt(d)/d)**.6;add(fx,at,x,g,pan);add(fx,at+d*.7,nz(.05,300,2500)*np.exp(-tt(.05)*70),g*1.2,pan)
def tap(at,g=.4,f=140,pan=0):q=tt(.22);add(fx,at,np.sin(2*np.pi*f*q)*np.exp(-q*26)+nz(.22,400,4000)*np.exp(-q*70)*.5,g,pan)
def shutter(at):
    for d,g in((0,.7),(.09,.5)):q=tt(.05);add(fx,at+d,nz(.05,1200,8000)*np.exp(-q*90),g);add(fx,at+d,np.sin(2*np.pi*620*q)*np.exp(-q*120),g*.4)
def whoosh(at,d=.5,g=.5,pan=0):q=tt(d);add(fx,at,nz(d,250,3500)*np.sin(np.pi*q/d)**2,g,pan)
def boom(at,g=1.):q=tt(1.8);add(fx,at,np.sin(2*np.pi*(38*q+5*(1-np.exp(-q*12))))*np.exp(-q*2.6),g);add(fx,at,nz(1.8,30,400)*np.exp(-q*4),g*.5)
def pen(at,d=.5,g=.16):q=tt(d);add(fx,at,nz(d,1800,7000)*(.5+.5*np.sin(2*np.pi*(7*q+3*np.sin(q*9)))),g)
def creak(at,d,g=.25):q=tt(d);f=70+40*q/d+12*np.sin(q*13);p=np.cumsum(f)/SR;x=np.sign(np.sin(2*np.pi*p))*np.abs(np.sin(2*np.pi*p))**8;add(fx,at,bp(x,200,2200),g)
def ring(at):
    q=tt(.62);x=sum(np.sin(2*np.pi*f*q)*a for f,a in((1050,1),(1330,.8),(2650,.4),(3900,.2)))*(.55+.45*np.sign(np.sin(2*np.pi*21*q)))*np.minimum(1,(.62-q)*20);add(fx,at,x,.13,-.2)
def surf(a,b,g=.2,rise=0):  # 波の音
    d=b-a;q=tt(d);n=len(q);l=nz(d,120,1600);r=nz(d,120,1600);e=.35+.65*(.5+.5*np.sin(2*np.pi*q/5.2-1.2))**2;f=np.minimum(1,np.minimum(q/.7,(d-q)/.5))*e*(1+rise*(q/d)**3);add(fx,a,np.stack([l*f,r*np.roll(f,SR//3)],1),g)
def crickets(a,b,g=.03):
    q=tt(b-a);x=np.sin(2*np.pi*4300*q)*(np.sin(2*np.pi*32*q)>0)*((q%1.15)<.55)+.7*np.sin(2*np.pi*3900*q)*(np.sin(2*np.pi*27*q)>0)*(((q+.5)%1.7)<.6);f=np.minimum(1,np.minimum(q/.5,(b-a-q)/.3));add(fx,a,np.stack([x*f,np.roll(x,9000)*f],1),g)
def bgm(at,x,g=1.,cut=None,fade=.25,fin=0.):   # cut で止める
    x=x.copy();n=len(x)
    if fin:k=min(n,int(fin*SR));x[:k]*=np.linspace(0,1,k)[:,None]
    if cut is not None:
        c=int((cut-at)*SR)
        if c<SR//5:print('曲が短すぎる',round(at,1),round(cut,1));return
        k=max(1,int(fade*SR))
        if c<n:x=x[:c].copy();k=min(k,len(x));x[-k:]*=np.linspace(1,0,k)[:,None]
    add(bg,at,x,g)
cues={};exec(open(f'{R}/src/{EP}/sound.py').read())
mono=vo.mean(1);env=np.convolve(np.abs(mono[::480]),np.ones(30)/30,'same');duck=np.interp(np.arange(N),np.arange(len(env))*480,1-.55*np.minimum(1,env/.07))
mix=vo*.80+fx*.5+bg*duck[:,None]*.74
f=int(.02*SR);mix[:f]*=np.linspace(0,1,f)[:,None];mix[-SR//2:]*=np.linspace(1,0,SR//2)[:,None];mix*=.9/np.abs(mix).max()
with wave.open(B+'audio.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes())
json.dump(dict(S=S,E=E,total=T,mouth=[float(np.abs(mono[k*1600:(k+1)*1600]).mean()) for k in range(N//1600+1)],lines=[[l[0],l[1]] for l in Z.LINES],cast={k:v['name'] for k,v in Z.CAST.items()},id=ID,**M,**cues),open(B+'timing.json','w'),ensure_ascii=False)
print(f'{T:.2f}s',[round(x,1) for x in S])
if '--lv' in sys.argv:   # 声が曲・効果音よりどれだけ大きいか（dB）
    db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
    for i,l in enumerate(Z.LINES):
        if l[2]:a,z=int(M[f'v{i}']*SR),int(M[f'e{i}']*SR);print(i,l[0],l[2][0][0][:10],f"声-曲 {db(vo[a:z]*.8)-db((bg*duck[:,None]*.74)[a:z]):.1f}  声-効果音 {db(vo[a:z]*.8)-db(fx[a:z]*.5):.1f}")
