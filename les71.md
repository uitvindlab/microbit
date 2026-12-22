# Les 71: Gitaar

## Welkom! @showdialog

Je bouwt een **gitaar** van karton! 🎸 De micro:bit zit op de gitaarkast.

Houd je hand **boven de lampjes**: zo kies je de toon. Met drie **fretjes** van folie op de hals speel je laag, midden of hoog. En kantel je de gitaar, dan **buigt** de toon, net als bij een echte rockster!

**Wat heb je nodig?** Een **micro:bit V2** (met luidsprekertje), de USB-kabel, het batterijpakje, een lege doos (bijvoorbeeld van cornflakes), een lange strook stevig karton, keukenfolie en plakband.

![Een doos met de micro:bit erop, de pinnen wijzen naar een kartonnen hals met drie foliefretjes en een folie-duimsteun](https://uitvindlab.nl/microbit/img/gitaar-bouwen.png)

## 💡 Hoe maakt een gitaar muziek? @showdialog

Een gitaar heeft **snaren**. Tokkel je erop, dan gaan ze heel snel **trillen**. Die trilling hoor je als een toon.

Een **korte** snaar trilt sneller dan een lange. Sneller trillen klinkt **hoger**. Daarom drukt een gitarist de snaar op de hals op een **fret**: dan wordt het trillende stuk korter.

Jouw gitaar heeft geen snaren. Hij maakt de toon met het luidsprekertje van de micro:bit. Jij kiest hoe hoog, met je hand, je vingers en door te kantelen. 🎶

## 💡 Licht meten @showdialog

Weet je nog, het **lichtorgel**? De **lampjes** van de micro:bit kunnen ook licht **voelen**.

``||input:lichtniveau||`` geeft **0** als het helemaal donker is en **255** als het heel licht is. Binnen in huis is het vaak maar **20 tot 100**. Daarom meet je eerst hoe licht het bij jou is.

**Wat:** Je laat het lichtgetal op het scherm zien.

**Waarom:** Met dat getal stem je straks je gitaar, net als een echte gitarist.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## Meet het licht

Klik op ``||input:Invoer||`` en sleep ``||input:lichtniveau||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit blokje?** De micro:bit meet steeds hoeveel licht er op de lampjes valt, en laat dat getal zien.

## Probeer het

Linksboven bij de micro:bit op het scherm zit een **zonnetje**. Sleep het omhoog en omlaag. Verandert het getal mee? ☀️

![Het schuifje met het zonnetje bij de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: hand weg

Houd de micro:bit in de kamer waar je wilt spelen. Hand **weg** van de lampjes. Welk getal zie je? Schrijf het op.

Dit is je **lichtgetal**, bijvoorbeeld **80**. Elke kamer is anders: daarom meet je zelf. Houd je hand er nu boven: wordt het getal kleiner? ✋

## Het meetblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## 💡 Een doosje voor de laagste toon @showdialog

Je gitaar speelt straks steeds tussen een **laagste** toon en een toon die **twee keer zo hoog** is.

Die laagste toon bewaar je in een **variabele**: een doosje met een naam erop. Je noemt hem **basis**. Straks veranderen de fretjes wat er in het doosje zit.

**262** is de toon **C**. Dat is de eerste toets van "do re mi".

**Wat:** Je maakt het doosje basis en doet er 262 in.

**Waarom:** Zo weet de gitaar waar hij begint.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **basis** en klik op **Ok**.

```blocks
let basis = 0
basic.forever(function () {
})
```

## Begin bij C

Sleep ``||variables:stel basis in op 0||`` in ``||basic:bij opstarten||``. Typ **262** op de 0.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
})
```

## 🧩 Nu: Tokkelen op het logo @showdialog

**Wat:** De gitaar speelt alleen als je het **logo** aanraakt. Laat je los, dan is hij stil.

**Waarom:** Zo bepaal jij wanneer je speelt, net als tokkelen op een snaar.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Raak je het logo aan?

Klik op ``||input:Invoer||`` en sleep ``||input:logo wordt ingedrukt||`` op het woord **waar**.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
    } else {
    }
})
```

**Wat doet dit blokje?** Het **logo** boven de lampjes is een knop die je alleen hoeft aan te raken. Dit blokje kijkt: raak je het nu aan?

## Een toon

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon (Hz)||`` in het **dan**-gat.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(262)
    } else {
    }
})
```

**Wat doet dit blokje?** Het speelt een toon die **blijft klinken**, tot je hem een andere toon geeft of hem stopt.

## Stil als je loslaat

Sleep ``||music:stop alle geluiden||`` in het **anders**-gat.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(262)
    } else {
        music.stopAllSounds()
    }
})
```

## Probeer het

Klik op het **logo** van de micro:bit op het scherm (het ovaaltje boven de lampjes) en **houd** de muisknop ingedrukt. Hoor je een toon? Laat los: is het stil? 🎵

Geluid hoor je op een micro:bit V2 (met luidsprekertje).

## 🧩 Nu: De toon uit licht @showdialog

**Wat:** Je maakt de toon hoger als er meer licht is. Donker geeft de toon **basis**, jouw lichtgetal geeft **twee keer basis**.

**Waarom:** Zo speel je met je hand boven de lampjes: hand dichtbij is laag, hand weg is hoog.

## Plus

Klik op ``||math:Rekenen||`` en sleep ``||math:0 + 0||`` op de **262** in ``||music:speel toon (Hz)||``.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(0 + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Waarom plus?** In het **eerste** gat komt de toon van het licht. Het **tweede** gat bewaar je voor later: daar komt het buigen van de toon.

## Vertalen

Sleep ``||math:vertaal||`` op de **eerste 0** van het plus-blok.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(0, 0, 1023, 0, 4) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Wat doet dit blokje?** Het **vertaalt** een getal van de ene schaal naar de andere. Zoals een meetlat in centimeters omrekenen naar stappen.

## Het licht erin

Sleep ``||input:lichtniveau||`` op de **eerste 0** van ``||math:vertaal||``.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 1023, 0, 4) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Jouw lichtgetal

Typ op de **1023** jouw **lichtgetal**, bijvoorbeeld **80**.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, 0, 4) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Wat staat er nu?** Licht gaat van **0** (donker) tot **80** (hand weg). Zo is de gitaar gestemd voor jouw kamer.

## Van basis

Sleep het ronde blokje ``||variables:basis||`` op de **0** achter **naar vanaf**.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, 4) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Keer

Sleep ``||math:0 × 0||`` op de **4** helemaal achteraan in ``||math:vertaal||``.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, 0 * 0) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Twee keer basis

Sleep nog een ``||variables:basis||`` op de **eerste 0** van het keer-blok. Typ **2** op de tweede 0.

```blocks
let basis = 0
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Wat staat er nu?** _Vertaal het licht van 0 tot 80 naar een toon van 262 tot 524._ Twee keer zo snel trillen klinkt precies **een rijtje do-re-mi hoger**.

## Probeer het

Sleep het **zonnetje** naar beneden. Houd dan het **logo** ingedrukt: een lage toon. Laat los, zet het zonnetje hoger, en houd het logo weer vast. Hoger? 🎶

## 🧩 Nu: Drie fretjes @showdialog

**Wat:** Pin **P0**, **P1** en **P2** worden fretjes. P0 doet in het doosje een **lage** basis, P1 de **middelste**, P2 een **hoge**.

**Waarom:** Zo speel je met je vingers op de hals laag, midden of hoog, net als op een echte gitaar.

## Geluid niet via pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let basis = 0
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar pin 0 wordt een fretje! Zo stoort het geluid je vingers niet.

## Fretje P0

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Laag

Sleep ``||variables:stel basis in op 0||`` in het blok van pin **P0**. Typ **131**.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
    basis = 131
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Waarom 131?** Dat is de helft van 262: dezelfde C, maar **lager**.

## Fretje P1

Klik met de **rechtermuisknop** op het blok van pin **P0** en kies **Dupliceren**. Kies in de kopie **P1** en typ **262**.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
    basis = 131
})
input.onPinPressed(TouchPin.P1, function () {
    basis = 262
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Fretje P2

Dupliceer nog een keer. Kies **P2** en typ **523**.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
    basis = 131
})
input.onPinPressed(TouchPin.P1, function () {
    basis = 262
})
input.onPinPressed(TouchPin.P2, function () {
    basis = 523
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0)
    } else {
        music.stopAllSounds()
    }
})
```

**Wat doet dit?** 523 is **twee keer** 262: weer de C, maar **hoog**.

## Probeer het

Klik op pin **P2** van de micro:bit op het scherm. Houd daarna het **logo** ingedrukt. Klinkt het hoog?

Klik nu op **P0** en houd het logo weer vast. Laag? 🎸

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 💡 De toon buigen @showdialog

Rockgitaristen hebben soms een **tremolo-arm**: een hendeltje waarmee ze de toon laten **buigen**: wiiieeuuw! 🤘

Jij buigt de toon door de gitaar te **kantelen**. In de micro:bit zit een **versnellingsmeter**. Die voelt de **zwaartekracht** en weet zo hoe scheef hij staat.

``||input:versnelling (mg) y||`` is ongeveer **0** als de hals recht staat. Kantel je de hals omhoog of omlaag, dan wordt het getal groter of kleiner, tot ongeveer **1000**.

**Wat:** Je telt een stukje van dat getal op bij de toon.

**Waarom:** Zo buigt de toon mee als je kantelt.

## Delen

Klik op ``||math:Rekenen||`` en sleep ``||math:0 / 0||`` (delen) op de **tweede 0** van het plus-blok.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
    basis = 131
})
input.onPinPressed(TouchPin.P1, function () {
    basis = 262
})
input.onPinPressed(TouchPin.P2, function () {
    basis = 523
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + 0 / 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Het kantelen

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **eerste 0** van het deel-blok. Klik op **x** en kies **y**.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
    basis = 131
})
input.onPinPressed(TouchPin.P1, function () {
    basis = 262
})
input.onPinPressed(TouchPin.P2, function () {
    basis = 523
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + input.acceleration(Dimension.Y) / 0)
    } else {
        music.stopAllSounds()
    }
})
```

## Een beetje buigen

Typ **4** op de laatste **0**.

```blocks
let basis = 0
input.onPinPressed(TouchPin.P0, function () {
    basis = 131
})
input.onPinPressed(TouchPin.P1, function () {
    basis = 262
})
input.onPinPressed(TouchPin.P2, function () {
    basis = 523
})
pins.setAudioPinEnabled(false)
basis = 262
basic.forever(function () {
    if (input.logoIsPressed()) {
        music.ringTone(Math.map(input.lightLevel(), 0, 80, basis, basis * 2) + input.acceleration(Dimension.Y) / 4)
    } else {
        music.stopAllSounds()
    }
})
```

**Waarom delen door 4?** 1000 Hz erbij is veel te gek. Een **kwart** daarvan geeft een mooie buiging. Het buigen test je straks op je echte gitaar.

## 🧩 Nu: De gitaar bouwen @showdialog

**Wat:** Je plakt een hals aan een doos, zet de micro:bit erop en maakt drie fretjes en een duimsteun van folie.

**Waarom:** Dan houd je een echte gitaar vast in plaats van een printplaatje.

**Nodig:** Een lege doos, een strook stevig karton (ongeveer **40 cm** lang en **8 cm** breed), keukenfolie, plakband en het batterijpakje.

![Een doos met de micro:bit erop, de pinnen wijzen naar een kartonnen hals met drie foliefretjes en een folie-duimsteun](https://uitvindlab.nl/microbit/img/gitaar-bouwen.png)

## Bouwen: de hals

Plak de lange strook karton met veel plakband aan de **zijkant** van de doos. Dat is de **hals** van je gitaar.

Vraag een volwassene om te helpen als het karton moet worden geknipt. ✂️

## Bouwen: de micro:bit

Leg de micro:bit op de doos, vlak bij de hals. De **lampjes** kijken naar voren en de **pinnen** wijzen naar de hals. Plak hem vast met plakband op de **randen**: niet over de lampjes, het logo of de pinnen.

Doe het batterijpakje erin en plak het pakje achter op de doos.

## Bouwen: de duimsteun

Maak een **foliedraadje** en zet het vast in het grote gat van **GND**. Leg het langs de **bovenrand** van de hals, en vouw het om de rand naar de achterkant. Plak het vast.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Waarom?** Hier ligt straks je **duim**. Zo is je hand verbonden met GND, en merkt de micro:bit het als je een fretje aanraakt.

## Bouwen: fretje hoog

Maak een foliedraadje vanaf **P2**. Leg het in een eigen baantje over de hals en maak aan het eind een **vierkantje** folie, zo groot als een postzegel. Dit fretje zit het **dichtst bij de doos**.

## Bouwen: fretje midden

Maak een foliedraadje vanaf **P1**, in een baantje eronder. Het vierkantje komt in het **midden** van de hals.

## Bouwen: fretje laag

Maak een foliedraadje vanaf **P0**, in het onderste baantje. Het vierkantje komt het **verst** van de doos.

![Een doos met de micro:bit erop, de pinnen wijzen naar een kartonnen hals met drie foliefretjes en een folie-duimsteun](https://uitvindlab.nl/microbit/img/gitaar-bouwen.png)

## Bouwen: controleren

Kijk goed: raakt een reepje een **ander** reepje of een ander vierkantje? Schuif ze dan uit elkaar. De pinnen mogen elkaar **nergens** raken.

Plak de draadjes plat met plakband. Laat de **vierkantjes** en de **duimsteun** bloot, daar moet je huid op.

## 🧩 Nu: Rocken! @showdialog

**Wat:** Je zet het programma op je gitaar en speelt erop.

**Waarom:** Nu wordt het echte muziek! 🤘

## Op je echte gitaar

Sluit de micro:bit aan met de **USB-kabel**, klik op ``|Downloaden|`` en haal de kabel er weer uit. Zet het batterijpakje aan.

## Spelen

Leg je **duim** op de duimsteun en een **vinger** op een fretje. Raak met je andere hand het **logo** aan en beweeg je vingers **boven de lampjes**.

Hand dichtbij: laag. Hand weg: hoog. Pak een ander fretje: hoor je het verschil? 🎸

## Buigen!

Speel een toon en kantel de hals **omhoog**, als een rockster. Buigt de toon mee? Kantel hem ook eens **omlaag**.

Gaat de toon de **verkeerde** kant op? Dan zit de micro:bit anders gedraaid. Geen probleem: het klinkt allebei stoer!

## Klinkt het niet goed?

Blijft de toon steeds **laag**, ook met je hand weg? Meet je lichtgetal opnieuw en typ het in ``||math:vertaal||``.

Doet een fretje niks? Kijk of je duim de folie raakt, en of het draadje goed vastzit in het gat.

## Klaar! @showdialog

Wauw, je hebt je eigen **gitaar** gebouwd en geprogrammeerd! Tijd voor een concert. 🌟

🔑 **Geheime code: ROCKSTER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Verander de **4** in **2**. Buigt de toon nu nog wilder?
2. Maak er een **akkoord** van: geef de fretjes de tonen **262**, **330** en **392**. Dat zijn **do**, **mi** en **sol**. Klinken ze mooi samen?
3. Lastig: laat bij elk fretje een ander **plaatje** zien met ``||basic:toon pictogram||``. Merkt de lichtmeting dat de lampjes aan zijn?
