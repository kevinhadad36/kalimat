import sys,time,json,os;sys.path.insert(0,'.')
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from chars3 import *;from setv import village
import warnings;warnings.filterwarnings('ignore')
S=bpy.context.scene;village();N=nourou((0,0,.05));K=kitabou((0,0,.05))
cam=bpy.data.cameras.new('c');co=add(cam,'cam');S.camera=co
VO=json.load(open('../ep2/voice.json'));T0,T1=1.95,1.95+VO['durs'][0]+.3;END=T1+VO['durs'][1]+1.1
def tr(t,ks):
    if t<=ks[0][0]:return ks[0][1]
    for(a,x),(b,y) in zip(ks,ks[1:]):
        if t<b:
            u=(t-a)/(b-a);u=u*u*(3-2*u);return tuple(p+(q-p)*u for p,q in zip(x,y)) if isinstance(x,tuple) else x+(y-x)*u
    return ks[-1][1]
def talk(c,i,t0,t,sm,base):
    k=int((t-t0)*24);m=VO['mouth'][i]
    if 0<=k<len(m):a=m[max(0,k-1)];b=m[k];c.mouth(min(1,.1+.45*(a[0]+b[0])*.95),.25+.5*b[1],sm);return True
    c.mouth(*base);return False
def char(c,x,t,ph,walk,yaw,tilt,hop,hands,fwd=0,lean=0):
    w=walk;p=t*2*pi*1.55+ph;c.root.location=(x,0,.05);bob=abs(math.sin(p))*.09*w+math.sin(t*2.6+ph)*.012;sq=1+.018*math.sin(t*2.6+ph+.6)-.03*w*math.cos(2*p)
    jy=hop*.5;ant=0
    c.root.rotation_euler=(0,0,math.radians(yaw));c.body.location=(0,0,bob+jy);c.body.rotation_euler=(lean,math.radians(tilt)+.05*w*math.sin(p),0);c.body.scale=(1/sq**.5,1/sq**.5,sq*(1+.12*hop));bpy.context.view_layer.update()
    for i in(-1,1):
        s=math.sin(p+(0 if i>0 else pi));cs=math.cos(p+(0 if i>0 else pi));c.leg[i].location.z=.8+max(0,cs)*.13*w+jy*.95;c.leg[i].rotation_euler=(-s*.5*w+.35*hop,0,i*.16)
    for i in(-1,1):
        h=hands[i];tg=h[0];sw=math.sin(p+(pi if i>0 else 0))*.28*w;c.limb(i,(tg[0]*i,tg[1]-sw,tg[2]+bob+jy),h[1],h[2],h[3] if len(h)>3 else(1,.25,-.35))
R0=((1.22,-.12,.62),'rest',(pi,0,0))
def pose(t):
    wk=tr(t,[(1.35,1.),(1.75,0.)]);d=(1-max(0,min(1,t/1.65)))
    xn=1.62-5.6*tr(t,[(0,1.),(1.7,0.)]) ;xk=-1.62-5.6*tr(t,[(.0,1.),(1.7,0.)])
    hop=max(0,math.sin((t-T0-.0)/.55*pi))**1 if 0<t-T0<.55 else 0;lh=T1+VO['durs'][1]+.15
    # Nourou
    up=tr(t,[(T0-.2,0.),(T0+.15,1.),(T0+1.0,1.),(T0+1.35,0.)]);show=tr(t,[(T0+1.1,0.),(T0+1.5,1.),(T1-.1,1.),(T1+.35,0.)]);shr=tr(t,[(T1+1.3,0.),(T1+1.6,1.),(T1+2.5,1.),(T1+2.8,0.)])
    mix=lambda a,b,u:tuple(p+(q-p)*u for p,q in zip(a,b))
    wv=math.sin(t*9)*.05;g=mix((1.22,-.12,.62),(1.42,-.25,2.05+wv),up);gr=mix(g,(1.62,-.45,1.5+.05*math.sin(t*5)),show);gr=mix(gr,(1.5,-.3,1.3),shr);gl=mix(g,(1.42,-.3,1.3),shr)
    op=up>.45 or show>.45 or shr>.45
    hn={1:(gr,'open' if op else 'rest',mix(mix((pi,0,0),(0,.35,0),max(up,show)),(-.25,.75,0),shr)),-1:(gl,'open' if up>.45 or shr>.45 else 'rest',mix(mix((pi,0,0),(0,-.35,0),up),(-.25,-.75,0),shr))}
    lau=tr(t,[(lh,0.),(lh+.2,1.)]);jl=abs(math.sin(t*13))*.05*lau
    char(N,xn,t,0,wk,tr(t,[(1.2,42.),(1.9,-6.),(T0+1.1,-6.),(T0+1.5,12.),(T1-.1,12.),(T1+.3,-26.),(lh,-26.),(lh+.4,-8.)]),tr(t,[(T0,0.),(T0+1.2,0.),(T0+1.6,5.),(T1,4.),(T1+.4,-4.),(lh,0.)]),hop+jl,hn)
    bl=lambda q:max(0,1-abs(((t+q)%2.7)-.1)/.09) if (t+q)%2.7<.2 else 0
    nt=talk(N,0,T0,t,1,(.1+.75*lau,.55+.2*lau,1))
    N.eyes('happy' if (T0-.1<t<T0+.95 or lau>.5 or t<1.0) else 'open',1-bl(.4),tr(t,[(1.2,(.5,0.)),(T0+1.1,(.6,.5)),(T1,(.2,0.)),(T1+.3,(-.9,.1)),(lh,(-.9,.1)),(lh+.3,(0.,0.))]),(tr(t,[(T0,.03),(T1+1.3,0.),(T1+1.6,.07)]),tr(t,[(T1+.4,0.),(T1+1.3,-.15)])))
    # Kitabou
    kp=tr(t,[(T1-.15,0.),(T1+.25,1.),(lh-.1,1.),(lh+.3,0.)]);bt=math.sin((t-T1)*7.5)*.10
    hk={1:(mix((1.28,-.12,.66),(1.42,-.55,1.55+bt),kp),'open' if kp>.45 else 'rest',mix((pi,0,0),(0,.15+bt*1.5,0),kp)),-1:(mix((1.28,-.12,.66),(1.12,-.42,.98),kp),'rest',mix((pi,0,0),(pi,-.75,0),kp),(1,.5,-.1))}
    char(K,xk,t,1.1,wk,tr(t,[(1.2,40.),(1.9,10.),(T0+.2,10.),(T0+.6,26.),(T1-.2,26.),(T1+.3,22.),(lh,22.),(lh+.4,-4.)]),tr(t,[(T1-.1,0.),(T1+.3,-4.),(T1+1.4,4.),(T1+2.4,-3.),(lh,2.)]),jl,hk)
    talk(K,1,T1,t,.8,(.08+.75*lau,.5+.2*lau,1))
    K.eyes('happy' if lau>.5 else 'open',(1-bl(1.5))*tr(t,[(T1+.5,1.),(T1+.7,.72),(lh,.72)]),tr(t,[(1.2,(.4,0.)),(T0+.4,(.9,.1)),(lh,(.9,.1)),(lh+.3,(0.,0.))]),(tr(t,[(T0+.3,0.),(T0+.7,.05),(T1,.0),(T1+.5,.06)]),tr(t,[(T1,0.),(T1+.4,-.12),(lh,0.)])))
    u=tr(t,[(0,0.),(8.638770833,1.)]);p=V((-.5+.5*u,-12.6+2.3*u,2.15-.1*u));co.location=p;co.rotation_euler=(V((-.02,0,1.95-.03*u))-p).to_track_quat('-Z','Y').to_euler();cam.lens=45
r=S.render;r.engine='CYCLES';r.resolution_x,r.resolution_y=1280,720;c=S.cycles;c.samples=int(os.environ.get('SPP','20'));c.use_denoising=True;c.max_bounces=3;c.diffuse_bounces=2;c.glossy_bounces=2;c.caustics_reflective=c.caustics_refractive=False;c.adaptive_threshold=.05;r.use_persistent_data=True;S.view_settings.view_transform='Standard';S.view_settings.exposure=.32;r.image_settings.file_format='JPEG';r.image_settings.quality=95
if __name__=='__main__':
    if sys.argv[1]=='info':print(END,T0,T1);sys.exit()
    a=sys.argv[2:]
    fr=[round(float(x)*24) for x in a] if sys.argv[1]=='still' else list(range(0,round(END*24)))
    for f in fr:
        o=os.path.abspath(f'fr/{f:04d}.jpg')
        if sys.argv[1]!='still' and os.path.exists(o):continue
        t=time.time();pose(f/24);r.filepath=o;bpy.ops.render.render(write_still=True);print('F',f,round(time.time()-t,1),flush=True)
