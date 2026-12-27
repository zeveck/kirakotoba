from PIL import Image,ImageDraw,ImageFont,ImageFilter
import sys
W,H=1200,630;O='originals/'
b=Image.open(O+'bg/title.jpg').convert('RGB');s=max(W/b.width,H/b.height);b=b.resize((round(b.width*s),round(b.height*s)),Image.LANCZOS).crop((0,0,W,H)).convert('RGBA')
g=Image.new('L',(W,1));g.putdata([max(0,int(215*(1-x/760))) for x in range(W)]);b.paste(Image.new('RGBA',(W,H),'#2b1b45'),(0,0),g.resize((W,H)))
def put(f,h,x,y):
    i=Image.open(O+'girls/'+f+'.png').convert('RGBA');i=i.crop(i.getbbox());i=i.resize((round(i.width*h/i.height),h),Image.LANCZOS);b.alpha_composite(i,(x-i.width//2,y))
put('sena-concerto',640,640,60);put('claire-teaparty',640,1040,70);put('kotoha-rose',760,845,20)
d=ImageDraw.Draw(b);F=lambda n,s:ImageFont.truetype(O+f'fonts/ZenMaruGothic-{n}.ttf',s)
d.text((52,205),'Kirakotoba',font=F('Black',84),fill='white',stroke_width=5,stroke_fill='#2b1b45');d.text((56,320),'きらことば',font=F('Bold',46),fill='#ffd9e6',stroke_width=4,stroke_fill='#2b1b45')
b.convert('RGB').save(sys.argv[1],quality=88)
