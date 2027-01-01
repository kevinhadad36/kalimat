# syllabes sources (Supertonic, local) pour le chœur
import numpy as np,subprocess;from scipy.io import wavfile;from supertonic import TTS
t=TTS(intra_op_num_threads=2)
W={'la':'Laaaaaah.','ou':'Ouuuuuuh.','na':'Naaaaaah.','dou':'Douuuuuuh.','doum':'Doummmmm.','mm':'Hmmmmmm.','ha':'Aaaaaaah.'}
for v in('M1','M2','M4','F1','F2','F4'):
    st=t.get_voice_style(v)
    for k,s in W.items():
        w,_=t.synthesize(s,st,lang='fr',speed=.75,total_steps=10);w=np.asarray(w).ravel();wavfile.write(f'syl/{v}_{k}.wav',t.sample_rate,(np.clip(w,-1,1)*32000).astype(np.int16))
for k,s in {'tak':'Tak !','ts':'Ts !','poum':'Poum !','kk':'K !','tch':'Tch !'}.items():
    for v in('M1','M2'):
        w,_=t.synthesize(s,t.get_voice_style(v),lang='fr',speed=1.1,total_steps=10);w=np.asarray(w).ravel();wavfile.write(f'syl/{v}_{k}.wav',t.sample_rate,(np.clip(w,-1,1)*32000).astype(np.int16))
