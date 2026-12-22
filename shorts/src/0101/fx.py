def ki(at, g=.5): q = tt(.18); add(fx, at, (np.sin(2*np.pi*1450*q) + .6*np.sin(2*np.pi*2310*q)) * np.exp(-q*38), g)   # 拍子木
sweep(marks["warp"] + .05, 300, 1500, .6, .2); add(fx, marks["warp"] + .75, ding(1568), .2)
thud(marks["dec"], .45); sweep(marks["dec"], 500, 160, .4, .14)
sweep(marks["up"], 120, 1500, 1.9, .2); add(fx, marks["up"] + 1.95, ding(1760), .2)
add(fx, marks["see"], ding(988), .16); add(fx, S[8], ding(1319), .2); add(fx, S[8] + .1, ding(1760), .2)
sweep(marks["fall"] + .05, 1500, 260, 1.45, .22)
sweep(marks["land"] - .1, 700, 80, .5, .2); thud(marks["land"] + .4, 1.0)
ki(S[-1] + .05); ki(S[-1] + .25)
CH = [(293.7, 440, 493.9, 587.3), (329.6, 392, 493.9, 659.3), (293.7, 392, 440, 587.3), (246.9, 329.6, 440, 493.9)]
mutes = [(marks["dec"] - .05, S[5]), (marks["fall"], S[10]), (marks["land"] + .3, S[11])]
