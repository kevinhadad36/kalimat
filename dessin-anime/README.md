# Les Gardiens du Phare — « L'Étoile tombée »

Sources de l'épisode (5 min, 1440×1080, 24 i/s). Tout est dessiné, animé et composé par code.

- `script.js` : scénario, dialogues, jeu des personnages, caméras, bruitages
- `chars.js` / `core.js` : personnages, expressions, encrage
- `bg.js` : décors peints ; `film.js` : mise en scène et effets
- `voices.py` : voix (Piper, modèles attendus dans `../models`) ; `audio.py` : musique et bruitages (fluidsynth + FluidR3)
- `render.js` : rendu (Playwright + ffmpeg)

```
python voices.py            # régénère v/*.wav et voice.json
python audio.py             # mix_raw.wav et sub.srt
node render.js stills 36 62 # images fixes aux secondes données
node render.js film         # video.mp4 (sans le son)
```

Dépendances Python : piper-tts, numpy, scipy, mido. Régénérer les voix change les durées :
ajuster `PAD` dans `script.js` pour retrouver 300 s.
