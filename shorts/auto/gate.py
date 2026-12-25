"""予約してよいかを機械で確かめる。python3 auto/gate.py 042 [--before-review]
--before-review: 制作の直後（レビュー前）の検査。付けないときは、レビュー合格・同じ動画であること・二重予約でないことも見る。
問題があれば理由を全部出して、終了コード 1。このファイルや検査の値を、合格させるために変えてはいけない。"""
import hashlib, json, os, re, subprocess, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); no = sys.argv[1]; pre = "--before-review" in sys.argv; ng = []
def bad(x): ng.append(x)
def run(*a): return subprocess.run(a, capture_output=True, text=True)
v = f"{R}/out/{no}/short.mp4"; th = f"{R}/channel/thumbnail-{no}.png"; md = f"{R}/out/{no}/youtube.md"; sha = None
for f in (th, md, f"{R}/auto/plans/{no}.md"):
    if not os.path.exists(f): bad(f"ファイルがない: {os.path.relpath(f, R)}")
if not os.path.exists(v): bad("動画がない")
else:
    sha = hashlib.sha256(open(v, "rb").read()).hexdigest()
    p = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_name,codec_type,width,height,duration", "-of", "json", v).stdout)["streams"]
    vi = next(s for s in p if s["codec_type"] == "video"); au = next((s for s in p if s["codec_type"] == "audio"), None)
    if (vi["codec_name"], vi["width"], vi["height"]) != ("h264", 1080, 1920): bad(f"映像の形式が違う: {vi}")
    if not au: bad("音がない")
    d = float(vi["duration"])
    if not 25 <= d <= 75: bad(f"長さが {d:.1f} 秒（25〜75秒にする）")
    e = run("ffmpeg", "-hide_banner", "-nostats", "-i", v, "-af", "ebur128=peak=true,silencedetect=n=-45dB:d=0.9", "-vf", "scale=270:-1,blackdetect=d=0.2:pix_th=0.05,freezedetect=n=0.0003:d=1.3", "-f", "null", "-").stderr
    lu = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
    if not -17 <= lu <= -13.5: bad(f"音量が {lu} LUFS（-17〜-13.5 にする）")
    if "black_start" in e: bad("真っ黒な画面がある: " + ", ".join(re.findall(r"black_start:[\d.]+", e)))
    for x in re.findall(r"silence_duration: ([\d.]+)", e):
        if float(x) > 2.5: bad(f"無音が {x} 秒続く")
    for x in re.findall(r"freeze_duration: ([\d.]+)", e):
        if float(x) > 3.2: bad(f"絵が {x} 秒止まっている")
n = int(re.sub(r"\D", "", no)); f = f"{R}/src/{no}/script.json"
if (n >= 4 if no[0] == "E" else 43 <= n < 1000) and os.path.exists(f):   # 新しい形（No.043・E04 から）
    if "hook" not in json.load(open(f, encoding="utf-8")): bad("出だしが新しい形ではない（hook がない）")
    f = f"{R}/build/{no}/timing.json"
    if os.path.exists(f):
        s = json.load(open(f))["S"]
        if s[2] > 6: bad(f"本編が始まるまで {s[2]:.1f} 秒（6秒以内にする）")
if os.path.exists(md):
    t = open(md, encoding="utf-8").read(); ti = re.search(r"## タイトル\n(.+)", t)[1]; tg = re.search(r"## タグ.*\n(.+)", t)[1].split(",")
    if len(ti) > 100: bad(f"タイトルが {len(ti)} 文字")
    if no not in ti: bad("タイトルに番号がない")
    if (int(no[1:]) >= 4 if no[0] == "E" else int(no) >= 43) and "【窓口からの質問】\n" not in t: bad("説明欄に【窓口からの質問】がない（auto/コメント.md に1行足して texts.py）")
    if any(len(x) < 2 for x in tg) or len(",".join(tg)) > 450: bad("タグの長さが決まりに合わない")
if not pre:
    f = f"{R}/auto/reviews/{no}.json"
    if not os.path.exists(f): bad("レビュー結果がない")
    else:
        r = json.load(open(f, encoding="utf-8"))
        if r.get("verdict") != "合格": bad(f"レビューが合格ではない: {r.get('verdict')}")
        if r.get("must_fix"): bad("直す点が残っている")
        if r.get("sha256") != sha: bad("レビューした動画と、いまの動画が違う（レビューのあとに作り直している）")
    ep = next((e for e in json.load(open(f"{R}/auto/state.json", encoding="utf-8"))["episodes"] if e["no"] == no), None)
    if ep and (ep.get("post_id") or ep["status"] in ("予約済み", "公開済み", "取り下げ")): bad(f"もう予約した回: {ep}")
print("\n".join("NG " + x for x in ng) or f"OK {no}"); print("sha256", sha); sys.exit(bool(ng))
