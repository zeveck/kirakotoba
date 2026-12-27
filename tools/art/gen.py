"""Batch pictures. gen.py jobs.json [only,ids]
job: {id, tool: imagegen2|nanogen, prompt, out, size/aspect, quality, transparent, images:[...]}
Skips jobs whose output exists. Logs cost to .gamegen/costs.jsonl"""
import sys;sys.path.insert(0,'tools');import costs
import json,subprocess,sys,os,glob,time
from concurrent.futures import ThreadPoolExecutor
B=os.path.expanduser('~/.claude/plugins/cache/gamegen')
IG=glob.glob(B+'/imagegen2/*/imagegen2/generate.cjs')[-1]
NG=glob.glob(B+'/nanogen/*/nanogen/generate.cjs')[-1]
def run(j):
    out=j['out']
    if os.path.exists(out): return j['id'],'exists',0
    os.makedirs(os.path.dirname(out),exist_ok=True)
    if j.get('tool','imagegen2')=='imagegen2':
        c=['node',IG,'--prompt',j['prompt'],'--output',out,'--size',j.get('size','1024x1536'),'--quality',j.get('quality','high'),'--no-history']
        if j.get('transparent',True): c+=['--background','transparent']
    else:
        c=['node',NG,'--prompt',j['prompt'],'--output',out,'--aspect',j.get('aspect','16:9'),'--size',j.get('size','2K')]
        if j.get('model'): c+=['--model',j['model']]
        if j.get('transparent'): c+=['--transparent']
    for i in j.get('images',[]): c+=['--image',i]
    t=time.time();p=subprocess.run(c,capture_output=True,text=True)
    cost=0;msg='ok'
    try:
        d=json.loads(p.stdout[p.stdout.index('{'):])
        u=d.get('usage') or {}
        if j.get('tool','imagegen2')=='imagegen2':
            it=(u.get('input_tokens_details') or {})
            cost=u.get('output_tokens',0)*30e-6+it.get('image_tokens',0)*8e-6+it.get('text_tokens',0)*5e-6
        else: cost={'1K':.0336,'2K':.0504,'4K':.113}[j.get('size','2K')] if not j.get('model')=='pro' else .134
    except Exception as e: msg='FAIL '+(p.stderr or p.stdout)[-400:]
    if p.returncode: msg='FAIL '+p.stderr[-400:]; 
    if os.path.exists(out): costs.add(**{'id':j['id'],'out':out,'cost':round(cost,4),'tool':j.get('tool','imagegen2'),'s':round(time.time()-t)})
    return j['id'],msg,cost
if __name__=='__main__':
    js=json.load(open(sys.argv[1]))
    if len(sys.argv)>2: js=[j for j in js if j['id'] in sys.argv[2].split(',')]
    with ThreadPoolExecutor(5) as ex:
        tot=0
        for r in ex.map(run,js): print(r[0],r[1],'$%.3f'%r[2],flush=True); tot+=r[2]
    allc=sum(json.loads(l)['cost'] for l in open('.gamegen/costs.jsonl')) if os.path.exists('.gamegen/costs.jsonl') else 0
    print('batch $%.2f, all pictures so far $%.2f'%(tot,allc))
