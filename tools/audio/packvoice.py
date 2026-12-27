"""Cuts spaced triples into single tile sounds, trims shouts, and packs one file per girl and language."""
import subprocess,json,os,sys,numpy as np
from concurrent.futures import ThreadPoolExecutor
R=44100;OUT='game/assets/audio/voice/';os.makedirs(OUT,exist_ok=True);C='.gamegen/candidates/voice/'
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
def env(a,w=441): n=len(a)//w; return np.sqrt((a[:n*w].reshape(n,w)**2).mean(1)+1e-12)
def runs(a,gap=9):
    e=env(a);th=max(e.max()*.06,.004);on=e>th;o=[];s=None;q=0
    for i,x in enumerate(on):
        if x: s=i if s is None else s;last=i;q=0
        elif s is not None:
            q+=1
            if q>=gap: o.append((s,last+1));s=None
    if s is not None:o.append((s,last+1))
    return [(x*441,y*441) for x,y in o if y-x>=6]
def finish(a,cap,rms=.13):
    a=a[:int(cap*R)].copy();fi,fo=int(.005*R),min(len(a)//2,int(.03*R));a[:fi]*=np.linspace(0,1,fi);a[-fo:]*=np.linspace(1,0,fo)
    e=env(a);l=np.sqrt((e[e>e.max()*.3]**2).mean());g=min(rms/l,.89/max(1e-6,np.abs(a).max()));return a*g
def part(j):
    a=pcm(j['out']);r=runs(a);la=j['id'].split('|')[1]
    if len(r)<3: r=max((runs(a,q) for q in (6,4,3)),key=lambda z:(len(z)>=3,len(z)))
    if len(r)>3:  # a final T or K comes after a tiny gap: split only at the two longest pauses
        gaps=sorted(range(len(r)-1),key=lambda i:r[i+1][0]-r[i][1])[-2:];cut=sorted(gaps);b=[0]+[c+1 for c in cut]+[len(r)]
        r=[(r[b[i]][0],r[b[i+1]-1][1]) for i in range(3)]
    d=[(y-x)/R for x,y in r];note=''
    if len(r)!=3: note=f'{len(r)} sounds'
    if not r: return None,'silent'
    # the middle one is usually steadiest; otherwise the one nearest the median length
    k=1 if len(r)==3 else min(range(len(r)),key=lambda i:abs(d[i]-np.median(d)))
    x,y=r[k];x=max(0,x-220);y=min(len(a),y+1300)
    if d[k]>(.5 if la=='ja' else .62): note+=f' long {d[k]:.2f}'
    return finish(a[x:y],.36 if la=='ja' else .56),note.strip()
def word(j):
    a=pcm(j['out']);r=runs(a,40)
    if not r:return None,'silent'
    return finish(a[max(0,r[0][0]-300):r[-1][1]+2600],3.2,.15),'' if (r[-1][1]-r[0][0])/R<2.6 else 'long word'
if __name__=='__main__':
    P={};bad=[]
    J=[j for j in json.load(open('.gamegen/jobs_parts.json')) if os.path.exists(j['out'])]
    for j,(a,n) in zip(J,ThreadPoolExecutor(8).map(lambda j:(part if j['id'].startswith('part') else word)(j),J)):
        if n: bad.append((j['id'],n))
        if a is None: continue
        if j['id'].startswith('part'): g,l,p=j['id'][5:].split('|');g=['kotoha','sena','claire','shijima'][int(g)];k='p:'+p
        else: _,g,l,w,i=j['id'].split();k=f'w:{w}:{i}'
        P.setdefault(f'{g}-{l}',[]).append((k,a))
    for n,cl in P.items():
        ix={};o=[np.zeros(int(.1*R),np.float32)];t=.1
        for k,a in cl: ix[k]=[round(t,4),round(len(a)/R,4)];o+=[a,np.zeros(int(.08*R),np.float32)];t+=(len(a)+int(.08*R))/R
        subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','64k',OUT+n+'.mp3'],input=(np.concatenate(o)*32767).astype(np.int16).tobytes(),check=True);json.dump(ix,open(OUT+n+'.json','w'),ensure_ascii=False)
        print(n,len(cl),f'{t:.0f}s',os.path.getsize(OUT+n+'.mp3')//1024,'KB')
    print(len(bad),'to check:',bad)
