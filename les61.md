# Les 61: Hoofdraden

## Welkom! @showdialog

Een feestspel voor de hele groep! Je draagt de micro:bit op je **voorhoofd**. Er rolt een **woord** over het scherm. Iedereen kan het lezen, behalve jij! 🤔

De anderen geven **hints**. Weet je het? Knik naar voren: **goed**! Te moeilijk? Kantel naar achteren: **overslaan**. Hoeveel woorden raad je in **60 seconden**?

**Wat heb je nodig?** Je micro:bit, de USB-kabel, het **batterijpakje**, een strook stevig **karton** (zo lang als om je hoofd), **plakband** en een **schaar**. En 2 of meer spelers.

![Een hoofdband van karton met de micro:bit voorop, en hoe je knikt voor goed of overslaan](https://uitvindlab.nl/microbit/img/hoofdband.png)

## 💡 Hoe speel je Hoofdraden? @showdialog

Eén speler is de **rader**. Die zet de hoofdband op, met het scherm naar **buiten**. De rader kan het woord dus niet zien.

De anderen lezen het woord en geven **hints**, zonder het woord zelf te zeggen. Bij **OLIFANT** zeg je bijvoorbeeld: _"Groot grijs dier met een slurf!"_ 🐘

- Geraden? Knik je hoofd naar **voren**, alsof je naar je voeten kijkt: **+1 punt**.
- Te moeilijk? Kantel je hoofd naar **achteren**, naar het plafond: **overslaan**.

Na 60 seconden ziet de rader zijn **score**. Dan is de volgende aan de beurt!

## 💡 Wat is een lijst? @showdialog

Je kent al de **variabele**: een doosje met een naam erop. Er past **één** ding in.

Een **lijst** is een **rij doosjes** onder één naam. Net als een boodschappenlijstje: _melk, brood, kaas_. 📝 Er passen zoveel dingen in als je wilt.

Onze lijst heet **woorden**. Daarin zet je alle woorden die de rader kan krijgen.

**Wat:** Je maakt de lijst met woorden.

**Waarom:** Daaruit kiest de micro:bit straks steeds een woord.

## Een lijst maken

Klik op **Geavanceerd** en dan op ``||arrays:Matrices||``. Sleep ``||arrays:stel tekstlijst in op lijst van||`` in ``||basic:bij opstarten||``.

```blocks
let woorden = ["a", "b", "c"]
```

**Wat is dit?** Een **matrix** is het woord dat MakeCode gebruikt voor een **lijst**. Deze lijst heeft nu drie vakjes: a, b en c.

## Geef de lijst een naam

Klik op het pijltje bij **tekstlijst** en kies **Naam van variabele wijzigen...** Typ **woorden** en klik op **Ok**.

```blocks
let woorden = ["a", "b", "c"]
```

## De eerste woorden

Klik in de vakjes en typ **KAT**, **FIETS** en **PIZZA**. Gebruik **hoofdletters**: die zijn makkelijker te lezen op de lampjes.

```blocks
let woorden = ["KAT", "FIETS", "PIZZA"]
```

## Meer woorden

Klik op het **plusje** (+) aan het eind van de lijst. Er komt een nieuw vakje bij. Typ **OLIFANT**. Doe dit nog een paar keer: **VOETBAL**, **ROBOT**, **DINOSAURUS**, **TANDENBORSTEL**.

```blocks
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
```

**Tip:** je mag ook je eigen woorden kiezen! Hoe meer woorden, hoe leuker het spel. Kies woorden die je kunt uitbeelden of uitleggen.

## 🧩 Nu: Een willekeurig woord @showdialog

**Wat:** Druk je op **A**, dan kiest de micro:bit een willekeurig woord uit de lijst en laat het steeds rollen.

**Waarom:** Zo weet niemand welk woord er komt. Ook jij niet!

## Een doosje voor één woord

Klik op ``||variables:Variabelen||`` en dan op **Maak een variabele...** Noem hem **woord**.

```blocks
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
```

**Let op:** **woorden** (met -en) is de hele lijst. **woord** is het ene woord dat je nu moet raden.

## Knop A

Sleep ``||input:wanneer knop A wordt ingedrukt||`` naar het werkveld. Sleep ``||variables:stel woord in op 0||`` erin.

```blocks
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = ""
})
```

## Pak een woord

Klik op **Geavanceerd** > ``||arrays:Matrices||`` en sleep ``||arrays:willekeurige waarde ophalen uit list||`` op de **0**. Kies **woorden** in het lijstje.

```blocks
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
})
```

**Wat doet dit blokje?** Het steekt zijn hand in de lijst en pakt **zomaar een** woord. Net als een briefje uit een hoed trekken. 🎩

## Laat het woord zien

Sleep ``||basic:toon tekens||`` in ``||basic:de hele tijd||``.

```blocks
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
})
basic.forever(function () {
    basic.showString("")
})
```

## Het woord erin

Sleep ``||variables:woord||`` op het witte vakje van ``||basic:toon tekens||``.

```blocks
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
})
basic.forever(function () {
    basic.showString(woord)
})
```

**Waarom in de hele tijd?** Een woord rolt één keer voorbij en is dan weg. In ``||basic:de hele tijd||`` rolt het steeds opnieuw. Zo kan iedereen het lezen.

## Probeer het

Klik op knop **A** van de micro:bit op het scherm. Rolt er een woord voorbij? Klik nog een paar keer op **A**. Krijg je steeds een ander woord?

**Let op:** een nieuw woord komt pas als het oude klaar is met rollen.

## 💡 Een klok die aftelt @showdialog

Een ronde duurt **60 seconden**. Hoe telt de micro:bit dat?

Je maakt een variabele **seconden**. Bij de start zet je er **60** in. Dan haal je er elke seconde **1** af: 60, 59, 58... tot **0**. Net als een kookwekker! ⏲️

Het blok ``||loops:elk 500 ms||`` doet iets **elke** zoveel milliseconden. 1000 milliseconden is 1 seconde.

**Wat:** Je maakt de klok, en het woord rolt alleen nog als er tijd over is.

## Start de klok

Maak een nieuwe variabele **seconden**. Sleep ``||variables:stel seconden in op 0||`` in het knop-A-blok, onder het woord. Typ **60**.

```blocks
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
    seconden = 60
})
basic.forever(function () {
    basic.showString(woord)
})
```

## Elke seconde

Klik op ``||loops:Lussen||`` en sleep ``||loops:elk 500 ms||`` naar het werkveld. Klik op **500** en typ **1000**.

```blocks
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
    seconden = 60
})
loops.everyInterval(1000, function () {
})
basic.forever(function () {
    basic.showString(woord)
})
```

## Is er nog tijd?

Sleep ``||logic:als dan||`` in ``||loops:elk 1000 ms||``. Sleep ``||logic:0 < 0||`` op **waar**. Sleep ``||variables:seconden||`` op de eerste 0 en kies **>**.

```blocks
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
    seconden = 60
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
    }
})
basic.forever(function () {
    basic.showString(woord)
})
```

**Wat staat er nu?** _Als seconden groter is dan 0..._ Dus: als de klok nog loopt.

## Tik!

Sleep ``||variables:verander seconden met 1||`` in het **als**-blok. Typ **-1**.

```blocks
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
    seconden = 60
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    basic.showString(woord)
})
```

**Wat doet dit blokje?** Elke seconde gaat er 1 af. Na 60 tikken is het **0**.

## Alleen met tijd

Sleep een ``||logic:als dan||`` in ``||basic:de hele tijd||`` en zet ``||basic:toon tekens||`` erin. Dupliceer ``||logic:seconden > 0||`` en sleep de kopie op **waar**.

```blocks
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    woord = woorden._pickRandom()
    seconden = 60
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Waarom?** Is de tijd om, dan stopt het woord met rollen.

## 💡 Hoe voelt de micro:bit kantelen? @showdialog

In de micro:bit zit een **versnellingsmeter**. Die voelt de **zwaartekracht**: hij weet welke kant **omlaag** is. 🌍

Daarom weet hij of zijn scherm naar **beneden** of naar **boven** kijkt:

- Knik je naar **voren**? Dan kijkt het scherm naar de **grond**: ``||input:scherm naar beneden||``.
- Kantel je naar **achteren**? Dan kijkt het scherm naar het **plafond**: ``||input:scherm omhoog||``.

**Wat:** Knik je naar voren, dan krijg je een punt en een nieuw woord.

## Een score

Maak een nieuwe variabele **score**. Sleep ``||variables:stel score in op 0||`` **bovenaan** in het knop-A-blok.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Waarom?** Bij elke nieuwe ronde begin je weer bij **0** punten.

## Scherm naar beneden

Klik op ``||input:Invoer||`` en sleep ``||input:bij schudden||`` naar het werkveld. Klik op **schudden** en kies **scherm naar beneden**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## Alleen tijdens de ronde

Sleep een ``||logic:als dan||`` erin. Dupliceer ``||logic:seconden > 0||`` en sleep de kopie op **waar**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Waarom?** Leg je de micro:bit na het spel neer, dan wil je geen punten meer krijgen.

## Een punt!

Sleep ``||variables:verander score met 1||`` in het **als**-blok. Kies **score** in het lijstje.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## Nieuw woord

Dupliceer ``||variables:stel woord in op willekeurige waarde ophalen uit woorden||`` uit het knop-A-blok. Zet de kopie onder ``||variables:verander score met 1||``.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## Stop het oude woord

Klik op ``||led:Led||`` en dan op **...meer**. Sleep ``||led:Stop animatie||`` eronder.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Wat doet dit blokje?** Het oude woord was misschien nog aan het rollen. **Stop animatie** breekt dat af. Dan begint het nieuwe woord **meteen**.

## Een blij geluidje

Klik op ``||music:Muziek||`` en sleep ``||music:speel giechelen tot het klaar is||`` eronder. Kies **blij** en **op de achtergrond**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

Geluid hoor je op een micro:bit V2 (met luidsprekertje). 🔊

## 🧩 Nu: Overslaan @showdialog

**Wat:** Kantel je je hoofd naar **achteren**, dan krijg je een nieuw woord. Zonder punt.

**Waarom:** Sommige woorden zijn te moeilijk. Dan verspil je geen tijd.

## Scherm omhoog

Klik met de **rechtermuisknop** op het blok ``||input:bij scherm naar beneden||`` en kies **Dupliceren**. Kies in de kopie **scherm omhoog**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Tip:** de kopie is eerst **grijs**. Twee blokken voor hetzelfde gebaar mag niet. Kies je **scherm omhoog**, dan doet hij weer mee.

## Geen punt

Sleep ``||variables:verander score met 1||`` uit het blok **scherm omhoog** naar de **prullenbak**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## Een ander geluidje

Kies bij het geluidje in **scherm omhoog** het geluid **geeuw**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Waarom?** Zo hoor je meteen het verschil: blij is een punt, geeuw is overslaan. 😴

## 🧩 Nu: Tijd om! @showdialog

**Wat:** Is de klok op **0**, dan hoor je een eind-melodie en zie je je **score**.

**Waarom:** Dan weet de rader hoeveel woorden hij goed had.

## Is de tijd op?

Sleep een ``||logic:als dan||`` onder ``||variables:verander seconden met -1||``. Sleep ``||logic:0 = 0||`` op **waar** en ``||variables:seconden||`` op de eerste 0.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
        if (seconden == 0) {
        }
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Waarom hier?** Precies op het moment dat de klok van 1 naar **0** tikt, is de ronde voorbij.

## Stop het woord

Dupliceer ``||led:Stop animatie||`` en zet de kopie in het nieuwe **als**-blok.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
        if (seconden == 0) {
            led.stopAnimation()
        }
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## Eind-melodie

Sleep ``||music:speel melodie||`` eronder. Kies de melodie **afsluiten** en **op de achtergrond**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
        if (seconden == 0) {
            led.stopAnimation()
            music.play(music.builtInPlayableMelody(Melodies.PowerDown), music.PlaybackMode.InBackground)
        }
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## De score

Sleep ``||basic:toon nummer||`` eronder. Sleep ``||variables:score||`` op de **0**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
        if (seconden == 0) {
            led.stopAnimation()
            music.play(music.builtInPlayableMelody(Melodies.PowerDown), music.PlaybackMode.InBackground)
            basic.showNumber(score)
        }
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

## Probeer het

Een minuut wachten is lang! Verander in het knop-A-blok de **60** even in **10**.

Klik op **A**. Rolt het woord? Na 10 seconden: hoor je de eind-melodie en zie je je score (**0**)? Zet de **10** daarna terug op **60**.

**Let op:** kantelen naar voren kan de micro:bit op het scherm niet goed nadoen. Dat test je zo op je echte micro:bit.

## 🧩 Nu: 3, 2, 1... raden! @showdialog

**Wat:** Druk je op A, dan telt de micro:bit eerst **3, 2, 1** af.

**Waarom:** Dan heb je tijd om de hoofdband op te zetten, voordat de klok gaat lopen.

## Aftellen

Sleep ``||basic:toon tekens||`` **bovenaan** in het knop-A-blok. Typ **321**.

```blocks
let score = 0
let seconden = 0
let woord = ""
let woorden = ["KAT", "FIETS", "PIZZA", "OLIFANT", "VOETBAL", "ROBOT", "DINOSAURUS", "TANDENBORSTEL"]
input.onButtonPressed(Button.A, function () {
    basic.showString("321")
    score = 0
    woord = woorden._pickRandom()
    seconden = 60
})
input.onGesture(Gesture.ScreenDown, function () {
    if (seconden > 0) {
        score += 1
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.InBackground)
    }
})
input.onGesture(Gesture.ScreenUp, function () {
    if (seconden > 0) {
        woord = woorden._pickRandom()
        led.stopAnimation()
        music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.InBackground)
    }
})
loops.everyInterval(1000, function () {
    if (seconden > 0) {
        seconden += -1
        if (seconden == 0) {
            led.stopAnimation()
            music.play(music.builtInPlayableMelody(Melodies.PowerDown), music.PlaybackMode.InBackground)
            basic.showNumber(score)
        }
    }
})
basic.forever(function () {
    if (seconden > 0) {
        basic.showString(woord)
    }
})
```

**Wat doet dit?** De cijfers 3, 2 en 1 rollen voorbij. Pas daarna start de klok.

## 🧩 Nu: De hoofdband bouwen @showdialog

**Wat:** Je maakt een hoofdband van karton met een **zakje** voor de micro:bit.

**Waarom:** Dan heb je je handen vrij en blijft het scherm netjes recht voor je voorhoofd.

**Nodig:** Een strook **karton** van 5 cm breed (zo lang als om je hoofd, plus een stukje), **plakband** en een **schaar**. Laat een volwassene helpen met snijden.

![Een hoofdband van karton met de micro:bit voorop, en hoe je knikt voor goed of overslaan](https://uitvindlab.nl/microbit/img/hoofdband.png)

## Bouwen: de band

Leg de strook karton om je hoofd, net boven je wenkbrauwen. Hij moet **goed** passen, niet te strak. Plak de uiteinden aan elkaar met plakband.

## Bouwen: het zakje

Knip een stukje karton zo groot als de micro:bit. Plak het met **drie** kanten vast op de voorkant van de band: links, rechts en onder. De **bovenkant** blijft open.

**Let op:** het zakje mag de lampjes **niet** bedekken. Knip er anders een venster in, of maak het zakje lager.

## Bouwen: micro:bit erin

Schuif de micro:bit van boven in het zakje, met de **lampjes naar buiten** en het **logo bovenaan**. Het batterijpakje plak je opzij op de band, of je stopt het achter het zakje.

## 🧩 Nu: Testen en spelen @showdialog

**Wat:** Je zet het spel op je micro:bit en test of knikken werkt.

**Waarom:** Elk hoofd knikt anders. Zo weet je hoe ver je moet knikken.

**Nodig:** Je hoofdband en het batterijpakje.

## Op je echte micro:bit

Sluit je micro:bit aan met de **USB-kabel** en klik op ``|Downloaden|``. Haal de kabel eruit en sluit het **batterijpakje** aan.

![De paarse knop Downloaden linksonder](https://uitvindlab.nl/microbit/img/downloaden.png)

## Test het knikken

Houd de micro:bit rechtop voor je, met het scherm naar je toe. Druk op **A** en wacht op het woord.

Kantel het scherm nu naar **beneden**, naar de grond. Hoor je het blije geluidje? Kantel het naar **boven**, naar het plafond. Hoor je de geeuw?

**Reageert hij niet?** Kantel dan **verder**: het scherm moet echt bijna plat naar de grond of naar het plafond kijken.

## Spelen!

Zet de hoofdband op, druk op **A** en zet de micro:bit in het zakje. 3, 2, 1... de anderen geven hints!

Na 60 seconden zie je je score. Wie raadt de meeste woorden? 🏆

**Tip:** knik **stevig** naar voren, alsof je naar je tenen kijkt. Kom daarna weer rechtop voor het volgende woord.

## Klaar! @showdialog

Super! Je hebt een echt **feestspel** gemaakt, met een **lijst** vol woorden, een klok en kantel-besturing. 🎉

🔑 **Geheime code: VOORHOOFD**. Typ hem op de lessenpagina bij deze les. Dan krijgt de les een vinkje en verdien je badges!

**Uitdagingen:**

1. Zet er nog **10 woorden** bij in je lijst. Maak ook eens een lijst met alleen **dieren**, of alleen **beroepen**.
2. Laat in de laatste 5 seconden een **tik** horen. Zet in het **als**-blok van de klok een ``||music:speel toon||`` dat alleen speelt als **seconden < 5** is.
3. Lastig: laat met knop **B** je score nog een keer zien. Of: zet het woord dat je **overslaat** met ``||arrays:voeg waarde toe aan einde||`` achteraan in de lijst, zodat het later terugkomt.
