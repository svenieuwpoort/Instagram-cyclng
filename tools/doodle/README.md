# Cycl!ng stift (vaste stijl sinds 22-12-2026)
Alles wat Cycl!ng plaatst ziet eruit alsof het met een dikke stift op geel papier is getekend. Sven vond de 3D-stijl (tools/race3d) twee keer "te AI-achtig", ook met inktlijnen. Daarom: geen 3D, geen lettertypes, geen filters, geen verlopen. Ook elke letter is een getekende lijn en is elke keer net anders.

    sh make.sh <scene> <uit.mp4>          # beelden, geluid en video, ca. 10 s
    node rec.js <scene> 1.7 5 12          # proefbeelden /tmp/r/d-<scene>/chk0.jpg ... altijd bekijken
    sh slides.sh <scene> <aantal> <map>   # swipepost: 4:5 (IG, FB) en -tall 9:16 (TikTok); beeld n = scene op t=n

- `pen.js` lijn, vorm (stiftvulling die net naast de lijn valt), cirkel, tekst, pijl, doorstrepen, onderstrepen. `p` 0..1 = hoe ver het getekend is, `s` = vaste seed zodat iets niet verspringt.
- `cast.js` renner, mannetje (zittend/staand), losse kop, koe, fiets, stoel, kopje, boom, publiek, wolk, zon, bord, ballon, zzz, logo, partner.
- `kit.js` go/on/mix/ease. `scenes/` de video's. `sound/` eigen geluid per scene (knipmomenten gelijk aan de scene). Een geluidsbestand nooit alleen `types.py` of een andere Python-naam geven.

- `props.js` losse spullen: grond, snelheidsstrepen, palen, tafel, paal met bord, shirt, banaan, bidon, taart, vogel, auto, regen, sneeuw, sterren, tekstballon, klok, vuurwerk, palmboom.
- `sheet.sh <scene> 1 4 9` zet proefbeelden naast elkaar in /tmp/w/<scene>.jpg. Altijd eerst dit bekijken, dan pas de video maken.
- Renner: `hand:[u,v]` + `elb` voor een handgebaar, `up:true` voor een arm omhoog. Gezicht: `beard` 0..1, `nose` (liegen), `tired`.

## Uitslag van een koers (zelfde dag klaar)
`scenes/uitslag.js` is een invulfilmpje van 13 s: vraag, winnaar, podium, grap, eindvraag.

    DATA='{"race":"tour down under","sub":"stage 1","top":[["naam","land"],["naam","+0:04"],["naam","+0:04"]],"col":"#2f7fe0","helm":"#ffffff","decor":"palm","joke":["34 degrees.","the cow found shade"],"ask":["did you call it?","yes or no"]}' sh make.sh uitslag uit.mp4

Verder `skin`, `pony:1` (vlecht), `col2`/`col3` (nummers 2 en 3), `decor` palm, boom, berg of zand. Uitslag altijd in 2 bronnen nakijken. De grap is elke keer nieuw en klopt met wat er die dag gebeurde.

## Grote koppen, toernooi, klassenfoto, winnaar en knechten (sinds 24-12-2026)
Idee van Sven naar voorbeeld van voetbalpagina 433. Alleen het idee is overgenomen (duel, schema, presentatie, scorekaart), nooit hun beeld, tekst of opmaak.

- `koppen.js`: `KOPPEN(D,C)` geeft `big(wie,x,y,s,{flip,t,mond,modder})` (kop van opzij met shirt), `beker`, `half` (tweede helft van het beeld met bliksemrand), `stralen`, `rond`. Nieuwe renner = een regel in `WIE`: haar, stijl (glad, bak, krul, kort, kuif, staart, pet, plukken), neus `N`/`b`, helm, `col`, `band`, `onder`, `mouw`. Vriendelijke spotprent uit bekende kenmerken, nooit een foto natrekken, geen logo's.
- `scenes/cup.js` toernooi van 16 (`LOTING` = vaste loting). Kijkers typen vier letters, a of b per duel. `DATA='{"part":1}'` en `2` zijn de achtste finales. Volgende ronde:

      DATA='{"part":3,"titel":["last 8","1 cup"],"sub":"quarter finals","duels":[["merckx","vos"],["boonen","vanaert"],["coppi","vollering"],["poulidor","pogacar"]],"door":["merckx","vos","boonen","vanaert","coppi","vollering","poulidor","pogacar"],"code":"abab","grap":["regel 1","regel 2"]}' sh make.sh cup uit.mp4

  `door` streept de verliezers door in het schema. Elke ronde een nieuwe grap bij de code. Alleen echte stemmen noemen: tel de codes in de comments (Sven stuurt een schermafdruk). Zijn die er niet of is het gelijk, dan beslist de koe, en dat zeggen we er gewoon bij.
- `scenes/klas.js` klassenfoto: renners in het shirt van hun nieuwe ploeg. Alleen bevestigde transfers uit 2 bronnen.
- `scenes/knechten.js` winnaar en knechten: `DATA='{"wie":"pogacar","naam":"...","plek":"willunga","koers":"tour down under, stage 5","goal":"alone, 2 km to go","help":["naam 1","naam 2"],"assist":"deltoro","begin":"from km zero","shirt":{"band":["#d5202a"]},"na":{...}}'`. `help` = volgorde op kop uit 2 koersverslagen, `assist` = kop uit `WIE`. Zonder een echt "twee weken later" een ander waar slot in `na` zetten. Te gebruiken naast `uitslag` als een ploeg het verschil maakte.

- `scenes/club.js` wie een record deelt mag naar binnen: kloppen, oude leden aan de muur, jarenlang niemand, stempelkaart, nieuw lid, lege lijst voor de volgende. `DATA` met `titel`, `eis`, `leden` (vier van [kop uit `WIE`, jaar]), `wacht`, `nieuw`, `stempels` (vijf), `kaartgrap`, `lid`, `leeg`, `vraag`, `mijn`, `koe`. Bruikbaar bij elk record dat geëvenaard wordt.
- `scenes/trui.js` touwtrekken om een trui: elke ronde dezelfde renner rechts en een ander links, `DATA` met `vast`, `rondes` ([jaar, wie, verschil, 1 als de vaste renner wint], vijf stuks), `slot`, `slotsub`, `vraag`. Bruikbaar bij elke koers waar iemand steeds op het podium staat.
- Wissel af: gebruik per maand hooguit één keer dezelfde scène, en geef een record of rivaliteit elke keer een andere vorm (club, touwtrekken, toernooi, assists, klassenfoto).

## The Weekly Moo (elke zondag, levende voorpagina met het nieuws van de week)
De koe gooit de zondagkrant naar je hoofd, de camera gaat langs de vakken en elke foto speelt zijn eigen grap af. Een vergrootglas zoekt koeien en aan het eind krijgt 'me' de volgende krant tegen zijn helm, zodat het filmpje doorloopt naar het begin.

Kopieer `editions/voorbeeld.js` naar `editions/<datum>.js`, vul nieuwe teksten in en teken een nieuwe foto. Daarna:

    sh moo.sh <datum> <map> test   # voorpagina plus 21 proefbeelden in /tmp/w/moovideo.jpg
    sh moo.sh <datum> <map>        # moo-<datum>.jpg (voorpagina) en moo-<datum>.mp4 (20,8 s), samen ca. 30 s werk

De pagina zelf staat in `krant.js` (1500x2120), de camera in `scenes/moovideo.js` (`MV` = wanneer welk vak in beeld is), het geluid in `sound/moovideo_sound.py`.

- `head`: twee regels, samen kort. Regel 1 wit op zwart, regel 2 (liefst een naam) enorm over de foto. `hook` = rode zin in de eerste seconde, standaard de kop.
- `photo(D,C,t,u,M,kop)`: vak van 1420x756, grond op y=690. `kop()` zet de grote kop neer; teken lucht ervoor en figuren erna, dan staan die voor de letters. `u` = seconden sinds de camera er is (0 tot 3,4; 99 = klaar). Bij u=0 moet het beeld al kloppen. Bouw er iets in wat pas later gebeurt.
- `fx` (mag weg): x van de camera op de foto, standaard 850; lager = verder naar links. Geluid bij de foto kies je per editie in `sound/moovideo_sound.py` (`foto_...`).
- `story1.draw` (vak 444x270, u tot 2,2): elke week een nieuw schandaal met een clou rond u=1.
- `story2` (Dave), `weather` en `ad` hebben een vaste animatie (`DAVE`, `WEER`, `AD` in krant.js). Nieuwe tekst is genoeg, maar verander minstens om de week ook de tekening via `draw`.
- `M` bevat hulpjes: `M.F` vette letters met rand, `M.L` gewone tekst links, `M.ballon` spreekballon opzij, `M.agent`, `M.kop` koeienkop, `M.bezorger` koe op de fiets.
- KOEIEN TELLEN: `hide` = verstopte koeien `[x,y,grootte,spiegel]`. Antwoord = 1 in de titel + 1 op de foto + aantal in `hide`, plus 1 als `ADCLIP` in de advertentie staat (functie `KOEIEN()`). Elke week andere plekken en een ander aantal, nooit over tekst heen die je moet lezen. Zet in de volgende editie `last:'last week: 9 cows'`.
- WAAR EN VERZONNEN GESCHEIDEN: de grote kop, de rode balk eronder en alles over echte renners is echt gebeurd en staat in minstens 2 bronnen. Geen verzonnen citaten, boetes, straffen of verdenkingen bij echte mensen, ook niet in een spreekballon. Verzonnen stukjes gaan alleen over naamloze fietsers, Dave, me en de koe. Geen grappen over blessures, ongelukken, overlijden of doping.
- Eigen krantennaam houden, geen logo of opmaak van een bestaande krant.
- FILMPJES INSTUREN (Sven 25-12-2026): zolang er geen partner is staat in de advertentie de oproep `ad:{l:['wanted','your cycling clip','our cow rates it','dm @cyclng'],draw:ADCLIP}`. Regel 2 en 3 mogen elke week anders.
- Partnerplek: de advertentie rechtsonder. Alleen met akkoord van Sven en het label uit de kop Samenwerkingen.

`SCALE=2` tekent een scene dubbel zo scherp, `EDITION` laadt krant.js en een editiebestand (`rec.js`).

## Regels voor elke post
- Geel papier (#FFD21F), nacht mag donkerblauw (#2b3566). Zwart, rood voor de clou, en de kleuren van de poppetjes.
- 'me' = roze shirt, witte helm, buikje. Ergens loopt de koe.
- Eerste seconde: titel staat er al, er beweegt iets. Een grap of clou aan het eind, daarna een echte vraag over iets wat mensen zelf meemaakten. Sinds 28-12 nooit meer "type X", "tag" of "most likes wins" in beeld of tekst: Facebook toont dat minder.
- Tekst tussen x 55 en 1025, onderste 350 px leeg (knoppen van TikTok en Instagram). Titelbasis y 350 tot 500. Labels nooit over een hoofd of klok.
- Omschrijvingen in spreektaal (Sven, altijd): 1 tot 3 korte zinnen zoals een fietser typt, gewone woorden, een gewone vraag. Geen beeldspraak, geen drieslag, geen feitenlijst, niet steeds "send this to". Lees hem hardop.
- Gaat het over een renner die nog leeft, dan altijd taggen (Sven 24-12-2026): Instagram @naam in de tekst en in `carouselTags`, elders de volledige naam. Lijst met gecontroleerde namen: projectgeheugen, cyclng-tags.md. Een verkeerde naam in `carouselTags` laat de hele post mislukken.
- Vooruit werken: alles wat niet van nieuws afhangt staat minstens 4 weken vooruit klaar.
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
- Samen posten met een renner, ploeg of pagina: Instagram `collaborators`. Alleen gecontroleerde namen (projectgeheugen, cyclng-tags.md).
- Een betaalde post gaat nooit online zonder akkoord van Sven op die ene deal. Hooguit 1 op 5 posts.
- Voorbeeld voor partners: /mnt/project-files/cyclng/stift/samenwerking-voorbeeld.jpg

## Merkbeeld: de koe, het logo, profiel en banners (brand/)
Sven keurde op 22-12 pas de vierde ronde goed genoeg. Wat het verschil maakte: een dikke penseellijn met dik en dun, en alles moet meteen "wielrennen" en "Cycl!ng" zeggen.

    cd brand && node shot.js avatars.js <map>     # profielfoto, roze versie, koe los (transparant), koe van voren, beeldmerk C!
    cd brand && node shot.js banners.js <map>     # youtube-banner, facebook-cover, logo-berg, logo-transparant
    node shot.js svg-logo.js <map> ; node shot.js svg-cover.js <map>   # groot zonder korrel; dan naar-svg.py (pip potracer scipy) en banner-svg.py -> brand/svg/

- De koe (`vaart.js`): racestuur met roze stuurlint en remgrepen als hoorns (`stuur:1`), helm met het uitroepteken, wielerbril met bergen, tong in de wind, zwart shirt met CYCL!NG. In de video's gebruikt `C.cow` dezelfde kop. Altijd deze koe, geen andere varianten.
- Het logo (`word.js`): dikke letters, roze uitroepteken met een wiel als punt. In de video's via `C.logo`.
- Logo als berg (`banners.js`): renners klimmen over de letters, de koe staat boven met koffie. In elke letter een grap.
- `ink.js`: penseel (`brush`), lijn met druk (`stroke`), vlak (`shape`), `halo` (rand om iets los te maken van zwart), `laag` (stiftstrepen in de inkt).
- Kant-en-klaar: /mnt/project-files/cyclng/stift/profiel/definitief/ en repo brand/definitief/. Sven uploadt zelf.

## Populaire renners en de gewone kijker
- `teckel` (20,6 s): profs met een teckel, daarna ik met de koe op mijn rug. `bank` (22 s): een etappe van 5 uur op de bank, met tv, chips en slapen.
- Nieuwe spullen in `props.js`: `C.tkop` (kop van een teckel), `C.teckel` (hele hond, `len` = lengte), `C.rugteckel` (rugzak met hond op `C.rider`), `C.bank`, `C.leuning` en `C.tv(x,y,w,h,scherm)`. De functie `scherm(w,h)` tekent binnen het glas, oorsprong linksboven. Zak chips op tafel is de partnerplek.
- Renners die weinig winnen: altijd met sympathie. Nooit "verliezer", geen verzonnen citaten, wel hun hond, vlog of rare hobby. De mislukking in het verhaal is altijd van "me".

## Engagement: pauzespel en vervolgserie
- `pauze` (12 s, loopt rond): gokkast met drie rijen die elk beeldje verspringt, precies 1 beeldje is de gouden koe. Vullen met DATA (`kop`, `rij`, `goud`, `onder`), aantallen per rij onderling ondeelbaar (9, 10, 11). Hooguit 1x per maand, telkens ander thema: je seizoen, je pechdag, je rol in de klassieker, je Tourploeg.
- `koe01` (20,8 s): Road to the Tour, aflevering 1. Elke aflevering: bordje "road to the tour. ep N" bovenaan, dagen tot de Tour (start vr 2-7-2027 Edinburgh), één mislukking, en de kijker beslist wat er daarna gebeurt. `koefiets` in de scene zet de koe op de fiets.

## Keuring: elke post 2% beter (Sven, 25-12-2026)
Alleen wat wij zelf in de hand hebben, dus geen likes of bereik. 100 punten: 50 gemeten, 50 zelf beoordeeld.

    python3 keur.py ../../posts/<datum>/*.mp4     # M = niveau 1, N2 = niveau 2 (strenger)

- Zelf beoordelen, 10 punten per onderdeel en streng: openingsvraag (snapt iemand het in 1 seconde), grap of draai aan het eind, feiten (2 bronnen, geen claim die verouderd kan zijn), tekening (niets half in beeld of over tekst heen), omschrijving (spreektaal en zegt wat je moet typen).
- Rente op rente: totaal van deze post >= totaal van de vorige video x 1,02. Niet gehaald: eerst beter maken, dan pas inplannen. Swipeposts vergelijk je met de vorige swipepost, alleen op de 50 eigen punten.
- Niveaus: haalt een post 95 of meer, dan komt er een strenger niveau bij in keur.py, zo afgesteld dat dezelfde post nog ongeveer 70 haalt. Lat gaat nooit omlaag. We zitten op niveau 2, omdat niveau 1 op 25-12 vol was (50 van 50).
- Feiten zijn een harde eis, geen punten (Sven 25-12: "De inhoud moet wel altijd kloppen als je een post over profs hebt"). Per bewering 2 bronnen, met link in de kop van de scene. Jaartal en discipline (weg, veld, gravel, baan) in beeld. Nakijken: huidige ploeg, uitslag, bedrag, afstand. Bedragen en regels altijd van het laatste seizoen. Een dag voor plaatsing nog eens kijken. Klopt het niet of vind je maar 1 bron, dan gaat de zin eruit.
- Punten zijn een middel. Meer beweging dan nodig levert expres niets op; een video die hoog scoort maar niet grappig is, gaat terug.
- Wat het meeste scheelde: gevulde achtergrond die meebeweegt (`C.veld`, `C.heuvel`, `C.baan`, `C.kamer`, `C.hek`), figuren groot in beeld, iets dat in seconde 1 door beeld raast, een klap in het geluid op elke titelwissel. `make.sh` zet het geluid zelf op -13,5 LUFS.
- Scores per post: projectgeheugen, cyclng-keuring.md. Nieuwe versies 25-12: `coffee2`, `vos2`, `types2`, `uur2`, `jaar2`.

## De koe keurt je filmpje (Sven, 25-12-2026)
Ons vaste format voor echte video's van kijkers: de video ligt in een gat in het gele papier, alles eroverheen is stift. De koe geeft per stukje een cijfer en telt alleen vlekken en bollen.

    sh clip.sh clip01 <video> proef 1 3.5 8     # proefbeelden met de echte video eronder: /tmp/w/clip01.jpg
    sh clip.sh clip01 <video> uit.mp4

- De regel `// KNIP a-b a-b` bovenaan de scene kiest de stukken. Beeldpunt (x,y) van een staande video van 720x1280 wordt (1,5x, 1,5y+90) op het doek.
- Alleen met schriftelijke YES van de maker, naam erbij. Het geluid van de video gaat er altijd uit (muziek van de speaker is een claim). Origineel nooit in deze openbare repo, wel in /mnt/project-files/cyclng/fanclips/.
- Voorbijgangers die groot in beeld komen krijgen een bord voor hun hoofd. Grappen gaan over het filmen van 'me', nooit over de mensen in beeld. Geen kinderen herkenbaar.
- Een volgende: kopieer `scenes/clip01.js`, volg hoofden met een lijstje [tijd, x, y] (zie `pad`).
- Regel `// SCHUIF 300` schuift de video omlaag, handig als de renner bovenin beeld staat en anders achter de titel verdwijnt.
- Voorbeelden: `clip01` (Vingegaard, koe zoekt vlekken), `clip02` (Mezgec op de rollen, 'the only pro i can keep up with', koe ziet haar moeder in de bus). Elke clip een nieuwe openingsgrap, de koe die vlekken telt is vast.
- Naam van de maker precies zoals die wil (voornaam of bijnaam mag). Wil iemand zijn account niet delen, dan nergens noemen, ook niet in deze repo.
- EINDE IS ALTIJD DE OPROEP (Sven 25-12-2026: "nog iets meer focus op dat mensen eigen filmpjes door moeten sturen"): laatste 4 s = `C.jouwclip(t,u,[drie voorstellen],'ballon van de koe')`, leeg vak 'your clip here', 'dm or tag @cyclng', koe met leeg cijferbord. Omschrijving heeft 1 vraag: stuur een filmpje dat je zelf gemaakt hebt, je naam komt erbij. Dag erna de laatste 4 s los als story.

## Meeliften met renners (Sven, 25-12-2026: "doe dat regelmatig")
- `braet` (19,8 s): de renner met de minste volgers van de Tour 2025. Hulpjes in de scene: `hart`, `bord` (kartonnen bord met naam), `weg` (landschap met weg), telefoon met teller en volgknop.
- `rex` (21,4 s): Tim Rex in de Giro van 2026 als eigen speelhalspel, etappe = level. Nieuw in `cast.js`: `mouth:'hap'` met `hap` 0..1 (kauwende mond), `oog:'pijn'` en `oog:'draai'`. Hulpjes in de scene: `rij` (dingen die precies in de mond vallen), `accu`, `ster`, `flits`, `vlieg` (ook bij). Bewust geen beeld, naam of geluid van Pac-Man of een ander bestaand spel.
- Vaste plek: dinsdag. De renner is de held, de mislukking is van 'me', en het einde vraagt iets wat zijn fans in een woord kunnen beantwoorden.
- Instagram: de renner uitnodigen via `collaborators` (dan niet ook in `carouselTags`). Hooguit 2 uitnodigingen per week, alleen als de hele video over die renner gaat.

## Muziek die bij de post past (Sven, 27-12-2026: "bijpassend geluid ipv altijd hetzelfde")
- Alle muziek maken we zelf: `sound/muziek.py` heeft 15 stijlen (ska, rock, surf, swing, musette, western, ragtime, mystery, fanfare, funk, bossa, cumbia, disco, quiz, chip). Melodie en akkoorden zijn eigen werk, dus geen claim mogelijk. Nooit bestaande liedjes nazingen.
- Klank: FluidSynth met de vrije soundfont FluidR3_GM (MIT-licentie). In een nieuwe container eerst: `apt-get install -y fluidsynth fluid-soundfont-gm`.
- Welke stijl bij welke video: de tabel `KEUZE` onderaan `muziek.py` (scene: stijl, toonhoogte, tempo, startdeel). Nieuwe scene = nieuwe regel. Nooit twee dagen achter elkaar dezelfde stijl. The Weekly Moo wisselt vanzelf per week.
- `sh make.sh` pakt de stijl vanzelf. Proberen: `MUZIEK=funk,2,1,0 sh make.sh ...`, oude trommel terug: `MUZIEK=uit`.
- Alleen het geluid van een bestaande video vervangen (beeld blijft gelijk): `sh muziek.sh <scene> <in.mp4> <uit.mp4>`.
- De muziek eindigt altijd met een slotakkoord 1 seconde voor het einde. Kies de lengte van een video zo dat lengte min 1 seconde een heel aantal maten is; dan vallen titelwissels op de tel.
- Stilte voor de grap: zet in het geluidsbestand `m.stil=[(van,tot)]`, dan valt de muziek daar bijna weg.
- Niemand van ons kan het geluid horen bij het maken. Controle is alleen gemeten (luidheid, tel). Zegt Sven dat een stijl niet klinkt: stijl wisselen in `KEUZE` en `muziek.sh` draaien.

## Twee vaste experts: ontwerp en animatie (Sven, 27-12-2026)
- Beschrijving: `.claude/agents/cyclng-ontwerp.md` en `.claude/agents/cyclng-animatie.md` in de hoofdmap van de repo. Ze lezen en meten alleen; ze plaatsen niets en passen de repo niet aan.
- Elke nieuwe of aangepaste video gaat langs allebei voordat hij ingepland wordt. Ze geven elk een cijfer op 50, wat MOET, wat BETER kan en 1 les.
- Wat zij zeggen is advies. Botst het met een regel van Sven, dan wint de regel.
- Samenvoegen: plek en grootte van ontwerp, timing en beweging van animatie. Daarna opnieuw `keur.py` en naar de beelden kijken.
- Lessen van de eerste ronde (stelvio, helm): op 0,0 s staat het onderwerp groot en rechtop in beeld en is de titel compleet; ballon altijd boven het hoofd en vlak bij wie praat; de grap boven y=1570; geen handen naast het hoofd (lijken oren); titelwissels op de tel; muziek een halve seconde weg voor de grap; in een trendpost geen partnerplek.

## Niveau 3 van de tekenmotor (28-12-2026)

Sven 27-12-2026: "Ik wil zelfde stijl aanhouden maar het niveau mag nog wel flink stuk omhoog". Zelfde stift en papier, meer diepte en leven.

- Aan of uit: `NIVEAU=2` voor een commando geeft de oude, platte look. `FPS` staat standaard op 24.
- Vlakken krijgen vanzelf stiftbanen en een donkere rand rechtsonder. `sh:0` zet die rand uit, `sh:20` maakt hem breder.
- Camera: `D.cam(zoom,cx,cy,dx,dy,y0)` voor het landschap, daarna `D.uncam(y)` (lijn op hoogte y, 0 = geen lijn). Titels teken je NA `D.uncam()`, dan staan ze stil. Zet tekst met een camera erop nooit rechts van x=960.
- Figuren: `sq` (inveren, positief = platter), monden `tanden`, `grijns`, `tong`, `tired` boven .45 geeft rode wangen, `C.stof(x,y,s,u)` geeft een stofwolk. Knipperen, ademen en schaduw gaan vanzelf (`knipper:0`, `adem:0`, `schaduw:0`).
- `C.bub`: de punt wordt vanzelf kort gehouden, dus zet de ballon vlak boven wie praat.
- `C.baan` heeft `doek` (kleur achter het publiek), `hout` en `nerf`: geef elk deel een eigen kleur.

Vaste punten van de twee experts:

1. Beeld 1: de grootste titel van de video, hooguit 12 letters per regel, alles al heel in beeld. Beweging komt van iets dat voorlangs raast.
2. Een grap: aanloop, kwart tot halve seconde stilte in beeld EN geluid (`m.stil`, en in de scene `t` vastzetten), klap, reactie. De clou staat daarna minstens 1 seconde.
3. `max:900` bij elke titel. De stift maakt hem ongeveer 30 px breder.
4. Laatste 0,3 s: terug naar beeld 1 (de helm vliegt terug, een geel vlak vult het beeld), dan loopt de video door.
5. Wissels hard met een klein duwtje (zoom 1,06 naar 1), niet inschuiven.

- Mailkaartje (scene `ooo`, out of office): `mail(regel 1, regel 2, kleur, nummer)` boven, tekening eronder. Regel 1 = smoes, regel 2 = de waarheid; in de video komt die na 1 s met een klap en klapt ook de tekening om. In de aanloop alleen de smoes laten zien, niets dat de clou verklapt.
- Klimduel (elke maandag): `duel.js` geeft titels, klok bij gelijke snelheid, bergen en de twee banen onder elkaar: `const U=Duel(D,C,t,T,kmPerUur)`. Voorbeeld `scenes/galibier.js` met `sound/galibier_sound.py` (zelfde tijden `C` en `J`). Lessen: ballon nooit over het ding waar de grap over gaat; klok en kilometerborden uit dezelfde som; `v*factor/12` onder de helft van de tussenafstand van strepen en gras.
- Landschap in 1 regel: `C.land(t,v,{y,lucht,berg,heuvel,veld,weg,zon,maan,wolk,bomen,streep,gras,spriet})` (props.js). `v` = snelheid, 0 = stilstaand, `streep:0` = onverharde weg. Zweetdruppels: `C.zweet(t,x,y,z,n)`.
- Stilte voor de clou: laat `t` in de scene stilstaan (`if(t>a&&t<b)t=a`) en zet dezelfde tijden in `m.stil` van het geluid.

## Niveau 4 van de tekenmotor: licht, schaduw en wereld in ELKE post (28-12-2026)

Sven 28-12-2026, 13:30: "Top, dit moet dus over de gehel lijn gebeuren he. Met andere woorden, bij alle posts". Dus elke post, ook wat al ingepland stond, krijgt deze look. Het zit in de motor en gaat vanzelf: opnieuw maken met `make.sh`, `slides.sh` of `clip.sh` is genoeg.

- Aan of uit: `NIVEAU=3` geeft de vorige look, `WERELD=0` alleen het vanzelf getekende landschap uit.
- Licht: elk vlak en elk been krijgt 4 harde stifttinten. De zon staat links (`D.zon=1`) of rechts (`-1`); wie een zon tekent zet dat vanzelf goed. `stof:'katoen'` voor kleding, `stof:'helm'` voor glans.
- Schaduw hoort bij de GROND, niet bij de voeten. Springt een figuur, geef dan `op` mee (pixels boven de grond) in plaats van y te verlagen; `...C.hop(t,duur,hoogte)` doet de hele sprong (door de knieen, los, landen). Voertuigen en losse dingen: `C.blok(x,y,schaal,[punten])`.
- Acteren: `gevoel` zet een vaste stemming, `kijk`/`kijkv` of `D.blik=[x,y]` waar iedereen naar kijkt. Ogen en wenkbrauw zitten onder de helmrand.
- Landschap vanzelf: een scene die alleen `C.ground(y)` tekent krijgt per deel een eigen landschap onder de titels. Sturen: `C.ground(y,{land:'kamer'|'nacht'|'sneeuw'|'modder'|'droog'|'gras'|'lucht'|'weg'|0, n:kleur 0-5, v:snelheid, dorp:0, zon:0, wolk:0, toch:1})`. `kit.js` loopt de video daarvoor eerst droog na, dus een scene mag niets onthouden tussen twee beelden.
- Voorgrond (gras, steentjes) schuift mee zodra `D.loop` gezet is; `C.land`, `C.poles` en het landschap hierboven doen dat zelf.
- Echte video (`clip.sh`): bekijk altijd proefbeelden MET de video eronder. Op 28-12 lag er even een gele waas over het echte beeld.
- Elke NIEUWE video krijgt ook minstens 1 kort shot in echt 3D uit `ruimte.js` (zie hieronder). Vlakke video's scoren op de Toy Story-ladder 20 van de 70, de 3D-video `dave` 28.

## Niveau 5 (28-12-2026): Svens master prompt samengevoegd met onze stift
Sven: "Voeg bovenstaande prompt bij hetgeen wij al hebben om zo alles te optimaliseren". Onze stiftstijl blijft, zijn regels komen erbij. Staat vanzelf aan (NIVEAU=5), opnieuw maken is genoeg.

Wat de motor zelf doet
- Wereld is geschilderd: lucht, bergen, gras en asfalt bestaan uit losse verfstreken (`verf` in pen.js) met een dunne gekleurde rand. Alleen figuren houden de dikke zwarte lijn. Kleur van de lucht bepaalt licht en schaduw (`sfeer`), harde banen zonlicht over het hele beeld (`eindlicht`, uit met `window.LICHT=0`), schaduw van arm, hoofd en kop op het lijf (`C.opval`).
- Fiets op ware maat (`C.fiets`, maten in `C.M`): zuivere cirkels, diamantframe, cranks om de trapas, stuur lager dan het zadel, voeten vast op de pedalen, platte rug, handen op de grepen (`C.renner`). Frame krijgt de kleur van het shirt. `tt:1` tijdritfiets, `baan:1` baanfiets, `D.oud=1` oude fiets, `drop:1` onderin de beugel, `zit` 0 tot 1 rechtop. Wielrenners zien fouten meteen: nooit een kromme fiets.
- Alles wat de grond raakt heeft een snelheid v (px/s): `D.loop=t*v` voor gras en asfalt, strepen op v, `ph:t*v/s` voor de benen (s = wielstraal). Niemand trapt sneller dan ongeveer 12,5 (120 toeren). Spaken blijven dan de goede kant op draaien.
- Fietscomputer voor tijd, km, stijging: `C.meter(x,y,breedte,[[label,waarde],..])`, NA `D.uncam()` tekenen zodat hij niet meezoomt. `C.pct(g)` geeft de kleur bij een stijging.
- Koe: droog en uitgestreken (`lach:1` alleen met een reden). Lopen met `stap:(eindtijd-u)*5`, nooit huppen. Kop met `C.kijk(t)` (een trage beweging, dan stil). Eerst kijken, dan stil, dan pas de ballon.

Regels uit de prompt die voor elke nieuwe video gelden
1. Opbouw 15 tot 20 s: 0-2 s de vraag groot in beeld (split screen bij een duel), 2-12 s samen lijden met lopende cijfers, 12-16 s de clou, laatste 2 s een echte vraag.
2. Boven en onder 120 px geen belangrijke tekst (onder houden we zelfs 350 px vrij voor de knoppen). `node tekst.js <scene>` moet "alles goed" zeggen: niets afgesneden, niets over elkaar.
3. Tellers, bordjes en titel zeggen hetzelfde op hetzelfde moment ("2 km" op het bord = 2 km op de computer).
4. Cijfers en feiten kloppen (twee bronnen), de rest is droge humor over wat iedereen op de fiets herkent.
5. Een camerabeweging met een reden, bijvoorbeeld dicht op het gezicht beginnen en dan terug (galibier.js i==3).

Bewust niet letterlijk overgenomen
- Exacte 3 px vectorlijn en vaste lettertypes: dat haalt de herkenbare stift weg. Wel zijn de lijnen nu overal even dik en rustig.
- "Vote below": Facebook toont zulke posts minder, dus een echte vraag over iets wat mensen meemaakten.
- Kleuren uit de prompt gebruiken we als accent (geel papier, asfaltgrijs, blauw, sneeuwwit, roze), elk deel houdt zijn eigen kleurwereld.

Voorbeeldfilms van Sven (alleen techniek, nooit figuren): Gatto van Pixar is de beste maatstaf, daar zie je de verf en de lijn van de hand over het 3D-beeld heen. Verder Hoppers (simpele vormen, rustige geschilderde achtergrond, droog spel), Not Alone (warm licht), Masha en de Beer (verhaal zonder woorden, rijke stof).

## Groeien in stappen, altijd herkenbaar (Sven, 28-12-2026)
Sven: "zorg dat onze content ook langzaam evolueert zoals bijvoorbeeld Toystory gedaan heeft" en "Let op: onze content moet herkenbaar blijven!!"
Blijft altijd: geel papier, dikke stift, handletters, 'me' in roze met witte helm en buikje, de koe, het logo, de grap aan het eind.
3D mag sinds 28-12 (Sven: "Mag wat mij betreft maar in kleine stapjes en het moet niet AI achtig lijken"), op deze manier: `ruimte.js` rekent alleen ruimte en camera uit, elke lijn en elk vlak komt uit onze eigen stift (`D.line`, `D.shape`, `D.limb`). Nooit gladde glans, verlooptinten over een figuur, bewegingsonscherpte of gladde poppetjes. Wel mag: harde stiftvlakken licht en donker, een hoekig lichtvlekje op de helm, en waas of onscherpte alleen op de achtergrond of vlak voor de camera. Figuren bewegen 12 keer per seconde (`tq`), de camera 24 keer. Gebruik: `const T=Ruimte(D,C); T.camera({th,d,h,look,f,cy}); T.vlak(...); T.berg(...); T.renner(O,{...}); T.koe(O,k);` met th 0 = opzij, 90 = van achteren, -90 = van voren. Voorbeeld: `scenes/dave.js`. Lessen: ontwerp elk aanzicht van 'me' apart, teken niets dat dichter dan 7 eenheden bij de camera staat, laat titel, klap en beeld in hetzelfde beeldje vallen, en tel een getal uit de titel na in beeld.
1. Diepte in lagen plus 1 kort 3D-shot van 2 a 3 seconden, vanaf klimduel 4 (11-1-2027): `const L=Diep(D,C,t,v,{y,z}); L.achter(); ...figuren...; L.voor();` uit `diepte.js`. Bergen vervagen in de verte, onscherpe bloemen schieten vlak voor de camera langs (alleen onder y=1570). z loopt langzaam op van 1 naar 1.2 = het beeld in rijden.
2. Spel in gezicht en houding (februari). 3. Licht en weer (maart; kleuren in `scenes/groei.js`, n=3). 4. Een hele klim in 3D in 1 opname (mei). 5. Een kort verhaal met de koe (juli).
**Eindpunt: Toy Story 5 (2026)** (Sven 28-12-2026: "De content moet uiteindelijk op huidig visueel niveau ToyStory komen (zie dit voorlopig als eindpunt), werk hier in die 2% verbetering per post naar toe"). Alleen licht, camera, acteren en verhaal, nooit figuren of look. Pixar combineert daar zelf echt licht met getekende strepen, dus onze stift is geen omweg. Meetlat: 7 onderdelen op 10 (LICHT, VORM, STOF, WERELD van ontwerp; SPEL, CAMERA, VERHAAL van animatie), Toy Story 5 = 70. dave versie 2 = 15, versie 3 = 24, versie 4 = 28 (versie 5 heeft de laatste punten verwerkt). Elke nieuwe video hoort minstens 2% hoger te zitten dan de vorige op dezelfde manier gemaakte video.
Licht in `ruimte.js`: `T.zon({L,licht,donker,kl,kd,km,vloer})` zet de zon, daarna krijgt elk deel vanzelf 4 stifttinten; tegenlicht als de zon achter hem staat. `T.schaduwen()` voor de slagschaduw (met `T.renner(O,{...,sw:1})` en `T.koe(...,{sw:1})`), `stof:'glad'|'haar'|'blad'` voor materiaal, `boog` laat stiftstrepen de vorm volgen, `D.shape(...,{ang,hk:0})` zet de streeprichting vast (berg langs de helling, weg naar het verdwijnpunt). Wereld: `T.boom`, `T.bol`, `T.zonnebloem`, `T.doos`, `T.baal`, `T.bord`, `T.wolk`. Gezicht: `mond`, `hap`, `kijk`, `lid`, `brauw`, `ogenop`.
Lessen: vul vlakken in 3D met `T.vul3`, nooit `vul` + `T.p` (punten naast de camera geven enorme getallen en laten de browser crashen); licht en schaduw nooit over de zwarte lijn; open mond is rond, met tanden boven en tong onder, anders lijkt hij van voren een snor; bekijk elk beeldje rond een wissel op ware grootte.
Een stap blijft alleen als mensen er minstens even lang naar kijken. Proefkaart: `DATA='{"n":2}' node rec.js groei 1.3`.
