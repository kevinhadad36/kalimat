# Chœur : chaque note de la partition est chantée (analyse / resynthèse WORLD de syllabes parlées). Aucun instrument.
import numpy as np,pyworld as pw,functools;from scipy.io import wavfile;from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
SR=48000;WS=24000;FP=5.;rs=np.random.RandomState(8)
CONS={'la':16,'na':16,'dou':12,'doum':12,'ou':2,'ha':2,'mm':2}
@functools.lru_cache(None)
def ana(v,s):
    sr,x=wavfile.read(f'syl/{v}_{s}.wav');x=resample_poly(x/32768.,WS//300,sr//300);f0,t=pw.harvest(x,WS,f0_floor=60,f0_ceil=600,frame_period=FP);sp=pw.cheaptrick(x,f0,t,WS);ap=pw.d4c(x,f0,t,WS)
    e=sp.sum(1);vo=(f0>0)&(e>e.max()*.004);i0=int(np.argmax(vo));run=[];a=None
    for i,q in enumerate(list(vo)+[False]):
        if q and a is None:a=i
        if not q and a is not None:run.append((i-a,a,i));a=None
    _,a,b=max(run);c=CONS[s];lo=a+c+int((b-a-c)*.15);hi=a+c+int((b-a-c)*.62);hi=max(hi,lo+12);seg=e[lo:hi];
    st=max(0,a-(4 if c>2 else 0));sp=sp/np.median(seg);return sp,ap,st,a+c,lo,hi
def note(v,s,f,d,warp=1.,vib=1.,scoop=.6,rel=.09,seed=0,stac=0):
    r=np.random.RandomState(seed);sp,ap,st,ce,lo,hi=ana(v,s);n=int((d+rel)*1000/FP);nc=ce-st if CONS[s]>2 else 0;ix=list(range(st,ce)) if nc else []
    pos=lo;dr=1;q=[]
    while len(ix)+len(q)<n:
        q.append(pos);pos+=dr
        if pos>=hi-1 or pos<=lo:dr=-dr
    ix=np.array((ix+q)[:n]);S=sp[ix].copy();A=ap[ix].copy()
    lv=S[nc:].sum(1);S[nc:]/=(lv/np.median(lv))[:,None]**.85 if len(lv) else 1
    if nc and nc<n:
        k=min(10,n-nc);w=np.linspace(0,1,k)[:,None];S[nc:nc+k]=np.exp(np.log(S[nc-1]+1e-12)*(1-w)+np.log(S[nc:nc+k]+1e-12)*w)
    if warp!=1:
        F=np.arange(S.shape[1]);S=np.stack([np.interp(F/warp,F,y) for y in S]);A=np.stack([np.interp(F/warp,F,y) for y in A])
    A=np.clip(A,1e-5,.999);t=np.arange(n)*FP/1000;ramp=np.clip((t-.28)/.35,0,1);jit=np.convolve(r.randn(n+20),np.ones(20)/20,'same')[:n]*.10
    c=-scoop*np.exp(-t/.045)+vib*.22*ramp*np.sin(2*np.pi*(5.1+.5*r.rand())*t+r.rand()*6)+jit+r.normal(0,.045);f0=f*2**(c/12)
    y=pw.synthesize(f0.astype(np.float64),np.ascontiguousarray(S*1e-3),np.ascontiguousarray(A),WS,FP);y=resample_poly(y,2,1);m=len(y);u=np.arange(m)/SR
    e=np.minimum(1,u/(.012 if nc else .07))*np.minimum(1,np.maximum(0,(m/SR-u))/rel)
    if stac:e*=np.exp(-np.maximum(0,u-.07)*stac)
    return (y*e/(np.sqrt((y**2).mean())+1e-9)*.1).astype(np.float32)
@functools.lru_cache(4000)
def nc_(*a):return note(*a)
def rng(p,lo,hi):
    while p<lo:p+=12
    while p>hi:p-=12
    return p
def filt(x,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'high',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'low',fs=SR,output='sos'),x)
    return x
@functools.lru_cache(None)
def perc(k):  # percussions à la bouche
    nm,v,d,lo,hi={'kick':('poum','M2',.22,None,900),'snare':('tak','M1',.16,250,None),'hat':('ts','M1',.07,3000,None),'clap':('tak','M2',.12,500,None),'tch':('tch','M1',.3,1500,None),'kk':('kk','M1',.06,700,None)}[k]
    sr,x=wavfile.read(f'syl/{v}_{nm}.wav');x=resample_poly(x/32768.,160,147);e=np.convolve(abs(x),np.ones(240)/240,'same');i=max(0,int(np.argmax(e>e.max()*.12))-120);x=x[i:i+int(d*SR)].copy()
    if k=='kick':x=resample_poly(x,10,7)[:int(.24*SR)]
    x=filt(x,lo,hi);n=len(x);x*=np.minimum(1,(n-np.arange(n))/(n*.5));return (x/(abs(x).max()+1e-9)*.5).astype(np.float32)
# rôle par instrument d'origine : syllabe, voix (nom, formants, panoramique), registre, staccato, niveau
LEAD=[('M4',1.0,-.12),('M1',1.02,.14)];KID=[('F1',1.16,-.3),('F4',1.2,.3),('F2',1.18,0)];PAD=[('M1',1.,-.5),('F1',1.05,.5),('M4',1.,.15),('F2',1.06,-.2)];BASS=[('M2',.95,0),('M1',.94,.05)]
ROLE={32:('doum',BASS,36,54,2.2,1.0),73:('la',None,60,83,0,1.0),68:('na',LEAD,52,69,0,.8),70:('na',LEAD[:1],43,60,3,.8),71:('na',KID,62,80,4,.9)}
for p in(48,49,44):ROLE[p]=('ou',PAD,48,76,0,.62)
for p in(24,46,45,8,11,12,13):ROLE[p]=({24:'mm',46:'dou',45:'dou',8:'ou',11:'dou',12:'dou',13:'dou'}[p],KID[:1] if p in(8,11,12,13) else PAD[:2],55,79,5 if p in(45,12,13,24) else 3,.6)
DR={36:'kick',38:'snare',42:'hat',49:'tch',50:'clap',48:'clap',47:'clap',45:'kick',77:'kk',76:'clap'}
def voices(prog,p):
    s,V,lo,hi,st,g=ROLE[prog];q=rng(p,lo,hi)
    if prog==73:  # mélodie principale : hommes dans le grave, enfants à l'aigu, doublés à l'octave
        q=rng(p,60,81);return s,[(v,w,pan,q-12,1.) for v,w,pan in LEAD]+[(v,w,pan,q,.8) for v,w,pan in KID[:2]],st,g
    return s,[(v,w,pan,q,1.) for v,w,pan in V],st,g
def sing(events,prog,dur):
    N=int((dur+2)*SR);out=np.zeros((N,2),np.float32)
    for z,(t,d,ch,p,vel) in enumerate(events):
        g=(vel/100)**1.2
        if t>dur:continue
        if ch==9:
            if p not in DR:continue
            x=perc(DR[p])*g*{'kick':1.1,'snare':.55,'hat':.22,'tch':.28,'clap':.4,'kk':.4}[DR[p]];i=max(0,int((t+rs.normal(0,.004))*SR));e=min(N,i+len(x));out[i:e]+=x[:e-i,None];continue
        s,V,st,lg=voices(prog[ch],p);d=max(.16,min(d,6))
        for j,(v,w,pan,q,gg) in enumerate(V):
            x=nc_(v,s,440*2**((q-69)/12),round(d*1.0,2),w,1. if d>.5 else .3,.5 if s in('la','na') else .25,.14 if s=='ou' else .08,(j+z%3)*7+j,st)*g*lg*gg/len(V)**.5
            i=max(0,int((t+rs.normal(.006*j,.009))*SR));e=min(N,i+len(x))
            if e<=i:continue
            out[i:e,0]+=x[:e-i]*np.sqrt((1-pan)/2);out[i:e,1]+=x[:e-i]*np.sqrt((1+pan)/2)
    # salle : réverbération douce
    k=int(1.9*SR);ir=np.stack([filt(np.random.RandomState(3+c).randn(k),220,5200) for c in(0,1)],1)*np.exp(-np.arange(k)/SR*3.1)[:,None];ir/=np.sqrt((ir**2).sum(0));wet=np.stack([fftconvolve(filt(out[:,c],180),ir[:,c])[:N] for c in(0,1)],1)
    return out+.42*wet
def jingle(ps,gap,d,s='la',V=KID,amp=.35):  # remplace clochettes et carillons
    N=int((len(ps)*gap+d+.3)*SR);b=np.zeros(N)
    for i,p in enumerate(ps):
        for j,(v,w,_) in enumerate(V[:2]):
            x=nc_(v,s,440*2**((rng(p,62,86)-69)/12),round(d,2),w,.6,.3,.25,j*3+i,2.2);o=int(i*gap*SR);e=min(N,o+len(x));b[o:e]+=x[:e-o]*amp
    return b
def glide(v,s,f,w=1.1):  # « boïng » à la bouche : hauteur libre
    sp,ap,st,ce,lo,hi=ana(v,s);n=len(f);ix=np.array((list(range(st,ce))+[lo+abs((k%(2*(hi-lo-1)))-(hi-lo-1)) for k in range(n)])[:n]);S=sp[ix];F=np.arange(S.shape[1]);S=np.stack([np.interp(F/w,F,y) for y in S]);y=resample_poly(pw.synthesize(np.asarray(f,float),np.ascontiguousarray(S*1e-3),np.ascontiguousarray(np.clip(ap[ix],1e-5,.999)),WS,FP),2,1);m=len(y);u=np.arange(m)/SR;return y*np.minimum(1,u/.01)*np.minimum(1,(m/SR-u)/.1)/(abs(y).max()+1e-9)
