sweep(marks["flip"] + .3, 500, 1400, .4, .16); add(fx, marks["flip"] + .75, ding(1568, .8), .2)
for k in range(5): click(marks["miss"] + .1 + k * .26, .3); add(fx, marks["miss"] + .1 + k * .26, noise(.1, 20) * np.exp(-tt(.1) * 30), .3)
add(fx, S[5] + .6, ding(1319, .4), .14); sweep(marks["zengo"], 500, 900, .4, .1); add(fx, marks["zengo"] + .45, ding(1047, .5), .16)
for f in (110, 117, 131): add(fx, marks["gaan"] + .1, np.sin(2*np.pi*f*tt(1.5)) * np.exp(-tt(1.5) * 2.4), .3)
thud(marks["gaan"] + .1, .9)
mutes = [(marks["flip"], S[3]), (marks["miss"], S[4]), (marks["gaan"], S[8])]
