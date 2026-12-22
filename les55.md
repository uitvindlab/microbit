# Les 55: Kartonnen gamecontroller

## Welkom! @showdialog

Je bouwt je eigen **gamecontroller** van karton en folie! 🎮

Hij heeft drie knoppen: **links**, **vuur** en **rechts**. Daarmee speel je een ruimtespel: je schiet op een **alien** die heen en weer vliegt. Hoeveel raak je in 30 seconden?

Dit heb je nodig:

- je micro:bit, de USB-kabel en het batterijpakje
- een stuk stevig karton, zo groot als een schrift
- keukenfolie, plakband en een schaar

![Een kartonnen controller met de micro:bit bovenaan, drie folieknoppen aan P0, P1 en P2 en een foliestrook onderaan aan GND](https://uitvindlab.nl/microbit/img/gamecontroller.png)

## 💡 Hoe werkt een aanraakpin? @showdialog

Stroom loopt alleen als hij een **rondje** kan maken: van de pin, door iets heen, naar **GND**. Zo'n rondje heet een **stroomkring**.

Jouw controller heeft onderaan een strook folie aan **GND**. Daar liggen je vingers als je hem vasthoudt. Druk je met je duim op een knop, dan loopt er een piepklein stroompje: van de knop, door je **duim**, door je **hand**, naar de GND-strook.

**Jij** maakt de kring dicht! Dat kan, want je lichaam zit vol water met een beetje zout. Het stroompje is zo klein dat je er niks van voelt.

**Wat:** Eerst maak je het ruimteschip, en laat je het met **P0** en **P2** naar links en rechts vliegen.

**Waarom:** Een ruimtespel zonder schip is geen spel. De knoppen van je controller sturen het straks.

## Een variabele voor het schip

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **schip** en klik op **Ok**.

```blocks
let schip = 0
```

**Weet je nog?** Een variabele is een doosje met een naam. Hierin stop je zo het ruimteschip.

## Het doosje vullen

Sleep ``||variables:stel schip in op 0||`` in ``||basic:bij opstarten||``.

```blocks
let schip = 0
```

## Maak het schip

Klik op **Geavanceerd** en dan op ``||game:Spel||``. Sleep ``||game:maak figuurtje op x: 2 y: 2||`` op de **0**.

```blocks
let schip = game.createSprite(2, 2)
```

**Weet je nog?** Een figuurtje is één lampje dat kan bewegen, net als in les 7. 🚀

## Onderaan

Klik op de **y** en typ **4**.

```blocks
let schip = game.createSprite(2, 4)
```

**Waarom 4?** De onderste rij is **y: 4**. Daar vliegt jouw schip.

## Knop links

Klik op ``||input:Invoer||`` en sleep ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld.

```blocks
let schip = game.createSprite(2, 4)
input.onPinPressed(TouchPin.P0, function () {
})
```

**Wat doet dit blokje?** Pin **P0** wordt straks de linkerknop van je controller.

## Naar links

Sleep ``||game:verander x met 1||`` uit ``||game:Spel||`` in het P0-blok. Typ **-1**.

```blocks
let schip = game.createSprite(2, 4)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
```

**Waarom -1?** Bij **x** is er **eraf** een stapje naar **links**. ⬅️

## Knop rechts

Sleep nog een ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld. Klik op **P0** en kies **P2**.

```blocks
let schip = game.createSprite(2, 4)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
})
```

**Waarom P2 en niet P1?** **P2** zit rechts van P1. P1 wordt de **vuurknop** in het midden.

## Naar rechts

Sleep ``||game:verander x met 1||`` in het P2-blok. Laat de **1** zo staan. ➡️

```blocks
let schip = game.createSprite(2, 4)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
```

## Probeer het

Klik op de micro:bit op het scherm op pin **P0** en pin **P2**. Vliegt je schip naar links en naar rechts? 🚀

![Met de muis op pin P0 van de micro:bit op het scherm klikken](https://uitvindlab.nl/microbit/img/sim-pinnen.png)

## 🧩 Nu: de alien @showdialog

**Wat:** Bovenaan komt een alien die steeds heen en weer vliegt.

**Waarom:** Iets dat beweegt is veel moeilijker te raken. Dat maakt het spannend!

## Een variabele voor de alien

Maak nog een variabele en noem hem **alien**. 👾

```blocks
let schip = game.createSprite(2, 4)
let alien = 0
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
```

## Maak de alien

Sleep ``||variables:stel alien in op 0||`` in ``||basic:bij opstarten||``, onder het schip. Sleep er ``||game:maak figuurtje op x: 2 y: 2||`` op en typ **0** bij **x** en bij **y**.

```blocks
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
```

**Waar staat hij nu?** Op **x: 0 y: 0**: het lampje linksboven.

## Vliegen

Sleep ``||game:verplaatst door 1||`` uit ``||game:Spel||`` in ``||basic:de hele tijd||``. Kies met het pijltje **alien**.

```blocks
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    alien.move(1)
})
```

**Wat doet dit blokje?** De alien zet **één stapje** vooruit. Een nieuw figuurtje kijkt altijd naar **rechts**.

## Terugkaatsen

Sleep ``||game:botst op rand||`` onder het verplaats-blok. Kies weer **alien**.

```blocks
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
})
```

**Wat doet dit blokje?** Komt de alien bij de rand, dan **keert hij om**. Net als een bal tegen een muur.

## Rustig aan

Sleep ``||basic:pauzeer (ms)||`` onder het botsblok. Typ **300**.

```blocks
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom?** Zonder pauze zoeft de alien zo snel heen en weer dat je hem niet ziet.

## Probeer het

Kijk naar de bovenste rij. Vliegt de alien heen en weer? 👾

## 🧩 Nu: schieten @showdialog

**Wat:** Met **P1** schiet je een laserstraal van je schip omhoog.

**Waarom:** Raak je de alien, dan krijg je een punt!

## Een variabele voor de laser

Maak een variabele en noem hem **laser**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

## De vuurknop

Sleep nog een ``||input:wanneer pin P0 wordt aangeraakt||`` naar het werkveld. Kies **P1**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

## Een laser maken

Sleep ``||variables:stel laser in op 0||`` in het P1-blok. Sleep er ``||game:maak figuurtje op x: 2 y: 2||`` op.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(2, 2)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

## Boven je schip

Sleep het ronde blokje ``||game:x||`` uit ``||game:Spel||`` op de **x** van de laser. Kies met het pijltje **schip**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 2)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Wat doet dit blokje?** De laser begint precies **boven** je schip, waar je schip ook staat.

## Net boven het schip

Typ bij de **y** van de laser een **3**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom 3?** Je schip staat op rij **4**. Rij **3** is het lampje er vlak boven.

## Pieuw!

Klik op ``||music:Muziek||`` en sleep ``||music:speel toon voor 1 beat tot het klaar is||`` onder het laser-blok. Kies een **hoge** toets, **1/16 beat** en **op de achtergrond**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## Drie keer omhoog

Klik op ``||loops:Lussen||`` en sleep ``||loops:4 keer herhalen||`` onder de toon. Typ **3**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom 3?** Van rij **3** naar rij **0** zijn **3** stapjes.

## Een stapje omhoog

Sleep ``||game:verander x met 1||`` in de lus. Kies **laser**, kies **y** en typ **-1**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        laser.change(LedSpriteProperty.Y, -1)
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom -1?** Bij **y** is **eraf** een stapje **omhoog**.

## Zichtbaar vliegen

Sleep ``||basic:pauzeer (ms)||`` in de lus, **boven** het verander-blok. Typ **100**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom?** Zo zie je de laser echt omhoog **vliegen**. 100 ms is een tiende seconde.

## Probeer het

Klik op pin **P1**. Vliegt er een laserstraal omhoog? Klik nog eens... De oude laser blijft bovenaan hangen! Dat lossen we zo op.

## 🧩 Nu: raak of mis? @showdialog

**Wat:** Bovenaan kijkt de micro:bit of de laser de alien raakt. Daarna verdwijnt de laser.

**Waarom:** Raak is een punt erbij. En een opgebruikte laser moet weg.

## Raak?

Klik op ``||logic:Logisch||`` en sleep ``||logic:als dan||`` onder de lus (niet erin!).

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (true) {
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

## Raakt hij de alien?

Sleep ``||game:raakt aan?||`` uit ``||game:Spel||`` op **waar**. Kies: **laser** raakt **alien** aan?

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (laser.isTouching(alien)) {
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Wat doet dit blokje?** Het kijkt of de laser en de alien op **hetzelfde lampje** staan. Dan is het raak! 🎯

## Een punt

Sleep ``||game:score met 1 wijzigen||`` in het ``||logic:als||`` blok.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (laser.isTouching(alien)) {
        game.addScore(1)
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

## Raak-geluid

Sleep ``||music:speel giechelen tot het klaar is||`` onder het score-blok. Kies **op de achtergrond**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (laser.isTouching(alien)) {
        game.addScore(1)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    }
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Tip:** klik op **giechelen** en kies een ander geluid als je wilt. 👾

## Laser weg

Sleep ``||game:verwijderen||`` uit ``||game:Spel||`` onder het ``||logic:als||`` blok (niet erin!). Kies **laser**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (laser.isTouching(alien)) {
        game.addScore(1)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    }
    laser.delete()
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom onder het als-blok?** Raak of mis: de laser moet **altijd** weg als hij bovenaan is.

## 🧩 Nu: 30 seconden en geluid @showdialog

**Wat:** Je speelt 30 seconden. Daarna zie je je score.

**Waarom:** Zo kun je met iemand anders wedden wie de meeste aliens raakt!

## Aftellen

Sleep ``||game:begin met aftellen (ms)||`` uit ``||game:Spel||`` in ``||basic:bij opstarten||``, onder de alien. Typ **30000**.

```blocks
let laser: game.LedSprite = null
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
game.startCountdown(30000)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (laser.isTouching(alien)) {
        game.addScore(1)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    }
    laser.delete()
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom 30000?** Het is in milliseconden: **30000 ms** is **30 seconden**. Is de tijd op, dan zie je **GAME OVER** en je score.

## Geluid niet via pin 0

Klik op **Geavanceerd** en dan op ``||pins:Pinnen||``. Sleep ``||pins:stel audio pin in ingeschakeld||`` **bovenaan** in ``||basic:bij opstarten||`` en kies **onwaar**.

```blocks
let laser: game.LedSprite = null
pins.setAudioPinEnabled(false)
let schip = game.createSprite(2, 4)
let alien = game.createSprite(0, 0)
game.startCountdown(30000)
input.onPinPressed(TouchPin.P0, function () {
    schip.change(LedSpriteProperty.X, -1)
})
input.onPinPressed(TouchPin.P2, function () {
    schip.change(LedSpriteProperty.X, 1)
})
input.onPinPressed(TouchPin.P1, function () {
    laser = game.createSprite(schip.get(LedSpriteProperty.X), 3)
    music.play(music.tonePlayable(Note.C5, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.InBackground)
    for (let index = 0; index < 3; index++) {
        basic.pause(100)
        laser.change(LedSpriteProperty.Y, -1)
    }
    if (laser.isTouching(alien)) {
        game.addScore(1)
        music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.InBackground)
    }
    laser.delete()
})
basic.forever(function () {
    alien.move(1)
    alien.ifOnEdgeBounce()
    basic.pause(300)
})
```

**Waarom?** De micro:bit stuurt geluid normaal **ook** naar pin 0. Maar P0 is je linkerknop! Zonder dit blokje kan je knop na het eerste piepje niet meer werken.

## Speel!

Klik op het **pijltje in een rondje** onder de micro:bit. Speel met **P0**, **P1** en **P2**. Hoeveel aliens raak je in 30 seconden? 👾

**Tip:** schiet een beetje **vóór** de alien. Hij vliegt verder terwijl je laser omhoog gaat!

## 🧩 Nu: de controller bouwen @showdialog

**Wat:** Je maakt een controller van karton met drie folieknoppen en een folie-handvat.

**Waarom:** Met een echte controller in je handen speel je veel fijner dan met de muis.

**Nodig:** Het karton, keukenfolie, plakband en een schaar.

## Bouwen: de micro:bit erop

Plak de micro:bit bovenaan op het karton, in het **midden**. De pinnen wijzen naar beneden. Laat de knoppen A en B vrij.

![Een kartonnen controller met de micro:bit bovenaan, drie folieknoppen aan P0, P1 en P2 en een foliestrook onderaan aan GND](https://uitvindlab.nl/microbit/img/gamecontroller.png)

## Bouwen: drie knoppen

Knip drie **rondjes** folie, zo groot als een flessendop. Plak ze naast elkaar in een rij onder de micro:bit: **links**, **midden** en **rechts**. Laat er **2 vingers** ruimte tussen.

Plak alleen de randjes vast, zodat het midden **kale folie** blijft. Teken er met stift een pijltje naar links, een rondje en een pijltje naar rechts bij.

## Bouwen: het handvat

Plak een brede strook folie langs de hele **onderrand** van het karton. Vouw hem om naar de **achterkant**.

**Waarom?** Hier liggen je vingers als je de controller vasthoudt. Dit wordt **GND**: zo maakt je hand altijd de kring dicht.

## Bouwen: de draadjes

Maak vier **foliedraadjes**. Zet ze vast in de grote gaten van **P0**, **P1**, **P2** en **GND**.

![Een strook folie wordt smal gevouwen en door het gat van een pin gestoken](https://uitvindlab.nl/microbit/img/foliedraadje.png)

**Let op:** P0, P1 en P2 zitten dicht bij elkaar. De draadjes mogen elkaar **nergens** raken! Heb je krokodillenklemmen? Die mogen ook.

## Bouwen: aansluiten

Leg **P0** naar de linkerknop, **P1** naar de middelste en **P2** naar de rechterknop. **GND** gaat langs de rechterkant naar beneden, naar het handvat.

Plak **plakband** over de draadjes. Plakband laat geen stroom door: zo raakt je hand de draadjes niet per ongeluk.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal daarna de kabel eruit en sluit het **batterijpakje** aan. Plak het pakje op de achterkant.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test je knoppen

Houd de controller vast met je vingers op het **handvat**. Tik met je duim op de **linkerknop** en de **rechterknop**. Vliegt het schip mee?

**Gebeurt er niks?** Druk het draadje steviger op de knop. Of maak je duim een heel klein beetje **vochtig**: dan loopt het stroompje makkelijker.

## Speel het echt!

Druk op het **knopje op de achterkant** van de micro:bit om opnieuw te beginnen. Speel 30 seconden en onthoud je score. Laat daarna iemand anders spelen. Wie wint? 🏆

## 💡 Een echte controller @showdialog

Onder elke knop van een echte controller zit een **rubberen dopje**. Onderin zit een zwart plekje dat stroom geleidt. Druk je op de knop, dan raakt dat plekje twee **koperen** lijntjes. Klik: de kring is dicht!

Jouw controller doet hetzelfde, maar dan maakt **jouw duim** de kring dicht.

Ook een **touchscreen** van een telefoon of tablet voelt je vinger. Dat werkt nét anders, maar ook dáár merkt het scherm dat jouw lichaam stroom een beetje doorlaat. 📱

## Klaar! @showdialog

Te gek! Je hebt een **gamecontroller** gebouwd én een **ruimtespel** gemaakt. Echte game-ontwerpers doen precies dit: knoppen bedenken en een spel erbij maken. 🌟

🔑 **Geheime code: DUIMKRACHT**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Maak het spel **moeilijker**: verander de pauze van de alien van **300** in **150**.
2. Laat de alien na een treffer op een **verrassingsplek** verder vliegen: zet zijn **x** op ``||math:kies willekeurig 0 tot 4||``.
3. Lastig: maak een vierde knop op het **logo** van de micro:bit V2 (``||input:bij logo ingedrukt||``) die het schip in één keer naar het **midden** zet.
