import bpy,math,random
from mathutils import Vector as V,Matrix as M,Quaternion
pi=math.pi
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return[x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c]
MT={}
def mat(n,c,rough=.38,metal=0,emit=0,ec=None,coat=.25,sss=0,noise=None):
    if n in MT:return MT[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];I=b.inputs;I['Base Color'].default_value=(*lin(c),1);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.18
    if emit:I['Emission Color'].default_value=(*lin(ec or c),1);I['Emission Strength'].default_value=emit
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Scale'].default_value=.12;I['Subsurface Radius'].default_value=(1,.5,.35)
    if noise:
        t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=noise[1];t.inputs['Detail'].default_value=4;g=nt.nodes.new('ShaderNodeTexCoord');r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(*lin(c),1);r.color_ramp.elements[1].color=(*lin(noise[0]),1);r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.65;nt.links.new(g.outputs['Object'],t.inputs['Vector']);nt.links.new(t.outputs['Fac'],r.inputs['Fac']);nt.links.new(r.outputs['Color'],I['Base Color'])
    MT[n]=m;return m
def add(data,name,m=None,par=None,loc=(0,0,0),rot=(0,0,0),sc=(1,1,1)):
    o=bpy.data.objects.new(name,data);bpy.context.scene.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale=sc
    if par:o.parent=par
    if m and data:data.materials.append(m)
    return o
empty=lambda n,par=None,loc=(0,0,0),rot=(0,0,0):add(None,n,None,par,loc,rot)
def mesh(vs,fs,smooth=True):
    d=bpy.data.meshes.new('m');d.from_pydata([tuple(v) for v in vs],[],fs);d.validate();d.update()
    if smooth:d.shade_smooth()
    return d
def lathe(prof,m,par=None,loc=(0,0,0),seg=72,bulge=None,name='lathe'):
    vs=[];fs=[];n=len(prof)
    for k in range(seg):
        a=2*pi*k/seg;q=bulge(a) if bulge else 1
        for r,z in prof:vs.append((r*q*math.cos(a),r*q*math.sin(a),z))
    for k in range(seg):
        for i in range(n-1):
            a=k*n+i;b=((k+1)%seg)*n+i;fs.append((a,b,b+1,a+1))
    return add(mesh(vs,fs),name,m,par,loc)
def ring(r,z0,z1,b=.05,inner=0):  # disque à bords arrondis
    p=[(inner,z0)];p+=[(r-b+b*math.sin(t*pi/12),z0+b-b*math.cos(t*pi/12)) for t in range(7)];p+=[(r-b+b*math.cos(t*pi/12),z1-b+b*math.sin(t*pi/12)) for t in range(7)];return p+[(inner,z1)]
def ball(r,m,par=None,loc=(0,0,0),sc=(1,1,1),rot=(0,0,0),name='ball'):
    n,k=40,24;vs=[];fs=[]
    for i in range(k+1):
        p=pi*i/k
        for j in range(n):a=2*pi*j/n;vs.append((r*math.sin(p)*math.cos(a),r*math.sin(p)*math.sin(a),r*math.cos(p)))
    for i in range(k):
        for j in range(n):fs.append((i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n))
    return add(mesh(vs,fs),name,m,par,loc,rot,sc)
def cat(P,k=10,cyc=False):
    P=[V(p) for p in P];n=len(P);o=[]
    for i in range(n if cyc else n-1):
        g=(lambda j:P[j%n]) if cyc else (lambda j:P[max(0,min(n-1,j))]);a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        for t in range(k):u=t/k;o.append(.5*((2*b)+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3))
    return o if cyc else o+[P[-1]]
def setTube(cu,P,r,rad=None,cyc=False):
    cu.splines.clear();P=[V(p) for p in P];n=len(P);R=[(rad(i/(n-1)) if rad else 1) for i in range(n)]
    if not cyc:
        a,b=P[0],P[-1];ta=(P[0]-P[1]).normalized();tb=(P[-1]-P[-2]).normalized();cap=[(math.sin(t),math.cos(t)) for t in(.35,.7,1.0,1.25,1.42,1.54)]
        P=[a+ta*r*R[0]*s for s,_ in reversed(cap)]+P+[b+tb*r*R[-1]*s for s,_ in cap];R=[R[0]*max(c,.02) for _,c in reversed(cap)]+R+[R[-1]*max(c,.02) for _,c in cap]
    s=cu.splines.new('POLY');s.points.add(len(P)-1)
    for q,p,w in zip(s.points,P,R):q.co=(*p,1);q.radius=w
    s.use_cyclic_u=cyc;s.use_smooth=True;cu.bevel_depth=r
def tube(P,r,m,par=None,rad=None,cyc=False,name='tube',**k):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_resolution=6;cu.twist_mode='MINIMUM';setTube(cu,P,r,rad,cyc);return add(cu,name,m,par,**k)
def setPlate(cu,loops):
    cu.splines.clear()
    for L in loops:
        s=cu.splines.new('POLY');s.points.add(len(L)-1)
        for q,p in zip(s.points,L):q.co=(p[0],p[1],0,1)
        s.use_cyclic_u=True
def plate(loops,ex,bev,m,par=None,loc=(0,0,0),rot=(0,0,0),name='plate',res=3):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=max(0,ex-bev);cu.bevel_depth=bev;cu.bevel_resolution=res;cu.offset=-bev;setPlate(cu,loops);return add(cu,name,m,par,loc,rot)
def rrect(x0,y0,x1,y1,r,k=8):
    o=[]
    for cx,cy,a in((x1-r,y1-r,0),(x0+r,y1-r,pi/2),(x0+r,y0+r,pi),(x1-r,y0+r,3*pi/2)):o+=[(cx+r*math.cos(a+t/k*pi/2),cy+r*math.sin(a+t/k*pi/2)) for t in range(k+1)]
    return o
ell=lambda x,y,a,b,n=40:[(x+a*math.cos(2*pi*i/n),y+b*math.sin(2*pi*i/n)) for i in range(n)]
def crescent(r,k=28):
    o=[(r*math.cos(a),r*math.sin(a)) for a in[math.radians(75+(330)*i/k-0) *1 for i in range(k+1)]]
    o=[(r*math.cos(math.radians(70+310*i/k)),r*math.sin(math.radians(70+310*i/k))) for i in range(k+1)]
    c=(r*.30,r*.22);a0=math.atan2(o[-1][1]-c[1],o[-1][0]-c[0]);a1=math.atan2(o[0][1]-c[1],o[0][0]-c[0]);R0=math.hypot(o[-1][0]-c[0],o[-1][1]-c[1]);R1=math.hypot(o[0][0]-c[0],o[0][1]-c[1])
    while a1>a0:a1-=2*pi
    return o+[(c[0]+(R0+(R1-R0)*i/k)*math.cos(a0+(a1-a0)*i/k),c[1]+(R0+(R1-R0)*i/k)*math.sin(a0+(a1-a0)*i/k)) for i in range(1,k)]
def blob(parts,vox,m,par=None,name='blob',sm=8):  # fusion lisse de sphères / capsules
    vs=[];fs=[]
    for a,b,r,*s in parts:
        a,b=V(a),V(b);s=s[0] if s else(1,1,1);d=(b-a);L=d.length;q=V((0,0,1)).rotation_difference(d) if L>1e-6 else Quaternion();n,k=18,12;o=len(vs)
        for i in range(k+1):
            p=pi*i/k
            for j in range(n):t=2*pi*j/n;v=V((r*math.sin(p)*math.cos(t),r*math.sin(p)*math.sin(t),r*math.cos(p)+(L if i<=k//2 else 0)));v=q@v;vs.append(a+V((v.x*s[0],v.y*s[1],v.z*s[2])))
        for i in range(k):
            for j in range(n):fs.append((o+i*n+j,o+(i+1)*n+j,o+(i+1)*n+(j+1)%n,o+i*n+(j+1)%n))
    ob=add(mesh(vs,fs),name,m,par);r=ob.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=vox;r.use_smooth_shade=True;s=ob.modifiers.new('s','SMOOTH');s.iterations=sm;s.factor=.5
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg));ob.modifiers.clear();ob.data=me
    return ob
