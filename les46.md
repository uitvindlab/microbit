# Les 46: Magneetslot

## Welkom! @showdialog

Je maakt een **geheim slot** dat alleen opengaat met een **magneet**! 🧲

Houd je magneet op precies de goede plek, dan gaat het slot open en hoor je een blij geluidje. Zonder magneet blijft het dicht. Alleen jij weet waar het geheime sleutelgat zit.

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het batterijpakje, een **koelkastmagneet**, plakband, een vel papier en een doosje (bijvoorbeeld een schoenendoos).

![De micro:bit met een open slotje op het scherm en een magneet ernaast](https://uitvindlab.nl/microbit/img/magneetslot.png)

## 💡 Een kompas in je micro:bit @showdialog

In je micro:bit zit een piepklein chipje dat **magneten voelt**. Het heet een **kompas** of **magnetometer**: een magneet-meter.

De **aarde** is zelf een reusachtige, zwakke magneet. Daarom wijst een kompasnaald altijd naar het noorden. 🌍

Het chipje meet hoe sterk de **magnetische kracht** is. Zonder magneet voelt het alleen de aarde: een klein getal. Houd je er een magneet bij, dan schiet het getal omhoog!

**Wat:** Eerst laat je de micro:bit dat getal laten zien. **Waarom:** Dan weet je straks hoe sterk jouw magneet is.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

**Waarom?** Eerst ga je **meten**. Pas daarna bouw je het slot.

## Magnetische kracht

Klik op ``||input:Invoer||``. Sleep ``||input:magnetische kracht (µT) x||`` op de **0**. Zie je hem niet? Kijk dan onder **...meer**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.X))
})
```

**Wat betekent µT?** Dat spreek je uit als **microtesla**. Zo meet je hoe sterk een magneet is, net zoals je lengte meet in centimeters.

## Kies kracht

Klik op het pijltje bij **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.magneticForce(Dimension.Strength))
})
```

**Waarom kracht?** Met x, y of z meet je maar in **één richting**. Met **kracht** meet je alles samen. Dan maakt het niet uit hoe je de magneet vasthoudt.

## Probeer het

Kijk naar de micro:bit op het scherm. Hij laat steeds **0** zien.

Klopt dat? Ja! De micro:bit op het scherm heeft **geen echt kompas**, en je kunt er ook geen magneet bij houden. Daarom ga je nu meten met je **echte** micro:bit.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## 💡 TILT TO FILL SCREEN? @showdialog

Soms laat de micro:bit eerst de woorden **TILT TO FILL SCREEN** voorbij komen. Dat is Engels voor: _kantel om het scherm te vullen_. Geen zorgen, dat is **normaal**!

De micro:bit wil dan zijn kompas **ijken**. Hij leert hoe de magneet-aarde er bij jou thuis uitvoelt. Dat doet hij vooral als je de **kompasrichting** gebruikt.

**Zo doe je het:** houd de micro:bit vast en **kantel** hem langzaam alle kanten op. Er rolt een lampje mee dat een spoor achterlaat. Kantel tot **alle 25 lampjes** aan zijn. Daarna start je programma vanzelf.

## Meet: zonder magneet

Leg de micro:bit plat op tafel. Leg de magneet **ver weg**, aan de andere kant van de kamer.

Welk getal zie je? Schrijf het op. Dit is je **rust-getal**. Het springt een beetje heen en weer: schrijf het **hoogste** getal op dat je ziet.

## Veilig met magneten

Pak nu je magneet. Een paar afspraken:

- Houd magneten **ver weg** van telefoons, bankpasjes en computers.
- Magneten gaan **nooit in je mond**. Kleine magneetjes zijn gevaarlijk om in te slikken.
- Zijn er kleine kinderen in huis? Leg de magneet na het spelen weer op een hoge plek.

## Zoek het sleutelgat

Beweeg de magneet **langzaam** over de **achterkant** van de micro:bit, heel dichtbij. Kijk steeds naar het getal.

Waar wordt het getal het **hoogst**? Daar zit het kompas-chipje! Dat is je geheime **sleutelgat**. 🔑

**Tip:** blijft het getal lang staan? Wacht steeds even tot het hele getal voorbij is.

## Meet: met magneet

Houd de magneet **precies op het sleutelgat**. Schrijf het getal op. Dit is je **sleutel-getal**.

Houd de magneet daarna een **hand** verder weg. Wat zie je? De kracht wordt heel snel kleiner als je verder weg gaat!

## 💡 Een drempel kiezen @showdialog

Stel: je rust-getal is **60** en je sleutel-getal is **900**. Kies een getal **ertussenin**, bijvoorbeeld **300**. Zo'n grens heet een **drempel**.

Is de kracht **groter** dan 300? Dan zit de magneet op het sleutelgat: **open**. Anders: **dicht**.

Kies hem niet te dicht bij je rust-getal, anders gaat het slot vanzelf open. Jouw getallen zijn vast anders. Daarom heb je eerst zelf gemeten!

**Wat:** Nu bouw je het slot: open of dicht. **Waarom:** Zo wordt je magneet echt een sleutel.

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**.

```blocks
basic.forever(function () {
})
```

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Wat doet dit blokje?** **Als** de magneet er is, **dan** gaat het slot open. **Anders** blijft het dicht.

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (0 < 0) {
    } else {
    }
})
```

## Groter dan

Klik op het teken **<** en kies **>**. Dat betekent: **groter dan**.

```blocks
basic.forever(function () {
    if (0 > 0) {
    } else {
    }
})
```

## Meet de magneet

Sleep ``||input:magnetische kracht (µT) x||`` op de **eerste 0**. Kies weer **kracht**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 0) {
    } else {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **300**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
    } else {
    }
})
```

**Wat staat er nu?** _Als de magnetische kracht groter is dan 300..._ Dus: als de magneet op het sleutelgat zit.

## Slot open

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat. Teken een **open** slotje: het beugeltje staat rechts los. 🔓

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showLeds(`
            . # # # .
            . # . . .
            # # # # #
            # # . # #
            # # # # #
            `)
    } else {
    }
})
```

## Slot dicht

Sleep nog een ``||basic:toon lichtjes||`` in het **anders**-gat. Teken een **dicht** slotje: het beugeltje zit aan beide kanten vast. 🔒

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showLeds(`
            . # # # .
            . # . . .
            # # # # #
            # # . # #
            # # # # #
            `)
    } else {
        basic.showLeds(`
            . # # # .
            . # . # .
            # # # # #
            # # . # #
            # # # # #
            `)
    }
})
```

## Probeer het

Kijk naar de micro:bit op het scherm. Zie je het **dichte** slotje?

Goed zo! Op het scherm is er nooit een magneet, dus het slot blijft dicht. Geen inbrekers! 😄

## Test met je magneet

Klik op ``|Downloaden|``. Houd de magneet op het **sleutelgat**.

Gaat het slotje **open**? Haal de magneet weg: gaat het weer **dicht**?

**Gaat hij vanzelf open?** Kies een hogere drempel. **Gaat hij nooit open?** Kies een lagere drempel.

## 🧩 Nu: geluid en de deur even open @showdialog

**Wat:** Als het slot opengaat, hoor je een blij geluidje. Daarna blijft het slot **2 seconden** open.

**Waarom:** Een echte deur met een pasjesslot zoemt ook even. Dan heb je tijd om de deur open te duwen.

## Blij geluid

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` onder het **open** slotje. Kies het geluid **blij**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showLeds(`
            . # # # .
            . # . . .
            # # # # #
            # # . # #
            # # # # #
            `)
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
    } else {
        basic.showLeds(`
            . # # # .
            . # . # .
            # # # # #
            # # . # #
            # # # # #
            `)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Even openhouden

Sleep ``||basic:pauzeer (ms) 100||`` onder het geluid. Typ **2000**.

```blocks
basic.forever(function () {
    if (input.magneticForce(Dimension.Strength) > 300) {
        basic.showLeds(`
            . # # # .
            . # . . .
            # # # # #
            # # . # #
            # # # # #
            `)
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
        basic.pause(2000)
    } else {
        basic.showLeds(`
            . # # # .
            . # . # .
            # # # # #
            # # . # #
            # # # # #
            `)
    }
})
```

**Wat doet dit blokje?** 2000 milliseconden is **2 seconden**. Zo lang blijft het open slotje staan, ook als je de magneet al weghaalt.

## Test het geluid

Klik op ``|Downloaden|``. Houd de magneet op het sleutelgat en haal hem snel weer weg.

Hoor je het blije geluidje? Blijft het slot nog even open, en gaat het daarna vanzelf dicht? 🎉

## 🧩 Nu: de geheime kluis bouwen @showdialog

**Wat:** Je verstopt de micro:bit onder papier op een doosje. Niemand kan meer zien waar het sleutelgat zit.

**Waarom:** Magnetische kracht gaat dwars door papier en karton heen. Lampjes schijnen er ook doorheen!

**Nodig:** Het doosje, een vel papier, plakband en het batterijpakje.

## Bouwen: batterijpakje

Haal de USB-kabel eruit en sluit het **batterijpakje** aan. Zie je het dichte slotje?

## Bouwen: op het deksel

Plak de micro:bit met plakband **plat op het deksel** van het doosje, met het scherm naar **boven**. Leg het batterijpakje ernaast of in de doos.

Plak geen plakband over het scherm.

## Bouwen: verstoppen

Leg een vel **papier** over de micro:bit en plak de randen vast op het deksel.

Kijk: de lampjes schijnen gewoon door het papier heen! 💡

## Bouwen: het sleutelgat terugvinden

Beweeg de magneet langzaam over het papier. Waar gaat het slot open? Zet daar een **piepklein stipje** met potlood.

Teken er nog een paar **nep-stipjes** omheen. Dan weet alleen jij welke de echte is. 🤫

## Test je kluis

Laat iemand anders proberen het slot open te krijgen **zonder** magneet. Lukt het niet? Mooi!

Geef daarna de magneet, maar vertel niet waar het sleutelgat zit. Hoe lang duurt het voordat het slot opengaat?

**Gaat hij door het papier niet meer open?** Het papier maakt de afstand een beetje groter. Kies dan een iets lagere drempel.

## Klaar! @showdialog

Super! Je hebt een echt **magneetslot** gebouwd. Zo werken sommige deursloten en alarmen ook: een magneetje in de deur, een sensor in de muur. 🌟

🔑 **Geheime code: SLEUTELGAT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander geluid bij het openen, of speel een melodietje met ``||music:speel melodie||``.
2. Tel hoe vaak het slot is opengegaan. Maak een variabele **open** en tel er 1 bij op als het slot opengaat. Laat het getal zien met ``||input:wanneer knop A wordt ingedrukt||``.
3. Lastig: maak een echt **kompas**. Laat bij ``||input:wanneer knop B wordt ingedrukt||`` de ``||input:kompasrichting (°)||`` zien. Nu vraagt je micro:bit vast **TILT TO FILL SCREEN**. Weet je nog hoe dat moet?
