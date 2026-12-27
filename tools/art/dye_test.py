"""Can a dress be dyed without touching skin, face and hair? Protect pixels that match the girl's base picture (same pose)."""
import sys,numpy as np
from PIL import Image,ImageFilter
def load(p): return Image.open(p).convert('RGBA').resize((512,768),Image.LANCZOS)
def hsv(a): return np.asarray(Image.fromarray(a).convert('HSV')).astype(float)
def protect(base,dress):
    b=np.asarray(base).astype(float);d=np.asarray(dress).astype(float)
    bb=np.asarray(base.filter(ImageFilter.GaussianBlur(2))).astype(float);dd=np.asarray(dress.filter(ImageFilter.GaussianBlur(2))).astype(float)
    diff=np.abs(bb[...,:3]-dd[...,:3]).max(-1)
    same=(diff<38)&(b[...,3]>128)&(d[...,3]>128)
    # skin: warm, light, low saturation; only near where the base also has skin
    def skin(x):
        r,g,bl=x[...,0],x[...,1],x[...,2]; return (r>215)&(g>165)&(bl>145)&(r-g>12)&(r-g<62)&(g-bl>-6)&(g-bl<40)&(x[...,3]>128)
    near=np.asarray(Image.fromarray((skin(b)*255).astype('uint8')).filter(ImageFilter.MaxFilter(15)))>0
    m=same|(skin(d)&near)
    m[int(768*.40):]&=near[int(768*.40):]   # below the waist only hands can be protected
    M=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1))
    return np.asarray(M)/255.
def dye(dress,mask,shift,sat=1.0,val=1.0):
    d=np.asarray(dress); h=hsv(d[...,:3]); hue=h[...,0]
    gold=(hue>22)&(hue<46)&(h[...,1]>50)            # leave gold trim gold
    h2=h.copy(); h2[...,0]=(hue+shift)%256; h2[...,1]=np.clip(h[...,1]*sat,0,255); h2[...,2]=np.clip(h[...,2]*val,0,255)
    o=np.asarray(Image.fromarray(h2.astype('uint8'),'HSV').convert('RGB')).astype(float)
    k=np.maximum(mask,gold*1.0)[...,None]; out=d[...,:3]*k+o*(1-k)
    return Image.fromarray(np.dstack([out,d[...,3]]).astype('uint8'),'RGBA')
G='originals/girls/'; rows=[]
for girl,dr in [('kotoha','kotoha-rose'),('sena','sena-concerto'),('claire','claire-teaparty')]:
    b,d=load(G+girl+'-base.png'),load(G+dr+'.png'); m=protect(b,d)
    mk=Image.fromarray((m*255).astype('uint8')).convert('RGBA')
    rows.append([d,mk]+[dye(d,m,s,sa,v) for s,sa,v in [(155,1,1),(190,.9,1),(95,.8,1),(0,.25,1.08)]])
W=Image.new('RGB',(6*516,3*772),(255,240,228))
for y,r in enumerate(rows):
    for x,i in enumerate(r): W.paste(i,(x*516,y*772),i)
W.save('.gamegen/dye/test.png'); W.crop((0,0,6*516,330)).save('.gamegen/dye/heads.png')
