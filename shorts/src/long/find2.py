"""写真を探す（第2号から）。python src/long/find2.py L02 → build/mat/sel_L02.json。探す物は src/L02/want.json"""
import csv,sys,json,os,concurrent.futures as cf,subprocess
EP=sys.argv[1];want=json.load(open(f'src/{EP}/want.json'));os.chdir('build/mat');names={a:b for a,b in csv.reader(open('cd.csv'))};lab={}
for f in('vl.csv','tl.csv'):
    for i,_,l,c in csv.reader(open(f)):
        if c in('1.0','1'):lab.setdefault(i,set()).add(names.get(l,l))
info=json.load(open('info.json'));P={'Person','Human face','Man','Woman','Girl','Boy','Clothing','People','Human body','Crowd','Cartoon','Text','Font','Advertising','Toy'};sel={}
for k,o in want.items():
    w,need,ban=o[0],set(o[1]) if len(o)>1 else set(),P|set(o[2] if len(o)>2 else [])
    c=[(-(sum(x in v for x in w)),len(v),i) for i,v in lab.items() if i in info and 'licenses/by/2.0' in (info[i][4] or '') and any(x in v for x in w) and not v&ban and (not need or need&v)]
    sel[k]=[i for *_,i in sorted(c)][:24]
json.dump(sel,open(f'sel_{EP}.json','w'));print({k:len(v) for k,v in sel.items()})
def dl(i):
    p=f'oi/{i}.jpg'
    if not os.path.exists(p):subprocess.run(['curl','-s','-f','-m','20','-o',p,f"https://open-images-dataset.s3.amazonaws.com/{info[i][0]}/{i}.jpg"])
with cf.ThreadPoolExecutor(12) as e:list(e.map(dl,{i for v in sel.values() for i in v}))
