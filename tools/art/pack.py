"""Web copies of the accepted art: game/assets. Dresses share one frame per girl so they line up."""
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
import glob,os,json,numpy as np
O='originals/';A='game/assets/'
for d in('girls','masks','enemies','faces','bg','cg','fx','items'): os.makedirs(A+d,exist_ok=True)
meta={}
def save(i,p,q): i.save(p,quality=q,method=5)
def girl(f):
    n=os.path.basename(f)[:-4]; i=Image.open(f).convert('RGBA').resize((768,1152),Image.LANCZOS); save(i,A+f'girls/{n}.webp',86); meta[n]=i.getbbox()
    m='.gamegen/candidates/mask/'+n+'.png'
    if not os.path.exists(m): return
    a=np.asarray(Image.open(m).convert('RGBA').resize((768,1152),Image.LANCZOS)).astype(int); k=a[...,:3]*(a[...,3:]>40)
    # nearest of black/red/blue/green; then keep Sena's face out of it
    hot=k.max(-1)>95; idx=k.argmax(-1); out=np.zeros(k.shape,'uint8')
    for c in range(3): out[...,c]=np.where(hot&(idx==c),255,0)
    if n.startswith('sena'):  # her open smile and eyes were marked as cloth in three masks
        yy,xx=np.mgrid[0:1152,0:768]; out[((xx-385)/62)**2+((yy-184)/52)**2<1]=0
    out[...]=np.asarray(Image.fromarray(out).filter(ImageFilter.MedianFilter(3)))
    save(Image.fromarray(out),A+f'masks/{n}.webp',90)
def fit(f,d,h,q,crop=True):
    n=os.path.basename(f).rsplit('.',1)[0]; i=Image.open(f); i=i.convert('RGBA' if f.endswith('png') else 'RGB')
    if crop and i.mode=='RGBA': i=i.crop(i.getbbox())
    i.thumbnail((4096,h),Image.LANCZOS); save(i,A+f'{d}/{n}.webp',q)
J=[(girl,(f,)) for f in glob.glob(O+'girls/*.png') if 'botan' not in f]
J+=[(fit,(f,'enemies',900 if 'boss' in f else 520,86)) for f in glob.glob(O+'enemies/*.png')]+[(fit,(O+'girls/botan.png','enemies',520,86))]
J+=[(fit,(f,'faces',720 if 'cutin' in f else 640,84,False)) for f in glob.glob(O+'faces/*.png')]
J+=[(fit,(f,'bg',1080 if 'tall' not in f else 1600,80)) for f in glob.glob(O+'bg/*.jpg')]+[(fit,(f,'cg',1080,82)) for f in glob.glob(O+'cg/*.jpg')]
J+=[(fit,(f,'fx',512,84)) for f in glob.glob(O+'fx/*.png')]+[(fit,(f,'items',256,84)) for f in glob.glob(O+'items/*.png')]
with ThreadPoolExecutor(8) as ex: [x.result() for x in [ex.submit(f,*a) for f,a in J]]
json.dump(meta,open(A+'girls/meta.json','w'))
for d in sorted(os.listdir(A)):
    if os.path.isdir(A+d): fs=glob.glob(A+d+'/*'); print(d,len(fs),sum(map(os.path.getsize,fs))//1024,'KB')
