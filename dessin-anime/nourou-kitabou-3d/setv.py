from lib import *
def arched(w,h,k=10):return[(w/2,0)]+[(w/2,h*.55)]+[(w/2*math.cos(t*pi/2/k)**.9,h*.55+h*.45*(math.sin(t*pi/2/k)*.8+.2*(t/k)**2)) for t in range(1,k+1)]+[(-w/2*math.cos(t*pi/2/k)**.9,h*.55+h*.45*(math.sin(t*pi/2/k)*.8+.2*(t/k)**2)) for t in range(k-1,0,-1)]+[(-w/2,h*.55),(-w/2,0)]
def village():
    rnd=random.Random(3);OR=mat('or2','#f5ab22',.35,.25,0,None,.4);WA=mat('mur','#ffdcb8',.8,0,0,None,0,0,('#f5c6a8',3));WB=mat('mur2','#f6c3cf',.8,0,0,None,0,0,('#eab0c4',3));WC=mat('mur3','#ffe9c4',.8,0,0,None,0);DO=mat('dome','#7a3cc4',.35,0,0,None,.4);TU=mat('tuile','#e0705a',.6,0,0,None,.1);PO=mat('porte','#7a3a6a',.5);WI=mat('fen','#ffd76a',.4,0,1.1,'#ffc04a')
    GR=mat('herbe','#6fb644',.85,0,0,None,0,0,('#4f9c45',.7));PA=mat('sable','#ffdc9e',.9,0,0,None,0,0,('#f8c98c',1.2));BU=mat('buis','#55a23a',.7,0,0,None,.1,.1);BU2=mat('buis2','#86bf3c',.7,0,0,None,.1,.1)
    # sol vallonné
    n=70;vs=[((i/n-.5)*70,-10+j/n*55,.0) for j in range(n+1) for i in range(n+1)];vs=[(x,y,(.35*math.sin(x*.35)+.5)*max(0,min(1,(y-4)/10))) for x,y,_ in vs];add(mesh(vs,[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]),'sol',GR)
    L=[(-30,-9),(30,-9),(30,1.6),(12,1.5),(6.2,2.0),(4.4,3.4),(4.6,6),(4.1,9),(2.0,9),(1.4,6),(.6,3.6),(-2,2.3),(-8,1.9),(-30,1.9)];L=[(p.x,p.y) for p in cat([(a,b,0) for a,b in L],5)];plate([L],.05,.03,PA,None,(0,0,0))
    def dome(r,h,p,loc):
        pr=[(r*.86,0),(r*1.0,h*.2),(r*1.03,h*.36),(r*.93,h*.58),(r*.7,h*.78),(r*.4,h*.93),(r*.14,h*1.05),(.012,h*1.22)];lathe([(max(.001,q.x),q.y) for q in cat([(a,b,0) for a,b in pr],6)],DO,p,loc);x,y,z=loc;lathe(ring(r*.97,-.07*r,.1*r,.03*r),OR,p,loc);tube([(x,y,z+h*1.15),(x,y,z+h*1.42)],r*.04,OR,p);ball(r*.1,OR,p,(x,y,z+h*1.28));plate([crescent(r*.2)],.03*r,.01*r,OR,p,(x,y,z+h*1.42+r*.2),(pi/2,0,0))
    def box(w,d,h,m,p,loc,b=.08):o=plate([rrect(-w/2,-d/2,w/2,d/2,.12)],h/2,b,m,p,(loc[0],loc[1],loc[2]+h/2));return o
    def win(p,x,y,z,w,h,m=WI):plate([arched(w*1.3,h*1.14)],.05,.03,OR,p,(x,y,z-.04*h),(pi/2,0,0));plate([arched(w,h)],.08,.02,m,p,(x,y,z),(pi/2,0,0))
    m=empty('mosquee',None,(6.2,19,.5));box(9,5,3.7,WC,m,(0,0,0));box(9.3,5.3,.28,OR,m,(0,0,3.6));lathe(ring(2.35,3.8,4.6,.1),WC,m);dome(2.4,3.0,m,(0,0,4.65))
    for s in(-1,1):dome(.9,1.15,m,(s*3.4,-1.4,3.92))
    win(m,0,-2.55,0,1.5,2.7,PO)
    for x in(-3.6,-2.4,2.4,3.6):win(m,x,-2.55,1.0,.62,1.7)
    for s in(-1,1):
        q=empty('minaret',m,(s*5.9,-.2,0));lathe([(.0,0)]+[(.62,0),(.55,7)]+[(0,7)],WC,q);
        for z in(5.2,7.0):lathe(ring(.78,z,z+.26,.08),OR,q)
        lathe([(.42,7.2),(.42,8.3),(0,8.3)],WA,q);dome(.55,1.0,q,(0,0,8.3));win(q,0,-.57,5.75,.3,.8,PO)
    def house(x,y,w,h,mw,roof,a=0):
        o=empty('maison',None,(x,y,.25),(0,0,a));box(w,2.6,h,mw,o,(0,0,0))
        if roof==1:dome(w*.36,w*.42,o,(0,0,h+.05))
        elif roof==2:add(mesh([(-w*.6,-1.7,h),(w*.6,-1.7,h),(w*.6,1.7,h),(-w*.6,1.7,h),(-w*.25,0,h+1.15),(w*.25,0,h+1.15)],[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(3,2,1,0)],False),'toit',TU,o)
        else:
            for k in range(6):box(w/6*.62,.35,.34,mw,o,(-w/2+(k+.5)*w/6,-1.15,h-.02),.04)
        win(o,-w*.22,-1.3,0,.62,1.35,PO);win(o,w*.22,-1.3,.85,.42,.8);win(o,-w*.22,-1.3,1.72,.3,.5) if h>2.5 else None
        plate([rrect(-.45,-.4,.45,.4,.03)],.03,.015,TU,o,(w*.22,-1.55,1.95),(.5,0,0))
    house(-8.3,11,2.9,3.0,WB,1,.15);house(-4.4,12.5,2.6,2.4,WA,2,.05);house(-1.1,13.6,2.3,3.2,WB,0);house(13.5,12,3,2.9,WA,2,-.2);house(-12.5,13,3,2.6,WA,0,.2);house(17.5,15,3,3.4,WB,1,-.3)
    def palm(x,y,h,sd):
        r=random.Random(sd);o=empty('palm',None,(x,y,.2));b=r.uniform(-.5,.5);tr=cat([(0,0,0),(b*.3,0,h*.45),(b,0,h)],10);tube(tr,.17,mat('tronc','#b97a5a',.8,0,0,None,0),o,rad=lambda u:(1.25-.5*u)*(1+.07*math.sin(u*60)));LF=mat('palme','#4fa036',.6,0,0,None,.15,.1);LF2=mat('palme2','#8cc23a',.6,0,0,None,.15,.1)
        for m_ in(LF,LF2):
            vs=[];fs=[]
            for k in range(5):
                a=2*pi*(k+(.5 if m_ is LF2 else 0))/5+r.uniform(-.2,.2);l=h*.5*r.uniform(.9,1.1);up=.55 if m_ is LF2 else .25;c=V((math.cos(a),math.sin(a),0));sd_=V((-c.y,c.x,0));P=lambda u:V((b,0,h))+c*l*u+V((0,0,l*(up*1.9*u-1.35*u*u)))
                for j in range(1,17):
                    u=j/16;p=P(u);tg=(P(min(1,u)+.02)-P(u)).normalized();ln=l*.34*math.sin(pi*(.18+.72*u))
                    for s in(-1,1):
                        q=len(vs);e=p+(sd_*s*.8+tg*.75).normalized()*ln+V((0,0,-ln*.32));md=p.lerp(e,.5)+V((0,0,ln*.06));wd=tg*l*.042;vs+=[p-wd*.7,p+wd*.7,md+wd,e,md-wd];fs.append((q,q+1,q+2,q+3,q+4))
            s=add(mesh(vs,fs,False),'palmes',m_,o);sm=s.modifiers.new('s','SOLIDIFY');sm.thickness=.035
    palm(-6.3,8.0,5.2,1);palm(-2.9,10.5,4.3,2);palm(11.2,9.5,5.6,4);palm(0.9,15,5,7);palm(-10.8,9,4.6,5);palm(15.5,10,4.4,9)
    def bush(x,y,s,m_,sd):
        r=random.Random(sd);b=blob([((r.uniform(-.75,.75),r.uniform(-.3,.3),.25),)*2+(r.uniform(.3,.5),) if k else((0,0,.35),(0,0,.5),.55) for k in range(8)],.05,m_,None,'bush',3);b.location=(x,y,0);b.scale=(s,s,s)
    for i,(x,y,s) in enumerate([(-7.6,4.6,1.2),(-6.2,5.1,.9),(-3.1,6.4,.9),(7.6,4.2,1.2),(9.0,4.9,1.5),(5.9,7.4,.8),(-5.4,9.3,1.1),(10.5,8,1.3),(-9.5,6.5,1.5)]):bush(x,y,s,(BU,BU2)[i%2],i)
    # touffes et fleurs (instances)
    tv=[];tf=[]
    for k in range(9):
        a=rnd.uniform(0,2*pi);r=rnd.uniform(0,.1);l=rnd.uniform(.16,.32);p=V((r*math.cos(a),r*math.sin(a),0));e=p+V((math.cos(a)*.1,math.sin(a)*.1,l));s=V((-math.sin(a),math.cos(a),0))*.02;q=len(tv);tv+=[p-s,p+s,e];tf.append((q,q+1,q+2))
    tm=[]
    for c in('#7cc24a','#5aa844','#a2d24c'):d=mesh(tv,tf);d.materials.append(mat('t'+c,c,.8,0,0,None,0));tm.append(d)
    fl=[]
    for c in('#ffffff','#ffd23e','#ff7fb4','#b48aff'):
        o=blob([((math.cos(a)*.05,math.sin(a)*.05,.24),)*2+(.032,) for a in[2*pi*k/5 for k in range(5)]]+[((0,0,.0),(0,0,.22),.01)],.012,mat('f'+c,c,.6),None,'fl',1);o.hide_render=True;fl.append(o.data)
    from mathutils.geometry import intersect_point_tri_2d
    def inp(x,y):
        c=False;j=len(L)-1
        for i in range(len(L)):
            if (L[i][1]>y)!=(L[j][1]>y) and x<(L[j][0]-L[i][0])*(y-L[i][1])/(L[j][1]-L[i][1])+L[i][0]:c=not c
            j=i
        return c
    gz=lambda x,y:(.35*math.sin(x*.35)+.5)*max(0,min(1,(y-4)/10))
    for k in range(2600):
        y=1.6+11*rnd.random()**1.7;x=rnd.uniform(-5-y*.8,5+y*.8)
        if inp(x,y) :continue
        fl_=k%9==0;o=add(rnd.choice(fl if fl_ else tm),'g',None,None,(x,y,gz(x,y)-.01),(0,0,rnd.uniform(0,6)),(1,)*3);s=rnd.uniform(.8,1.5)*(1.25 if fl_ else 1);o.scale=(s,s,s)
    CL=mat('nuage','#fff0f4',.9,0,.42,'#ffd9ee',0)
    for i,(x,z,s) in enumerate([(-15,15,2.2),(1,17.5,1.8),(20,15.5,2.5),(-5,12.8,1.1),(12,20,1.5)]):
        r=random.Random(i+5);c=blob([((k*.55-1.4,0,r.uniform(-.05,.2)),)*2+(r.uniform(.35,.62)*(1-.16*abs(k-2.5)),) for k in range(6)],.06,CL,None,'nuage',6);c.location=(x,42,z);c.scale=(s*1.5,s,s)
    # ciel violet → rose → pêche
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;nt=w.node_tree or (setattr(w,'use_nodes',True) or w.node_tree);bg=next(n for n in nt.nodes if n.type=='BACKGROUND');tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');cr=nt.nodes.new('ShaderNodeValToRGB');nt.links.new(tc.outputs['Generated'],sp.inputs[0]);nt.links.new(sp.outputs['Z'],cr.inputs[0]);nt.links.new(cr.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.8
    e=cr.color_ramp.elements;e[0].position=0;e[0].color=(*lin('#ffe2b0'),1);e[1].position=.62;e[1].color=(*lin('#7f63e0'),1)
    for p,c in((.10,'#ffc3b0'),(.22,'#f2a6dc'),(.38,'#b88af0')):q=e.new(p);q.color=(*lin(c),1)
    def area(loc,tgt,en,c,s):l=bpy.data.lights.new('a','AREA');l.energy=en;l.color=lin(c);l.size=s;o=add(l,'a',None,None,loc);o.rotation_euler=(V(tgt)-V(loc)).to_track_quat('-Z','Y').to_euler()
    l=bpy.data.lights.new('sun','SUN');l.energy=2.5;l.color=lin('#fff0d2');l.angle=.12;o=add(l,'sun');o.rotation_euler=V((.55,.62,-.62)).to_track_quat('-Z','Y').to_euler()
    area((5,6.5,5.5),(0,0,1.6),420,'#ffc890',3);area((3,-9,3.5),(0,0,1.4),260,'#fff0ea',5)
