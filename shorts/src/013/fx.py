sweep(marks["night"] + .1, 520, 90, .8, .2)
sweep(marks["all"] + .1, 200, 1300, .9, .16); add(fx, marks["all"] + .95, ding(1568), .2)
for k in range(4): click(marks["walk"] + k * .26, .35)
for a in (marks["trip"], S[10], marks["t3"]): thud(a, .55)
thud(marks["t3"] + .3, .45); add(fx, marks["len"], ding(988), .16)
mutes = [(marks["night"], S[3]), (marks["trip"] - .05, S[9])]
