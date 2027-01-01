import json,subprocess,re,os,sys;from el import *;from scipy.io import wavfile
src=open('../ep1/voices.py').read();exec(src[src.index('def analyse'):src.index("if __name__")])
L=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./script.js').timeline(require('../ep1/voice.json').durs).lines))"]))
V={'N':'x10MLxaAmShMYt7vs7pl','K':'i6ke7jvmGEVUyV4zjSaT','M':'boKEAcZl0fpZf1TN18O6','Y':'Yx2a8qp2EqI9c5i8MzBo'}
TAKE={(1,'K'):21,(25,'M'):21,(14,'M'):33,(68,'K'):33,(68,'N'):33}
# égalisation par personnage : grondement, sifflantes, présence ; Youssouf légèrement rajeuni
EQ={'N':'highpass=f=125,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5','K':'highpass=f=100,equalizer=f=7500:t=q:w=1:g=-3','P':'highpass=f=100','M':'highpass=f=110,rubberband=pitch=1.04:formant=shifted:pitchq=quality','Y':'highpass=f=110,rubberband=pitch=1.09:formant=shifted:pitchq=quality,equalizer=f=3000:t=q:w=1.2:g=1.5'}
TR='silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-46dB:start_silence=0.06,areverse'
def master(src,k,out):
    subprocess.check_call(['ffmpeg','-v','error','-y','-i',src,'-af',f'aresample={SR},{EQ[k]},afftdn=nr=8:nf=-48,deesser=i=0.35,{TR},acompressor=threshold=-20dB:ratio=2.6:attack=6:release=110','-ac','1','-c:a','pcm_f32le',out]);x=load(out)
    n=int(.02*SR);e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1));a=e[e>e.max()*.12];x=x*(.135/np.sqrt((a**2).mean()));return np.tanh(x*1.05)/1.05
D=[];Mo=[]
for i,l in enumerate(L):
    xs=[]
    for k in l['who']:
        x=master(f'v/raw_{i}{k}_{TAKE.get((i,k),7)}.mp3',k,f'v/t.wav');xs.append(x)
    if len(xs)>1:
        n=int(np.mean([len(x) for x in xs]))
        for j,x in enumerate(xs):
            wavfile.write('v/s.wav',SR,x.astype(np.float32));subprocess.check_call(['ffmpeg','-v','error','-y','-i','v/s.wav','-af',f'atempo={np.clip(len(x)/n,.7,1.5):.4f}','-c:a','pcm_f32le','v/s2.wav']);y=load('v/s2.wav');xs[j]=np.pad(y,(0,max(0,n-len(y))))[:n]
    x=sum(xs)/len(xs)**.5;wavfile.write(f'v/{i}.wav',SR,(np.clip(x,-1,1)*32000).astype(np.int16));D.append(len(x)/SR);Mo.append(analyse(x))
c=0
for k in 'NKMY':
    if not os.path.exists(f'v/laugh_{k}.mp3'):_,q=tts(V[k],'[laughs] Ha ha ha ha !',f'v/laugh_{k}',seed=5);c+=int(q[0]) if isinstance(q,list) and q else 0
    x=master(f'v/laugh_{k}.mp3',k,'v/t.wav')[:int(2.2*SR)];f=int(.25*SR);x[-f:]*=np.linspace(1,0,f);wavfile.write(f'v/laugh{k}.wav',SR,(x*32000).astype(np.int16));print('rire',k,round(len(x)/SR,2))
json.dump({'durs':D,'mouth':Mo},open('voice.json','w'));s=open('script.js').read();open('script.js','w').write(re.sub(r'PAD=[-\d.]+','PAD=0',s))
base=float(subprocess.check_output(['node','-e',"console.log(require('./script.js').timeline(require('./voice.json').durs,0).total)"]));pad=(300-base)/len(L);open('script.js','w').write(re.sub(r'PAD=[-\d.]+',f'PAD={pad:.5f}',s));print('crédits rires',c,'voix',round(sum(D),1),'base',round(base,1),'pad',round(pad,3))
