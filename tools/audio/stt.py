"""Local speech check: stt.py lang files... (env W=model size). Reads with ffmpeg."""
import sys,os,subprocess
import numpy as np
from faster_whisper import WhisperModel
m=WhisperModel(os.environ.get('W','small'),device='cpu',compute_type='int8',cpu_threads=int(os.environ.get('T','8')))
for f in sys.argv[2:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    s,_=m.transcribe(a,language=sys.argv[1],beam_size=3); print(os.path.basename(f),'|',''.join(x.text for x in s).strip(),flush=True)
