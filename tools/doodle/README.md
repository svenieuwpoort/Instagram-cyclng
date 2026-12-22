# Cycl!ng stift (vaste stijl sinds 22-12-2026)
Alles wat Cycl!ng plaatst ziet eruit alsof het met een dikke stift op geel papier is getekend. Sven vond de 3D-stijl (tools/race3d) twee keer "te AI-achtig", ook met inktlijnen. Daarom: geen 3D, geen lettertypes, geen filters, geen verlopen. Ook elke letter is een getekende lijn en is elke keer net anders.

    sh make.sh <scene> <uit.mp4>          # beelden, geluid en video, ca. 10 s
    node rec.js <scene> 1.7 5 12          # proefbeelden /tmp/r/d-<scene>/chk0.jpg ... altijd bekijken
    sh slides.sh <scene> <aantal> <map>   # swipepost: 4:5 (IG, FB) en -tall 9:16 (TikTok); beeld n = scene op t=n

- `pen.js` lijn, vorm (stiftvulling die net naast de lijn valt), cirkel, tekst, pijl, doorstrepen, onderstrepen. `p` 0..1 = hoe ver het getekend is, `s` = vaste seed zodat iets niet verspringt.
- `cast.js` renner, mannetje (zittend/staand), losse kop, koe, fiets, stoel, kopje, boom, publiek, wolk, zon, bord, ballon, zzz, logo, partner.
- `kit.js` go/on/mix/ease. `scenes/` de video's. `sound/` eigen geluid per scene (knipmomenten gelijk aan de scene). Een geluidsbestand nooit alleen `types.py` of een andere Python-naam geven.

## Regels voor elke post
- Geel papier (#FFD21F), nacht mag donkerblauw (#2b3566). Zwart, rood voor de clou, en de kleuren van de poppetjes.
- 'me' = roze shirt, witte helm, buikje. Ergens loopt de koe.
- Eerste seconde: titel staat er al, er beweegt iets. Een grap of clou aan het eind, eindvraag in een woord te beantwoorden.
- Tekst tussen x 55 en 1025, onderste 350 px leeg (knoppen van TikTok en Instagram). Titelbasis y 350 tot 500. Labels nooit over een hoofd of klok.
- Fouten mogen: scheef, naast de lijn, doorgestreept. Niets netjes uitlijnen.
- Nooit in een caption beweren dat Sven het met de hand tekende. Volg de regels van elk platform voor AI-labels.

## Samenwerkingen
Een partner zit in het verhaal, niet als logo eroverheen:

    PARTNER='{"name":"merknaam","col":"#1f8a4c"}' sh make.sh coffee uit.mp4      # betaald, gesponsord of gekregen spullen
    PARTNER='{"name":"naam","paid":false}' sh make.sh coffee uit.mp4            # samen gemaakt, geen tegenprestatie

- Het label staat dan de hele video rechtsboven. In een scene: `C.br('gewone tekst')` wordt de merknaam, `C.bc(kleur)` de merkkleur. Nu in coffee (gevel van het cafe) en types (bus). Nieuwe scenes krijgen altijd minstens een plek: gevel, bord, bus, kopje, busje, shirt van een verzonnen renner.
- NOOIT een echte renner of ploeg in een betaalde post zonder hun schriftelijke toestemming: dat lijkt op reclame door die renner. Betaalde posts gaan over types, 'me', de koe of de partner zelf.
- Merknaam getekend in stift; logo alleen overnemen als de partner dat schriftelijk goed vindt.
- Altijd ook het officiele label zetten: Instagram `isPaidPartnership` + `paidPartnershipBrands` (werkt alleen met een zakelijk account dat aan de Facebook-pagina hangt; Sven heeft nu een makersaccount), TikTok `commercialContentThirdParty: true`, YouTube zelf aanvinken bij betaalde promotie, en in de caption "ad" of "paid partnership" vooraan.
- Samen posten met een renner, ploeg of pagina: Instagram `collaborators`. Alleen handles die Sven gaf.
- Een betaalde post gaat nooit online zonder akkoord van Sven op die ene deal. Hooguit 1 op 5 posts.
- Voorbeeld voor partners: /mnt/project-files/cyclng/stift/samenwerking-voorbeeld.jpg

## Merkbeeld: de koe, het logo, profiel en banners (brand/)
Sven keurde op 22-12 pas de vierde ronde goed genoeg. Wat het verschil maakte: een dikke penseellijn met dik en dun, en alles moet meteen "wielrennen" en "Cycl!ng" zeggen.

    cd brand && node shot.js avatars.js <map>     # profielfoto, roze versie, koe los (transparant), koe van voren, beeldmerk C!
    cd brand && node shot.js banners.js <map>     # youtube-banner, facebook-cover, logo-berg, logo-transparant

- De koe (`vaart.js`): racestuur met roze stuurlint en remgrepen als hoorns (`stuur:1`), helm met het uitroepteken, wielerbril met bergen, tong in de wind, zwart shirt met CYCL!NG. In de video's gebruikt `C.cow` dezelfde kop. Altijd deze koe, geen andere varianten.
- Het logo (`word.js`): dikke letters, roze uitroepteken met een wiel als punt. In de video's via `C.logo`.
- Logo als berg (`banners.js`): renners klimmen over de letters, de koe staat boven met koffie. In elke letter een grap.
- `ink.js`: penseel (`brush`), lijn met druk (`stroke`), vlak (`shape`), `halo` (rand om iets los te maken van zwart), `laag` (stiftstrepen in de inkt).
- Kant-en-klaar: /mnt/project-files/cyclng/stift/profiel/definitief/ en repo brand/definitief/. Sven uploadt zelf.
