def lever(at): click(at, .5); sweep(at, 420, 110, .5, .2)
lever(marks["off"] + .2); lever(marks["all"] + .15)
add(fx, marks["off"] + .6, ding(1568), .16); add(fx, marks["off"] + .7, ding(2093), .14)       # ツルン
for k in np.arange(marks["run"] + .1, S[4] - .5, .16): sweep(k, 520, 760, .07, .06)            # 空回りする足
sweep(marks["thr"] - .1, 300, 1100, .3, .18); thud(marks["thr"] + .75, .22)                    # 靴を投げる → 遠くで落ちる
for k in range(3): sweep(marks["neji"] + .5 + k * .5, 700, 1300, .12, .07)                     # ネジが回って抜ける
c = marks["crash"]
for k, g in ((.05, .3), (.2, .35), (.38, .4), (.6, .7), (.78, .7), (.96, .7), (1.14, .9)): thud(c + k, g)
for k in range(12): add(fx, c + .1 + k * .1, ding(900 + 1500 * rnd.random(), .2), .06)
mutes = [(marks["off"], S[3]), (marks["beat2"], S[4]), (marks["beat3"], S[8]), (marks["slow"], S[9]), (marks["all"], marks["neji"]), (marks["crash"], S[14])]
