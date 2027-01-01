// ── Expressions : eo ouverture œil, lo paupière basse, by/ba sourcil hauteur/angle(+colère), sm sourire, mo bouche, ps pupille, bl joues, as asymétrie
const EX={
 neutral:{sm:.3},joy:{lo:.22,by:.35,ba:-.12,sm:1,mo:.32,bl:.7,ps:1.1},laugh:{hc:1,by:.5,ba:-.1,sm:1,mo:.85,bl:.9},
 fear:{eo:1.28,ps:.42,by:.75,ba:-.85,sm:-.75,mo:.28,wv:1},scream:{eo:1.4,ps:.3,by:1.1,ba:-.7,sm:-.35,mo:1.25,wv:1},surprise:{eo:1.32,ps:.72,by:1.05,sm:0,mo:.55,rd:1},
 sad:{eo:.72,by:.15,ba:-1,sm:-.75,ps:1.15},cry:{eo:.62,lo:.2,by:.2,ba:-1.1,sm:-.95,mo:.22,wv:1,ps:1.2,tear:1},angry:{eo:.78,lo:.12,by:-.35,ba:1,sm:-.45,ps:.8},
 determined:{eo:.84,by:-.25,ba:.8,sm:.25,ps:.95},annoyed:{eo:.52,by:-.15,ba:.25,sm:-.55,as:.35},smug:{eo:.6,lo:.18,by:.2,ba:.1,sm:.75,as:.7},
 worry:{eo:1.06,ps:.8,by:.45,ba:-.75,sm:-.45},tender:{eo:.86,lo:.2,by:.3,ba:-.4,sm:.65,bl:.75,ps:1.2},dizzy:{eo:1.15,by:.4,ba:-.3,sm:-.3,mo:.3,wv:1,dz:1},
 strain:{sq:1,by:-.35,ba:1,sm:-.5,mo:.45,teeth:1,bl:.8},sleepy:{eo:.36,by:.2,ba:-.7,sm:-.25}};
const E0={eo:1,lo:0,by:0,ba:0,sm:0,mo:0,ps:1,bl:0,as:0,hc:0,wv:0,rd:0,tear:0,dz:0,teeth:0,sq:0};
const expr=n=>({...E0,...(EX[n]||{})});
const SPEC={
 M:{R:60,neck:-162,hip:-62,sh:-138,shw:30,hw:20,arm:[40,40],armw:15,legw:19,leg:[32,34],foot:23,skin:'#e8752c',sleeve:'#f6c02f',glove:'#4b2a22',shoe:'#c43a35'},
 B:{R:74,neck:-232,hip:-58,sh:-196,shw:58,hw:36,arm:[56,54],armw:31,legw:36,leg:[34,34],foot:32,skin:'#9a6238',sleeve:'#33598f',glove:'#9a6238',shoe:'#5c3a28'},
 G:{R:52,neck:-104,hip:-44,sh:-88,shw:26,hw:17,arm:[30,30],armw:11,legw:14,leg:[26,28],foot:25,skin:'#72b548',sleeve:'#f3ead4',glove:'#72b548',shoe:'#72b548'}};
// poses : mains [x,y] en unités de longueur de bras depuis l'épaule, x>0 = vers l'extérieur ; f='avant' suit la direction du regard
const POSE={rest:{l:[.18,.93],r:[.18,.93]},back:{l:[-.3,.72],r:[-.3,.72],bh:1},hips:{l:[.12,.6],r:[.12,.6],hl:'fist',hr:'fist',el:1},
 point:{l:[.2,.85],r:[1,-.12],F:1,hr:'point'},pointUp:{l:[.2,.85],r:[.7,-.85],F:1,hr:'point'},lecture:{l:[.12,.6],r:[.55,-.45],F:1,hr:'point',hl:'fist',osc:.12},
 fist:{l:[.12,.6],r:[.55,-.42],F:1,hr:'fist',hl:'fist',osc:.08},cheer:{l:[.6,-.85],r:[.6,-.85],hl:'open',hr:'open',osc:.12},handsUp:{l:[.75,-.65],r:[.75,-.65],hl:'open',hr:'open',osc:.08},
 scared:{l:[-.42,-.12],r:[-.42,-.12],hl:'fist',hr:'fist'},gasp:{l:[-.35,-.2],r:[.3,.5],hl:'open',hr:'open'},shrug:{l:[.75,.12],r:[.75,.12],hl:'open',hr:'open'},
 chin:{l:[-.35,.5],r:[-.42,-.12],F:1,hr:'fist'},wave:{l:[.18,.9],r:[.65,-.85],hr:'open',osc:.3},waveL:{r:[.18,.9],l:[.65,-.75],hl:'open',osc:.3},belly:{l:[-.42,.55],r:[-.42,.55],hl:'open',hr:'open'},
 heart:{l:[.15,.85],r:[-.45,.22],F:1,hr:'open'},offer:{l:[.18,.9],r:[.95,.2],F:1,hr:'open'},offerUp:{l:[.7,-.3],r:[.8,-.55],hl:'open',hr:'open'},present:{l:[.12,.6],r:[.85,-.3],F:1,hr:'open',osc:.05},
 hold:{l:[-.1,.45],r:[.35,.3],hr:'fist',hl:'fist'},work:{l:[-.25,.45],r:[-.25,.45],hl:'fist',hr:'fist',osc:.13},plate:{l:[.3,-.75],r:[.3,-.75],hl:'open',hr:'open',osc:.05},
 fidget:{l:[-.45,.4],r:[-.45,.42],hl:'fist',hr:'fist',osc:.05},lantern:{l:[.15,.85],r:[.8,-.05],F:1,hr:'fist'},brioche:{l:[.2,.6],r:[.92,.2],F:1,hr:'open'},eat:{l:[-.3,0],r:[-.3,0]},
 push:{l:[1,-.1],r:[1,-.22],P:1,hl:'open',hr:'open'},run:{run:1,l:[.2,.6],r:[.2,.6],hl:'fist',hr:'fist'},hug:{l:[.9,-.1],r:[.9,-.3],P:1,hl:'open',hr:'open'},dangle:{l:[.3,.95],r:[.3,.95],osc:.05}};

function hand(g,x,y,a,r,type,col,side){g.save();g.translate(x,y);g.rotate(a);const f=type==='open'?[[-.75,1.0],[-.28,1.45],[.25,1.45],[.72,1.05]]:type==='point'?[[0,1.95]]:type==='fist'?[]:[[-.45,.95],[0,1.15],[.45,.98]];
  const th=type==='open'?[1.15*side,.1]:type==='fist'?[.5*side,-.2]:[.9*side,.35];
  const all=()=>{g.beginPath();g.arc(0,.3*r,r*.86,0,7);g.fill();g.stroke();g.lineWidth=g._w;for(const q of[...f,th]){g.beginPath();g.moveTo(q[0]*r*.4,.4*r);g.lineTo(q[0]*r,q[1]*r);g.stroke()}};
  g.lineCap='round';g.fillStyle=g.strokeStyle=C(INK);g.lineWidth=LW*1.9;g._w=r*.58+LW*1.9;all();g.fillStyle=g.strokeStyle=C(col);g.lineWidth=.1;g._w=r*.58;all();
  g.strokeStyle=C(INK);g.lineWidth=LW*.45;if(type==='open'||!type||type==='rest')for(const q of f.slice(0,-1)){g.beginPath();g.moveTo((q[0]+.23)*r,.75*r);g.lineTo((q[0]+.25)*r,1.12*r);g.stroke()}
  if(type==='fist'||type==='point'){for(const k of[-.3,.1,.5]){g.beginPath();g.arc(k*r,.75*r,r*.22,3.4,6);g.stroke()}}
  g.restore()}

function eye(g,x,y,rx,ry,st,i,o){const e=st.ex,op=e.eo*(1-st.blink);const sk=o.skin;
  if(e.sq>.5){line(g,[[x-rx*i,y-ry*.55],[x+rx*.55*i,y],[x-rx*i,y+ry*.45]],LW*1.35);return}
  if(e.hc>.5){line(g,[[x-rx*1.1,y+ry*.25],[x-rx*.5,y-ry*.4],[x+rx*.5,y-ry*.4],[x+rx*1.1,y+ry*.25]],LW*1.7);return}
  if(op<.12){line(g,[[x-rx*1.1,y+ry*.1],[x-rx*.4,y+ry*.42],[x+rx*.4,y+ry*.42],[x+rx*1.1,y+ry*.1]],LW*1.6);return}
  const big=op>1?1+(op-1)*.55:1;const X=rx*big,Y=ry*big;const top=op>=1?-1:lerp(1,-1,op);const tl=clamp(-e.ba,-1,1)*.28; 
  g.save();g.beginPath();g.ellipse(x,y,X,Y,0,0,7);g.fillStyle=C('#fffaf0');g.fill();g.clip();
  g.fillStyle=C('#cdd3e4');g.beginPath();g.rect(x-X,y-Y,X*2,Y*2);g.ellipse(x,y+Y*.28,X*1.05,Y*1.02,0,0,7);g.fill('evenodd');
  const px=x+st.look[0]*X*.42+st.turn*X*.12,py=y+st.look[1]*Y*.4+Y*.06,ir=Math.min(X*.74,Y*.6)*lerp(1,e.ps,.55);
  if(e.dz>.5){g.strokeStyle=C(INK);g.lineWidth=LW*.8;g.beginPath();for(let k=0;k<44;k++){const a=k*.42+NOW*7*i,r=k/44*X*.85;k?g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):g.moveTo(x,y)}g.stroke()}
  else{g.fillStyle=C(o.iris);g.beginPath();g.ellipse(px,py,ir*.92,ir*1.12,0,0,7);g.fill();g.fillStyle=C(dark(o.iris));g.beginPath();g.ellipse(px,py-ir*.35,ir*.92,ir*.8,0,0,7);g.fill();
    g.strokeStyle=C(INK);g.lineWidth=LW*.55;g.beginPath();g.ellipse(px,py,ir*.92,ir*1.12,0,0,7);g.stroke();
    g.fillStyle=C(INK);g.beginPath();g.ellipse(px,py,ir*.56*e.ps**.5,ir*.72*e.ps**.5,0,0,7);g.fill();
    g.fillStyle='#fff';const q=e.tear?Math.sin(NOW*14)*.6:0;g.beginPath();g.ellipse(px-ir*.32+q,py-ir*.44,ir*.32,ir*.38,0,0,7);g.fill();g.beginPath();g.arc(px+ir*.36-q,py+ir*.5,ir*.15,0,7);g.fill()}
  const lid=(yy,s)=>{const t=tl*Y*i*-1;g.beginPath();g.moveTo(x-X*1.2,y+s*Y*1.4);g.lineTo(x-X*1.2,yy-t);g.quadraticCurveTo(x,yy+(s<0?-Y*.22:-Y*.34),x+X*1.2,yy+t);g.lineTo(x+X*1.2,y+s*Y*1.4);g.closePath();g.fillStyle=C(dark(sk));g.fill();g.strokeStyle=C(INK);g.lineWidth=LW*(s<0?1.7:.7);g.stroke()};
  if(top>-1)lid(y+top*Y*.92,-1);if(e.lo>.03)lid(y+Y*(1-e.lo*1.1),1);g.restore();
  g.beginPath();g.ellipse(x,y,X,Y,0,0,7);g.strokeStyle=C(INK);g.lineWidth=LW*.75;g.stroke();
  if(top<=-.8){g.beginPath();g.ellipse(x,y,X,Y,0,Math.PI*1.08,Math.PI*1.92);g.lineWidth=LW*1.7;g.stroke()}
  if(o.lash){for(const k of[0,1])line(g,[[x+i*X*(.72+k*.2),y-Y*(.72-k*.3)],[x+i*X*(1.12+k*.16),y-Y*(1.05-k*.36)]],LW*1.2)}}
function brow(g,x,y,w,st,i,col,th){const e=st.ex,h=e.by*w*.62+(i*Math.sign(st.turn||1)>0?e.as*w*.5:0),a=clamp(e.ba,-1.2,1.2)*w*.42;
  const p=[[x-i*w*.62,y-h+a],[x-i*w*.05,y-h-w*.2],[x+i*w*.66,y-h-a*.55+w*.06]];line(g,p,th+LW*1.1);line(g,p,th-1,col)}
function mouth(g,x,y,w,st,o={}){const e=st.ex,sp=st.talk,m=Math.max(e.mo*(st.talking?.35:1),sp),wd=st.wide;const rd=st.talking?1-wd:e.rd;
  const hw=w*lerp(1,.6,rd*clamp(m*2))*(1+.12*e.sm+(st.talking?(wd-.5)*.2:0)),c=-e.sm*w*.34,sk=e.as*w*.16;const wv=e.wv*Math.sin(NOW*22)*w*.04;
  const L=[x-hw,y+c+sk],Rr=[x+hw,y+c-sk];
  if(m<.09){const d=e.sm*w*.36;line(g,[L,[x-hw*.5,y+d*.35+wv],[x+hw*.5,y+d*.35-wv],Rr],LW*1.15);if(e.sm>.3){line(g,[[L[0]-4,L[1]-4],[L[0]-3,L[1]+4]],LW*.8);line(g,[[Rr[0]+4,Rr[1]-4],[Rr[0]+3,Rr[1]+4]],LW*.8)}return}
  const h=m*w*(o.h||.95),u=y+(e.sm>0?e.sm*w*.16:-w*.1)-(rd*h*.25);
  const P=[[...L,rd<.5?1:0],[x-hw*.5,u+wv*1.5],[x+hw*.5,u-wv*1.5],[...Rr,rd<.5?1:0],[x+hw*.62,y+h*.75+c*.3],[x,y+h+c*.1],[x-hw*.62,y+h*.75+c*.3]];
  shape(g,P,'#5d1620',{sh:0,lw:LW*.95,in:g=>{g.fillStyle=C('#e0626a');g.beginPath();g.ellipse(x+st.turn*3,y+h*1.02,hw*.62,h*.5,0,0,7);g.fill();
    if(e.teeth>.5){g.fillStyle=C('#fffaf0');g.fillRect(x-w*2,u-w,w*4,w*4);g.strokeStyle=C(INK);g.lineWidth=2;g.beginPath();g.moveTo(x-w*2,y+h*.4);g.lineTo(x+w*2,y+h*.4);for(const k of[-.6,-.2,.2,.6]){g.moveTo(x+k*hw,y-w);g.lineTo(x+k*hw,y+w*2)}g.stroke()}
    else if(m>.22&&!o.noteeth){g.fillStyle=C('#fffaf0');g.beginPath();g.ellipse(x,u-h*.02,hw*.72,h*.2+2,0,0,7);g.fill()}}})}
function blush(g,x,y,r,a){if(a<.05)return;g.save();g.globalAlpha=a*.55;g.fillStyle=C('#f0605a');g.beginPath();g.ellipse(x,y,r,r*.6,0,0,7);g.fill();g.restore()}
function tears(g,x,y,i,st){if(!st.ex.tear)return;for(let k=0;k<2;k++){const u=(NOW*.75+k*.5+(i>0?.2:0))%1,yy=y+u*u*46,a=u>.85?(1-u)/.15:1;g.save();g.globalAlpha=a;shape(g,[[x+i*u*6,yy-9,1],[x+i*u*6+6,yy+3],[x+i*u*6,yy+8],[x+i*u*6-6,yy+3]],'#9fdcff',{sh:0,lw:2});g.restore()}}

const HEAD={
 M(g,st){const R=60,T=st.turn,b=st.back,lag=st.lag;
  const ear=i=>{const w=1-.22*T*i,a=i*(.1+lag*.18)-(st.ex.sm<-.3?i*-.35:0);g.save();g.translate(i*R*.58-T*7,-R*.62);g.rotate(a);const s=i*w;
   shape(g,[[-.42*R*s,.12*R],[-.1*R*s,-.62*R],[.3*R*s,-1.12*R,1],[.46*R*s,-.4*R],[.42*R*s,.3*R]],'#e8752c');
   if(!b)shape(g,[[-.2*R*s,.05*R],[-.0*R*s,-.5*R],[.24*R*s,-.86*R,1],[.3*R*s,-.35*R],[.26*R*s,.15*R]],'#fbe3c4',{sh:5,ink:0});shape(g,[[.06*R*s,-.86*R],[.3*R*s,-1.12*R,1],[.42*R*s,-.68*R],[.24*R*s,-.74*R]],'#4b2a22',{sh:0,lw:2.5});g.restore()};
  ear(-1);ear(1);
  const sL=1+.1*T,sR=1-.1*T;
  const H=[[0,-.9*R],[.6*R*sR,-.74*R],[.96*R*sR,-.12*R],[1.2*R*sR,.36*R,1],[.84*R*sR,.5*R],[.42*R,.8*R],[0,.9*R],[-.42*R,.8*R],[-.84*R*sL,.5*R],[-1.2*R*sL,.36*R,1],[-.96*R*sL,-.12*R],[-.6*R*sL,-.74*R]];
  if(b){shape(g,H,'#e8752c');return}
  shape(g,H,'#e8752c',{sh:11,in:g=>{const m=[[T*R*.42,.02*R],[R*(.55+T*.3),.1*R],[1.25*R,.2*R],[1.2*R,1.2*R],[-1.2*R,1.2*R],[-1.25*R,.2*R],[R*(-.55+T*.3),.1*R]];g.beginPath();spline(g,m);g.fillStyle=C('#fdeedb');g.fill();
    g.save();g.clip();g.beginPath();g.rect(-200,-200,400,400);spline(g,H.map(q=>[q[0]-10,q[1]-11,q[2]]));g.fillStyle=C('#e2b99c');g.fill('evenodd');g.restore()}});
  shape(g,[[-.32*R+T*8,-.78*R],[-.38*R+T*12,-1.12*R,1],[-.08*R+T*10,-.98*R],[.06*R+T*14+lag*8,-1.34*R,1],[.2*R+T*8,-.96*R],[.44*R+T*8,-1.06*R,1],[.3*R+T*8,-.72*R],[.02*R+T*12,-.58*R,1]],'#c9551c',{sh:4,lw:3.2});
  const fx=T*R*.34,ey=-.1*R;for(const i of[-1,1]){const n=1-.26*Math.max(0,T*i);blush(g,fx+i*R*.66*n,R*.34,13,st.ex.bl)}
  for(const i of[-1,1]){const n=1-.26*Math.max(0,T*i);const x=fx+i*R*.4*n;eye(g,x,ey,R*.235*n,R*.32,st,i,{skin:'#e8752c',iris:'#3f9b5b',lash:1});brow(g,x,ey-R*.5,R*.34*n,st,i,'#a03f14',6);tears(g,x+i*10,ey+R*.3,i,st)}
  const nx=T*R*.52,ny=R*.3;mouth(g,T*R*.44,ny+R*.24,R*.3,st);
  shape(g,[[nx-9,ny-6],[nx,ny-9],[nx+9,ny-6],[nx+5,ny+3],[nx,ny+7],[nx-5,ny+3]],'#3a201d',{sh:0,lw:2.4});g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(nx-2.5,ny-5,3,1.7,0,0,7);g.fill()},
 B(g,st){const R=74,T=st.turn,b=st.back;
  for(const i of[-1,1]){const x=i*R*.8-T*9;shape(g,ell(x,-R*.62,R*.32*(1-.18*T*i),R*.33),'#9a6238',{sh:6});if(!b)shape(g,ell(x+T*3,-R*.58,R*.17,R*.19),'#d9a06c',{sh:4,ink:0})}
  const H=[[0,-.98*R],[.62*R,-.8*R],[.98*R,-.18*R],[1.04*R,.34*R],[.68*R,.82*R],[0,.98*R],[-.68*R,.82*R],[-1.04*R,.34*R],[-.98*R,-.18*R],[-.62*R,-.8*R]];shape(g,H,'#9a6238',{sh:13});
  const hat=()=>{const l=st.lag*10;shape(g,[[-.86*R+T*5,-.5*R],[-.8*R+T*5,-1.0*R],[-.3*R+T*3,-1.36*R],[.32*R+T*3-l*.4,-1.38*R],[.82*R+T*5,-1.0*R],[.86*R+T*5,-.5*R],[.4*R+T*9,-.66*R],[-.4*R+T*9,-.66*R]],'#cf3a30',{sh:9,in:g=>{g.strokeStyle=C('#a52822');g.lineWidth=2.6;for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*R*.27+T*6,-.5*R);g.quadraticCurveTo(k*R*.25+T*5,-R,k*R*.1+T*3,-1.36*R);g.stroke()}}});
   shape(g,[[-.9*R+T*5,-.42*R],[-.92*R+T*5,-.68*R],[-.4*R+T*10,-.84*R],[.4*R+T*10,-.84*R],[.92*R+T*5,-.68*R],[.9*R+T*5,-.42*R],[.4*R+T*10,-.57*R],[-.4*R+T*10,-.57*R]],'#e9564a',{sh:5});shape(g,ell(T*3-l,-1.44*R,R*.2,R*.19),'#fff1da',{sh:6})};
  if(b){hat();return}
  const fx=T*R*.34,ey=-.16*R;const mx=T*R*.46,my=R*.36;
  for(const i of[-1,1]){const n=1-.24*Math.max(0,T*i);blush(g,fx+i*R*.74*n,R*.28,15,st.ex.bl)}
  shape(g,ell(mx,my,R*.5,R*.37),'#e7bd8b',{sh:8,lw:3.4});
  for(const i of[-1,1]){const n=1-.24*Math.max(0,T*i);const x=fx+i*R*.36*n;eye(g,x,ey,R*.185*n,R*.25,st,i,{skin:'#9a6238',iris:'#7a4a22'});brow(g,x,ey-R*.36,R*.3*n,st,i,'#5b3318',9);tears(g,x+i*10,ey+R*.25,i,st)}
  hat();mouth(g,mx+T*3,my+R*.1,R*.27,st);const nx=mx+T*7,ny=my-R*.2;shape(g,[[nx-15,ny-6],[nx,ny-11],[nx+15,ny-6],[nx+9,ny+6],[nx,ny+10],[nx-9,ny+6]],'#352019',{sh:0,lw:2.6});g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(nx-4,ny-6,5,2.4,0,0,7);g.fill()},
 G(g,st){const R=52,T=st.turn,b=st.back,fx=T*R*.3;
  const H=[[0,-.62*R],[.5*R,-.66*R],[1.02*R,-.2*R],[1.22*R,.28*R],[.8*R,.72*R],[0,.86*R],[-.8*R,.72*R],[-1.22*R,.28*R],[-1.02*R,-.2*R],[-.5*R,-.66*R]];
  const bump=i=>{const n=1-.2*Math.max(0,T*i),x=fx*.7+i*R*.52*n;shape(g,ell(x,-.72*R,R*.44*n,R*.46),st.soot?'#57513f':'#72b548',{sh:6});return[x,n]};
  const es=[-1,1].map(bump);const sk=st.soot?'#57513f':'#72b548';
  shape(g,H,sk,{sh:10,in:g=>{if(b)return;g.fillStyle=C(st.soot?'#6e6752':'#d8e7a0');g.beginPath();g.ellipse(T*R*.35,R*.98,R*1.05,R*.52,0,0,7);g.fill();if(!st.soot){g.fillStyle=C('#5a9a38');for(const q of[[-.8,.02,5],[-.68,-.18,3.4],[.86,.0,4],[.74,-.2,3]]){g.beginPath();g.arc(q[0]*R+T*4,q[1]*R,q[2],0,7);g.fill()}}}});
  // on recouvre la jonction bosses/crâne
  g.fillStyle=C(sk);for(const[x,n]of es){g.beginPath();g.ellipse(x,-.52*R,R*.38*n,R*.2,0,0,7);g.fill()}
  // lunettes d'inventeur
  g.strokeStyle=C(INK);if(b){tube(g,[[-R,-.35*R],[R,-.35*R]],7,'#6b4630');return}
  es.forEach(([x,n],k)=>{const i=k?1:-1;eye(g,x+T*5,-.76*R,R*.32*n,R*.35,st,i,{skin:sk,iris:'#d98a1f'});tears(g,x+i*8,-.4*R,i,st)});
  for(const i of[-1,1])blush(g,fx+i*R*.8,R*.16,9,st.ex.bl);
  g.fillStyle=C('#3f6e27');for(const i of[-1,1]){g.beginPath();g.ellipse(T*R*.5+i*5,-R*.12,2.2,3,0,0,7);g.fill()}
  mouth(g,T*R*.34,R*.27,R*.52,st,{h:.62,noteeth:1});
  // haut-de-forme d'inventeur
  g.save();g.translate(T*2-st.lag*6,-1.2*R-Math.max(0,st.ex.by)*7);g.rotate(-.1+T*.06-st.lag*.12);g.scale(.64,.64);shape(g,[[-.42*R,.02*R,1],[-.46*R,-.85*R,1],[0,-.93*R],[.5*R,-.85*R,1],[.42*R,.02*R,1],[0,.1*R]],'#6b3a63',{sh:8,in:g=>{g.fillStyle=C('#d9a531');g.fillRect(-R,-.28*R,2*R,.2*R)}});shape(g,[[-.82*R,0],[0,-.1*R],[.82*R,0],[.72*R,.14*R],[0,.17*R],[-.72*R,.14*R]],'#6b3a63',{sh:4});
  for(const i of[-1,1]){shape(g,ell(i*.23*R+T*6,-.2*R,.21*R,.2*R),'#c98d2b',{sh:3,lw:3});shape(g,ell(i*.23*R+T*6,-.2*R,.13*R,.12*R),'#a7e0ea',{sh:4,lw:2,shc:'#5fa9c2'})}g.restore();
  es.forEach(([x,n],k)=>brow(g,x+T*5,-1.17*R,R*.36*n,st,k?1:-1,'#33591f',7))}};

const BODY={
 M(g,st){const T=st.turn,k=st.breath;
  shape(g,[[-22,-150],[0,-154],[22,-150],[32+k,-112],[34,-74],[24,-52],[0,-48],[-24,-52],[-34,-74],[-32-k,-112]],'#f6c02f',{sh:9});
  shape(g,[[-30,-100,1],[-20+T*4,-112],[0+T*8,-116],[20+T*4,-112],[31,-100,1],[36,-70],[25,-46],[0,-42],[-25,-46],[-36,-70]],'#3f74a8',{sh:9,in:g=>{if(!st.back){g.fillStyle=C('#335f8c');g.fillRect(-13+T*12,-92,26,20)}}});
  if(!st.back)for(const i of[-1,1]){line(g,[[i*17+T*6,-108],[i*21+T*3,-148]],10);line(g,[[i*17+T*6,-108],[i*21+T*3,-148]],6,'#3f74a8',0);shape(g,ell(i*16+T*7,-107,4.5,4.5),'#f4e6b8',{sh:0,lw:2})}},
 B(g,st){const T=st.turn,k=st.breath*1.6;
  const P=[[-50,-210],[0,-222],[50,-210],[80,-160],[98+k,-104],[78,-52],[0,-38],[-78,-52],[-98-k,-104],[-80,-160]];
  shape(g,P,'#f4ead6',{sh:16,shc:'#c6b5b4',in:g=>{for(let y=-200;y<-40;y+=33){g.beginPath();g.moveTo(-130,y);g.quadraticCurveTo(T*30,y+20,130,y);g.lineTo(130,y+15);g.quadraticCurveTo(T*30,y+35,-130,y+15);g.closePath();g.fillStyle=C('#33598f');g.fill()}
    g.save();g.globalAlpha=.32;g.beginPath();g.rect(-300,-400,600,600);spline(g,P.map(q=>[q[0]-16,q[1]-15]));g.fillStyle=C('#241a45');g.fill('evenodd');g.restore()}});
  shape(g,[[-80,-64],[0,-48],[80,-64],[72,-40],[34,-28],[0,-34],[-34,-28],[-72,-40]],'#4a3b55',{sh:7})},
 G(g,st){const T=st.turn;
  shape(g,[[-20,-98],[0,-102],[20,-98],[29,-72],[27,-44],[0,-34],[-27,-44],[-29,-72]],'#f3ead4',{sh:7,shc:'#c9b6a6'});
  shape(g,[[-22,-98],[-10+T*8,-94],[-3+T*12,-66,1],[-7+T*10,-42],[-26,-42],[-31,-70]],'#8a3f5a',{sh:0,lw:3.2});shape(g,[[22,-98],[10+T*8,-94],[3+T*12,-66,1],[7+T*10,-42],[26,-42],[31,-70]],'#8a3f5a',{sh:7,lw:3.2});
  if(!st.back){for(const y of[-62,-52])shape(g,ell(-8+T*10,y,2.6,2.6),'#e7bd4a',{sh:0,lw:1.5});shape(g,[[-15+T*8,-99],[-2+T*8,-94],[-2+T*8,-88],[-15+T*8,-83]],'#e2b12f',{sh:0,lw:2.6});shape(g,[[15+T*8,-99],[2+T*8,-94],[2+T*8,-88],[15+T*8,-83]],'#e2b12f',{sh:0,lw:2.6})}}};

function tail(g,st){const T=st.turn||.01,d=st.back?1:-Math.sign(T)*Math.max(.55,Math.abs(T));const p=[];const sw=st.lag*30;
  for(let k=0;k<=5;k++){const u=k/5;p.push([d*(10+u*92)+Math.sin(NOW*2.6-u*2.4)*13*u*d-sw*u*.7,-70+Math.sin(u*2.9)*24-u*u*78+Math.cos(NOW*2.6-u*2)*7*u])}
  const w=[8,20,29,31,20,2],L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(5,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*w[i],ny=(b[0]-a[0])/l*w[i];if(i==5)L.push([q[0],q[1],1]);else{L.push([q[0]+nx,q[1]+ny]);R.unshift([q[0]-nx,q[1]-ny])}});
  const P=[...L,...R];shape(g,P,'#e8752c',{sh:9,in:g=>{const a=p[3],b=p[4];g.beginPath();const A=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(a[0],a[1]);g.rotate(A);g.moveTo(4,-60);g.lineTo(14,-22);g.lineTo(2,-10);g.lineTo(14,0);g.lineTo(2,12);g.lineTo(14,24);g.lineTo(4,60);g.lineTo(120,60);g.lineTo(120,-60);g.closePath();g.fillStyle=C('#fdeedb');g.fill();g.restore()}})}
function scarf(g,st){const T=st.turn,l=st.lag;const d=T>=0?-1:1;
  shape(g,[[d*8,-150],[d*26,-146+l*4],[d*(52+Math.abs(l)*20)-l*16,-128+Math.sin(NOW*4)*5],[d*(60+Math.abs(l)*22)-l*18,-108+Math.sin(NOW*4)*7],[d*36-l*6,-116+Math.sin(NOW*4+1)*4],[d*12,-134]],'#d4423c',{sh:6,lw:3.4});
  shape(g,[[-31,-152],[0,-160],[31,-152],[32,-138],[0,-128],[-32,-138]],'#d4423c',{sh:6})}

// Dessine un personnage complet. st = état animé
function drawActor(g,k,st){if(k==='L')return drawLumi(g,st);const S=SPEC[k],T=st.turn;SEED=k.charCodeAt(0)*1000;
  g.save();g.translate(st.x,st.y+(st.dy||0));
  if(st.shadow!==0){g.save();g.globalAlpha=.34*(1-clamp(-(st.jy||0)/160));g.fillStyle='#120b24';g.beginPath();g.ellipse(8,-(st.dy||0)+2,S.shw*st.s*1.9,13*st.s,0,0,7);g.fill();g.restore()}
  g.scale(st.s,st.s);g.translate(0,st.jy||0);if(st.rot){g.translate(0,-90);g.rotate(st.rot);g.translate(0,90)}
  const sq=st.sq;g.scale(1+sq*.55,1-sq);
  if(st.ex===undefined)return;const tr=st.tremble?Math.sin(NOW*70)*1.7:0;g.translate(tr,0);
  const dir=T<0?-1:1,w=st.walk,ph=st.phase,run=st.run;const bob=w*(run?-Math.abs(Math.sin(ph))*13:-Math.abs(Math.sin(ph))*6)-(st.duck||0)*-26;
  const lean=st.lean+w*(run?.16:.05)*dir;
  const hipY=S.hip+bob;
  // jambes
  const feet=[-1,1].map(i=>{const q=((ph/Math.PI+(i>0?1:0))%2+2)%2;const L=st.stride;let x,y=0,a=0;if(q<1){x=lerp(L,-L,q)}else{const u=q-1;x=lerp(-L,L,ease(u));y=-Math.sin(u*Math.PI)*(run?34:17);a=Math.sin(u*Math.PI*2)*.5+(run?.35*Math.sin(u*Math.PI):0)}
    return[lerp(i*S.hw*(1-.25*Math.abs(T)),i*S.hw*.25+x*dir,w),lerp(0,y,w),a*w*dir+(st.air?.35*i:0)]});
  const leg=n=>{const i=n?1:-1,f=feet[n];const hip=[i*S.hw*(1-.2*Math.abs(T)),hipY];const a=ik(hip,[f[0],f[1]-10+(st.air?st.air*8:0)],S.leg[0],S.leg[1],-dir);tube(g,a,S.legw,k==='M'?'#3f74a8':k==='B'?'#4a3b55':'#72b548');
    g.save();g.translate(f[0],f[1]+(st.air?st.air*8:0));g.rotate(f[2]);const F=S.foot,fd=(Math.abs(T)<.22?i*.45:dir*lerp(.6,1,Math.abs(T)));
    if(k==='G')shape(g,[[-fd*F*.35,-9],[fd*F*.3,-13],[fd*F*1.15,-6],[fd*F*1.35,0],[fd*F*.5,2],[-fd*F*.4,1]],S.shoe,{sh:4});
    else shape(g,[[-fd*F*.55,-14],[fd*F*.15,-20],[fd*F*.95,-15],[fd*F*1.25,-4],[fd*F*1.1,2],[-fd*F*.45,2],[-fd*F*.7,-5]],S.shoe,{sh:6});g.restore()};
  const far=dir>0?0:1; // jambe éloignée d'abord
  // bras
  const A=S.arm[0]+S.arm[1];const osc=(st.pose.osc||0)*(Math.sin(NOW*(st.pose.osc>.2?11:8)+st.x*0));
  const armPt=n=>{const i=n?1:-1;const sh=[i*S.shw*(1-.22*Math.abs(T))+T*3,S.sh+bob+4];let h=n?st.hr:st.hl,hx,hy;
    if(st.pose.run||(w>.3&&st.walkArms)){const q=Math.cos(ph+(i>0?0:Math.PI))*dir;const amt=run?.75:.42;hx=sh[0]+q*A*amt;hy=sh[1]+A*(run?.5:.88)-Math.abs(q)*A*.16;if(!st.pose.run){hx=lerp(sh[0]+i*h[0]*A,hx,w);hy=lerp(sh[1]+h[1]*A,hy,w)}}
    else{const o=osc*(n||!st.pose.F?1:0);const sx=st.pose.P?dir:i;hx=sh[0]+sx*(h[0]+(st.pose.osc>.2?o:0))*A;hy=sh[1]+(h[1]+(st.pose.osc>.2?0:o))*A+Math.sin(NOW*2.1+i)*1.5}
    return[sh,[hx,hy],i]};
  const swap=st.pose.F&&dir<0; // la main "active" est toujours du côté de la direction
  const arm=n=>{let[sh,h,i]=armPt(n);const elbow=(st.pose.P?dir:i)*(st.pose.el?-1:-1)*(h[1]<sh[1]-A*.3?-1:1);const p=ik(sh,h,S.arm[0],S.arm[1],elbow*1);
    tube(g,p,S.armw,S.sleeve);const an=Math.atan2(p[2][1]-p[1][1],p[2][0]-p[1][0])-Math.PI/2;if(k==='B'){g.save();g.translate(p[2][0],p[2][1]);g.rotate(an);shape(g,[[-18,-10],[18,-10],[18,2],[-18,2]],'#f4ead6',{sh:4,lw:3});g.restore()}
    const type=st.pose[(n?'hr':'hl')]||'rest';if(st.prop&&((swap?0:1)===n))st.prop(g,p[2][0],p[2][1],dir,0);hand(g,p[2][0],p[2][1],an,k==='B'?17:k==='M'?11:9,type,S.glove,-i);if(st.prop&&((swap?0:1)===n))st.prop(g,p[2][0],p[2][1],dir,1)};
  const armO=n=>arm(n);
  if(swap){const t=st.hl;st.hl=st.hr;st.hr=t;const p={...st.pose};const q=p.hl;p.hl=p.hr;p.hr=q;st.pose=p}
  if(k==='M'&&!st.back)tail(g,st);
  leg(far);leg(1-far);
  g.save();g.translate(0,hipY);g.rotate(lean);g.translate(0,-hipY);
  const over=st.pose===POSE.rest||Math.abs(T)>.35;const isBack=st.pose.bh||false;
  if(isBack){armO(0);armO(1)}else if(over&&!st.pose.P)armO(far);else if(st.pose.P)armO(far);
  g.save();g.translate(0,bob);BODY[k](g,st);if(k==='M')scarf(g,st);g.restore();
  const armsFront=()=>{if(isBack)return;if(!over&&!st.pose.P)armO(far);armO(1-far)};
  const high=st.hl[1]<-.05||st.hr[1]<-.05;
  if(!high)armsFront();
  g.save();g.translate(T*S.R*.13,S.neck+bob*1.05-S.R*.55+Math.sin(NOW*2.1-.5)*1.2);g.rotate(st.tilt+st.talk*.03*Math.sin(NOW*9)-lean*.4);const hs=1+st.talk*.035;g.scale(1/hs**.5,hs);HEAD[k](g,st);g.restore();
  if(high)armsFront();
  if(k==='M'&&st.back)tail(g,st);
  g.restore();g.restore()}

function drawLumi(g,st){SEED=7777;const R=62,T=st.turn,gl=st.glow;const y=st.y+(st.dy||0)-R*st.s*1.12+(st.float?Math.sin(NOW*2.4)*8:0);g.save();
  if(!st.float&&st.shadow!==0){g.fillStyle=`rgba(18,11,36,.3)`;g.beginPath();g.ellipse(st.x,st.y+1,50*st.s,9*st.s,0,0,7);g.fill()}
  g.translate(st.x,y);const pu=1+Math.sin(NOW*3.1)*.05;
  g.globalCompositeOperation='screen';let q=g.createRadialGradient(0,0,10,0,0,330*st.s*pu);q.addColorStop(0,`rgba(255,226,120,${.85*gl})`);q.addColorStop(.35,`rgba(255,196,90,${.34*gl})`);q.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=q;g.fillRect(-500,-500,1000,1000);g.globalCompositeOperation='source-over';
  g.scale(st.s*(1+st.sq*.5),st.s*(1-st.sq));if(st.sq)g.translate(0,R*st.sq);g.rotate(st.tilt+Math.sin(NOW*2)*.05+(st.rot||0)+st.lean);
  const save=AMB;const kk=lerp(.55,1,clamp(gl*1.5));ambient([Math.max(save[0],kk),Math.max(save[1],kk*.98),Math.max(save[2],kk*.95)]);
  const base='#'+mix('#a9a4a0','#ffd84a',clamp(gl*2.2)).map(v=>(v|0).toString(16).padStart(2,'0')).join('');
  const P=[];const armUp=clamp(-(st.hr[1]))*.32,wv=Math.sin(NOW*9)*(st.pose.osc?.08:.02);
  for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;let ra=R*1.22;let da=0;if(i===1)da=-armUp-wv;if(i===4)da=armUp+wv;if(st.pose===POSE.eat&&(i==1||i==4))ra*=.95;const c=a+da;P.push([Math.cos(c-.16)*ra*.94,Math.sin(c-.16)*ra*.94],[Math.cos(c+.16)*ra*.94,Math.sin(c+.16)*ra*.94]);const b=a+Math.PI*.2;P.push([Math.cos(b)*R*.74,Math.sin(b)*R*.74])}
  shape(g,P,base,{sh:10,in:g=>{g.globalAlpha=.55;g.fillStyle=C('#fff3b8');g.beginPath();g.ellipse(-12,-22,20,11,-.5,0,7);g.fill();g.globalAlpha=1}});
  const fx=T*15;for(const i of[-1,1])blush(g,fx+i*31,13,9,Math.max(.45*gl,st.ex.bl));
  for(const i of[-1,1]){const n=1-.2*Math.max(0,T*i),x=fx+i*18*n;eye(g,x,-6,11.5*n,16,st,i,{skin:base,iris:'#3b6fc4',lash:1});brow(g,x,-29,15,st,i,'#b9781c',4);tears(g,x+i*6,10,i,st)}
  mouth(g,fx*1.1,18,13,st);ambient(save);g.restore()}
