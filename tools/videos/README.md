# Video's met eigen geluid

Nieuwe video's maken we in 3D: zie tools/race3d/README.md. Deze platte stijl is alleen nog een noodoplossing.
scenes.html: elke scene is `S.<naam>` (draw(t) in seconden, len) plus geluidsmomenten in `EV.<naam>`.
1. `node rec.js <naam> 0 6 12` maakt proefbeelden in /tmp/v/<naam>/chk*.jpg. Altijd bekijken.
2. `node rec.js <naam>` maakt alle frames, daarna `python3 sound.py <naam>` voor a.wav.
3. `ffmpeg -framerate 30 -i /tmp/v/<naam>/f%04d.jpg -i /tmp/v/<naam>/a.wav -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest -movflags +faststart uit.mp4`
Houd onderste 300 px en rechterrand vrij (knoppen van TikTok). Eindkaart bovenaan met een vraag die je in een woord kunt beantwoorden.
