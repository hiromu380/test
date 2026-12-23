"""台本を読みやすい形で出す。python3 tools/script_md.py 042 E04"""
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
for n in sys.argv[1:]:
    d = json.load(open(f"{ROOT}/src/{n}/script.json", encoding="utf-8")); f = f"{ROOT}/build/{n}/timing.json"
    sec = f"（{round(json.load(open(f))['total'])}秒）" if os.path.exists(f) else ""
    print(f"## {n}「{d['title']}」{sec}\nハンコ：{d['stamp']}　次回予告：{' '.join(d.get('next', d.get('greet', [])))}\n")
    for l in d["lines"]:
        v = "".join(x[0] for x in l["voice"]); s = " / ".join([" ".join(l["sub"])] + [" ".join(x[1]) for x in l.get("then", [])])
        if v: print(f"- **{'係' if l['speaker']=='clerk' else '客'}**：{v}　〔字幕：{s}〕")
    print()
