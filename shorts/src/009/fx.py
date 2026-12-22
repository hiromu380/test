sweep(marks["off"] + .1, 180, 420, .8, .16)
for k in range(14): click(marks["wait"] + .1 + k * .093, .3)
d = marks["hush"] + .4 - marks["boom"]; q = tt(d)                                              # 太陽のごう音（声が聞こえる大きさに抑える）
g = np.interp(q, [0, .05, S[7] - marks["boom"], S[8] - marks["boom"], d - .4, d], [0, 1, 1, .5, .5, 0])
add(fx, marks["boom"], (noise(d, 60) * .9 + .3 * np.sin(2*np.pi*48*q) * (.7 + .3*np.sin(2*np.pi*7*q))) * g, .62)
sweep(marks["hush"] + .05, 420, 60, .5, .15)
mutes = [(marks["off"], S[4]), (marks["wait"], S[14])]
