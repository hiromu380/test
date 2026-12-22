sweep(marks["green"] + .1, 300, 1200, .5, .18); add(fx, marks["green"] + .6, ding(1568), .2)
sweep(marks["sun"] + .05, 200, 520, 1.0, .09); add(fx, marks["oni"], ding(988), .2)
sweep(marks["leaf"] + .1, 180, 700, .45, .2); thud(marks["leaf"] + .55, .45)
add(fx, marks["tatami"], ding(988), .16)
q = tt(1.3); add(fx, marks["rain"] + .05, noise(1.3, 4) * np.minimum(1, q * 6) * np.minimum(1, (1.3 - q) * 4), .2)
for a in (marks["rain"] + .35,):                                                                # ぐう〜
    q = tt(.7); add(fx, a, np.sin(2*np.pi*(95*q + 9*np.sin(2*np.pi*5*q))) * np.sin(np.pi*q/.7), .5)
mutes = [(marks["still"], S[9]), (marks["rain"], S[10])]
