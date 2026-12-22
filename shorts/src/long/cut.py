import json,os
from PIL import Image
from rembg import remove,new_session
os.chdir('/home/user/test/shorts/build/mat');s=json.load(open('sel.json'));os.makedirs('cut',exist_ok=True)
se=new_session('isnet-general-use')
for n in 'boat14 boat11 boat5 boat6 light2 light13 light3 gull15 gull23 gull16 crab23 crab8 phone8 phone19 rope9 rice20 capy1 capy6 peng16 peng6 house12 city14 city2 fish15 fish8 whale3 whale15'.split():
    if os.path.exists(f'cut/{n}.png'):continue
    k=n.rstrip('0123456789');im=Image.open(f'oi/{s[k][int(n[len(k):])]}.jpg').convert('RGB')
    o=remove(im,session=se,post_process_mask=True);b=o.getbbox();o.crop(b).save(f'cut/{n}.png');print(n,im.size,b)
