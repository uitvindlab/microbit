# Les 16: Springtouwteller

## Welkom! @showdialog

Hoe vaak kun jij achter elkaar **touwtjespringen**? Je micro:bit telt het voor je! 🤸

Hij **voelt** elke keer dat je landt, en geeft een tikje. Na afloop zie je hoeveel sprongen je hebt gemaakt.

**Wat heb je nodig?** Je micro:bit met het **batterijpakje** (met een USB-kabel kun je niet springen!), een springtouw, en een **broekzak met rits** of plakband en een sok om hem om je pols te doen.

## 💡 Hoe voelt de micro:bit beweging? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt hoe hard hij geduwd en geschud wordt. 🎢

Jij hebt er ook een: in je **buik**! Je voelt het in een achtbaan, als je omhoog schiet of hard landt.

Spring je met de micro:bit, dan voelt hij bij elke landing een flinke **schok**. Die schokken ga je tellen.

**Wat:** Nu laat je de micro:bit zien hoeveel kracht hij voelt, eerst stil en dan bij schudden.

**Waarom:** Zo ontdek je welk getal bij een sprong hoort.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in ``||basic:de hele tijd||``.

```blocks
basic.forever(function () {
    basic.showNumber(0)
})
```

**Waarom?** Eerst ga je kijken welke getallen de versnellingsmeter geeft. Dan weet je straks wat een **sprong** is.

## De versnellingsmeter

Klik op ``||input:Invoer||`` en sleep ``||input:versnelling (mg) x||`` op de **0**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.X))
})
```

## Kies kracht

Klik in het blokje op **x** en kies **kracht**.

```blocks
basic.forever(function () {
    basic.showNumber(input.acceleration(Dimension.Strength))
})
```

**Wat doet dit?** **x** meet alleen naar links en rechts. **kracht** meet alle kanten samen: hoe hard is de duw, welke kant ook op?

## Op je echte micro:bit

De micro:bit op het scherm kan niet springen. Daarom probeer je dit op je **echte** micro:bit.

Sluit hem aan met de **USB-kabel** en klik op ``|Downloaden|``.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Kijk naar de getallen

Leg de micro:bit **stil** op tafel. Welk getal zie je? Het schuift langzaam voorbij.

Pak hem dan op en **schud** hem een paar keer hard op en neer (houd de kabel goed vast). Zie je getallen **boven de 2000**? 💥

## 💡 Waarom niet 0? @showdialog

Lag je micro:bit stil, en zag je toch ongeveer **1000**? Dat klopt!

De aarde trekt **altijd** aan alles. Dat heet **zwaartekracht**. Daarom vallen dingen naar beneden. De micro:bit voelt dat ook als hij stil ligt: dat is ongeveer **1000**.

Bij een sprong of een harde schok komt het getal **boven de 2000**. Dat is dus het teken: **sprong!** 🦘

## Het testblok weg

Sleep ``||basic:toon nummer||`` (met alles erin) naar de **prullenbak**: terug naar de blokkenlijst. Je hebt het niet meer nodig.

```blocks
basic.forever(function () {
})
```

## 💡 Een variabele @showdialog

De micro:bit moet **onthouden** hoeveel sprongen je maakt. Dat doe je met een **variabele**.

Een variabele is een **doosje met een naam erop**, met een getal erin. Bij elke sprong doe je er 1 bij.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Nu maak je een doosje sprongen, dat begint bij 0.

**Waarom:** Daarin houdt de micro:bit bij hoe vaak je springt.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **sprongen** en klik op **Ok**.

```blocks
let sprongen = 0
basic.forever(function () {
})
```

## Begin bij 0

Sleep ``||variables:stel sprongen in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let sprongen = 0
basic.forever(function () {
})
```

## 🧩 Nu: is het een sprong? @showdialog

**Wat:** De micro:bit kijkt de hele tijd of de kracht groter is dan 2000.

**Waarom:** Een kracht boven de 2000 betekent: je bent geland.

## Is het een sprong?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let sprongen = 0
basic.forever(function () {
    if (true) {
    }
})
```

## Vergelijken

Sleep ``||logic:0 < 0||`` op het woord **waar**.

```blocks
let sprongen = 0
basic.forever(function () {
    if (0 < 0) {
    }
})
```

## Groter dan

Klik op het teken **<** en kies **>**. Dat betekent: **groter dan**.

```blocks
let sprongen = 0
basic.forever(function () {
    if (0 > 0) {
    }
})
```

## Meet de kracht

Sleep ``||input:versnelling (mg) x||`` op de **eerste 0**. Kies weer **kracht**.

```blocks
let sprongen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 0) {
    }
})
```

## Groter dan 2000

Verander de **tweede 0** in **2000**.

```blocks
let sprongen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
    }
})
```

**Wat doet dit?** Nu staat er: **als** de kracht groter is dan 2000, **dan**... Dat is je sprong!

## 🧩 Nu: tellen en tikken @showdialog

**Wat:** Bij elke sprong doet de micro:bit er 1 bij en geeft hij een tikje.

**Waarom:** Zo telt hij mee, en hoor je dat hij het doet.

## Een sprong erbij

Sleep ``||variables:verander sprongen met 1||`` in het **dan**-gat.

```blocks
let sprongen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
    }
})
```

## Tik!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` eronder. Kies een **hoge** toets en **1/16 beat**.

```blocks
let sprongen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Een heel kort, hoog **tikje** bij elke sprong. Zo hoor je dat hij meetelt. Geluid hoor je op een micro:bit V2 (met luidsprekertje).

## 💡 Eén sprong, één keer tellen @showdialog

De micro:bit is **supersnel**. Hij meet wel 50 keer per seconde!

Bij één landing is de kracht een heel klein momentje hoog. Maar in dat momentje kan hij **een paar keer** meten. Dan telt hij één sprong als 2 of 3. Oeps! 🙈

Daarom laat je hem na elke sprong **even wachten**. Dan is de schok voorbij voordat hij weer kijkt.

## Even wachten

Sleep ``||basic:pauzeer (ms) 100||`` onder het tikje. Verander **100** in **300**.

```blocks
let sprongen = 0
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

**Wat doet dit blokje?** 300 milliseconden is ongeveer een **derde seconde**. Snel genoeg voor de volgende sprong, en lang genoeg om niet dubbel te tellen.

## 🧩 Nu: je score @showdialog

**Wat:** Met knop B laat de micro:bit zien hoeveel sprongen er in het doosje zitten.

**Waarom:** Zo zie je na het springen hoe goed je was.

## Hoeveel sprongen?

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **B**.

```blocks
let sprongen = 0
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

## Laat het getal zien

Sleep ``||basic:toon nummer||`` in het blok van knop **B**.

```blocks
let sprongen = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(0)
})
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

## Het doosje sprongen

Sleep het ronde blokje ``||variables:sprongen||`` op de **0** in ``||basic:toon nummer||``.

```blocks
let sprongen = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(sprongen)
})
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

**Waarom pas bij knop B?** Tijdens het springen kun je toch niet kijken. En een groot getal schuift langzaam voorbij: dan mist de micro:bit sprongen. Daarom kijk je pas als je klaar bent.

## 🧩 Nu: opnieuw beginnen @showdialog

**Wat:** Met knop A zet je het doosje sprongen weer op 0.

**Waarom:** Zo kun je een nieuwe ronde springen, of kan iemand anders het proberen.

## Opnieuw beginnen

Sleep nog een ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Laat hem op **A** staan.

```blocks
let sprongen = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(sprongen)
})
input.onButtonPressed(Button.A, function () {
})
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

## Terug naar 0

Sleep ``||variables:stel sprongen in op 0||`` in het blok van knop **A**.

```blocks
let sprongen = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(sprongen)
})
input.onButtonPressed(Button.A, function () {
    sprongen = 0
})
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

## Laat de 0 zien

Zet er een ``||basic:toon nummer||`` onder, met ``||variables:sprongen||`` erin. Net als bij knop B!

```blocks
let sprongen = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(sprongen)
})
input.onButtonPressed(Button.A, function () {
    sprongen = 0
    basic.showNumber(sprongen)
})
basic.forever(function () {
    if (input.acceleration(Dimension.Strength) > 2000) {
        sprongen += 1
        music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
        basic.pause(300)
    }
})
```

**Wat doet dit?** Met **A** maak je het doosje leeg en zie je een **0**. De teller staat klaar!

## 🧩 Nu: echt springen @showdialog

**Wat:** Je zet het programma op je micro:bit, test het en gaat springen.

**Waarom:** Pas bij echte sprongen zie je of je teller goed telt.

**Nodig:** Het batterijpakje, een springtouw en een broekzak met rits of een sok.

## Download en test

Klik op ``|Downloaden|``. Druk op **A**. Schud de micro:bit **3 keer** kort en hard op en neer (houd de kabel goed vast).

Hoor je 3 tikjes? Druk op **B**. Zie je een **3**? 🎉

## Klaar om te springen

Haal de USB-kabel eruit en sluit het **batterijpakje** aan.

Stop de micro:bit met het batterijpakje in een **broekzak met rits**. Of stop hem in een oude sok en plak die met plakband om je **pols**.

## Spring!

Druk op **A**. Spring **10 keer** met je springtouw en druk dan op **B**. Zie je een **10**? 🤸

**Telt hij te veel?** Maak de **2000** groter, bijvoorbeeld 2300. **Telt hij te weinig?** Maak hem kleiner, bijvoorbeeld 1800.

## Klaar! @showdialog

Top! Je hebt een echte **sportteller** gebouwd. Zo werken stappentellers en sporthorloges ook! 🌟

🔑 **Geheime code: SPRINGVEER**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Laat bij knop B na het getal ook een **melodie** spelen, zoals ``||music:melodie opstarten||``.
2. Laat bij elke **10** sprongen een feestgeluid horen. Tip: gebruik ``||logic:als dan||`` en kijk of sprongen 10, 20 of 30 is.
3. Lastig: een **wedstrijd van 30 seconden**! Maak een variabele **bezig**. Bij knop A: stel bezig in op **waar**, ``||basic:pauzeer (ms)||`` **30000**, stel bezig in op **onwaar** en toon het nummer sprongen. In de hele tijd tel je alleen **als** de kracht groter is dan 2000 ``||logic:en||`` bezig waar is.
