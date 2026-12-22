sweep(marks["clear"] + .1, 900, 2400, .9, .1); add(fx, marks["clear"] + 1.0, ding(2093, .8), .16)
sweep(marks["are"] + .05, 500, 70, .5, .2)
for k in range(3): sweep(S[5] + .7 + k * .06, 700, 1500, .8, .06)
sweep(marks["eyes"] + .05, 300, 900, .15, .22); add(fx, marks["eyes"] + .2, ding(1319, .4), .2)
for k in range(6): click(marks["oni"] + .1 + k * .2, .35)
for k in range(2): click(marks["oni"] + 1.9 + k * .24, .35)
for a, f in ((3.0, 784), (3.12, 1047), (3.24, 1319)): add(fx, marks["oni"] + a, ding(f, .6), .26)
mutes = [(marks["clear"], S[3]), (marks["are"], S[5]), (marks["oni"], S[10])]
