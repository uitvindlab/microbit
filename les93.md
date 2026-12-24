# Les 93: Boomhoogte-meter

## Welkom! @showdialog

Hoe **hoog** is die boom in het park? Je kunt er niet in klimmen met een meetlint. Toch ga je het meten! 🌳

Je plakt een **rietje** op je micro:bit. Dat wordt je **vizier**: daar kijk je doorheen, naar de top van de boom. De micro:bit voelt hoe schuin je kijkt. Met een slimme truc en je **stappen** rekent hij uit hoe hoog de boom is.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een **rietje**, plakband, een **meetlint**, een papiertje en een potlood. En een **boom**, met een **volwassene** erbij.

![De micro:bit met een rietje als vizier. Een kind kijkt schuin omhoog naar de top van een boom, onder een hoek van 45 graden](https://uitvindlab.nl/microbit/img/boomhoogte.png)

## 💡 Veilig buiten @showdialog

Je meet buiten, dus let goed op: ⚠️

- Ga altijd met een **volwassene**.
- Kies een boom op een **grasveld** of een plein. Niet bij een **weg** en niet bij **water** of een sloot.
- Loop **nooit achteruit**. Wil je verder weg? Draai je om, loop vooruit, en draai je weer om.
- Kijk door het rietje **nooit** naar de **zon**. Dat is heel slecht voor je ogen.

## 💡 De truc van 45 graden @showdialog

Kijk je **recht vooruit**, dan is de hoek **0 graden**. Kijk je **recht omhoog**, dan is hij **90 graden**. Precies daartussen is **45 graden**. 📐

Zoek de plek waar je de top van de boom ziet onder **45 graden**. Dan gebeurt er iets moois: de boom is boven je ogen **net zo hoog** als jij ver van de boom staat!

Sta je 8 meter van de boom? Dan is hij boven je ogen ook 8 meter. Tel daar de hoogte van je **ogen** bij op, en je weet hoe hoog de boom is.

![Een driehoek tussen je oog, de stam en de top van de boom. Bij 45 graden zijn de afstand tot de boom en de hoogte boven je ogen even lang](https://uitvindlab.nl/microbit/img/boomhoogte.png)

## 💡 Hoe voelt de micro:bit de hoek? @showdialog

In je micro:bit zit een **versnellingsmeter**. Die voelt welke kant **beneden** is. Dat weet je nog van les 42 en les 90. 🌍

Het blok ``||input:rotatie (°) kantelen||`` rekent daarmee uit hoe **schuin** de micro:bit is, in **graden**.

**Wat:** Eerst laat je die hoek op het scherm zien.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

## De hoek meten

Klik op ``||input:Invoer||`` en dan op **...meer**. Sleep ``||input:rotatie (°) kantelen||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.rotation(Rotation.Pitch))
})
```

**Kantelen?** Er zijn twee soorten: **kantelen** is voorover en achterover, **draaien** is opzij. Laat hem op **kantelen** staan.

## Probeer het

Beweeg je muis over de micro:bit op het scherm, naar de **bovenkant** en naar de **onderkant**. Hij kantelt mee. Welke getallen zie je?

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Kantel maar

Leg de micro:bit **plat** op tafel, met het scherm naar boven. Zie je ongeveer **0**?

Til hem nu op aan de kant van het **logo**, tot hij **rechtop** staat. Zie je ongeveer **90**? Misschien staat er een **min** voor: **-90**. Dat is niet erg. 🙂

## 💡 Weg met de min @showdialog

Of er nu **90** of **-90** staat: de micro:bit staat even schuin. Alleen de kant is anders.

Je hebt alleen het getal nodig, zonder de min. Daarvoor is er ``||math:absolute waarde van||``. Dat ken je van les 66 en les 90: net als de afstand tussen twee huizen, die is nooit min. 🏠↔️🏠

## Absolute waarde

Klik op ``||math:Rekenen||``. Sleep ``||math:absolute waarde van||`` op de plek van ``||input:rotatie (°) kantelen||``. Sleep ``||input:rotatie (°) kantelen||`` daarna **in** het gat van ``||math:absolute waarde van||``.

```blocks
basic.forever(function () {
    basic.showNumber(Math.abs(input.rotation(Rotation.Pitch)))
})
```

**Wat doet dit?** Nu zie je altijd een getal **zonder** min.

## 🧩 Nu: Het vizier @showdialog

**Wat:** Je plakt een rietje op de achterkant van de micro:bit.

**Waarom:** Door een rietje kijk je precies naar **één puntje**: de top van de boom. En het rietje kantelt mee met de micro:bit.

**Nodig:** Het rietje en plakband.

![De micro:bit met een rietje als vizier. Een kind kijkt schuin omhoog naar de top van een boom, onder een hoek van 45 graden](https://uitvindlab.nl/microbit/img/boomhoogte.png)

## Bouwen: het rietje

Draai de micro:bit om. Leg het rietje langs de **zijkant** bij knop **A**, van de pinnen naar het logo. Het rietje ligt precies **recht**, langs de rand. Plak het vast met twee stukjes plakband.

Plak het batterijpakje ook op de achterkant, naast het rietje. Plak de stekker vast.

## Test het vizier

Houd de micro:bit voor je oog, met het scherm naar **boven** en het logo van je af. Kijk met één oog door het rietje naar iets op **ooghoogte**, ver weg. Bijvoorbeeld een lichtknopje aan de andere kant van de kamer.

Laat iemand op het scherm kijken: staat er ongeveer **0**? Kijk nu door het rietje naar het **plafond** boven je. Wordt het getal groter? 👀

**Staat er niet ongeveer 0 bij ooghoogte?** Dan ligt het rietje scheef. Plak het opnieuw, precies langs de rand.

## 🧩 Nu: Wijzer naar 45 graden @showdialog

**Wat:** In plaats van een getal laat de micro:bit zien wat je moet doen:

- Meer dan **47** graden? Je staat te **dichtbij**. Een pijl naar **jou** toe: ga verder weg.
- Tussen **43** en **47**? Goed zo: een **vinkje**! ✔️
- Tussen **20** en **43**? Je staat te **ver**. Een pijl naar de **boom**: kom dichterbij.

**Waarom niet precies 45?** Niemand houdt zijn hand helemaal stil. Een klein beetje ruimte maakt het makkelijker.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **hoek** en klik op **Ok**. Sleep ``||variables:stel hoek in op 0||`` in ``||basic:de hele tijd||``, **boven** ``||basic:toon nummer||``.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = 0
    basic.showNumber(Math.abs(input.rotation(Rotation.Pitch)))
})
```

## De hoek in het doosje

Pak ``||math:absolute waarde van||`` (met alles erin) uit ``||basic:toon nummer||``. Sleep het op de **0** van ``||variables:stel hoek in op||``. Sleep ``||basic:toon nummer||`` daarna naar de **prullenbak**.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
})
```

**Waarom een doosje?** Je hebt de hoek zo **drie keer** nodig. Nu hoef je hem maar één keer te meten.

## Een keuze

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` onder ``||variables:stel hoek in op||``.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (true) {
    } else {
    }
})
```

## Te steil?

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**. Sleep het rondje ``||variables:hoek||`` op de **eerste 0**. Typ op de **tweede 0** het getal **47**.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
    } else {
    }
})
```

## Ga verder weg

Sleep ``||basic:toon pijl||`` in het **dan**-gat. Kies **Zuid**: een pijl naar beneden.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else {
    }
})
```

**Waarom naar beneden?** Je houdt het logo naar de boom. De onderkant van het scherm wijst dan naar **jou**: ga een stukje verder weg.

## Nog een keuze

Klik op het **plusje** onderaan het ``||logic:als||``-blok. Sleep een ``||logic:0 < 0||`` op de lege plek bij **anders als**. Kies **>**. Sleep ``||variables:hoek||`` op de eerste 0 en typ **43** op de tweede.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
    } else {
    }
})
```

## Goed zo!

Sleep ``||basic:toon pictogram||`` bij **anders als**. Kies het **vinkje**.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else {
    }
})
```

**Wat staat er nu?** Is de hoek niet groter dan 47, maar wel groter dan 43? Dan zit je er precies goed: **45** graden, of bijna!

## Een derde keuze

Klik nog een keer op het **plusje**. Sleep een ``||logic:0 < 0||`` op de nieuwe **anders als**. Kies **>**. Sleep ``||variables:hoek||`` op de eerste 0 en typ **20** op de tweede.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
    } else {
    }
})
```

## Kom dichterbij

Sleep ``||basic:toon pijl||`` bij de nieuwe **anders als**. Kies **Noord**: een pijl naar boven, naar de boom.

```blocks
let hoek = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

**En het anders-gat?** Dat blijft leeg. Houd je de micro:bit bijna plat, dan richt je niet. Dan laat hij het scherm met rust.

## Probeer het

Beweeg je muis over de micro:bit op het scherm, helemaal naar de **bovenkant**. Zie je de pijl naar beneden? Ga langzaam naar het **midden**. Komt het **vinkje**, en daarna de pijl naar boven?

## 💡 Hoe ver sta je van de boom? @showdialog

Bij 45 graden is de hoogte boven je ogen net zo lang als je afstand tot de boom. Die afstand meet je met je **stappen**. 👣

Maar hoe lang is één stap van jou? Dat meet je eerst:

- Loop **10** gewone stappen langs een meetlint.
- 10 stappen waren bijvoorbeeld **600** centimeter.
- Deel door 10: één stap is **60** centimeter. Dat is je **staplengte**.

## Meet je staplengte

Leg het meetlint op de grond, op de stoep of in de gang. Zet je hakken bij het begin. Loop **10** gewone stappen, zoals je altijd loopt. Niet extra groot!

Kijk bij je **hakken** hoeveel centimeter het is. Deel door 10. Schrijf je **staplengte** op.

## Meet je ooghoogte

Ga met je rug tegen de muur staan. Laat een volwassene meten hoeveel **centimeter** het is van de vloer tot je **ogen**. Schrijf het op. Dit is je **ooghoogte**, bijvoorbeeld **130**.

## Maak de variabele staplengte

Maak een variabele **staplengte**. Sleep ``||variables:stel staplengte in op 0||`` in ``||basic:bij opstarten||``. Typ op de **0** jouw staplengte, bijvoorbeeld **60**.

```blocks
let hoek = 0
let staplengte = 60
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

## Maak de variabele ooghoogte

Maak nog een variabele: **ooghoogte**. Sleep ``||variables:stel ooghoogte in op 0||`` onder het vorige blok. Typ jouw ooghoogte, bijvoorbeeld **130**.

```blocks
let hoek = 0
let staplengte = 60
let ooghoogte = 130
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

## Maak de variabele stappen

Maak nog een variabele: **stappen**. Sleep ``||variables:stel stappen in op 0||`` onder de andere twee. Laat hem op **0** staan.

```blocks
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

## Knop B: een stap

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **B**. Sleep ``||variables:verander stappen met 1||`` erin. Sleep ``||basic:toon nummer||`` eronder, met het rondje ``||variables:stappen||`` erop.

```blocks
input.onButtonPressed(Button.B, function () {
    stappen += 1
    basic.showNumber(stappen)
})
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

**Wat doet dit?** Bij elke stap naar de boom druk je op B. De micro:bit telt mee.

## 💡 De som @showdialog

Nu kan de micro:bit de boom uitrekenen. Stel: je liep **14** stappen, je staplengte is **60** en je ooghoogte **130**.

- Je afstand tot de boom: 14 × 60 = **840** centimeter.
- Bij 45 graden is de boom boven je ogen ook 840 centimeter.
- Plus je ooghoogte: 840 + 130 = **970** centimeter.
- Deel door 100 voor meters: **9.7** meter. Op de micro:bit staat een **punt** in plaats van een komma. 🌳

**Wat:** Knop **A** rekent dit uit.

## Knop A

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||basic:toon nummer||`` erin.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0)
})
input.onButtonPressed(Button.B, function () {
    stappen += 1
    basic.showNumber(stappen)
})
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

## Delen door 100

Klik op ``||math:Rekenen||`` en sleep ``||math:0 ÷ 0||`` op de **0**. Typ op de **tweede 0** het getal **100**.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber(0 / 100)
})
input.onButtonPressed(Button.B, function () {
    stappen += 1
    basic.showNumber(stappen)
})
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

## Plus de ooghoogte

Sleep ``||math:0 + 0||`` op de **eerste 0** van het deel-blok. Sleep het rondje ``||variables:ooghoogte||`` op de **tweede 0** van het plus-blok.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber((0 + ooghoogte) / 100)
})
input.onButtonPressed(Button.B, function () {
    stappen += 1
    basic.showNumber(stappen)
})
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

## Stappen keer staplengte

Sleep ``||math:0 × 0||`` op de **eerste 0** van het plus-blok. Sleep ``||variables:stappen||`` op de eerste 0 en ``||variables:staplengte||`` op de tweede.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber((stappen * staplengte + ooghoogte) / 100)
})
input.onButtonPressed(Button.B, function () {
    stappen += 1
    basic.showNumber(stappen)
})
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

**Wat staat er nu?** Stappen keer staplengte, plus je ooghoogte, gedeeld door 100. De hoogte van de boom in **meters**!

## Knop A+B: opnieuw

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld en kies **A+B**. Sleep ``||variables:stel stappen in op 0||`` erin. Sleep ``||basic:toon pictogram||`` eronder en kies het **grote vierkant**. Dat is anders dan het vinkje van 45 graden, zodat je ze niet door elkaar haalt.

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showNumber((stappen * staplengte + ooghoogte) / 100)
})
input.onButtonPressed(Button.AB, function () {
    stappen = 0
    basic.showIcon(IconNames.Square)
})
input.onButtonPressed(Button.B, function () {
    stappen += 1
    basic.showNumber(stappen)
})
let hoek = 0
let staplengte = 60
let ooghoogte = 130
let stappen = 0
basic.forever(function () {
    hoek = Math.abs(input.rotation(Rotation.Pitch))
    if (hoek > 47) {
        basic.showArrow(ArrowNames.South)
    } else if (hoek > 43) {
        basic.showIcon(IconNames.Yes)
    } else if (hoek > 20) {
        basic.showArrow(ArrowNames.North)
    } else {
    }
})
```

**Waarom?** Bij een nieuwe boom begin je weer bij **0** stappen.

## Probeer het

Klik op de micro:bit op het scherm **3 keer** op **B**. Klik dan op **A**. Met staplengte 60 en ooghoogte 130 zie je **3.1**: 3 × 60 + 130 = 310 centimeter.

## 🧩 Nu: Meet een boom! @showdialog

**Wat:** Je zoekt de plek waar je de top ziet onder 45 graden. Dan tel je je stappen naar de boom.

**Waarom:** Zo meet je de hoogte, zonder te klimmen.

**Nodig:** Je micro:bit met het rietje, het batterijpakje en een volwassene. Kies een boom op **vlakke** grond.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan. Ga met de volwassene naar buiten, naar je boom.

## Zoek de goede plek

Ga een stuk van de boom af staan, met je gezicht naar de boom. Kijk door het rietje naar het **allerhoogste puntje** van de boom. Houd het logo naar de boom en het scherm naar boven.

Kijk met je andere oog even naar het scherm, of laat de volwassene kijken:

- Pijl naar **jou**? Draai je om, loop een paar stappen **vooruit**, en draai je weer om.
- Pijl naar de **boom**? Loop een paar stappen naar de boom toe.
- Een **vinkje**? Stop! Hier sta je goed. ✔️

## Tel je stappen

Druk op **A+B**. Houd de micro:bit nu **plat** en loop gewoon naar de boom. Druk bij **elke** stap op **B**, tot je tenen de **stam** raken. 👣

Is je laatste stapje maar half? Dat mag je overslaan.

**Let op:** je stopt bij de **buitenkant** van de stam. Maar de top staat boven het **midden**. Bij een dikke boom is je meting daarom een beetje te **laag**.

## Hoe hoog is de boom?

Druk op **A**. Hoeveel meter is je boom? Schrijf het op! 🌳

Meet nog een keer, van een **andere** kant van de boom. Komt er ongeveer hetzelfde uit? Dan heb je goed gemeten.

## 💡 Waarom klopt het niet precies? @showdialog

Je meting is een goede **schatting**, maar niet tot op de centimeter. Dat komt zo:

- Je stappen zijn niet allemaal **even groot**.
- Je hand **beweegt** een beetje.
- Je meet tot de **buitenkant** van de stam, niet tot het midden. En een half stapje sla je over.
- Staat de boom op een **heuvel**? Dan werkt de truc niet goed. Kies daarom vlakke grond.

Echte **boswachters** meten bomen ook met de hoek en de afstand. Zo hoeven ze er nooit in te klimmen! 🌲

## Klaar! @showdialog

Goed gedaan! Je hebt een echte **boomhoogte-meter** gebouwd. Met een hoek en een afstand kun je ook een flatgebouw, een kerktoren of een lantaarnpaal meten. 🌟

🔑 **Geheime code: BOOMKRUIN**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Meet **drie** bomen. Welke is de hoogste? Zet ze op een rijtje op je papiertje.
2. Meet de hoogte van je **huis** of je school. Je richt dan op de bovenkant van het dak.
3. Lastig: laat de micro:bit een **geluidje** maken bij het vinkje, op een V2. Dan hoef je niet naar het scherm te kijken.
