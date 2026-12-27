"""Builds the shared design page from design/GAME_DESIGN.md's tables and the web-sized pictures."""
import re,html,shutil,os
R='';O=R+'.gamegen/designpage/';os.makedirs(O+'img',exist_ok=True)
md=open(R+'design/GAME_DESIGN.md').read(); e=html.escape
def sec(h): 
    m=re.search(r'^'+re.escape(h)+r'\n(.*?)(?=^#{1,3} |\Z)',md,re.S|re.M); assert m,h; return m[1]
def rows(t): 
    return [[c.strip() for c in l.strip().strip('|').split('|')] for l in t.splitlines() if l.startswith('|')]
def plain(t): return e(re.sub(r'\*\*|`','',t))
def img(n,alt,c=''): 
    shutil.copy(R+f'design/mockups/{n}.webp',O+'img/'); return f'<img src="img/{n}.webp" alt="{e(alt)}" loading="lazy" class="{c}">'
words={};girl=None
for r in rows(sec('## Words'))[2:]:
    b=r[0].replace('**','')
    if '**' in r[0]: girl=b; words[b]=r[1]
    else: words[b]=(r[2],r[3])
eff={r[0].split(' (')[0]:(r[1],r[2]) for r in rows(sec('### What each dress does'))[2:]}
fin={r[0]:r[1] for r in rows(sec('## Spell effects and outfit changes (must-have)'))[2:] if r[0] in eff}
assert len(fin)==14 and len(eff)==14
D={'Kotoha':[('Rose Fanfare','kotoha-rose'),('Strawberry Parade','kotoha-strawberry'),('Love Letter','kotoha-letter'),('Swan Coronation','kotoha-swan')],
'Sena':[('Midnight Concerto','sena-concerto'),('Comet Cavalier','sena-comet'),('Thunder Idol','sena-thunder'),('Clockwork Galaxy','sena-clockwork')],
'Claire':[('Garden Tea Party','claire-teaparty'),('Greenhouse Queen','claire-greenhouse'),('Honeybee Waltz','claire-honeybee'),('Autumn Opera','claire-autumn')],
'Shijima':[('Silent Sovereign','shijima-sovereign'),('Homecoming','shijima-homecoming')]}
who={'Kotoha':('rose','The shy one','A fashion student who sews dazzling dresses in secret and thinks they’re far too much. Her spells are hearts and satin ribbons, and her words heal.'),
'Sena':('gold','The bold one','A loud musician who wants an audience and is always late. Her spells are shooting stars and lightning, and her words hit hardest.'),
'Claire':('mint','The gracious one','She tends the glass garden and never says when she’s hurt. Her spells are petals and vines, and her words guard.'),
'Shijima':('violet','The lonely one','The Quiet Queen, who took the town’s voices. Her spells are moonlight and bells.')}
def w(t): return ' <i>/</i> '.join('<b>'+e(x.replace('·',' · '))+'</b>' for x in t.split(' / '))
cast=''
for g,(c,tag,txt) in who.items():
    cards=''.join(f'<figure class="dress">{img(f,f"{g} in {n}")}<figcaption><h4>{n}</h4><p class="w">{w(words[n][1])}</p><p>{plain(fin[n][0].upper()+fin[n][1:])}.</p><p class="fx"><span>{eff[n][0]}</span> {plain(eff[n][1][0].upper()+eff[n][1][1:])}.</p></figcaption></figure>' for n,f in D[g])
    cast+=f'<section class="girl {c}"><div class="band">{img("cutin-"+g.lower(),g+" transforming")}<div><h3>{g}</h3><em>{tag}</em><p>{txt}</p></div></div><div class="dresses">{cards}</div></section>'
en=[('mothling','Mothling'),('snip-crow','Snip Crow'),('muffler-snake','Muffler Snake'),('zipper-imp','Zipper Imp'),('static-cat','Static Cat'),('musicbox-knight','Music-box Knight'),('chandelier-moth','Chandelier Moth'),('lace-ghost','Lace Ghost')]
bo=[('boss-mannequin','Madame Mannequin','wants somebody to wish her good morning again'),('boss-tailor','The Tailor of Regrets','unpicks everything he makes, and wants company in it'),('boss-primadonna','The Prima Donna Who Forgot','wants applause, and has forgotten her own song')]
pl=[('bellstreet','Bell Street'),('garden','The Glass Garden'),('opera','The Opera of Silence'),('throne','The Quiet Queen’s throne'),('atelier','The Atelier'),('runway','The Dream Runway')]
st=[r for r in rows(sec('## Structure and difficulty'))[2:]]
stage=''.join(f'<tr><td>{r[0]}</td><td>{plain(r[1])}</td><td>{plain(r[2]).replace(" (below)","")}</td></tr>' for r in st if r[0].isdigit()); assert stage.count('<tr>')==21
story=sec('## The story').split('\n\n'); S=[]
for p in story:
    m=re.match(r'\*\*((?:Prologue|Chapter|Finale)[^*]*)\*\*\s*(.*)',p.strip(),re.S)
    if m:
        t,ch=(m[2].split('*Change:')+[''])[:2]; S.append(f'<h4>{e(m[1].rstrip("."))}</h4><p>{plain(t.strip())}</p>'+(f'<p class="chg">{plain(ch.strip().rstrip("*"))}</p>' if ch else ''))
assert len(S)==5
mv=[r for r in rows(sec('### What enemies do, and what answers it'))[2:]]
moves=''.join(f'<tr><td>{plain(r[0])}</td><td>{plain(r[1])}</td><td>{plain(r[2])}</td></tr>' for r in mv)
board=['き','ら','す','STAR'];
T=[['rose','BIG'],['gold','STAR'],['mint','LEAF'],['rose','LOVE'],['gold','SKY'],['gold','LIGHT'],['mint','SUN'],['gold','NIGHT'],['rose','THIS'],['mint','GROW'],['gold','BRIGHT'],['rose','KISS']]
on={1,5}
tiles=''.join(f'<span class="t {c}{" on" if i in on else ""}">{x.title()}</span>' for i,(c,x) in enumerate(T))
H=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kirakotoba: the design</title><meta name="description" content="A magical-girl word puzzle RPG: draw ribbons through spoken tiles, in outrageously ornate dresses. The game's design, with its art.">
<meta property="og:title" content="Kirakotoba: the design"><meta property="og:description" content="A magical-girl word puzzle RPG, in English and Japanese."><meta property="og:image" content="https://synapticnoise.com/plans/kirakotoba/cover.jpg">
<style>
:root{{--rose:#f26b9a;--gold:#f5c451;--mint:#58c9a3;--violet:#8d78e0;--plum:#2b1b45;--cream:#fff6ec;--soft:#6b5a83}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--cream);color:var(--plum);font:17px/1.65 "Zen Maru Gothic","Hiragino Maru Gothic ProN",system-ui,sans-serif}}
img{{display:block;max-width:100%}}h1,h2,h3,h4{{line-height:1.2;margin:0;text-wrap:balance}}h2{{font-size:clamp(28px,4vw,40px);margin:0 0 16px}}p{{margin:0 0 14px;max-width:68ch}}
.hero{{position:relative;min-height:min(86vh,820px);background:var(--plum) url(img/place-title.webp) center/cover;display:flex;align-items:flex-end;overflow:hidden}}
.hero:after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#2b1b45d9,#2b1b4566 50%,transparent 75%)}}
.hero img{{position:absolute;right:4vw;bottom:-4%;height:94%;z-index:1;width:auto;max-width:none}}
.hero div{{position:relative;z-index:2;padding:6vh 5vw;color:#fff;max-width:640px}}.hero h1{{font-size:clamp(44px,8vw,92px)}}.hero small{{font-size:clamp(20px,3vw,32px);display:block;margin-bottom:14px}}.hero p{{font-size:20px}}
main>section,.wrap{{max-width:1180px;margin:0 auto;padding:64px 24px 0}}
.two{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:40px;align-items:center}}
.b{{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:400px;margin:auto;padding:16px;background:var(--plum);border-radius:20px}}
.t{{aspect-ratio:1;border-radius:14px;display:grid;place-items:center;font-weight:700;font-size:15px;color:var(--plum)}}.t.on{{outline:4px solid #fff;box-shadow:0 0 20px #fff}}
.rose .c,.t.rose{{background:var(--rose)}}.t.gold{{background:var(--gold)}}.t.mint{{background:var(--mint)}}
.scroll{{overflow-x:auto}}table{{border-collapse:collapse;width:100%;font-size:16px}}th,td{{text-align:left;padding:9px 14px 9px 0;border-bottom:1px solid #2b1b4526;vertical-align:top}}th{{color:var(--soft)}}td:first-child{{font-weight:700}}
.girl{{padding:48px 0 0}}.band{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:28px;align-items:center;border-radius:24px;padding:20px 28px;color:var(--plum)}}
.rose .band{{background:#fbd3e0}}.gold .band{{background:#fbe6b1}}.mint .band{{background:#c5ebdd}}.violet .band{{background:#d9d1f7}}.band h3{{font-size:34px}}.band em{{font-style:normal;font-weight:700}}.band img{{max-height:320px;margin:auto}}
.dresses{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:28px;padding-top:28px}}.violet .dresses{{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}}
figure{{margin:0}}.dress img{{height:400px;width:100%;object-fit:contain}}figcaption{{padding-top:12px;font-size:15.5px}}figcaption p{{margin:6px 0}}.dress h4{{font-size:21px}}.w b{{white-space:nowrap}}.w i{{opacity:.5}}.fx{{color:var(--soft)}}.fx span{{font-weight:700;color:var(--plum)}}
.foes{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px;text-align:center}}.foes img{{height:170px;width:100%;object-fit:contain}}.boss{{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px;text-align:center;margin-top:36px}}.boss img{{height:340px;width:100%;object-fit:contain}}
.places{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:20px}}.places img{{border-radius:16px;aspect-ratio:16/9;object-fit:cover;width:100%}}.places figcaption{{font-weight:700;padding-top:8px}}
details{{background:#fff;border-radius:20px;padding:20px 26px}}summary{{cursor:pointer;font-weight:700;font-size:19px}}details h4{{margin:24px 0 8px;font-size:20px}}.chg{{font-weight:700}}
blockquote{{margin:0;padding:22px 26px;background:#fff;border-radius:20px;max-width:75ch}}li{{margin-bottom:6px;max-width:68ch}}footer{{margin-top:72px;background:var(--plum);color:#fff}}footer div{{max-width:1180px;margin:auto;padding:36px 24px}}a{{color:inherit}}
@media(max-width:760px){{.hero{{min-height:92vh}}.hero{{min-height:0;display:block;padding-top:400px}}.hero img{{height:390px;top:10px;right:50%;transform:translateX(50%);bottom:auto}}.hero:after{{background:linear-gradient(0deg,#2b1b45f2 35%,transparent 75%)}}.hero div{{padding:24px 24px 36px}}.hero p{{font-size:17px}}.dress img{{height:360px}}}}
</style></head><body>
<header class="hero">{img('kotoha-rose','Kotoha in Rose Fanfare')}<div><h1>Kirakotoba</h1><small lang="ja">きらことば</small><p>Draw a ribbon through the tiles and the girls speak each piece as you touch it. Real words become spells, and the words you know come from the ridiculous, gorgeous dresses you’re wearing.</p><p>This is the plan for the game, with its real art. It isn’t playable yet.</p></div></header>
<main>
<section><h2>The request</h2><blockquote>A magical girl puzzle game. It should certain support Japanese and English and use voices saying words either to accentuate or incorporate into the puzzles. The style should be cute anime girl with outrageously ornate outfits. There could be a fashion/glamous element. It could have a story mode and some RPG elements. Could have roguelike elements.</blockquote></section>
<section class="two"><div><h2>How you play</h2><p>Drag a ribbon through touching tiles of one colour. Each tile says its piece in that girl’s voice. If the pieces make one of your spells, she shouts it and it hits the enemy.</p><p>Longer words hit harder. Several words in one ribbon make a medley. Your spells are always listed beside the board, and there are always at least two you can make, so it’s never a vocabulary test.</p><p>You pick English or Japanese once, and the whole game follows: tiles, text and voices.</p></div><div><div class="b" role="img" aria-label="A board of coloured word tiles with Star and Light joined">{tiles}</div></div></section>
<section><h2>The thinking part</h2><p>The enemy always shows its next move and a countdown of three casts. Do you hit now, or answer it?</p><div class="scroll"><table><tr><th>Move</th><th>What happens</th><th>Best answer</th></tr>{moves}</table></div><p style="margin-top:20px">Enemies also play tricks on the board: hushing tiles so you have to listen to find out what they say, tangling them in thread, and chewing moth holes.</p></section>
<section><h2>Transform, and finish in style</h2><p>Words fill a glamour gauge. When it’s full you transform: a close-up of her eyes, a silhouette of light, ribbons, and then the whole dress from hem to headpiece. For three casts, ribbons can cross every colour.</p><p>Every dress has its own finishing move, listed below. Dresses can be dyed too, with a main colour, an accent and a metal trim. Dyes are only for looks.</p></section>
<div class="wrap" style="padding-top:48px"><h2>The girls and their dresses</h2><p>All four are 19-year-old students. Each dress shows its biggest word in Japanese and English, its finishing move, and what it does.</p>{cast}</div>
<section><h2>The Hushlings</h2><p>Neglected things from sewing rooms and theatres, each with a stolen voice ringing inside. In the game they start out dull and dusty, with their mouths sewn shut. Beat one and its colours come back.</p><div class="foes">{''.join(f"<figure>{img(f,n)}<figcaption>{n}</figcaption></figure>" for f,n in en)}</div><div class="boss">{''.join(f"<figure>{img(f,n)}<figcaption><h4>{n}</h4><p>{t[0].upper()+t[1:]}.</p></figcaption></figure>" for f,n,t in bo)}</div></section>
<section><h2>Suzunari, and beyond</h2><p>A hillside shopping town known for its bells, until the morning they stop.</p><div class="places">{''.join(f"<figure>{img('place-'+f,n)}<figcaption>{n}</figcaption></figure>" for f,n in pl)}</div></section>
<section><h2>The story</h2><details><summary>Read the whole story (it gives away the ending)</summary>{''.join(S)}</details></section>
<section><h2>The 21 stages</h2><p>Besides battles there are letters (a calm logic puzzle: cover the whole board with words), echoes (hear a word, then weave it) and fashion shows (chase a score while the crowd cheers).</p><details><summary>See every stage (names the bosses)</summary><div class="scroll"><table><tr><th></th><th>Stage</th><th>What’s new</th></tr>{stage}</table></div></details></section>
<section><h2>The Dream Runway</h2><p>The roguelike side, open after chapter 1. Each run is nine stages, or twelve after the story. You choose between doors, draft new words, dresses and accessories after each win, and carry your health from stage to stage. A run pays for a new dress about every one or two tries.</p></section>
<section><h2>The size of it</h2><ul><li>21 story stages, about an hour, plus endless Dream Runways</li><li>4 playable girls, 14 dresses with a finishing move each, 18 accessories</li><li>12 kinds of enemy and boss, 16 story pictures</li><li>13 pieces of music, 57 sound effects and about 730 voice clips in two languages</li><li>For computers and phones, with mouse, touch, keyboard or controller</li></ul><h4 style="margin:22px 0 8px;font-size:20px">The riskiest parts</h4><ul><li>Keeping the finishing moves smooth on phones</li><li>Making single spoken sounds clear and pleasant to hear again and again</li><li>Keeping battles fair once players mix dresses, accessories and drafted words</li><li>Dyeing dresses without touching skin or hair</li></ul></section>
</main><footer><div>Game idea by Sarah Busche &amp; Rich Conlan. Made with <a href="https://github.com/zeveck/gamegen">gamegen</a>.</div></footer></body></html>'''
shutil.copy(R+'design/mockups/place-title.webp',O+'img/')
open(O+'index.html','w').write(H); print(len(H)//1024,'KB page,',len(os.listdir(O+'img')),'pictures')
