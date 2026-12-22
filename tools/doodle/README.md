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

## Profiel en banners
`scenes/avatar.js` (versie 3 = de koe met helm, uitsnede 1080x1080 vanaf y 420) en `scenes/banner.js` (`SIZE=2560x1440 node rec.js banner 0` voor YouTube, `SIZE=1640x624` voor Facebook). Kant-en-klaar: /mnt/project-files/cyclng/stift/profiel/
