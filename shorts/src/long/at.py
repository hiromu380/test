"""python3 src/long/at.py L04 b9:.5 b14:.8 … → その行の中の割合の時刻をカンマ区切りで出す（render.mjs --sheet 用）"""
import json,sys
t=json.load(open(f'build/{sys.argv[1]}/timing.json'));o=[]
for a in sys.argv[2:]:
    k,*u=a.split(':');i=t['id'][k]
    for q in (u or ['.55']):o.append(t['S'][i]+(t['E'][i]-t['S'][i])*float(q))
print(','.join(f'{x:.2f}' for x in o))
