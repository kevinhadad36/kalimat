import json,subprocess,os,sys,re,difflib,warnings,numpy as np;warnings.filterwarnings('ignore')
from scipy.io import wavfile
from scipy.signal import resample_poly
from supertonic import TTS
SR=48000;part,np_=int(sys.argv[1]),int(sys.argv[2])
L=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./script.js').timeline().lines))"]))
# voix Supertonic, hauteur (demi-tons), vitesse
C={'N':('M1',5.5,.96),'K':('M3',2.2,.94),'M':('F2',3.2,.95),'Y':('F4',1.6,.94),'P':('F1',-.5,.95)}
tts=TTS(intra_op_num_threads=2);ST={k:tts.get_voice_style(v[0]) for k,v in C.items()}
from faster_whisper import WhisperModel
W=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
nz=lambda s:re.sub(r'[^a-zàâéèêëîïôùûç]','',s.lower())
def heard(x):
    s,_=W.transcribe(np.pad(resample_poly(x,1,3),(4000,4000)).astype(np.float32),language='fr',beam_size=1);return ''.join(q.text for q in s)
def synth(k,txt,i):
    w,_=tts.synthesize(txt,ST[k],lang='fr',speed=C[k][2],total_steps=10);w=np.asarray(w).ravel();sr=tts.sample_rate;r=f'v/{i}{k}r.wav';wavfile.write(r,sr,(np.clip(w,-1,1)*32000).astype(np.int16))
    trim='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    o=f'v/{i}{k}.wav';subprocess.check_call(['ffmpeg','-v','error','-y','-i',r,'-af',f'{trim},rubberband=pitch={2**(C[k][1]/12)}:formant=shifted:pitchq=quality,highpass=f=90,acompressor=threshold=-20dB:ratio=2.5:attack=6:release=90,loudnorm=I=-17:TP=-2,aresample={SR}','-ac','1',o]);return wavfile.read(o)[1]/32768
def stretch(a,n):
    wavfile.write(f'v/st{part}.wav',SR,(a*32000).astype(np.int16));subprocess.check_call(['ffmpeg','-v','error','-y','-i',f'v/st{part}.wav','-af',f'atempo={np.clip(len(a)/n,.6,1.8)}',f'v/so{part}.wav']);return wavfile.read(f'v/so{part}.wav')[1]/32768
def analyse(x):
    n=int(np.ceil(len(x)/SR*24));out=[]
    for k in range(n):
        s=x[int(k*SR/24):int((k+1.6)*SR/24)]
        if len(s)<200:out.append([0,.5]);continue
        F=abs(np.fft.rfft(s*np.hanning(len(s)),8192));f=np.fft.rfftfreq(8192,1/SR);b=(f>200)&(f<4500);out.append([np.sqrt((s**2).mean()),(F[b]*f[b]).sum()/(F[b].sum()+1e-9)])
    a=np.array(out);o=np.clip(a[:,0]/(np.percentile(a[:,0],92)+1e-6),0,1.1);o=np.where(o<.12,0,o);lo,hi=np.percentile(a[:,1],[10,90]);w=np.clip((a[:,1]-lo)/(hi-lo+1),0,1);return[[round(float(p),2),round(float(q),2)] for p,q in zip(o,w)]
if __name__=='__main__':
    only=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else None;R={}
    for l in L[part::np_] if only is None else [l for l in L if l['i'] in only][part::np_]:
        best=None
        for k_ in range(3):
            xs=[synth(k,l['p'],l['i']) for k in l['who']];xs=[xs[0]]+[stretch(a,len(xs[0])) for a in xs[1:]];n=max(map(len,xs));x=sum(np.pad(a,(0,n-len(a))) for a in xs)/len(xs)**.5
            h=heard(x);sc=difflib.SequenceMatcher(None,nz(l['p']),nz(h)).ratio()
            if best is None or sc>best[0]:best=(sc,x,h)
            if sc>.93:break
        sc,x,h=best;wavfile.write(f"v/{l['i']}.wav",SR,(np.clip(x,-1,1)*32000).astype(np.int16));R[l['i']]=[len(x)/SR,analyse(x)]
        print('  ' if sc>.85 else '??',l['i'],l['who'],round(sc,2),round(len(x)/SR,1),l['p'],*(['=>',h] if sc<=.93 else []),flush=True)
        json.dump(R,open(f'vp{part}{"r" if only else ""}.json','w'))
