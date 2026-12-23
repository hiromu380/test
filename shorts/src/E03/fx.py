def beep(at, d=.05, g=.12, f=1900): q = tt(d); add(fx, at, np.sign(np.sin(2*np.pi*f*q)) * np.minimum(1, (d-q)*90), g)
def prt(at, d=.45, g=.2): q = tt(d); add(fx, at, noise(d, 4) * (.35 + .65 * np.sign(np.sin(2*np.pi*26*q))) * np.minimum(1, (d-q)*20), g)
for a in (S[3] + .05, marks["truck"] - .35, S[5] + .5, marks["oku"] + .4, S[8] + .4, marks["oi"] - .7, S[10] + .5, marks["shin"] + .5): prt(a, .4); beep(a + .4)
q = tt(1.1); add(fx, S[3] + .1, np.sign(np.sin(2*np.pi*(55 + 14*q)*q)) * np.sin(np.pi*q/1.1), .16)
d = S[6] - marks["print"] - .2; prt(marks["print"] + .1, d, .4)
for k in range(int(d / .09)): beep(marks["print"] + .1 + k * .09, .035, .07, 1500 + k * 60)
thud(marks["total2"], 1.0); chin(marks["total2"] + .1)
q = tt(1.6); add(fx, marks["oi"], noise(1.6, 26) * np.sin(np.pi*q/1.6), .45)
q = tt(1.0); add(fx, S[10] + .05, noise(1.0, 12) * np.sin(np.pi*q), .4)
d = S[11] - marks["ride"]; k = marks["ride"] + .1
while k < S[11] - .2: click(k, .2); click(k + .12, .16); k += .62
add(fx, marks["ride"] + .05, ding(1319, .6), .2); sweep(marks["ride"] + 1.35, 400, 1200, .4, .16); add(fx, marks["ride"] + 1.8, ding(1760, .8), .18)
mutes = [(marks["truck"], S[4]), (marks["print"], S[6]), (marks["oi"], S[9]), (marks["ride"], S[11])]
