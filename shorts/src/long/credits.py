"""python3 src/long/credits.py L03 → 説明欄に貼る写真の作者一覧。その号の素材.md と、前の号から使い回した写真（場面の js に出てくる名前から自動で拾う）"""
import sys,re,glob
EP=sys.argv[1]
def rows(f):
    for l in open(f):
        q=[x.strip() for x in l.strip().strip('|').split('|')]
        if len(q)>=4 and q[-1].startswith('http'):yield q
# 使い回す写真の名前 → 作者
OLD=dict(mikan='microphylum',hillW='Global Water Forum',bulb='Alosh Bennett',living='thekirbster',hall='tomohisa suna',kitchen='Ben Heinrich',floorW='Jan-Erik Finnberg',lawn='Davidwhitewolf',wood='Filter Forge',garden='EvelynGiggles',bear='Lwp',clock='lin zhizhao',hillD='Global Water Forum',hillE='Global Water Forum',mway='Thomas Shahan',starN='Brian J. Geiger',skyn='Iñaki',skyd='Umair',skye='Monstar888',tail='Susan Hubbard',dog='Satoshi',dogF='Ian Hong',mug='TheDeliciousLife',plate='Exclusive Distribution',soil='designm.ag',soilD='MdAgDept',futon='David Murray',roofG='GaBiTo_11',cake='ayako',cndl='Duncan Verrall',phone='Lars K Jensen',ramen='Zanpei',hen='Miguel',owl='Tony Austin',rice='georgereyes',pengA='Karri',capyA='Roberto Verzo',house='stuff by anna',ice='John Seb',sky='thefool0803',wavephoto='Chris Kuga',**{f'{a}{i}':'jackoscage' for a in('sea','seaE') for i in range(4)})
o=[];seen=set()
def add(q,lab=1):
    if q[-1] in seen:return
    seen.add(q[-1]);o.append((f'{q[0]}：' if lab else '')+f'{q[-2]} {q[-1]}')
for q in rows(f'src/{EP}/素材.md'):add(q)
if EP!='L01':
    allr=[q for f in ['src/long/素材.md']+sorted(glob.glob('src/L0*/素材.md')) for q in rows(f)]
    s=''.join(open(f).read() for f in glob.glob(f'src/{EP}/*.js'));s=re.sub(r"window\.MATX='[^']*'",'',s);use=['phone']+[n for n in OLD if re.search(r"['\"`]"+n+r"['\"`]|IM\."+n+r"\b",s)]
    for n in use:
        m=[q for q in allr if OLD[n] in q[-2]];assert m,n;add(m[0])
print('\n'.join(o))
