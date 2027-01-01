from lib import *
GOLD=lambda:mat('or','#ffb81c',.27,.35,.06,'#ff9a10',.6)
GLOVE=lambda:mat('gant','#fbf7f4',.5,0,0,None,.15,.25)
DARK=lambda:mat('encre','#33150f',.22,0,0,None,.8)
def hands(par,side):
    g=GLOVE();h={}
    op=[((0,0,.13),(0,0,.19),.155,(1,.62,1))];
    for x,z,a,l in((-.13,.25,-.42,.14),(-.05,.30,-.13,.17),(.04,.30,.13,.17),(.122,.25,.40,.13)):op.append(((x,0,z-.04),(x+math.sin(a)*l,0,z+math.cos(a)*l),.052))
    op.append(((.11,-.01,.10),(.25,-.03,.2),.055));h['open']=blob(op,.0125,g,par,'hopen',4)
    th=[((0,0,.14),(0,0,.17),.16,(1,.85,1)),((.04,-.02,.25),(.05,-.02,.43),.063)]
    for i in range(4):th.append(((-.07,-.115,.245-i*.066),(.085,-.125,.245-i*.066),.047))
    h['thumb']=blob(th,.0125,g,par,'hthumb',4)
    rs=[((0,0,.12),(0,0,.17),.14,(1,.7,1)),((.1,-.05,.1),(.13,-.09,.23),.05)]
    for x in(-.09,-.03,.03,.09):rs.append(((x,-.01,.2),(x*.9,-.07,.34),.05))
    h['rest']=blob(rs,.0125,g,par,'hrest',4)
    for o in h.values():o.scale=(1.3*side,1.3,1.3)
    return h
class Char:
    def __init__(s,name,root,sh,armr,limb,hip,legm,thigh=.19):
        s.name=name;s.root=empty(name,None,root);s.body=empty(name+'b',s.root);s.sh=sh;s.armr=armr;s.arm={};s.hand={};s.cuff={};s.wr={};s.leg={}
        for i in(-1,1):
            s.arm[i]=tube([(0,0,0),(0,0,-.3),(0,0,-.5)],armr,limb,s.root,name='arm');w=empty('w',s.root);s.wr[i]=w;s.hand[i]=hands(w,i)
            s.cuff[i]=lathe([(.0,-.03),(.05,-.06)]+[(.13+.058*math.cos(t),.055*math.sin(t)) for t in[-pi/2+pi*k/10 for k in range(11)]]+[(.05,.06),(0,.07)],GLOVE(),w)
            f=empty('foot',s.root,(i*hip,0,.8),(0,0,i*.16));s.leg[i]=f
            blob([((0,-.17,-.585),(0,-.24,-.585),.25,(1.04,1.12,.84)),((0,.0,-.6),(0,.02,-.56),.215,(1,1,.9)),((0,0,-.45),(0,0,.0),thigh)],.03,legm,f,'boot',10)
            lathe(ring(.262,0,.075,.03),legm,f,(0,-.135,-.8)).scale=(1,1.42,1)
    def face(s,par,sc,z,eo,cheek):  # repère local : x droite, y haut, z vers l'extérieur
        F=s.F=empty('face',par,(0,sc['y'],z));k=sc['k'];s.k=k;D=DARK();ex=.285*k;s.ey={};s.hap={};s.br={}
        W=mat('blanc','#ffffff',.2,0,.35);IR=mat('iris','#4a2312',.15,0,0,None,1);PU=mat('pup','#160806',.12,0,0,None,1)
        for i in(-1,1):
            s.hap[i]=tube(cat([(i*ex+math.cos(a)*.125*k,.0+math.sin(a)*.125*k-.03*k,.012) for a in[pi*(.0+j/10) for j in range(11)]],3),.026*k,D,F,name='hap')
            e=empty('eye',F,(i*ex,.02*k,0));s.ey[i]=e;ball(.15*k,W,e,(0,0,0),(.92,1.2,.22));p=empty('pu',e);e['k']=1;s.ey[i,'p']=p
            ball(.105*k,IR,p,(0,0,.026*k),(.95,1.18,.16));ball(.07*k,PU,p,(0,.005*k,.036*k),(.95,1.15,.16));ball(.034*k,W,p,(-.03*k,.05*k,.048*k),(1,1,.25));ball(.016*k,W,p,(.036*k,-.05*k,.048*k),(1,1,.25))
            tube(cat([(math.cos(a)*.142*k,math.sin(a)*.182*k,.02*k) for a in[pi*(.06+.88*j/10) for j in range(11)]],3),.017*k,D,e,name='lash')
            s.br[i]=tube(cat([(-.085*k,-.018*k,0),(0,.02*k,.004),(.085*k,-.018*k,0)],6),.021*k,mat('sourcil','#4a2014',.4),F,rad=lambda u:.55+.45*math.sin(pi*u),name='br')
            plate([ell(0,0,.088*k,.062*k)],.006,.004,mat('joue','#ff9d8e',.5,0,.12,'#ff8a7c',0),F,(i*.40*k,-.155*k,.004))
        s.mo=plate([ell(0,0,.1,.1)],.012,.006,mat('bouche','#7a1512',.35),F,(0,-.15*k,.006));s.to=plate([ell(0,0,.1,.1)],.012,.008,mat('langue','#ff5a52',.35),F,(0,-.15*k,.014))
        s.mouth(.5,.6);s.eyes('open',1)
    def mouth(s,o,w=.5,smile=1):
        k=s.k;W=k*(.10+.055*w);o=max(.06,o);n=18;top=lambda u:k*(.035*smile*(u*u)-.005);bot=lambda u:top(u)-k*.19*o*(1-abs(u)**2.6)**.75-k*.008
        X=[-1+2*i/n for i in range(n+1)];setPlate(s.mo.data,[[(u*W,bot(u)) for u in X]+[(u*W,top(u)+k*.008) for u in reversed(X)]])
        v=[.68*u for u in X];hh=lambda u:max(.004*k,k*.085*o*math.sqrt(max(0,1-u*u)));setPlate(s.to.data,[[(a*W,bot(a)+k*.012) for a in v]+[(a*W,bot(a)+k*.012+hh(u)) for a,u in reversed(list(zip(v,X)))]])
        s.to.hide_render=o<.25
    def eyes(s,mode,op=1,look=(0,0),brow=(0,0)):
        k=s.k
        for i in(-1,1):
            h=mode=='happy' or op<.12;s.hap[i].hide_render=not h;s.hap[i].scale=(1,1 if mode=='happy' else -.35,1)
            for c in s.ey[i].children_recursive:c.hide_render=h
            s.ey[i].scale=(1,max(.12,op),1);s.ey[i,'p'].location=(look[0]*.035*k,look[1]*.045*k,0);s.br[i].location=(i*.285*k,(.285+brow[0])*k,.012);s.br[i].rotation_euler.z=i*brow[1]
    def limb(s,i,target,hand='rest',rot=(0,0,0),bend=(1,.2,-.4)):
        M0=s.body.matrix_basis;a=M0@V((s.sh[0]*i+s.sh[3],s.sh[1],s.sh[2]));b=V(target);d=b-a;L=.42;D=min(d.length,2*L*.99);b=a+d.normalized()*D;n=d.normalized();h=V((bend[0]*i,bend[1],bend[2]));h=(h-n*h.dot(n)).normalized();e=(a+b)/2+h*math.sqrt(max(0,L*L-D*D/4))
        setTube(s.arm[i].data,cat([a,a.lerp(e,.55)+h*.02,e,e.lerp(b,.5)+h*.01,b-(b-e).normalized()*.09],7),s.armr)
        w=s.wr[i];w.location=b;from mathutils import Euler;w.rotation_euler=Euler(rot);
        for k,o in s.hand[i].items():o.hide_render=k!=hand
        # la manchette suit l'avant-bras
        q=(b-e).normalized();ih=w.rotation_euler.to_matrix().inverted();s.cuff[i].rotation_mode='QUATERNION';s.cuff[i].rotation_quaternion=V((0,0,1)).rotation_difference(ih@q);s.cuff[i].location=ih@(q*-.0)
def nourou(loc):
    gr=mat('vert','#1f8a2c',.3,0,0,None,.5);gl=mat('vertm','#4f9a1a',.42,0,0,None,.3);c=Char('N',loc,(.93,-.05,1.22,0),.115,gl,.33,gl);b=c.body;G=GOLD()
    lathe([(0,.74),(.93,.74)]+ring(1.07,.74,.94,.07)[1:-1]+[(0,.94)],G,b);lathe(ring(.985,.93,1.1,.06),G,b)
    zb,zt,rb,rt=1.08,2.22,.86,1.0;A=[math.radians(a) for a in(-128,-52,0,52,128,180)];B=[V((rb*math.cos(a),rb*math.sin(a),zb)) for a in A];T=[V((rt*math.cos(a),rt*math.sin(a),zt)) for a in A]
    lum=mat('lum','#ffdf45',.35,0,.28,'#ffc61a',.5);add(mesh(B+T,[(i,(i+1)%6,6+(i+1)%6,6+i) for i in range(6)],False),'corps',lum,b)
    for i in range(6):tube([B[i],T[i]],.034,G,b)
    for i in(0,1,5,2,4):
        j=(i+1)%6;o=(B[i]+B[j])/2;t=(T[i]+T[j])/2;x=(B[j]-B[i]).normalized();y=(t-o);h=y.length;y.normalize();z=x.cross(y);f=empty('pan',b);f.matrix_local=M(((x.x,y.x,z.x,o.x),(x.y,y.y,z.y,o.y),(x.z,y.z,z.z,o.z),(0,0,0,1)));wb=(B[j]-B[i]).length;wt=(T[j]-T[i]).length;e=lambda yy:(wb+(wt-wb)*yy/h)/2
        lo=.56*h;q=wt/1.2;arch=[(e(lo),lo),(e(lo)*.93,lo+.11*h),(e(lo)*.72,lo+.2*h),(e(lo)*.5,lo+.245*h),(e(lo)*.26,lo+.3*h),(0,lo+.385*h)]
        ar=[(p.x,p.y) for p in cat([(a,b_,0) for a,b_ in arch],6)];full=ar+[(-a,b_) for a,b_ in reversed(ar[:-1])]
        plate([[(-e(lo),lo),(-e(h),h),(e(h),h)]+full],.022,.006,gr,f,(0,0,.008));tube([(a,b_,.035) for a,b_ in full],.02,G,f)
        for s_ in(-1,1):
            for dx,dy,r in((.84,.845,.062),(.60,.90,.05),(.90,.70,.045)):tube([(s_*e(dy*h)*dx+r*math.cos(a),dy*h+r*math.sin(a),.03) for a in[pi*(-.1+1.2*k/12) for k in range(13)]],.011,mat('vertc','#8fd02e',.4,0,.05),f)
        if i!=0:
            for dx,dy in((0,.0),(0,.17),(-.095,.085),(.095,.085),(0,-.17),(-.095,-.085),(.095,-.085)):plate([[(dx+.042,dy),(dx,dy+.075),(dx-.042,dy),(dx,dy-.075)]],.008,.003,mat('los','#fffbe0',.3,0,1.0,'#fff6c0'),f,(0,.33*h,.006))
        else:c.face(f,{'y':.47*h,'k':1.0},.012,1,1)
    lathe([(0,2.2)]+ring(1.19,2.2,2.36,.075)[1:-1]+[(0,2.36)],G,b)
    prof=[(1.07*math.cos(t*pi/40)**.8,2.35+.60*math.sin(t*pi/40)) for t in range(20)]+[(.0,2.95)];lathe(prof,gr,b,bulge=lambda a:1+.018*abs(math.sin(a*3+pi/6*3)))
    for k in range(6):
        a=math.radians(60*k-120+(0));tube([(1.085*math.cos(t*pi/40)**.8*math.cos(a),1.085*math.cos(t*pi/40)**.8*math.sin(a),2.35+.61*math.sin(t*pi/40)) for t in range(19)],.026,G,b)
    m=plate([crescent(.17)],.03,.008,G,b,(.17,-1.0,2.62),(math.radians(56),0,math.radians(9)))
    lathe(ring(.30,2.9,2.99,.04),G,b);lathe(ring(.22,2.98,3.06,.035),G,b);ball(.165,G,b,(0,0,3.15));tube([(.285*math.cos(2*pi*k/48),.0,3.42+.285*math.sin(2*pi*k/48)) for k in range(48)],.073,G,b,cyc=True)
    li=bpy.data.lights.new('n','POINT');li.energy=28;li.color=(1,.75,.3);li.shadow_soft_size=.6;add(li,'nl',None,b,(0,-1.5,1.4));return c
def kitabou(loc):
    vi=mat('violet','#a01fb4',.3,0,0,None,.5);vd=mat('violetb','#9a1cae',.4,0,0,None,.3);c=Char('K',loc,(1.0,-.02,1.35,.03),.115,vd,.36,vd);b=c.body;G=GOLD();R=(pi/2,0,0);w,z0,z1=.86,.72,2.72;dp=.35
    for y in(-dp,dp):plate([rrect(-w,z0,w,z1,.09)],.065,.045,vi,b,(0,y,0),R,res=5)
    lathe([(0,z0),(.0,z0)]+[(.335-.045+.045*math.sin(t*pi/12),z0+.045-.045*math.cos(t*pi/12)) for t in range(7)]+[(.335-.045+.045*math.cos(t*pi/12),z1-.045+.045*math.sin(t*pi/12)) for t in range(7)]+[(0,z1)],vi,b,(-w+.02,0,0)).scale=(.62,1.24,1)
    pg=mat('pages','#ffeec4',.7,0,0,None,0);P=plate([rrect(-w+.05,z0+.09,w-.035,z1-.09,.02)],dp-.05,.01,pg,b,(0,0,0),R)
    ln=mat('lignes','#d9b67c',.8,0,0,None,0)
    for k in range(7):
        y=-.24+k*.08;tube([(w-.037,y,z0+.1),(w-.037,y,z1-.1)],.006,ln,b);tube([(-w+.1,y,z1-.092),(w-.08,y,z1-.092)],.006,ln,b)
    f=empty('kf',b,(0,-dp-.065,0),R);yc=(z0+z1)/2;L=lambda x,y:(x,y)
    # bandeau doré près de la tranche
    plate([rrect(-.74,z0-.012,-.58,z1+.012,.02)],.022,.014,G,f,(0,0,.008))
    x0,x1,y0,y1=-.52,.79,z0+.075,z1-.075;cx=(x0+x1)/2;cy=(y0+y1)/2;hw=(x1-x0)/2;hh=(y1-y0)/2
    # cadre doré à contour polylobé
    i_=.07;q=[(0,hh-.10),(.16,hh-.115),(.27,hh-.185),(.30,hh-.27),(.40,hh-.32),(hw-.14,hh-.44),(hw-i_,hh-.56)];q=[(p.x,p.y) for p in cat([(a,d,0) for a,d in q],6)]
    def quad(top,bot):return top+[(a,-d) for a,d in reversed(bot)]+[(-a,-d) for a,d in bot]+[(-a,d) for a,d in reversed(top)]
    qb=[(0,hh-i_),(.30,hh-i_),(.37,hh-.12),(.43,hh-.22),(.52,hh-.30),(hw-i_,hh-.42)];qb=[(p.x,p.y) for p in cat([(a,d,0) for a,d in qb],5)]
    fr=[[(a+cx,d+cy) for a,d in rrect(-hw,-hh,hw,hh,.05)],[(a+cx,d+cy) for a,d in quad(q,qb)]]
    cor=[(sx*(hw-.155),sy*(hh-.155)) for sx in(-1,1) for sy in(-1,1)]
    def quatre(x,y,r):return[(x+(r*(.62+.38*abs(math.cos(2*a))))*math.cos(a),y+(r*(.62+.38*abs(math.cos(2*a))))*math.sin(a)) for a in[2*pi*k/48+pi/4*0 for k in range(48)]]
    def tri(sx,sy):r=[(hw-.055,hh-.055),(hw-.34,hh-.055),(hw-.31,hh-.15),(hw-.2,hh-.3),(hw-.055,hh-.36)];return[(sx*a+cx,sy*d+cy) for a,d in r]
    G2=plate([fr[0],fr[1]]+[tri(sx,sy) for sx in(-1,1) for sy in(-1,1)],.026,.013,G,f,(0,0,.006))
    for x,y in cor:
        r=.085;tube([(a+cx,d+cy,.022) for a,d in[(x+r*(1+.42*math.cos(4*t))*math.cos(t),y+r*(1+.42*math.cos(4*t))*math.sin(t)) for t in[2*pi*k/64 for k in range(64)]]],.018,G,f,cyc=True);tube([(a+cx,d+cy,.022) for a,d in((x*.99,y*.99),(x*1.13,y*1.08))],.014,G,f)
    # panneau visage crème, haut festonné
    a=hw-.075;t=[(0,hh-.50),(.09,hh-.43),(.24,hh-.40),(.38,hh-.45),(.46,hh-.56),(a-.05,hh-.62),(a,hh-.74)];t=[(p.x,p.y) for p in cat([(u,d,0) for u,d in t],6)]
    bb=[(0,hh-.12),(.25,hh-.125),(.37,hh-.2),(.42,hh-.30),(.52,hh-.36),(a,hh-.5)];bb=[(p.x,p.y) for p in cat([(u,d,0) for u,d in bb],6)]
    plate([[(u+cx,d+cy) for u,d in quad(t,bb)]],.03,.014,mat('creme','#ffdcab',.5,0,.10,'#ffcf9a',.1,.1),f,(0,0,.004));c.face(empty('ff',f,(cx,cy-.02,0)),{'y':0,'k':1.08},.036,1,1)
    return c
