import json,subprocess,os,numpy as np,mido
from concurrent.futures import ThreadPoolExecutor
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;rs=np.random.RandomState(4)
D=json.loads(subprocess.check_output(['node','-e',"const v=require('./voice.json'),T=require('./script.js').timeline(v.durs);console.log(JSON.stringify({total:T.total,lines:T.lines,scenes:T.scenes.map(s=>({id:s.id,t0:s.t0,t1:s.t1,beats:s.beats.map(b=>({t:b.t,dur:b.dur,sfx:b.sfx||[],fx:b.fx||{}}))}))}))"]))
N=int(D['total']*SR)+SR;S={s['id']:s for s in D['scenes']}
def fxT(sid,name,val=None):
    return next(b['t'] for b in S[sid]['beats'] if name in b['fx'] and (val is None or b['fx'][name]==val))
# ── musique : thème de Nourou & Kitabou (ré majeur), décliné
TH=[[(69,.5),(74,.5),(78,1),(76,.5),(74,.5),(81,1)],[(79,.5),(78,.5),(76,1),(78,.5),(76,.5),(74,1)],[(71,.5),(74,.5),(79,1),(78,.5),(76,.5),(74,1)],[(76,1),(73,.5),(74,.5),(76,2)],
    [(69,.5),(74,.5),(78,1),(81,.5),(83,.5),(81,1)],[(79,.5),(78,.5),(76,.5),(78,.5),(79,1),(83,1)],[(81,.5),(79,.5),(78,1),(76,.5),(73,.5),(76,1)],[(74,4)]]
CH=[[50,62,66,69],[47,62,66,71],[43,62,67,71],[45,61,64,69],[50,62,66,69],[43,62,67,71],[45,61,64,69],[50,62,66,69]]
MIN={66:65,78:77,71:70,83:82,54:53}
class Cue:
    def __init__(s,bpm): s.b=60/bpm;s.e=[];s.prog={}
    def n(s,ch,t,d,p,v): s.e.append((t*s.b,d*s.b,ch,p,v))
def cue(style,dur):
    bpm={'quiz':112,'hope':100,'theme':126,'calm':78,'comic':118,'mystery':84,'tender':72,'tense':146,'triumph':126}[style];c=Cue(bpm);bars=int(np.ceil(dur/c.b/4))
    P={'quiz':{0:11,1:45,2:32,3:12,4:73},'hope':{0:73,1:48,2:32,3:24,4:68},'theme':{0:73,1:24,2:32,3:13,4:48,5:46},'calm':{0:73,1:48,2:32,3:46,4:8},'comic':{0:71,1:45,2:32,3:13,4:70},'mystery':{0:11,1:44,2:45,3:8,4:70},'tender':{0:8,1:49,2:32,3:46,4:68},'tense':{0:60,1:48,2:43,3:47,4:44},'triumph':{0:56,1:48,2:32,3:46,4:60,5:52}}[style];c.prog=P
    for b in range(bars):
        k=b%8;m=TH[k];h=CH[k];o=b*4;last=b>=bars-1
        def mel(ch,v,tr=0,f=1,mp=lambda x:x):
            t=o
            for p,d in m: c.n(ch,t,d*f,mp(p)+tr,v);t+=d
        if last and style in('theme','triumph'):
            for p in[38,50,62,66,69,74,78]: c.n(1 if p>50 else 2,o,3.5,p,105);c.n(0,o,3,p+0,90) if p>66 else 0
            c.n(9,o,2,49,115);c.n(9,o,1,36,115);continue
        if style in('theme','triumph'):
            mel(0,104);mel(4,84,12 if style=='theme' else 0)
            if style=='theme':mel(3,80,12,.5)
            for q in range(8):
                for p in h[1:]:c.n(1,o+q*.5,.4,p,66 if q%2 else 78)
            for q,x in enumerate([0,7,12,7] if style=='theme' else [0,0,7,7]):c.n(2,o+q,.8,h[0]-12+x if h[0]-12+x<60 else h[0],98)
            for q in range(8):c.n(9,o+q*.5,.2,42,60+12*(q%2==0))
            for q in(0,2):c.n(9,o+q,.3,36,100);c.n(9,o+q+1,.3,38,92)
            if k in(3,7):[c.n(9,o+3+i*.25,.2,[50,48,47,45][i],96) for i in range(4)]
            if k in(0,4):c.n(9,o,2,49,88)
            if style=='triumph':
                [c.n(5,o,4,p,70) for p in h[1:]];[c.n(3,o+i*.25,1,p,66) for i,p in enumerate([h[1],h[2],h[3],h[1]+12,h[2]+12,h[3]+12,h[2]+12,h[1]+12])]
        elif style=='quiz':
            for q in range(4):c.n(2,o+q,.4,h[0]-(0 if q%2==0 else 5),70);c.n(1,o+q+.5,.25,h[1+q%3],56)
            for q,i in enumerate([1,2,3,2]):
                if k%2==0:c.n(0,o+q,.8,h[i]+12,62)
            c.n(9,o+1,.2,76,40);c.n(9,o+3,.2,77,40)
            if b%4==3:c.n(3,o+2,.3,81,60);c.n(3,o+2.5,.3,86,60)
        elif style=='calm':
            [c.n(1,o,4.1,p,50) for p in h[1:]];c.n(2,o,3.8,h[0]-12,60)
            for q,i in enumerate([1,2,3,2,1,2,3,2]):c.n(3,o+q*.5,1.2,h[i]+(12 if q in(2,6) else 0),58)
            if b%16<8 or 1:mel(0 if (b//4)%2==0 else 4,66 if (b//4)%2==0 else 58,0 if (b//4)%2==0 else 12)
        elif style in('tender','hope'):
            [c.n(1,o,4.1,p,46) for p in h[1:]];c.n(2,o,3.8,h[0]-12,48);mel(0,72,0)
            for q,i in enumerate([1,2,3,2]):c.n(3,o+q,1.6,h[i],50)
            if (b//4)%2:mel(4,48,-12)
        elif style=='comic':
            for q in range(4):c.n(2,o+q,.4,h[0]-(0 if q%2==0 else 5),88);[c.n(1,o+q+.5,.25,p,70) for p in h[1:]]
            if (b//2)%2==0:mel(0,82,0,.55)
            else:mel(4,80,-24,.5);[c.n(3,o+q*.5+.5,.2,h[1+q%3]+12,74) for q in(1,3,5)]
            c.n(9,o,.2,77,64);c.n(9,o+2,.2,76,64);c.n(9,o+3.5,.2,76,48)
        elif style=='mystery':
            mn=lambda x:MIN.get(x,x);r=[38,38,34,33][k%4]
            [c.n(1,o,4.1,mn(p)-(12 if p>66 else 0),44) for p in h[1:]]
            for q,x in enumerate([0,7,12,15,12,7,3,7]):c.n(2,o+q*.5,.3,r+12+x,66 if q%4 else 80)
            if k%2==0:
                for q,(p) in enumerate([86,85,81,82]):c.n(3 if b%4 else 0,o+q*1.0,1.2,p,54)
            else:c.n(4,o+1,.4,r+12,74);c.n(4,o+1.5,.4,r+15,70);c.n(4,o+2,.9,r+11,74)
        elif style=='tense':
            mn=lambda x:MIN.get(x,x);r=[36,36,32,31][k%4]
            for q in range(8):c.n(2,o+q*.5,.35,r+(12 if q in(3,6) else 0),92 if q%4==0 else 76);[c.n(1,o+q*.5,.3,x,64) for x in(r+24,r+31)]
            c.n(3,o,.6,r,86);c.n(3,o+2.5,.4,r,70);c.n(3,o+3,.6,r,80)
            if (b//2)%2:mel(0,74,-12,.9,mn)
            c.n(4,o,4,r+36+(b%2),50)
    if style not in('theme','triumph'):  # résolution
        pass
    return c
def render(c,name):
    mf=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();mf.tracks.append(tr);ev=[]
    for ch,p in c.prog.items():tr.append(mido.Message('program_change',channel=ch,program=p,time=0))
    r2=np.random.RandomState(len(c.e))
    for t,d,ch,p,v in c.e:
        t=max(0,t+r2.normal(0,.006));p=int(np.clip(p,20,108));ev+= [(t,1,ch,p,int(np.clip(v+r2.normal(0,4),1,127))),(t+d,0,ch,p,0)]
    ev.sort(key=lambda e:(e[0],e[1]));last=0
    for t,on,ch,p,v in ev:
        tk=int(t*960);tr.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=p,velocity=v,time=tk-last));last=tk
    mf.save(f'm/{name}.mid');subprocess.check_call(['fluidsynth','-ni','-q','-g','.55','-r',str(SR),'-F',f'm/{name}.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f'm/{name}.mid'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    return wavfile.read(f'm/{name}.wav')[1].astype(np.float32)/32768
os.makedirs('m',exist_ok=True)
t=lambda k,e='t0':S[k][e]
lit=fxT('light','lit')
PL=[('theme',0,t('village')-.3,.62),('calm',t('village'),t('village','t1'),.6),('mystery',t('garden2'),t('garden2','t1'),.5),('quiz',t('pause1'),t('pause1','t1'),.46),('comic',t('garden3'),t('garden3','t1'),.4),('quiz',t('pause2'),t('pause2','t1'),.46),
 ('tender',t('garden4'),t('garden4','t1'),.6),('tender',t('pause3'),t('pause3','t1'),.52),('hope',t('garden4b'),t('garden4b','t1'),.55),('quiz',t('repair'),t('mech','t1')-1.2,.5),('hope',lit+.9,t('light','t1'),.62),('calm',t('evening'),t('nourou')-.3,.62),('theme',t('nourou'),D['total']-.4,.5)]
mus=np.zeros((N,2),np.float32)
def job(a):
    i,(st,a0,a1,g)=a;return render(cue(st,a1-a0),f'{i}_{st}')
with ThreadPoolExecutor(4) as ex:R=list(ex.map(job,enumerate(PL)))
for (st,a0,a1,g),x in zip(PL,R):
    n=min(len(x),int((a1-a0+.9)*SR));x=x[:n].copy();fo=int(1.1*SR);x[-fo:]*=np.linspace(1,0,fo)[:,None]**1.5
    r=np.sqrt((x**2).mean())+1e-6;x*=g*.16/r;i=int(a0*SR);e=min(N,i+n);mus[i:e]+=x[:e-i]
# ── bruitages synthétisés
tt=lambda d:np.arange(int(d*SR))/SR
def nz(d):return rs.randn(int(d*SR))
def flt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'high',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(o,hi,'low',fs=SR,output='sos'),x)
    return x
def sweep(f,d):return np.sin(2*np.pi*np.cumsum(f)/SR)
env=lambda t,a,r:np.minimum(1,t/a)*np.exp(-np.maximum(0,t-a)*r)
def bell(f,d,r=5):
    u=tt(d);return (np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*f*2.76*u)*np.exp(-u*6)+.2*np.sin(2*np.pi*f*5.4*u)*np.exp(-u*12))*env(u,.003,r)
def put(b,x,t0,g=1):
    i=int(t0*SR);e=min(len(b),i+len(x));b[i:e]+=(x[:e-i]*g)
def tw(ns,gap=.06,d=1.6):
    b=np.zeros(int((len(ns)*gap+d)*SR));[put(b,bell(440*2**((n-69)/12),d*.9,4),i*gap,.3) for i,n in enumerate(ns)];return b
def sfx(name,dur):
    if name=='twinkle':return tw([84,88,91,96,100,103],.055)*.5
    if name=='chime':return tw([72,76,79,84,88,91,96],.16,2.6)*.5
    if name=='boing':u=tt(.7);return sweep(180+260*np.exp(-u*3)+60*np.sin(u*55)*np.exp(-u*4),.7)*env(u,.005,5)*.5
    if name=='spring':u=tt(1.0);return (sweep(140+500*u+90*np.sin(u*95),1)+.3*sweep(280+1000*u,1))*env(u,.004,3.6)*.45
    if name=='boom':u=tt(1.8);return (sweep(38+90*np.exp(-u*9),1.8)*env(u,.004,2.6)+flt(nz(1.8),None,900)*env(u,.004,3.4)*.9)*.8
    if name=='crash':
        u=tt(1.3);b=flt(nz(1.3),500,7000)*env(u,.003,5)*.6
        for k in range(12):put(b,flt(nz(.09),900,5000)*env(tt(.09),.002,40),rs.rand()*.8,.6)
        return b*.7
    if name=='ratchet':
        b=np.zeros(int(1.5*SR));[put(b,flt(nz(.03),1500,6000)*env(tt(.03),.001,130),i*.085,.8) for i in range(16)];return b*.5
    if name=='wobble':u=tt(1.0);return sweep(900+220*np.sin(u*38)*u,1)*np.minimum(1,u*8)*(1-u)*.22
    if name=='fall':u=tt(1.6);return (sweep(2100*np.exp(-u*.95),1.6)*.3+flt(nz(1.6),600,4500)*u*.16)*np.minimum(1,u*6)
    if name=='fallup':u=tt(1.3);return sweep(500+1500*np.sin(u/1.3*np.pi*.9)+25*np.sin(u*40),1.3)*np.minimum(1,u*9)*np.minimum(1,(1.3-u)*8)*.24
    if name=='whoosh':u=tt(1.3);return flt(nz(1.3),300,3200)*np.sin(np.pi*u/1.3)**2*.45
    if name=='owl':
        b=np.zeros(int(1.9*SR))
        for a,d in((0,.28),(.45,.7)):u=tt(d);put(b,sweep(390-30*u+6*np.sin(u*34),d)*np.sin(np.pi*u/d)**.7,a,.34)
        return b
    if name=='grumble':u=tt(1.0);return flt(np.sign(sweep(62+16*np.sin(u*21)+10*np.sin(u*47),1)),50,420)*np.sin(np.pi*u)**.6*(.6+.4*np.sin(u*60))*.8
    if name=='sting':
        u=tt(1.6);return sum(sweep(f*(1+.006*np.sin(u*38+f)),1.6) for f in(311,330,466,494))*np.minimum(1,u*2.5)*np.minimum(1,(1.6-u)*4)*.085
    if name=='creak':u=tt(.9);f=70+50*u+18*np.sin(u*9);return flt((np.cumsum(f)/SR%1)<.08,350,2600)*np.sin(np.pi*u/.9)*1.0
    if name=='heart':
        b=np.zeros(int(2.4*SR));[put(b,sweep(55+30*np.exp(-tt(.2)*30),.2)*env(tt(.2),.004,18),x,g) for x,g in((0,1),(.22,.7),(.85,1),(1.07,.7),(1.7,1),(1.92,.7))];return b*.9
    if name=='sob':
        b=np.zeros(int(2.4*SR))
        for i,a in enumerate((0,.32,.6,1.5,1.8)):u=tt(.24);put(b,sweep(860-190*u/.24+26*np.sin(u*50),.24)*np.sin(np.pi*u/.24),a,.17)
        return b
    if name=='gulls':
        b=np.zeros(int(4*SR))
        for a in(0,.4,.75,2.1,2.5):
            u=tt(.33);f=1150+650*np.sin(np.pi*u/.33)-300*u;put(b,(sweep(f,.33)+.5*sweep(2*f,.33))*np.sin(np.pi*u/.33),a,.09)
        return b
    if name=='ding':return tw([81,86],.09,1.2)*.4
    if name=='think':
        b=np.zeros(int(2.4*SR));[put(b,flt(nz(.02),900,4000)*env(tt(.02),.001,200)+0,i*.5,.5) or put(b,bell([700,560][i%2],.18,30),i*.5,.35) for i in range(4)];return b*.7
    if name=='tick':
        b=np.zeros(int(2.6*SR));[put(b,bell([1900,1500][i%2],.06,70),i*.4,.4) for i in range(6)];return b*.6
    if name=='page':u=tt(.38);return flt(nz(.38),900,7000)*np.sin(np.pi*u/.38)**2*(.6+.4*np.sin(u*90))*.4
    if name=='rustle':u=tt(.55);return flt(nz(.55),1200,8000)*(np.sin(u*60)>-.2)*np.sin(np.pi*u/.55)*.35
    if name=='clic':return flt(nz(.05),1200,7000)*env(tt(.05),.001,90)*1.1+np.pad(bell(1500,.04,60),(0,0))[:int(.05*SR)].sum()*0
    if name=='spark':
        b=np.zeros(int(.6*SR));[put(b,flt(nz(.03),3000,9000)*env(tt(.03),.001,150),rs.rand()*.5,.6) for _ in range(14)];return b*.6
    if name=='ting':return (bell(1318,2.6,1.8)+.6*bell(1976,2.6,2.2))*.42
    if name=='birds':
        b=np.zeros(int(4*SR))
        for a in(0,.25,.5,1.6,1.8,2.9,3.1):u=tt(.14);put(b,sweep(2900+900*np.sin(u*70),.14)*np.sin(np.pi*u/.14),a+rs.rand()*.1,.07)
        return b
    if name=='laughK':return wavfile.read('v/laughK.wav')[1]/32768*.6
    if name=='steps':
        b=np.zeros(int((dur+.2)*SR));x=.1;i=0
        while x<dur-.15:put(b,flt(nz(.09),120,1500)*env(tt(.09),.003,55),x,.42+.2*(i%3==0));x+=.155+.03*rs.rand();i+=1
        return b
    if name=='laughs':
        b=np.zeros(int(4*SR))
        for i,k in enumerate('NKMY'):
            x=wavfile.read(f'v/laugh{k}.wav')[1]/32768;put(b,x,i*.16,.45)
        return b
fxb=np.zeros(N)
for s in D['scenes']:
    for b in s['beats']:
        for name,o in b['sfx']:put(fxb,sfx(name,b['dur']),b['t']+o,.75)
for a,b in zip(D['scenes'],D['scenes'][1:]):
    if b['id'] in('village','garden2','pause1','garden3','pause2','garden4','pause3','garden4b','repair','evening','nourou'):put(fxb,sfx('whoosh',1),b['t0']-.6,.35)
# ambiances
amb=np.zeros((N,2))
def bed(a,b,x,g):
    n=int((b-a)*SR);x=x[:n].copy();f=int(.5*SR);w=np.ones(n);w[:f]=np.linspace(0,1,f);w[-f:]=np.linspace(1,0,f);i=int(a*SR);amb[i:i+n]+=x*w[:,None]*g
for s in D['scenes']:
    d=s['t1']-s['t0'];u=tt(d+.1);n=len(u);st=lambda lo,hi:np.stack([flt(rs.randn(n),lo,hi),flt(rs.randn(n),lo,hi)],1)
    g=((u*2.1)%1<.42)*(np.sin(u*2*np.pi*27)>0)
    if s['id'] in('repair','light','evening','far'):x=np.sin(2*np.pi*4250*u)*g;y=np.sin(2*np.pi*3900*u)*(((u*1.7+.4)%1<.35)*(np.sin(u*2*np.pi*24)>0));bed(s['t0'],s['t1'],np.stack([flt(x,2500),flt(y,2500)],1),.008)
    if s['id'][:3] in('vil','gar','rep','lig','eve','far'):bed(s['t0'],s['t1'],st(200,800),.012)
# ── voix + réverbération de lieu + atténuation automatique de la musique
vo=np.zeros(N);rev=np.zeros(N);duck=np.zeros(N)
for l in D['lines']:
    x=wavfile.read(f"v/{l['i']}.wav")[1]/32768;put(vo,x,l['t'],1);i=int(l['t']*SR);duck[max(0,i-int(.12*SR)):i+len(x)+int(.15*SR)]=1
    sid=next(s['id'] for s in D['scenes'] if s['t0']<=l['t']<s['t1']);put(rev,x,l['t'],{'logo':.1}.get(sid,.08))
k=int(.18*SR);duck=np.convolve(duck,np.hanning(k)/np.hanning(k).sum(),'same') if k<2000 else fftconvolve(duck,np.hanning(k)/np.hanning(k).sum(),'same')
ir=np.stack([rs.randn(int(1.1*SR)),rs.randn(int(1.1*SR))],1)*np.exp(-tt(1.1)*5.5)[:,None];ir=np.stack([flt(ir[:,i],250,4500) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(rev+fxb*.18,ir[:,i])[:N] for i in(0,1)],1)
mix=vo[:,None]*1.0+wet*.8+fxb[:,None]*.62+amb+mus*(1-.66*np.clip(duck,0,1))[:,None]
mix=np.tanh(mix*.95);mix=mix[:int(D['total']*SR)];wavfile.write('mix_raw.wav',SR,(np.clip(mix,-1,1)*32000).astype(np.int16))
for n_,x in(('voix',vo),('musique',mus),('bruitages',fxb),('ambiances',amb)):print(n_,'rms',round(float(20*np.log10(np.sqrt((x**2).mean())+1e-9)),1),'pic',round(float(abs(x).max()),2))
f=lambda s:'%02d:%02d:%06.3f'%(s//3600,s%3600//60,s%60)
NM={'N':'Nourou','K':'Kitabou','M':'Maryam','Y':'Youssouf','P':'Maman','NK':'Nourou et Kitabou'}
open('sub.srt','w').write('\n'.join(f"{i+1}\n{f(l['t']).replace('.',',')} --> {f(l['t']+l['d']+.3).replace('.',',')}\n{NM[l['who']]} : {l['txt']}\n" for i,l in enumerate(D['lines'])))
