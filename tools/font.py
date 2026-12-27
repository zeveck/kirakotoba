"""Subsets the game font to every character the game can show."""
import glob,subprocess
c=set(map(chr,range(32,127)))|set(map(chr,range(0x3041,0x3097)))|set(map(chr,range(0x30a1,0x30ff)))|set('、。「」『』！？…ー・〜々♪←↑→↓×–—’‘“”°©&（）０１２３４５６７８９％：☆★♥')
for f in glob.glob('game/data/*.js')+glob.glob('game/src/*.js')+glob.glob('game/*.html'): c|=set(open(f).read())
open('.gamegen/chars.txt','w').write(''.join(sorted(x for x in c if x.isprintable())))
for w in('Bold','Black','Regular'): subprocess.run(['python3','-m','fontTools.subset',f'originals/fonts/ZenMaruGothic-{w}.ttf','--text-file=.gamegen/chars.txt','--flavor=woff2',f'--output-file=game/fonts/zmg-{w.lower()}.woff2','--layout-features=*'],check=True)
print(len(c),'characters')
