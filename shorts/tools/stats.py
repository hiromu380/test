"""再生数の記録と集計。
記録: python3 tools/stats.py add < 表   1行に1本、タブ区切り: 動画ID, 公開時刻(ISO), 測った時刻(ISO。Buffer の metricsUpdatedAt), 視聴, 高評価, コメント, 説明文の「本日の苦情：…」か「本日のご注文：…」の行（ロングは説明文の1行目）
集計: python3 tools/stats.py            同じ経過時間（24・72・168時間）でそろえてくらべる。5本未満のグループは「参考」"""
import collections, datetime as D, glob, json, os, re, statistics as st, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); F = f"{R}/auto/data/再生.tsv"
ts = lambda s: D.datetime.fromisoformat(s.replace("Z", "+00:00"))
def rows(): return [l.rstrip("\n").split("\t") for l in open(F, encoding="utf-8")][1:] if os.path.exists(F) else []
if sys.argv[1:] == ["add"]:
    md = {os.path.basename(os.path.dirname(f)): open(f, encoding="utf-8").read() for f in glob.glob(f"{R}/out/*/youtube.md")}
    old = rows(); seen = {(r[1], r[0]) for r in old}; no = {r[1]: r[2] for r in old}; last = {}; ng = 0; new = []
    for r in old: last[r[1]] = max(last.get(r[1], (r[0], 0)), (r[0], int(r[4])))
    for l in sys.stdin:
        if not l.strip(): continue
        p = l.rstrip("\n").split("\t")
        if len(p) != 7: print("NG 列の数が違う:", l.strip()[:80]); ng = 1; continue
        v, pub, at, vi, li, co, tx = (x.strip() for x in p); ts(pub), ts(at); vi, li, co = int(vi), int(li), int(co)
        if v not in no:
            hit = [n for n, t in md.items() if tx and tx in t]
            if len(hit) != 1: print(f"NG どの回かわからない（{len(hit)}件）: {v} {tx[:40]}"); ng = 1; continue
            no[v] = hit[0]
        if (v, at) in seen: continue
        if v in last and ts(at) > ts(last[v][0]) and vi < last[v][1] * .9: print(f"注意 {no[v]} の視聴が減っている（{last[v][1]} → {vi}）。写し間違いか確かめる")
        new.append([at, v, no[v], pub, str(vi), str(li), str(co)]); seen.add((v, at))
    with open(F, "w", encoding="utf-8") as f: f.write("測った時刻\t動画ID\t回\t公開時刻\t視聴\t高評価\tコメント\n" + "".join("\t".join(r) + "\n" for r in sorted(old + new)))
    print(f"記録 {len(new)} 件（全部で {len(old) + len(new)} 件）"); sys.exit(ng)
V = json.load(open(f"{R}/auto/data/動画.json", encoding="utf-8")); by = collections.defaultdict(list)
for r in rows(): by[r[2]].append(((ts(r[0]) - ts(r[3])).total_seconds() / 3600, int(r[4]), int(r[5]), int(r[6]), ts(r[3]) + D.timedelta(hours=9)))
def at(p, h):   # h 時間後の視聴。前後の記録（30時間以内の間）を直線でつなぐ。片側しかなければ、15%以内に近い記録だけ使う（伸びは最初に集まるので、公開時の0回からは推定しない）
    q = [(a, v) for a, v, *_ in p]; near = min(q, key=lambda x: abs(x[0] - h))
    if abs(near[0] - h) <= h * .15: return near[1]
    for (a, x), (b, y) in zip(q, q[1:]):
        if a <= h <= b and b - a <= 30: return x + (y - x) * (h - a) / (b - a or 1)
H = (24, 72, 168); T = {}
print("回\t公開(日本時間)\t経過\t視聴\t高評価\tコメント\t" + "\t".join(f"{h}時間" for h in H) + "\t題名")
for n, p in sorted(by.items(), key=lambda x: x[1][0][4]):
    p.sort(); a, v, l, c, pub = p[-1]; T[n] = {h: at(p, h) for h in H}
    print(f"{n}\t{pub:%m/%d %H:%M}\t{a:.0f}時間\t{v}\t{l}\t{c}\t" + "\t".join("まだ" if x is None else f"{x:.0f}" for x in T[n].values()) + f"\t{V.get(n, {}).get('題名', '？ 動画.json にない')}")
S = [n for n in T if not n.startswith("L")]
G = {"出だし": lambda n: V[n]["出だし"], "分野": lambda n: V[n]["分野"], "シリーズ": lambda n: "お見積り課" if n[0] == "E" else "相談室", "長さ": lambda n: "〜42秒" if V[n]["秒"] <= 42 else "43〜50秒" if V[n]["秒"] <= 50 else "51秒〜", "公開時刻": lambda n: f"{by[n][0][4].hour // 6 * 6}時〜", "試したこと": lambda n: V[n].get("試したこと") or "なし"}
for h in H:
    ok = [n for n in S if T[n][h] is not None and n in V]
    if not ok: print(f"\n## {h}時間後：まだデータなし"); continue
    print(f"\n## {h}時間後の視聴（ショート {len(ok)}本、まん中の値 {st.median(T[n][h] for n in ok):.0f}）")
    for g, f in G.items():
        d = collections.defaultdict(list)
        for n in ok: d[f(n)].append(T[n][h])
        print(g + "： " + " / ".join(f"{k} {st.median(x):.0f}（{len(x)}本{'・参考' if len(x) < 5 else ''}）" for k, x in sorted(d.items(), key=lambda q: -st.median(q[1]))))
