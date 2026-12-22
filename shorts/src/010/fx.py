sweep(marks["off"] + .1, 420, 160, .6, .18); add(fx, marks["off"] + .75, ding(1319), .18)
sweep(marks["hot"], 500, 1500, .18, .2); click(marks["hot"], .5)
for k in range(2): q = tt(.4); add(fx, S[5] + .05 + k * .45, noise(.4, 6) * np.sin(np.pi * q / .4), .22)  # ふーふー
add(fx, S[9] + .6, ding(1568), .2)
d = S[10] - .2 - (marks["up3"] + .2); sweep(marks["up3"] + .2, 160, 620, d, .1)                # 体温上昇
mutes = [(marks["off"], S[3]), (marks["b3"], S[9])]
