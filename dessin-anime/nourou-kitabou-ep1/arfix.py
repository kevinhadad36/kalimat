import sys;P=sys.argv[1];sys.argv=['x',P,'2']
exec(open('voices.py').read().split("if __name__=='__main__'")[0])
part='a'+P
HM='اَلْحَمْدُ لِلّٰهِ';SL='اَلسَّلَامُ عَلَيْكُمْ';WS='وَعَلَيْكُمُ السَّلَامُ';BI='بِسْمِ اللّٰهِ';MA='مَا شَاءَ اللّٰهُ'
S={2:['Et alors ?',HM+' !','Chaque journée est une belle occasion de découvrir quelque chose !'],3:[SL,'Nourou !',SL,'Kitabou !'],4:[WS,'Mariame !'],13:[SL+' !',"J'ai entendu que vous aviez besoin d'aide !"],14:[WS+' !','Regarde, la lanterne est éteinte !'],45:['Bien sûr !',BI+' !','Au travail !'],49:[MA+' !',"Regardez comme c'est beau !"],51:['Ouiii !',HM+' !'],68:['À très vite !',SL+' !']}
who={l['i']:l['who'] for l in L};cl=lambda s,a:re.sub('[^ء-غف-ي]','',s).replace('أ','ا').replace('ٱ','ا') if a else nz(s)
TR='silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse'
def seg(k,t):
    a=bool(re.search('[ء-ي]',t));best=None
    for q in range(6):
        w,_=tts.synthesize(t,ST[k],lang='ar' if a else 'fr',speed=C[k][2]*(.9 if a else 1),total_steps=10);f=f'v/{part}s.wav';wavfile.write(f,tts.sample_rate,(np.clip(np.asarray(w).ravel(),-1,1)*32000).astype(np.int16))
        subprocess.check_call(['ffmpeg','-v','error','-y','-i',f,'-af',f'{TR},loudnorm=I=-18:TP=-2,aresample={SR}','-ac','1',f'v/{part}t.wav']);x=wavfile.read(f'v/{part}t.wav')[1]/32768
        h=''.join(s.text for s in W.transcribe(np.pad(resample_poly(x,1,3),(6000,6000)).astype(np.float32),language='ar' if a else 'fr',beam_size=3)[0]);sc=difflib.SequenceMatcher(None,cl(t,a),cl(h,a)).ratio()
        if best is None or sc>best[0]:best=(sc,x,h)
        if sc>.95:break
    return best
R={}
for i in sorted(S)[int(P)::2]:
    vs=[];inf=[]
    for k in who[i]:
        b=[seg(k,t) for t in S[i]];inf+=[f'{q[0]:.2f}{q[2]}' for q in b]
        y=np.concatenate([np.concatenate([q[1],np.zeros(int(SR*(.07 if i in(3,4) and n%2==0 else .2)))]) for n,q in enumerate(b)])[:-int(.06*SR)]
        wavfile.write(f'v/{part}c.wav',SR,(y*32000).astype(np.int16));o=f'v/{i}{k}.wav'
        subprocess.check_call(['ffmpeg','-v','error','-y','-i',f'v/{part}c.wav','-af',f'rubberband=pitch={2**(C[k][1]/12)}:formant=shifted:pitchq=quality,highpass=f=90,acompressor=threshold=-20dB:ratio=2.5:attack=6:release=90,loudnorm=I=-17:TP=-2,aresample={SR}','-ac','1',o]);vs.append(wavfile.read(o)[1]/32768)
    vs=[vs[0]]+[stretch(a,len(vs[0])) for a in vs[1:]];n=max(map(len,vs));x=sum(np.pad(a,(0,n-len(a))) for a in vs)/len(vs)**.5
    wavfile.write(f'v/{i}.wav',SR,(np.clip(x,-1,1)*32000).astype(np.int16));R[i]=[len(x)/SR,analyse(x)];print(i,who[i],round(len(x)/SR,2),' | '.join(inf),flush=True)
    json.dump(R,open(f'vpa{P}.json','w'))
