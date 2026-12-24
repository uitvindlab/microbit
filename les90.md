# Les 90: Knipperrugzak

## Welkom! @showdialog

Auto's hebben **richtingaanwijzers** en een **remlicht**. Jouw rugzak krijgt ze nu ook! 🎒

Je micro:bit hangt achter op je rugzak. **Leun** je flink naar links, dan knippert er een **pijl naar links**. Leun je naar rechts, dan een pijl naar rechts. En **sta je stil**, dan knippert het hele scherm: je remlicht!

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een stuk **stevig karton**, plakband, **2 elastiekjes** en een **rugzak**.

![Een rugzak van achteren met de micro:bit op een kartonnetje, met elastiekjes vast aan het handvat en de rits, een pijl naar links op het scherm](https://uitvindlab.nl/microbit/img/knipperrugzak.png)

## 💡 Veilig in het verkeer @showdialog

Je knipperrugzak is een leuk **extraatje** voor als je **loopt**. Het is **geen** echte verlichting, en hij vervangt geen lampen of reflectoren.

- Op de fiets of step werkt hij niet goed: dan knippert het remlicht juist als je rijdt. Gebruik hem alleen als je **loopt**.
- Kijk zelf altijd goed om je heen. Vertrouw niet op je rugzak.
- Test je rugzak eerst **thuis** of in de tuin, niet op straat.

## 💡 Hoe voelt de micro:bit dat je leunt? @showdialog

In je micro:bit zit een **versnellingsmeter**. Die voelt welke kant **beneden** is. Dat ken je van les 42. 🌍

Het blok ``||input:versnelling (mg) x||`` geeft een getal:

- Kantel je naar **links**, dan wordt het getal **negatief**: kleiner dan 0, met een min ervoor.
- Kantel je naar **rechts**, dan wordt het getal **positief**: groter dan 0.
- Hangt hij **recht**, dan is het ongeveer **0**.

**Wat:** Eerst maak je de pijl naar links. **Waarom:** Zo zien de mensen achter je welke kant je op gaat.

## Steeds kijken

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan anders||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
basic.forever(function () {
    if (0 < 0) {
    } else {
    }
})
```

## Kantelen meten

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **eerste 0**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < 0) {
    } else {
    }
})
```

## Min 400

Typ op de **tweede 0** het getal **-400**. Vergeet de **min** niet!

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
    } else {
    }
})
```

**Wat staat er nu?** _Als de versnelling x kleiner is dan min 400..._ Dus: als je flink naar **links** leunt.

**Waarom 400 en niet 0?** Als je loopt, wiebelt je rugzak een beetje heen en weer. Pas bij **400** leun je echt.

## Pijl naar links

Sleep ``||basic:toon pijl||`` in het **dan**-gat. Kies **West**: dat is links. ⬅️

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else {
    }
})
```

## Nog een keuze

Klik op het **plusje** onderaan het ``||logic:als||`` blok. Sleep een ``||logic:0 < 0||`` op de lege plek bij **anders als**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (0 < 0) {
    } else {
    }
})
```

**Waarom?** Er komt een tweede keuze bij: **rechts**. Het plusje maakt daar ruimte voor.

## Groter dan 400

Klik op het teken **<** en kies **>**. Sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Typ bij de tweede **400**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
    } else {
    }
})
```

## Pijl naar rechts

Sleep nog een ``||basic:toon pijl||`` bij **anders als**. Kies **Oost**: dat is rechts. ➡️

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
})
```

## Probeer het

Beweeg je muis over de micro:bit op het scherm. Ga naar de **linkerkant**: hij kantelt naar links. Zie je de pijl naar links? Ga naar de rechterkant: komt de pijl naar rechts?

## 🧩 Nu: Knipperen @showdialog

**Wat:** De pijl gaat steeds **aan** en **uit**.

**Waarom:** Een knipperende pijl valt veel **meer op** dan een pijl die stil blijft staan. Daarom knipperen echte richtingaanwijzers ook. 🚗

## Even aan

Sleep ``||basic:pauzeer (ms)||`` **onder** het hele ``||logic:als||`` blok, nog in ``||basic:de hele tijd||``. Typ **300**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
})
```

## Even uit

Sleep ``||basic:Wis scherm||`` eronder. Je vindt hem bij ``||basic:Basis||``, misschien onder **...meer**. Sleep daaronder nog een ``||basic:pauzeer (ms)||`` en typ **300**.

```blocks
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
```

**Wat doet dit?** Pijl aan, 300 ms wachten, scherm uit, 300 ms wachten. En dan weer opnieuw. Knipper, knipper! 💡

## Probeer het

Kantel de micro:bit op het scherm weer naar links en naar rechts. **Knippert** de pijl nu?

## 💡 Hoe weet hij dat je stilstaat? @showdialog

Als je **loopt**, schud je bij elke stap. De micro:bit voelt dat als een **schokje**.

Sta je **stil**? Dan voelt hij alleen de zwaartekracht. Het blok ``||input:versnelling (mg) kracht||`` geeft dan ongeveer **1000**. Bij een schokje wordt het getal even veel groter of kleiner.

Je maakt een variabele **rust**. Die telt hoe lang er **geen** schokje meer was:

- Een schokje? Dan wordt rust weer **0**.
- Geen schokje? Dan komt er **1** bij.

Is rust groot, dan sta je al een tijdje stil. Tijd voor het **remlicht**!

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **rust** en klik op **Ok**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
```

## Nog een keer de hele tijd

Sleep nog een ``||basic:de hele tijd||`` naar het werkveld. Sleep ``||logic:als dan anders||`` erin.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (true) {
    } else {
    }
})
```

**Twee keer de hele tijd?** Dat mag! De ene laat de lampjes knipperen, de andere voelt of je loopt. Ze werken **tegelijk**.

## Groter dan

Sleep ``||logic:0 < 0||`` op het woord **waar**. Klik op het teken **<** en kies **>**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (0 > 0) {
    } else {
    }
})
```

## 💡 De afstand tot 1000 @showdialog

Bij een schokje kan het getal **groter** worden dan 1000, maar ook **kleiner**. Bijvoorbeeld **1300** of **700**.

Allebei is het **300** van 1000 af. Dat reken je zo uit: kracht **min** 1000. Dan krijg je **300** of **-300**.

Het blok ``||math:absolute waarde van||`` haalt de **min** weg. Dat ken je van les 66. Net als de afstand tussen twee huizen: die is nooit min. 🏠↔️🏠

## Absolute waarde

Klik op ``||math:Rekenen||`` en sleep ``||math:absolute waarde van||`` op de **eerste 0**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(0) > 0) {
    } else {
    }
})
```

## Min

Sleep ``||math:0 - 0||`` in ``||math:absolute waarde van||``.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(0 - 0) > 0) {
    } else {
    }
})
```

## Kracht min 1000

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0** in het min-blok en kies **kracht**. Typ op de **tweede 0** het getal **1000**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 0) {
    } else {
    }
})
```

## Een schokje

Typ op de **laatste 0** het getal **200**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
    } else {
    }
})
```

**Wat staat er nu?** _Als de kracht meer dan 200 van 1000 af is..._ Dus: als je een schokje voelt.

## Schokje: rust op 0

Sleep ``||variables:stel rust in op 0||`` in het **dan**-gat.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
        rust = 0
    } else {
    }
})
```

## Geen schokje: 1 erbij

Sleep ``||variables:verander rust met 1||`` in het **anders**-gat.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
        rust = 0
    } else {
        rust += 1
    }
})
```

## 50 keer per seconde

Sleep ``||basic:pauzeer (ms)||`` **onder** het ``||logic:als||`` blok, in de tweede ``||basic:de hele tijd||``. Typ **20**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
        rust = 0
    } else {
        rust += 1
    }
    basic.pause(20)
})
```

**Waarom 20?** De micro:bit kijkt nu ongeveer **50 keer per seconde**. Zo mist hij geen enkele stap. En is rust **50**, dan was er al ongeveer **1 seconde** geen schokje.

## 🧩 Nu: Het remlicht @showdialog

**Wat:** Is rust groter dan 50? Dan knippert het **hele scherm**.

**Waarom:** Zo zien de mensen achter je dat je **stopt**. Net als het remlicht van een auto. 🚦

## Een derde keuze

Klik nog een keer op het **plusje** van het ``||logic:als||`` blok in de **eerste** ``||basic:de hele tijd||``. Sleep een ``||logic:0 < 0||`` op de lege plek bij de nieuwe **anders als**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else if (0 < 0) {
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
        rust = 0
    } else {
        rust += 1
    }
    basic.pause(20)
})
```

## Sta je stil?

Klik op het teken **<** en kies **>**. Sleep het rondje ``||variables:rust||`` op de **eerste 0**. Typ bij de tweede **50**.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else if (rust > 50) {
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
        rust = 0
    } else {
        rust += 1
    }
    basic.pause(20)
})
```

## Remlicht!

Sleep ``||basic:toon lichtjes||`` bij de nieuwe **anders als**. Klik **alle 25** vakjes aan.

```blocks
let rust = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) < -400) {
        basic.showArrow(ArrowNames.West)
    } else if (input.acceleration(Dimension.X) > 400) {
        basic.showArrow(ArrowNames.East)
    } else if (rust > 50) {
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
    } else {
    }
    basic.pause(300)
    basic.clearScreen()
    basic.pause(300)
})
basic.forever(function () {
    if (Math.abs(input.acceleration(Dimension.Strength) - 1000) > 200) {
        rust = 0
    } else {
        rust += 1
    }
    basic.pause(20)
})
```

**Waarom knippert het remlicht ook?** Het staat in dezelfde ``||basic:de hele tijd||`` als de pijlen. Na 300 ms gaat het scherm uit, en daarna weer aan.

## Probeer het

Kijk naar de micro:bit op het scherm. Na een seconde **knippert** het hele scherm: hij staat stil, dus remlicht!

Op het scherm kun je niet echt lopen. Dat test je zo met je echte rugzak.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test in je hand

Houd de micro:bit **rechtop** voor je, met het scherm naar je toe en het logo boven. Kantel hem naar links en naar rechts. Knippert de goede pijl?

Loop een stukje door de kamer, met de micro:bit in je hand. Stop je, dan gaat na een seconde het remlicht knipperen. 🚦

## 🧩 Nu: Op je rugzak @showdialog

**Wat:** Je maakt de micro:bit vast op een kartonnetje en hangt dat achter op je rugzak.

**Waarom:** Daar zien de mensen achter je hem het best.

**Nodig:** Het karton, plakband, 2 elastiekjes en je rugzak.

## Bouwen: het kartonnetje

Knip een stuk karton, iets groter dan je hand. Plak de micro:bit erop, **rechtop**, met het **logo boven**. Plak het batterijpakje eronder.

Plak geen plakband over het scherm.

## Bouwen: op de rugzak

Prik boven en onder een gaatje in het karton. Haal door elk gaatje een **elastiekje**.

- Het bovenste elastiekje maak je vast aan het **handvat** bovenop je rugzak.
- Het onderste maak je vast aan het **treklipje van een rits**, of aan een lusje onderaan.

Zit het kartonnetje stevig? Het mag niet heen en weer zwaaien. Anders denkt de micro:bit dat je leunt.

Het scherm wijst naar **achteren**, weg van je rug.

![Een rugzak van achteren met de micro:bit op een kartonnetje, met elastiekjes vast aan het handvat en de rits, een pijl naar links op het scherm](https://uitvindlab.nl/microbit/img/knipperrugzak.png)

**Waarom klopt links dan nog?** Iemand achter je kijkt dezelfde kant op als jij. Wat voor hem links is, is voor jou ook links!

## Test met je rugzak

Doe je rugzak om en vraag iemand om **achter** je te lopen. Loop door de kamer of de tuin.

- Leun naar links: ziet je helper een pijl naar links?
- Leun naar rechts: een pijl naar rechts?
- Stop: knippert het remlicht?

**Komt de pijl al als je gewoon loopt?** Maak **400** groter, bijvoorbeeld **500** (en **-400** dan **-500**). **Knippert het remlicht ook als je loopt?** Maak de **200** kleiner, bijvoorbeeld **150**.

## Klaar! @showdialog

Goed gedaan! Je rugzak heeft nu **richtingaanwijzers** en een **remlicht**. Echte auto's en robots gebruiken ook sensoren om te voelen hoe ze bewegen. 🌟

🔑 **Geheime code: KNIPPERLICHT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat het remlicht na **5 seconden** stilstaan weer uitgaan. Tip: ``||logic:en||``, met rust kleiner dan **250**.
2. Maak de knoppen ook handig: knop A laat **3 keer** een pijl naar links knipperen, knop B naar rechts.
3. Lastig: teken je eigen pijlen met ``||basic:toon lichtjes||``, bijvoorbeeld een dikke pijl die over het scherm **schuift**.
