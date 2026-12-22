# Les 35: Waterpas

## Welkom! @showdialog

Hangt dat schilderij wel **recht**? Staat je boekenplank **scheef**? Een timmerman gebruikt een **waterpas** om dat te zien. 📏

Jij maakt er zelf een! Een lampje op je micro:bit rolt als een **knikker** naar de lage kant. Is alles recht? Dan lacht de micro:bit en piept hij.

**Wat heb je nodig?** Je micro:bit en het **batterijpakje** (of een lange USB-kabel).

## 💡 Hoe voelt de micro:bit of hij scheef is? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt de **zwaartekracht**: de aarde trekt altijd alles naar beneden. 🌍

Daarom weet de micro:bit welke kant **beneden** is. Hij geeft daar getallen voor:

- **x** gaat over links en rechts: kantel naar links is een **min-getal** (tot ongeveer **-1000**), naar rechts een **plus-getal** (tot ongeveer **1000**)
- **y** gaat net zo over voor en achter
- ligt hij **plat**: allebei ongeveer **0**

## 💡 Een lampje aanwijzen @showdialog

De 25 lampjes staan in een rooster van 5 bij 5, net als een spelbord bij **zeeslag**.

**x** zegt welke kolom: van **0** (links) tot **4** (rechts). **y** zegt welke rij: van **0** (boven) tot **4** (onder).

Het lampje in het midden is dus **x 2, y 2**.

**Wat:** Je maakt een lampje dat als een knikker naar links en rechts rolt.

**Waarom:** Aan de knikker zie je welke kant lager is.

## Een lampje aan

Klik op ``||led:Led||`` en sleep ``||led:teken x 0 y 0||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    led.plot(0, 0)
})
```

**Wat doet dit blokje?** Het zet één lampje aan. Nu is dat het lampje **linksboven**: x 0, y 0.

## 💡 Vertalen @showdialog

De versnellingsmeter geeft getallen van **-1023** tot **1023**. Maar de lampjes gaan maar van **0** tot **4**!

Daarom ga je het getal **vertalen**, net als een woord van Engels naar Nederlands. Heel links (-1023) wordt **0**, het midden (0) wordt **2**, heel rechts (1023) wordt **4**.

Daar is het blok ``||math:vertaal||`` voor.

## Vertaal x

Klik op ``||math:Rekenen||`` en sleep ``||math:vertaal||`` op de **0** achter **x** in het teken-blok.

```blocks
basic.forever(function () {
    led.plot(Math.map(0, 0, 1023, 0, 4), 0)
})
```

## Links en rechts meten

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **eerste 0** van ``||math:vertaal||``.

```blocks
basic.forever(function () {
    led.plot(Math.map(input.acceleration(Dimension.X), 0, 1023, 0, 4), 0)
})
```

## Vanaf -1023

Typ bij **vanaf** (de 0 achter je versnelling) het getal **-1023**. Vergeet het **minteken** niet!

```blocks
basic.forever(function () {
    led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 4), 0)
})
```

**Wat staat er nu?** _Vertaal x van -1023 tot 1023 naar 0 tot 4._

## Tot 5

Verander de laatste **4** in een **5**.

```blocks
basic.forever(function () {
    led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), 0)
})
```

**Waarom 5?** De micro:bit hakt de cijfers achter de komma eraf: **2,7** wordt **2**. Met **5** krijgt elk lampje een even groot stukje, en ligt het midden precies op lampje 2.

## Probeer het

Beweeg je **muis** over de micro:bit op het scherm, van links naar rechts. Dan kantelt hij.

Zie je de lampjes in de bovenste rij aangaan? Ze blijven allemaal aan... 🤔

## 🧩 Nu: Een knikker die overal heen rolt @showdialog

**Wat:** Je zorgt dat er maar één lampje aan is, en dat het ook naar voren en achteren rolt.

**Waarom:** Een echte knikker is maar op één plek tegelijk en rolt alle kanten op.

## Scherm wissen

Sleep ``||basic:Wis scherm||`` **boven** het teken-blok. Je vindt hem bij ``||basic:Basis||`` onder **meer**.

```blocks
basic.forever(function () {
    basic.clearScreen()
    led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), 0)
})
```

**Wat doet dit blokje?** Eerst alles uit, dan één lampje aan. Steeds opnieuw. Zo zie je maar **één** lampje, dat meebeweegt.

## Probeer het

Beweeg je muis weer van links naar rechts. Rolt het lampje nu als een knikker heen en weer? 🔴

## Vertaal y

Klik met de **rechtermuisknop** op ``||math:vertaal||`` en kies **Dupliceren**. Sleep de kopie op de **0** achter **y** in het teken-blok.

```blocks
basic.forever(function () {
    basic.clearScreen()
    led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5))
})
```

## Kies y

Klik in de kopie op **x** bij ``||input:versnelling (mg)||`` en kies **y**.

```blocks
basic.forever(function () {
    basic.clearScreen()
    led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
})
```

**Wat doet dit?** Nu rolt de knikker ook naar **voren** en naar **achteren**.

## Probeer het

Beweeg je muis over de hele micro:bit: naar boven, onder, links en rechts. Rolt de knikker overal heen?

Houd je muis in het **midden**. Staat het lampje dan in het midden? Dan ligt hij **recht**. 🎯

## 💡 Precies recht? @showdialog

Het middelste lampje is best groot: hij mag een beetje scheef zijn en toch in het midden staan. Voor een schilderij moet het **preciezer**.

Daarom kijk je ook naar het getal: ligt **x** tussen **-50** en **50**? Dan is hij echt **recht**.

Dat zijn **twee** dingen die allebei waar moeten zijn. Daarvoor heb je het blok ``||logic:en||``. Net als: je mag buiten spelen **als** je huiswerk af is **en** je kamer is opgeruimd.

**Wat:** Je laat de micro:bit kiezen: een blij gezicht of de knikker.

**Waarom:** Zo zie je straks meteen of iets echt recht is.

## Een keuze maken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``, **bovenaan**, boven ``||basic:Wis scherm||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
    basic.clearScreen()
    led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
})
```

## Knikker bij anders

Pak ``||basic:Wis scherm||`` vast (het teken-blok komt mee) en sleep ze samen in het **anders**-gat.

```blocks
basic.forever(function () {
    if (true) {
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

**Waarom?** Is hij recht, dan laat je zo meteen een **blij gezicht** zien. Anders de knikker.

## 🧩 Nu: Tussen -50 en 50 @showdialog

**Wat:** Je maakt de vraag: ligt x tussen -50 en 50?

**Waarom:** Alleen dan is iets echt recht.

## En

Sleep ``||logic:en||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (false && false) {
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

## Groter dan -50

Sleep ``||logic:0 < 0||`` in het **linker** gat van ``||logic:en||``. Klik op **<** en kies **>**.

```blocks
basic.forever(function () {
    if (0 > 0 && false) {
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

## Links en rechts

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Typ op de **tweede 0** het getal **-50**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) > -50 && false) {
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

**Wat staat er nu?** _Als x groter is dan -50..._ Dus: niet te veel naar links.

## Kleiner dan 50

Sleep nog een ``||logic:0 < 0||`` in het **rechter** gat van ``||logic:en||``.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) > -50 && 0 < 0) {
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

## Niet te veel naar rechts

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Typ op de **tweede 0** het getal **50**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) > -50 && input.acceleration(Dimension.X) < 50) {
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

**Wat staat er nu?** _Als x groter is dan -50 **en** kleiner dan 50._ Dus: precies recht!

## 🧩 Nu: Lachen en piepen @showdialog

**Wat:** Is hij recht, dan lacht de micro:bit en piept hij.

**Waarom:** Zo merk je het ook als je niet goed naar het scherm kunt kijken.

## Recht!

Sleep ``||basic:toon pictogram||`` in het **dan**-gat. Kies het **blije** gezicht. 😀

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) > -50 && input.acceleration(Dimension.X) < 50) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

## Piep!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het blije gezicht. Kies een **hoge** toets en **1/8 beat**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) > -50 && input.acceleration(Dimension.X) < 50) {
        basic.showIcon(IconNames.Happy)
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    } else {
        basic.clearScreen()
        led.plot(Math.map(input.acceleration(Dimension.X), -1023, 1023, 0, 5), Math.map(input.acceleration(Dimension.Y), -1023, 1023, 0, 5))
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Probeer het

Houd je muis in het **midden** van de micro:bit. Zie je het blije gezicht en hoor je piepjes?

Beweeg je muis een klein stukje naar **links** of **rechts**. Komt de knikker terug?

## 🧩 Nu: Meten in huis @showdialog

**Wat:** Je zet de waterpas op je echte micro:bit en meet dingen in huis.

**Waarom:** Zo ontdek je of je plank en je schilderij echt recht zijn.

**Nodig:** Het **batterijpakje** (of een lange USB-kabel).

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test op tafel

Leg je micro:bit **plat** op tafel, met het scherm naar boven. Lacht hij?

Leg er een dun boek onder aan één kant. Rolt de knikker naar de **lage** kant? 📚

## Meet een plank

Leg de micro:bit plat op een **boekenplank** of vensterbank, met knop A en B in de lengte van de plank.

Lacht hij? Dan is de plank recht. Zie je de knikker? Dan is de plank aan die kant **lager**.

## Meet een schilderij

Houd de micro:bit **rechtop** tegen de muur, met de pinnen **op** de bovenkant van een schilderij of fotolijstje. Het scherm kijkt naar jou.

De knikker staat nu in de bovenste of onderste rij, dat is goed. Lacht hij? Dan hangt het schilderij **recht**! 🖼️

## Klaar! @showdialog

Knap gedaan! Je hebt een echte **waterpas** gebouwd. Nu kun je thuis alles controleren. 🌟

🔑 **Geheime code: KNIKKER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak hem nog **preciezer**: verander **-50** en **50** in **-20** en **20**. Lukt het dan nog om hem blij te krijgen?
2. Kies een ander geluid of plaatje voor **recht**, bijvoorbeeld het **vinkje**.
3. Lastig: maak een **knikkerspel**. Teken met ``||led:teken||`` een tweede lampje op een vaste plek, en laat een melodie spelen als je knikker daar precies op rolt.
