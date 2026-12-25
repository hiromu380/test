"""python3 src/long/credits.py L03 → 説明欄に貼る写真の作者一覧。その号の素材.md と、前の号から使い回した写真（場面の js に出てくる名前から自動で拾う）"""
import sys,re,glob
EP=sys.argv[1]
def rows(f):
    for l in open(f):
        q=[x.strip() for x in l.strip().strip('|').split('|')]
        if len(q)>=4 and q[-1].startswith('http'):yield q
# 使い回す写真の名前 → 作者
OLD=dict(niwaS='Number 10',mikan='microphylum',mikan1='microphylum',hillW='Global Water Forum',bulb='Alosh Bennett',living='thekirbster',hall='tomohisa suna',kitchen='Ben Heinrich',floorW='Jan-Erik Finnberg',lawn='Davidwhitewolf',wood='Filter Forge',garden='EvelynGiggles',bear='Lwp',bearH='Lwp',clock='lin zhizhao',hillD='Global Water Forum',hillE='Global Water Forum',mway='Thomas Shahan',starN='Brian J. Geiger',skyn='Iñaki',skyd='Umair',skye='Monstar888',tail='Susan Hubbard',dog='Satoshi',dogF='Ian Hong',mug='TheDeliciousLife',plate='Exclusive Distribution',soil='designm.ag',soilD='MdAgDept',futon='David Murray',roofG='GaBiTo_11',cake='ayako',cndl='Duncan Verrall',phone='Lars K Jensen',ramen='Zanpei',hen='Miguel',owl='Tony Austin',rice='georgereyes',pengA='Karri',capyA='Roberto Verzo',house='stuff by anna',ice='John Seb',sky='thefool0803',wavephoto='Chris Kuga',**{f'{a}{i}':'jackoscage' for a in('sea','seaE') for i in range(4)})
# 名前 → 元ページの番号（同じ作者の写真が2枚以上あっても まちがえない）
PG=dict(niwaS='8491629579',fern2='347096311',tonD='110780058',haneA='110780058',kaA='12917268694',cowS='16802162424',berry='5748051403',fan='1006382',sunaA='17279726545',tele='5166410148',baketu='2684633384',cooker='21980437228',sakR='437395026',mola='14324812415',heyaR='8655866982',hikoki='9722646335',bldA='2297114345',bldB='2297114345',bldC='2297114345',bldD='2297114345',gull='4133597665',crab='3409039229',light='7618357174',boatA='5642747655',boatB='1031067775',boatC='19362234498',shark='4885153608',sunfish='4163166661',pengB='81149795',capyB='8026694023',ropeP='9408923311',snap='3103017810',sand='7268747524',wave='18246792538',dawn='16526333564',seabed='16574488332',
nekoS='4984629727',zou='5392396404',dogR='9455989556',nekoT='4984629727',gullW='4133597665',nekoU='4984629727',nekoY='2286461712',nekoZ='2286461712',iceC='5229531953',ikeT='15894427780',boatR='19362234498',maguro='15180866664',turt='6192803976',dumpY='14229840535',yakan='7783665828',tokage='2733393225',tokaR='2733393225',trainF='6484988757',trainM='15778986634',trainS='15778986634',camel='2254528745',camelF='7180195871',fuji='188026792',dune='17279726545',snowD='4139580378',snowN='4139580378',snowE='4139580378',sponge='3980268742',marsG='2816811574',cldT='16883959683',cldJ='2675714838',cldN='6011222366',moonG='3088247128',ballY='6598021231',leafO='5042118076',leafY='4002621042',pud='4763821781',rockA='176928302',rockB='9440190161',nekoB='208259954',inuS='8347673287',inuF='16038193569',pengK='126255671',capS='2985606227',parkB='3530763547',town1='4983149143',town2='526518660',field2='15439841102',cumI='2675714838',balP='225833750')
if EP>='L07':
    for n in('bear','pud','berry'):OLD.pop(n,0);PG.pop(n,0)   # 第7号からは 紙の絵（kit2.js）
KAMI='capS capyA capyB inuS inuF dogR pengK nekoB nekoT nekoU nekoY nekoZ hen niwaT gullW arai zou turt sunfish mola maguro shark chiA chiS kameL camel kamoS tokaR cowS usiC tona tubaA'.split() if EP>='L08' else []   # 動物も 紙の絵（kit2.js の DOB と そろえる）
if EP in('L20','L22'):KAMI+='kabu kabuB kabuT kingyo semi tonD haneA kaA youT'.split()   # 虫も 紙の絵（kit2.js）
for n in KAMI:OLD.pop(n,0);PG.pop(n,0)
FREE='bear pud berry cream kraft navy desk hill hill2 earth earthN moon moonL'.split()+KAMI   # 自分で作った紙・NASA
o=[];seen=set()
def add(q,lab=1):
    if q[-1] in seen:return
    seen.add(q[-1]);o.append((f'{q[0]}：' if lab else '')+f'{q[-2]} {q[-1]}')
for q in rows(f'src/{EP}/素材.md'):add(q)
if EP!='L01':
    allr=[q for f in ['src/long/素材.md']+sorted(glob.glob('src/L??/素材.md')) for q in rows(f)]
    s=''.join(open(f).read() for f in glob.glob(f'src/{EP}/*.js'));s=re.sub(r"window\.MATX='[^']*'|talk\('\w+'\)",'',s);use=['phone']+[n for n in OLD if re.search(r"['\"`]"+n+r"['\"`]|IM\."+n+r"\b",s)]
    here=''.join(open(f).read() for f in glob.glob(f'src/{EP}/prep.py'));us=lambda n:re.search(r"['\"`]"+n+r"['\"`]|IM\."+n+r"\b",s)
    for n in PG:
        if us(n):m=[q for q in allr if '/'+PG[n] in q[-1]];assert m,n;add(m[0])
    ng=[n for n in (f.split('/')[-1][:-5] for f in glob.glob('src/long/mat/*.webp')) if us(n) and n not in OLD and n not in PG and n not in FREE and n not in here]
    if ng:sys.exit('作者がわからない写真: '+' '.join(ng))
    for n in use:
        m=[q for q in allr if OLD[n] in q[-2]];assert m,n;add(m[0])
print('\n'.join(o))
