"""Contact sheet of transparent pictures on cream: sheet.py out.png height img..."""
import sys
from PIL import Image
out,h,*fs=sys.argv[1:];h=int(h);ims=[]
for f in fs:
    i=Image.open(f).convert('RGBA');i=i.resize((round(i.width*h/i.height),h),Image.LANCZOS)
    b=Image.new('RGBA',i.size,(255,240,228,255));b.alpha_composite(i);ims.append(b)
s=Image.new('RGB',(sum(i.width+8 for i in ims),h),'white');x=0
for i in ims: s.paste(i.convert('RGB'),(x,0));x+=i.width+8
s.save(out)
