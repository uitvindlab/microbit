# Les 54: Knikkerbaan-stopwatch

## Welkom! @showdialog

Hoe snel is jouw **knikker**? Je bouwt een knikkerbaan van karton met een echte **tijdmeting**, net als bij een schaatswedstrijd! ⏱️

Rolt de knikker door de **start**, dan gaat de klok lopen. Bij de **finish** zie je de tijd in **milliseconden**. En de micro:bit onthoudt je **record**.

Dit heb je nodig:

- je micro:bit, de USB-kabel en het batterijpakje
- een lange strook karton, ongeveer zo lang als je arm en 10 cm breed (bijvoorbeeld van een doos)
- keukenfolie, plakband en een schaar
- een **metalen** knikker of kogeltje, of een gewone knikker met folie eromheen
- een paar dikke boeken

![Een goot van karton met twee tijdpoorten van folie: start aan P0, finish aan P1, een lange strook aan GND](https://uitvindlab.nl/microbit/img/knikkerbaan.png)

## 💡 Een tijdpoort @showdialog

Bij schaatsen en skiën staat bij de start en bij de finish een **tijdpoort**. Gaat de sporter erdoor, dan drukt een computer op de **stopwatch**. Dat is veel preciezer dan een mens met een knopje!

Jij maakt twee tijdpoorten van **folie**. In elke poort zit een strook aan een **pin** en een strook aan **GND**.

Rolt de knikker met folie erdoor, dan raakt hij **allebei** de stroken. Er loopt een piepklein stroompje: voor de micro:bit is dat net alsof je de pin **aanraakt**. ⚡

## 💡 Wat is een milliseconde? @showdialog

Een **milliseconde** is heel kort: **1000** milliseconden zijn samen **1 seconde**. Knipper met je ogen: dat duurt al zo'n **100** milliseconden! 👀

De micro:bit heeft een klok die telt vanaf het moment dat hij aangaat. Dat is ``||input:looptijd (ms)||``. Hij telt **1000** per seconde.

**Wat:** Je laat de micro:bit onthouden hoe laat het is als de knikker door de **start** rolt.

**Waarom:** Zonder starttijd kun je straks niet uitrekenen hoe lang de knikker erover deed.

## Een doosje voor de start

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **start** en klik op **Ok**.

```blocks
let start = 0
```

**Weet je nog?** Een variabele is een doosje met een naam erop. Hierin bewaar je straks de tijd van de start.

## De startpoort

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld.

```blocks
let start = 0
input.onPinPressed(TouchPin.P0, function () {
})
```

**Wat doet dit blokje?** Alles wat erin zit gebeurt als pin **P0** met **GND** verbonden wordt. Dat gebeurt als de knikker door de startpoort rolt.

## Iets in het doosje

Sleep ``||variables:stel start in op 0||`` in het P0-blok.

```blocks
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = 0
})
```

**Let op:** staat er een andere naam in het blokje? Klik op het pijltje en kies **start**.

## Hoe laat is het?

Klik op ``||input:Invoer||`` en dan op **...meer**. Sleep ``||input:looptijd (ms)||`` op de **0**.

```blocks
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
})
```

**Wat doet dit blokje?** De micro:bit kijkt op zijn klok en stopt die tijd in het doosje **start**. Net alsof je op je horloge kijkt en het opschrijft. ⌚

## Rennen, konijn!

Klik op ``||basic:Basis||`` en sleep ``||basic:toon pictogram||`` onder het stel-blok. Kies het **konijn**. 🐇

```blocks
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
```

**Waarom?** Zo zie je dat de klok loopt.

## Probeer het

Klik op de micro:bit op het scherm op pin **P0**. Zie je het **konijn**? Dan is de knikker door de start!

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de finish @showdialog

**Wat:** Bij pin **P1** rekent de micro:bit uit hoe lang de knikker erover deed, en laat hij die tijd zien.

**Waarom:** Dat is je **tijd**. Hoe kleiner het getal, hoe sneller je knikker!

## Een doosje voor de tijd

Maak nog een variabele en noem hem **tijd**.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
```

## De finishpoort

Sleep nog een ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld. Klik op **P0** en kies **P1**.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
})
```

**Wat doet dit blokje?** Dit is de finish. Het gebeurt als de knikker pin **P1** met **GND** verbindt.

## De tijd invullen

Sleep ``||variables:stel tijd in op 0||`` in het P1-blok. Kies met het pijltje **tijd**.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = 0
})
```

## 💡 Hoe lang duurde het? @showdialog

Stel: je vertrekt om **5 uur** en je komt aan om **7 uur**. Hoe lang was je onderweg? **7 - 5 = 2** uur!

Met de knikker werkt het net zo. De klok zei bij de start **5000** en bij de finish **7350**.

**7350 - 5000 = 2350** milliseconden. Dat is iets meer dan **2 seconden**. Dus: **finish min start**.

## Min

Klik op ``||math:Rekenen||`` en sleep ``||math:0 - 0||`` op de **0** van het stel-blok.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = 0 - 0
})
```

## De klok bij de finish

Sleep ``||input:looptijd (ms)||`` op de **eerste 0**.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - 0
})
```

## Min de start

Klik op ``||variables:Variabelen||`` en sleep het ronde blokje ``||variables:start||`` op de **tweede 0**.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
})
```

**Wat staat er nu?** _Tijd is: de klok nu, min de klok bij de start._

## Laat de tijd zien

Sleep ``||basic:toon nummer||`` onder het stel-blok.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(0)
})
```

## De tijd

Sleep het ronde blokje ``||variables:tijd||`` op de **0** van ``||basic:toon nummer||``.

```blocks
let tijd = 0
let start = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
})
```

## Probeer het

Klik op pin **P0**: het konijn komt. Tel rustig tot **twee** en klik dan op pin **P1**.

Schuift er een getal voorbij van ongeveer **2000**? Dat zijn **2 seconden**! Probeer het ook eens heel snel achter elkaar. ⏱️

## 🧩 Nu: het record @showdialog

**Wat:** De micro:bit onthoudt je **snelste** tijd. Ben je sneller dan ooit? Dan hoor je een feestdeuntje.

**Waarom:** Zo kun je steeds proberen je eigen **record** te verbreken!

## Een doosje voor het record

Maak een variabele en noem hem **record**.

```blocks
let tijd = 0
let start = 0
let record = 0
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
})
```

## Een heel groot record

Sleep ``||variables:stel record in op 0||`` in ``||basic:bij opstarten||``. Typ op de **0** het getal **99999**.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
})
```

**Waarom zo groot?** **99999** milliseconden is meer dan anderhalve minuut. Zo traag is geen knikker! Dus je eerste rit is altijd meteen een record.

## Sneller dan ooit?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in het P1-blok, **onder** ``||basic:toon nummer||``.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (true) {
    }
})
```

## Kleiner dan

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (0 < 0) {
    }
})
```

## Jouw tijd

Sleep het ronde blokje ``||variables:tijd||`` op de **eerste 0**.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < 0) {
    }
})
```

## Het record

Sleep het ronde blokje ``||variables:record||`` op de **tweede 0**.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
    }
})
```

**Wat staat er nu?** _Als je tijd kleiner is dan het record..._ Een **kleinere** tijd betekent: **sneller**!

## Nieuw record onthouden

Sleep ``||variables:stel record in op 0||`` in het ``||logic:als||`` blok.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = 0
    }
})
```

## Jouw tijd wordt het record

Sleep het ronde blokje ``||variables:tijd||`` op de **0** van dat stel-blok.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
    }
})
```

**Wat doet dit blokje?** Het oude record gaat uit het doosje en jouw nieuwe tijd gaat erin. Nu moet je **die** tijd verslaan!

## Feest!

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie dadadum op de achtergrond||`` onder het stel-blok. Kies de melodie **opstarten**.

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Een blij gezicht

Sleep ``||basic:toon pictogram||`` onder de melodie. Kies het **blije** gezicht. 😀

```blocks
let tijd = 0
let start = 0
let record = 99999
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Happy)
    }
})
```

## Geluid niet via pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let tijd = 0
let start = 0
let record = 99999
pins.setAudioPinEnabled(false)
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Happy)
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 is nu je startpoort! Met dit blokje komt het geluid alleen uit het luidsprekertje.

## Probeer het

Doe een **trage** race: klik op **P0**, tel tot **drie** en klik op **P1**. Komt het blije gezicht? Je eerste race is altijd een record.

Doe nu een **snelle** race. Weer een record? 🎉 En nog een **trage**: dan blijft het stil.

## 🧩 Nu: opnieuw beginnen @showdialog

**Wat:** Met knop **A** wis je het record.

**Waarom:** Komt er een nieuwe speler, of bouw je de baan anders? Dan begin je met een schone lei.

## Knop A

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld.

```blocks
let tijd = 0
let start = 0
let record = 99999
pins.setAudioPinEnabled(false)
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Happy)
    }
})
input.onButtonPressed(Button.A, function () {
})
```

## Record wissen

Sleep ``||variables:stel record in op 0||`` in het knop-A-blok. Typ weer **99999**.

```blocks
let tijd = 0
let start = 0
let record = 99999
pins.setAudioPinEnabled(false)
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Happy)
    }
})
input.onButtonPressed(Button.A, function () {
    record = 99999
})
```

**Waarom 99999?** Net als bij het opstarten: dan is de volgende rit weer meteen een record.

## Scherm leeg

Sleep ``||basic:Wis scherm||`` onder het stel-blok. Je vindt hem bij ``||basic:Basis||`` onder **...meer**.

```blocks
let tijd = 0
let start = 0
let record = 99999
pins.setAudioPinEnabled(false)
input.onPinPressed(TouchPin.P0, function () {
    start = input.runningTime()
    basic.showIcon(IconNames.Rabbit)
})
input.onPinPressed(TouchPin.P1, function () {
    tijd = input.runningTime() - start
    basic.showNumber(tijd)
    if (tijd < record) {
        record = tijd
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.InBackground)
        basic.showIcon(IconNames.Happy)
    }
})
input.onButtonPressed(Button.A, function () {
    record = 99999
    basic.clearScreen()
})
```

**Wat doet dit blokje?** Een leeg scherm betekent: klaar voor een nieuwe wedstrijd.

## Probeer het

Druk op knop **A**. Doe dan een trage race met **P0** en **P1**. Komt het blije gezicht weer? Dan is het record gewist. ✔️

## 🧩 Nu: de knikkerbaan bouwen @showdialog

**Wat:** Je bouwt een goot van karton met een startpoort en een finishpoort van folie.

**Waarom:** Dan drukt de knikker zelf op de stopwatch, precies op tijd.

**Nodig:** De strook karton, keukenfolie, plakband, een schaar, de knikker en de boeken.

## Bouwen: de goot

Vouw de strook karton **in de lengte** dubbel, zodat je een **V** krijgt. Doe hem een beetje open: een knikker moet erin liggen en **allebei** de kanten raken.

![Een goot van karton met twee tijdpoorten van folie: start aan P0, finish aan P1, een lange strook aan GND](https://uitvindlab.nl/microbit/img/knikkerbaan.png)

**Kijk ook naar het rondje in het plaatje:** zo ligt de knikker in de goot.

## Bouwen: de lange strook

Scheur een strook folie af, zo lang als de goot en **2 vingers** breed. Plak hem op de **rechterwand**, van boven tot onder, **net boven de vouw**.

Plak alleen de **bovenrand** vast. De knikker moet over **kale folie** rollen: plakband laat geen stroom door.

## Bouwen: de startpoort

Plak een strook folie zo lang als je **hand** op de **linkerwand**, ook net boven de vouw. Laat bovenaan eerst een **hand** ruimte vrij, zodat de knikker al rolt.

**Let op:** de folie mag niet over de vouw heen. Dan raakt hij de rechterstrook en is de poort altijd dicht!

## 💡 Waarom zo'n lange poort? @showdialog

De micro:bit wil **zeker** weten dat een pin echt wordt aangeraakt. Daarom kijkt hij een paar keer vlak na elkaar. Pas als het **steeds** zo is, gaat het blok af.

Een korte poort is te snel voorbij: dan mist de micro:bit de knikker. Met een poort zo lang als je **hand** raakt de knikker de folie lang genoeg.

Rolt je knikker heel hard? Maak de poorten dan nog wat **langer**.

## Bouwen: de finishpoort

Plak nog zo'n strook op de **linkerwand**, vlak voor het **einde** van de goot. Ook nu: net boven de vouw, niet eroverheen.

## Bouwen: de draadjes

Maak drie lange **foliedraadjes**. Zet ze vast in de grote gaten van **P0**, **P1** en **GND**.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Let op:** de draadjes mogen elkaar en de andere pinnen **niet** raken. Heb je krokodillenklemmen met draadjes? Die zijn nog makkelijker.

## Bouwen: aansluiten

Plak de draadjes aan de stroken: **P0** aan de startpoort, **P1** aan de finishpoort en **GND** aan de lange strook. Plak ze vast aan de **bovenkant** van de stroken, waar de knikker niet komt.

## Bouwen: schuin zetten

Leg het **begin** van de goot op een stapel boeken. Het einde ligt op tafel of op de grond. Zet er een bakje achter om de knikker op te vangen.

## Bouwen: de knikker

Is je knikker van **glas**? Glas laat geen stroom door! Wikkel hem strak in folie. Rol hem daarna stevig tussen je handen tot hij **glad** is.

Een **metalen** knikker of kogeltje mag zo, zonder folie.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test de poorten

Leg de knikker **stil** in de startpoort, tegen beide wanden. Komt het **konijn**? Leg hem daarna stil in de finishpoort. Komt er een getal?

**Gebeurt er niks?** Druk de folie platter, maak de knikker gladder of leg er nog een laagje folie bij. Hier is geen drempel nodig: folie tegen folie geleidt meteen heel goed.

## Race!

Druk op knop **A**. Leg de knikker bovenaan de goot en laat hem **los**. Niet duwen!

Zie je het konijn en daarna je tijd? Schrijf hem op. Probeer het een paar keer. 🏁

## 💡 Echte sporttiming @showdialog

Bij **rodelen** meten ze de tijd zelfs in **duizendsten** van een seconde. Dat zijn milliseconden, net als bij jou!

Bij hardlopen staat er bij de finish een **camera** die duizenden foto's per seconde maakt. Zo zien ze wie er net iets eerder was: een **fotofinish**. 📸

Jouw knikkerbaan werkt net als de echte tijdpoort: de knikker drukt zelf op **start** en **stop**.

## Sneller maken

Leg er een boek bij, zodat de baan **steiler** wordt. Wordt je tijd kleiner? Hoor je het feestdeuntje van een nieuw record? 🎉

Probeer ook een andere knikker. Is een zware knikker sneller dan een lichte?

## Klaar! @showdialog

Wauw! Je hebt een echte **tijdmeting** gebouwd die tot op de milliseconde meet. Dat kunnen de profs ook! 🏆

🔑 **Geheime code: TOPTIJD**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat met knop **B** je **record** zien. Gebruik ``||basic:toon nummer||`` met het ronde blokje ``||variables:record||``.
2. Laat bij de start ook een kort **piepje** horen, net als het startschot bij een wedstrijd.
3. Lastig: reken je tijd om naar **centimeters per seconde**. Meet hoe ver de poorten uit elkaar liggen, bijvoorbeeld **50 cm**. Snelheid is **50 × 1000 ÷ tijd**.
