"""python3 tools/comment/make.py → out/自動コメント.txt（Apps Script に貼る文）。質問は auto/コメント.md から"""
import re, json
q = re.findall(r"^\| (\d{3,4}|E\d\d) \| (.+?) \|$", open("auto/コメント.md", encoding="utf-8").read(), re.M)
assert len(q) == len({a for a, _ in q}) and all(len(b) < 200 for _, b in q)
s = open("tools/comment/base.gs", encoding="utf-8").read().replace("/*QUESTIONS*/", ",\n".join(f"  {json.dumps(a)}: {json.dumps(b, ensure_ascii=False)}" for a, b in q))
L=re.findall(r"^\| ([^|]+?) \| (.+?) \|$", open("auto/コメント.md", encoding="utf-8").read().split("## ロング")[1], re.M)[1:]
L=[x for x in L if not x[0].startswith("---")]
s = s.replace("/*LONG*/", ",\n".join(f"  {json.dumps(a, ensure_ascii=False)}: {json.dumps(b, ensure_ascii=False)}" for a, b in L))
open("out/自動コメント.txt", "w", encoding="utf-8").write(s); print(len(q), "件 ロング", len(L) + 1, "件")
