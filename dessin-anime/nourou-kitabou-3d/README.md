# Nourou & Kitabou — version 3D (essai)

- `lib.py`, `chars3.py`, `setv.py` : modélisation (Blender / module Python `bpy`, rendu Cycles)
- `clip.py` : animation de l'extrait (`SPP=8 python clip.py film`)
- `son/gen.py` : répliques ElevenLabs (clé fournie par l'environnement, jamais dans le code)
- `son/build.py` : égalisation des voix, calage à 300 s
- `son/syl.py`, `son/choir.py` : chœur a cappella, chaque note de la partition est chantée, sans instrument
- `son/audio.py` : partition, bruitages, mixage
