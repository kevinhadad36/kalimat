let TL,VO;const FPS=24;
const DEF={x:0,y:950,s:1,turn:0,lean:0,sq:0,duck:0,glow:0,tilt:0,tremble:0,float:0};
function prep(voice){VO=voice;TL=SCRIPT.timeline(voice.durs);
 for(const sc of TL.scenes){sc.act={};for(const k in sc.actors){const a={...DEF,...sc.actors[k]};const tr=sc.act[k]={ride:a.ride,imp:{sq:[],jump:[],run:[]},tr:{}};const T=tr.tr;
   const put=(n,t,T0,v,m)=>{(T[n]||(T[n]=[])).push({t,T:T0,v,m})};
   for(const n in DEF)if(n!='sq')put(n,-1,0,a[n]);put('e',-1,0,a.e||'neutral');put('pose',-1,0,a.pose||'rest');put('look',-1,0,a.look||[0,0]);if(a.run)tr.imp.run.push([sc.t0,sc.beats[0].dur+.1]);
   for(const b of sc.beats){const q=b[k];const tt=b.t;if(!q)continue;const t0=q.t??.3;
     for(const n in q){if(n==='T'||n==='t')continue;if(n==='sq'||n==='jump'||n==='run')tr.imp[n].push([tt,b.dur,q[n]]);else if(n==='x'||n==='y')put(n,tt,b.lin?b.dur:(q.T||.8),q[n],b.lin?'lin':0);else if(n==='s')put(n,tt,q.T||.8,q[n]);else put(n,tt,n==='pose'?.36:n==='e'?.17:n==='turn'?.28:n==='look'?.16:n==='glow'?.9:t0,q[n])}}}
  sc.fxk={};sc.cams=[];for(const b of sc.beats){if(b.fx)for(const n in b.fx)(sc.fxk[n]||(sc.fxk[n]=[])).push({t:b.t,T:b.FT||.5,v:b.fx[n]});if(b.cam||b.to)sc.cams.push(b)}}
 return TL.total}
const lerpV=(a,b,u)=>typeof a==='number'?lerp(a,b,u):a.map((v,i)=>lerp(v,b[i],u));
function trackV(keys,t,map=v=>v,ez=ease){let v=map(keys[0].v);for(let i=1;i<keys.length;i++){const k=keys[i];if(t<k.t)break;const nx=keys[i+1];const te=nx&&nx.t<t?nx.t:t;const u=k.T?clamp((te-k.t)/k.T):1;v=mixAny(v,map(k.v),k.m==='lin'?u:ez(u))}return v}
function mixAny(a,b,u){if(typeof a==='number')return lerp(a,b,u);if(Array.isArray(a))return lerpV(a,b,u);const o={};for(const k in b)o[k]=(k==='hc'||k==='sq'||k==='dz'||k==='tear'||k==='rd'||k==='teeth')?(u>.45?b[k]:a[k]):mixAny(a[k]??0,b[k],u);return o}
const lastK=(keys,t)=>{let r=keys[0];for(const k of keys)if(k.t<=t)r=k;return r};
function fx(sc,n,t){const k=sc.fxk[n];if(!k||t<k[0].t)return 0;return trackV([{t:-1,T:0,v:0},...k],t)}
function fxt(sc,n,t,v){const k=sc.fxk[n];if(!k)return-1;for(const q of k)if((v===undefined||q.v===v)&&t>=q.t)return t-q.t;return-1}
function actorState(sc,k,t){const A=sc.act[k],T=A.tr;const st={};for(const n in DEF)if(n!='sq')st[n]=trackV(T[n],t,v=>v,n==='x'?ease:ease);
 st.ex=trackV(T.e,t,expr);const ek=lastK(T.e,t);st.look=trackV(T.look,t).slice();st.pose=POSE[lastK(T.pose,t).v]||POSE.rest;
 const hv=trackV(T.pose,t,n=>{const p=POSE[n]||POSE.rest;return[...p.l,...p.r]},back);st.hl=[hv[0],hv[1]];st.hr=[hv[2],hv[3]];
 st.sq=0;for(const[t0,,v]of A.imp.sq)if(t>=t0){const u=t-t0;st.sq+=v*Math.exp(-u*5)*Math.cos(u*17)}
 // anticipation/rebond à chaque changement d'expression
 if(ek.t>0){const u=t-ek.t;if(u<.6)st.sq+=.05*Math.exp(-u*7)*Math.cos(u*20)}
 const h=.04,x0=trackV(T.x,t-h),x1=trackV(T.x,t+h),v=(x1-x0)/(2*h)/st.s;st.vx=v;st.run=0;for(const[t0,d]of A.imp.run)if(t>=t0&&t<=t0+d+.05)st.run=1;
 st.walk=clamp(Math.abs(v)/70);st.stride=st.run?46:(SPEC[k].stride||17);const dir=st.turn<0?-1:1;st.phase=dir*st.x/st.s*Math.PI/(2*st.stride);st.walkArms=st.pose===POSE.rest||st.pose===POSE.back;
 const lagT=trackV(T.turn,t-.13);st.lag=clamp((st.turn-lagT)*.9+clamp(v/420,-.6,.6)+Math.sin(st.phase*2)*.12*st.walk,-1.2,1.2);
 st.jy=0;for(const[t0,d]of A.imp.jump)if(t>=t0&&t<t0+d){const u=(t-t0)*1.75+hash(k.charCodeAt(0)),f=u%1;if(t<t0+d-.15){st.jy=-Math.sin(f*Math.PI)*44;st.air=Math.sin(f*Math.PI);if(f<.16||f>.86)st.sq+=.07;else st.sq-=.045}}
 st.breath=Math.sin(t*2.1+k.charCodeAt(0))*1.1;const c=k.charCodeAt(0),cyc=2.4+hash(c)*1.3,n=Math.floor(t/cyc),bt=t-n*cyc-hash(c,n)*1.2;st.blink=bt>0&&bt<.17?1-Math.abs(bt/.085-1):0;if(ek.t>0&&t-ek.t<.13&&st.ex.eo<1.2)st.blink=Math.max(st.blink,1-Math.abs((t-ek.t)/.065-1));if(st.ex.eo>1.25)st.blink*=.2;
 st.look[0]+=(hash(c,Math.floor(t*1.1))-.5)*.14;
 st.talk=0;st.wide=.5;for(const l of TL.lines)if(l.who.includes(k)&&t>=l.t-.04&&t<l.t+l.d+.05){st.talking=1;const m=VO.mouth[l.i],p=(t-l.t)*24+.6,i=Math.max(0,Math.floor(p)),f=clamp(p-i),a=m[i]||[0,.5],b=m[i+1]||[0,.5];st.talk=lerp(a[0],b[0],f)*.74;st.wide=lerp(a[1],b[1],f);st.lean+=Math.sin((t-l.t)*3.6)*.022}
 st.tilt+=Math.sin(t*.9+c)*.018+st.lag*.05+(st.talking?Math.sin((t-l0(t,k))*4.3)*.045:0);if(st.ex.hc>.5&&!st.talking){st.dy=-Math.abs(Math.sin(t*13))*3;st.tilt-=.05}
 return st}
const l0=(t,k)=>{for(const l of TL.lines)if(l.who.includes(k)&&t>=l.t-.05&&t<l.t+l.d+.06)return l.t;return t};
function camAt(sc,t){let c=[720,540,1];for(let i=0;i<sc.cams.length;i++){const b=sc.cams[i];if(t<b.t)break;const nx=sc.cams[i+1],te=nx&&nx.t<=t?nx.t:t,u=te-b.t;if(b.cam){const T=b.to?0:(b.ct||0);c=T?lerpV(c,b.cam,eio(u/T)):b.cam.slice()}
  if(b.to)c=lerpV(c,b.to,b.lin?clamp(u/b.dur):ease(u/(b.ct||b.dur)));else c[2]*=1+.006*Math.min(u,6)}
 const s=fxt(sc,'shake',t);if(s>=0&&s<.8){const a=16*Math.exp(-s*5);c[0]+=Math.sin(s*71)*a;c[1]+=Math.cos(s*83)*a}return c}
function par(g,c,p){const z=p<=1?1+(c[2]-1)*(.35+.65*p):c[2]*(1+(c[2]-1)*.25);g.translate(W/2,H/2);g.scale(z,z);g.translate(-(720+(c[0]-720)*p),-(540+(c[1]-540)*p))}
const within=(g,c,p,f)=>{g.save();par(g,c,p);f(g);g.restore()};
function drawLayer(g,L,c,t,rise){const go=(ox)=>g.drawImage(L.c,L.x+ox+(L.drift?((t*L.drift)%400)-200:0),L.y+(L.rise||0)*rise*620,L.c.w,L.c.h);g.save();par(g,c,L.p);if(L.rep){const X=720+(c[0]-720)*L.p,n=Math.floor((X-900-L.x)/L.c.w);for(let i=n;i<=n+2;i++){const x=L.x+i*L.c.w;if(x<X+1000&&x+L.c.w>X-1000)go(i*L.c.w)}}else go(0);g.restore()}
function beam(g,x,y,a,len,w0,w1,al,c='#fff0b0'){g.save();g.globalCompositeOperation='screen';g.translate(x,y);g.rotate(a);const h=hex(c),q=g.createLinearGradient(0,0,len,0);q.addColorStop(0,rgb(h,al));q.addColorStop(.5,rgb(h,al*.45));q.addColorStop(1,rgb(h,0));g.fillStyle=q;g.globalAlpha=.24;for(const k of[1.12,1.02,.92,.82,.7,.56,.4]){g.beginPath();g.moveTo(0,-w0*k);g.lineTo(len,-w1*k);g.lineTo(len,w1*k);g.lineTo(0,w0*k);g.fill()}g.restore()}
function spark(g,x,y,s,a=1,c='#fff6cf'){g.save();g.translate(x,y);g.globalAlpha=a;g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.16:s,q=i*Math.PI/4;g.lineTo(Math.cos(q)*r,Math.sin(q)*r)}g.fill();g.restore();glowAt(g,x,y,s*1.6,'#ffe9a8',a*.55)}
// accessoires tenus en main
const star5=(g,x,y,r,a)=>{g.beginPath();for(let i=0;i<10;i++){const q=a+i*Math.PI/5-Math.PI/2,R=i%2?r*.5:r;g.lineTo(x+Math.cos(q)*R,y+Math.sin(q)*R)}g.closePath()};
function txt(g,s,x,y,sz,fill,o={}){if(!o.font||o.font==='Luckiest')s=s.toUpperCase();g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(o.sc??1,o.sc??1);g.font=`${sz}px ${o.font||'Luckiest'}`;g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';if(o.out!==0){g.strokeStyle=o.sh||'#1c1038';g.lineWidth=sz*.3;g.strokeText(s,sz*.05,sz*.09);g.strokeStyle=o.ink||'#2a1548';g.lineWidth=sz*.22;g.strokeText(s,0,0);g.strokeStyle='#fff6df';g.lineWidth=sz*.1;g.strokeText(s,0,0)}
 if(Array.isArray(fill)){const q=g.createLinearGradient(0,-sz*.5,0,sz*.5);q.addColorStop(0,fill[0]);q.addColorStop(1,fill[1]);fill=q}g.fillStyle=fill;g.fillText(s,0,0);g.restore()}
let GRAIN;function post(g,f){if(!GRAIN){GRAIN=[];for(let k=0;k<5;k++){const c=document.createElement('canvas');c.width=720;c.height=540;const q=c.getContext('2d'),d=q.createImageData(720,540),r=rng(k+1);for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=17}q.putImageData(d,0,0);GRAIN.push(c)}const v=document.createElement('canvas');v.width=W;v.height=H;const q=v.getContext('2d'),e=q.createRadialGradient(720,540,560,720,540,960);e.addColorStop(0,'rgba(30,10,30,0)');e.addColorStop(1,'rgba(24,8,30,.38)');q.fillStyle=e;q.fillRect(0,0,W,H);GRAIN.v=v}
 g.drawImage(GRAIN.v,0,0);const k=Math.floor(f/2);g.save();if(k%2)g.scale(-1,1),g.translate(-W,0);g.drawImage(GRAIN[k%5],0,0,W,H);g.restore();if(hash(k,3)<.05){g.fillStyle='rgba(20,10,20,.5)';g.beginPath();g.ellipse(hash(k)*W,hash(k,8)*H,2+hash(k,4)*3,1.5,hash(k)*3,0,7);g.fill()}}
