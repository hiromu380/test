"""python3 src/long/suji.py L09 [.35,.85] → 字幕に数字がある行の時刻を出す（render.mjs --sheet 用）。画面の数字と字幕の数字が同じかを見るため"""
import importlib.util,json,re,sys
EP=sys.argv[1];u=[float(x) for x in (sys.argv[2] if len(sys.argv)>2 else '.4,.92').split(',')]
sp=importlib.util.spec_from_file_location('s',f'src/{EP}/script.py');Z=importlib.util.module_from_spec(sp);sys.dont_write_bytecode=True;sp.loader.exec_module(Z)
t=json.load(open(f'build/{EP}/timing.json'));o=[]
for i,l in enumerate(Z.LINES):
    s=l[1] if isinstance(l[1],str) else ' '.join(str(x) for x in l[1])
    if re.search(r'[0-9０-９]',s):o+=[t['S'][i]+(t['E'][i]-t['S'][i])*q for q in u]
print(','.join(f'{x:.2f}' for x in o))
