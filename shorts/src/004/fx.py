def lever(at, f0, f1): click(at, .5); sweep(at, f0, f1, .5, .2)                                # 重力ダイヤル
lever(marks["off"] + .2, 420, 210); lever(marks["zero"] + .1, 260, 90); lever(marks["on"] + .05, 90, 420); thud(marks["on"] + .5, .35)
add(fx, marks["w30"], ding(988), .2); add(fx, marks["w30"] + .08, ding(1319), .2)
k = marks["x2"]
while k + 1.28 < S[8]: sweep(k, 260, 620, .3, .16); thud(k + 1.28, .22); k += 1.4             # 半分の重力でジャンプ
sweep(marks["jump"], 260, 900, .6, .18)
d = E[10] - marks["alt"]; sweep(marks["alt"], 180, 420, d, .07)
q = tt(3.4); add(fx, marks["air"] + .4, noise(3.4, 4) * np.sin(np.pi * q / 3.4), .28)          # 空気が抜ける
h = marks["fall"]; sweep(h + .12, 1500, 320, 1.0, .16); thud(h + 1.15, 1.0)                    # 落下
add(fx, h + 1.85, ding(1568, .3), .14)
mutes = [(marks["off"], S[3]), (marks["yase"], S[6]), (marks["zero"], S[9]), (marks["up"], marks["alt"]), (marks["on"], S[14]), (marks["fall"], S[16])]
