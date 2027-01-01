// ── Expressions : eo ouverture œil, lo paupière basse, by/ba sourcil hauteur/angle(+colère), sm sourire, mo bouche, ps pupille, bl joues, as asymétrie
const EX={
 neutral:{sm:.3},joy:{lo:.22,by:.35,ba:-.12,sm:1,mo:.32,bl:.7,ps:1.1},laugh:{hc:1,by:.5,ba:-.1,sm:1,mo:.85,bl:.9},
 fear:{eo:1.28,ps:.42,by:.75,ba:-.85,sm:-.75,mo:.28,wv:1},scream:{eo:1.4,ps:.3,by:1.1,ba:-.7,sm:-.35,mo:1.25,wv:1},surprise:{eo:1.32,ps:.72,by:1.05,sm:0,mo:.55,rd:1},
 sad:{eo:.72,by:.15,ba:-1,sm:-.75,ps:1.15},cry:{eo:.62,lo:.2,by:.2,ba:-1.1,sm:-.95,mo:.22,wv:1,ps:1.2,tear:1},angry:{eo:.78,lo:.12,by:-.35,ba:1,sm:-.45,ps:.8},
 determined:{eo:.84,by:-.25,ba:.8,sm:.25,ps:.95},annoyed:{eo:.52,by:-.15,ba:.25,sm:-.55,as:.35},smug:{eo:.6,lo:.18,by:.2,ba:.1,sm:.75,as:.7},
 worry:{eo:1.06,ps:.8,by:.45,ba:-.75,sm:-.45},tender:{eo:.86,lo:.2,by:.3,ba:-.4,sm:.65,bl:.75,ps:1.2},dizzy:{eo:1.15,by:.4,ba:-.3,sm:-.3,mo:.3,wv:1,dz:1},
 strain:{sq:1,by:-.35,ba:1,sm:-.5,mo:.45,teeth:1,bl:.8},sleepy:{eo:.36,by:.2,ba:-.7,sm:-.25}};
EX.curious={eo:1.12,by:.75,ba:-.2,as:.55,sm:.45,ps:1.08,bl:.4};const E0={eo:1,lo:0,by:0,ba:0,sm:0,mo:0,ps:1,bl:0,as:0,hc:0,wv:0,rd:0,tear:0,dz:0,teeth:0,sq:0};
const expr=n=>({...E0,...(EX[n]||{})});
const HU=(o)=>({R:50,neck:-142,hip:-44,sh:-126,shw:26,hw:15,arm:[35,34],armw:16,legw:17,leg:[24,24],foot:20,hand:9.5,pant:'#6b4a8c',shoe:'#7a4630',skin:'#e9b48a',glove:'#e9b48a',...o});
const SPEC={
 N:{R:58,neck:-100,hip:-36,sh:-84,shw:50,hw:22,arm:[36,35],armw:20,legw:25,leg:[20,20],foot:27,hand:14,pant:'#3f9a35',skin:'#ffe25a',sleeve:'#4aa53c',glove:'#ffffff',shoe:'#4aa53c',cuff:'#ffffff',mascot:1,stride:22},
 K:{R:58,neck:-100,hip:-38,sh:-92,shw:58,hw:24,arm:[37,36],armw:20,legw:25,leg:[21,21],foot:27,hand:14,pant:'#9c2bb5',skin:'#fbe2c2',sleeve:'#a531bd',glove:'#ffffff',shoe:'#a531bd',cuff:'#ffffff',mascot:1,stride:22},
 M:HU({sleeve:'#ef7fa5',dress:'#ef7fa5',trim:'#ffe1a0',hijab:'#fdf0f4',hijab2:'#f6c9d8',iris:'#5a3420',lash:1,pant:'#fdf0f4',shoe:'#c4456f'}),
 Y:HU({sleeve:'#2f9fa0',dress:'#2f9fa0',trim:'#f6e3a8',hair:'#2c1b18',cap:'#fbf6ea',cap2:'#e0b04a',skin:'#c98d5e',glove:'#c98d5e',iris:'#3a2116',pant:'#f1e6cf'}),
 P:HU({R:42,sleeve:'#7d4fa8',dress:'#7d4fa8',trim:'#f0c96a',hijab:'#f3dcb8',hijab2:'#e6c38f',iris:'#5a3420',lash:1,long:1,shoe:'#5b3a6b'}),
 E:HU({sleeve:'#e8a33a',dress:'#e8a33a',trim:'#fff1cf',hair:'#4a2c1c',iris:'#4a2c1c',pant:'#5a78b8'}),
 F:HU({sleeve:'#66a95c',dress:'#66a95c',trim:'#fff1cf',hijab:'#f4b860',hijab2:'#de9a3e',iris:'#3a2116',skin:'#b97a4d',glove:'#b97a4d',lash:1,pant:'#f1e6cf'}),
 H:HU({R:42,sleeve:'#efe5d2',dress:'#efe5d2',trim:'#b88a4a',hair:'#2c1b18',cap:'#8a4f9e',cap2:'#e0b04a',beard:1,long:1,iris:'#3a2116',skin:'#c98d5e',glove:'#c98d5e'})};
// poses : mains [x,y] en unités de longueur de bras depuis l'épaule, x>0 = vers l'extérieur ; f='avant' suit la direction du regard
const POSE={thumb:{l:[.18,.85],r:[.66,-.38],hr:'thumb',osc:.06},listen:{l:[.1,.6],r:[.32,-.8],hl:'fist',hr:'open'},box:{l:[-.35,.42],r:[-.35,.42],hl:'fist',hr:'fist'},rest:{l:[.18,.93],r:[.18,.93]},back:{l:[-.3,.72],r:[-.3,.72],bh:1},hips:{l:[.12,.6],r:[.12,.6],hl:'fist',hr:'fist',el:1},
 point:{l:[.2,.85],r:[1,-.12],F:1,hr:'point'},pointUp:{l:[.2,.85],r:[.7,-.85],F:1,hr:'point'},lecture:{l:[.12,.6],r:[.55,-.45],F:1,hr:'point',hl:'fist',osc:.12},
 fist:{l:[.12,.6],r:[.55,-.42],F:1,hr:'fist',hl:'fist',osc:.08},cheer:{l:[.6,-.85],r:[.6,-.85],hl:'open',hr:'open',osc:.12},handsUp:{l:[.75,-.65],r:[.75,-.65],hl:'open',hr:'open',osc:.08},
 scared:{l:[-.42,-.12],r:[-.42,-.12],hl:'fist',hr:'fist'},gasp:{l:[-.35,-.2],r:[.3,.5],hl:'open',hr:'open'},shrug:{l:[.75,.12],r:[.75,.12],hl:'open',hr:'open'},
 chin:{l:[-.35,.5],r:[-.42,-.12],F:1,hr:'fist'},wave:{l:[.18,.9],r:[.65,-.85],hr:'open',osc:.3},waveL:{r:[.18,.9],l:[.65,-.75],hl:'open',osc:.3},belly:{l:[-.42,.55],r:[-.42,.55],hl:'open',hr:'open'},
 heart:{l:[.15,.85],r:[-.45,.22],F:1,hr:'open'},offer:{l:[.18,.9],r:[.95,.2],F:1,hr:'open'},offerUp:{l:[.7,-.3],r:[.8,-.55],hl:'open',hr:'open'},present:{l:[.12,.6],r:[.85,-.38],F:1,hr:'open',osc:.05},
 hold:{l:[-.1,.45],r:[.35,.3],hr:'fist',hl:'fist'},work:{l:[-.25,.45],r:[-.25,.45],hl:'fist',hr:'fist',osc:.13},plate:{l:[.3,-.75],r:[.3,-.75],hl:'open',hr:'open',osc:.05},
 fidget:{l:[-.45,.4],r:[-.45,.42],hl:'fist',hr:'fist',osc:.05},lantern:{l:[.15,.85],r:[.8,-.05],F:1,hr:'fist'},brioche:{l:[.2,.6],r:[.92,.2],F:1,hr:'open'},eat:{l:[-.3,0],r:[-.3,0]},
 push:{l:[1,-.1],r:[1,-.22],P:1,hl:'open',hr:'open'},run:{run:1,l:[.2,.6],r:[.2,.6],hl:'fist',hr:'fist'},hug:{l:[.9,-.1],r:[.9,-.3],P:1,hl:'open',hr:'open'},dangle:{l:[.3,.95],r:[.3,.95],osc:.05}};

function hand(g,x,y,a,r,type,col,side){g.save();g.translate(x,y);if(type==='thumb')a=-side*Math.PI/2;g.rotate(a);const f=type==='open'?[[-.75,1.0],[-.28,1.45],[.25,1.45],[.72,1.05]]:type==='point'?[[0,1.95]]:type==='fist'||type==='thumb'?[]:[[-.45,.95],[0,1.15],[.45,.98]];
  const th=type==='thumb'?[1.75*side,.25]:type==='open'?[1.15*side,.1]:type==='fist'?[.5*side,-.2]:[.9*side,.35];
  const all=()=>{g.beginPath();g.arc(0,.3*r,r*.86,0,7);g.fill();g.stroke();g.lineWidth=g._w;for(const q of[...f,th]){g.beginPath();g.moveTo(q[0]*r*.4,.4*r);g.lineTo(q[0]*r,q[1]*r);g.stroke()}};
  g.lineCap='round';g.fillStyle=g.strokeStyle=C(INK);g.lineWidth=LW*1.9;g._w=r*.58+LW*1.9;all();g.fillStyle=g.strokeStyle=C(col);g.lineWidth=.1;g._w=r*.58;all();
  g.strokeStyle=C(INK);g.lineWidth=LW*.45;if(type==='open'||!type||type==='rest')for(const q of f.slice(0,-1)){g.beginPath();g.moveTo((q[0]+.23)*r,.75*r);g.lineTo((q[0]+.25)*r,1.12*r);g.stroke()}
  if(type==='fist'||type==='point'||type==='thumb'){for(const k of[-.3,.1,.5]){g.beginPath();g.arc(k*r,.75*r,r*.22,3.4,6);g.stroke()}}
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

const noop=()=>{};
const bar=(g,w,y0,y1,c,o={})=>shape(g,[[-w,y0],[0,y0+5],[w,y0],[w+3,(y0+y1)/2],[w,y1],[0,y1+6],[-w,y1],[-w-3,(y0+y1)/2]],c,{sh:6,...o});
function crescent(g,x,y,r,a,c){g.save();g.translate(x,y);g.rotate(a);shape(g,[[r*.45,-r*.9,1],[-r*.45,-r*.78],[-r*.98,0],[-r*.45,r*.78],[r*.45,r*.9,1],[-r*.1,r*.42],[-r*.34,0],[-r*.1,-r*.42]],c,{sh:2.5,lw:2.6});g.restore()}
function face(g,st,cx,ey,sp,rx,ry,my,mw,skin,bc,bl){const T=st.turn;for(const i of[-1,1]){const n=1-.2*Math.max(0,T*i);blush(g,cx+i*(sp+rx*1.15)*n,ey+ry*1.35,rx*.85,Math.max(bl||0,st.ex.bl))}
  for(const i of[-1,1]){const n=1-.2*Math.max(0,T*i),x=cx+i*sp*n;eye(g,x,ey,rx*n,ry,st,i,{skin,iris:st.iris||'#4b2a1c',lash:st.lash});brow(g,x,ey-ry*1.5,rx*1.25*n,st,i,bc,st.bw||4.5);tears(g,x+i*6,ey+ry,i,st)}mouth(g,cx+T*2,my,mw,st)}
const BODY={
 N(g,st){const T=st.turn,cx=T*13,sv=AMB;const q=.93;ambient(sv.map((v,i)=>Math.max(v,[q,q*.97,q*.9][i])));
  const P=[[-54,-152,1],[54,-152,1],[47,-50,1],[-47,-50,1]];
  shape(g,P,'#ffe357',{sh:7,shc:'#f2b92e',in:g=>{const gr=g.createRadialGradient(cx,-98,4,cx,-98,62);gr.addColorStop(0,'rgba(255,252,210,.95)');gr.addColorStop(.6,'rgba(255,240,130,.45)');gr.addColorStop(1,'rgba(255,214,60,0)');g.fillStyle=gr;g.fillRect(-70,-160,140,120);
    for(const i of[-1,1]){const x0=cx+i*37,w=i>0?54-x0:x0+54;if(w>7){g.fillStyle=C('#f5c83c');g.beginPath();g.moveTo(x0,-152);g.lineTo(i*58,-152);g.lineTo(i*50,-50);g.lineTo(x0-i*3,-50);g.fill();g.fillStyle=C('#fff7c4');const mx=x0+i*w*.45,sw=Math.min(5,w*.2);for(const[a,b]of[[0,-112],[-1,-103],[1,-103],[0,-94]]){g.beginPath();g.moveTo(mx+a*sw,b-5);g.lineTo(mx+a*sw+sw*.7,b);g.lineTo(mx+a*sw,b+5);g.lineTo(mx+a*sw-sw*.7,b);g.fill()}
      g.fillStyle=C('#3f9a35');g.beginPath();g.moveTo(x0,-152);g.lineTo(i*58,-152);g.lineTo(i*54,-122);g.quadraticCurveTo(mx,-144,x0,-126);g.fill()}}
    g.fillStyle=C('#3f9a35');g.beginPath();g.moveTo(cx-38,-154);g.lineTo(cx+38,-154);g.lineTo(cx+37,-122);g.quadraticCurveTo(cx+30,-138,cx+17,-137);g.quadraticCurveTo(cx+8,-138,cx,-147);g.quadraticCurveTo(cx-8,-138,cx-17,-137);g.quadraticCurveTo(cx-30,-138,cx-37,-122);g.fill();g.strokeStyle=C('#e7ab1e');g.lineWidth=2.6;g.stroke();
    g.lineWidth=4.5;for(const i of[-1,1]){g.beginPath();g.moveTo(cx+i*38,-152);g.lineTo(cx+i*35,-50);g.stroke()}}});
  face(g,st,cx,-104,16,10.5,14,-79,13,'#ffe25a','#5a3216',.35);
  bar(g,56,-54,-42,'#f2b01f');bar(g,50,-66+4,-52,'#ffc83a');
  shape(g,[[-62,-160],[-54,-186],[-28,-206],[0,-211],[28,-206],[54,-186],[62,-160],[0,-152]],'#1f9247',{sh:9,in:g=>{g.strokeStyle=C('#f2b01f');g.lineWidth=4.5;for(const a of[-46,-4,40]){const x=a+T*18;g.beginPath();g.moveTo(x*1.15,-150);g.quadraticCurveTo(x*1.1,-190,x*.25,-212);g.stroke()}g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-30,-190,13,6,-.6,0,7);g.fill()}});
  crescent(g,18+T*22,-182,13,-.5,'#ffc83a');bar(g,64,-166,-152,'#ffc83a');
  const l=st.lag*5;g.save();g.translate(0,-214);g.rotate(st.lag*.16+Math.sin(NOW*2.3)*.03);g.beginPath();g.arc(0,-24,19,0,7);g.strokeStyle=C(INK);g.lineWidth=17;g.stroke();g.strokeStyle=C('#e39c14');g.lineWidth=10;g.stroke();g.save();g.translate(-1.3,-1.3);g.strokeStyle=C('#ffc83a');g.lineWidth=6.5;g.stroke();g.restore();g.beginPath();g.arc(0,-24,20,3.5,4.6);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2.5;g.stroke();g.restore();
  shape(g,ell(0,-214,14,11),'#ffc83a',{sh:5});shape(g,ell(0,-207,22,5),'#f2b01f',{sh:3});
  if(st.leaf){g.save();g.translate(-34,-196);g.rotate(-.5+Math.sin(NOW*5)*.08);shape(g,[[0,8,1],[-16,-4],[-14,-24],[2,-40,1],[14,-22],[12,-4]],'#8fc043',{sh:5,lw:3});line(g,[[0,8],[0,-10],[2,-34]],2.5);g.restore()}
  ambient(sv)},
 K(g,st){const T=st.turn;g.save();g.translate(0,-40);g.rotate(.045);g.translate(0,40);const d=17-T*5;
  shape(g,[[-46+d,-196,1],[54+d,-196,1],[61+d,-189,1],[61+d,-45,1],[54+d,-38,1],[-46+d,-38,1]],'#8d23a3',{sh:5});
  shape(g,[[-44,-199,1],[52+d*.72,-195,1],[52+d*.72,-44,1],[-44,-46,1]],'#fdf0d2',{sh:0,lw:3,in:g=>{g.strokeStyle=C('#d9b98a');g.lineWidth=1.6;for(let i=0;i<5;i++){const x=54+i*d*.16;g.beginPath();g.moveTo(x,-200);g.lineTo(x,-40);g.stroke()}}});
  shape(g,[[-60,-199,1],[-53,-206,1],[49,-206,1],[56,-199,1],[56,-49,1],[49,-42,1],[-53,-42,1],[-60,-49,1]],'#a92fc4',{sh:8,in:g=>{g.fillStyle=C('#8d23a3');g.fillRect(-64,-210,17,172);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(-57,-200,4,150);g.fillStyle=C('#f7be2a');g.fillRect(-46,-210,8,172);g.fillStyle=C('#d8941a');g.fillRect(-40,-210,2.4,172);
    const q=(x,y,i,j)=>{g.fillStyle=C('#f7be2a');g.beginPath();g.moveTo(x,y);g.lineTo(x+i*25,y);g.quadraticCurveTo(x+i*19,y+j*18,x,y+j*25);g.fill();g.fillStyle=C('#8d23a3');for(const[a,b]of[[6,10],[14,10],[10,6],[10,14]]){g.beginPath();g.arc(x+i*a,y+j*b,2.9,0,7);g.fill()}};q(-31,-198,1,1);q(49,-198,-1,1);q(-31,-51,1,-1);q(49,-51,-1,-1);g.strokeStyle=C('#d8941a');g.lineWidth=6.5;g.strokeRect(-31,-198,80,147);g.strokeStyle=C('#ffcf45');g.lineWidth=4;g.strokeRect(-31.5,-198.5,80,147)}});
  const cx=9+T*6;shape(g,[[-22,-70],[-22,-132],[-16,-160],[-2,-171],[9,-163,1],[20,-171],[34,-160],[40,-132],[40,-70],[28,-60],[-10,-60]],'#fce6c8',{sh:5,shc:'#eec79c',lw:3});
  face(g,st,cx,-122,15.5,10,13.5,-97,12.5,'#fbe2c2','#4b2a1c',.35);g.restore()}};
const BODYH=S=>(g,st)=>{const T=st.turn,hem=S.long?-10:-40,w=S.long?44:39;
  shape(g,[[-22,-138],[0,-141],[22,-138],[30,-100],[w,hem-4],[0,hem+4],[-w,hem-4],[-30,-100]],S.dress,{sh:9,in:g=>{g.fillStyle=C(S.trim);g.beginPath();g.moveTo(-60,hem-15);g.quadraticCurveTo(0,hem-5,60,hem-15);g.lineTo(60,hem-8);g.quadraticCurveTo(0,hem+2,-60,hem-8);g.fill();if(!S.hijab){g.fillRect(-4+T*9,-142,8,34)}g.strokeStyle=C(dark(S.dress));g.lineWidth=2.4;for(const x of[-14,12]){g.beginPath();g.moveTo(x+T*4,-84);g.lineTo(x*1.5+T*3,hem-18);g.stroke()}}});
  if(st.box)chest(g,T*26,-70);
  if(S.hijab){shape(g,[[-26,-146],[0,-150],[26,-146],[39,-118],[22,-100],[0+T*8,-95],[-22,-100],[-39,-118]],S.hijab,{sh:7,shc:S.hijab2});line(g,[[-18+T*6,-136],[2+T*9,-118],[20+T*6,-108]],2.6,dark(S.hijab2))}};
function chest(g,x,y){shape(g,[[x-30,y-16,1],[x+30,y-16,1],[x+28,y+16,1],[x-28,y+16,1]],'#a8683a',{sh:6,in:g=>{g.fillStyle=C('#e7ab1e');g.fillRect(x-32,y-4,64,5)}});shape(g,[[x-32,y-17,1],[x-26,y-26,1],[x+26,y-26,1],[x+32,y-17,1]],'#4a2c3c',{sh:0,lw:3});shape(g,ell(x-6,y-21,6,3.6),'#ffc83a',{sh:0,lw:1.8});shape(g,ell(x+9,y-21,5,3),'#c9ccd8',{sh:0,lw:1.8})}
const HEADH=S=>(g,st)=>{const R=S.R,T=st.turn,l=st.lag*6;st.iris=S.iris;st.lash=S.lash;st.bw=S.hijab?4:5.5;
  if(S.hijab)shape(g,[[0,-1.16*R],[.72*R,-.98*R],[1.1*R,-.3*R],[1.06*R-l*.3,.5*R],[.66*R-l,1.06*R],[0-l*.5,1.14*R],[-.66*R-l,1.06*R],[-1.06*R-l*.3,.5*R],[-1.1*R,-.3*R],[-.72*R,-.98*R]],S.hijab,{sh:9,shc:S.hijab2});
  else{for(const i of[-1,1])if(i*T<.55)shape(g,ell(i*R*.97-T*8,.1*R,R*.17,R*.22),S.skin,{sh:4})}
  const fx=T*R*.2,k=S.hijab?.86:1;
  shape(g,[[fx,-.92*R*k],[fx+.62*R*k,-.74*R*k],[fx+.94*R*k,-.1*R],[fx+.8*R*k,.5*R],[fx+.36*R*k,.88*R],[fx,.95*R*(S.hijab?.97:1)],[fx-.36*R*k,.88*R],[fx-.8*R*k,.5*R],[fx-.94*R*k,-.1*R],[fx-.62*R*k,-.74*R*k]],S.skin,{sh:S.hijab?5:9});
  if(S.beard)shape(g,[[fx-.9*R,.1*R],[fx-.6*R,.38*R],[fx,.3*R],[fx+.6*R,.38*R],[fx+.9*R,.1*R],[fx+.7*R,.72*R],[fx,1.1*R],[fx-.7*R,.72*R]],S.hair,{sh:5});
  const cx=T*R*.34;face(g,st,cx,.02*R,R*.37,R*.215,R*.29,.52*R,R*.24,S.skin,S.hair||'#5a3420',.3);
  line(g,[[cx+T*5-2,.24*R],[cx+T*7+3,.34*R],[cx+T*5-3,.37*R]],2.8,dark(S.skin));
  if(S.hair){shape(g,[[-1.0*R,.02*R,1],[-1.02*R,-.5*R],[-.6*R,-1.04*R],[0,-1.16*R],[.6*R,-1.04*R],[1.02*R,-.5*R],[1.0*R,.02*R,1],[.84*R+T*5,-.34*R],[.45*R+T*9,-.62*R],[.1*R+T*9,-.5*R,1],[-.1*R+T*9,-.66*R],[-.5*R+T*9,-.5*R,1],[-.84*R+T*5,-.3*R]],S.hair,{sh:6})}
  if(S.cap){shape(g,[[-.9*R+T*3,-.56*R],[-.86*R+T*2,-1.08*R],[-.4*R,-1.36*R],[.4*R,-1.36*R],[.86*R+T*2,-1.08*R],[.9*R+T*3,-.56*R],[0+T*7,-.72*R]],S.cap,{sh:7,shc:S.cap==='#fbf6ea'?'#d3c6c9':undefined,in:g=>{g.strokeStyle=C(S.cap2);g.lineWidth=3.4;g.beginPath();g.moveTo(-R,-.72*R);g.quadraticCurveTo(T*7,-.9*R,R,-.72*R);g.stroke();g.lineWidth=2.4;g.beginPath();for(let i=0;i<=10;i++){const x=(-1+i*.2)*R+T*6;g.lineTo(x,(-.96-(i%2)*.14)*R)}g.stroke()}})}};
const HEAD={N:noop,K:noop};for(const k of'MYPEFH'){BODY[k]=BODYH(SPEC[k]);HEAD[k]=HEADH(SPEC[k])}

function tail(g,st){const T=st.turn||.01,d=st.back?1:-Math.sign(T)*Math.max(.55,Math.abs(T));const p=[];const sw=st.lag*30;
  for(let k=0;k<=5;k++){const u=k/5;p.push([d*(10+u*92)+Math.sin(NOW*2.6-u*2.4)*13*u*d-sw*u*.7,-70+Math.sin(u*2.9)*24-u*u*78+Math.cos(NOW*2.6-u*2)*7*u])}
  const w=[8,20,29,31,20,2],L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(5,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l*w[i],ny=(b[0]-a[0])/l*w[i];if(i==5)L.push([q[0],q[1],1]);else{L.push([q[0]+nx,q[1]+ny]);R.unshift([q[0]-nx,q[1]-ny])}});
  const P=[...L,...R];shape(g,P,'#e8752c',{sh:9,in:g=>{const a=p[3],b=p[4];g.beginPath();const A=Math.atan2(b[1]-a[1],b[0]-a[0]);g.save();g.translate(a[0],a[1]);g.rotate(A);g.moveTo(4,-60);g.lineTo(14,-22);g.lineTo(2,-10);g.lineTo(14,0);g.lineTo(2,12);g.lineTo(14,24);g.lineTo(4,60);g.lineTo(120,60);g.lineTo(120,-60);g.closePath();g.fillStyle=C('#fdeedb');g.fill();g.restore()}})}
function scarf(g,st){const T=st.turn,l=st.lag;const d=T>=0?-1:1;
  shape(g,[[d*8,-150],[d*26,-146+l*4],[d*(52+Math.abs(l)*20)-l*16,-128+Math.sin(NOW*4)*5],[d*(60+Math.abs(l)*22)-l*18,-108+Math.sin(NOW*4)*7],[d*36-l*6,-116+Math.sin(NOW*4+1)*4],[d*12,-134]],'#d4423c',{sh:6,lw:3.4});
  shape(g,[[-31,-152],[0,-160],[31,-152],[32,-138],[0,-128],[-32,-138]],'#d4423c',{sh:6})}

// Dessine un personnage complet. st = état animé
function drawActor(g,k,st){const S=SPEC[k],T=st.turn;SEED=k.charCodeAt(0)*1000;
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
  const leg=n=>{const i=n?1:-1,f=feet[n];const hip=[i*S.hw*(1-.2*Math.abs(T)),hipY];const a=ik(hip,[f[0],f[1]-10+(st.air?st.air*8:0)],S.leg[0],S.leg[1],-dir);tube(g,a,S.legw,S.pant);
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
    tube(g,p,S.armw,S.sleeve);const an=Math.atan2(p[2][1]-p[1][1],p[2][0]-p[1][0])-Math.PI/2;if(S.cuff){g.save();g.translate(p[2][0],p[2][1]);g.rotate(an);shape(g,[[-12,-9],[12,-9],[13,2],[-13,2]],'#ffffff',{sh:4,lw:3});g.restore()}
    const type=st.pose[(n?'hr':'hl')]||'rest';if(st.prop&&((swap?0:1)===n))st.prop(g,p[2][0],p[2][1],dir,0);hand(g,p[2][0],p[2][1],an,S.hand,type,S.glove,-i);if(st.prop&&((swap?0:1)===n))st.prop(g,p[2][0],p[2][1],dir,1)};
  const armO=n=>arm(n);
  if(swap){const t=st.hl;st.hl=st.hr;st.hr=t;const p={...st.pose};const q=p.hl;p.hl=p.hr;p.hr=q;st.pose=p}
  
  leg(far);leg(1-far);
  g.save();g.translate(0,hipY);g.rotate(lean);g.translate(0,-hipY);
  const over=st.pose===POSE.rest||Math.abs(T)>.35;const isBack=st.pose.bh||false;
  if(isBack){armO(0);armO(1)}else if(over&&!st.pose.P)armO(far);else if(st.pose.P)armO(far);
  g.save();g.translate(0,bob);BODY[k](g,st);g.restore();
  const armsFront=()=>{if(isBack)return;if(!over&&!st.pose.P)armO(far);armO(1-far)};
  const high=st.hl[1]<-.05||st.hr[1]<-.05;
  if(!high)armsFront();
  g.save();g.translate(T*S.R*.13,S.neck+bob*1.05-S.R*.55+Math.sin(NOW*2.1-.5)*1.2);g.rotate(st.tilt+st.talk*.03*Math.sin(NOW*9)-lean*.4);const hs=1+st.talk*.035;g.scale(1/hs**.5,hs);HEAD[k](g,st);g.restore();
  if(high)armsFront();
  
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
