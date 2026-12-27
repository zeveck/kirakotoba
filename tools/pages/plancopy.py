"""Cleaned public copies of the plan: no prices, voice IDs, account details or file paths."""
import re,shutil,os
O='.gamegen/plancopy/';os.makedirs(O,exist_ok=True)
s=open('design/GAME_DESIGN.md').read()
def cut(a,b,new=''):
    global s; i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut('- Budget: $50','- Tools:')
cut('| | Japanese (approved)','- **Parts:** each','- Japanese: Konomi (Kotoha), itsuki (Sena), Sakura (Claire), Honoka (Shijima), Kanade (Botan). English: Jessica, Emma, Barb, Lou and Pixie, in the same order. Bosses use mature voices.\n')
cut('- **Cost.** Measured','## Definition of done')
s=re.sub(r' \(WAV isn\'t available on this plan\)','',s); s=s.replace(' (the ElevenLabs key can\'t do speech-to-text)','')
s=s.replace('**Already made and accepted** (in `originals/`)','**Already made and accepted**').replace(', `tools/audio/stt.py`','').replace(' with `tools/art/dye_test.py`','').replace(' by `tools/make-letters.mjs`',' by a script').replace(' (`tools/sim.mjs`)','').replace('## Effort and cost estimate','## Effort')
open(O+'GAME_DESIGN.md','w').write(s)
b=open('design/BRIEF.md').read().replace(', $50 for art and audio','');open(O+'BRIEF.md','w').write(b)
shutil.copy('design/REVIEW_LOG.md',O)
open(O+'README.md','w').write('''# Kirakotoba (きらことば)

A magical-girl word puzzle RPG, in English and Japanese: draw a ribbon through spoken tiles, and the outrageously ornate dresses you wear decide which spells you know.

![Three of the heroines in their dresses above a hillside town](cover.jpg)

**Status:** planned; being built now.

- [The design, with its art](https://synapticnoise.com/plans/kirakotoba/)
- [The full plan](GAME_DESIGN.md), [the brief](BRIEF.md) and [what the reviews changed](REVIEW_LOG.md)

Game idea by Sarah Busche & Rich Conlan.

To build it yourself: run `/gamegen --continue https://github.com/zeveck/synapticnoise/tree/main/plans/kirakotoba`.
''')
for f in os.listdir(O):
    for n,l in enumerate(open(O+f),1):
        if re.search(r'\$\d|tools/|\.env|/home|/workspaces|ElevenLabs|[A-Za-z0-9]{20}|account|@',l): print(f,n,l.strip()[:200])
