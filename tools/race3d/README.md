# Cycl!ng 3D-video's
Eigen low-poly wereld in three.js, eigen geluid in numpy/scipy. Geen beelden, samples of muziek van anderen.

- `world.js` bouwstenen: berg met 21 bochten, renners (`rider`), zittende renner (`sitter`), publiek, koe, chalets, vlaggen, borden, bomen, `field`/`strip` voor vlakke scènes
- `overlay.js` tekst: `tape`, `tag`, `clock`, `logo`. `kit.js` camera en start
- scènes: `race.js` (Race the pro), `h2h.js` (twee klimmen naast elkaar), `tour1903.js` (peloton dat uitdunt), `xmas.js` (gedeeld scherm)
- `synth.py` geluid, per scène een `<scene>_sound.py`

Maken (30 tot 45 s per video):
1. Eenmalig: `mkdir -p /home/claude/w3 /tmp/r && cd /home/claude/w3 && npm init -y && npm i three esbuild && pip install scipy`
2. `sh build.sh race && node rec3.js race 0.5 5 12` geeft proefbeelden /tmp/r/race/chk*.jpg. Altijd bekijken.
3. `node rec3.js race` maakt alle frames, `python3 race_sound.py /tmp/r/race.wav` het geluid
4. `ffmpeg -framerate 30 -i /tmp/r/race/f%04d.jpg -i /tmp/r/race.wav -c:v libx264 -crf 22 -maxrate 11M -bufsize 22M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart uit.mp4`

Race the pro: tijden komen uit een natuurkundig model (13,8 km, 1.120 hm, 75 kg + 10 kg fiets, Crr .005, CdA .32, 97% rendement).
4 W/kg 58 min, 3 W/kg 1h17, 2,5 W/kg 1h32, 2 W/kg 1h54. Controle: 7 W/kg geeft 35:36, Pogačar reed 35:27.
De tijden van Zwift Insider gelden voor de kortere Alpe du Zwift (12,2 km) en zijn hier NIET bruikbaar.
Kijkers toevoegen: regel in `R` in race.js (naam, W/kg, tijd, kleur). Opbouw die werkt: vraag, contrast, clou, eindvraag. Geen Sloveense vlag zonder wapen (lijkt op de Russische).
