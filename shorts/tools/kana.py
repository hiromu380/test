"""読みの確認。python3 tools/kana.py 042 → セリフごとに VOICEVOX の読みを出す（k 指定のある所は指定した読み）"""
import json, os, sys, urllib.parse, urllib.request
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); H = os.environ.get("VOICEVOX_URL", "http://127.0.0.1:50021")
for ep in sys.argv[1:]:
    d = json.load(open(f"{ROOT}/src/{ep}/script.json", encoding="utf-8")); print("##", ep, d["title"])
    for l in d["lines"]:
        for t, o in l["voice"]:
            r = o.get("k") or json.load(urllib.request.urlopen(urllib.request.Request(f"{H}/audio_query?speaker={d['cast'][l['speaker']]['id']}&text={urllib.parse.quote(t)}", method="POST")))["kana"]
            print(f"{'係' if l['speaker']=='clerk' else '客'} {t}\n     → {r}{'（指定）' if 'k' in o else ''}")
