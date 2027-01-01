// ── Encre, cellulo, math
const W=1440,H=1080;let NOW=0;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ease=t=>{t=clamp(t);return t*t*(3-2*t)},eio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const back=t=>{t=clamp(t);const c=1.35;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=(a,b=0)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const hex=h=>{if(Array.isArray(h))return h;h=h.slice(1);if(h.length==3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return[0,1,2].map(i=>lerp(a[i],b[i],t))};
// palette "de nuit" : chaque couleur de cellulo est multipliée par l'ambiance
let AMB=[1,1,1],AMBK='',memo={};
function ambient(a){const k=a.map(x=>x.toFixed(2)).join();if(k!==AMBK){AMB=a;AMBK=k;memo={}}}
function C(h){return memo[h]||(memo[h]=rgb(hex(h).map((v,i)=>clamp(v*AMB[i],0,255))))}
const INK='#2b1712';
let SEED=0;
function spline(g,p,closed=true){const n=p.length,at=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];
  const q=Math.floor(NOW*8);const J=i=>{const m=closed?(i+n)%n:clamp(i,0,n-1);const a=at(i);return[a[0]+(hash(m+SEED,q)-.5)*1.1,a[1]+(hash(m+SEED+50,q)-.5)*1.1,a[2]]};
  const P=[];for(let i=-1;i<=n+1;i++)P.push(J(i));
  g.moveTo(P[1][0],P[1][1]);const N=closed?n:n-1;
  for(let i=1;i<=N;i++){const a=P[i-1],b=P[i],c=P[i+1],d=P[i+2]||c;const kb=b[2]?0:1/6,kc=c[2]?0:1/6; // p[2]=1 → angle vif
    g.bezierCurveTo(b[0]+(c[0]-a[0])*kb,b[1]+(c[1]-a[1])*kb,c[0]-(d[0]-b[0])*kc,c[1]-(d[1]-b[1])*kc,c[0],c[1])}
  if(closed)g.closePath()}
let LW=4.2,LIGHT=[-1,-1],RIM=null;
const dark=h=>{const c=hex(h);return'#'+[c[0]*.70,c[1]*.62,c[2]*.72].map(v=>(v|0).toString(16).padStart(2,'0')).join('')};
// forme encrée avec ombre propre à bord net (cel shading peint)
function shape(g,p,fill,o={}){SEED+=17;g.beginPath();spline(g,p);g.fillStyle=C(fill);g.fill();
  if(o.sh!==0){const d=o.sh||9;g.save();g.clip();
    g.beginPath();g.rect(-4000,-4000,9000,9000);spline(g,p.map(q=>[q[0]+LIGHT[0]*d,q[1]+LIGHT[1]*d,q[2]]));g.fillStyle=C(o.shc||dark(fill));g.fill('evenodd');
    if(RIM&&o.rim!==0){const r=o.rim||3.2;g.beginPath();g.rect(-4000,-4000,9000,9000);spline(g,p.map(q=>[q[0]-LIGHT[0]*r,q[1]-LIGHT[1]*r*.6,q[2]]));g.fillStyle=RIM;g.fill('evenodd')}
    if(o.in)o.in(g);g.restore()}
  else if(o.in){g.save();g.clip();o.in(g);g.restore()}
  if(o.ink!==0){g.beginPath();spline(g,p);g.strokeStyle=C(INK);g.lineWidth=o.lw||LW;g.lineJoin='round';g.stroke();g.save();g.translate(.9,1.2);g.lineWidth=(o.lw||LW)*.62;g.stroke();g.restore()}}
const ell=(x,y,rx,ry,a=0,n=8)=>Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,u=Math.cos(t)*rx,v=Math.sin(t)*ry;return[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)]});
// trait d'encre à plein et délié
function line(g,p,w=LW,col=INK,taper=1){SEED+=17;const m=12,pts=[];const n=p.length-1;
  for(let i=0;i<=m*n;i++){const u=i/m,k=Math.min(n-1,Math.floor(u)),f=u-k,a=p[Math.max(0,k-1)],b=p[k],c=p[k+1],d=p[Math.min(n,k+2)];
    pts.push([0,1].map(j=>.5*((2*b[j])+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-d[j])*f*f+(3*b[j]-a[j]-3*c[j]+d[j])*f*f*f)))}
  const L=[],R=[];pts.forEach((q,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;
    const u=i/(pts.length-1),ww=w/2*(taper?.35+.75*Math.sin(Math.PI*clamp(u*.92+.04)):1);L.push([q[0]-dy/l*ww,q[1]+dx/l*ww]);R.unshift([q[0]+dy/l*ww,q[1]-dx/l*ww])});
  g.beginPath();[...L,...R].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=C(col);g.fill()}
// membre souple : tube encré le long d'une courbe
function tube(g,p,w,fill,o={}){const path=()=>{g.beginPath();g.moveTo(...p[0]);if(p.length==3){g.quadraticCurveTo(p[1][0]*1.0,p[1][1],...p[2])}else for(let i=1;i<p.length;i++)g.lineTo(...p[i])};
  g.lineCap=o.cap||'round';g.lineJoin='round';path();g.strokeStyle=C(INK);g.lineWidth=w+LW*1.9;g.stroke();path();g.strokeStyle=C(dark(fill));g.lineWidth=w;g.stroke();
  g.save();g.translate(LIGHT[0]*w*.13,LIGHT[1]*w*.13);path();g.strokeStyle=C(fill);g.lineWidth=w*.74;g.stroke();g.restore();g.lineCap='butt'}
// coude/genou par cinématique inverse
function ik(a,b,l1,l2,dir){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const m=(l1+l2)*.995;let B=b;if(d>m){B=[a[0]+dx/d*m,a[1]+dy/d*m];dx=B[0]-a[0];dy=B[1]-a[1];d=m}
  const k=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-k*k));const mx=a[0]+dx/d*k-dy/d*h*dir,my=a[1]+dy/d*k+dx/d*h*dir;return[a,[mx,my],B]}
