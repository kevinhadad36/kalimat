// Nourou & Kitabou — « La lanterne éteinte ». N=Nourou K=Kitabou M=Maryam Y=Youssouf P=maman ; E,F,H=habitants
(function(root){
const S=[];const say=(w,txt,o={})=>({say:w,txt,...o}),act=(d,o={})=>({d,...o});
const SAL='Assalam alaykoum',WAL='Wa alaykoum assalam';
S.push({id:'logo',bg:'arch',actors:{N:{x:470,y:1000,s:1.62,turn:.25,e:'joy',pose:'thumb'},K:{x:970,y:1000,s:1.62,turn:-.25,e:'joy',pose:'wave'}},beats:[
  act(2.6,{cam:[720,560,1.0],to:[720,540,1.05],ct:5.4,N:{e:'laugh',jump:1},K:{e:'laugh',jump:1},sfx:[['twinkle',.3]]}),
  act(2.8,{fx:{title:1},K:{pose:'thumb'},sfx:[['twinkle',.1]]})]});

// ───── SCÈNE 1
S.push({id:'village',bg:'villageSoir',music:'calm',wipe:1,actors:{E:{x:980,y:800,s:.62,turn:.7,e:'joy',pose:'rest'},F:{x:1240,y:805,s:.6,turn:-.7,e:'laugh',pose:'cheer'},H:{x:420,y:775,s:.66,turn:-.8,e:'neutral',pose:'rest'},
  K:{x:-330,y:960,s:1.2,turn:.6,e:'neutral',pose:'rest'},N:{x:-120,y:980,s:1.2,turn:.7,e:'joy',pose:'rest'},M:{x:1650,y:970,s:1.2,turn:-.8,e:'joy',pose:'rest'}},beats:[
  act(3.6,{cam:[1020,400,1.45],to:[720,540,1.0],ct:4.4,fx:{windows:1},FT:4,N:{x:560,T:4.2},K:{x:300,T:4.2},H:{x:120,T:5},E:{jump:1},F:{jump:1},sfx:[['birds',.2]]}),
  say('N',"Ahhh ! Quelle belle journée à Madinat Al-Ilm !",{p:"Ahhh ! Quelle belle journée à Madinate al ilm !",N:{pose:'cheer',e:'laugh'},cam:[520,720,1.45],ct:.9}),
  say('K',"Tu sais, Nourou, tu dis ça presque tous les jours !",{K:{e:'smug',pose:'lecture',look:[.6,0]},N:{pose:'rest',e:'neutral',turn:-.4,look:[-.6,0]},cam:[420,740,1.6]}),
  say('N',"Et alors ? Alhamdulillah ! Chaque journée est une belle occasion de découvrir quelque chose !",{p:"Et alors ? Al hamdou lillah ! Chaque journée est une belle occasion de découvrir quelque chose !",cam:[540,730,1.65],N:{e:'joy',pose:'present',turn:.2,look:[0,-.2]},K:{pose:'rest',e:'tender'}}),
  act(.9,{K:{e:'laugh'},cam:[720,560,1.05],M:{x:960,T:1.3,run:1},N:{turn:.6,look:[.6,0]},sfx:[['steps',0]]}),
  say('M',SAL+", Nourou ! "+SAL+", Kitabou !",{txt:"As-salâm alaykoum, Nourou ! As-salâm alaykoum, Kitabou !",p:SAL+", Nourou ! "+SAL+", Kitabou !",cam:[900,690,1.5],M:{pose:'wave',e:'joy',turn:-.6,look:[-.6,0]}}),
  say('NK',"Wa alaykoum as-salâm, Maryam !",{p:WAL+", Mariame !",cam:[440,730,1.5],N:{e:'laugh',pose:'wave',turn:.5},K:{e:'laugh',pose:'wave',turn:.5}}),
  say('M',"Vous pouvez venir ? Il y a quelque chose de bizarre dans le jardin !",{cam:[930,690,1.6],M:{e:'worry',pose:'shrug'},N:{pose:'rest',e:'surprise'},K:{pose:'rest',e:'neutral'}}),
  say('N',"Quelque chose de bizarre ?! J'ADORE les choses bizarres !",{p:"Quelque chose de bizarre ? J'adore les choses bizarres !",cam:[540,720,1.75],N:{e:'joy',pose:'handsUp',jump:1,turn:.3}}),
  say('K',"Attends, Nourou. Laissons-la nous expliquer.",{cam:[420,730,1.65],K:{e:'determined',pose:'lecture',look:[.6,0]},N:{pose:'rest',e:'neutral',turn:.5}}),
  say('M',"La grande lanterne du jardin ne brille plus !",{cam:[950,670,1.75],M:{e:'sad',pose:'heart'}}),
  say('N',"QUOI ?! Mais elle éclaire tout le chemin !",{p:"Quoi ? Mais elle éclaire tout le chemin !",cam:[545,720,1.95],N:{e:'scream',pose:'handsUp',turn:.2,sq:.14},sfx:[['boing',0]]}),
  say('K',"Allons voir ça.",{cam:[720,600,1.15],K:{e:'determined',pose:'point',turn:.7},N:{pose:'rest',e:'determined',turn:.7}}),
  act(1.0,{N:{x:900,T:1.5,run:1},K:{x:640,T:1.5,run:1},M:{x:1400,T:1.5,run:1,turn:.8,pose:'rest'},sfx:[['steps',0]]})]});

// ───── SCÈNE 2
S.push({id:'garden2',bg:'gardenSoir',music:'mystery',wipe:1,actors:{Y:{x:1700,y:960,s:1.22,turn:-.7,e:'neutral',pose:'rest'},M:{x:-60,y:960,s:1.2,turn:.7,e:'worry',pose:'rest'},K:{x:-320,y:970,s:1.2,turn:.6,e:'worry',pose:'rest'},N:{x:-160,y:985,s:1.2,turn:.7,e:'surprise',pose:'rest'}},beats:[
  act(1.7,{cam:[720,420,1.35],to:[720,540,1.0],ct:1.8,M:{x:980,T:1.7,run:1},N:{x:480,T:1.5,run:1},K:{x:240,T:1.6,run:1},sfx:[['steps',0]]}),
  say('N',"Oh non ! Elle ne brille vraiment plus !",{cam:[560,660,1.5],N:{e:'sad',look:[.5,-.8],pose:'shrug',turn:.5},M:{turn:-.5,look:[-.4,-.7]},K:{look:[.5,-.7]}}),
  say('K',"C'est étrange… Elle fonctionnait encore tout à l'heure.",{cam:[310,720,1.65],K:{e:'worry',pose:'lecture',look:[.5,-.7]},N:{pose:'rest'}}),
  say('Y',SAL,{txt:"As-salâm alaykoum ! J'ai entendu que vous aviez besoin d'aide !",p:SAL+" ! J'ai entendu que vous aviez besoin d'aide !",cam:[1060,660,1.35],Y:{x:1200,T:1.0,pose:'wave',e:'joy'},M:{turn:.6,look:[.6,0],e:'neutral'},N:{turn:.6,look:[.6,0],e:'neutral'}}),
  say('M',WAL,{txt:"Wa alaykoum as-salâm ! Regarde, la lanterne est éteinte !",p:WAL+" ! Regarde, la lanterne est éteinte !",cam:[1010,680,1.5],M:{e:'worry',pose:'pointUp',turn:-.5,look:[.5,-.2]},Y:{pose:'rest',e:'worry',look:[-.6,-.6]}}),
  say('Y',"Peut-être qu'elle a perdu sa lumière ?",{cam:[1190,690,1.75],Y:{e:'worry',pose:'fidget',look:[.5,.1],turn:-.3},M:{pose:'rest'}}),
  say('N',"Mais comment on peut perdre une lumière ?! Elle est où ? Sous un caillou ? Dans une chaussure ?",{p:"Mais comment on peut perdre une lumière ? Elle est où ? Sous un caillou ? Dans une chaussure ?",cam:[500,720,1.75],N:{e:'surprise',pose:'shrug',turn:.2,look:[.3,.3]}}),
  act(.9,{cam:[380,730,1.5],N:{look:[-.2,.9],e:'annoyed',lean:.1,pose:'rest'},K:{e:'laugh'},sfx:[['laughK',0]]}),
  say('K',"Attendez ! Et si nous cherchions plutôt ce qui a empêché la lanterne de fonctionner ?",{K:{e:'joy',pose:'pointUp',turn:.4},N:{lean:0,turn:-.5,look:[-.5,0],e:'neutral'}}),
  act(.6,{cam:[250,730,2.1],ct:.5,K:{turn:0,look:[0,0],e:'surprise',pose:'rest'}})]});
S.push({id:'pause1',bg:'pause',music:'quiz',wipe:1,actors:{K:{x:720,y:1020,s:2.35,turn:0,e:'joy',pose:'wave'}},beats:[
  say('K',"Hé ! Toi, derrière l'écran ! À ton avis, qu'est-ce qui pourrait empêcher une lanterne de briller ?",{cam:[720,620,1.12],K:{e:'joy',pose:'point',turn:.1},sfx:[['ding',0]]}),
  act(2.6,{K:{e:'curious',pose:'listen',turn:.2,lean:.08},fx:{ask:1},sfx:[['think',.2]]}),
  say('K',"Tu penses qu'elle est cassée ? Ou peut-être qu'il lui manque quelque chose ?",{K:{e:'curious',pose:'shrug',lean:0,turn:0},fx:{ask:0}}),
  say('K',"Une lanterne a besoin d'une source de lumière pour éclairer. Mais ici, il faut d'abord découvrir ce qui ne fonctionne plus !",{cam:[720,600,1.0],ct:.6,K:{x:290,T:.7,turn:.5,look:[.6,0],e:'neutral',pose:'present'},fx:{book:1,ill:1},FT:.6,sfx:[['page',.1],['twinkle',.5]],pre:.5}),
  say('K',"Allez, reprenons notre enquête !",{fx:{book:0},FT:.35,K:{x:720,T:.6,e:'laugh',pose:'thumb',turn:0,look:[0,0]},sfx:[['page',0]]})]});

// ───── SCÈNE 3
S.push({id:'garden3',bg:'gardenSoir',music:'comic',wipe:1,actors:{Y:{x:1000,y:955,s:1.22,turn:-.4,e:'worry',pose:'rest'},M:{x:860,y:965,s:1.2,turn:.3,e:'neutral',pose:'rest'},K:{x:440,y:970,s:1.2,turn:.5,e:'neutral',pose:'rest'},N:{x:600,y:990,s:1.2,turn:-.6,e:'determined',pose:'rest'}},beats:[
  say('N',"Je vais chercher par ici !",{cam:[560,640,1.25],N:{e:'determined',pose:'point',turn:-.7},post:.05}),
  act(1.1,{cam:[420,620,1.1],ct:.4,N:{x:40,y:1110,T:.9,run:1,pose:'rest'},K:{turn:-.6,look:[-.6,0],e:'surprise'},fx:{bush:1},sfx:[['steps',0],['rustle',.7]]}),
  say('K',"Nourou, doucement ! Il faut observer avant d'agir.",{cam:[400,720,1.5],K:{e:'worry',pose:'lecture'},sfx:[['rustle',.6]]}),
  say('N',"J'ai trouvé quelque chose !",{cam:[280,720,1.45],N:{x:235,y:1000,T:.5,turn:.5,e:'joy',pose:'cheer',look:[.4,0]},fx:{bush:0,leaf:1},sfx:[['rustle',0],['boing',.1]],pre:.45}),
  say('M',"Une feuille ?",{cam:[850,680,1.8],M:{e:'smug',turn:-.6,look:[-.6,0],pose:'hips'}}),
  say('N',"Euh… Oui. C'est déjà un début !",{cam:[260,750,1.9],N:{e:'annoyed',pose:'rest',look:[.1,-.9],turn:.2}}),
  act(1.3,{cam:[560,600,1.05],N:{e:'laugh',pose:'shrug'},K:{e:'laugh'},M:{e:'laugh',pose:'rest'},Y:{e:'laugh'},sfx:[['laughs',0]]}),
  say('M',"Regardez ! Qu'est-ce que c'est ?",{cam:[1020,760,1.6],ct:.4,fx:{piece:1},M:{x:1030,T:.7,e:'surprise',turn:.7,pose:'point',look:[.6,.7]},Y:{x:830,T:.7,e:'fear',turn:.5},sfx:[['twinkle',0]]}),
  act(.9,{cam:[1190,900,2.6],ct:.3}),
  say('K',"Hmm… On dirait une petite pièce métallique. Elle pourrait appartenir à la lanterne.",{p:"Mmh. On dirait une petite pièce métallique. Elle pourrait appartenir à la lanterne.",cam:[1130,740,1.5],K:{x:1330,y:975,T:.01,turn:-.6,look:[-.5,.8],e:'curious',pose:'lecture'},M:{pose:'rest'},Y:{turn:.3,look:[0,.8],e:'sad'}})]});
S.push({id:'pause2',bg:'pause',music:'quiz',wipe:1,actors:{K:{x:720,y:1020,s:2.35,turn:0,e:'joy',pose:'wave'}},beats:[
  say('K',"Les amis, vous avez bien regardé ? Qu'est-ce que Maryam vient de trouver ?",{p:"Les amis, vous avez bien regardé ? Qu'est-ce que Mariame vient de trouver ?",cam:[720,620,1.12],K:{e:'joy',pose:'present'},sfx:[['ding',0]]}),
  act(2.6,{K:{e:'curious',pose:'listen',turn:-.1,lean:.08},fx:{ask:1},sfx:[['think',.2]]}),
  say('K',"Oui ! Une petite pièce métallique ! Tu sais, un mécanisme est un ensemble de pièces qui fonctionnent ensemble pour faire marcher quelque chose.",{K:{x:290,T:.9,e:'joy',pose:'thumb',lean:0,turn:.4},fx:{ask:0,book:1,ill:2},FT:.6,cam:[720,600,1.0],ct:.6,sfx:[['page',.3],['ratchet',1.2]]}),
  say('K',"Par exemple, dans une horloge, il y a un mécanisme qui permet aux aiguilles de tourner !",{fx:{ill:3},FT:.01,K:{e:'neutral',pose:'present',look:[.6,0]},sfx:[['page',0],['tick',.5]]}),
  say('K',"Et maintenant, découvrons à quoi sert cette petite pièce !",{fx:{book:0},FT:.35,K:{x:720,T:.6,e:'joy',pose:'pointUp',turn:0,look:[0,0]},sfx:[['page',0]]})]});

// ───── SCÈNE 4
S.push({id:'garden4',bg:'gardenSoir',music:'tender',wipe:1,actors:{Y:{x:1060,y:970,s:1.22,turn:-.2,e:'sad',pose:'fidget',look:[-.1,.9]},M:{x:800,y:965,s:1.2,turn:.6,e:'neutral',pose:'heart'},K:{x:390,y:970,s:1.2,turn:.6,e:'neutral',pose:'rest'},N:{x:580,y:990,s:1.2,turn:.6,e:'neutral',pose:'rest'}},beats:[
  say('Y',"Euh… Je crois que je sais d'où elle vient…",{cam:[1060,690,1.9],fx:{pieceM:1},pre:.4}),
  say('M',"Qu'est-ce que tu veux dire, Youssouf ?",{cam:[880,680,1.5],M:{e:'surprise',look:[.6,-.1]}}),
  say('Y',"Tout à l'heure, je voulais regarder comment la lanterne fonctionnait. J'ai touché une petite pièce et elle est tombée.",{cam:[1040,690,1.7],Y:{e:'worry',look:[-.5,.3],pose:'shrug',turn:-.5}}),
  say('M',"C'est toi qui l'as déplacée ?",{cam:[820,690,1.8],M:{e:'surprise'}}),
  say('Y',"Oui… J'ai eu peur de me faire gronder. Alors je l'ai cachée derrière l'arbre. Je suis désolé…",{cam:[1060,690,1.9],to:[1060,670,2.15],ct:6,Y:{e:'cry',pose:'fidget',look:[-.1,.8],turn:-.2},M:{e:'sad'}}),
  say('N',"Oh, Youssouf… Ça arrive de faire des erreurs.",{cam:[980,720,1.55],N:{x:900,T:.9,e:'tender',pose:'offer',turn:.7,look:[.5,-.3]},M:{x:700,T:.7,e:'tender'},Y:{e:'sad',look:[-.5,.1]}}),
  say('K',"Mais il faut toujours essayer de dire la vérité et de réparer ce qu'on a fait.",{cam:[470,720,1.6],K:{e:'tender',pose:'lecture',look:[.5,0]}}),
  act(.5,{cam:[390,730,2.0],ct:.4,K:{turn:0,look:[0,0],pose:'rest'}})]});
S.push({id:'pause3',bg:'pause',music:'tenderq',wipe:1,actors:{K:{x:720,y:1020,s:2.35,turn:0,e:'tender',pose:'rest'}},beats:[
  say('K',"Dis-moi, est-ce que tu sais ce que veut dire être sincère ?",{cam:[720,620,1.12],K:{e:'tender',pose:'present'},sfx:[['ding',0]]}),
  act(2.4,{K:{e:'curious',pose:'listen',turn:.2,lean:.08},fx:{ask:1},sfx:[['think',.2]]}),
  say('K',"Être sincère, c'est dire la vérité et ne pas chercher à tromper les autres. En Islam, la sincérité est une très belle qualité. Un musulman doit essayer d'être honnête, même lorsque ce n'est pas facile.",{K:{x:290,T:.8,e:'tender',pose:'present',lean:0,turn:.4,look:[.3,0]},fx:{ask:0,book:1,ill:4},FT:.6,cam:[720,600,1.0],ct:.6,sfx:[['page',.2],['twinkle',.7]],pre:.4}),
  say('K',"Et tu sais quoi ? Quand on fait une erreur, on peut la reconnaître et essayer de la réparer.",{fx:{ill:5},FT:.01,K:{e:'joy',pose:'thumb',turn:.2},sfx:[['page',0]]}),
  say('K',"Allez, voyons si nos amis vont réussir à rallumer la lanterne !",{fx:{book:0},FT:.35,K:{x:720,T:.6,e:'laugh',pose:'pointUp',turn:0},sfx:[['page',0]]})]});
S.push({id:'garden4b',bg:'gardenSoir',music:'hope',wipe:1,actors:{Y:{x:1060,y:970,s:1.22,turn:-.5,e:'worry',pose:'offer',look:[-.5,.1]},M:{x:700,y:965,s:1.2,turn:.6,e:'tender',pose:'rest'},K:{x:430,y:970,s:1.2,turn:.6,e:'neutral',pose:'rest'},N:{x:890,y:990,s:1.2,turn:.7,e:'tender',pose:'rest'}},beats:[
  say('Y',"Vous voulez bien m'aider à la remettre ?",{cam:[1000,690,1.55],fx:{pieceY:1},pre:.4}),
  say('N',"Bien sûr ! Bismillah ! Au travail !",{p:"Bien sûr ! Bismillah ! Au travail !",cam:[900,700,1.35],N:{e:'laugh',pose:'cheer',jump:1,turn:.2},Y:{e:'joy'},M:{e:'joy',pose:'cheer'},K:{e:'joy',pose:'thumb'}})]});

// ───── SCÈNE 5
S.push({id:'repair',bg:'gardenNuit',music:'quiz',wipe:1,actors:{N:{x:905,y:955,s:1.2,turn:-.6,e:'strain',pose:'push'},K:{x:1130,y:975,s:1.2,turn:-.6,e:'determined',pose:'lecture',look:[-.6,.2]},M:{x:590,y:985,s:1.2,turn:-.5,e:'determined',pose:'box'},Y:{x:390,y:985,s:1.22,turn:.6,e:'determined',pose:'offer',look:[.5,.4]}},beats:[
  say('K',"Il faut remettre cette petite pièce à sa place. Mais attention, doucement.",{cam:[760,660,1.15],to:[1000,690,1.45],ct:4.5,fx:{box:1,pieceY:1}}),
  act(1.0,{cam:[490,760,1.9],M:{look:[-.5,.5]}})]});
S.push({id:'mech',bg:'mech',music:'quiz',actors:{},beats:[
  say('Y',"Comme ça ?",{cam:[720,540,1.05],to:[720,540,1.14],ct:6,fx:{put:1},FT:1.1,pre:.9}),
  say('K',"Un tout petit peu vers la gauche… Voilà !",{fx:{put:2},FT:2.2,post:.1}),
  act(1.5,{fx:{put:3,turn:1},FT:.12,sfx:[['clic',0],['spark',.25],['ratchet',.4]]})]});
S.push({id:'light',bg:'gardenNuit',music:'hope',actors:{N:{x:960,y:980,s:1.2,turn:-.4,e:'surprise',pose:'rest',look:[-.4,-.9]},K:{x:1180,y:970,s:1.2,turn:-.5,e:'surprise',pose:'rest',look:[-.5,-.9]},M:{x:500,y:970,s:1.2,turn:.5,e:'surprise',pose:'heart',look:[.5,-.9]},Y:{x:290,y:980,s:1.22,turn:.6,e:'surprise',pose:'rest',look:[.5,-.9]}},beats:[
  act(3.0,{cam:[720,470,1.3],to:[720,540,1.0],ct:3,fx:{lit:1},FT:2.6,sfx:[['ting',.1],['chime',.5]]}),
  say('M',"MachaAllah ! Regardez comme c'est beau !",{p:"Macha Allah ! Regardez comme c'est beau !",cam:[500,690,1.6],M:{e:'joy',pose:'cheer'}}),
  say('Y',"On a réussi !",{cam:[310,700,1.7],Y:{e:'laugh',pose:'cheer',jump:1},M:{pose:'rest',e:'laugh'}}),
  say('N',"OUIIIII ! Alhamdulillah !",{p:"Ouiii ! Al hamdou lillah !",cam:[960,660,1.4],N:{e:'laugh',pose:'cheer',jump:1,turn:0},K:{e:'laugh',pose:'thumb'},post:.4}),
  say('K',"Finalement, la lumière n'avait pas disparu. Il fallait simplement retrouver la petite pièce qui lui manquait.",{cam:[1100,700,1.55],K:{e:'tender',pose:'present',turn:-.4,look:[-.4,-.6]},N:{pose:'rest',e:'joy',turn:.4,look:[.5,-.2]}}),
  say('Y',"Merci de m'avoir aidé, les amis.",{cam:[390,710,1.7],Y:{e:'tender',pose:'heart',look:[.4,0]},M:{turn:-.5,e:'tender',look:[-.5,0]}}),
  say('M',"Et merci d'avoir dit la vérité.",{M:{e:'joy',pose:'offer'},Y:{e:'joy'},post:.5})]});

// ───── SCÈNE 6
S.push({id:'evening',bg:'gardenNuit',music:'calm',wipe:1,actors:{P:{x:1560,y:935,s:1.6,turn:-.6,e:'tender',pose:'rest'},Y:{x:330,y:970,s:1.22,turn:.3,e:'joy',pose:'rest'},M:{x:850,y:970,s:1.2,turn:-.3,e:'joy',pose:'rest'},K:{x:1060,y:985,s:1.2,turn:-.4,e:'joy',pose:'rest'},N:{x:560,y:990,s:1.2,turn:.3,e:'joy',pose:'rest'}},beats:[
  act(1.3,{cam:[700,560,1.05],to:[780,560,1.0],ct:3,fx:{lit:1},FT:.01,P:{x:1330,T:1.6}}),
  say('P',"Maryam ! Il est temps de rentrer, ma chérie !",{p:"Mariame ! Il est temps de rentrer, ma chérie !",cam:[1200,640,1.4],P:{pose:'wave',e:'joy'},M:{turn:.6,look:[.6,-.1]},K:{turn:.6}}),
  say('M',"J'arrive, maman !",{cam:[860,690,1.6],M:{pose:'wave',e:'laugh'}}),
  say('M',"C'était une belle aventure !",{M:{turn:-.4,pose:'heart',e:'tender',look:[-.5,0]},K:{turn:-.4},cam:[800,690,1.45]}),
  say('N',"Et surtout, une aventure lumineuse !",{cam:[570,720,1.7],N:{e:'smug',pose:'present',turn:.3}}),
  say('K',"Tu ne pouvais pas t'en empêcher, hein ?",{cam:[1040,720,1.65],K:{e:'annoyed',pose:'hips',look:[-.7,0]}}),
  say('N',"Jamais !",{cam:[570,720,1.8],N:{e:'laugh',pose:'thumb',turn:0}}),
  act(1.5,{cam:[760,600,1.05],K:{e:'laugh',pose:'rest'},M:{e:'laugh'},Y:{e:'laugh'},P:{e:'laugh',pose:'rest'},sfx:[['laughs',0]]})]});
S.push({id:'far',bg:'villageNuit',music:'calm',fadein:1,actors:{Y:{x:830,y:828,s:.34,turn:.3,e:'joy',pose:'rest'},M:{x:1010,y:828,s:.34,turn:.6,e:'joy',pose:'wave'},K:{x:920,y:832,s:.34,turn:.2,e:'joy',pose:'wave'},N:{x:870,y:836,s:.34,turn:.2,e:'joy',pose:'wave'}},beats:[
  act(4.4,{cam:[900,690,1.9],to:[720,520,1.0],ct:4.4,fx:{windows:1},FT:.01,M:{x:1160,T:4}})]});

// ───── SCÈNE 7
S.push({id:'nourou',bg:'arch',music:'theme2',wipe:1,actors:{K:{x:1700,y:990,s:1.55,turn:-.5,e:'joy',pose:'rest'},N:{x:720,y:1000,s:1.6,turn:0,e:'laugh',pose:'wave'}},beats:[
  say('N',"Coucou les amis !!! Alors, vous avez aimé notre aventure ?",{p:"Coucou les amis ! Alors, vous avez aimé notre aventure ?",cam:[720,620,1.05],N:{e:'laugh',pose:'wave'},pre:.5}),
  say('N',"Dis-moi… Qu'est-ce qu'on a découvert aujourd'hui ?",{N:{s:1.9,y:1040,T:.6,e:'curious',pose:'shrug'}}),
  act(2.6,{N:{e:'curious',pose:'listen',turn:.2,lean:.08},fx:{ask:1},sfx:[['think',.2]]}),
  say('N',"Ouiii ! Youssouf avait fait une erreur, mais il a finalement décidé de dire la vérité !",{p:"Oui ! Youssouf avait fait une erreur, mais il a finalement décidé de dire la vérité !",fx:{ask:0},N:{e:'joy',pose:'cheer',lean:0,turn:0}}),
  say('K',"Et nous avons appris que la sincérité, c'est très important en Islam !",{cam:[720,600,1.0],ct:.5,N:{x:440,y:995,s:1.55,T:.7,turn:.4,pose:'rest',look:[.5,0]},K:{x:1000,T:.8,e:'joy',pose:'lecture',turn:-.1}}),
  say('N',"Exactement ! Et tu sais quoi ? Quand on fait une erreur, on peut toujours essayer de la réparer !",{N:{e:'joy',pose:'thumb',turn:.1,look:[0,0]},K:{pose:'rest'}}),
  say('K',"Alors, les amis, n'oubliez pas ce qu'on a découvert aujourd'hui !",{K:{e:'joy',pose:'present',turn:0}}),
  say('N',"Et surtout, prépare-toi… Parce qu'une nouvelle aventure nous attend très bientôt !",{p:"Et surtout, prépare-toi ! Parce qu'une nouvelle aventure nous attend très bientôt !",N:{e:'laugh',pose:'handsUp',turn:0},K:{pose:'rest'}}),
  say('NK',"À très vite ! As-salâm alaykoum !",{p:"À très vite ! "+SAL+" !",N:{e:'laugh',pose:'wave',jump:1},K:{e:'laugh',pose:'wave',jump:1}}),
  act(4.2,{N:{e:'laugh',pose:'thumb'},K:{e:'laugh',pose:'thumb'},fx:{title:2},sfx:[['twinkle',.2]]})]});

function timeline(durs,PAD=0.16287){let t=0,n=0;const lines=[];
  for(const sc of S){sc.t0=t;for(const b of sc.beats){b.t=t;
    if(b.say){const D=durs?durs[n]:3;const pre=(b.pre??.08)+PAD*.4,post=(b.post??.12)+PAD*.6;b.voiceT=t+pre;b.dur=pre+D+post;lines.push({i:n,who:b.say,txt:b.txt,p:b.p||b.txt,t:b.voiceT,d:D});n++}
    else b.dur=b.d;t+=b.dur}sc.t1=t}
  return{scenes:S,lines,total:t}}
const api={S,timeline};if(typeof module!=='undefined')module.exports=api;else root.SCRIPT=api;
})(typeof window!=='undefined'?window:globalThis);
