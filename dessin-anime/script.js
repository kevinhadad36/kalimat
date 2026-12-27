// Scénario : chaque "beat" = une réplique (say) ou une action muette (d secondes).
// Acteurs M=Mirabelle B=Barnabé G=Gaspard L=Lumi. cam=[x,y,zoom], ct=durée du mouvement (0 = coupe).
(function(root){
const S=[];
const say=(w,txt,o={})=>({say:w,txt,...o});
const act=(d,o={})=>({d,...o});

// ───────── GÉNÉRIQUE
S.push({id:'gen1',bg:'cliffDay',actors:{},beats:[
  act(4.6,{cam:[1000,330,1.25],to:[720,540,1.0],ct:4.6,sfx:[['gulls',.3]]})]});
S.push({id:'gen2',bg:'cliffDay',card:['Mirabelle','#f4b72c'],actors:{M:{x:80,y:930,s:1.35,turn:.8,e:'joy',run:1}},beats:[
  act(2.0,{cam:[640,600,1.15],M:{x:720,T:2.0,e:'joy',pose:'run'}}),
  act(2.4,{M:{e:'laugh',pose:'cheer',turn:.2,jump:1},cam:[720,640,1.5],ct:.5,sfx:[['boing',0]]})]});
S.push({id:'gen3',bg:'house',card:['Barnabé','#e4572e'],actors:{B:{x:720,y:950,s:1.3,turn:.2,e:'joy',pose:'plate'}},beats:[
  act(2.4,{cam:[720,600,1.15],fx:{stack:1},B:{e:'worry',lean:.12,t:.8}}),
  act(2.0,{B:{e:'laugh',lean:-.05},cam:[720,560,1.35],ct:.5})]});
S.push({id:'gen4',bg:'house',card:['Gaspard','#59a83f'],actors:{G:{x:720,y:950,s:1.75,turn:.3,e:'determined',pose:'work'}},beats:[
  act(1.9,{cam:[720,740,1.5],fx:{gadget:1},sfx:[['ratchet',.2]]}),
  act(2.5,{fx:{gadget:2,flash:1,soot:1},G:{e:'dizzy',pose:'rest',sq:.25},cam:[720,740,1.65],ct:.15,sfx:[['boom',0]]})]});
S.push({id:'gen5',bg:'cliffDay',logo:1,actors:{B:{x:930,y:950,s:1.25,turn:-.3,e:'joy',pose:'wave'},M:{x:700,y:965,s:1.25,turn:.1,e:'joy',pose:'cheer'},G:{x:500,y:975,s:1.35,turn:.3,e:'smug',pose:'hips'}},beats:[
  act(2.2,{cam:[720,560,1.0],to:[720,540,1.05],ct:5,M:{jump:1},B:{jump:1},G:{e:'joy'}}),
  act(3.6,{G:{e:'laugh',pose:'cheer',jump:1},M:{e:'laugh'},B:{e:'laugh'},sfx:[['twinkle',0]]})]});
S.push({id:'title',bg:'titlecard',actors:{},beats:[
  act(.7,{cam:[720,540,1],to:[720,540,1.05],ct:6,sfx:[['twinkle',.1]]}),
  say('N',"L'étoile tombée.",{post:1.7})]});

// ───────── 1. LA FALAISE AU CRÉPUSCULE
S.push({id:'cliff',bg:'cliffDusk',music:'calm',iris:1,actors:{
  B:{x:930,y:950,s:1.25,turn:-.4,e:'tender',pose:'rest'},M:{x:680,y:970,s:1.25,turn:.6,e:'neutral',pose:'rest'},G:{x:480,y:985,s:1.35,turn:.5,e:'neutral',pose:'back'}},beats:[
  say('N',"Ce soir-là, au bout du monde, le vieux phare s'éveillait doucement.",{pre:.7,post:.4,cam:[980,330,1.35],to:[740,560,1.02],ct:5.5}),
  say('M',"Regardez ! La toute première étoile !",{cam:[690,700,1.75],M:{e:'joy',pose:'pointUp',look:[.6,-.8]},fx:{star:1},post:.3}),
  act(1.5,{cam:[560,200,1.7],sfx:[['twinkle',.1]],fx:{starTw:1}}),
  say('B',"Oh... elle est jolie. On dirait une miette de brioche.",{cam:[920,620,1.8],M:{pose:'rest'},B:{e:'tender',look:[-.5,-.8],pose:'belly'}}),
  say('G',"Une miette ? Barnabé, c'est une boule de gaz, à six mille degrés !",{cam:[490,790,2.0],G:{e:'angry',pose:'lecture',turn:.7,look:[.6,-.3]},B:{look:[-.4,.2],turn:-.7}}),
  say('B',"Alors, c'est une brioche trop cuite.",{cam:[720,640,1.3],B:{e:'smug',pose:'shrug',look:[-.6,0]},G:{e:'annoyed',pose:'rest'},M:{e:'laugh',turn:.5},post:.7}),
  act(1.0,{cam:[560,200,1.7],fx:{starShake:1},sfx:[['wobble',0]]}),
  act(1.7,{cam:[720,520,1],fx:{fall:1},FT:1.5,M:{e:'surprise',turn:-.3,look:[-.6,-.6],pose:'gasp'},B:{e:'fear',turn:-.7,pose:'scared',look:[-.6,-.6]},G:{e:'surprise',turn:-.4,look:[-.6,-.6],pose:'rest'},sfx:[['fall',0]]}),
  act(1.6,{fx:{flash:1,shake:1},M:{sq:.15},B:{x:300,T:.7,run:1,e:'fear',look:[.5,0],turn:.5,duck:1},sfx:[['boom',0],['boing',.75]]}),
  act(1.5,{cam:[400,740,1.7],G:{e:'annoyed',turn:-.6,look:[-.7,-.4]},B:{e:'worry',pose:'scared'}}),
  say('G',"Elle est tombée dans la forêt des Murmures.",{cam:[500,780,1.7],G:{e:'worry',pose:'chin',turn:.5,look:[.4,-.2]}}),
  say('M',"Alors, qu'est-ce qu'on attend ?",{cam:[690,700,1.9],M:{e:'determined',pose:'fist',turn:-.3,look:[-.5,0]}}),
  say('B',"Euh... le petit déjeuner ?",{cam:[400,730,1.75],B:{e:'worry',pose:'shrug',duck:.3,look:[.5,.1]},G:{e:'annoyed',turn:-.5,look:[-.6,-.4]},post:.8})]});

// ───────── 2. DANS LE PHARE
S.push({id:'house',bg:'house',music:'comic',wipe:1,actors:{
  G:{x:420,y:960,s:1.5,turn:.5,e:'smug',pose:'hold'},M:{x:740,y:965,s:1.3,turn:-.3,e:'neutral',pose:'rest'},B:{x:1040,y:950,s:1.3,turn:-.5,e:'worry',pose:'fidget'}},beats:[
  act(.9,{cam:[720,560,1.0],to:[720,580,1.06],ct:4,fx:{net:1}}),
  say('G',"Carte, boussole... et mon attrape-étoile automatique !",{G:{e:'joy',pose:'present'},post:.35}),
  act(1.5,{cam:[430,740,1.7],G:{e:'surprise',sq:.2,pose:'handsUp'},fx:{net:2},FT:.18,sfx:[['spring',0]],M:{e:'surprise'},B:{e:'surprise'}}),
  say('G',"Il est encore... en rodage.",{G:{e:'annoyed',pose:'rest',look:[.3,.1],turn:.2},post:.6}),
  say('B',"Et s'il y a des monstres, dans la forêt ?",{cam:[1040,610,1.7],fx:{net:0},G:{x:330,e:'neutral'},B:{e:'fear',pose:'scared',look:[-.5,.3]},M:{e:'worry',turn:.6}}),
  say('M',"Si tu as peur, tiens ma main. Moi aussi, j'ai un peu peur.",{cam:[830,690,1.6],M:{x:810,T:.8,e:'tender',pose:'offer',turn:.7,look:[.6,-.5]},B:{e:'worry',pose:'rest'}}),
  say('B',"Toi ? Tu as peur ?",{cam:[1050,600,2.0],B:{e:'surprise',look:[-.5,.4],pose:'rest'},post:.3}),
  say('M',"Bien sûr. Le courage, c'est avoir peur... et y aller quand même.",{cam:[815,710,2.1],M:{e:'tender',pose:'heart',look:[.5,-.5]},post:.5}),
  say('B',"Alors, j'emporte la lanterne. Et six brioches !",{cam:[760,600,1.15],B:{e:'determined',pose:'lantern',look:[-.4,.1]},M:{x:650,T:.7,e:'joy',pose:'cheer',jump:1},G:{e:'laugh',turn:.6},fx:{lantern:1},post:.7})]});

// ───────── 3. LA FORÊT DES MURMURES
S.push({id:'forest',bg:'forest',music:'mystery',wipe:1,follow:1,actors:{
  B:{x:215,y:965,s:1.25,turn:.6,e:'fear',pose:'lantern',look:[.4,0]},M:{x:570,y:975,s:1.25,turn:.75,e:'neutral',pose:'rest'},G:{x:790,y:985,s:1.35,turn:.75,e:'neutral',pose:'back'}},beats:[
  act(3.2,{lin:1,cam:[620,540,1.0],to:[1110,560,1.05],ct:3.2,B:{x:675,T:3.2},M:{x:1040,T:3.2},G:{x:1270,T:3.2},fx:{lantern:1},sfx:[['owl',.8],['steps',0]]}),
  say('B',"Vous avez entendu ?",{cam:[730,640,1.7],B:{e:'fear',turn:-.2,look:[-.8,0]},pre:.4}),
  say('G',"C'est le vent.",{cam:[1240,790,1.9],G:{e:'annoyed',turn:-.6,pose:'hips'},pre:.1}),
  act(1.0,{cam:[1000,600,1.2],B:{e:'worry',turn:.5,look:[.3,.5]},sfx:[['grumble',.1]],M:{turn:-.6}}),
  say('B',"Et ça ?",{B:{look:[.5,.2]},pre:.1}),
  say('G',"Ça, c'est ton ventre.",{G:{e:'smug',pose:'lecture'},cam:[1130,680,1.5],post:.6}),
  act(1.9,{cam:[1040,480,1.0],fx:{eyes:1},FT:.8,sfx:[['sting',.3]],M:{e:'neutral',turn:0},G:{e:'neutral',turn:0,pose:'rest'},B:{e:'neutral'}}),
  say('G',"Des yeux ! Des dizaines d'yeux !",{cam:[1040,700,1.35],G:{e:'fear',pose:'handsUp',turn:-.2,look:[0,-.8],tremble:1},B:{e:'fear',pose:'scared',tremble:1,look:[.3,-.6]},M:{e:'surprise',look:[0,-.7]}}),
  say('B',"Aaaah !",{cam:[700,630,2.1],B:{e:'scream',turn:0,look:[0,0]},post:.2}),
  say('M',"Attendez... ce sont des lucioles !",{cam:[1040,560,1.15],M:{e:'joy',pose:'offerUp',look:[.3,-.8]},fx:{flies:1},FT:1.5,B:{e:'surprise',tremble:0,pose:'rest'},G:{e:'surprise',tremble:0,pose:'rest'},sfx:[['twinkle',.8]]}),
  act(1.3,{cam:[1040,480,1.0],B:{e:'tender',look:[0,-.7]},G:{e:'joy'}}),
  say('M',"Elles nous montrent le chemin !",{cam:[1080,600,1.25],to:[1500,600,1.25],ct:3.2,lin:1,M:{x:1500,T:3,turn:.8,e:'joy',pose:'point'},B:{x:1140,T:3,turn:.7,pose:'lantern',e:'neutral'},G:{x:1760,T:3,turn:.8},sfx:[['steps',0]],post:.8})]});

// ───────── 4. LA CLAIRIÈRE
S.push({id:'clear',bg:'clearing',music:'tender',wipe:1,actors:{
  L:{x:960,y:905,s:1.0,turn:-.2,e:'cry',glow:.35,pose:'rest'},M:{x:-60,y:965,s:1.25,turn:.7,e:'surprise',pose:'rest'},B:{x:-300,y:955,s:1.25,turn:.7,e:'worry',pose:'lantern'},G:{x:-420,y:985,s:1.35,turn:.6,e:'surprise',pose:'rest'}},beats:[
  act(2.8,{cam:[960,760,1.9],to:[720,560,1.0],ct:2.6,fx:{lantern:1},sfx:[['sob',.2]],M:{x:610,T:2.8},B:{x:300,T:2.9},G:{x:130,T:2.9}}),
  say('M',"Bonsoir, petite étoile. Tu t'es fait mal ?",{cam:[770,740,1.5],M:{e:'tender',pose:'offer',x:700,T:.9,look:[.6,.3]},L:{e:'sad',look:[-.7,-.4],turn:-.5}}),
  say('L',"Un peu... Je m'appelle Lumi.",{cam:[950,800,2.1],L:{e:'sad',look:[-.6,-.5]},post:.3}),
  say('M',"Moi, c'est Mirabelle. Et voici Gaspard, et Barnabé.",{cam:[560,680,1.2],M:{e:'joy',pose:'heart',look:[.5,.3]},B:{e:'tender',pose:'waveL'},G:{e:'joy',pose:'wave'},post:.4}),
  say('L',"J'ai glissé de ma constellation... et ma lumière s'éteint.",{cam:[950,800,2.3],L:{e:'cry',glow:.2},post:.3}),
  say('L',"Si je ne rentre pas avant l'aube, je deviendrai un caillou.",{cam:[850,740,1.6],L:{e:'sad',look:[-.6,-.5]},M:{e:'sad',pose:'heart'},post:.3}),
  say('B',"Un caillou ? Oh non... Tiens. C'est ma dernière brioche.",{cam:[640,680,1.25],B:{x:470,T:1.4,e:'sad',pose:'brioche',look:[.6,.4]},M:{x:730,T:.6,e:'worry',turn:-.2},fx:{lantern:0,brioche:1},post:.4}),
  say('L',"Oh ! C'est tout chaud !",{cam:[950,800,2.2],fx:{brioche:2},L:{e:'joy',glow:.6,pose:'eat'},sfx:[['twinkle',0]],post:.4}),
  say('G',"J'ai la solution : la catapulte !",{cam:[260,790,1.7],G:{x:240,T:.5,e:'determined',pose:'pointUp',look:[.4,-.3]},B:{x:480,e:'surprise',turn:-.6},M:{e:'surprise',turn:-.6},post:.4})]});

// ───────── 5. LA CATAPULTE
S.push({id:'cata',bg:'clearing',music:'comic',wipe:1,actors:{
  L:{x:1160,y:925,s:.95,turn:-.4,e:'worry',glow:.45,pose:'rest'},M:{x:990,y:965,s:1.25,turn:-.6,e:'worry',pose:'rest'},B:{x:200,y:955,s:1.25,turn:.6,e:'worry',pose:'rest'},G:{x:560,y:985,s:1.35,turn:.4,e:'smug',pose:'hips'}},beats:[
  say('G',"Angle parfait ! Trois... deux... un...",{cam:[720,600,1.08],fx:{cata:1},G:{pose:'lecture',e:'determined'},post:.1}),
  act(1.0,{cam:[600,780,1.8],ct:.2,G:{e:'surprise',look:[0,.8],pose:'rest',turn:0},sfx:[['creak',0]]}),
  act(1.8,{cam:[720,470,1.0],ct:.1,fx:{cata:2,launch:1},FT:1.5,G:{e:'scream',pose:'handsUp'},M:{e:'surprise',look:[-.3,-.9],pose:'gasp'},B:{e:'surprise',look:[.4,-.9],pose:'scared'},L:{e:'surprise',look:[-.2,-.9]},sfx:[['spring',0],['fallup',.1],['crash',1.35]]}),
  act(.9,{fx:{shake:1}}),
  say('G',"Erreur... de calcul.",{cam:[1130,300,1.9],G:{e:'dizzy',pose:'dangle'},post:.7}),
  say('M',"Les amis ! Le phare ! Sa lumière monte jusqu'au ciel !",{cam:[830,650,1.45],fx:{beam:1},M:{e:'joy',pose:'pointUp',turn:-.5,look:[-.6,-.7]},L:{e:'surprise',look:[-.6,-.6]},B:{e:'surprise',turn:.2}}),
  act(1.5,{cam:[420,330,1.6],to:[380,300,1.75],ct:1.6}),
  say('G',"Un chemin de lumière... mais oui ! C'est génial !",{cam:[1130,310,1.8],G:{e:'joy',pose:'handsUp'},post:.6})]});

// ───────── 5b. LE RETOUR
S.push({id:'back',bg:'forest',music:'tense',wipe:1,follow:1,actors:{
  L:{x:330,y:760,s:.62,turn:.5,e:'sad',glow:.4,pose:'rest',ride:'B'},B:{x:300,y:965,s:1.25,turn:.75,e:'worry',pose:'run'},M:{x:620,y:975,s:1.25,turn:.8,e:'determined',pose:'run'},G:{x:850,y:985,s:1.35,turn:.8,e:'determined',pose:'run'}},beats:[
  act(3.4,{lin:1,cam:[640,540,1.0],to:[1660,560,1.05],ct:3.4,fx:{flies:1},B:{x:1330,T:3.4,run:1},M:{x:1660,T:3.4,run:1},G:{x:1900,T:3.4,run:1},sfx:[['steps',0]]}),
  say('B',"Tiens bon, Lumi ! On arrive !",{cam:[1420,590,1.5],to:[1960,590,1.5],lin:1,ct:3.2,B:{x:1960,T:3.2,run:1,e:'determined'},M:{x:2320,T:3.2,run:1},G:{x:2600,T:3.2,run:1},L:{glow:.3,look:[.3,.4]},sfx:[['steps',0]],pre:.6,post:.8}),
  say('L',"Je me sens... toute froide.",{cam:[1970,490,2.0],to:[2330,490,2.0],lin:1,ct:3.4,B:{x:2330,T:3.4,run:1,e:'worry',look:[-.2,-.6]},M:{x:2700,T:3.4},G:{x:3000,T:3.4},L:{glow:.18,e:'sleepy',look:[0,.3]},pre:.4,post:.8}),
  say('M',"Plus vite ! Le jour se lève bientôt !",{cam:[2740,640,1.4],to:[3300,640,1.4],lin:1,ct:3.4,B:{x:3000,T:3.4,run:1,e:'determined'},M:{x:3330,T:3.4,run:1,turn:.4,look:[-.3,0],e:'worry'},G:{x:3700,T:3.4,run:1},pre:.4,post:.8,sfx:[['steps',0]]})]});
S.push({id:'foot',bg:'cliffNight',music:'tense',wipe:1,actors:{
  L:{x:620,y:700,s:.6,turn:.3,e:'sleepy',glow:.2,pose:'rest',ride:'B'},B:{x:600,y:955,s:1.25,turn:.6,e:'surprise',pose:'rest',look:[.5,-.8]},M:{x:830,y:970,s:1.25,turn:.6,e:'determined',pose:'fist',look:[.5,-.8]},G:{x:390,y:985,s:1.35,turn:.6,e:'neutral',pose:'chin',look:[.5,-.8]}},beats:[
  act(2.4,{cam:[1000,420,1.5],to:[1020,240,1.6],ct:2.4,fx:{beam:1}}),
  say('B',"Il y a combien de marches, déjà ?",{cam:[620,600,1.45],B:{e:'worry',turn:-.4,look:[-.5,.4]},post:.4}),
  say('G',"Trois cent douze.",{cam:[400,800,1.9],G:{e:'smug',pose:'lecture',look:[.4,-.5]},post:.4}),
  say('B',"Trois cent douze ?!",{cam:[600,570,1.85],B:{e:'scream',turn:0,look:[0,0]},post:.9})]});

// ───────── 6. LA LANTERNE DU PHARE
S.push({id:'lamp',bg:'lamp',music:'tense',wipe:1,actors:{
  B:{x:1290,y:965,s:1.3,turn:-.5,e:'fear',pose:'scared'},M:{x:560,y:975,s:1.25,turn:.6,e:'worry',pose:'push'},G:{x:330,y:985,s:1.35,turn:.5,e:'worry',pose:'push'},L:{x:985,y:930,s:.8,turn:-.4,e:'sad',glow:.2,pose:'rest'}},beats:[
  act(1.6,{cam:[720,540,1.0],to:[700,570,1.08],ct:5,fx:{wind:1},sfx:[['wind',0],['creak',.4]],M:{e:'strain'},G:{e:'strain'}}),
  say('G',"Catastrophe ! Le mécanisme est coincé !",{G:{e:'worry',pose:'handsUp',turn:.5},M:{e:'worry',turn:-.4},cam:[430,740,1.6]}),
  say('M',"Il faut lever la lentille vers le ciel ! Mais elle est trop lourde !",{cam:[620,650,1.4],M:{e:'strain',pose:'push',turn:.7},G:{e:'strain',pose:'push'},sfx:[['creak',.6]]}),
  say('L',"Mes amis... l'aube arrive...",{cam:[985,810,2.4],L:{e:'sad',glow:.06,sq:.12},fx:{dawn:.35},pre:.2,post:.5}),
  say('B',"C'est haut... c'est très, très haut...",{cam:[1180,620,1.7],B:{e:'fear',tremble:1,look:[.6,.7],turn:.3},post:.4}),
  act(1.5,{cam:[1290,560,2.5],to:[1290,560,2.75],ct:1.5,B:{e:'sad',tremble:0,look:[-.7,.4],turn:-.4}}),
  say('B',"J'ai peur. Mais j'y vais quand même !",{B:{e:'determined',look:[-.6,0],pose:'fist'},sfx:[['heart',0]],cam:[1290,560,2.75],post:.35}),
  act(1.3,{cam:[800,580,1.08],ct:.4,B:{x:905,T:1.0,run:1,turn:-.7,pose:'push',e:'angry'},L:{x:1180,T:.7,e:'surprise',look:[-.5,-.4]},M:{e:'surprise',pose:'rest',x:470},G:{x:260,e:'surprise',pose:'rest'},sfx:[['steps',0]]}),
  act(2.3,{cam:[860,590,1.6],to:[840,560,1.75],ct:2.3,B:{e:'strain',sq:.08,tremble:1},fx:{tilt:1},FT:2.2,sfx:[['creak',0],['ratchet',.7]]}),
  act(1.8,{cam:[720,480,1.0],ct:.2,fx:{beamUp:1,flash:1,wind:0},FT:.5,B:{e:'surprise',tremble:0,look:[-.3,-.9],pose:'handsUp'},M:{e:'joy',look:[.4,-.9]},G:{e:'joy',look:[.4,-.9],pose:'cheer'},L:{e:'joy',glow:.7,look:[-.4,-.8]},sfx:[['whoosh',0],['twinkle',.3]]}),
  say('M',"Barnabé, tu as réussi !",{cam:[690,620,1.35],M:{x:640,T:.7,e:'laugh',pose:'hug',turn:.7},B:{e:'laugh',turn:-.5,pose:'belly',look:[-.4,.3]},G:{e:'laugh',jump:1},post:.6})]});

S.push({id:'bye',bg:'lamp',music:'tender',actors:{
  B:{x:560,y:965,s:1.3,turn:.6,e:'tender',pose:'rest',look:[.6,.4]},M:{x:330,y:975,s:1.25,turn:.6,e:'tender',pose:'rest',look:[.6,.2]},G:{x:150,y:985,s:1.35,turn:.6,e:'tender',pose:'rest',look:[.6,-.1]},L:{x:930,y:930,s:.9,turn:-.5,e:'tender',glow:.8,pose:'rest',look:[-.6,-.4]}},beats:[
  say('L',"Vous allez me manquer, mes amis.",{cam:[700,620,1.15],fx:{beamUp:1,tilted:1,dawn:.35},pre:.6,post:.4}),
  say('B',"Tiens. Une brioche, pour la route.",{cam:[700,680,1.45],B:{x:690,T:1,pose:'brioche',e:'tender'},fx:{brioche:1},post:.3}),
  say('M',"Mais... tu avais dit que c'était la dernière !",{cam:[360,700,1.7],M:{e:'surprise',pose:'hips',look:[.6,-.4]},post:.3}),
  say('B',"J'ai peut-être mal compté.",{cam:[700,590,2.0],B:{e:'smug',turn:-.4,look:[-.5,.2],pose:'shrug'},fx:{brioche:3},L:{e:'laugh'},post:.9})]});

// ───────── 7. L'ENVOL
S.push({id:'sky',bg:'sky',music:'triumph',wipe:1,actors:{L:{x:720,y:760,s:1.25,turn:0,e:'joy',glow:.9,pose:'cheer',float:1}},beats:[
  say('L',"Merci, Mirabelle. Merci, Gaspard. Et merci, Barnabé !",{cam:[720,600,1.3],to:[720,560,1.1],ct:5,fx:{rise:.4},FT:6,L:{e:'tender',look:[0,.6],glow:1},pre:.5,post:.3}),
  act(2.6,{fx:{rise:1},FT:2.6,L:{e:'laugh',y:330,T:2.5,s:.6},cam:[720,500,1.0],ct:1.2,sfx:[['whoosh',.1]]}),
  act(3.6,{fx:{constel:1,flash:.6},FT:2.6,L:{y:300,s:.32,e:'joy',T:.8},sfx:[['twinkle',0],['chime',.9]]})]});

// ───────── 8. ÉPILOGUE
S.push({id:'end',bg:'cliffNight',music:'calm',actors:{
  B:{x:920,y:950,s:1.25,turn:-.2,e:'tender',pose:'belly',look:[-.2,-.8]},M:{x:700,y:965,s:1.25,turn:.1,e:'tender',pose:'rest',look:[-.1,-.8]},G:{x:500,y:980,s:1.35,turn:.2,e:'joy',pose:'rest',look:[.1,-.8]}},beats:[
  act(1.8,{cam:[720,330,1.15],to:[720,540,1.0],ct:2.8,fx:{constel:1}}),
  say('G',"Regardez ! Une nouvelle constellation !",{cam:[600,660,1.4],G:{e:'joy',pose:'pointUp'},M:{e:'joy'}}),
  say('B',"On dirait... une brioche !",{cam:[900,620,1.75],B:{e:'joy',pose:'heart',look:[-.3,-.7]},pre:.4,post:.3}),
  act(2.6,{cam:[720,660,1.3],B:{e:'laugh',pose:'belly'},M:{e:'laugh',turn:.4},G:{e:'laugh',pose:'belly',turn:.5},sfx:[['laughs',.1]]}),
  say('M',"Bonne nuit, petite étoile.",{cam:[700,690,1.9],M:{e:'tender',pose:'wave',turn:-.1,look:[-.2,-.8]},B:{e:'tender'},G:{e:'tender',pose:'rest'},post:.5}),
  say('N',"Et depuis cette nuit, quand un marin se perd en mer... une petite étoile lui montre le chemin.",{cam:[720,540,1.0],to:[700,470,1.07],ct:7,M:{pose:'rest'},post:.5}),
  act(1.8,{fx:{wink:1},FT:.5,sfx:[['twinkle',0]]})]});
S.push({id:'credits',bg:'credits',iris:2,actors:{},beats:[act(16,{cam:[720,540,1]})]});

// chronologie absolue ; durs = {index_de_réplique: secondes}
function timeline(durs,PAD=0.48920){let t=0,n=0;const lines=[];
  for(const sc of S){sc.t0=t;for(const b of sc.beats){b.t=t;
    if(b.say){const D=durs?durs[n]:3;const pre=(b.pre??.15)+PAD*.4,post=(b.post??.25)+PAD*.6;b.line=n;b.voiceT=t+pre;b.dur=pre+D+post;lines.push({i:n,who:b.say,txt:b.txt,t:b.voiceT,d:D});n++;}
    else b.dur=b.d;
    t+=b.dur;} sc.t1=t;}
  return {scenes:S,lines,total:t};}
const api={S,timeline};
if(typeof module!=='undefined')module.exports=api;else root.SCRIPT=api;
})(typeof window!=='undefined'?window:globalThis);
