for k in range(12):                                                                              # ガタンゴトン
    a = S[2] + k * .8
    if a < marks["mini"] + 1.4: click(a, .3); click(a + .14, .22)
sweep(marks["mini"] + .1, 1300, 260, .8, .2); add(fx, marks["mini"] + 1.0, ding(1568), .2)
add(fx, marks["egg"] + .1, ding(988), .2)
q = tt(1.1); add(fx, marks["arr"], noise(1.1, 12) * (1 - q/1.1) * np.minimum(1, q*8), .3)
for k, f in enumerate((784, 988, 1175)): add(fx, S[6] - .45 + k * .14, ding(f, .5), .13)
for a in (0, .55): sweep(marks["hop"] + a, 300, 800, .22, .2)
sweep(marks["hop"] + 1.1, 300, 700, .22, .16); thud(marks["hop"] + 1.6, .6)
k = marks["hoho"]
while k < S[10] - .1: click(k, .13); k += .11
sweep(marks["h140"], 400, 1200, marks["run"] + .8 - marks["h140"], .08)
mutes = [(marks["mini"], S[3]), (marks["hop"], S[8]), (marks["run"], S[9])]
