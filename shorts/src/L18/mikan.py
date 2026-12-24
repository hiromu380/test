# みかんの写真（3こ）から 1こだけ 切り出す → src/long/mat/mikan1.webp
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
m=Image.open('src/long/mat/mikan.webp').convert('RGBA');c=m.crop((166,84,352,262));W,H=c.size;k=4
M=Image.new('L',(W*k,H*k),0);ImageDraw.Draw(M).ellipse((10*k,9*k,(W-9)*k,(H-10)*k),fill=255);M=M.resize((W,H),Image.LANCZOS)
a=np.array(c.convert('RGB').convert('HSV')).astype(int);a[...,0]+=9*(a[...,0]<40);a[...,2]=np.clip(a[...,2]*1.25+18,0,255)
rgb=Image.fromarray(a.astype('uint8'),'HSV').convert('RGB');P=16;o=Image.new('RGBA',(W+P*2,H+P*2),(0,0,0,0));mm=Image.new('L',o.size,0);mm.paste(M,(P,P))
hull=mm.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(1.2));o=Image.composite(Image.new('RGBA',o.size,(250,247,238,255)),o,hull)
t=Image.new('RGBA',o.size);t.paste(rgb,(P,P));Image.composite(t,o,mm).save('src/long/mat/mikan1.webp',quality=92)
