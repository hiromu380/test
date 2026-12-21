"""台本から音声・効果音・BGM を作り build/audio.wav と build/timing.json を出力する。
音はすべて合成（外部音源なし）。声: VOICEVOX（配役は script.json の cast）。事前に VOICEVOX エンジンを http://127.0.0.1:50021 で起動しておく"""
import io, json, os, urllib.parse, urllib.request, wave
import numpy as np
HOST = os.environ.get("VOICEVOX_URL", "http://127.0.0.1:50021")
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SR = 48000
script = json.load(open(f"{ROOT}/src/script.json", encoding="utf-8")); lines, cast = script["lines"], script["cast"]
def post(path, body=b""):
    r = urllib.request.Request(HOST + path, data=body, headers={"Content-Type": "application/json"})
    return urllib.request.urlopen(r, timeout=60).read()
def tts(text, sp, o):
    """1区切りを合成。強さは区切りごとに v で決める（全体を同じ音量にそろえない）"""
    q = json.loads(post(f"/audio_query?speaker={sp}&text={urllib.parse.quote(text)}"))
    q.update(speedScale=o.get("s", 1.1), intonationScale=o.get("i", 1.2), pitchScale=o.get("p", 0), outputSamplingRate=SR, outputStereo=False)
    with wave.open(io.BytesIO(post(f"/synthesis?speaker={sp}", json.dumps(q).encode()))) as w:
        assert w.getframerate() == SR
        x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    on = np.where(np.abs(x) > 0.01)[0]; x = x[max(0, on[0] - 1200): on[-1] + 2400]
    return x / np.abs(x).max() * o.get("v", 1)
S, E, voices, marks, t = [], [], [], {}, 0.0
LEAD = {0: .75, 9: .15, 11: .12}   # 声の前に置く間
for i, l in enumerate(lines):
    S.append(t); t += LEAD.get(i, 0)
    for text, o in l["voice"]:
        x = tts(text, o.get("st", cast[l["speaker"]]["id"]), o)
        if "mark" in o: marks[o["mark"]] = t
        voices.append((t, x)); t += len(x) / SR
        if "end" in o: marks[o["end"]] = t
        t += o.get("gap", .2)
    if not l["voice"]: t += 1.7
    E.append(t)
total, impact = t, marks["imp"]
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
ring(0.02); ring(S[12] + .15, .55); ring(S[12] + .95, .55)
SW = marks["off"] + .35; add(fx, SW, noise(.08, 3) * np.exp(-tt(.08) * 40), .7); q = tt(.8); add(fx, SW, np.sin(2*np.pi*(500*q - 260*q*q)) * np.exp(-q*4), .25)
add(fx, S[9] + .1, noise(.08, 3) * np.exp(-tt(.08) * 40), .7); q = tt(.6); add(fx, S[9] + .1, np.sin(2*np.pi*(250*q + 300*q*q)) * np.exp(-q*4), .25)
for at in (marks["m3"], marks["m9"]): add(fx, at, ding(988), .25); add(fx, at + .08, ding(1319), .25)
d = impact - S[4]; q = tt(d)   # 落下の風切り音
add(fx, S[4], noise(d, 12)[:len(q)] * (q / d) ** 2, .3)
add(fx, marks["x2"], ding(660), .2); add(fx, marks["p500"], ding(1319), .2); thud(impact, .9); thud(S[11] + .1, 1.0)
# BGM: 控えめなベルのアルペジオ（112BPM）
beat = 60 / 112 / 2
chords = [(261.6, 329.6, 392, 523.3), (220, 261.6, 329.6, 440), (174.6, 261.6, 349.2, 440), (196, 246.9, 392, 493.9)]
for k in range(int(total / beat)):
    c = chords[(k // 8) % 4]; q = tt(.45)
    add(bgm, k * beat, np.sin(2*np.pi*c[[0, 2, 1, 3][k % 4]]*2*q) * np.exp(-q * 8), .5)
    if k % 4 == 0: q = tt(.8); add(bgm, k * beat, np.sin(2*np.pi*c[0]/2*q) * np.exp(-q * 4) * np.minimum(1, q*200), .8)
# 一拍置くところは BGM も止める
for m0, m1 in ((marks["beat1"], S[2]), (marks["off"], S[3]), (impact - .28, S[7]), (E[8] - .5, S[9]), (marks["hush"], S[12])):
    g = np.interp(np.arange(N) / SR, [m0 - .08, m0, m1, m1 + .08], [1, 0, 0, 1]); bgm *= g
mouth = [float(np.abs(voice[k*1600:(k+1)*1600]).mean()) for k in range(N//1600+1)]
json.dump({"S": S, "E": E, "total": total, "impact": impact, "sw": SW, **marks, "mouth": mouth}, open(f"{ROOT}/build/timing.json", "w"))
env = np.convolve(np.abs(voice[::480]), np.ones(25) / 25, "same")
duck = np.interp(np.arange(N), np.arange(len(env)) * 480, 1 - .5 * np.minimum(1, env / .08))
mix = voice * .85 + fx * .55 + bgm * .13 * duck
f = int(.02 * SR); mix[:f] *= np.linspace(0, 1, f); mix[-f:] *= np.linspace(1, 0, f)
mix *= .9 / np.abs(mix).max()
with wave.open(f"{ROOT}/build/audio.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
print(f"total {total:.2f}s", [round(s, 2) for s in S], "impact", round(impact, 2))
