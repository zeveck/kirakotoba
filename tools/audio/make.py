"""Batch music or effects, 2 at once (the plan allows 2 songs). make.py music|sfx jobs.json"""
import sys;sys.path.insert(0,'tools');import costs
import json,subprocess,sys,os,glob
from concurrent.futures import ThreadPoolExecutor
AG=glob.glob(os.path.expanduser('~/.claude/plugins/cache/gamegen/audiogen/*/audiogen/generate.cjs'))[-1];k=sys.argv[1]
def run(j):
    if os.path.exists(j['out']): return j['id'],'exists'
    os.makedirs(os.path.dirname(j['out']),exist_ok=True)
    c=['node',AG,k,j['prompt'],'--output',j['out'],'--output-format','mp3_44100_128']
    if k=='music': c+=['--length-ms',str(j['ms']),'--force-instrumental']
    else:
        if j.get('dur'): c+=['--duration',str(j['dur'])]
        if j.get('loop'): c+=['--loop']
    p=subprocess.run(c,capture_output=True,text=True)
    if p.returncode or not os.path.exists(j['out']): return j['id'],'FAIL '+(p.stderr or p.stdout)[-300:]
    cost=j['ms']/60000*.30 if k=='music' else .12
    costs.add(**{'id':j['id'],'out':j['out'],'cost':round(cost,4),'tool':'audiogen-'+k}); return j['id'],'ok'
with ThreadPoolExecutor(2) as ex:
    for r in ex.map(run,json.load(open(sys.argv[2]))): print(*r,flush=True)
