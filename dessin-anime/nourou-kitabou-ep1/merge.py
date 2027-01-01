import sys,json,re,subprocess;sys.argv=['x','9','1']
exec(open('voices.py').read().split("if __name__=='__main__'")[0])
for k in 'NKMY':
    x=synth(k,'Ha ha ha ha ha !',f'laugh{k}_');wavfile.write(f'v/laugh{k}.wav',SR,(x*32000).astype(np.int16));print('rire',k,round(len(x)/SR,2),heard(x))
v={}
for f in('vp0.json','vp1.json','vpa0.json','vpa1.json'):v.update(json.load(open(f)))
n=len(L);miss=[i for i in range(n) if str(i) not in v];assert not miss,miss
json.dump({'durs':[v[str(i)][0] for i in range(n)],'mouth':[v[str(i)][1] for i in range(n)]},open('voice.json','w'))
base=float(subprocess.check_output(['node','-e',"console.log(require('./script.js').timeline(require('./voice.json').durs,0).total)"]));pad=(300-base)/n
s=open('script.js').read();open('script.js','w').write(re.sub(r'PAD=[-\d.]+',f'PAD={pad:.5f}',s));print('voix',sum(v[str(i)][0] for i in range(n)),'base',base,'pad',pad)
