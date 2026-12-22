# Les 36: Wekker: Sta op!

## Welkom! @showdialog

Een wekker die afgaat als de **zon opkomt**? Die maak je vandaag! ☀️

Wordt het 's ochtends licht in je kamer, dan laat de micro:bit een **zon** zien en speelt hij een vrolijk liedje. Met knop **A** mag je nog 5 minuten blijven liggen. Met knop **B** zet je hem uit.

**Wat heb je nodig?** Een **micro:bit V2** (die heeft een luidsprekertje), de USB-kabel en het **batterijpakje**. De wekker staat de hele nacht in je **slaapkamer**, dus zonder kabel.

## 💡 Hoe meet de micro:bit licht? @showdialog

De micro:bit gebruikt een slim trucje: de **lampjes zelf** kunnen ook licht **voelen**! 💡

Het blok ``||input:lichtniveau||`` geeft een getal: **0** is helemaal donker en **255** is heel licht.

In je kamer is het 's nachts donker: een laag getal. 's Ochtends komt er licht door het raam: het getal gaat omhoog.

**Wat:** Met knop **A+B** laat je zien hoe licht het is.

**Waarom:** Zo weet je straks welk getal bij de nacht hoort en welk bij de ochtend.

## Meten met A+B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **A+B**.

```blocks
input.onButtonPressed(Button.AB, function () {
})
```

**Waarom A+B?** Knop A en B heb je straks nodig voor de wekker. Met A+B tegelijk kun je altijd even meten.

## Een getal laten zien

Sleep ``||basic:toon nummer||`` in het blok van **A+B**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(0)
})
```

## Het licht meten

Sleep ``||input:lichtniveau||`` op de **0**.

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
```

## Probeer het

Linksboven bij de micro:bit op het scherm zit een **zonnetje**. Sleep het omhoog of omlaag. Klik dan op de knop **A+B**.

Zie je het getal van het licht? 🔢

![Het schuifje met het zonnetje bij de micro:bit op het scherm](https://uitvindlab.nl/microbit/img/sim-licht.png)

## 🧩 Nu: Meten in je slaapkamer @showdialog

**Wat:** Je meet het licht in je kamer 's avonds en overdag.

**Waarom:** Met die twee getallen kies je straks je drempel.

**Nodig:** Het **batterijpakje**.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Meet: donker

Zet de micro:bit in je slaapkamer, op de plek waar hij straks staat, met het scherm naar het **raam**. Doe 's avonds de gordijnen dicht en het licht uit.

Druk op **A+B** tegelijk. Schrijf het getal op. 🌙

## Meet: licht

Meet nog een keer **overdag**, met de gordijnen open en de lamp uit. Druk weer op **A+B** en schrijf het getal op. 🌞

Is het veel hoger dan het donker-getal? Dan kan je wekker het verschil zien!

## 💡 Een drempel kiezen @showdialog

Stel: donker gaf **2** en licht gaf **60**. Kies een getal **ertussenin**, maar wel dichter bij donker, bijvoorbeeld **20**.

Waarom dichter bij donker? 's Ochtends vroeg is het licht nog **zwak**. Zo gaat je wekker al af als het een beetje licht wordt.

Zo'n grens heet een **drempel**. Jouw getallen zijn vast anders: gebruik je eigen getallen!

## 💡 Waar of onwaar @showdialog

Je wekker moet **onthouden** of hij **aan** of **uit** staat. Dat doe je met een **variabele**: een doosje met een naam erop.

In dit doosje zit geen getal, maar **waar** of **onwaar**. Net een lichtknopje: het staat **aan** of **uit**.

![Een doosje met het label diamanten en een getal erin](https://uitvindlab.nl/microbit/img/variabele.png)

**Wat:** Je maakt een doosje **wekker** dat meteen op **waar** staat.

**Waarom:** Zo weet de micro:bit dat de wekker aan staat.

## Maak een variabele

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **wekker** en klik op **Ok**.

```blocks
let wekker = 0
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
```

## Bij het begin

Sleep ``||variables:stel wekker in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let wekker = 0
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
```

## De wekker staat aan

Klik op ``||logic:Logisch||`` en sleep ``||logic:waar||`` op de **0**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
```

**Wat doet dit?** Zet je de micro:bit aan, dan staat de wekker meteen **aan**.

## 🧩 Nu: Wordt het ochtend? @showdialog

**Wat:** De micro:bit kijkt steeds: staat de wekker aan, en is het licht?

**Waarom:** Alleen als allebei waar is, moet je wakker worden.

## Steeds kijken

Sleep ``||logic:als dan||`` in ``||basic:de hele tijd||``.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (true) {
    }
})
```

## Twee dingen tegelijk

Sleep ``||logic:en||`` op het woord **waar**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (false && false) {
    }
})
```

**Wat doet dit blokje?** De wekker gaat alleen af als **twee** dingen waar zijn: de wekker staat aan **en** het is licht.

## Staat de wekker aan?

Klik op ``||variables:Variabelen||`` en sleep het ronde blokje ``||variables:wekker||`` in het **linker** gat van ``||logic:en||``.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && false) {
    }
})
```

## 🧩 Nu: Is het licht genoeg? @showdialog

**Wat:** Je kijkt of het licht groter is dan jouw drempel.

**Waarom:** Zo weet de wekker dat de zon op is.

## Vergelijken

Sleep ``||logic:0 < 0||`` in het **rechter** gat van ``||logic:en||``.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && 0 < 0) {
    }
})
```

## Is het licht?

Sleep ``||input:lichtniveau||`` op de **eerste 0**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && input.lightLevel() < 0) {
    }
})
```

## Groter dan

Klik op het teken **<** en kies **>**. Dat betekent: **groter dan**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 0) {
    }
})
```

## Jouw drempel

Typ op de **tweede 0** jouw drempel, bijvoorbeeld **20**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
    }
})
```

**Wat staat er nu?** _Als de wekker aan staat **en** het licht groter is dan 20..._

## 🧩 Nu: Zon en liedje @showdialog

**Wat:** Is het ochtend, dan zie je een zon en speelt er een liedje.

**Waarom:** Van een liedje word je echt wakker.

## Een zon

Sleep ``||basic:toon lichtjes||`` in het **dan**-gat. Klik op de vakjes en teken een **zon**. ☀️

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
    }
})
```

## Sta op!

Klik op ``||music:Muziek||`` en sleep ``||music:speel melodie||`` onder de zon. Kies de melodie **entertainer** en **tot het klaar is**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). Op het scherm hoor je het via je computer. 🔊

## Probeer het

Sleep het **zonnetje** op het scherm helemaal omlaag: nacht. Er gebeurt niets.

Sleep het nu omhoog, boven je drempel: de zon komt op! Zie je de zon en hoor je het liedje? 🎵

## 🧩 Nu: Uitzetten met B @showdialog

**Wat:** Met knop **B** zet je de wekker uit.

**Waarom:** Anders blijft hij spelen zolang het licht is.

## Uit met B

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Klik op **A** en kies **B**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

## De wekker uit

Klik met de **rechtermuisknop** op ``||variables:stel wekker in op waar||`` in ``||basic:bij opstarten||`` en kies **Dupliceren**. Sleep de kopie in het blok van knop **B**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = true
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

## Onwaar

Klik in de kopie op **waar** en kies **onwaar**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit?** Het lichtknopje gaat **uit**. Nu is _de wekker staat aan_ niet meer waar, dus het liedje komt niet terug.

## Stil!

Sleep ``||music:stop alle geluiden||`` onder ``||variables:stel wekker in op onwaar||``.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit blokje?** Het liedje stopt meteen, ook als het nog niet af is.

## Goedemorgen!

Sleep ``||basic:toon pictogram||`` eronder en kies het **blije** gezicht. 😀

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

## Probeer het

Sleep het zonnetje omhoog. Gaat de wekker af? Klik dan op **B**.

Stopt het liedje en zie je een blij gezicht? Hij blijft nu stil, ook al is het licht.

## 🧩 Nu: Snoozen met A @showdialog

**Wat:** Met knop **A** mag je nog 5 minuten blijven liggen.

**Waarom:** Daarna gaat de wekker gewoon weer af, zodat je niet te laat bent.

## Snooze met A

Klik met de **rechtermuisknop** op het blok van knop **B** en kies **Dupliceren**. Klik in de kopie op **B** en kies **A**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.A, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

**Snooze** is Engels voor _dutten_: nog even blijven liggen. Echte wekkers hebben er een knop voor.

## Nog even slapen

Klik in het blok van knop **A** op het blije gezicht en kies **in slaap**. 😴

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.A, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Asleep)
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

## Vijf minuten

Sleep ``||basic:pauzeer (ms)||`` onder het slaap-gezicht en typ **300000**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.A, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Asleep)
    basic.pause(300000)
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

**Waarom 300000?** De micro:bit telt in **milliseconden**. 1 seconde = 1000 ms. 1 minuut = 60 seconden = 60000 ms. En 5 minuten = 5 × 60000 = **300000** ms. ⏰

## Weer aan

Klik met de **rechtermuisknop** op ``||variables:stel wekker in op onwaar||`` in het blok van knop **A** en kies **Dupliceren**. Zet de kopie **onder** ``||basic:pauzeer (ms)||``.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.A, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Asleep)
    basic.pause(300000)
    wekker = false
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

## Waar

Klik in de kopie op **onwaar** en kies **waar**.

```blocks
let wekker = true
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(input.lightLevel())
})
input.onButtonPressed(Button.B, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.A, function () {
    wekker = false
    music.stopAllSounds()
    basic.showIcon(IconNames.Asleep)
    basic.pause(300000)
    wekker = true
})
basic.forever(function () {
    if (wekker && input.lightLevel() > 20) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
        music.play(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
    }
})
```

**Wat doet dit?** Na 5 minuten gaat de wekker weer **aan**. Is het nog licht? Dan gaat hij opnieuw af. Opstaan, slaapkop! 😄

## Probeer het

Wil je niet 5 minuten wachten? Typ even **5000** (5 seconden) in plaats van 300000.

Sleep het zonnetje omhoog en klik op **A** als de wekker afgaat. Zie je het slaap-gezicht? Gaat hij na 5 seconden weer af? Zet daarna **300000** terug!

## 🧩 Nu: De wekker zetten @showdialog

**Wat:** Je zet de wekker op je echte micro:bit en in je slaapkamer.

**Waarom:** Dan maakt de zon je morgenochtend wakker.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan.

**Let op:** staat de zon al op als je hem aanzet? Dan is het nu lichter dan je drempel. Druk op **B** om hem stil te zetten.

## Zet de wekker

Zet de micro:bit 's avonds op zijn plekje in je slaapkamer, met het scherm naar het **raam**. Doe het licht uit.

Druk dan op het knopje op de **achterkant** (naast de USB-aansluiting). Hij start opnieuw, en de wekker staat **aan**. 🌙

**Let op:** doet iemand 's nachts de lamp aan? Dan denkt je wekker dat het ochtend is!

## Goedemorgen!

Wordt het licht? Dan gaat je wekker af. Druk op **A** om nog even te dutten, of op **B** om op te staan. ☀️

**Tip:** druk op **B** als de wekker **afgaat**. Druk je op B terwijl hij dut, dan gaat hij na de 5 minuten nog één keer af.

**Gaat hij te laat af?** Kies een lagere drempel. **Gaat hij midden in de nacht af?** Kies een hogere.

## Klaar! @showdialog

Goedemorgen, uitvinder! Je hebt een echte **lichtwekker** gebouwd. Zo word je wakker met de zon. 🌟

🔑 **Geheime code: OCHTENDZON**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Kies een ander liedje, zoals **verjaardag** of **opstarten**, of teken een andere zon.
2. Laat de zon na het blije gezicht weer weggaan met ``||basic:Wis scherm||``, zodat de lampjes overdag uit zijn.
3. Lastig: laat de wekker steeds **harder** worden. Maak een variabele **volume**, begin bij 50 en doe er na elk liedje 50 bij met ``||music:stel volume in op||``.
