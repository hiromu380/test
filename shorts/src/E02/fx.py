def beep(at, d=.05, g=.12, f=1900): q = tt(d); add(fx, at, np.sign(np.sin(2*np.pi*f*q)) * np.minimum(1, (d-q)*90), g)
def prt(at, d=.45, g=.2): q = tt(d); add(fx, at, noise(d, 4) * (.35 + .65 * np.sign(np.sin(2*np.pi*26*q))) * np.minimum(1, (d-q)*20), g)
for a in (S[3], S[3] + .5, marks["nore"], marks["km1"], marks["ton"], marks["ton"] + .75): prt(a, .4); beep(a + .4)
sweep(marks["up"] + .05, 260, 900, 1.3, .13); add(fx, marks["noru"], ding(1319), .16)
sweep(marks["thru"] + .2, 1100, 150, 1.5, .2); q = tt(1.7); add(fx, marks["thru"] + .3, noise(1.7, 16) * np.sin(np.pi*q/1.7), .4)
d = S[8] - marks["print"] - .2; prt(marks["print"] + .1, d, .4)
for k in range(int(d / .09)): beep(marks["print"] + .1 + k * .09, .035, .07, 1500 + k * 60)
thud(marks["total2"], 1.0); chin(marks["total2"] + .1)
k = marks["mofu"]
while k < S[10] - .2: sweep(k, 260, 420, .2, .16); k += .52
sweep(marks["fall"] + .2, 1300, 140, .85, .2); thud(marks["fall"] + 1.05, 1.5); add(fx, marks["fall"] + 1.05, noise(1.0, 30) * np.exp(-tt(1.0) * 4), .8)
mutes = [(marks["thru"], S[5]), (marks["print"], S[8]), (marks["fall"], S[12])]
