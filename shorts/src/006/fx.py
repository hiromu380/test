click(marks["off"] - .1, 1.0); click(marks["on"] - .1, 1.0)
d = marks["dark"] - marks["run"]
for k in range(int(d / .12)): click(marks["run"] + k * .12, .16)                               # 早送りの秒針
thud(marks["dark"], .7); sweep(marks["dark"], 500, 60, .8, .2)
q = tt(2.4); add(fx, marks["ice"], noise(2.4, 14) * np.sin(np.pi * q / 2.4), .3)               # 風
mutes = [(marks["off"], S[4]), (marks["dark"], S[7]), (marks["on"], S[12])]
