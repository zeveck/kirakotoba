"""Packs story lines by chapter and language, and shouts by language: one mp3 and a JSON index each. Prints anything that looks wrong."""
import sys;sys.path.insert(0,'tools/audio')
from packvoice import *
import re
def chap(i):
    for k,p in enumerate((r'(p\d|a01|b01)',r'(js|b0[2-7]|a0[2-7])',r'(jc|b0[89]|b1[0-4]|a0[89]|a1[0-4])',r'(b1[5-9]|a1[5-9]|b20|a20)')):
        if re.match(p,i): return k
    return 4
def line(j):
    a=pcm(j['out']);r=runs(a,60)
    if not r: return None,0
    x,y=max(0,r[0][0]-600),min(len(a),r[-1][1]+3500); return finish(a[x:y],20,.14),(r[-1][1]-r[0][0])/R
J=json.load(open('.gamegen/jobs_story.json'));P={}
for j,(a,n) in zip(J,ThreadPoolExecutor(12).map(line,J)):
    l,i=j['id'].split(' ',1); t=re.sub(r'^\[[^\]]*\] ','',j['text']); rate=len(t)/max(n,.1)
    if a is None or n>14 or rate<(2.2 if l=='ja' else 5) or rate>(13 if l=='ja' else 28): print('check',l,i,f'{n:.1f}s',t[:50])
    if a is not None: P.setdefault((f'barks-{l}' if re.match('bark|boss',i) else f'story-{chap(i)}-{l}'),[]).append((i,a))
def out(kv):
    n,cl=kv; ix={};o=[np.zeros(int(.1*R),np.float32)];t=.1
    for k,a in cl: ix[k]=[round(t,4),round(len(a)/R,4)];o+=[a,np.zeros(int(.1*R),np.float32)];t+=(len(a)+int(.1*R))/R
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','64k',OUT+n+'.mp3'],input=(np.concatenate(o)*32767).astype(np.int16).tobytes(),check=True);json.dump(ix,open(OUT+n+'.json','w'),ensure_ascii=False); return f'{n} {len(cl)} clips {t:.0f}s {os.path.getsize(OUT+n+".mp3")//1024} KB'
for x in ThreadPoolExecutor(6).map(out,sorted(P.items())): print(x)
