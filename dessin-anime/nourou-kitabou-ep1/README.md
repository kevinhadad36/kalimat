# Nourou & Kitabou — « La lanterne éteinte »

Sources de l'épisode (5 min, 1440×1080, 24 i/s). Tout est dessiné, animé et composé par code.

- `script.js` : scénario, dialogues, jeu, caméras, bruitages
- `core.js`, `chars.js` : encrage, mascottes et personnages humains
- `bg.js` : décors peints ; `engine.js`, `film2.js` : animation, caméra, livre de Kitabou, mécanisme
- `voices.py` : voix (Supertonic-3) ; `arfix.py` : répliques avec formules prononcées en arabe ; `merge.py` : durées et calage à 300 s
- `audio.py` : musique, bruitages, mixage, sous-titres (fluidsynth + FluidR3)
- `render.js` : rendu (Playwright + ffmpeg)

```
mkdir -p v
python voices.py 0 2 ; python voices.py 1 2
python arfix.py 0 ; python arfix.py 1
python merge.py
python audio.py
node render.js film
```

Dépendances Python : supertonic, faster-whisper, numpy, scipy, mido. ffmpeg doit inclure rubberband.
