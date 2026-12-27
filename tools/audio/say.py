"""Batch voices. say.py jobs.json ; job {id,voice,text,lang,out,stability?,model?}. Skips existing. 4 at once (plan allows 5)."""
import sys;sys.path.insert(0,'tools');import costs
import json,subprocess,sys,os,glob
from concurrent.futures import ThreadPoolExecutor
AG=glob.glob(os.path.expanduser('~/.claude/plugins/cache/gamegen/audiogen/*/audiogen/generate.cjs'))[-1]
# Using a shared-library voice by ID silently saves it to the person's account
# (found 2026-12-27), so only voices listed here may be used.
OK=set(json.load(open('tools/audio/allowed-voices.json')))
def run(j):
    if j['voice'] not in OK: return j['id'],'FAIL voice not approved: '+j['voice']
    if os.path.exists(j['out']): return j['id'],'exists'
    os.makedirs(os.path.dirname(j['out']),exist_ok=True)
    c=['node',AG,'voice',j['text'],'--voice-id',j['voice'],'--output',j['out'],'--output-format',j.get('fmt','mp3_44100_128')]
    if j.get('lang'): c+=['--language-code',j['lang']]
    if 'stability' in j: c+=['--stability',str(j['stability'])]
    if j.get('model'): c+=['--model-id',j['model']]
    p=subprocess.run(c,capture_output=True,text=True)
    if p.returncode or not os.path.exists(j['out']): return j['id'],'FAIL '+(p.stderr or p.stdout)[-300:]
    costs.add(**{'id':j['id'],'out':j['out'],'cost':round(len(j['text'])*1e-4,5),'tool':'audiogen-voice','chars':len(j['text'])})
    return j['id'],'ok'
if __name__=='__main__':
    with ThreadPoolExecutor(4) as ex:
        bad=0
        for r in ex.map(run,json.load(open(sys.argv[1]))):
            if r[1]!='ok' : print(*r,flush=True); bad+=r[1].startswith('FAIL')
        print('done, failed:',bad)
