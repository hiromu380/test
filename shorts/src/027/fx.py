for k in range(14): add(fx, marks["more"] + .1 + k * .1, ding(1400 + 160 * ((k * 5) % 9), .4), .07)
for k in range(12): add(fx, marks["motto"] + .1 + k * .07, ding(1500 + 150 * ((k * 4) % 9), .4), .07)
sweep(marks["inf"] + .1, 160, 1900, 1.7, .16); q = tt(1.9); add(fx, marks["inf"] + .1, noise(1.9, 18) * (q/1.9)**2, .4); thud(marks["inf"] + 1.7, .6)
for k in range(17): click(S[6] + .5 + k * .13, .13)
add(fx, marks["suki"] + .1, ding(988), .16)
for k in range(3): click(marks["ima"] + .2 + k * .5, .3)
mutes = [(marks["inf"], S[5]), (marks["ima"] - 1.0, S[10])]
