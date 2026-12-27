import json,subprocess,os,wave,numpy as np
from concurrent.futures import ThreadPoolExecutor
from piper import PiperVoice,SynthesisConfig
from scipy.io import wavfile
os.makedirs('v',exist_ok=True)
L=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./script.js').timeline().lines))"]))
C={'M':('upmc',0,2.2,1.16),'B':('tom',None,-3.0,1.2),'G':('upmc',1,3.8,1.12),'L':('siwis',None,5.0,1.2),'N':('siwis',None,-.6,1.2)}
V={k:PiperVoice.load(f'../models/fr_FR-{k}-medium.onnx') for k in {c[0] for c in C.values()}}
SR=48000
def one(l):
    v,spk,pit,ls=C[l['who']];i=l['i'];raw=f'v/{i}r.wav'
    with wave.open(raw,'wb') as w: V[v].synthesize_wav(l['txt'],w,syn_config=SynthesisConfig(speaker_id=spk,length_scale=ls,noise_scale=.75,noise_w_scale=.9))
    trim='silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse'
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',raw,'-af',f'{trim},rubberband=pitch={2**(pit/12)}:pitchq=quality,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,treble=g=2:f=5000,loudnorm=I=-17:TP=-2,aresample={SR}','-ac','1',f'v/{i}.wav'])
    sr,x=wavfile.read(f'v/{i}.wav');x=x/32768
    n=int(np.ceil(len(x)/SR*24));out=[]
    for k in range(n):
        s=x[int(k*SR/24):int((k+1.6)*SR/24)]
        if len(s)<200: out.append([0,.5]);continue
        e=np.sqrt((s**2).mean());F=abs(np.fft.rfft(s*np.hanning(len(s)),8192));f=np.fft.rfftfreq(8192,1/SR);b=(f>200)&(f<4500)
        out.append([e,(F[b]*f[b]).sum()/(F[b].sum()+1e-9)])
    a=np.array(out);ref=np.percentile(a[:,0],92)+1e-6
    o=np.clip(a[:,0]/ref,0,1.1);o=np.where(o<.12,0,o);lo,hi=np.percentile(a[:,1],[10,90]);wd=np.clip((a[:,1]-lo)/(hi-lo+1),0,1)
    return i,len(x)/SR,[[round(float(p),2),round(float(q),2)] for p,q in zip(o,wd)]
if __name__=="__main__":
  with ThreadPoolExecutor(4) as ex: R=sorted(ex.map(one,L))
if __name__=="__main__": json.dump({'durs':[r[1] for r in R],'mouth':[r[2] for r in R]},open('voice.json','w'))
if __name__=="__main__": print(len(R),'répliques',round(sum(r[1] for r in R),1),'s')
