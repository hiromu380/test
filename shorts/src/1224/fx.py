def bell(at, g=.16):                                                                              # 鈴
    for f in (4200, 5300, 6700): q = tt(.16); add(fx, at, np.sin(2*np.pi*f*q) * np.exp(-q*30), g)
def whoosh(at, g=.4): q = tt(.22); add(fx, at, noise(.22, 6) * np.sin(np.pi*q/.22)**2, g)
for k in range(int(marks["wait"] - S[2]) + 2): click(S[2] + .3 + k * 1.0, .16)                    # 時計
whoosh(marks["wait"] + 1.0, .55); bell(marks["wait"] + 1.08, .12)
add(fx, marks["h31"], ding(988), .16); thud(marks["sec"], .5)
whoosh(S[8] + .35, .3)
for k in range(14): click(S[8] + .5 + k * .09, .2)
thud(marks["come"] + .3, .9)
for k in range(3): bell(marks["come"] + .35 + k * .14)
for k in range(3): click(marks["come"] + 1.0 + k * .6, .16)
for k in range(9): click(marks["mob"] + .05 + k * .1, .35)
whoosh(marks["go"] + .05, .7)
for k in range(4): bell(marks["go"] + .1 + k * .12)
whoosh(marks["hush"] + .42, .7); thud(marks["hush"] + .52, .5); add(fx, marks["hush"] + .75, ding(1568), .2)
for k in range(3): bell(marks["hush"] + .5 + k * .12)
for k in range(4): bell(S[-1] + .1 + k * .27, .14)
_b = 60 / 112                                                                                     # BGM に鈴を重ねる
for k in range(int(total / _b)):
    q = tt(.09); add(bgm, k * _b, noise(.09, 2) * np.exp(-q * 45), .5); q = tt(.12); add(bgm, k * _b, np.sin(2*np.pi*5300*q) * np.exp(-q*35), .35)
mutes = [(marks["wait"], S[3]), (marks["come"], marks["mob"]), (marks["go"], S[13])]
