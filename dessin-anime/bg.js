// ── Décors peints à la gouache : coups de brosse superposés, grain de papier
const PS=1.35; // sur-échantillonnage des décors
function cv(w,h,s=PS){const c=document.createElement('canvas');c.width=w*s;c.height=h*s;c.w=w;c.h=h;const g=c.getContext('2d');g.scale(s,s);c.g=g;return c}
const STAMPS=[];(()=>{const r=rng(5);for(let k=0;k<6;k++){const c=document.createElement('canvas');c.width=160;c.height=64;const g=c.getContext('2d');for(let i=0;i<46;i++){const y=4+r()*56,e=1-Math.pow(Math.abs(y-32)/32,2);const x0=8+r()*26*(1.3-e),x1=152-r()*46*(1.4-e);g.strokeStyle=`rgba(0,0,0,${.25+r()*.6})`;g.lineWidth=1+r()*3.6;g.lineCap='round';g.beginPath();g.moveTo(x0,y);g.quadraticCurveTo(80,y+(r()-.5)*7,x1,y+(r()-.5)*5);g.stroke()}STAMPS.push(c)}})();
const tint={};function stamp(k,c){const q=c.map(v=>clamp(Math.round(v/7)*7,0,255)),K=k+q.join();if(tint[K])return tint[K];const s=document.createElement('canvas');s.width=160;s.height=64;const g=s.getContext('2d');g.drawImage(STAMPS[k],0,0);g.globalCompositeOperation='source-in';g.fillStyle=rgb(q);g.fillRect(0,0,160,64);return tint[K]=s}
function dab(g,x,y,l,w,a,c,al,r){g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=al;g.drawImage(stamp((r()*6)|0,c),-l/2,-w/2,l,w);g.restore()}
const vary=(c,v,r)=>{const d=(r()-.5)*2*v;return[c[0]+d+(r()-.5)*v*.6,c[1]+d+(r()-.5)*v*.5,c[2]+d+(r()-.5)*v*.7]};
function poly(g,p,o){g.beginPath();if(o==='line')p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));else sp0(g,p);g.closePath()}
function sp0(g,p){const n=p.length,a=i=>p[(i+n)%n];g.moveTo(...a(0));for(let i=0;i<n;i++){const A=a(i-1),B=a(i),Cc=a(i+1),D=a(i+2);const kb=B[2]?0:1/6,kc=Cc[2]?0:1/6;g.bezierCurveTo(B[0]+(Cc[0]-A[0])*kb,B[1]+(Cc[1]-A[1])*kb,Cc[0]-(D[0]-B[0])*kc,Cc[1]-(D[1]-B[1])*kc,Cc[0],Cc[1])}}
// remplit une forme de coups de brosse ; col(x,y)->rgb
function paint(g,p,col,o={}){const r=rng(o.seed||1);const f=typeof col==='function'?col:()=>hex(col);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}x0-=12;y0-=12;x1+=12;y1+=12;
  const sz=o.size||60,n=o.n||Math.min(4200,((x1-x0)*(y1-y0))/(sz*sz)*9+20);g.save();poly(g,p,o.line?'line':0);g.fillStyle=rgb(f((x0+x1)/2,(y0+y1)/2));g.fill();g.clip();
  for(let i=0;i<n;i++){const x=lerp(x0,x1,r()),y=lerp(y0,y1,r()),s=sz*(.55+r()*.9);const a=(typeof o.ang==='function'?o.ang(x,y):o.ang||0)+(r()-.5)*(o.jit??.5);dab(g,x,y,s*1.9,s*.62,a,vary(f(x,y),o.v??9,r),o.al??.62,r)}
  if(o.edge){const e=o.edge;g.globalAlpha=e.a||.5;g.strokeStyle=rgb(hex(e.c));g.lineWidth=e.w||6;g.translate(e.dx||0,e.dy||0);poly(g,p,o.line?'line':0);g.stroke()}
  g.restore()}
const grad=(stops)=>(x,y)=>{for(let i=1;i<stops.length;i++)if(y<=stops[i][0])return mix(stops[i-1][1],stops[i][1],clamp((y-stops[i-1][0])/(stops[i][0]-stops[i-1][0])));return hex(stops[stops.length-1][1])};
const shaded=(a,b,x0,x1)=>(x,y)=>mix(a,b,clamp((x-x0)/(x1-x0)));
const rect=(x,y,w,h)=>[[x,y,1],[x+w,y,1],[x+w,y+h,1],[x,y+h,1]];
function glowAt(g,x,y,r,c,a){g.save();g.globalCompositeOperation='screen';const q=g.createRadialGradient(x,y,0,x,y,r);const h=hex(c);q.addColorStop(0,rgb(h,a));q.addColorStop(.4,rgb(h,a*.38));q.addColorStop(1,rgb(h,0));g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function cloud(g,x,y,s,cs,seed){const r=rng(seed);for(const[k,c,dx,dy,al]of[[.93,cs[0],0,9,.6],[.9,cs[1],-4,-1,.8],[.66,cs[2],-14,-12,.8]]){const q=rng(seed+3);for(let i=0;i<44;i++){const u=q()*2-1,h=Math.pow(1-u*u,.7);const xx=x+u*150*s*k+dx*s,yy=y-q()*h*66*s*k+dy*s;dab(g,xx,yy,(60+q()*50)*s*k,(34+q()*26)*s*k,(q()-.5)*.8,vary(hex(c),6,r),al,r)}}}
function foliage(g,x,y,rx,ry,cs,seed,n=150,sz=26){const r=rng(seed);const pass=(c,k,m,ox,oy,al)=>{for(let i=0;i<m;i++){const a=r()*6.283,d=Math.sqrt(r())*k;dab(g,x+Math.cos(a)*d*rx+ox,y+Math.sin(a)*d*ry+oy,sz*(1+r()),sz*(.55+r()*.4),r()*6.28,vary(hex(c),8,r),al,r)}};pass(cs[0],1,n,0,6,.95);pass(cs[1],.86,n*.8,-rx*.08,-ry*.12,.85);pass(cs[2],.62,n*.45,-rx*.2,-ry*.28,.8)}
function grass(g,x0,x1,yf,cs,seed,n,h=26){const r=rng(seed);for(let i=0;i<n;i++){const x=lerp(x0,x1,r()),y=yf(x)+r()*10,l=h*(.5+r()),b=(r()-.4)*l*.7;g.strokeStyle=rgb(vary(hex(cs[(r()*cs.length)|0]),9,r),.9);g.lineWidth=1.5+r()*3;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+b*.3,y-l*.6,x+b,y-l);g.stroke()}}
function flowers(g,x0,x1,y0,y1,cs,seed,n){const r=rng(seed);for(let i=0;i<n;i++){const x=lerp(x0,x1,r()),y=lerp(y0,y1,r()),s=3+r()*4,c=vary(hex(cs[(r()*cs.length)|0]),10,r);g.fillStyle=rgb(c);for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+Math.cos(k*1.257)*s,y+Math.sin(k*1.257)*s*.7,s*.7,s*.55,k,0,7);g.fill()}g.fillStyle='rgba(255,226,120,.9)';g.beginPath();g.arc(x,y,s*.45,0,7);g.fill()}}
function rock(g,x,y,w,h,a,b,seed){const r=rng(seed);const p=[];for(let i=0;i<9;i++){const t=Math.PI+i/8*Math.PI;p.push([x+Math.cos(t)*w*(.85+r()*.25),y+Math.sin(t)*h*(.8+r()*.35),i%2])}paint(g,p,(X,Y)=>mix(a,b,clamp((X-x+w)/(2*w)*.6+(Y-y+h)/h*.4)),{size:22,seed,ang:.6,v:12,edge:{c:b,w:4,a:.5}})}
function tree(g,x,y,h,w,cs,seed,leaf){const r=rng(seed);const b=(r()-.5)*w*1.4;const p=[[x-w*1.5,y+8,1],[x-w*.62,y-h*.12],[x-w*.5+b*.5,y-h*.5],[x-w*.4+b,y-h,1],[x+w*.4+b,y-h,1],[x+w*.45+b*.5,y-h*.5],[x+w*.66,y-h*.12],[x+w*1.6,y+8,1]];paint(g,p,(X)=>mix(cs[0],cs[1],clamp((X-x+w*.6-b*.3)/(w*1.3))),{size:w*.42,seed,ang:1.57,jit:.35,v:9});
  for(let i=0;i<4;i++){const s=i%2?1:-1,yy=y-h*(.42+i*.13),l=w*(1.6+r()*1.7);g.strokeStyle=rgb(mix(cs[0],cs[1],.6));g.lineWidth=w*.24*(1-i*.12);g.lineCap='round';g.beginPath();g.moveTo(x+b*.6,yy);g.quadraticCurveTo(x+s*l*.6,yy-l*.1,x+s*l,yy-l*.65);g.stroke()}
  if(leaf)for(let i=0;i<leaf.n;i++){foliage(g,x+b+(r()-.5)*leaf.w,y-h+(r()-.35)*leaf.h,leaf.r*(.7+r()*.5),leaf.r*(.5+r()*.35),leaf.c,seed*7+i,70,leaf.r*.2)}}
function paper(c){const g=c.g,r=rng(99);g.save();g.globalCompositeOperation='source-atop';for(let i=0;i<c.w*c.h/900;i++){g.fillStyle=r()<.5?'rgba(255,240,210,.035)':'rgba(20,10,40,.04)';g.fillRect(r()*c.w,r()*c.h,2+r()*5,1+r()*2)}g.restore();return c}
const LAY=(c,x,y,p,o={})=>({c,x,y,p,...o});

// ── Phare et falaise, déclinés en jour / crépuscule / nuit
const TOD={
 day:{sky:[[0,'#3d8fc9'],[260,'#7fc0de'],[480,'#cfe8dd'],[640,'#fbeec4']],cl:['#b9cfe0','#eef3ee','#fffdf2'],sea:[[600,'#5fb3c4'],[800,'#2f7fa6']],far:['#8fb7c4','#6f9fb2'],gr:['#9cc455','#4f8a3e'],gd:['#5d9640','#2c5f35'],cliff:['#d2b48c','#86684f'],stone:['#fbf5e6','#b3aebf'],band:['#dd4a3c','#8f2a34'],amb:[1,1,1],sun:[1130,250,'#fff3c0']},
 dusk:{sky:[[0,'#3b2f6b'],[200,'#7a4483'],[380,'#d9697a'],[520,'#f7a264'],[650,'#ffd98c']],cl:['#b0597f','#de7a80','#ffbd8c'],sea:[[600,'#e8a07a'],[660,'#a9688a'],[820,'#4b3c74']],far:['#8d5c86','#6d4777'],gr:['#8d9a4e','#4a5c46'],gd:['#5c6b45','#2e3a45'],cliff:['#c08468','#5d3f55'],stone:['#ffe6cc','#94769a'],band:['#d2483f','#74264a'],amb:[1.0,.88,.88],sun:[1180,600,'#ffcf86']},
 night:{sky:[[0,'#0b1236'],[300,'#1b2a5e'],[520,'#34508a'],[660,'#6d86ad']],cl:['#1f2c5a','#33477c','#5670a0'],sea:[[600,'#48659a'],[820,'#152450']],far:['#2c4274','#1f3060'],gr:['#4a7468','#22403f'],gd:['#2f5450','#13262f'],cliff:['#5a5f82','#272a4b'],stone:['#c6cfe6','#525a88'],band:['#a03c55','#4d1f44'],amb:[.72,.76,.98],moon:[330,190]}};
function lighthouse(g,x,y,s,P,lit){g.save();g.translate(x,y);g.scale(s,s);
  paint(g,[[-62,0,1],[-40,-400,1],[40,-400,1],[62,0,1]],shaded(...P.stone,-46,56),{size:26,seed:3,ang:1.57,jit:.4,v:7});
  for(const y0 of[-60,-200,-340]){const w=y=>62+y*.055;paint(g,[[-w(y0),y0,1],[0,y0+9],[w(y0),y0,1],[w(y0-62),y0-62,1],[0,y0-53],[-w(y0-62),y0-62,1]],shaded(...P.band,-46,56),{size:22,seed:8,ang:0,v:9})}
  for(const[a,b]of[[-6,-150],[8,-290]]){paint(g,[[a-9,b,1],[a-9,b-22],[a,b-32],[a+9,b-22],[a+9,b,1]],lit?'#ffd77a':'#54607c',{size:10,v:6,edge:{c:'#4a2f3c',w:3,a:.8}})}
  paint(g,[[-20,0,1],[-20,-38],[0,-54],[20,-38],[20,0,1]],'#7a4a34',{size:12,ang:1.57,edge:{c:'#3f2430',w:4,a:.8}});
  paint(g,rect(-58,-414,116,16),shaded('#6b6480','#35304f',-50,50),{size:14,seed:2});
  g.strokeStyle=rgb(hex('#3c3552'));g.lineWidth=3;for(let i=-54;i<=54;i+=12){g.beginPath();g.moveTo(i,-414);g.lineTo(i,-438);g.stroke()}g.beginPath();g.moveTo(-56,-438);g.lineTo(56,-438);g.stroke();
  paint(g,rect(-31,-476,62,62),lit?'#ffe9a0':'#a9d0d8',{size:16,v:8});g.beginPath();for(const i of[-31,-10,10,31]){g.moveTo(i,-476);g.lineTo(i,-414)}g.lineWidth=4;g.stroke();
  paint(g,[[-42,-474,1],[-24,-500],[0,-522,1],[24,-500],[42,-474,1]],shaded(...P.band,-36,40),{size:16,seed:4,ang:.4});g.beginPath();g.moveTo(0,-520);g.lineTo(0,-544);g.stroke();g.beginPath();g.arc(0,-546,5,0,7);g.fillStyle=rgb(hex('#d9a531'));g.fill();
  g.restore()}
function stars(g,w,h,n,seed){const r=rng(seed);for(let i=0;i<n;i++){const s=r();g.globalAlpha=.35+r()*.6;g.fillStyle=r()<.2?'#ffe3b0':'#e9f0ff';g.beginPath();g.arc(r()*w,Math.pow(r(),1.3)*h,.7+s*s*2.4,0,7);g.fill()}g.globalAlpha=1}
function cliffSet(tod){const P=TOD[tod],L=[];
  let c=cv(1900,1000),g=c.g;paint(g,rect(0,0,1900,1000),grad(P.sky),{size:110,seed:1,v:7,jit:.35,ang:-.06,n:2400,al:.5});
  if(P.sun){glowAt(g,P.sun[0]+230,P.sun[1]+150,430,P.sun[2],.85);g.fillStyle=P.sun[2];g.globalAlpha=.95;g.beginPath();g.arc(P.sun[0]+230,P.sun[1]+150,46,0,7);g.fill();g.globalAlpha=1}
  if(P.moon){stars(g,1900,560,330,4);glowAt(g,560,340,330,'#cfdcff',.6);paint(g,ell(560,340,58,58),'#f6f0d8',{size:20,v:6});for(const q of[[545,325,13],[578,352,9],[560,368,6]]){g.fillStyle='rgba(190,185,190,.5)';g.beginPath();g.arc(...q,0,7);g.fill()}}
  L.push(LAY(paper(c),-230,-150,.12));
  c=cv(2300,520);g=c.g;[[250,190,1.5],[820,300,1.1],[1350,170,1.7],[1950,290,1.25],[1080,390,.8]].forEach((q,i)=>cloud(g,...q,P.cl,20+i));L.push(LAY(c,-430,60,.2,{drift:6}));
  c=cv(2000,520);g=c.g;paint(g,rect(0,130,2000,390),grad([[130,P.sea[0][1]],[250,P.sea[P.sea.length>2?1:0][1]],[480,P.sea[P.sea.length-1][1]]]),{size:46,seed:6,ang:0,jit:.08,v:13,n:2400});
  paint(g,[[0,136,1],[80,104],[210,84],[330,112],[430,132,1]],shaded(...P.far,60,400),{size:26,seed:5});paint(g,[[1450,138,1],[1560,100],[1700,70],[1850,88],[2000,60,1],[2000,138,1]],shaded(...P.far,1450,2000),{size:26,seed:9});
  L.push(LAY(paper(c),-280,480,.3,{sea:1}));
  c=cv(1500,1000);g=c.g; // promontoire du phare
  paint(g,[[470,1000,1],[500,720],[560,600],[640,520],[800,490],[1000,480],[1200,470],[1500,500,1],[1500,1000,1]],(x,y)=>mix(P.cliff[0],P.cliff[1],clamp((x-500)/700*.5+(y-500)/420*.6)),{size:40,seed:12,ang:1.35,v:14});
  paint(g,[[520,640],[590,545],[700,505],[900,480],[1200,462],[1500,488,1],[1500,560,1],[1200,545],[900,552],[700,575],[600,615]],(x,y)=>mix(P.gr[0],P.gr[1],clamp((y-470)/120)),{size:26,seed:13,ang:.1,v:12});
  lighthouse(g,980,505,.86,P,tod!=='day');
  // maisonnette
  paint(g,rect(1090,428,130,80),shaded(...P.stone,1090,1230),{size:22,seed:14,v:7});paint(g,[[1074,432,1],[1100,372,1],[1212,372,1],[1238,432,1]],shaded(...P.band,1080,1230),{size:16,seed:15,ang:.05});paint(g,rect(1142,452,30,26),tod==='day'?'#6b7f98':'#ffcf6e',{size:10,edge:{c:'#4a2f3c',w:4,a:.8}});
  foliage(g,1290,470,70,44,[P.gd[1],P.gd[0],P.gr[0]],31,110,22);foliage(g,840,505,46,20,[P.gd[1],P.gd[0],P.gr[0]],32,60,15);
  L.push(LAY(paper(c),30,120,.62));
  c=cv(2500,560);g=c.g; // herbe du premier plan
  const gy=x=>150-46*Math.sin(x/800+.4)+12*Math.sin(x/170);const top=[];for(let x=0;x<=2500;x+=100)top.push([x,gy(x)]);
  paint(g,[...top,[2500,560,1],[0,560,1]],(x,y)=>mix(P.gr[0],P.gd[1],clamp((y-110)/330)),{size:54,seed:16,ang:(x)=>.08*Math.cos(x/200),v:13,n:2400});
  grass(g,0,2500,gy,[P.gr[0],P.gr[1],P.gd[0]],17,1300,30);for(let k=0;k<5;k++)grass(g,0,2500,x=>gy(x)+50+k*62,[P.gr[0],P.gd[0],P.gr[1]],40+k,260,22);
  // chemin
  paint(g,[[1260,150],[1330,165],[1240,235],[1180,330],[1260,560,1],[930,560,1],[1030,340],[1120,240]],(x,y)=>mix(P.cliff[0],P.cliff[1],clamp((y-120)/500)),{size:34,seed:18,ang:.2,v:12,al:.5});
  flowers(g,40,2450,210,500,tod==='night'?['#8fa3d9','#a68fc9']:['#ffffff','#ffd45e','#f08a9a'],19,130);rock(g,300,300,70,52,P.cliff[0],P.cliff[1],20);rock(g,2010,330,95,70,P.cliff[0],P.cliff[1],21);
  L.push(LAY(paper(c),-530,640,1));
  c=cv(2700,300);g=c.g;grass(g,0,2700,x=>250+20*Math.sin(x/130),[P.gd[1],P.gd[0],dark('#'+hex(P.gd[1]).map(v=>v.toString(16).padStart(2,'0')).join(''))],22,1500,90);L.push(LAY(c,-600,920,1.35,{front:1}));
  return{layers:L,amb:P.amb,light:P.moon?[-1,-1]:[1,-1],rim:P.moon?'rgba(190,210,255,.5)':tod==='dusk'?'rgba(255,196,120,.55)':0,lampAt:[1010-0,0],P}}

function houseSet(){const L=[];let c=cv(1700,1300),g=c.g;const r=rng(7);
  paint(g,rect(0,0,1700,960),(x,y)=>{const d=Math.hypot(x-560,(y-380)*1.1)/900;return mix('#f1c27e','#6e3f45',clamp(d*1.15))},{size:80,seed:1,v:9,ang:.3,jit:1.4,n:1900});
  // pierres apparentes
  for(let i=0;i<34;i++){const x=r()*1700,y=100+r()*760;const d=clamp(Math.hypot(x-560,y-380)/900*1.15);paint(g,ell(x,y,30+r()*26,14+r()*10,0,7),mix('#dca468','#59343f',d),{size:18,seed:i+2,v:9,al:.5})}
  // poutres
  for(const y of[70,150])paint(g,rect(0,y,1700,34),grad([[y,'#8a5634'],[y+34,'#4c2c2a']]),{size:28,seed:y,ang:0,jit:.1,v:11});
  // plancher
  paint(g,rect(0,900,1700,400),(x,y)=>mix('#b9763f','#4b2a30',clamp(Math.abs(x-620)/1100+(y-900)/700)),{size:60,seed:3,ang:0,jit:.08,v:12,n:900});g.strokeStyle='rgba(50,24,28,.55)';g.lineWidth=4;for(const y of[935,985,1050,1130]){g.beginPath();g.moveTo(0,y);g.lineTo(1700,y+3);g.stroke()}for(let i=0;i<22;i++){const x=r()*1700,k=[[900,935],[935,985],[985,1050],[1050,1130]][i%4];g.beginPath();g.moveTo(x,k[0]);g.lineTo(x+(x-850)*.03,k[1]);g.stroke()}
  paint(g,rect(0,884,1700,22),'#5b3430',{size:22,seed:5,ang:0,jit:.1});
  // hublot sur la mer au crépuscule
  paint(g,ell(870,400,142,142,0,12),grad([[250,'#33306e'],[370,'#8c4f8b'],[440,'#f09a6c'],[452,'#6b5490'],[560,'#2d2b62']]),{size:34,seed:6,ang:0,jit:.2,v:7});for(let i=0;i<14;i++){g.fillStyle='rgba(255,240,210,.8)';g.beginPath();g.arc(770+r()*200,290+r()*70,1+r()*1.6,0,7);g.fill()}
  g.lineWidth=26;g.strokeStyle='#7a4a30';g.beginPath();g.arc(870,400,146,0,7);g.stroke();g.lineWidth=7;g.strokeStyle='#c98a50';g.beginPath();g.arc(866,395,148,2.5,5.2);g.stroke();g.lineWidth=12;g.strokeStyle='#6a3e2b';g.beginPath();g.moveTo(870,258);g.lineTo(870,542);g.moveTo(728,400);g.lineTo(1012,400);g.stroke();
  // étagères, livres, bocaux
  for(const[y,x]of[[330,1130],[480,1160],[620,1130]]){paint(g,rect(x,y,430,18),grad([[y,'#a86a3b'],[y+18,'#5a3330']]),{size:20,seed:y,ang:0,jit:.1});let X=x+16;while(X<x+390){const k=r();if(k<.72){const w=14+r()*16,h=52+r()*42;paint(g,rect(X,y-h,w,h),['#a23c3a','#c98a35','#4c7a6b','#4f5f92','#8a5a78','#d9c08a'][(r()*6)|0],{size:14,seed:X|0,ang:1.57,v:9,edge:{c:'#3a1f2a',w:3,a:.6}});X+=w+2}else{const h=40+r()*18;paint(g,ell(X+22,y-h/2,20,h/2,0,8),['#8fb8a8','#d9a85c','#a8c0d0'][(r()*3)|0],{size:12,seed:X|0,edge:{c:'#3a2a3a',w:3,a:.6}});paint(g,rect(X+11,y-h-8,22,10),'#8a5634',{size:8});X+=50}}}
  // poêle
  paint(g,rect(196,120,42,430),shaded('#6a6074','#2f2a40',196,240),{size:22,seed:4,ang:1.57});paint(g,[[120,900,1],[108,640],[130,560],[218,535],[306,560],[330,640],[318,900,1]],shaded('#5f5568','#26213a',110,330),{size:34,seed:9,v:8,edge:{c:'#1c1830',w:7,a:.7}});paint(g,[[160,830,1],[160,735],[218,700],[278,735],[278,830,1]],(x,y)=>mix('#ffdf7a','#e0541f',clamp((y-700)/130+Math.abs(x-218)/120)),{size:22,seed:10,ang:1.4,v:16,edge:{c:'#1c1830',w:10,a:.9}});
  // table et assiette de brioches
  paint(g,rect(1300,740,340,26),grad([[740,'#c1844b'],[766,'#6a3d33']]),{size:26,seed:11,ang:0,jit:.1});for(const x of[1330,1590])paint(g,rect(x,766,26,170),shaded('#8a5634','#4a2a2a',x,x+26),{size:18,seed:x,ang:1.57});for(const q of[[1420,722],[1466,722],[1512,722],[1443,692],[1489,692],[1466,664]])paint(g,ell(q[0],q[1],25,19),(x,y)=>mix('#f0b25a','#a35a24',clamp((y-q[1]+16)/34)),{size:12,seed:q[0],v:8,edge:{c:'#6a3418',w:3,a:.6}});
  // tapis
  paint(g,ell(840,1040,560,74,0,14),(x,y)=>{const d=Math.hypot((x-840)/560,(y-1040)/74);return hex(d>.86?'#e3c07c':d>.62?'#8f3540':d>.4?'#c96a45':'#6d2f45')},{size:20,seed:12,ang:0,jit:.2,v:8,n:1500});
  // carte marine, filet et bouée
  paint(g,[[400,250,1],[590,238,1],[600,380,1],[408,392,1]],'#ecd6a0',{size:26,seed:13,v:8,edge:{c:'#8a5a34',w:4,a:.6}});g.strokeStyle='rgba(120,70,50,.7)';g.lineWidth=3;g.beginPath();g.moveTo(425,340);g.bezierCurveTo(460,270,500,370,570,280);g.stroke();g.setLineDash([7,7]);g.strokeStyle='#b0392f';g.beginPath();g.moveTo(440,290);g.quadraticCurveTo(510,250,560,345);g.stroke();g.setLineDash([]);
  g.lineWidth=26;g.strokeStyle='#e9dcc6';g.beginPath();g.arc(502,520,50,0,7);g.stroke();g.strokeStyle='#c23f36';for(let k=0;k<4;k++){g.beginPath();g.arc(502,520,50,k*1.571,k*1.571+.62);g.stroke()}g.lineWidth=3;g.strokeStyle='rgba(60,30,40,.6)';g.beginPath();g.arc(502,520,64,0,7);g.arc(502,520,37,0,7);g.stroke();
  glowAt(g,218,790,480,'#ff9a4a',.55);glowAt(g,700,240,620,'#ffd28a',.4);
  L.push(LAY(paper(c),-130,-60,1));
  return{layers:L,amb:[1.0,.94,.87],light:[-1,-.8],rim:'rgba(255,170,90,.35)'}}

function forestSet(clear){const L=[];const rep=clear?0:1;let c=cv(1900,1200),g=c.g;
  paint(g,rect(0,0,1900,1200),(x,y)=>{const d=clamp(Math.hypot(x-950,(y-420)*1.15)/900);return mix('#5f93a8','#0e1c3e',Math.pow(d,.75))},{size:110,seed:1,v:8,jit:1.2,n:1700,al:.5});if(clear){stars(g,1900,520,150,8)}glowAt(g,950,360,520,'#a8d8df',.4);
  if(!clear){paint(g,ell(950,330,62,62),'#eef3dc',{size:20,v:5});glowAt(g,950,330,240,'#e4f3e0',.55)}
  L.push(LAY(paper(c),-230,-120,clear?.15:0));
  const row=(w,cs,lf,n,hmin,hmax,tw,base,seed)=>{const c=cv(w,1300,clear?PS:1.15),g=c.g,r=rng(seed);const list=[];for(let i=0;i<n;i++)list.push((i+.5)/n*w+(r()-.5)*w/n*.5);
    for(const x0 of list){if(clear&&Math.abs(x0-w/2)<w*(clear===1?.2:.2))continue;const h=lerp(hmin,hmax,r()),q=(seed*31+x0)|0,wd=tw*(.75+r()*.5);for(const k of rep?[-w,0,w]:[0])tree(g,x0+k,base,h,wd,cs,q,{n:7,w:360,h:210,r:130,c:lf})}return c};
  c=row(2160,['#3a6a84','#26496c'],['#1f4364','#2f5f7a','#4b8391'],9,720,860,26,930,3);paint(c.g,rect(-40,905,2260,420),grad([[905,'#386a80'],[1100,'#1d3b58']]),{size:44,seed:4,ang:0,v:8,n:900});L.push(LAY(paper(c),clear?-360:0,-60,.3,{rep}));
  c=row(2520,['#2f5262','#142743'],['#12283f','#1f4654','#357061'],8,800,930,46,970,14);{const g=c.g;paint(g,rect(-40,945,2620,400),grad([[945,'#2d5a5c'],[1150,'#12263a']]),{size:44,seed:5,ang:0,v:9,n:900});grass(g,0,2520,()=>960,['#3d7566','#23504f'],6,700,34)}L.push(LAY(paper(c),clear?-540:0,-70,.6,{rep}));
  c=cv(2880,520,1.2);g=c.g;const gy=x=>62+14*Math.sin(x/2880*Math.PI*8)+8*Math.sin(x/2880*Math.PI*22);const top=[];for(let x=0;x<=2880;x+=80)top.push([x,gy(x)]);
  paint(g,[...top,[2880,520,1],[0,520,1]],(x,y)=>mix('#5d8a5e','#132436',clamp((y-50)/330+(clear?Math.abs(x-1440)/2600:.05))),{size:54,seed:7,ang:0,jit:.4,v:12,n:2400});paint(g,[[-20,190],[720,150],[1440,180],[2160,150],[2900,190],[2900,300],[2160,330],[1440,300],[720,330],[-20,300]],(x,y)=>mix('#8d8a6c','#3b4452',clamp((y-150)/190)),{size:46,seed:8,ang:0,jit:.2,v:11,al:.5});
  grass(g,0,2880,gy,['#7aa869','#3f6f55','#2a5148'],9,1300,30);for(let k=0;k<4;k++)grass(g,0,2880,()=>130+k*85,['#4a7a58','#2a5148'],60+k,220,22);
  const r=rng(12);for(let i=0;i<9;i++){const x=120+i*310+r()*80,y=100+r()*30;for(let k=0;k<3;k++){const X=x+k*26+r()*8,h=18+r()*22;paint(g,rect(X-4,y-h,8,h),'#d8cfc0',{size:8,seed:i});paint(g,[[X-20,y-h+3,1],[X-13,y-h-14],[X,y-h-20],[X+13,y-h-14],[X+20,y-h+3,1]],['#b8473f','#7d62a8','#4fa0a0'][i%3],{size:9,seed:i+k,edge:{c:'#1c2238',w:2.5,a:.6}})}}
  for(const x of[420,1150,2030,2600])rock(g,x,150,60,42,'#6b8088','#22304a',x);
  if(clear){const x=1440+240;paint(g,ell(x,232,250,52,0,12),(X,Y)=>mix('#1a2138','#5a5a60',clamp(Math.hypot((X-x)/250,(Y-240)/52))),{size:24,seed:20,ang:0,v:9});g.strokeStyle='rgba(190,160,120,.7)';g.lineWidth=6;g.beginPath();g.ellipse(x,236,252,54,0,.1,3.05);g.stroke();for(let i=0;i<7;i++)rock(g,x-270+i*90,215+Math.abs(i-3)*8+(i%2)*62,20+r()*14,15+r()*8,'#8a8584','#333a52',i+40);glowAt(g,x,215,330,'#ffd27a',.35)}
  L.push(LAY(paper(c),clear?-720:0,700,1,{rep}));
  c=cv(3400,1300,1);g=c.g;const F=(x,w)=>{for(const k of rep?[-3400,0,3400]:[0])tree(g,x+k,1290,1290,w,['#14233c','#070d20'],x,null)};if(!clear){F(300,64);F(1900,80)}else{F(560,90);F(2830,100)}
  for(let i=0;i<13;i++){const x=i*270+60;if(clear&&x>1000&&x<2400)continue;foliage(g,x,1270,170,75,['#081022','#0e1c33','#17304a'],i+70,80,40)}
  if(!clear)for(let i=0;i<8;i++)foliage(g,i*430+100,10,230,80,['#081022','#0e1c33','#15293f'],i+90,80,44);
  L.push(LAY(c,clear?-980:0,-140,1.45,{rep,front:1}));
  return{layers:L,amb:[.70,.78,.95],light:[.6,-1],rim:'rgba(170,225,240,.45)'}}

function lampSet(){const L=[];let c=cv(1900,1200),g=c.g;const N=TOD.night;paint(g,rect(0,0,1900,1200),grad([[0,'#0a1030'],[420,'#1d2c62'],[700,'#4b5f95'],[820,'#7f86ad'],[826,'#24386a'],[1200,'#101a3c']]),{size:100,seed:2,v:8,jit:.4,n:1700});stars(g,1900,700,260,9);cloud(g,420,560,1.6,N.cl,5);cloud(g,1400,640,1.9,N.cl,6);L.push(LAY(paper(c),-230,-60,.25));
  c=cv(1800,1300);g=c.g;const w=(p,a,b,o={})=>paint(g,p,shaded(a,b,p[0][0],p[0][0]+60),{size:24,seed:p[0][0]|0,ang:1.57,v:9,...o});
  // verrière : montants
  for(const x of[90,440,820,1200,1560])w(rect(x,120,34,760),'#7d6a72','#352b46');paint(g,rect(0,0,1800,140),grad([[0,'#2f2440'],[140,'#6a4e58']]),{size:44,seed:3,ang:0,v:9});for(let i=0;i<9;i++){g.strokeStyle='rgba(30,18,42,.6)';g.lineWidth=8;g.beginPath();g.moveTo(880,-200);g.lineTo(i*225,140);g.stroke()}
  paint(g,rect(0,470,1800,18),'#594a5c',{size:16,ang:0,jit:.1});paint(g,rect(0,760,1800,150),grad([[760,'#93747a'],[910,'#463a55']]),{size:34,seed:5,ang:0,v:10});for(let x=40;x<1800;x+=86){g.fillStyle='rgba(215,170,120,.7)';g.beginPath();g.arc(x,782,6,0,7);g.fill();g.beginPath();g.arc(x,884,6,0,7);g.fill()}
  paint(g,rect(0,900,1800,400),(x,y)=>mix('#a5805f','#33283f',clamp(Math.abs(x-900)/1100+(y-900)/500)),{size:50,seed:6,ang:0,jit:.15,v:10,n:900});for(const y of[940,995,1065]){g.strokeStyle='rgba(40,24,42,.5)';g.lineWidth=4;g.beginPath();g.moveTo(0,y);g.lineTo(1800,y);g.stroke()}
  // porte ouverte sur l'escalier
  paint(g,[[1555,910,1],[1555,560],[1640,500],[1725,560],[1725,910,1]],grad([[500,'#151530'],[910,'#2f2a4a']]),{size:30,seed:7,edge:{c:'#8a6a5e',w:20,a:1}});for(let i=0;i<4;i++)paint(g,rect(1566+i*8,880-i*34,150-i*16,30),mix('#6a5a6e','#2a2442',i/4),{size:18,seed:i,ang:0,jit:.1});
  // socle de la lampe
  paint(g,[[720,990,1],[752,900],[790,850,1],[1010,850,1],[1048,900],[1080,990,1]],shaded('#b98a45','#4a2f45',730,1080),{size:30,seed:8,ang:0,v:12,edge:{c:'#2c1a33',w:6,a:.6}});for(const x of[800,900,1000]){paint(g,ell(x,925,27,27,0,12),shaded('#e0b45c','#7a4b35',x-26,x+26),{size:12,seed:x,edge:{c:'#3a2233',w:4,a:.7}});g.fillStyle='#3a2233';g.beginPath();g.arc(x,925,7,0,7);g.fill()}
  L.push(LAY(paper(c),-180,-40,1));return{layers:L,amb:[.86,.82,.95],light:[-.6,-1],rim:'rgba(255,205,120,.4)'}}
function skySet(){const L=[];let c=cv(1800,2200,1.1),g=c.g;paint(g,rect(0,0,1800,2200),grad([[0,'#070b28'],[900,'#16245a'],[1700,'#3a5592'],[2200,'#8d7fae']]),{size:130,seed:2,v:7,jit:.5,n:2200,al:.5});stars(g,1800,1900,520,10);const r=rng(3);for(let i=0;i<150;i++){const t=r();dab(g,200+t*1400+(r()-.5)*260,1100-t*900+(r()-.5)*260,170,60,-.6,[70,80,150],.12,r)}L.push(LAY(paper(c),-180,-1050,.0,{rise:.45}));
  c=cv(2000,900);g=c.g;for(let i=0;i<9;i++)cloud(g,120+i*230,420+(i%3)*110,2.1+(i%2)*.6,['#26366c','#4a5f9a','#8f9bc9'],i+30);L.push(LAY(c,-280,420,.4,{rise:1.2}));
  c=cv(2200,900);g=c.g;for(let i=0;i<8;i++)cloud(g,120+i*290,560+(i%2)*130,2.9,['#1a2854','#344a86','#6d7fb6'],i+50);L.push(LAY(c,-380,620,.8,{rise:2,front:1}));return{layers:L,amb:[.95,.95,1],light:[0,-1],rim:0}}
function titleSet(){const c=cv(1700,1300),g=c.g;paint(g,rect(0,0,1700,1300),(x,y)=>mix('#3b4d94','#0f1540',clamp(Math.hypot(x-850,y-650)/850)),{size:120,seed:2,v:9,jit:3,n:1600});stars(g,1700,1200,170,3);cloud(g,280,1160,2.4,TOD.night.cl,4);cloud(g,1330,1190,2.8,TOD.night.cl,8);cloud(g,820,1230,2.6,TOD.night.cl,9);return{layers:[LAY(paper(c),-130,-110,1)],amb:[1,1,1],light:[-1,-1]}}
const SETS={cliffDay:()=>cliffSet('day'),cliffDusk:()=>cliffSet('dusk'),cliffNight:()=>cliffSet('night'),house:houseSet,forest:()=>forestSet(0),clearing:()=>forestSet(1),lamp:lampSet,sky:skySet,titlecard:titleSet,credits:titleSet};
const BG={};const getBG=n=>BG[n]||(BG[n]=SETS[n]());
