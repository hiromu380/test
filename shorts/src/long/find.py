import csv,sys,json,os,concurrent.futures as cf,subprocess
os.chdir('/home/user/test/shorts/build/mat')
names={a:b for a,b in csv.reader(open('cd.csv'))}
want={'moon':['Moon','Full moon','Moonlight'],'low':['Mudflat','Tide','Tidal'],'boat':['Fishing vessel','Fishing trawler','Boat'],'light':['Lighthouse'],'sea':['Horizon','Ocean','Beach'],'wave':['Wave','Wind wave'],'nightsea':['Night','Dusk'],'rice':['White rice','Rice','Jasmine rice'],'phone':['Telephone','Corded phone'],'rope':['Rope'],'crab':['Crab'],'gull':['Gull','Seagull']}
lab={}
for f in('vl.csv','tl.csv'):
    for i,_,l,c in csv.reader(open(f)):
        if c in('1.0','1'):lab.setdefault(i,set()).add(names.get(l,l))
info={}
for f in('vi.csv','ti.csv'):
    for r in csv.DictReader(open(f)):info[r['ImageID']]=r
json.dump({k:[info[k].get(x) for x in('Subset','Author','Title','OriginalLandingURL','License')] for k in lab if k in info},open('info.json','w'))
sel={}
P={'Person','Human face','Man','Woman','Girl','Boy','Clothing','People','Human body','Crowd'}
for k,w in want.items():
    c=[(-(sum(x in v for x in w)),len(v),i) for i,v in lab.items() if i in info and any(x in v for x in w) and not v&P]
    if k=='nightsea':c=[q for q in c if {'Sea','Ocean','Water','Coast','Beach'}&lab[q[2]]]
    if k=='boat':c=[q for q in c if {'Beach','Shore','Mudflat','Coast','Sea','Harbor'}&lab[q[2]]]
    sel[k]=[i for *_,i in sorted(c)][:24]
json.dump(sel,open('sel.json','w'));print({k:len(v) for k,v in sel.items()})
os.makedirs('oi',exist_ok=True)
def dl(i):
    p=f'oi/{i}.jpg'
    if not os.path.exists(p):subprocess.run(['curl','-s','-f','-m','20','-o',p,f"https://open-images-dataset.s3.amazonaws.com/{info[i]['Subset']}/{i}.jpg"])
with cf.ThreadPoolExecutor(12) as e:list(e.map(dl,{i for v in sel.values() for i in v}))
print(len(os.listdir('oi')))
