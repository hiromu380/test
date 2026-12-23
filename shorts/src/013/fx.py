sweep(marks["night"] + .1, 520, 90, .8, .2)
sweep(marks["all"] + .1, 200, 1300, .9, .16); add(fx, marks["all"] + .95, ding(1568), .2)
for d in (.0, .59, 1.0): click(marks["walk"] + d, .35)   # 足音は画面の足に合わせる
for a in (S[10] - .43, marks["t2"] + .25): click(a, .35)
for a in (marks["trip"], S[10], marks["t3"]): thud(a, .55)
thud(marks["t3"] + .3, .45); add(fx, marks["len"], ding(988), .16)
mutes = [(marks["night"], S[3]), (marks["trip"] - .05, S[9])]
