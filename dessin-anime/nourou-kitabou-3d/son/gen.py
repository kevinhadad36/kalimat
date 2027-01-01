import sys,json,re,difflib,subprocess,warnings;warnings.filterwarnings('ignore')
from el import *;from concurrent.futures import ThreadPoolExecutor;from scipy.io import wavfile;from scipy.signal import resample_poly
V={'N':'x10MLxaAmShMYt7vs7pl','K':'i6ke7jvmGEVUyV4zjSaT','M':'boKEAcZl0fpZf1TN18O6','Y':'Yx2a8qp2EqI9c5i8MzBo','P':'s6XosGEdOR8ukjSgQsX4'}
T={0:'excited',1:'amused, teasing',2:'excited',3:'happy',4:'happy',5:'worried',6:'excited',7:'calm',8:'worried',9:'shocked',10:'determined',11:'sad',12:'curious',13:'happy',14:'worried',15:'curious',16:'panicked, funny',17:'thoughtful',18:'playful',19:'curious',20:'warm, explaining',21:'excited',22:'excited',23:'worried',24:'proud',25:'surprised, clearly',26:'embarrassed',27:'excited',28:'thoughtful',29:'playful',30:'happy, explaining',31:'explaining',32:'excited',33:'hesitant, shy',34:'surprised',35:'guilty',36:'surprised',37:'sad, ashamed',38:'gentle, warm',39:'gentle',40:'curious, gentle',41:'warm, gentle',42:'warm',43:'excited',44:'hopeful, shy',45:'excited',46:'careful',47:'unsure',48:'whispers',49:'amazed',50:'excited',51:'shouting with joy',52:'warm',53:'grateful',54:'warm',55:'calling out, warm',56:'calling out',57:'happy',58:'playful',59:'laughing',60:'laughing',61:'excited',62:'playful',63:'excited',64:'warm',65:'excited',66:'warm',67:'mysterious, excited',68:'excited'}
AR=[(r'Wa alaykoum as-salâm','وَعَلَيْكُمُ السَّلَامُ'),(r'As-salâm alaykoum','السَّلَامُ عَلَيْكُمْ'),('Alhamdulillah','الْحَمْدُ لِلَّهِ'),('Bismillah','بِسْمِ اللَّهِ'),('MachaAllah','مَا شَاءَ اللَّهُ'),('Madinat Al-Ilm','مَدِينَة العِلْم')]
L=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./script.js').timeline(require('../ep1/voice.json').durs).lines))"]))
def text(i):
    s=L[i]['txt'].replace('J\'ADORE',"J'adore").replace('OUIIIII','Ouiii').replace('QUOI ?!','Quoi ?!').replace('!!!','!')
    for a,b in AR:s=re.sub(a,b,s)
    return f'[{T[i]}] {s}'
jobs=[(i,k) for i in range(len(L)) for k in L[i]['who']]
if len(sys.argv)>1 and sys.argv[1]!='all':
    want=set(map(int,sys.argv[1].split(',')));jobs=[j for j in jobs if j[0] in want]
seed=int(sys.argv[2]) if len(sys.argv)>2 else 7
def go(j):
    i,k=j;x,c=tts(V[k],text(i),f'v/raw_{i}{k}_{seed}',seed=seed);return i,k,(round(len(x)/SR,2) if x is not None else None),c
tot=0
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(go,jobs):
        if r[2] is None:print('ECHEC',*r)
        else:tot+=int(r[3][0]) if r[3] else 0
print('crédits',tot,len(jobs))
