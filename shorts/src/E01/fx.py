def beep(at, d=.05, g=.12, f=1900): q = tt(d); add(fx, at, np.sign(np.sin(2*np.pi*f*q)) * np.minimum(1, (d-q)*90), g)
def prt(at, d=.45, g=.2):                                                                       # レシートの印字
    q = tt(d); add(fx, at, noise(d, 4) * (.35 + .65 * np.sign(np.sin(2*np.pi*26*q))) * np.minimum(1, (d-q)*20), g)
for a in (S[3], marks["yr"], S[5], marks["oni"], marks["yado"], marks["subt"], S[9], marks["road"]): prt(a); beep(a + .45)
chin(marks["ok"] + .1); sweep(marks["cliff"] + .1, 700, 90, .5, .2)
d = S[10] - marks["print"] - .25; prt(marks["print"] + .1, d, .4)
for k in range(int(d / .09)): beep(marks["print"] + .1 + k * .09, .035, .07, 1500 + k * 60)
thud(marks["total2"], 1.0); chin(marks["total2"] + .1)
mutes = [(marks["cliff"], S[9]), (marks["print"], S[11]), (S[13] - .05, S[14])]
