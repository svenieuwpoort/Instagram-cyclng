# Cycl!ng 3D-video's

> OUDE STIJL, niet meer gebruiken voor nieuwe posts (Sven 22-12-2026: te AI-achtig). De vaste stijl staat in tools/doodle. Alleen het rekenmodel voor Race the pro hieronder is nog nuttig.
Eigen low-poly wereld in three.js, eigen geluid in numpy/scipy. Geen beelden, samples of muziek van anderen.

- `world.js` bouwstenen: berg met 21 bochten, renners (`rider`), zittende renner (`sitter`), publiek, koe, chalets, vlaggen, borden, bomen, `field`/`strip` voor vlakke scènes
- `overlay.js` tekst: `tape`, `tag`, `clock`, `logo`. `kit.js` camera en start
- scènes: `race.js` (Race the pro), `h2h.js` (twee klimmen naast elkaar), `tour1903.js` (peloton dat uitdunt), `xmas.js` (gedeeld scherm)
- `synth.py` geluid, per scène een `<scene>_sound.py`

Maken (30 tot 45 s per video):
1. Eenmalig: `mkdir -p /home/claude/w3 /tmp/r && cd /home/claude/w3 && npm init -y && npm i three esbuild && pip install scipy`
2. `sh build.sh race && node rec3.js race 0.5 5 12` geeft proefbeelden /tmp/r/race/chk*.jpg. Altijd bekijken.
3. `node rec3.js race` maakt alle frames, `python3 race_sound.py /tmp/r/race.wav` het geluid
4. `ffmpeg -framerate 12 -i /tmp/r/race/f%04d.jpg -i /tmp/r/race.wav -r 24 -c:v libx264 -preset fast -crf 21 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart uit.mp4`

Race the pro: tijden komen uit een natuurkundig model (13,8 km, 1.120 hm, 75 kg + 10 kg fiets, Crr .005, CdA .32, 97% rendement).
4 W/kg 58 min, 3 W/kg 1h17, 2,5 W/kg 1h32, 2 W/kg 1h54. Controle: 7 W/kg geeft 35:36, Pogačar reed 35:27.
De tijden van Zwift Insider gelden voor de kortere Alpe du Zwift (12,2 km) en zijn hier NIET bruikbaar.
Kijkers toevoegen: regel in `R` in race.js (naam, W/kg, tijd, kleur). Opbouw die werkt: vraag, contrast, clou, eindvraag. Geen Sloveense vlag zonder wapen (lijkt op de Russische).

## Tekenstijl (standaard sinds 22-12-2026)
Sven vond de gladde 3D "AI-achtig". Elk beeld gaat daarom door `inker` in world.js (`A.paint(cam,{t,far})` in plaats van `A.r.render`): dubbele wiebelende inktlijnen, stiftstreken, arcering, papier. Tekst is Caveat Brush op afgescheurd papier (overlay.js), elke letter een beetje scheef.
- 12 beelden per seconde, zoals tekenfilm "op tweeen". Coderen met `-framerate 12 ... -r 24`.
- `far` = afstand waarop inktlijnen vervagen. Doorzichtige meshes en `userData.noInk` krijgen geen lijn (sneeuw, sterren).
- Lettertypes staan in fonts/ (OFL). rec3.js stopt als een lettertype ontbreekt en elk proces heeft een eigen html-bestand; samen een bestand delen gaf een keer schreefletters in een kwart van de beelden.
- Bekijk altijd beelden uit alle vier de processen (framenummer mod 4) voor je post.

## Vaste standaard van het account (Sven, 22-12-2026)
Alles wat Cycl!ng plaatst komt uit deze map. Snelste weg: `sh make.sh <scene> <uit.mp4>` (bundelen, geluid, 4 processen renderen, coderen, ca. 30 s).
- Elke video begint als inktschets die in een halve seconde wordt ingekleurd en eindigt weer als schets. Dat doet `inker` vanzelf (uniform `fill`, gebruikt `SC.len`).
- In elke video staat een verstopte koe: `M.hidden(sc, V(x,y,z), draai, schaal)`. Controleer op volle grootte dat ze echt te vinden is.
- 'me' is altijd het figuurtje in het roze (#FF5FA2) met witte helm, vaak met buikje.
- people.js: `person` (zittend of staand, handen als punten), `table`, `chair`, `cup`, `RB` (regenboogkleuren). synth.py: `acc`, `waltz`, `bla`, `motor`, `horn`, `boom`, `shutter`.
- `rider.pose(ph, st, tired, up)`: up=1 is juichen. `drawnFlag(teken, schaal)` voor vlaggen met een embleem.
- Scenes: race, h2h, tour1903, xmas, girmay (sprint, finishboog, Nice), vos (waslijn), coffee (terras), types (zes voertuigen).
- Staat een scene ver van de oorsprong (x > 600), zet dan `A.sky.position.copy(A.cam.position)` voor het renderen, anders wordt de lucht zwart.

## Swipeposts (tekst + tekening, ongeveer 1 per week)
Voor posts om te lezen, op te slaan en door te sturen. Zelfde tekenwereld, stilstaand: beeld n staat in de scene op t = n. `sh slides.sh lies 7 <map>` geeft per beeld een 4:5 (Instagram, Facebook) en een 9:16 (TikTok).
- Alle tekst tussen y 285 en 1635, anders valt hij buiten de 4:5-uitsnede. Logo op y 372.
- Letters op borden en kalenders niet in een texture zetten (krijgen dubbele inktranden), maar met `O.hand` op een geprojecteerd punt.
- Geef elke swipepost een doorlopend element dat je laat swipen. Voorbeeld lies.js: de neus groeit per beeld en loopt van beeld 6 door in beeld 7 (hoogte aan beide randen gelijk houden).
