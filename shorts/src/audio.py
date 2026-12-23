"""使い方: python src/audio.py 002
台本 src/<回>/script.json と効果音 src/<回>/fx.py から build/<回>/audio.wav と timing.json を作る。
音はすべて合成（外部音源なし）。声: VOICEVOX（配役は script.json の cast）。事前に VOICEVOX エンジンを http://127.0.0.1:50021 で起動しておく"""
import hashlib, io, json, os, sys, urllib.parse, urllib.request, wave
import numpy as np
HOST = os.environ.get("VOICEVOX_URL", "http://127.0.0.1:50021")
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SR = 48000
EP = sys.argv[1]; os.makedirs(f"{ROOT}/build/{EP}", exist_ok=True)
script = json.load(open(f"{ROOT}/src/{EP}/script.json", encoding="utf-8")); lines, cast = script["lines"], script["cast"]
CACHE = f"{ROOT}/build/tts"; os.makedirs(CACHE, exist_ok=True)
def post(path, body=b""):   # 同じ文は合成し直さない
    f = f"{CACHE}/{hashlib.sha1(path.encode() + b'|' + body).hexdigest()}"
    if os.path.exists(f): return open(f, "rb").read()
    r = urllib.request.Request(HOST + path, data=body, headers={"Content-Type": "application/json"})
    x = urllib.request.urlopen(r, timeout=60).read(); open(f, "wb").write(x); return x
def tts(text, sp, o):
    """1区切りを合成。強さは区切りごとに v で決める（全体を同じ音量にそろえない）"""
    q = json.loads(post(f"/audio_query?speaker={sp}&text={urllib.parse.quote(text)}"))
    if "k" in o: q["accent_phrases"] = json.loads(post(f"/accent_phrases?speaker={sp}&is_kana=true&text={urllib.parse.quote(o['k'])}"))   # k: 読みとアクセントを直接指定
    q.update(speedScale=o.get("s", 1.1), intonationScale=o.get("i", 1.2), pitchScale=o.get("p", 0), outputSamplingRate=SR, outputStereo=False)
    with wave.open(io.BytesIO(post(f"/synthesis?speaker={sp}", json.dumps(q).encode()))) as w:
        assert w.getframerate() == SR
        x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    on = np.where(np.abs(x) > 0.01)[0]; x = x[max(0, on[0] - 1200): on[-1] + 2400]
    return x / np.abs(x).max() * o.get("v", 1)
S, E, voices, marks, t = [], [], [], {}, 0.0
for i, l in enumerate(lines):
    S.append(t); t += l.get("lead", 0)
    for text, o in l["voice"]:
        x = tts(text, o.get("st", cast[l["speaker"]]["id"]), o)
        if "mark" in o: marks[o["mark"]] = t
        voices.append((t, x)); t += len(x) / SR
        if "end" in o: marks[o["end"]] = t
        t += o.get("gap", .2)
    if not l["voice"]: t += l.get("rest", 1.7)
    E.append(t)
total = t
N = int(total * SR) + 1
voice, fx, bgm = np.zeros(N), np.zeros(N), np.zeros(N)
def add(buf, at, x, g=1.0):
    a = int(at * SR); n = min(len(x), N - a)
    if n > 0: buf[a:a + n] += x[:n] * g
for s, x in voices: add(voice, s, x)
rnd = np.random.default_rng(3)
tt = lambda d: np.arange(int(d * SR)) / SR
def ding(f, d=.5): q = tt(d); return (np.sin(2*np.pi*f*q) + .4*np.sin(4*np.pi*f*q)) * np.exp(-q * 9)
def noise(d, k):
    x = np.convolve(rnd.standard_normal(int(d * SR)), np.ones(k) / k, "same"); return x / np.abs(x).max()
def ring(at, d=.6):   # 電話の着信音
    q = tt(d); add(fx, at, (np.sin(2*np.pi*880*q) + np.sin(2*np.pi*1108*q)) * (.5 + .5*np.sign(np.sin(2*np.pi*22*q))) * np.minimum(1, (d-q)*30), .16)
def thud(at, g): q = tt(.9); add(fx, at, np.sin(2*np.pi*(45*q + 6*(1-np.exp(-q*14)))) * np.exp(-q*6), g); add(fx, at, noise(.5, 5) * np.exp(-tt(.5) * 12), g * .6)
def click(at, g=.7): add(fx, at, noise(.08, 3) * np.exp(-tt(.08) * 40), g)
def sweep(at, f0, f1, d, g): q = tt(d); add(fx, at, np.sin(2*np.pi*(f0*q + (f1-f0)*q*q/(2*d))) * np.minimum(1, (d-q)*12), g)
def chin(at, g=.3): click(at, .3); add(fx, at + .03, ding(2093, .9), g); add(fx, at + .03, ding(2637, .9), g * .6)   # レジの「チーン」
EST = EP.startswith("E")   # お見積り課（別シリーズ）は、着信音の代わりにレジの音・別の BGM
if EST: chin(.05); chin(S[-1] + .15)
else:
    ring(0.02)
    if "hook" in script: ring(S[-1] + .15, .55)   # 新しい形: 1回だけ鳴らして、最初の着信音につなげる
    elif "greet" not in script: ring(S[-1] + .15, .55); ring(S[-1] + .95, .55)
thud(marks.get("stamp", S[-2] + .1), 1.0)   # ハンコ。stamp の印があればその瞬間に押す
cues, mutes = {}, []   # fx.py が効果音を足し、BGM を止める区間と映像用の合図を返す
exec(open(f"{ROOT}/src/{EP}/fx.py", encoding="utf-8").read())
# BGM: 控えめなベルのアルペジオ（112BPM）
beat = 60 / 112 / 2
chords = [(293.7, 370, 440, 587.3), (246.9, 293.7, 370, 493.9), (196, 246.9, 392, 493.9), (220, 277.2, 440, 554.4)] if EST else [(261.6, 329.6, 392, 523.3), (220, 261.6, 329.6, 440), (174.6, 261.6, 349.2, 440), (196, 246.9, 392, 493.9)]
chords = globals().get("CH", chords)   # 季節の特別編は fx.py で和音を差し替える
for k in range(int(total / beat)):
    c = chords[(k // 8) % 4]; q = tt(.45)
    add(bgm, k * beat, np.sin(2*np.pi*c[[0, 2, 1, 3][k % 4]]*2*q) * np.exp(-q * 8), .5)
    if k % 4 == 0: q = tt(.8); add(bgm, k * beat, np.sin(2*np.pi*c[0]/2*q) * np.exp(-q * 4) * np.minimum(1, q*200), .8)
# 一拍置くところは BGM も止める
for m0, m1 in mutes + [(marks["beat1"], S[2]), (marks["hush"], S[-1])]:
    g = np.interp(np.arange(N) / SR, [m0 - .08, m0, m1, m1 + .08], [1, 0, 0, 1]); bgm *= g
mouth = [float(np.abs(voice[k*1600:(k+1)*1600]).mean()) for k in range(N//1600+1)]
json.dump({"S": S, "E": E, "total": total, **marks, **cues, "mouth": mouth}, open(f"{ROOT}/build/{EP}/timing.json", "w"))
env = np.convolve(np.abs(voice[::480]), np.ones(25) / 25, "same")
duck = np.interp(np.arange(N), np.arange(len(env)) * 480, 1 - .5 * np.minimum(1, env / .08))
mix = voice * .85 + fx * .55 + bgm * .13 * duck
f = int(.02 * SR); mix[:f] *= np.linspace(0, 1, f); mix[-f:] *= np.linspace(1, 0, f)
mix *= .9 / np.abs(mix).max()
with wave.open(f"{ROOT}/build/{EP}/audio.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
print(f"total {total:.2f}s", [round(s, 2) for s in S])
