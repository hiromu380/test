"""台本から音声・効果音・BGM を作り build/audio.wav と build/timing.json を出力する。
音はすべて合成（外部音源なし）。声: VOICEVOX:ずんだもん。事前に VOICEVOX エンジンを http://127.0.0.1:50021 で起動しておく"""
import io, json, os, urllib.parse, urllib.request, wave
import numpy as np
HOST, SPEAKER = os.environ.get("VOICEVOX_URL", "http://127.0.0.1:50021"), 3  # 3 = ずんだもん（ノーマル）
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SR = 48000
lines = json.load(open(f"{ROOT}/src/script.json", encoding="utf-8"))["lines"]
def post(path, body=b""):
    r = urllib.request.Request(HOST + path, data=body, headers={"Content-Type": "application/json"})
    return urllib.request.urlopen(r, timeout=60).read()
def tts(text):
    q = json.loads(post(f"/audio_query?speaker={SPEAKER}&text={urllib.parse.quote(text)}"))
    print(q["kana"])
    q.update(speedScale=1.15, intonationScale=1.15, outputSamplingRate=SR, outputStereo=False)
    with wave.open(io.BytesIO(post(f"/synthesis?speaker={SPEAKER}", json.dumps(q).encode()))) as w:
        assert w.getframerate() == SR
        return np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
S, E, voices, t = [], [], [], 0.0
for i, l in enumerate(lines):
    x = tts(l["voice"]); x = x / np.abs(x).max()
    on = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, on[0] - 1500): on[-1] + 3000]
    voices.append(x); S.append(t)
    t += len(x) / SR + {2: 0.45, 5: 0.6, 6: 0.35, 11: 0.1}.get(i, 0.2)
    E.append(t)
total = t
impact = E[5] - 1.0
json.dump({"S": S, "E": E, "total": total, "impact": impact}, open(f"{ROOT}/build/timing.json", "w"))
N = int(total * SR) + 1
voice, fx, bgm = np.zeros(N), np.zeros(N), np.zeros(N)
def add(buf, at, x, g=1.0):
    a = int(at * SR); n = min(len(x), N - a)
    if n > 0: buf[a:a + n] += x[:n] * g
for s, x in zip(S, voices): add(voice, s, x)
rnd = np.random.default_rng(3)
tt = lambda d: np.arange(int(d * SR)) / SR
def ding(f, d=.5): q = tt(d); return (np.sin(2*np.pi*f*q) + .4*np.sin(4*np.pi*f*q)) * np.exp(-q * 9)
def noise(d, k):
    x = np.convolve(rnd.standard_normal(int(d * SR)), np.ones(k) / k, "same"); return x / np.abs(x).max()
for k in range(3): add(fx, S[1] + (E[1]-S[1]) * [0.02, .3, .56][k], ding(660 + 110 * k, .3), .22)
for at in (S[3] + 1.0, S[4] + .9): add(fx, at, ding(988), .25); add(fx, at + .08, ding(1319), .25)
d = impact - S[3]; q = tt(d)   # 落下の風切り音
add(fx, S[3], noise(d, 12)[:len(q)] * (q / d) ** 2, .3)
q = tt(.9); add(fx, impact, np.sin(2*np.pi*(45*q + 6*(1-np.exp(-q*14)))) * np.exp(-q*6), .8)
add(fx, impact, noise(.7, 5) * np.exp(-tt(.7) * 8), .5)
for k, f in enumerate((784, 988, 1175, 1568)): add(fx, S[6] + .05 + k * .07, ding(f), .2)
add(fx, S[9] + .1, noise(.6, 25) * np.sin(np.pi * tt(.6) / .6), .3)
# BGM: 控えめなベルのアルペジオ（112BPM）
beat = 60 / 112 / 2
chords = [(261.6, 329.6, 392, 523.3), (220, 261.6, 329.6, 440), (174.6, 261.6, 349.2, 440), (196, 246.9, 392, 493.9)]
for k in range(int(total / beat)):
    c = chords[(k // 8) % 4]; q = tt(.45)
    add(bgm, k * beat, np.sin(2*np.pi*c[[0, 2, 1, 3][k % 4]]*2*q) * np.exp(-q * 8), .5)
    if k % 4 == 0: q = tt(.8); add(bgm, k * beat, np.sin(2*np.pi*c[0]/2*q) * np.exp(-q * 4) * np.minimum(1, q*200), .8)
env = np.convolve(np.abs(voice[::480]), np.ones(25) / 25, "same")
duck = np.interp(np.arange(N), np.arange(len(env)) * 480, 1 - .5 * np.minimum(1, env / .08))
mix = voice * .85 + fx * .55 + bgm * .13 * duck
f = int(.02 * SR); mix[:f] *= np.linspace(0, 1, f); mix[-f:] *= np.linspace(1, 0, f)
mix *= .9 / np.abs(mix).max()
with wave.open(f"{ROOT}/build/audio.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
print(f"total {total:.2f}s", [round(s, 2) for s in S], "impact", round(impact, 2))
