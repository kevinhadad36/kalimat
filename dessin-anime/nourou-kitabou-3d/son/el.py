import subprocess,json,numpy as np,os,hashlib
SR=48000
def tts(vid,text,out,model='eleven_v3',stab=.5,prev=None,lang=None,seed=7):
    b={'text':text,'model_id':model,'seed':seed,'voice_settings':{'stability':stab,'similarity_boost':.8,'use_speaker_boost':True}}
    if lang:b['language_code']=lang
    json.dump(b,open(out+'.json','w'))
    c=subprocess.run(['curl','-sS','-m','90','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128','-H','Content-Type: application/json','-d','@'+out+'.json','-D',out+'.h','-o',out+'.mp3','-w','%{http_code}'],capture_output=True,text=True).stdout
    if c!='200':return None,c+' '+open(out+'.mp3',errors='ignore').read()[:300]
    cost=[l.split(':')[1].strip() for l in open(out+'.h') if l.lower().startswith('character-cost')]
    return load(out+'.mp3'),cost
def load(f):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
def f0(x):
    x=x[::4];sr=SR//4;o=[]
    for i in range(0,len(x)-600,240):
        s=x[i:i+600]
        if np.sqrt((s**2).mean())<.03:continue
        s=s-s.mean();a=np.correlate(s,s,'full')[599:];a/=a[0]+1e-9;lo,hi=int(sr/550),int(sr/90);k=lo+a[lo:hi].argmax()
        if a[k]>.5:o.append(sr/k)
    return float(np.median(o)) if o else 0
def meas(x):
    n=int(.02*SR);e=20*np.log10(np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1))+1e-7);F=abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/SR);b=lambda a,c:10*np.log10(F[(f>a)&(f<c)].sum()+1e-9)
    return dict(dur=round(len(x)/SR,2),parole=round(float(np.percentile(e,85)),1),fond=round(float(np.percentile(e,4)),1),pic=round(float(abs(x).max()),2),f0=round(f0(x)),grave=round(b(20,90)-b(90,8000),1),aigu=round(b(5000,11000)-b(300,3000),1))
