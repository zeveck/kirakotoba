"""Writes design/ASSETS.md from what's in game/assets and the cost log."""
import json,os,collections
c=collections.Counter();n=collections.Counter()
if os.path.exists('.gamegen/costs.jsonl'):
    for l in open('.gamegen/costs.jsonl'):
        if l.strip(): j=json.loads(l);c[j['tool']]+=j.get('cost') or 0;n[j['tool']]+=1
o=['# Assets','','Every accepted asset lives in `game/assets/`. Bigger originals are in `originals/`, every take in `.gamegen/candidates/` (neither goes online). `tools/art/pack.py` and `tools/audio/pack*.py` make the web copies.','',f'**Spent: about ${sum(c.values()):.2f} of $50.**','','| Tool | Pieces made, retakes included | Cost |','|---|---|---|']
o+=[f'| {k} | {n[k]} | ${v:.2f} |' for k,v in c.most_common()]+['','## In the game','','| Folder | Files |','|---|---|']
for d,_,f in sorted(os.walk('game/assets')):
    f=sorted({os.path.splitext(x)[0] for x in f})
    if f: o.append(f'| `{d}/` | {len(f)}: {", ".join(f)} |')
open('design/ASSETS.md','w').write('\n'.join(o)+'\n')
