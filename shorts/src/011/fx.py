sweep(marks["grow"] + .1, 120, 700, .35, .2); thud(marks["grow"] + .4, .8)
for k in range(5): sweep(marks["fall"] + .15 + k * .14, 300, 220, .08, .1)                     # ぐらぐら
thud(marks["fall"] + .85, .9)
for a, f in ((marks["tab"], 784), (marks["tab"] + 1.5, 988)): add(fx, a, ding(f), .2)
thud(marks["wt"] + .3, .45)
sweep(marks["back"] + .15, 700, 160, .45, .2)
for k in range(12): click(marks["carry"] + .5 + k * .13, .16)                                  # 行列の足音
mutes = [(marks["grow"], S[5]), (marks["fall"], marks["tab"]), (marks["carry"], marks["oni"])]
